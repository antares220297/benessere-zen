(function () {
  if (window.__bzViewTransitions) return;
  window.__bzViewTransitions = true;

  var NAME = "bz-product-photo";
  var STORE = "bz-vt-slot";

  function reducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function namedCount() {
    var count = 0;
    var nodes = document.querySelectorAll("[data-bz-vt-product], [data-bz-vt-hero]");
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].style.viewTransitionName === NAME) count += 1;
    }
    return count;
  }

  function clearNames() {
    var nodes = document.querySelectorAll("[data-bz-vt-product], [data-bz-vt-hero]");
    for (var i = 0; i < nodes.length; i++) {
      if (nodes[i].style.viewTransitionName) nodes[i].style.viewTransitionName = "";
    }
  }

  function assign(el) {
    clearNames();
    if (!el) return;
    el.style.viewTransitionName = NAME;
    if (namedCount() > 1) clearNames();
  }

  function handleFromUrl(url) {
    try {
      var path = new URL(url, location.href).pathname;
      var match = path.match(/\/products\/([^\/?#]+)/);
      return match ? decodeURIComponent(match[1]) : "";
    } catch (err) {
      return "";
    }
  }

  function cardsFor(handle) {
    if (!handle) return [];
    return Array.prototype.slice.call(
      document.querySelectorAll('[data-bz-vt-product="' + CSS.escape(handle) + '"]')
    );
  }

  function heroFor(handle) {
    if (!handle) return document.querySelector("[data-bz-vt-hero]");
    return document.querySelector('[data-bz-vt-hero="' + CSS.escape(handle) + '"]');
  }

  function readSlot() {
    try {
      return JSON.parse(sessionStorage.getItem(STORE) || "null");
    } catch (err) {
      return null;
    }
  }

  function saveSlot(img) {
    var handle = img.getAttribute("data-bz-vt-product");
    var list = cardsFor(handle);
    try {
      sessionStorage.setItem(
        STORE,
        JSON.stringify({
          handle: handle,
          index: list.indexOf(img),
          path: location.pathname
        })
      );
    } catch (err) {}
  }

  function findReturnCard(handle) {
    var list = cardsFor(handle);
    if (!list.length) return null;
    var slot = readSlot();
    if (
      slot &&
      slot.handle === handle &&
      slot.path === location.pathname &&
      slot.index >= 0 &&
      list[slot.index]
    ) {
      return list[slot.index];
    }
    return list[0];
  }

  function cleanup(transition) {
    if (!transition || !transition.finished) {
      clearNames();
      return;
    }
    transition.finished.finally(clearNames);
  }

  function activationFrom(event) {
    if (event && event.activation && event.activation.from) return event.activation.from.url;
    if (window.navigation && navigation.activation && navigation.activation.from) {
      return navigation.activation.from.url;
    }
    return "";
  }

  function activationTo(event) {
    if (event && event.activation && event.activation.entry) return event.activation.entry.url;
    return "";
  }

  document.addEventListener(
    "click",
    function (event) {
      var link = event.target.closest && event.target.closest("a[href]");
      if (!link) return;
      var img =
        (event.target.closest && event.target.closest("[data-bz-vt-product]")) ||
        link.querySelector("[data-bz-vt-product]");
      if (!img) {
        var card = event.target.closest && event.target.closest("article, .bz-product-tile, .bz-card");
        img = card && card.querySelector("[data-bz-vt-product]");
      }
      if (img) saveSlot(img);
    },
    true
  );

  window.addEventListener("pageswap", function (event) {
    if (!event.viewTransition || reducedMotion()) {
      clearNames();
      return;
    }
    var destHandle = handleFromUrl(activationTo(event));
    var heroHandle = (heroFor() && heroFor().getAttribute("data-bz-vt-hero")) || "";
    if (destHandle) {
      var slot = readSlot();
      var list = cardsFor(destHandle);
      var img = null;
      if (slot && slot.handle === destHandle) {
        img = (slot.index >= 0 && list[slot.index]) || list[0] || null;
      }
      assign(img);
    } else if (heroHandle) {
      assign(heroFor(heroHandle));
    } else {
      clearNames();
    }
    cleanup(event.viewTransition);
  });

  window.addEventListener("pagereveal", function (event) {
    if (!event.viewTransition || reducedMotion()) {
      clearNames();
      return;
    }
    var hero = document.querySelector("[data-bz-vt-hero]");
    var slot = readSlot();
    var fromHandle = handleFromUrl(activationFrom(event));
    var expected = fromHandle || (slot && slot.handle) || "";
    if (hero) {
      var heroHandle = hero.getAttribute("data-bz-vt-hero") || "";
      if (expected && heroHandle === expected) assign(hero);
      else clearNames();
    } else if (expected) {
      assign(findReturnCard(expected));
    } else {
      clearNames();
    }
    cleanup(event.viewTransition);
  });
})();
