/* Honest Sports: categories, shop by team, Jersey Studio and bulk team orders. */
(function () {
  "use strict";
  const { $, $$, esc, fmt, icon, mountShop, waUrl, waForm, toast, tierFor } = window.HB;
  const ART = window.ART;
  const C = window.COLOURS;

  /* ---------- hero ---------- */
  $("#sHeroArt").innerHTML =
    `<div class="front">${ART.svg("jersey", { colour: "#0b1c35", pattern: "stripes", accent: "#ff6b35", team: "HONEST" })}</div>` +
    `<div class="back">${ART.svg("jersey", { colour: "#f7f7f7", view: "back", name: "Wanjiru", number: "9", accent: "#0b1c35" })}</div>`;
  const words = ["Football jerseys", "T-shirts", "Team kits", "Names and numbers", "Tracksuits", "Training wear", "Gym wear", "Schools", "Academies", "Tournaments"];
  $("#ticker").innerHTML = [...words, ...words].map((w) => `<span>${w}</span>•`).join("");

  /* ---------- shop, categories and teams ---------- */
  const shop = mountShop($("#sportsShop"), { div: "sports", placeholder: "Search jerseys, kits, tracksuits, bags…" });
  const goShop = () => $("#shop").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });

  const counts = {};
  window.PRODUCTS.filter((p) => p.div === "sports").forEach((p) => (counts[p.cat] = (counts[p.cat] || 0) + 1));
  $("#catTiles").innerHTML = window.CATEGORIES.sports
    .map((c) => `<button class="cat-tile" data-cat="${c.id}">${icon(c.icon)}<strong>${esc(c.label)}</strong><small>${counts[c.id] || 0} products</small></button>`)
    .join("");
  $("#catTiles").addEventListener("click", (e) => {
    const t = e.target.closest("[data-cat]");
    if (!t) return;
    shop.set({ cat: t.dataset.cat, col: "", q: "" });
    goShop();
  });

  const teamText = {
    epl: "Genuine club shirts, ordered for you",
    laliga: "Genuine club shirts, ordered for you",
    ucl: "Genuine shirts for Europe's top clubs",
    international: "Genuine national team shirts",
    kenyan: "Supporter jerseys and kits for local clubs",
    custom: "Your colours, crest, names and numbers",
  };
  $("#teamCards").innerHTML = window.COLLECTIONS
    .map((c) => `<button class="team-card${c.id === "custom" ? " custom" : ""}" data-col="${c.id}">
      <strong>${esc(c.label)}</strong><small>${teamText[c.id] || ""}</small>
      <span class="tag ${c.licensed ? "lic" : "hl"}">${c.licensed ? "Official licensed" : c.id === "custom" ? "Made for your team" : "Original Honest designs"}</span></button>`)
    .join("");
  $("#teamCards").addEventListener("click", (e) => {
    const t = e.target.closest("[data-col]");
    if (!t) return;
    if (t.dataset.col === "custom") {
      $("#studio").scrollIntoView({ behavior: "smooth" });
      return;
    }
    shop.set({ col: t.dataset.col, cat: "", q: "" });
    goShop();
  });

  /* ---------- Jersey Studio ---------- */
  const PRICE = { jersey: 1200, longSleeve: 200, embroidery: 200, fullKit: 1000 };
  const KIT = [C.red, C.royal, C.sky, C.navy, C.green, C.yellow, C.orange, C.black, C.white, C.maroon, C.purple];
  const SIZES = ["Kids 6-8", "Kids 10-12", "S", "M", "L", "XL", "XXL"];
  const STYLES = [["plain", "Plain"], ["stripes", "Stripes"], ["hoops", "Hoops"], ["sash", "Sash"], ["halves", "Halves"], ["panel", "Panels"]];

  const form = $("#studio-form");
  const st = { style: "stripes", c1: C.royal, c2: C.white, team: "", logo: "", long: false, finish: "print", kit: "jersey", preview: 0 };
  let roster = [
    { name: "", num: "1", size: "L" },
    { name: "", num: "2", size: "M" },
  ];

  // Start from a product when the visitor came from "Design a full team kit".
  const fromProduct = new URLSearchParams(location.search).get("design");
  if (fromProduct) {
    const p = window.HB.byId(fromProduct);
    if (p?.pattern) st.style = p.pattern;
    if (p?.art === "kit") st.kit = "full";
    if (p?.long) st.long = true;
  }

  $("#styleOpts").innerHTML = STYLES.map(([v, l]) => `<label class="style-opt"><input type="radio" name="style" value="${v}"${v === st.style ? " checked" : ""}>
      <span class="style-art" data-style="${v}"></span>${l}</label>`).join("");
  const swatches = (el, name, current) =>
    (el.innerHTML = KIT.map((c) => `<label class="swatch" style="--c:${c.hex}" title="${esc(c.name)}"><input type="radio" name="${name}" value="${esc(c.name)}"${c === current ? " checked" : ""}><span class="sr">${esc(c.name)}</span></label>`).join(""));
  swatches($("#c1"), "c1", st.c1);
  swatches($("#c2"), "c2", st.c2);
  form.kit.value = st.kit;
  form.sleeves.value = st.long ? "long" : "short";

  function unit() {
    return PRICE.jersey + (st.long ? PRICE.longSleeve : 0) + (st.finish === "embroidery" ? PRICE.embroidery : 0) + (st.kit === "full" ? PRICE.fullKit : 0);
  }

  function drawStyles() {
    $$(".style-art", form).forEach((el) => {
      el.innerHTML = ART.svg("jersey", { colour: st.c1.hex, accent: st.c2.hex, pattern: el.dataset.style, crest: false });
    });
  }

  function draw() {
    const kind = st.kit === "full" ? "kit" : "jersey";
    const p = roster[st.preview] || roster[0] || {};
    const common = { colour: st.c1.hex, accent: st.c2.hex, pattern: st.style, long: st.long, logo: st.logo };
    $("#mockFront").innerHTML = ART.svg(kind, { ...common, team: st.team, label: "Front of your jersey" });
    $("#mockBack").innerHTML = ART.svg(kind, { ...common, view: "back", name: p.name, number: p.num, label: "Back of your jersey" });
    $("#c1Name").textContent = st.c1.name;
    $("#c2Name").textContent = st.c2.name;

    const qty = roster.length;
    const off = tierFor(qty);
    const each = unit() * (1 - off);
    $("#estTotal").textContent = fmt(each * qty);
    $("#estDetail").textContent = `${qty} × ${fmt(each)}${off ? ` · ${Math.round(off * 100)}% team price` : ""}`;
  }

  function renderRoster() {
    $("#roster").innerHTML = roster
      .map((r, i) => `<tr data-i="${i}" class="${i === st.preview ? "sel" : ""}">
        <td><input class="r-name" maxlength="12" value="${esc(r.name)}" placeholder="Player ${i + 1}" aria-label="Name for player ${i + 1}"></td>
        <td><input class="r-num" inputmode="numeric" maxlength="2" value="${esc(r.num)}" aria-label="Number for player ${i + 1}"></td>
        <td><select class="r-size" aria-label="Size for player ${i + 1}">${SIZES.map((z) => `<option${z === r.size ? " selected" : ""}>${z}</option>`).join("")}</select></td>
        <td><button type="button" class="r-del" aria-label="Remove player ${i + 1}"${roster.length === 1 ? " disabled" : ""}>×</button></td></tr>`)
      .join("");
    $("#previewPlayer").innerHTML = roster.map((r, i) => `<option value="${i}"${i === st.preview ? " selected" : ""}>Preview: ${esc(r.name || `Player ${i + 1}`)}${r.num ? ` #${esc(r.num)}` : ""}</option>`).join("");
    $("#rosterCount").textContent = `${roster.length} player${roster.length === 1 ? "" : "s"}`;
    checkDupes();
  }

  function checkDupes() {
    const seen = {};
    const dupes = new Set();
    roster.forEach((r) => {
      if (!r.num) return;
      if (seen[r.num]) dupes.add(r.num);
      seen[r.num] = true;
    });
    const note = $("#dupNote");
    note.hidden = !dupes.size;
    note.textContent = dupes.size ? `Number ${[...dupes].join(", ")} is used more than once. That's fine for different squads; otherwise change it.` : "";
  }

  form.addEventListener("input", (e) => {
    const t = e.target;
    const row = t.closest("tr[data-i]");
    if (row) {
      const r = roster[Number(row.dataset.i)];
      if (t.classList.contains("r-name")) r.name = t.value.trim();
      if (t.classList.contains("r-num")) {
        t.value = t.value.replace(/\D/g, "").slice(0, 2);
        r.num = t.value;
      }
      if (t.classList.contains("r-size")) r.size = t.value;
      st.preview = Number(row.dataset.i);
      $$("#roster tr").forEach((tr) => tr.classList.toggle("sel", Number(tr.dataset.i) === st.preview));
      const opt = $("#previewPlayer").options[st.preview];
      if (opt) opt.textContent = `Preview: ${r.name || `Player ${st.preview + 1}`}${r.num ? ` #${r.num}` : ""}`;
      $("#previewPlayer").value = String(st.preview);
      checkDupes();
      draw();
      return;
    }
    if (t.name === "style") st.style = t.value;
    if (t.name === "c1") st.c1 = KIT.find((c) => c.name === t.value);
    if (t.name === "c2") st.c2 = KIT.find((c) => c.name === t.value);
    if (t.name === "team") st.team = t.value.trim();
    if (t.name === "sleeves") st.long = t.value === "long";
    if (t.name === "finish") st.finish = t.value;
    if (t.name === "kit") st.kit = t.value;
    if (["c1", "c2"].includes(t.name)) drawStyles();
    draw();
  });

  form.logo.addEventListener("change", () => {
    const file = form.logo.files[0];
    const err = $("#logoError");
    err.hidden = true;
    if (!file) return;
    if (!/^image\/(png|jpeg|webp|svg\+xml)$/.test(file.type)) {
      err.textContent = "Please choose a PNG, JPG, WebP or SVG image.";
      err.hidden = false;
      form.logo.value = "";
      return;
    }
    if (file.size > 3 * 1024 * 1024) {
      err.textContent = "That file is over 3 MB. Please choose a smaller image.";
      err.hidden = false;
      form.logo.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      st.logo = reader.result;
      $("#logoPrev").innerHTML = `<img src="${st.logo}" alt="Your crest">`;
      draw();
    };
    reader.readAsDataURL(file);
  });

  $("#roster").addEventListener("click", (e) => {
    const del = e.target.closest(".r-del");
    if (del && roster.length > 1) {
      roster.splice(Number(del.closest("tr").dataset.i), 1);
      st.preview = Math.min(st.preview, roster.length - 1);
      renderRoster();
      draw();
    }
  });
  $("#roster").addEventListener("focusin", (e) => {
    const row = e.target.closest("tr[data-i]");
    if (row && Number(row.dataset.i) !== st.preview) {
      st.preview = Number(row.dataset.i);
      $$("#roster tr").forEach((tr) => tr.classList.toggle("sel", Number(tr.dataset.i) === st.preview));
      $("#previewPlayer").value = String(st.preview);
      draw();
    }
  });
  $("#previewPlayer").addEventListener("change", (e) => {
    st.preview = Number(e.target.value);
    renderRoster();
    draw();
  });
  const nextNumber = () => {
    const used = new Set(roster.map((r) => r.num));
    for (let n = 1; n < 100; n++) if (!used.has(String(n))) return String(n);
    return "";
  };
  $("#addPlayer").addEventListener("click", () => {
    if (roster.length >= 200) return toast("For more than 200 players, send us a list on WhatsApp.");
    roster.push({ name: "", num: nextNumber(), size: roster[roster.length - 1]?.size || "M" });
    st.preview = roster.length - 1;
    renderRoster();
    draw();
    $$("#roster .r-name").at(-1).focus();
  });
  $("#addSquad").addEventListener("click", () => {
    while (roster.length < 11) roster.push({ name: "", num: nextNumber(), size: "M" });
    renderRoster();
    draw();
    toast("Squad filled to 11 players.");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const err = $("#studioError");
    const name = form.name.value.trim();
    if (!name) {
      err.textContent = "Please add your name so we know who to reply to.";
      err.hidden = false;
      form.name.focus();
      return;
    }
    err.hidden = true;
    const qty = roster.length;
    const off = tierFor(qty);
    const players = roster.map((r, i) => `${i + 1}. ${r.name || "(no name)"} · #${r.num || "-"} · ${r.size}`);
    const msg = [
      "Hello Honest Sports, I'd like a quotation for this jersey design:",
      "",
      `Team: ${st.team || "(not given)"}`,
      `Style: ${STYLES.find(([v]) => v === st.style)[1]}, ${st.long ? "long" : "short"} sleeves`,
      `Colours: ${st.c1.name} with ${st.c2.name}`,
      `Crest: ${st.finish === "embroidery" ? "embroidered" : "printed"}${st.logo ? " (I will send the logo file here)" : ""}`,
      `Kit: ${st.kit === "full" ? "jersey, shorts and socks" : "jersey only"}`,
      "",
      `Players (${qty}):`,
      ...players,
      "",
      `Estimate on the site: ${fmt(unit() * (1 - off) * qty)} (${fmt(unit() * (1 - off))} each${off ? `, ${Math.round(off * 100)}% team price` : ""})`,
      form.date.value ? `Needed by: ${form.date.value}` : null,
      form.notes.value.trim() ? `Notes: ${form.notes.value.trim()}` : null,
      `Name: ${name}`,
    ].filter((x) => x !== null);
    window.open(waUrl(msg.join("\n")), "_blank", "noopener");
  });

  drawStyles();
  renderRoster();
  draw();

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
  });
})();
