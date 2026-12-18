/* Honest Brand & Customs: page-specific content for every page. */
(function () {
  "use strict";
  const { $, esc, faq, services, mountShop, productCard, waForm, byId } = window.HB;
  const ART = window.ART;
  const page = document.body.dataset.page;

  // FAQ blocks: <div class="faq" data-faq="sports general">
  document.querySelectorAll("[data-faq]").forEach((el) => {
    el.innerHTML = faq(el.dataset.faq.split(" ").flatMap((k) => window.FAQS[k] || []));
  });

  // Division cards (home and about).
  const divEl = $("#divisions");
  if (divEl) {
    const arts = { brand: ART.svg("polo", { colour: "#ff6b35" }), sports: ART.svg("jersey", { colour: "#ff6b35", pattern: "stripes" }), customs: ART.svg("container") };
    divEl.innerHTML = Object.entries(window.DIVISIONS)
      .map(([k, d], i) => `<a class="division d-${k} reveal" href="${d.page}">${k === "sports" ? `<img class="d-photo" src="${window.PHOTOS.stadium}" alt="" loading="lazy">` : ""}
        <span class="d-art" aria-hidden="true">${arts[k]}</span>
        <span class="num">0${i + 1}</span>
        <h3>${d.name}</h3>
        <p class="d-text">${d.text}</p>
        <p class="d-tag">${d.tagline}</p>
        <span class="more">Explore ${d.short} →</span></a>`)
      .join("");
  }

  if (page === "home") {
    $("#heroArt").innerHTML = [
      ["brand.html", ART.svg("polo", { colour: "#0b1c35" }), "Corporate uniforms", "Honest Brand"],
      ["sports.html", ART.svg("jersey", { colour: "#ff6b35", pattern: "hoops", accent: "#0b1c35" }), "Team jerseys", "Honest Sports"],
      ["customs.html", ART.svg("container"), "Cargo clearing", "Honest Customs"],
      ["sports.html#teams", '<img src="img/products/kenya-simbas-jersey.jpg" alt="">', "Football jerseys", "Honest Sports"],
    ]
      .map(([h, a, t, s]) => `<a class="tile" href="${h}">${a}<p>${t}</p><small>${s}</small></a>`)
      .join("");

    $("#featuredSports").innerHTML = ["custom-jersey", "team-kit", "team-tracksuit", "official-epl"].map((id) => productCard(byId(id))).join("");
    $("#featuredBrand").innerHTML = ["polo", "mug", "rollup", "bottle"].map((id) => productCard(byId(id))).join("");
    $("#showItems").innerHTML = [
      ["tee", "#f7f7f7"], ["cap", "#0b1c35"], ["mug", "#f7f7f7"], ["notebook", "#1d2026"],
      ["tote", "#e9dcc3"], ["cards", "#0b1c35"], ["bottle", "#ff6b35"], ["pen", "#1d2026"],
    ].map(([k, c]) => `<div>${ART.svg(k, { colour: c })}</div>`).join("");
    $("#customsPreview").innerHTML = services(window.CUSTOMS_SERVICES.slice(0, 3));

    // Real projects and reviews, only when the business has added some.
    if (window.PROJECTS.length || window.REVIEWS.length) {
      $("#work").hidden = false;
      $("#workGrid").innerHTML =
        window.PROJECTS.map((p) => `<article class="work">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">` : ""}<div><h3>${esc(p.title)}</h3><p class="sub">${esc(p.text || "")}</p></div></article>`).join("") +
        window.REVIEWS.map((r) => `<blockquote class="review"><p>“${esc(r.text)}”</p><cite>${esc(r.name)}</cite></blockquote>`).join("");
    }
  }

  if (page === "brand") {
    $("#pheroArt").innerHTML = ART.svg("polo", { colour: "#0b1c35" });
    $("#brandServices").innerHTML = services(window.BRAND_SERVICES);
    mountShop($("#brandShop"), { div: "brand", placeholder: "Search polos, mugs, banners, pens…" });
    waForm($("#brandQuote"), {
      intro: "Hello Honest Brand, I'd like a branding quote.",
      fields: [["item", "Item"], ["qty", "Quantity"], ["date", "Needed by"], ["details", "Details"], ["logo", "Logo"], ["name", "Name"], ["org", "Organisation"]],
      required: ["details", "name"],
      error: "Please add the details and your name.",
      after: "I will attach my logo here.",
    });
  }

  if (page === "customs") {
    $("#pheroArt").innerHTML = ART.svg("container");
    $("#customsServices").innerHTML = services(window.CUSTOMS_SERVICES);
    waForm($("#customsQuote"), {
      intro: "Hello Honest Customs, I'd like a clearing quote.",
      fields: [["service", "Service"], ["mode", "Mode"], ["port", "Entry/exit point"], ["goods", "Goods"], ["value", "Value"], ["eta", "Expected arrival"], ["name", "Name"]],
      required: ["goods", "name"],
      error: "Please describe the goods and add your name.",
      after: "I will attach my documents here.",
    });
  }

  if (page === "shop") {
    const params = new URLSearchParams(location.search);
    const shop = mountShop($("#allShop"), {
      initial: { q: params.get("q") || "", div: params.get("div") || "", cat: params.get("cat") || "" },
    });
    if (location.hash === "#search") shop.focusSearch();
  }

})();
