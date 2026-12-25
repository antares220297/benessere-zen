(function () {
  function selectTab(root, next, focus) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
    tabs.forEach(function (tab, index) {
      var on = tab === next;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.classList.toggle("is-active", on);
      tab.tabIndex = on ? 0 : -1;
      if (panels[index]) {
        panels[index].setAttribute("aria-hidden", on ? "false" : "true");
        if (on) panels[index].removeAttribute("inert");
        else panels[index].setAttribute("inert", "");
      }
    });
    if (focus) next.focus();
  }

  function init(root) {
    if (!root || root.dataset.tpReady === "1") return;
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    if (!tabs.length) return;

    var current = tabs.filter(function (tab) {
      return tab.getAttribute("aria-selected") === "true";
    })[0] || tabs[0];
    selectTab(root, current, false);
    root.dataset.tpReady = "1";

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        selectTab(root, tab, false);
      });
      tab.addEventListener("keydown", function (event) {
        var index = tabs.indexOf(tab);
        var nextIndex = index;
        if (event.key === "ArrowRight" || event.key === "ArrowDown") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft" || event.key === "ArrowUp") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        else return;
        event.preventDefault();
        selectTab(root, tabs[nextIndex], true);
      });
    });
  }

  function measureBite(root) {
    var word = root.querySelector(".bz-tp__word");
    var img = root.querySelector(".bz-tp__subject img");
    if (!word || !img || !img.complete || !img.naturalWidth) return null;
    var wordRect = word.getBoundingClientRect();
    var imgRect = img.getBoundingClientRect();
    var cs = getComputedStyle(word);
    var fontSize = parseFloat(cs.fontSize);
    var lineHeight = parseFloat(cs.lineHeight);
    var scaleY = cs.transform && cs.transform !== "none" ? new DOMMatrix(cs.transform).d : 1;
    var lines = word.innerText.split("\n").map(function (line) {
      return line.trim();
    }).filter(Boolean);
    if (!lines.length || !fontSize) return null;
    var canvas = document.createElement("canvas");
    var ctx = canvas.getContext("2d");
    if (!ctx) return null;
    ctx.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    ctx.letterSpacing = cs.letterSpacing;
    var last = ctx.measureText(lines[lines.length - 1]);
    var ascent = last.fontBoundingBoxAscent || fontSize * 0.8;
    var baseline = (lines.length - 1) * lineHeight + (lineHeight - fontSize) / 2 + ascent;
    var inkBottom = wordRect.top + (baseline + (last.actualBoundingBoxDescent || 0)) * scaleY;

    var ink = document.createElement("canvas");
    ink.width = img.naturalWidth;
    ink.height = img.naturalHeight;
    var ictx = ink.getContext("2d");
    if (!ictx) return null;
    ictx.drawImage(img, 0, 0);
    var pixels = null;
    try {
      pixels = ictx.getImageData(0, 0, ink.width, ink.height).data;
    } catch (err) {
      pixels = null;
    }
    var firstOpaque = 0;
    if (pixels) {
      var found = false;
      for (var y = 0; y < ink.height && !found; y++) {
        for (var x = 0; x < ink.width; x++) {
          if (pixels[(y * ink.width + x) * 4 + 3] >= 12) {
            firstOpaque = y;
            found = true;
            break;
          }
        }
      }
    }
    // object-fit: contain + object-position: bottom. The painted subject
    // sits on the box bottom; a taller box only adds empty space above it
    // when max-width has already capped the drawn width.
    var drawnH = Math.min(imgRect.height, imgRect.width * (img.naturalHeight / img.naturalWidth));
    var drawnTop = imgRect.bottom - drawnH;
    var specimenTop = drawnTop + (firstOpaque / ink.height) * drawnH;
    return inkBottom - specimenTop;
  }

  function clearBiteAdjust(root) {
    var img = root.querySelector(".bz-tp__subject img");
    var stage = root.querySelector(".bz-tp__stage");
    if (img) {
      img.style.removeProperty("height");
      img.style.removeProperty("max-width");
    }
    if (stage) stage.style.removeProperty("height");
  }

  function syncBite(root) {
    var stage = root.querySelector(".bz-tp__stage");
    clearBiteAdjust(root);
    if (!stage || window.innerWidth > 360) return;
    if (root.getBoundingClientRect().width > 340) return;
    var bite = measureBite(root);
    if (bite == null || (bite >= 16 && bite <= 24)) return;
    var next = stage.getBoundingClientRect().height - (20 - bite);
    if (next > 0) stage.style.setProperty("height", next + "px");
  }

  function fitWordmark(root) {
    var word = root.querySelector(".bz-tp__word");
    if (!word) return;
    word.style.removeProperty("font-size");
    var gutter = 12;
    var cardRect = root.getBoundingClientRect();
    var cs = getComputedStyle(word);
    var canvas = document.createElement("canvas");
    var ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.font = cs.fontWeight + " " + cs.fontSize + " " + cs.fontFamily;
    ctx.letterSpacing = cs.letterSpacing;
    var lines = word.innerText.split("\n").map(function (line) {
      return line.trim();
    }).filter(Boolean);
    var maxWidth = 0;
    lines.forEach(function (line) {
      maxWidth = Math.max(maxWidth, ctx.measureText(line).width);
    });
    var available = cardRect.width - gutter * 2;
    var fontSize = parseFloat(cs.fontSize);
    if (maxWidth > available && maxWidth > 0 && fontSize > 0) {
      word.style.setProperty("font-size", (fontSize * available / maxWidth) + "px", "important");
    }
    syncBite(root);
    var img = root.querySelector(".bz-tp__subject img");
    if (img && !img.complete) {
      img.addEventListener("load", function () { syncBite(root); }, { once: true });
    }
  }

  function fitAll() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-bz-three-plane]"), fitWordmark);
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-bz-three-plane]"), init);
    var runFit = function () { fitAll(); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(runFit);
    else runFit();
  }

  window.BZThreePlaneBoot = boot;
  document.addEventListener("bz-three-plane:refresh", boot);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  document.addEventListener("shopify:section:load", function (event) {
    var root = event.target && event.target.querySelector("[data-bz-three-plane]");
    if (root) {
      init(root);
      fitWordmark(root);
    }
  });

  window.addEventListener("resize", fitAll);
})();
