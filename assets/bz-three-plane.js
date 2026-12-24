(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  function placeIndicator(root, tab) {
    var indicator = root.querySelector(".bz-tp__indicator");
    var list = root.querySelector(".bz-tp__tabs");
    if (!indicator || !list || !tab) return;
    var listBox = list.getBoundingClientRect();
    var tabBox = tab.getBoundingClientRect();
    var hairline = root.getAttribute("data-tabs") === "hairline";
    var x = tabBox.left - listBox.left;
    var y = hairline ? listBox.height - 2 : tabBox.top - listBox.top;
    indicator.style.width = tabBox.width + "px";
    indicator.style.height = (hairline ? 2 : tabBox.height) + "px";
    indicator.style.transform = "translate(" + x + "px, " + y + "px)";
  }

  function selectTab(root, next, focus) {
    var tabs = Array.prototype.slice.call(root.querySelectorAll('[role="tab"]'));
    var panels = Array.prototype.slice.call(root.querySelectorAll('[role="tabpanel"]'));
    tabs.forEach(function (tab, index) {
      var on = tab === next;
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
      if (panels[index]) {
        panels[index].setAttribute("aria-hidden", on ? "false" : "true");
        if (on) panels[index].removeAttribute("inert");
        else panels[index].setAttribute("inert", "");
      }
    });
    placeIndicator(root, next);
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

    var resize = function () {
      var active = root.querySelector('[role="tab"][aria-selected="true"]');
      placeIndicator(root, active);
    };
    window.addEventListener("resize", resize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(resize);

    if (!reduce.matches && !CSS.supports("(animation-timeline: view()) and (animation-range: entry)")) {
      var word = root.querySelector(".bz-tp__word");
      var figure = root.querySelector(".bz-tp__figure");
      var shadow = root.querySelector(".bz-tp__shadow");
      var ticking = false;
      var update = function () {
        ticking = false;
        var rect = root.getBoundingClientRect();
        var view = window.innerHeight || 1;
        var progress = (view - rect.top) / (view + rect.height);
        if (progress < 0) progress = 0;
        if (progress > 1) progress = 1;
        var shift = (progress - 0.5) * 12;
        if (word) word.style.transform = "translate(-50%, calc(-50% + " + (-shift * 0.45) + "px))";
        if (figure) figure.style.transform = "translateY(" + (-shift * 0.28) + "px)";
        if (shadow) shadow.style.transform = "translateX(-50%) scaleX(" + (0.98 + progress * 0.06) + ")";
      };
      var onScroll = function () {
        if (ticking || reduce.matches) return;
        ticking = true;
        window.requestAnimationFrame(update);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      update();
    }
  }

  function boot() {
    Array.prototype.forEach.call(document.querySelectorAll("[data-bz-three-plane]"), init);
  }

  window.BZThreePlaneBoot = boot;
  document.addEventListener("bz-three-plane:refresh", boot);

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();

  document.addEventListener("shopify:section:load", function (event) {
    var root = event.target && event.target.querySelector("[data-bz-three-plane]");
    if (root) init(root);
  });
})();
