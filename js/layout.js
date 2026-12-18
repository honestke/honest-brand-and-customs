/* Honest Brand & Customs: shared layout, cart, product view and shop.
   Every page loads data.js, art.js and this file. */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const { whatsapp, phoneDisplay, location: place } = window.SITE;
  const D = window.DIVISIONS;
  const fmt = (n) => "KES " + Math.round(n).toLocaleString("en-KE");
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const waUrl = (text) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(text)}`;
  const icon = (name, cls = "") => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true">${window.ICONS[name] || ""}</svg>`;
  const WA_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8 19z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1-1.2 2 .9c-.2 1.2-1.2 2-2.4 1.8A7 7 0 0 1 8 10c-.2-1.2.6-2.2 1.8-2.4l.9 2z" fill="currentColor" stroke="none"/></svg>`;
  const page = document.body.dataset.page || "";

  const byId = (id) => window.PRODUCTS.find((p) => p.id === id);
  const catLabel = (p) => (window.CATEGORIES[p.div] || []).find((c) => c.id === p.cat)?.label || "";
  const collectionLabel = (p) => window.COLLECTIONS.find((c) => c.id === p.collection)?.label || "";
  const STATUS = {
    ready: { label: "Ready to buy", cls: "ok", note: "In stock. Delivered in 1 to 3 days within Nairobi, longer upcountry." },
    made: { label: "Made to order", cls: "made", note: "Made to order. Usually ready 5 to 10 working days after you approve the design." },
    sourced: { label: "Ordered for you", cls: "src", note: "Ordered from an authorised supplier. We confirm the price and delivery time before you pay." },
  };

  /* ---------- header ---------- */
  const navItems = [
    { href: "index.html", label: "Home", id: "home" },
    {
      href: "brand.html", label: "Honest Brand", id: "brand",
      sub: [["brand.html#services", "Branding services"], ["brand.html#shop", "Shop branded products"], ["brand.html#quote", "Request a branding quote"]],
    },
    {
      href: "sports.html", label: "Honest Sports", id: "sports",
      sub: [["sports.html#shop", "Sports shop"], ["sports.html#teams", "Shop by team"], ["sports.html#studio", "Jersey Studio"], ["sports.html#bulk", "Bulk team orders"]],
    },
    {
      href: "customs.html", label: "Honest Customs", id: "customs",
      sub: [["customs.html#services", "Clearing services"], ["customs.html#process", "How clearing works"], ["customs.html#quote", "Get a customs quote"]],
    },
    { href: "shop.html", label: "Shop all", id: "shop" },
    { href: "about.html", label: "About us", id: "about" },
    { href: "#contact", label: "Contact", id: "contact" },
  ];

  const logo = `<span class="logo-mark" aria-hidden="true">H</span><span class="logo-text"><strong>HONEST</strong><small>Brand &amp; Customs</small></span>`;

  function header() {
    const items = navItems
      .map((n) => {
        const current = n.id === page ? ' aria-current="page"' : "";
        if (!n.sub) return `<li><a href="${n.href}"${current}>${n.label}</a></li>`;
        return `<li class="has-sub">
          <div class="sub-row"><a href="${n.href}"${current}>${n.label}</a>
          <button class="sub-toggle" aria-expanded="false" aria-label="${n.label} menu"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button></div>
          <ul class="sub">${n.sub.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></li>`;
      })
      .join("");
    return `<a class="skip" href="#main">Skip to content</a>
    <header class="top">
      <div class="wrap top-in">
        <a class="logo" href="index.html" aria-label="Honest Brand and Customs, home">${logo}</a>
        <nav class="nav" id="nav" aria-label="Main">
          <div class="nav-head"><span class="logo">${logo}</span>
            <button class="icon-btn" id="menuClose" aria-label="Close menu"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
          <ul class="menu">${items}</ul>
          <div class="nav-foot"><span>Kenya · KES</span><a href="${waUrl("Hello Honest, ")}" target="_blank" rel="noopener">${WA_ICON} WhatsApp support</a></div>
        </nav>
        <div class="top-actions">
          <span class="locale" title="Prices in Kenyan shillings">Kenya · KES</span>
          <a class="icon-btn" href="shop.html#search" aria-label="Search products"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg></a>
          <button class="icon-btn" id="cartOpen" aria-label="Open cart">
            <svg viewBox="0 0 24 24"><path d="M6 6h15l-1.5 9h-12z"/><path d="M6 6 5 3H2"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>
            <span class="badge" id="cartCount" hidden>0</span>
          </button>
          <button class="icon-btn menu-btn" id="menuBtn" aria-label="Open menu" aria-expanded="false" aria-controls="nav">
            <svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
          </button>
        </div>
      </div>
    </header>
    <div class="scrim" id="navScrim" hidden></div>`;
  }

  function footer() {
    return `<section class="sec contact" id="contact">
      <div class="wrap contact-in">
        <div>
          <p class="kicker">Contact</p>
          <h2 class="title">Talk to us</h2>
          <p class="sub">Message us for branding orders, team kits, artwork, customs quotes or updates on your order. We reply during working hours, Monday to Saturday.</p>
        </div>
        <div class="contact-cards">
          <a class="card c-card" href="${waUrl("Hello Honest, ")}" target="_blank" rel="noopener">${WA_ICON}<div><strong>WhatsApp</strong><span>${esc(phoneDisplay)}</span></div></a>
          <a class="card c-card" href="tel:+${whatsapp}"><svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2"/></svg><div><strong>Call</strong><span>${esc(phoneDisplay)}</span></div></a>
          <div class="card c-card"><svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/></svg><div><strong>Location</strong><span>${esc(place)}</span></div></div>
        </div>
      </div>
    </section>
    <footer class="foot">
      <div class="wrap foot-grid">
        <div><div class="logo">${logo}</div><p class="foot-line">One company. Three divisions. One customer experience.</p></div>
        ${Object.values(D)
          .map((d) => `<div><h3>${d.name}</h3><p>${d.tagline}</p><a href="${d.page}">Visit ${d.short} →</a></div>`)
          .join("")}
      </div>
      <div class="wrap foot-base"><p>© ${new Date().getFullYear()} Honest Brand &amp; Customs. Prices are in Kenyan shillings and are confirmed with every order.</p>
        <p><a href="shop.html">Shop all</a> · <a href="about.html">About us</a> · <a href="#contact">Contact</a></p></div>
    </footer>
    <a class="fab-wa" href="${waUrl("Hello Honest, ")}" target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">${WA_ICON}</a>
    <div class="scrim" id="scrim" hidden></div>
    <aside class="drawer" id="cart" aria-label="Cart" aria-hidden="true" inert>
      <div class="drawer-head"><h2>Your cart</h2>
        <button class="icon-btn" id="cartClose" aria-label="Close cart"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      <div class="drawer-body" id="cartItems"></div>
      <form class="drawer-foot" id="checkout" novalidate>
        <div class="total"><span>Estimated total</span><strong id="cartTotal">KES 0</strong></div>
        <p class="tiny" id="cartSaving" hidden></p>
        <label>Your name<input name="name" required autocomplete="name"></label>
        <label>Delivery town or area<input name="area" required placeholder="e.g. Westlands, Nairobi"></label>
        <label>Artwork or notes (optional)<textarea name="notes" rows="2" placeholder="Logo colours, names to print, deadline…"></textarea></label>
        <p class="form-error" id="checkoutError" role="alert" hidden></p>
        <button class="btn orange full" type="submit">${WA_ICON} Order on WhatsApp</button>
        <p class="tiny">We confirm artwork, final price and delivery before you pay by M-Pesa or bank transfer.</p>
      </form>
    </aside>
    <dialog class="pmodal" id="pmodal" aria-labelledby="pmTitle"></dialog>
    <div class="toast" id="toast" role="status" aria-live="polite"></div>`;
  }

  $("#hb-header").outerHTML = header();
  $("#hb-footer").outerHTML = footer();

  /* ---------- navigation ---------- */
  const nav = $("#nav");
  const menuBtn = $("#menuBtn");
  const navScrim = $("#navScrim");
  function setMenu(open) {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    navScrim.hidden = !open;
    document.body.classList.toggle("locked", open);
    document.body.classList.toggle("nav-open", open);
    if (open) $("#menuClose").focus();
  }
  menuBtn.addEventListener("click", () => setMenu(true));
  $("#menuClose").addEventListener("click", () => setMenu(false));
  navScrim.addEventListener("click", () => setMenu(false));
  nav.addEventListener("click", (e) => {
    const t = e.target.closest(".sub-toggle");
    if (t) {
      const li = t.closest(".has-sub");
      const open = !li.classList.contains("open");
      $$(".has-sub.open", nav).forEach((x) => {
        x.classList.remove("open");
        $(".sub-toggle", x).setAttribute("aria-expanded", "false");
      });
      li.classList.toggle("open", open);
      t.setAttribute("aria-expanded", String(open));
      return;
    }
    if (e.target.closest("a") && nav.classList.contains("open")) setMenu(false);
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".has-sub")) $$(".has-sub.open", nav).forEach((x) => x.classList.remove("open"));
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

  /* ---------- pricing ---------- */
  function tierFor(qty) {
    let off = 0;
    for (const t of window.BULK_TIERS) if (qty >= t.min) off = t.off;
    return off;
  }
  /** Price per piece for a product at a quantity, with optional personalisation. */
  function unitPrice(p, qty, personalised) {
    const base = p.price + (personalised && p.personalise ? p.personalise : 0);
    return p.bulk ? base * (1 - tierFor(qty)) : base;
  }
  function tierText(p) {
    if (!p.bulk) return "";
    return window.BULK_TIERS.map((t) => `${Math.round(t.off * 100)}% off from ${t.min}`).join(" · ");
  }

  /* ---------- cart ---------- */
  const KEY = "honest-cart-v2";
  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem(KEY)) || [];
  } catch {
    cart = [];
  }
  cart = cart.filter((l) => byId(l.id) && Number.isInteger(l.qty) && l.qty > 0);

  const save = () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable: cart lasts for this visit */
    }
  };
  const productQty = (id) => cart.filter((l) => l.id === id).reduce((s, l) => s + l.qty, 0);
  const lineUnit = (l) => unitPrice(byId(l.id), productQty(l.id), !!(l.pname || l.pnum));
  const lineTotal = (l) => lineUnit(l) * l.qty;
  const cartTotal = () => cart.reduce((s, l) => s + lineTotal(l), 0);
  const listTotal = () => cart.reduce((s, l) => s + (byId(l.id).price + (l.pname || l.pnum ? byId(l.id).personalise || 0 : 0)) * l.qty, 0);
  const sameLine = (a, b) => ["id", "colour", "size", "team", "pname", "pnum"].every((k) => (a[k] || "") === (b[k] || ""));

  function addToCart(line) {
    const existing = cart.find((l) => sameLine(l, line));
    if (existing) existing.qty += line.qty;
    else cart.push(line);
    save();
    renderCart();
  }

  function describe(l) {
    return [l.colour, l.size && `size ${l.size}`, l.team, l.pname && `name ${l.pname}`, l.pnum && `no. ${l.pnum}`].filter(Boolean).join(" · ");
  }

  function renderCart() {
    const count = cart.reduce((s, l) => s + l.qty, 0);
    const badge = $("#cartCount");
    badge.hidden = count === 0;
    badge.textContent = count > 99 ? "99+" : count;
    $("#cartOpen").setAttribute("aria-label", `Open cart, ${count} item${count === 1 ? "" : "s"}`);
    const items = $("#cartItems");
    if (!cart.length) {
      items.innerHTML = `<div class="empty">${icon("shirt", "empty-ic")}<p>Your cart is empty.</p><a class="btn navy sm" href="shop.html" data-close>Browse the shop</a></div>`;
    } else {
      items.innerHTML = cart
        .map((l, i) => {
          const p = byId(l.id);
          const colour = (p.colours || []).find((c) => c.name === l.colour)?.hex;
          const off = p.bulk ? tierFor(productQty(l.id)) : 0;
          return `<div class="line" data-i="${i}">
            <div class="l-art">${window.ART.productSvg(p, { colour, name: l.pname, number: l.pnum })}</div>
            <div class="l-info">
              <strong>${esc(p.name)}</strong>
              <span>${esc(describe(l))}</span>
              <span>${p.priceFrom ? "from " : ""}${fmt(lineUnit(l))} each${off ? ` <em class="save">${Math.round(off * 100)}% team price</em>` : ""}</span>
              <div class="l-qty">
                <button class="q" data-d="-1" aria-label="Fewer">−</button>
                <span aria-live="polite">${l.qty}</span>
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
    const saving = listTotal() - cartTotal();
    $("#cartSaving").hidden = saving < 1;
    $("#cartSaving").textContent = `Includes ${fmt(saving)} in team and bulk discounts.`;
    $("#checkout").hidden = !cart.length;
  }

  $("#cartItems").addEventListener("click", (e) => {
    if (e.target.closest("[data-close]")) return closeCart();
    const lineEl = e.target.closest(".line");
    if (!lineEl) return;
    const i = Number(lineEl.dataset.i);
    const l = cart[i];
    const p = byId(l.id);
    if (e.target.closest(".rm")) {
      cart.splice(i, 1);
    } else if (e.target.closest(".q")) {
      const next = l.qty + Number(e.target.closest(".q").dataset.d);
      const others = productQty(l.id) - l.qty;
      if (next < 1) return;
      if (next + others < p.min) {
        toast(`The minimum for ${p.name} is ${p.min}.`);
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
    if (e.key !== "Escape") return;
    if (drawer.classList.contains("open")) closeCart();
    if (nav.classList.contains("open")) setMenu(false);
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
      (name ? f.area : f.name).focus();
      return;
    }
    const short = cart.map((l) => byId(l.id)).find((p) => productQty(p.id) < p.min);
    if (short) {
      err.textContent = `The minimum for ${short.name} is ${short.min}.`;
      err.hidden = false;
      return;
    }
    err.hidden = true;
    const lines = cart.map((l) => {
      const p = byId(l.id);
      const d = describe(l);
      return `• ${l.qty} × ${p.name}${d ? ` (${d})` : ""}: ${p.priceFrom ? "from " : ""}${fmt(lineTotal(l))}`;
    });
    const msg = [
      "Hello Honest, I'd like to order:",
      "",
      ...lines,
      "",
      `Estimated total: ${fmt(cartTotal())}`,
      `Name: ${name}`,
      `Delivery: ${area}`,
      f.notes.value.trim() && `Notes: ${f.notes.value.trim()}`,
    ]
      .filter((x) => x !== false && x !== undefined)
      .join("\n");
    window.open(waUrl(msg), "_blank", "noopener");
  });

  /* ---------- product card ---------- */
  function badges(p) {
    const s = STATUS[p.status];
    let b = `<span class="tag ${s.cls}">${s.label}</span>`;
    if (p.licence === "official") b += `<span class="tag lic">Official licensed</span>`;
    else if (p.badge) b += `<span class="tag hl">${esc(p.badge)}</span>`;
    return b;
  }

  function productCard(p) {
    const colours = p.colours || [];
    const dots = colours.length > 1
      ? `<div class="pc-dots" role="group" aria-label="Colours">${colours.slice(0, 6).map((c, i) =>
          `<button class="dot${i === 0 ? " on" : ""}" style="--c:${c.hex}" data-colour="${esc(c.hex)}" aria-label="${esc(c.name)}" title="${esc(c.name)}"></button>`).join("")}${colours.length > 6 ? `<span>+${colours.length - 6}</span>` : ""}</div>`
      : `<p class="pc-dots-text">${esc(colours[0]?.name || "")}</p>`;
    return `<article class="pcard" data-id="${p.id}">
      <a class="pc-art" href="#p=${p.id}" data-open="${p.id}" style="--tint:${(colours[0]?.hex || "#0b1c35")}1f" aria-label="${esc(p.name)}, view options">
        ${window.ART.productSvg(p, { colour: colours[0]?.hex })}
        <span class="pc-tags">${badges(p)}</span>
      </a>
      <div class="pc-body">
        <p class="pc-cat">${esc(p.collection && p.licence === "official" ? collectionLabel(p) : catLabel(p))}</p>
        <h3><a href="#p=${p.id}" data-open="${p.id}">${esc(p.name)}</a></h3>
        ${dots}
        <p class="pc-price">${p.priceFrom ? "<small>from</small> " : ""}${fmt(p.price)}<small>${p.min > 1 ? ` · min ${p.min}` : ""}${p.bulk ? " · team prices" : ""}</small></p>
        <div class="pc-actions">
          <button class="btn navy sm" data-open="${p.id}">${p.status === "sourced" ? "Request this" : "Choose options"}</button>
          <a class="wa-mini" href="${waUrl(`Hello Honest, I have a question about: ${p.name}`)}" target="_blank" rel="noopener" aria-label="Ask about ${esc(p.name)} on WhatsApp">${WA_ICON}</a>
        </div>
      </div>
    </article>`;
  }

  // Card interactions (delegated, work for every grid on the page).
  document.addEventListener("click", (e) => {
    const dot = e.target.closest(".pcard .dot");
    if (dot) {
      e.preventDefault();
      const card = dot.closest(".pcard");
      const p = byId(card.dataset.id);
      $$(".dot", card).forEach((d) => d.classList.toggle("on", d === dot));
      $(".pc-art", card).firstElementChild.outerHTML = window.ART.productSvg(p, { colour: dot.dataset.colour });
      $(".pc-art", card).style.setProperty("--tint", dot.dataset.colour + "1f");
      card.dataset.colour = dot.dataset.colour;
      return;
    }
    const opener = e.target.closest("[data-open]");
    if (opener) {
      e.preventDefault();
      openProduct(opener.dataset.open, { colour: opener.closest(".pcard")?.dataset.colour });
    }
  });

  /* ---------- product detail ---------- */
  const modal = $("#pmodal");
  let modalReturn = null;

  function openProduct(id, opts = {}) {
    const p = byId(id);
    if (!p) return;
    modalReturn = document.activeElement;
    const colours = p.colours || [];
    const state = {
      colour: colours.find((c) => c.hex === opts.colour) || colours[0],
      view: "front",
      qty: p.min,
      pname: "",
      pnum: "",
    };
    const personal = p.custom || p.personalise;
    const views = window.ART.views(p);
    const s = STATUS[p.status];

    modal.innerHTML = `<form method="dialog" class="pm" novalidate>
      <button class="icon-btn pm-close" value="close" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
      <div class="pm-gallery">
        <div class="pm-main" id="pmMain"></div>
        ${views.length > 1 ? `<div class="pm-thumbs" role="group" aria-label="Views">${views.map((v) => `<button type="button" class="pm-thumb" data-view="${v}" aria-label="${v} view"></button>`).join("")}</div>` : ""}
      </div>
      <div class="pm-info">
        <p class="pc-cat">${esc(D[p.div].name)} · ${esc(catLabel(p))}</p>
        <h2 id="pmTitle">${esc(p.name)}</h2>
        <div class="pm-tags">${badges(p)}</div>
        <p class="pm-price" id="pmPrice"></p>
        <p class="pm-desc">${esc(p.desc || "")}</p>
        ${colours.length > 1 ? `<fieldset class="pm-field"><legend>Colour: <span id="pmColourName"></span></legend><div class="swatches">${colours.map((c) =>
          `<label class="swatch" style="--c:${c.hex}" title="${esc(c.name)}"><input type="radio" name="colour" value="${esc(c.name)}"${c === state.colour ? " checked" : ""}><span class="sr">${esc(c.name)}</span></label>`).join("")}</div></fieldset>` : ""}
        ${p.sizes ? `<label class="pm-field">Size<select name="size">${p.sizes.map((z) => `<option>${z}</option>`).join("")}</select></label>` : ""}
        ${p.askTeam ? `<label class="pm-field">Club or team, kit and season<input name="team" required placeholder="e.g. home shirt, 2026/27 season"></label>` : ""}
        ${personal ? `<div class="pm-row"><label class="pm-field">Name on back${p.personalise ? ` (+${fmt(p.personalise)})` : ""}<input name="pname" maxlength="12" placeholder="Optional"></label>
          <label class="pm-field">Number<input name="pnum" inputmode="numeric" maxlength="2" placeholder="0-99"></label></div>` : ""}
        <div class="pm-buy">
          <div class="stepper" role="group" aria-label="Quantity">
            <button type="button" data-step="-1" aria-label="Fewer">−</button>
            <input name="qty" type="number" inputmode="numeric" min="${p.min}" value="${p.min}" aria-label="Quantity">
            <button type="button" data-step="1" aria-label="More">+</button>
          </div>
          <button type="button" class="btn orange" id="pmAdd">Add to cart</button>
        </div>
        <p class="form-error" id="pmError" role="alert" hidden></p>
        ${p.bulk ? `<p class="pm-tiers">${icon("users")} Team and bulk prices: ${tierText(p)}</p>` : ""}
        <p class="pm-note">${icon("check")} ${s.note}${p.min > 1 ? ` Minimum order ${p.min} pieces.` : ""}</p>
        ${p.licence === "official" ? `<p class="pm-note">${icon("check")} Genuine licensed merchandise only. We never sell copies of club or national team kits.</p>` : ""}
        <div class="pm-more">
          <a class="btn line sm" id="pmWa" target="_blank" rel="noopener">${WA_ICON} Ask on WhatsApp</a>
          ${p.custom ? `<a class="btn line sm" href="sports.html?design=${p.id}#studio">${icon("palette")} Design a full team kit</a>` : ""}
        </div>
      </div>
    </form>`;

    const f = $("form", modal);
    const draw = () => {
      $("#pmMain").innerHTML = window.ART.productSvg(p, { colour: state.colour?.hex, view: state.view, name: state.pname, number: state.pnum });
      $("#pmMain").style.setProperty("--tint", (state.colour?.hex || "#0b1c35") + "1f");
      $$(".pm-thumb", modal).forEach((b) => {
        b.innerHTML = window.ART.productSvg(p, { colour: state.colour?.hex, view: b.dataset.view, name: state.pname, number: state.pnum });
        b.classList.toggle("on", b.dataset.view === state.view);
        b.setAttribute("aria-pressed", String(b.dataset.view === state.view));
      });
      if ($("#pmColourName")) $("#pmColourName").textContent = state.colour.name;
      const unit = unitPrice(p, state.qty + productQty(p.id), !!(state.pname || state.pnum));
      const off = p.bulk ? tierFor(state.qty + productQty(p.id)) : 0;
      $("#pmPrice").innerHTML = `${p.priceFrom ? "<small>from</small> " : ""}${fmt(unit)} <small>each</small>${off ? ` <span class="save">${Math.round(off * 100)}% team price</span>` : ""}
        <span class="pm-sub">Total for ${state.qty}: ${p.priceFrom ? "from " : ""}${fmt(unit * state.qty)}</span>`;
      $("#pmWa").href = waUrl(`Hello Honest, I'm interested in: ${p.name}${state.colour ? ` (${state.colour.name})` : ""}, quantity ${state.qty}.`);
    };

    f.addEventListener("input", (e) => {
      const t = e.target;
      if (t.name === "colour") {
        state.colour = colours.find((c) => c.name === t.value);
      } else if (t.name === "pname") {
        state.pname = t.value.trim();
        if (window.ART.views(p).length > 1) state.view = "back";
      } else if (t.name === "pnum") {
        t.value = t.value.replace(/\D/g, "").slice(0, 2);
        state.pnum = t.value;
        if (window.ART.views(p).length > 1) state.view = "back";
      } else if (t.name === "qty") {
        const n = Math.floor(Number(t.value));
        if (Number.isFinite(n) && n > 0) state.qty = n;
      }
      draw();
    });
    f.qty.addEventListener("change", () => {
      if (!(state.qty >= p.min)) state.qty = p.min;
      f.qty.value = state.qty;
      draw();
    });
    f.addEventListener("click", (e) => {
      const step = e.target.closest("[data-step]");
      if (step) {
        state.qty = Math.max(p.min, state.qty + Number(step.dataset.step));
        f.qty.value = state.qty;
        draw();
      }
      const th = e.target.closest(".pm-thumb");
      if (th) {
        state.view = th.dataset.view;
        draw();
      }
    });
    $("#pmAdd").addEventListener("click", () => {
      const err = $("#pmError");
      const team = f.team?.value.trim();
      if (p.askTeam && !team) {
        err.textContent = "Tell us which club or team, and the kit and season.";
        err.hidden = false;
        f.team.focus();
        return;
      }
      if (state.qty < p.min) {
        err.textContent = `The minimum for this item is ${p.min}.`;
        err.hidden = false;
        return;
      }
      err.hidden = true;
      addToCart({
        id: p.id,
        qty: state.qty,
        colour: colours.length > 1 ? state.colour.name : "",
        size: f.size?.value || "",
        team: team || "",
        pname: state.pname.toUpperCase(),
        pnum: state.pnum,
      });
      modal.close();
      toast(`Added ${state.qty} × ${p.name}`);
      openCart();
    });

    draw();
    modal.showModal();
    history.replaceState(null, "", `#p=${p.id}`);
  }

  modal.addEventListener("close", () => {
    if (location.hash.startsWith("#p=")) history.replaceState(null, "", location.pathname + location.search);
    if (modalReturn && document.contains(modalReturn) && !drawer.classList.contains("open")) modalReturn.focus();
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });

  /* ---------- shop (search, filters, grid) ---------- */
  function mountShop(root, opts = {}) {
    const scope = window.PRODUCTS.filter((p) => !opts.div || p.div === opts.div);
    const cats = opts.div ? window.CATEGORIES[opts.div] : [...window.CATEGORIES.brand, ...window.CATEGORIES.sports];
    const sizes = [...new Set(scope.flatMap((p) => p.sizes || []))];
    const colourMap = new Map();
    scope.forEach((p) => (p.colours || []).forEach((c) => !c.name.startsWith("Your") && colourMap.set(c.name, c.hex)));
    const maxPrice = Math.max(...scope.map((p) => p.price));
    const statuses = [...new Set(scope.map((p) => p.status))];
    const showCollections = scope.some((p) => p.collection);

    const st = { q: "", div: "", cat: "", col: "", sizes: new Set(), colours: new Set(), max: maxPrice, status: new Set(), sort: "featured", ...opts.initial };
    if (st.sizes instanceof Array) st.sizes = new Set(st.sizes);

    root.classList.add("shop");
    root.innerHTML = `
      <div class="shop-bar">
        <div class="search" role="search">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/></svg>
          <input type="search" class="s-input" placeholder="${esc(opts.placeholder || "Search jerseys, polos, mugs, banners…")}" aria-label="Search products"
            role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="${root.id}-sugg" autocomplete="off">
          <ul class="sugg" id="${root.id}-sugg" role="listbox" hidden></ul>
        </div>
        <label class="sort">Sort<select class="s-sort">
          <option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="ready">Ready to buy first</option><option value="name">Name</option>
        </select></label>
        <button class="btn line sm f-toggle" aria-expanded="false">${icon("clipboard")} Filters</button>
      </div>
      <div class="shop-layout">
        <aside class="filters" aria-label="Filters">
          ${opts.div ? "" : `<fieldset><legend>Division</legend><div class="chips f-div">
            <button class="chip" data-v="">All</button>${["brand", "sports"].map((d) => `<button class="chip" data-v="${d}">${D[d].name}</button>`).join("")}</div></fieldset>`}
          <fieldset><legend>Category</legend><div class="chips f-cat"><button class="chip" data-v="">All</button>${cats.map((c) => `<button class="chip" data-v="${c.id}">${esc(c.label)}</button>`).join("")}</div></fieldset>
          ${showCollections ? `<fieldset><legend>Shop by team</legend><div class="chips f-col"><button class="chip" data-v="">All</button>${window.COLLECTIONS.map((c) => `<button class="chip" data-v="${c.id}">${esc(c.label)}</button>`).join("")}</div></fieldset>` : ""}
          ${sizes.length ? `<fieldset><legend>Size</legend><div class="checks f-size">${sizes.map((z) => `<label class="check"><input type="checkbox" value="${esc(z)}">${esc(z)}</label>`).join("")}</div></fieldset>` : ""}
          <fieldset><legend>Colour</legend><div class="swatches f-colour">${[...colourMap].map(([n, h]) =>
            `<label class="swatch sm" style="--c:${h}" title="${esc(n)}"><input type="checkbox" value="${esc(n)}"><span class="sr">${esc(n)}</span></label>`).join("")}</div></fieldset>
          <fieldset><legend>Price up to <output class="f-max-out"></output></legend><input type="range" class="f-max" min="300" max="${maxPrice}" step="100" value="${st.max}" aria-label="Maximum price"></fieldset>
          <fieldset><legend>Availability</legend><div class="checks f-status">${statuses.map((s) => `<label class="check"><input type="checkbox" value="${s}">${STATUS[s].label}</label>`).join("")}</div></fieldset>
          <button class="btn line sm f-reset">Clear filters</button>
        </aside>
        <div>
          <p class="shop-count" aria-live="polite"></p>
          <div class="pgrid"></div>
        </div>
      </div>`;

    const input = $(".s-input", root);
    const sugg = $(".sugg", root);
    const grid = $(".pgrid", root);

    const haystack = (p) =>
      [p.name, p.desc, p.tags || "", catLabel(p), collectionLabel(p), D[p.div].name, ...(p.colours || []).map((c) => c.name), p.licence === "official" ? "official licensed club" : ""].join(" ").toLowerCase();
    // Every search word must start a word in the product's text ("red" finds Red, not "ordered").
    const words = new Map(scope.map((p) => [p.id, haystack(p).split(/[^a-z0-9]+/).filter(Boolean)]));
    const matchesQ = (p, q) => q.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).every((w) => words.get(p.id).some((x) => x.startsWith(w)));

    function results() {
      let list = scope.filter((p) =>
        (!st.q || matchesQ(p, st.q)) &&
        (!st.div || p.div === st.div) &&
        (!st.cat || p.cat === st.cat) &&
        (!st.col || p.collection === st.col) &&
        (!st.sizes.size || (p.sizes || []).some((z) => st.sizes.has(z))) &&
        (!st.colours.size || (p.colours || []).some((c) => st.colours.has(c.name))) &&
        p.price <= st.max &&
        (!st.status.size || st.status.has(p.status))
      );
      const order = { ready: 0, made: 1, sourced: 2 };
      if (st.sort === "low") list.sort((a, b) => a.price - b.price);
      if (st.sort === "high") list.sort((a, b) => b.price - a.price);
      if (st.sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
      if (st.sort === "ready") list.sort((a, b) => order[a.status] - order[b.status]);
      return list;
    }

    function syncControls() {
      const mark = (sel, v) => $$(`${sel} .chip`, root).forEach((c) => {
        c.classList.toggle("on", c.dataset.v === v);
        c.setAttribute("aria-pressed", String(c.dataset.v === v));
      });
      mark(".f-div", st.div);
      mark(".f-cat", st.cat);
      mark(".f-col", st.col);
      $$(".f-size input", root).forEach((i) => (i.checked = st.sizes.has(i.value)));
      $$(".f-colour input", root).forEach((i) => (i.checked = st.colours.has(i.value)));
      $$(".f-status input", root).forEach((i) => (i.checked = st.status.has(i.value)));
      $(".f-max", root).value = st.max;
      $(".f-max-out", root).textContent = fmt(st.max);
      $(".s-sort", root).value = st.sort;
      if (input.value !== st.q) input.value = st.q;
    }

    function render() {
      syncControls();
      const list = results();
      const active = [st.q && `“${st.q}”`, st.cat && cats.find((c) => c.id === st.cat)?.label, st.col && window.COLLECTIONS.find((c) => c.id === st.col)?.label].filter(Boolean);
      $(".shop-count", root).textContent = `${list.length} product${list.length === 1 ? "" : "s"}${active.length ? ` for ${active.join(", ")}` : ""}`;
      grid.innerHTML = list.length
        ? list.map(productCard).join("")
        : `<div class="no-results">${icon("clipboard", "empty-ic")}<h3>Nothing matches yet</h3><p>Try fewer filters, or tell us what you need and we will source or make it.</p>
            <div class="row-btns"><button class="btn navy sm f-reset2">Clear filters</button><a class="btn line sm" target="_blank" rel="noopener" href="${waUrl(`Hello Honest, I'm looking for: ${st.q || "a product not listed on the site"}`)}">${WA_ICON} Ask us</a></div></div>`;
    }

    // suggestions
    let active = -1;
    function showSugg() {
      const q = input.value.trim();
      if (q.length < 2) {
        sugg.hidden = true;
        input.setAttribute("aria-expanded", "false");
        return;
      }
      const list = scope.filter((p) => matchesQ(p, q)).slice(0, 6);
      active = -1;
      sugg.innerHTML = list.length
        ? list.map((p, i) => `<li role="option" id="${root.id}-o${i}" data-id="${p.id}" aria-selected="false"><span class="s-art">${window.ART.productSvg(p, { colour: p.colours?.[0]?.hex })}</span><span><strong>${esc(p.name)}</strong><small>${esc(D[p.div].short)} · ${esc(catLabel(p))} · ${fmt(p.price)}</small></span></li>`).join("")
        : `<li class="s-none" role="option" aria-disabled="true">No products match. Press Enter to search anyway.</li>`;
      sugg.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }
    function moveActive(d) {
      const opts2 = $$("li[data-id]", sugg);
      if (!opts2.length) return;
      active = (active + d + opts2.length) % opts2.length;
      opts2.forEach((o, i) => o.setAttribute("aria-selected", String(i === active)));
      input.setAttribute("aria-activedescendant", opts2[active].id);
    }
    let debounce;
    input.addEventListener("input", () => {
      showSugg();
      clearTimeout(debounce);
      debounce = setTimeout(() => {
        st.q = input.value.trim();
        render();
      }, 180);
    });
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); moveActive(1); }
      else if (e.key === "ArrowUp") { e.preventDefault(); moveActive(-1); }
      else if (e.key === "Escape") { sugg.hidden = true; input.setAttribute("aria-expanded", "false"); }
      else if (e.key === "Enter") {
        e.preventDefault();
        const o = $$("li[data-id]", sugg)[active];
        sugg.hidden = true;
        input.setAttribute("aria-expanded", "false");
        if (o) openProduct(o.dataset.id);
        else { st.q = input.value.trim(); render(); }
      }
    });
    input.addEventListener("blur", () => setTimeout(() => { sugg.hidden = true; input.setAttribute("aria-expanded", "false"); }, 150));
    sugg.addEventListener("mousedown", (e) => {
      const o = e.target.closest("li[data-id]");
      if (o) { e.preventDefault(); sugg.hidden = true; openProduct(o.dataset.id); }
    });

    // filters
    root.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (chip) {
        const group = chip.parentElement;
        if (group.classList.contains("f-div")) { st.div = chip.dataset.v; st.cat = ""; }
        if (group.classList.contains("f-cat")) st.cat = chip.dataset.v;
        if (group.classList.contains("f-col")) st.col = chip.dataset.v;
        render();
      }
      if (e.target.closest(".f-reset, .f-reset2")) {
        Object.assign(st, { q: "", div: "", cat: "", col: "", max: maxPrice, sizes: new Set(), colours: new Set(), status: new Set() });
        render();
      }
      const ft = e.target.closest(".f-toggle");
      if (ft) {
        const open = root.classList.toggle("filters-open");
        ft.setAttribute("aria-expanded", String(open));
      }
    });
    root.addEventListener("change", (e) => {
      const t = e.target;
      const toggle = (set) => (t.checked ? set.add(t.value) : set.delete(t.value));
      if (t.closest(".f-size")) toggle(st.sizes);
      else if (t.closest(".f-colour")) toggle(st.colours);
      else if (t.closest(".f-status")) toggle(st.status);
      else if (t.classList.contains("s-sort")) st.sort = t.value;
      else return;
      render();
    });
    $(".f-max", root).addEventListener("input", (e) => {
      st.max = Number(e.target.value);
      render();
    });

    render();
    return {
      set(patch) {
        Object.assign(st, patch);
        render();
      },
      focusSearch: () => input.focus(),
    };
  }

  /* ---------- helpers for pages ---------- */
  function faq(list) {
    return list.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("");
  }
  function services(list) {
    return list.map((s) => `<article class="svc reveal">${icon(s.icon)}<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></article>`).join("");
  }
  /** Sends a form's labelled values to WhatsApp. `fields` = [[name, label], ...]. */
  function waForm(form, { intro, fields, required = [], error, after }) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const err = $(".form-error", form);
      const missing = required.map((n) => form.elements[n]).find((el) => !String(el.value).trim());
      if (missing) {
        err.textContent = error;
        err.hidden = false;
        missing.focus();
        return;
      }
      err.hidden = true;
      const lines = fields
        .map(([n, label]) => {
          const els = [...form.querySelectorAll(`[name="${n}"]`)];
          if (!els.length) return "";
          const v = ["checkbox", "radio"].includes(els[0].type)
            ? els.filter((x) => x.checked).map((x) => x.value).join(", ")
            : String(els[0].value).trim();
          return v ? `${label}: ${v}` : "";
        })
        .filter(Boolean);
      window.open(waUrl([intro, "", ...lines, after ? "" : null, after].filter((x) => x !== null && x !== undefined).join("\n")), "_blank", "noopener");
    });
  }

  // Reveal on scroll (skipped when the visitor prefers less motion).
  function reveal() {
    const els = $$(".reveal:not(.in)");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { rootMargin: "0px 0px -40px 0px" });
    els.forEach((el) => io.observe(el));
  }

  window.HB = { $, $$, fmt, esc, waUrl, icon, WA_ICON, toast, productCard, openProduct, mountShop, addToCart, unitPrice, tierFor, faq, services, waForm, reveal, byId };

  renderCart();
  // Run page scripts first, then open a linked product and start reveal.
  window.addEventListener("DOMContentLoaded", () => {
    reveal();
    const m = location.hash.match(/^#p=([\w-]+)/);
    if (m) openProduct(m[1]);
  });
})();
