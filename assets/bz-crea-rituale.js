(function () {
  var root = document.querySelector("[data-bz-crea]");
  if (!root) return;

  var shipEuros = Number(root.getAttribute("data-ship") || 45);
  var discount2 = Number(root.getAttribute("data-discount-2") || 5);
  var discount3 = Number(root.getAttribute("data-discount-3") || 10);
  var shipCents = Math.round(shipEuros * 100);
  var picks = [];
  var qvProduct = null;
  var qvVariant = null;

  var sheet = root.querySelector(".sheet");
  var bar = root.querySelector("[data-bar]");
  var copyEl = root.querySelector("[data-copy]");
  var thumbsEl = root.querySelector("[data-thumbs]");
  var totalsEl = root.querySelector("[data-totals]");
  var compareEl = root.querySelector("[data-compare]");
  var saleEl = root.querySelector("[data-sale]");
  var saveEl = root.querySelector("[data-save]");
  var cartBtn = root.querySelector("[data-cart]");
  var cartError = root.querySelector("[data-cart-error]");
  var qv = root.querySelector("[data-qv]");
  var routesRoot = (window.Shopify && Shopify.routes && Shopify.routes.root) || "/";

  function money(cents) {
    var amount = Math.abs(Number(cents) || 0);
    var whole = Math.floor(amount / 100);
    var rest = String(amount % 100).padStart(2, "0");
    var grouped = String(whole).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
    return grouped + "," + rest + "\u00a0€";
  }

  function pieceCount() {
    return picks.reduce(function (sum, item) { return sum + item.qty; }, 0);
  }

  function subtotal() {
    return picks.reduce(function (sum, item) { return sum + item.price * item.qty; }, 0);
  }

  function discountRate(count) {
    if (count >= 3) return discount3;
    if (count >= 2) return discount2;
    return 0;
  }

  function findPick(variantId) {
    for (var i = 0; i < picks.length; i++) {
      if (String(picks[i].variantId) === String(variantId)) return picks[i];
    }
    return null;
  }

  function findPickByHandle(handle) {
    for (var i = 0; i < picks.length; i++) {
      if (picks[i].handle === handle) return picks[i];
    }
    return null;
  }

  function escapeHtml(value) {
    return String(value || "").replace(/[&<>"']/g, function (ch) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[ch];
    });
  }

  function displayName(product) {
    return String((product && product.title) || "").trim();
  }

  function centsFromJson(price) {
    return Math.round(Number(price) * 100);
  }

  function productImage(product, variant) {
    if (variant && variant.featured_image && variant.featured_image.src) return variant.featured_image.src;
    if (product && product.images && product.images[0] && product.images[0].src) return product.images[0].src;
    return "";
  }

  function cardFromProduct(product) {
    var variants = product.variants || [];
    var variant = variants.filter(function (item) { return item.available; })[0] || variants[0] || {};
    var image = productImage(product, variant);
    var name = displayName(product);
    var note = product.product_type || "";
    var available = variants.some(function (item) { return item.available; });
    var article = document.createElement("article");
    article.className = "card";
    article.setAttribute("data-product", "");
    article.setAttribute("data-handle", product.handle || "");
    article.setAttribute("data-id", String(product.id || ""));
    article.setAttribute("data-variant", String(variant.id || ""));
    article.setAttribute("data-price", String(centsFromJson(variant.price)));
    article.setAttribute("data-available", available ? "1" : "0");
    article.setAttribute("data-variants", String(variants.length));
    article.setAttribute("data-title", name);
    article.setAttribute("data-note", note);
    article.setAttribute("data-image", image);
    var media = image
      ? '<img src="' + escapeHtml(image) + '" alt="' + escapeHtml(name) + '" width="800" height="800" loading="lazy">'
      : "";
    var noteHtml = note ? '<p class="card__note">' + escapeHtml(note) + "</p>" : "";
    var action = available
      ? '<button type="button" class="bz-cr-add" data-add>Aggiungi</button><div class="qty" data-qty hidden><button type="button" data-dec aria-label="Togli un pezzo">−</button><span data-qty-value>1</span><button type="button" data-inc aria-label="Aggiungi un pezzo">+</button></div>'
      : '<span class="card__sold">Esaurito</span>';
    var variantJson = variants.map(function (item) {
      return {
        id: item.id,
        title: item.title,
        price: centsFromJson(item.price),
        available: !!item.available,
        image: productImage(product, item) || null
      };
    });
    article.innerHTML =
      '<button type="button" class="card__media" data-open aria-label="Apri ' + escapeHtml(name) + '">' + media + "</button>" +
      '<button type="button" class="card__title" data-open>' + escapeHtml(name) + "</button>" +
      noteHtml +
      '<div class="card__row"><span class="card__price">' + money(centsFromJson(variant.price)) + "</span>" + action + "</div>" +
      '<script type="application/json" data-variants-json>' + JSON.stringify(variantJson) + "</script>";
    return article;
  }

  function showCartError(message) {
    if (!cartError) return;
    cartError.hidden = !message;
    cartError.textContent = message || "";
    setBarPad();
  }

  function cartRejected(payload) {
    if (!payload) return true;
    if (payload.status && Number(payload.status) >= 400) return true;
    if (payload.description && !payload.items) return true;
    return false;
  }

  function variantsOf(card) {
    var node = card.querySelector("[data-variants-json]");
    if (!node) return [];
    try { return JSON.parse(node.textContent); } catch (err) { return []; }
  }

  function syncCards() {
    root.querySelectorAll("[data-product]").forEach(function (card) {
      var pick = findPickByHandle(card.getAttribute("data-handle"));
      var add = card.querySelector("[data-add]");
      var qty = card.querySelector("[data-qty]");
      var value = card.querySelector("[data-qty-value]");
      if (!add || !qty) return;
      if (pick && pick.qty > 0) {
        add.hidden = true;
        qty.hidden = false;
        if (value) value.textContent = String(pick.qty);
      } else {
        add.hidden = false;
        qty.hidden = true;
      }
    });
  }

  function setBarPad() {
    if (!bar) return;
    var height = Math.ceil(bar.getBoundingClientRect().height);
    if (sheet) sheet.style.paddingBottom = height + 24 + "px";
  }

  function renderBar() {
    var count = pieceCount();
    var raw = subtotal();
    var rate = discountRate(count);
    var sale = Math.round(raw * (100 - rate) / 100);
    var saved = raw - sale;
    var level = count >= 3 ? "3" : count === 2 ? "2" : "0";

    root.querySelectorAll(".tier").forEach(function (tier) {
      var need = Number(tier.getAttribute("data-need"));
      tier.classList.toggle("done", count >= need);
    });
    root.querySelectorAll(".tick").forEach(function (tick) {
      var key = tick.getAttribute("data-tick");
      var on = (key === "2" && count >= 2) || (key === "3" && count >= 3) || (key === "ship" && sale >= shipCents);
      tick.classList.toggle("is-on", on);
    });

    bar.setAttribute("data-level", level);
    if (count === 0) copyEl.textContent = "Scegli 2 pezzi per il −" + discount2 + "%";
    else if (count === 1) copyEl.textContent = "Aggiungi 1 pezzo per il −" + discount2 + "%";
    else if (count === 2) copyEl.textContent = "−" + discount2 + "% attivo, aggiungi 1 pezzo per il −" + discount3 + "%";
    else copyEl.textContent = "−" + discount3 + "% attivo sul tuo rituale";

    thumbsEl.innerHTML = "";
    picks.forEach(function (item) {
      for (var i = 0; i < item.qty; i++) {
        var thumb = document.createElement("div");
        thumb.className = "thumb";
        if (item.image) {
          var img = document.createElement("img");
          img.src = item.image;
          img.alt = "";
          thumb.appendChild(img);
        }
        var remove = document.createElement("button");
        remove.type = "button";
        remove.setAttribute("data-dec", "");
        remove.setAttribute("aria-label", "Togli " + item.title);
        remove.textContent = "×";
        remove.addEventListener("click", function (variantId) {
          return function () { changeQty(variantId, -1); };
        }(item.variantId));
        thumb.appendChild(remove);
        thumbsEl.appendChild(thumb);
      }
    });

    if (count >= 2) {
      totalsEl.hidden = false;
      compareEl.textContent = money(raw);
      saleEl.textContent = money(sale);
      saveEl.textContent = "Risparmi " + money(saved);
    } else {
      totalsEl.hidden = true;
    }

    cartBtn.disabled = count < 2;
    syncCards();
    setBarPad();
  }

  function addPiece(card, variant) {
    var chosen = variant || {
      id: card.getAttribute("data-variant"),
      price: Number(card.getAttribute("data-price")),
      image: card.getAttribute("data-image"),
      available: card.getAttribute("data-available") === "1"
    };
    if (!chosen.available && chosen.available !== undefined) return;
    card.setAttribute("data-variant", String(chosen.id));
    card.setAttribute("data-price", String(chosen.price));
    var existing = findPick(chosen.id);
    if (existing) existing.qty += 1;
    else {
      picks.push({
        handle: card.getAttribute("data-handle"),
        variantId: chosen.id,
        title: card.getAttribute("data-title"),
        price: Number(chosen.price),
        image: chosen.image || card.getAttribute("data-image"),
        qty: 1
      });
    }
    renderBar();
  }

  function changeQty(variantId, delta) {
    var pick = findPick(variantId);
    if (!pick) return;
    pick.qty += delta;
    if (pick.qty <= 0) picks = picks.filter(function (item) { return item !== pick; });
    renderBar();
  }

  function openQuickView(card) {
    qvProduct = card;
    var variants = variantsOf(card);
    qvVariant = variants.filter(function (item) { return item.available; })[0] || variants[0] || {
      id: card.getAttribute("data-variant"),
      price: Number(card.getAttribute("data-price")),
      image: card.getAttribute("data-image"),
      available: card.getAttribute("data-available") === "1",
      title: "Default Title"
    };
    var photo = qv.querySelector("[data-qv-photo]");
    var title = qv.querySelector("[data-qv-title]");
    var price = qv.querySelector("[data-qv-price]");
    var details = qv.querySelector("[data-qv-details]");
    var wrap = qv.querySelector("[data-qv-variant-wrap]");
    var select = qv.querySelector("[data-qv-variant]");
    photo.src = qvVariant.image || card.getAttribute("data-image") || "";
    photo.alt = card.getAttribute("data-title") || "";
    title.textContent = card.getAttribute("data-title") || "";
    price.textContent = money(qvVariant.price);
    details.textContent = "Carico i dettagli…";
    wrap.hidden = variants.length < 2;
    select.innerHTML = "";
    variants.forEach(function (item) {
      var option = document.createElement("option");
      option.value = String(item.id);
      option.textContent = item.title === "Default Title" ? "Unica" : item.title;
      option.disabled = !item.available;
      if (String(item.id) === String(qvVariant.id)) option.selected = true;
      select.appendChild(option);
    });
    bar.classList.add("is-away");
    if (typeof qv.showModal === "function") qv.showModal();
    else qv.setAttribute("open", "");

    fetch(routesRoot + "products/" + encodeURIComponent(card.getAttribute("data-handle")) + ".js")
      .then(function (response) { return response.json(); })
      .then(function (product) {
        var html = product.description || "";
        var tmp = document.createElement("div");
        tmp.innerHTML = html;
        details.textContent = (tmp.textContent || "").replace(/\s+/g, " ").trim();
      })
      .catch(function () {
        details.textContent = card.getAttribute("data-note") || "";
      });
  }

  function closeQuickView() {
    bar.classList.remove("is-away");
    if (qv.open && typeof qv.close === "function") qv.close();
    else qv.removeAttribute("open");
  }

  root.querySelectorAll("[data-tab]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      var id = tab.getAttribute("data-tab");
      root.querySelectorAll("[data-tab]").forEach(function (other) {
        var on = other === tab;
        other.classList.toggle("is-active", on);
        other.setAttribute("aria-selected", on ? "true" : "false");
        other.setAttribute("aria-current", on ? "true" : "false");
      });
      root.querySelectorAll("[data-panel]").forEach(function (panel) {
        var on = panel.getAttribute("data-panel") === id;
        panel.classList.toggle("is-active", on);
        panel.hidden = !on;
      });
      root.querySelectorAll("[data-more]").forEach(function (button) {
        var panel = root.querySelector('[data-panel="' + CSS.escape(button.getAttribute("data-more")) + '"]');
        var pages = panel ? Number(panel.getAttribute("data-pages") || 1) : 1;
        var page = panel ? Number(panel.getAttribute("data-page") || 1) : 1;
        var on = button.getAttribute("data-more") === id && page < pages;
        button.classList.toggle("is-active", on);
        button.hidden = !on;
      });
      setBarPad();
    });
  });

  root.addEventListener("click", function (event) {
    var open = event.target.closest("[data-open]");
    if (open) {
      openQuickView(open.closest("[data-product]"));
      return;
    }
    var more = event.target.closest("[data-more]");
    if (more) {
      var panelId = more.getAttribute("data-more");
      var panel = root.querySelector('[data-panel="' + CSS.escape(panelId) + '"]');
      if (!panel || more.disabled) return;
      var handle = panel.getAttribute("data-collection");
      var nextPage = Number(panel.getAttribute("data-page") || 1) + 1;
      var pages = Number(panel.getAttribute("data-pages") || 1);
      if (!handle || nextPage > pages) return;
      more.disabled = true;
      more.textContent = "Carico…";
      fetch(routesRoot + "collections/" + encodeURIComponent(handle) + "/products.json?limit=24&page=" + nextPage)
        .then(function (response) { return response.json(); })
        .then(function (payload) {
          (payload.products || []).forEach(function (product) {
            if (!panel.querySelector('.card[data-handle="' + CSS.escape(product.handle) + '"]')) {
              panel.appendChild(cardFromProduct(product));
            }
          });
          panel.setAttribute("data-page", String(nextPage));
          more.disabled = false;
          more.textContent = "Mostra altri";
          if (nextPage >= pages || !(payload.products || []).length) more.hidden = true;
          syncCards();
          setBarPad();
        })
        .catch(function () {
          more.disabled = false;
          more.textContent = "Mostra altri";
        });
      return;
    }
    var add = event.target.closest("[data-add]");
    if (add) {
      var card = add.closest("[data-product]");
      if (Number(card.getAttribute("data-variants")) > 1) openQuickView(card);
      else addPiece(card);
      return;
    }
    var inc = event.target.closest("[data-inc]");
    if (inc) {
      addPiece(inc.closest("[data-product]"));
      return;
    }
    var dec = event.target.closest(".qty [data-dec]");
    if (dec) {
      var card = dec.closest("[data-product]");
      var pick = findPickByHandle(card.getAttribute("data-handle"));
      if (pick) changeQty(pick.variantId, -1);
    }
  });

  qv.querySelector("[data-qv-close]").addEventListener("click", closeQuickView);
  qv.addEventListener("close", function () { bar.classList.remove("is-away"); });
  qv.querySelector("[data-qv-variant]").addEventListener("change", function (event) {
    var variants = variantsOf(qvProduct);
    qvVariant = variants.filter(function (item) { return String(item.id) === event.target.value; })[0] || qvVariant;
    qv.querySelector("[data-qv-price]").textContent = money(qvVariant.price);
    if (qvVariant.image) qv.querySelector("[data-qv-photo]").src = qvVariant.image;
  });
  qv.querySelector("[data-qv-add]").addEventListener("click", function () {
    if (!qvProduct || !qvVariant || qvVariant.available === false) return;
    addPiece(qvProduct, qvVariant);
    closeQuickView();
  });

  cartBtn.addEventListener("click", function () {
    if (cartBtn.disabled || pieceCount() < 2) return;
    var items = picks.map(function (item) {
      return { id: Number(item.variantId), quantity: item.qty };
    });
    cartBtn.disabled = true;
    showCartError("");
    var send = window.bzAddProductItems
      ? window.bzAddProductItems(items)
      : fetch(routesRoot + "cart/add.js", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ items: items })
        }).then(function (response) { return response.json(); }).then(function (payload) {
          if (cartRejected(payload)) throw new Error(payload.description || "Carrello");
          var opener = document.querySelector("[data-cart-open]");
          if (opener) opener.click();
          else window.location.href = routesRoot + "cart";
          return payload;
        });
    Promise.resolve(send).then(function (payload) {
      if (window.bzAddProductItems && cartRejected(payload)) {
        throw new Error((payload && payload.description) || window.bzLastCartError || "Carrello");
      }
    }).catch(function (error) {
      showCartError((error && error.message && error.message !== "Carrello")
        ? error.message
        : (window.bzLastCartError || "Impossibile aggiungere al carrello. Verifica la disponibilità e riprova."));
    }).then(function () {
      if (pieceCount() >= 2) cartBtn.disabled = false;
    });
  });

  root.querySelectorAll("[data-product]").forEach(function (card) {
    var priceEl = card.querySelector(".card__price");
    if (priceEl) priceEl.textContent = money(card.getAttribute("data-price"));
  });

  window.addEventListener("resize", setBarPad);
  renderBar();
})();
