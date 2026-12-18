/* Honest Sports: categories, football jerseys by competition, shop and bulk team orders. */
(function () {
  "use strict";
  const { $, esc, fmt, icon, mountShop, productCard, waUrl, waForm, toast, addToCart, WA_ICON } = window.HB;
  const ART = window.ART;

  /* ---------- hero ---------- */
  $("#sHeroArt").innerHTML =
    `<div class="front">${ART.svg("jersey", { colour: "#0b1c35", pattern: "stripes", accent: "#ff6b35", team: "HONEST" })}</div>` +
    `<div class="back">${ART.svg("jersey", { colour: "#f7f7f7", view: "back", name: "Wanjiru", number: "9", accent: "#0b1c35" })}</div>`;
  const words = ["Football jerseys", "T-shirts", "Team kits", "Names and numbers", "Tracksuits", "Training wear", "Gym wear", "Schools", "Academies", "Tournaments"];
  $("#ticker").innerHTML = [...words, ...words].map((w) => `<span>${w}</span>•`).join("");

  /* ---------- shop and categories ---------- */
  const shop = mountShop($("#sportsShop"), { div: "sports", placeholder: "Search jerseys, T-shirts, kits, tracksuits…" });
  const goShop = () => $("#shop").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  const counts = {};
  window.PRODUCTS.filter((p) => p.div === "sports").forEach((p) => (counts[p.cat] = (counts[p.cat] || 0) + 1));
  $("#catTiles").innerHTML = window.CATEGORIES.sports
    .map((c) => `<button class="cat-tile${c.photo ? " has-photo" : ""}" data-cat="${c.id}">${c.photo ? `<img class="ct-photo" src="${esc(c.photo)}" alt="" loading="lazy">` : ""}${icon(c.icon)}<strong>${esc(c.label)}</strong><small>${counts[c.id] || 0} products</small></button>`)
    .join("");
  $("#catTiles").addEventListener("click", (e) => {
    const t = e.target.closest("[data-cat]");
    if (!t) return;
    shop.set({ cat: t.dataset.cat, col: "", q: "" });
    goShop();
  });

  /* ---------- match day photo strip ---------- */
  const strip = $("#photoStrip");
  if (strip) {
    const P = window.PHOTOS;
    strip.innerHTML = [
      [P.player, "Match day", "Jerseys with names and numbers"],
      [P.duel, "Team kits", "Shirt, shorts and socks"],
      [P.balls, "Training", "Bibs, balls and drills"],
      [P.gym, "Gym wear", "Built to move"],
    ].map(([src, t, s]) => `<figure><img src="${src}" alt="" loading="lazy"><figcaption><strong>${t}</strong><span>${s}</span></figcaption></figure>`).join("");
  }

  /* ---------- football jerseys by competition ---------- */
  const comps = window.COLLECTIONS;
  const KITS = ["Home", "Away", "Third"];
  const st = { col: comps[0].id, team: comps[0].teams[0], kit: "Home", size: "M", name: "", num: "" };

  $("#compGrid").innerHTML = comps
    .map((c) => {
      const src = c.image || c.photo;
      const pic = src ? `<img src="${esc(src)}" alt="" loading="lazy">` : ART.svg("jersey", { colour: "#ffffff", accent: c.colour, crest: false });
      return `<button class="comp" data-col="${c.id}" style="--c:${c.colour || "#0b1c35"}" aria-pressed="${c.id === st.col}">${pic}<span>${esc(c.label)}</span></button>`;
    })
    .join("");

  function renderConfig() {
    const c = comps.find((x) => x.id === st.col);
    const box = $("#compConfig");
    if (!c.licensed) {
      const list = window.PRODUCTS.filter((p) => p.div === "sports" && p.collection === c.id);
      box.innerHTML = `<div class="comp-list"><p class="kicker">${esc(c.label)}</p>
        <h3>${c.id === "custom" ? "Kits made in your colours" : "Wear Kenya with pride"}</h3>
        <div class="pgrid">${list.map(productCard).join("")}</div></div>`;
      return;
    }
    const p = window.PRODUCTS.find((x) => x.collection === c.id && x.licence === "official");
    box.innerHTML = `
      <div>
        <p class="kicker">${esc(c.label)}</p>
        <h3>Choose your team</h3>
        <div class="chips" role="group" aria-label="Team">${c.teams.map((t) => `<button class="chip${t === st.team ? " on" : ""}" aria-pressed="${t === st.team}" data-team="${esc(t)}">${esc(t)}</button>`).join("")}</div>
        <p class="form-hint" style="margin:16px 0 8px">Kit</p>
        <div class="chips" role="group" aria-label="Kit">${KITS.map((k) => `<button class="chip${k === st.kit ? " on" : ""}" aria-pressed="${k === st.kit}" data-kit="${k}">${k}</button>`).join("")}</div>
      </div>
      <div class="comp-fields">
        <label>Size<select data-f="size">${p.sizes.map((z) => `<option${z === st.size ? " selected" : ""}>${z}</option>`).join("")}</select></label>
        <div class="row2">
          <label>Name on back (optional)<input data-f="name" maxlength="12" value="${esc(st.name)}"></label>
          <label>Number (optional)<input data-f="num" inputmode="numeric" maxlength="2" value="${esc(st.num)}"></label>
        </div>
        <button class="btn orange full" data-add>Add ${esc(st.team)} ${st.kit.toLowerCase()} jersey · from ${fmt(p.price)}</button>
        <a class="btn line sm" target="_blank" rel="noopener" href="${waUrl(`Hello Honest Sports, I'd like a ${st.team} ${st.kit.toLowerCase()} jersey, size ${st.size}. What's the price and delivery time?`)}">${WA_ICON} Ask about this jersey</a>
        <p class="form-hint">Genuine shirt, ordered for you. We confirm the final price, name printing and delivery date before you pay.</p>
      </div>`;
  }

  $("#compGrid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-col]");
    if (!b) return;
    st.col = b.dataset.col;
    const c = comps.find((x) => x.id === st.col);
    if (c.teams) st.team = c.teams[0];
    document.querySelectorAll("#compGrid .comp").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    renderConfig();
  });

  $("#compConfig").addEventListener("click", (e) => {
    const team = e.target.closest("[data-team]");
    const kit = e.target.closest("[data-kit]");
    if (team) st.team = team.dataset.team;
    if (kit) st.kit = kit.dataset.kit;
    if (team || kit) return renderConfig();
    if (e.target.closest("[data-add]")) {
      const p = window.PRODUCTS.find((x) => x.collection === st.col && x.licence === "official");
      addToCart({ id: p.id, qty: 1, colour: p.colours[0].name, size: st.size, team: `${st.team} ${st.kit.toLowerCase()} shirt`, pname: st.name.toUpperCase(), pnum: st.num });
      toast(`Added ${st.team} ${st.kit.toLowerCase()} jersey to your cart`);
    }
  });
  $("#compConfig").addEventListener("input", (e) => {
    const f = e.target.dataset.f;
    if (!f) return;
    if (f === "num") e.target.value = e.target.value.replace(/\D/g, "").slice(0, 2);
    st[f] = e.target.value.trim();
  });
  $("#compConfig").addEventListener("change", (e) => {
    if (e.target.dataset.f === "size") renderConfig();
  });

  renderConfig();

  /* ---------- bulk team orders ---------- */
  $("#who").innerHTML = [
    ["school", "Schools", "Games kits and PE wear"],
    ["ball", "Football academies", "Kits for every age group"],
    ["building", "Companies", "Staff teams and corporate games"],
    ["trophy", "Tournaments", "Kits for every team in the draw"],
  ].map(([i, t, s]) => `<div>${icon(i)}<span><strong>${t}</strong><small>${s}</small></span></div>`).join("");
  $("#tiers").innerHTML = window.BULK_TIERS.map((t) => `<div><strong>${Math.round(t.off * 100)}% off</strong><span>from ${t.min} pieces</span></div>`).join("");
  waForm($("#bulkForm"), {
    intro: "Hello Honest Sports, we'd like a team kit quotation.",
    fields: [["type", "Organisation type"], ["org", "Organisation"], ["items", "Items"], ["players", "Players"], ["date", "Needed by"], ["notes", "Colours and notes"], ["name", "Name"]],
    required: ["org", "players", "name"],
    error: "Please add your organisation, the number of players and your name.",
    after: "I will send our crest and player list here.",
  });
})();
