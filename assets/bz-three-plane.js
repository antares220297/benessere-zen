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

  function imageReady(img) {
    return !!(img && img.complete && img.naturalHeight > 0);
  }

  function whenImageReady(img, done) {
    if (!img) return;
    if (imageReady(img)) {
      done();
      return;
    }
    if (img.dataset.tpBiteWait === "1") return;
    img.dataset.tpBiteWait = "1";
    var finish = function () {
      img.dataset.tpBiteWait = "";
      if (imageReady(img)) done();
    };
    img.addEventListener("load", finish, { once: true });
    if (typeof img.decode === "function") {
      img.decode().then(finish).catch(function () {});
    }
  }

  function syncBite(root) {
    var word = root.querySelector(".bz-tp__word");
    var img = root.querySelector(".bz-tp__subject img");
    var stage = root.querySelector(".bz-tp__stage");
    if (stage) stage.style.removeProperty("height");
    if (!word) return;
    word.style.top = "";
    if (!imageReady(img)) {
      whenImageReady(img, function () { syncBite(root); });
      return;
    }
    var cardWidth = root.getBoundingClientRect().width;
    var target = Math.min(14, Math.max(6, cardWidth * 0.025));
    var wordRect = word.getBoundingClientRect();
    var imgRect = img.getBoundingClientRect();
    var currentOverlap = wordRect.bottom - imgRect.top;
    if (currentOverlap >= 6 && currentOverlap <= 14) return;
    var computedTop = parseFloat(getComputedStyle(word).top);
    if (!isFinite(computedTop)) computedTop = 0;
    var newTop = computedTop + (target - currentOverlap);
    if (newTop < 12) newTop = 12;
    word.style.top = newTop + "px";
  }

  function fitWordmark(root) {
    var word = root.querySelector(".bz-tp__word");
    if (!word) return;
    word.style.removeProperty("font-size");
    var cardRect = root.getBoundingClientRect();
    var gutter = cardRect.width * 0.03;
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
    var runBite = function () { syncBite(root); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(runBite);
    else runBite();
  }

  function fitAll() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-bz-three-plane]"), fitWordmark);
  }

  function observeCards() {
    if (!window.ResizeObserver) return;
    if (observeCards.observer) return;
    observeCards.observer = new ResizeObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.target) fitWordmark(entry.target);
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-bz-three-plane]"), function (root) {
      observeCards.observer.observe(root);
    });
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-bz-three-plane]"), init);
    var runFit = function () {
      fitAll();
      observeCards();
    };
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
      if (observeCards.observer) observeCards.observer.observe(root);
    }
  });

  window.addEventListener("resize", fitAll);
})();
