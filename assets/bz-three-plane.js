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
