/* Honest Brand & Customs: page behaviour. */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const { whatsapp, phoneDisplay } = window.SITE;
  const fmt = (n) => "KES " + Math.round(n).toLocaleString("en-KE");
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const waUrl = (text) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${window.ICONS[name] || ""}</svg>`;

  /* ---------- product art (drawn, so the site needs no photos) ---------- */
  function art(kind, c) {
    const n = "#0b1d36";
    const shapes = {
      tee: `<path d="M38 22 20 34l9 16 9-5v53h44V45l9 5 9-16-18-12c-4 8-12 12-20 12s-16-4-22-12Z" fill="${c}"/><rect x="48" y="56" width="24" height="14" rx="2" fill="#fff" opacity=".85"/>`,
      hoodie: `<path d="M42 24c4-6 32-6 36 0l20 14-8 18-8-4v46H38V52l-8 4-8-18Z" fill="${c}"/><path d="M48 24c2 12 22 12 24 0" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><rect x="48" y="76" width="24" height="12" rx="2" fill="#fff" opacity=".3"/><rect x="50" y="52" width="20" height="10" rx="2" fill="#fff" opacity=".85"/>`,
      cap: `<path d="M24 72c0-24 16-38 36-38s36 14 36 38Z" fill="${c}"/><path d="M60 72h44c0 8-10 10-22 10H60Z" fill="${n}"/><rect x="48" y="52" width="24" height="10" rx="2" fill="#fff" opacity=".85"/>`,
      mug: `<rect x="30" y="34" width="48" height="58" rx="6" fill="#fff" stroke="${n}" stroke-width="4"/><path d="M78 48h8a10 10 0 0 1 0 20h-8" fill="none" stroke="${n}" stroke-width="4"/><circle cx="54" cy="63" r="12" fill="${c}"/>`,
      bottle: `<rect x="50" y="16" width="20" height="10" rx="2" fill="${n}"/><rect x="42" y="26" width="36" height="76" rx="12" fill="${c}"/><rect x="48" y="54" width="24" height="16" rx="2" fill="#fff" opacity=".85"/>`,
      notebook: `<rect x="32" y="20" width="56" height="80" rx="4" fill="${c}"/><rect x="32" y="20" width="8" height="80" fill="#000" opacity=".25"/><rect x="50" y="46" width="28" height="16" rx="2" fill="#fff" opacity=".85"/>`,
      tote: `<path d="M44 40c0-14 32-14 32 0" fill="none" stroke="${n}" stroke-width="4"/><path d="M30 40h60l-4 60H34Z" fill="${c}"/><circle cx="60" cy="70" r="12" fill="#ff6b1a"/>`,
      cards: `<rect x="22" y="44" width="64" height="40" rx="3" fill="#fff" stroke="#c9d3df" stroke-width="2" transform="rotate(-8 54 64)"/><rect x="34" y="40" width="64" height="40" rx="3" fill="${c}"/><rect x="42" y="50" width="18" height="18" rx="2" fill="#ff6b1a"/><path d="M66 54h24M66 62h16" stroke="#fff" stroke-width="3"/>`,
      rollup: `<rect x="40" y="14" width="40" height="84" fill="${c}"/><path d="M46 30h28M46 38h20" stroke="#fff" stroke-width="4"/><circle cx="60" cy="64" r="12" fill="#fff" opacity=".85"/><rect x="34" y="98" width="52" height="8" rx="2" fill="${n}"/>`,
      stickers: `<circle cx="44" cy="46" r="18" fill="${c}"/><circle cx="78" cy="50" r="14" fill="#ff6b1a"/><circle cx="54" cy="84" r="14" fill="#123a6b"/><circle cx="86" cy="84" r="10" fill="${c}"/>`,
      plaque: `<rect x="30" y="18" width="60" height="80" rx="4" fill="${c}"/><rect x="40" y="30" width="40" height="56" rx="2" fill="#e8c77a"/><path d="M48 44h24M48 54h24M52 64h16" stroke="${c}" stroke-width="3"/>`,
      pen: `<path d="M30 92 86 36l8 8-56 56-10 2Z" fill="${c}"/><path d="M80 42l8 8" stroke="#e8c77a" stroke-width="4"/><path d="M42 80l26-26" stroke="#fff" stroke-width="2" opacity=".5"/>`,
      key: `<circle cx="48" cy="48" r="18" fill="none" stroke="${n}" stroke-width="4"/><rect x="52" y="56" width="40" height="30" rx="4" fill="${c}"/><path d="M60 68h24M60 76h16" stroke="#fff" stroke-width="3"/>`,
    };
    return `<svg viewBox="0 0 120 120" class="art" aria-hidden="true">${shapes[kind] || ""}</svg>`;
  }

  /* ---------- static sections ---------- */
  function serviceCards(list) {
    return list
      .map((s) => `<article class="svc">${icon(s.icon)}<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`)
      .join("");
  }
  $("#brandServices").innerHTML = serviceCards(window.BRAND_SERVICES);
  $("#customsServices").innerHTML = serviceCards(window.CUSTOMS_SERVICES);

  $("#faqList").innerHTML = window.FAQS.map(
    (f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`
  ).join("");

  $("#year").textContent = new Date().getFullYear();
  const wa = $("#waLink");
  wa.href = waUrl("Hello Honest Brand & Customs, ");
  $("#waText").textContent = phoneDisplay;
  $("#telLink").href = "tel:+" + whatsapp;
  $("#telText").textContent = phoneDisplay;

  /* ---------- mobile menu ---------- */
  const menuBtn = $("#menuBtn");
  const nav = $("#nav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      nav.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- shop ---------- */
  let filter = "all";
  const productsEl = $("#products");

  function renderFilters() {
    $("#filters").innerHTML = window.CATEGORIES.map(
      (c) =>
        `<button role="tab" aria-selected="${c.id === filter}" class="chip${c.id === filter ? " on" : ""}" data-cat="${c.id}">${esc(c.label)}</button>`
    ).join("");
  }

  function renderProducts() {
    const list = window.PRODUCTS.filter((p) => filter === "all" || p.cat === filter);
    productsEl.innerHTML = list
      .map(
        (p) => `
      <article class="product" data-id="${p.id}">
        <div class="p-art" style="--tint:${p.color}22">${art(p.art, p.color)}</div>
        <div class="p-body">
          <h3>${esc(p.name)}</h3>
          <p class="p-price">${fmt(p.price)} <small>per piece${p.min > 1 ? ` · min ${p.min}` : ""}</small></p>
          <div class="p-controls">
            ${
              p.options
                ? `<label class="sr">Size</label><select class="p-opt" aria-label="Size for ${esc(p.name)}">${p.options
                    .map((o) => `<option>${o}</option>`)
                    .join("")}</select>`
                : ""
            }
            <input class="p-qty" type="number" min="${p.min}" step="1" value="${p.min}" aria-label="Quantity for ${esc(p.name)}">
            <button class="btn navy sm p-add">Add</button>
          </div>
        </div>
      </article>`
      )
      .join("");
  }

  $("#filters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    filter = b.dataset.cat;
    renderFilters();
    renderProducts();
  });

  productsEl.addEventListener("click", (e) => {
    if (!e.target.closest(".p-add")) return;
    const card = e.target.closest(".product");
    const p = window.PRODUCTS.find((x) => x.id === card.dataset.id);
    const qtyInput = $(".p-qty", card);
    let qty = Math.floor(Number(qtyInput.value));
    if (!Number.isFinite(qty) || qty < p.min) {
      qty = p.min;
      qtyInput.value = p.min;
      toast(`The minimum for this item is ${p.min}.`);
    }
    const opt = $(".p-opt", card)?.value || "";
    addToCart(p.id, opt, qty);
    toast(`Added ${qty} × ${p.name}${opt ? ` (${opt})` : ""}`);
  });

  /* ---------- cart ---------- */
  const KEY = "honest-cart-v1";
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    cart = [];
  }
  cart = cart.filter((l) => window.PRODUCTS.some((p) => p.id === l.id));

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable: cart lasts for this visit */
    }
  };
  const product = (id) => window.PRODUCTS.find((p) => p.id === id);
  const lineTotal = (l) => product(l.id).price * l.qty;
  const cartTotal = () => cart.reduce((s, l) => s + lineTotal(l), 0);

  function addToCart(id, opt, qty) {
    const line = cart.find((l) => l.id === id && l.opt === opt);
    if (line) line.qty += qty;
    else cart.push({ id, opt, qty });
    save();
    renderCart();
  }

  function renderCart() {
    const count = cart.reduce((s, l) => s + l.qty, 0);
    const badge = $("#cartCount");
    badge.hidden = count === 0;
    badge.textContent = count > 99 ? "99+" : count;
    $("#cartOpen").setAttribute("aria-label", `Open cart, ${count} item${count === 1 ? "" : "s"}`);

    const items = $("#cartItems");
    if (!cart.length) {
      items.innerHTML = `<div class="empty"><p>Your cart is empty.</p><a class="btn navy sm" href="#shop" data-close>Browse the shop</a></div>`;
    } else {
      items.innerHTML = cart
        .map((l, i) => {
          const p = product(l.id);
          return `<div class="line" data-i="${i}">
            <div class="l-art">${art(p.art, p.color)}</div>
            <div class="l-info">
              <strong>${esc(p.name)}</strong>
              <span>${l.opt ? `Size ${esc(l.opt)} · ` : ""}${fmt(p.price)} each</span>
              <div class="l-qty">
                <button class="q" data-d="-1" aria-label="Fewer">−</button>
                <span>${l.qty}</span>
                <button class="q" data-d="1" aria-label="More">+</button>
                <button class="rm" aria-label="Remove ${esc(p.name)}">Remove</button>
              </div>
            </div>
            <strong class="l-total">${fmt(lineTotal(l))}</strong>
          </div>`;
        })
        .join("");
    }
    $("#cartTotal").textContent = fmt(cartTotal());
    $("#checkout").hidden = !cart.length;
  }

  $("#cartItems").addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) return closeCart();
    const lineEl = e.target.closest(".line");
    if (!lineEl) return;
    const i = Number(lineEl.dataset.i);
    const l = cart[i];
    const p = product(l.id);
    if (e.target.closest(".rm")) {
      cart.splice(i, 1);
    } else if (e.target.closest(".q")) {
      const next = l.qty + Number(e.target.closest(".q").dataset.d);
      if (next < Math.max(1, p.min)) {
        if (p.min > 1) toast(`The minimum for this item is ${p.min}.`);
        return;
      }
      l.qty = next;
    } else return;
    save();
    renderCart();
  });

  const drawer = $("#cart");
  const scrim = $("#scrim");
  let lastFocus = null;
  function openCart() {
    lastFocus = document.activeElement;
    drawer.classList.add("open");
    drawer.removeAttribute("inert");
    drawer.setAttribute("aria-hidden", "false");
    scrim.hidden = false;
    document.body.classList.add("locked");
    $("#cartClose").focus();
  }
  function closeCart() {
    drawer.classList.remove("open");
    drawer.setAttribute("inert", "");
    drawer.setAttribute("aria-hidden", "true");
    scrim.hidden = true;
    document.body.classList.remove("locked");
    lastFocus?.focus();
  }
  $("#cartOpen").addEventListener("click", openCart);
  $("#cartClose").addEventListener("click", closeCart);
  scrim.addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) closeCart();
  });

  $("#checkout").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const err = $("#checkoutError");
    const name = f.name.value.trim();
    const area = f.area.value.trim();
    if (!name || !area) {
      err.textContent = "Please add your name and delivery area.";
      err.hidden = false;
      return;
    }
    err.hidden = true;
    const lines = cart.map((l) => {
      const p = product(l.id);
      return `• ${l.qty} × ${p.name}${l.opt ? ` (size ${l.opt})` : ""}: ${fmt(lineTotal(l))}`;
    });
    const msg = [
      "Hello Honest Brand & Customs, I'd like to order:",
      "",
      ...lines,
      "",
      `Estimated total: ${fmt(cartTotal())}`,
      `Name: ${name}`,
      `Delivery: ${area}`,
      f.notes.value.trim() ? `Notes: ${f.notes.value.trim()}` : "",
    ]
      .filter((x, i, a) => x !== "" || a[i - 1] !== "")
      .join("\n");
    window.open(waUrl(msg), "_blank", "noopener");
  });

  /* ---------- customs quote ---------- */
  $("#quoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    const err = $("#quoteError");
    const goods = f.goods.value.trim();
    const name = f.name.value.trim();
    if (!goods || !name) {
      err.textContent = "Please describe the goods and add your name.";
      err.hidden = false;
      (goods ? f.name : f.goods).focus();
      return;
    }
    err.hidden = true;
    const msg = [
      "Hello Honest Customs, I'd like a clearing quote.",
      "",
      `Service: ${f.service.value}`,
      `Mode: ${f.mode.value}`,
      `Entry/exit point: ${f.port.value}`,
      `Goods: ${goods}`,
      f.value.value.trim() ? `Value: ${f.value.value.trim()}` : "",
      f.eta.value ? `Expected arrival: ${f.eta.value}` : "",
      `Name: ${name}`,
      "",
      "I will attach my documents here.",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waUrl(msg), "_blank", "noopener");
  });

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(text) {
    const t = $("#toast");
    t.textContent = text;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 2600);
  }

  renderFilters();
  renderProducts();
  renderCart();
})();
