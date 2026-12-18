/* Honest Brand & Customs: product drawings.
   Every product picture is drawn here so it can take the colour, pattern, crest,
   name and number the customer picks. Replace with photos later by setting
   `image` (and optionally `imageBack`) on a product in data.js. */
(function () {
  "use strict";
  let uid = 0;
  const NAVY = "#0b1c35";
  const ORANGE = "#ff6b35";

  function lum(hex) {
    const n = parseInt(hex.replace("#", ""), 16);
    const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  const ink = (hex) => (lum(hex) > 0.45 ? NAVY : "#ffffff");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  // A second colour that reads well against the main colour.
  function accentFor(hex) {
    return lum(hex) > 0.45 ? NAVY : hex.toLowerCase() === "#f7f7f7" ? NAVY : "#ffffff";
  }

  const SHIRT =
    "M40 20 22 30 14 52l14 6 4-12v58h56V46l4 12 14-6-8-22-18-10c-4 8-12 11-20 11s-16-3-20-11Z";
  const LONG =
    "M40 20 24 28 12 86l12 2 8-36v52h56V52l8 36 12-2-12-58-16-8c-4 8-12 11-20 11s-16-3-20-11Z";

  function pattern(kind, id, accent) {
    switch (kind) {
      case "stripes":
        return [36, 52, 68, 84].map((x) => `<rect x="${x}" y="10" width="8" height="100" fill="${accent}"/>`).join("");
      case "hoops":
        return [40, 58, 76, 94].map((y) => `<rect x="0" y="${y}" width="120" height="9" fill="${accent}"/>`).join("");
      case "sash":
        return `<path d="M24 26 40 20 98 96 88 106Z" fill="${accent}"/>`;
      case "halves":
        return `<rect x="60" y="0" width="60" height="120" fill="${accent}"/>`;
      case "panel":
        return `<rect x="0" y="0" width="38" height="120" fill="${accent}"/><rect x="82" y="0" width="38" height="120" fill="${accent}"/>`;
      default:
        return "";
    }
  }

  function jersey(o) {
    const id = "j" + ++uid;
    const body = o.long ? LONG : SHIRT;
    const back = o.view === "back";
    const accent = o.accent || accentFor(o.colour);
    const txt = o.pattern && o.pattern !== "plain" ? "#ffffff" : ink(o.colour);
    const stroke = lum(o.colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : "";
    let marks = "";
    if (back) {
      const name = (o.name || "").toUpperCase().slice(0, 12);
      const num = String(o.number ?? "").slice(0, 2);
      const outline = `stroke="${txt === "#ffffff" ? NAVY : "#ffffff"}" stroke-width="1.2" paint-order="stroke"`;
      if (name) marks += `<text x="60" y="47" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="${name.length > 9 ? 8 : 10}" letter-spacing=".5" fill="${txt}" ${outline}>${esc(name)}</text>`;
      if (num) marks += `<text x="60" y="86" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="34" fill="${txt}" ${outline}>${esc(num)}</text>`;
      marks += `<path d="M46 21c4 3 9 4 14 4s10-1 14-4" fill="none" stroke="${accent}" stroke-width="3"/>`;
    } else {
      marks += `<path d="M44 21 60 36 76 21" fill="none" stroke="${accent}" stroke-width="4" stroke-linejoin="round"/>`;
      if (o.logo) {
        marks += `<image href="${o.logo}" x="66" y="40" width="14" height="14" preserveAspectRatio="xMidYMid meet"/>`;
      } else if (o.crest !== false) {
        marks += `<path d="M73 40h10v6c0 5-5 8-5 8s-5-3-5-8Z" fill="${accent}" stroke="${txt}" stroke-width="1"/>`;
      }
      if (o.team) {
        const t = o.team.toUpperCase().slice(0, 14);
        marks += `<text x="60" y="72" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="700" font-size="${t.length > 10 ? 8 : 10}" fill="${txt}">${esc(t)}</text>`;
      }
      if (o.frontNumber) marks += `<text x="48" y="56" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="10" fill="${txt}">${esc(o.frontNumber)}</text>`;
    }
    return `<defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs>
      <path d="${body}" fill="${o.colour}" ${stroke}/>
      <g clip-path="url(#${id})">${pattern(o.pattern, id, accent)}
        <path d="M14 52l14 6M106 52l-14 6" stroke="${accent}" stroke-width="3" fill="none"/></g>
      ${marks}`;
  }

  function shorts(colour, accent, num) {
    const t = ink(colour);
    return `<path d="M28 30h64l6 62H66l-6-34-6 34H22Z" fill="${colour}" ${lum(colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : ""}/>
      <rect x="28" y="30" width="64" height="7" fill="${accent}"/>
      <path d="M24 84h28M68 84h28" stroke="${accent}" stroke-width="3"/>
      ${num ? `<text x="36" y="76" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="14" fill="${t}">${esc(num)}</text>` : ""}`;
  }

  function sock(colour, accent) {
    return `<path d="M44 14h28v58l18 14a10 10 0 0 1-6 18H58a14 14 0 0 1-14-14Z" fill="${colour}" ${lum(colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : ""}/>
      <rect x="44" y="14" width="28" height="8" fill="${accent}"/><rect x="44" y="28" width="28" height="4" fill="${accent}"/>`;
  }

  // Chest prints for T-shirts. Without `print`, a tee shows a logo block (branded apparel).
  function teePrint(o) {
    const t = ink(o.colour);
    const a = o.accent || (lum(o.colour) > 0.45 ? ORANGE : ORANGE);
    const word = (y, s, size = 8) => `<text x="60" y="${y}" text-anchor="middle" font-family="Barlow Condensed,Arial Narrow,sans-serif" font-weight="800" font-size="${size}" letter-spacing="1" fill="${t}">${s}</text>`;
    switch (o.print) {
      case "plain":
        return "";
      case "text":
        return `<text x="60" y="62" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-style="italic" font-weight="900" font-size="20" fill="${a}">PLAY</text>${word(71, "HONEST SPORTS", 6)}`;
      case "lion": {
        const pts = [];
        for (let i = 0; i < 24; i++) {
          const r = i % 2 ? 10 : 15;
          const ang = (Math.PI * 2 * i) / 24;
          pts.push(`${(60 + r * Math.cos(ang)).toFixed(1)},${(60 + r * Math.sin(ang)).toFixed(1)}`);
        }
        return `<polygon points="${pts.join(" ")}" fill="${a}"/><circle cx="60" cy="60" r="8" fill="${t}"/>
          <circle cx="57" cy="58" r="1.2" fill="${o.colour}"/><circle cx="63" cy="58" r="1.2" fill="${o.colour}"/><path d="M57.5 63h5l-2.5 2.5Z" fill="${o.colour}"/>
          ${word(86, "KENYA", 10)}`;
      }
      case "shield":
        return `<path d="M60 40 L60 86" stroke="${t}" stroke-width="1.5"/>
          <ellipse cx="60" cy="63" rx="9" ry="16" fill="${o.colour === "#d62839" ? "#1d2026" : "#d62839"}" stroke="${t}" stroke-width="1.5"/>
          <path d="M60 48v30" stroke="#fff" stroke-width="2.5"/><path d="M54 56l6-3 6 3M54 70l6 3 6-3" stroke="#fff" stroke-width="1.5" fill="none"/>
          ${word(50, "KENYA", 7).replace('y="50"', 'y="44"')}`;
      case "team":
        return `<path d="M54 46h12v7c0 6-6 9-6 9s-6-3-6-9Z" fill="${o.accent || ORANGE}"/>${word(76, (o.team || "YOUR TEAM").toUpperCase().slice(0, 14), 8)}`;
      case "number":
        return `<text x="60" y="78" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="900" font-size="34" fill="none" stroke="${a}" stroke-width="1.6">${esc(o.number || "10")}</text>`;
      default:
        return `<rect x="48" y="52" width="24" height="14" rx="2" fill="${ORANGE}" opacity=".9"/><text x="60" y="62" text-anchor="middle" font-family="Space Grotesk,sans-serif" font-weight="700" font-size="6" fill="#fff">LOGO</text>`;
    }
  }
  function teeBack(o) {
    const t = ink(o.colour);
    const name = (o.name || "").toUpperCase().slice(0, 12);
    const num = String(o.number ?? "").slice(0, 2);
    return (name ? `<text x="60" y="50" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="700" font-size="${name.length > 9 ? 7 : 9}" fill="${t}">${esc(name)}</text>` : "") +
      (num ? `<text x="60" y="82" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="28" fill="${t}">${esc(num)}</text>` : "");
  }

  const draw = {
    jersey,
    kit(o) {
      const accent = o.accent || accentFor(o.colour);
      return `<g transform="translate(-6 -4) scale(.78)">${jersey({ ...o, view: o.view })}</g>
        <g transform="translate(62 44) scale(.5)">${shorts(o.colour === "#f7f7f7" ? NAVY : o.colour, accent, o.view === "back" ? o.number : "")}</g>
        <g transform="translate(80 58) scale(.42)">${sock(o.colour, accent)}</g>`;
    },
    shorts: (o) => shorts(o.colour, o.accent || accentFor(o.colour), o.number),
    sock: (o) => sock(o.colour, o.accent || accentFor(o.colour)),
    tracksuit(o) {
      const a = o.accent || accentFor(o.colour);
      return `<g transform="translate(-4 -2) scale(.8)">
          <path d="${LONG}" fill="${o.colour}"/>
          <path d="M60 31v73" stroke="${a}" stroke-width="2"/>
          <path d="M24 28 12 86M96 28l12 58" stroke="${a}" stroke-width="3"/>
          <path d="M44 21c4 4 9 6 16 6s12-2 16-6" fill="none" stroke="${a}" stroke-width="3"/>
          ${o.view === "back" ? "" : `<path d="M73 42h8v5c0 4-4 6-4 6s-4-2-4-6Z" fill="${a}"/>`}
        </g>
        <g transform="translate(64 30)"><path d="M6 0h40l2 86H32l-6-56-6 56H4Z" fill="${o.colour}"/><path d="M8 4l-3 80M44 4l3 80" stroke="${a}" stroke-width="2.5"/></g>`;
    },
    tee(o) {
      const a = o.accent || accentFor(o.colour);
      return `<path d="M38 22 20 34l9 16 9-5v53h44V45l9 5 9-16-18-12c-4 8-12 12-20 12s-16-4-22-12Z" fill="${o.colour}" ${lum(o.colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : ""}/>
        ${o.view === "back" ? teeBack(o) : teePrint(o)}
        <path d="M44 23c4 5 10 7 16 7s12-2 16-7" fill="none" stroke="${a}" stroke-width="2" opacity=".5"/>`;
    },
    polo(o) {
      const a = o.accent || accentFor(o.colour);
      return `<path d="M38 22 20 34l9 16 9-5v53h44V45l9 5 9-16-18-12c-4 8-12 12-20 12s-16-4-22-12Z" fill="${o.colour}" ${lum(o.colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : ""}/>
        <path d="M44 22l8 12 8-6 8 6 8-12" fill="${o.colour}" stroke="${a}" stroke-width="2"/>
        ${o.view === "back" ? "" : `<path d="M60 28v16" stroke="${a}" stroke-width="2"/><circle cx="60" cy="36" r="1.3" fill="${a}"/><circle cx="60" cy="41" r="1.3" fill="${a}"/><circle cx="72" cy="50" r="5" fill="${ORANGE}"/>`}`;
    },
    hoodie(o) {
      const a = o.accent || accentFor(o.colour);
      return `<path d="M42 24c4-6 32-6 36 0l20 14-8 18-8-4v46H38V52l-8 4-8-18Z" fill="${o.colour}"/>
        <path d="M48 24c2 12 22 12 24 0" fill="none" stroke="${a}" stroke-width="3" opacity=".6"/>
        ${o.view === "back" ? "" : `<rect x="46" y="76" width="28" height="12" rx="2" fill="${a}" opacity=".25"/><rect x="50" y="52" width="20" height="10" rx="2" fill="${ORANGE}"/>`}`;
    },
    cap(o) {
      return `<path d="M24 72c0-24 16-38 36-38s36 14 36 38Z" fill="${o.colour}" ${lum(o.colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : ""}/>
        <path d="M60 72h44c0 8-10 10-22 10H60Z" fill="${lum(o.colour) > 0.8 ? NAVY : o.colour}" opacity=".85"/>
        <path d="M60 34v38" stroke="#000" opacity=".12"/><rect x="48" y="52" width="24" height="10" rx="2" fill="${ORANGE}"/>`;
    },
    mug: (o) => `<rect x="30" y="34" width="48" height="58" rx="6" fill="${o.colour}" stroke="${NAVY}" stroke-width="4"/><path d="M78 48h8a10 10 0 0 1 0 20h-8" fill="none" stroke="${NAVY}" stroke-width="4"/><circle cx="54" cy="63" r="12" fill="${ORANGE}"/>`,
    bottle: (o) => `<rect x="50" y="16" width="20" height="10" rx="2" fill="${NAVY}"/><rect x="42" y="26" width="36" height="76" rx="12" fill="${o.colour}" ${lum(o.colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : ""}/><rect x="48" y="54" width="24" height="16" rx="2" fill="${ORANGE}" opacity=".9"/>`,
    notebook: (o) => `<rect x="32" y="20" width="56" height="80" rx="4" fill="${o.colour}"/><rect x="32" y="20" width="8" height="80" fill="#000" opacity=".25"/><rect x="50" y="46" width="28" height="16" rx="2" fill="#fff" opacity=".85"/>`,
    tote: (o) => `<path d="M44 40c0-14 32-14 32 0" fill="none" stroke="${NAVY}" stroke-width="4"/><path d="M30 40h60l-4 60H34Z" fill="${o.colour}"/><circle cx="60" cy="70" r="12" fill="${ORANGE}"/>`,
    cards: (o) => `<rect x="22" y="44" width="64" height="40" rx="3" fill="#fff" stroke="#c9d3df" stroke-width="2" transform="rotate(-8 54 64)"/><rect x="34" y="40" width="64" height="40" rx="3" fill="${o.colour}" ${lum(o.colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : ""}/><rect x="42" y="50" width="18" height="18" rx="2" fill="${ORANGE}"/><path d="M66 54h24M66 62h16" stroke="${ink(o.colour)}" stroke-width="3"/>`,
    rollup: (o) => `<rect x="40" y="14" width="40" height="84" fill="${o.colour}"/><path d="M46 30h28M46 38h20" stroke="#fff" stroke-width="4"/><circle cx="60" cy="64" r="12" fill="#fff" opacity=".85"/><rect x="34" y="98" width="52" height="8" rx="2" fill="${NAVY}"/>`,
    stickers: (o) => `<circle cx="44" cy="46" r="18" fill="${o.colour}"/><circle cx="78" cy="50" r="14" fill="${ORANGE}"/><circle cx="54" cy="84" r="14" fill="${NAVY}"/><circle cx="86" cy="84" r="10" fill="${o.colour}"/>`,
    plaque: (o) => `<rect x="30" y="18" width="60" height="80" rx="4" fill="${o.colour}"/><rect x="40" y="30" width="40" height="56" rx="2" fill="#e8c77a"/><path d="M48 44h24M48 54h24M52 64h16" stroke="${o.colour}" stroke-width="3"/>`,
    pen: (o) => `<path d="M30 92 86 36l8 8-56 56-10 2Z" fill="${o.colour}"/><path d="M80 42l8 8" stroke="#e8c77a" stroke-width="4"/><path d="M42 80l26-26" stroke="#fff" stroke-width="2" opacity=".5"/>`,
    key: (o) => `<circle cx="48" cy="48" r="18" fill="none" stroke="${NAVY}" stroke-width="4"/><rect x="52" y="56" width="40" height="30" rx="4" fill="${o.colour}"/><path d="M60 68h24M60 76h16" stroke="#fff" stroke-width="3"/>`,
    bib: (o) => `<path d="M40 16h12c2 8 14 8 16 0h12l4 10-4 10v66H40V36l-4-10Z" fill="${o.colour}" opacity=".95"/><g stroke="#000" opacity=".12">${[30, 40, 50, 60, 70, 80, 90].map((y) => `<path d="M40 ${y}h40"/>`).join("")}</g><text x="60" y="78" text-anchor="middle" font-family="Barlow Condensed,sans-serif" font-weight="800" font-size="28" fill="${ink(o.colour)}">7</text>`,
    bag: (o) => `<path d="M42 40c0-14 36-14 36 0" fill="none" stroke="${NAVY}" stroke-width="5"/><rect x="18" y="40" width="84" height="52" rx="16" fill="${o.colour}"/><rect x="18" y="72" width="84" height="20" rx="8" fill="#000" opacity=".2"/><path d="M30 52h60" stroke="${ORANGE}" stroke-width="4"/>`,
    shin: (o) => `<path d="M34 18h22l4 70-15 14-15-14Z" fill="${o.colour}" ${lum(o.colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : ""}/><path d="M64 18h22l4 70-15 14-15-14Z" fill="${o.colour}" ${lum(o.colour) > 0.8 ? 'stroke="#c9d1dc" stroke-width="1.5"' : ""}/><path d="M40 34h10M70 34h10" stroke="${ORANGE}" stroke-width="4"/>`,
    ball: (o) => `<circle cx="60" cy="60" r="40" fill="${o.colour}" stroke="${NAVY}" stroke-width="3"/><path d="m60 40 14 10-5 17H51l-5-17Z" fill="${NAVY}"/><path d="M60 40V22M74 50l17-6M69 67l10 15M51 67 41 82M46 50l-17-6" stroke="${NAVY}" stroke-width="3"/>`,
    cones: (o) => `<path d="M20 90c0-16 10-22 18-22s18 6 18 22Z" fill="${o.colour}"/><path d="M50 82c0-16 10-22 18-22s18 6 18 22Z" fill="${o.colour}" opacity=".85"/><path d="M76 92c0-16 10-22 18-22s18 6 18 22Z" fill="${o.colour}" opacity=".7"/><path d="M12 92h100" stroke="${NAVY}" stroke-width="3"/>`,
    activeset: (o) => `<path d="M30 20h12c2 8 14 8 16 0h4c2 8 14 8 16 0h12l-6 26H36Z" fill="${o.colour}" transform="translate(-6 0)"/><path d="M42 54h36l4 52H66l-6-34-6 34H38Z" fill="${o.colour}"/><path d="M42 58h36" stroke="${ORANGE}" stroke-width="3"/>`,
    container: () => `<rect x="10" y="44" width="100" height="50" rx="3" fill="#123a6b"/><rect x="10" y="44" width="32" height="50" fill="#1b4f8f"/><path d="M10 44h100l-8-14H18Z" fill="${NAVY}"/><path d="M24 58v24M34 58v24M58 58v24M68 58v24M86 58v24M96 58v24" stroke="#4d7bb8" stroke-width="2"/>`,
    doc: () => `<rect x="32" y="20" width="56" height="78" rx="4" fill="#fff" stroke="${NAVY}" stroke-width="4"/><path d="M42 38h36M42 50h36M42 62h24" stroke="#9fb3cc" stroke-width="4"/><circle cx="76" cy="82" r="14" fill="#1a9c55"/><path d="m69 82 5 5 9-10" fill="none" stroke="#fff" stroke-width="4"/>`,
  };

  // Views a product can show.
  const TWO_SIDED = new Set(["jersey", "kit", "tracksuit", "tee", "polo", "hoodie"]);

  /** Returns an <svg> string for a product (or a raw kind) with options:
   *  colour, accent, view ("front"|"back"), pattern, name, number, team, logo, long. */
  function svg(kind, opts = {}) {
    const fn = draw[kind] || draw.tee;
    const o = { colour: "#0b1c35", view: "front", ...opts };
    return `<svg viewBox="0 0 120 120" class="art" role="img" aria-label="${esc(opts.label || "")}">${fn(o)}</svg>`;
  }

  function productSvg(p, opts = {}) {
    if (p.image && !opts.forceDraw) {
      const src = opts.view === "back" && p.imageBack ? p.imageBack : p.image;
      return `<img src="${esc(src)}" alt="${esc(p.name)}" loading="lazy">`;
    }
    return svg(p.art, { pattern: p.pattern, long: p.long, print: p.print, label: p.name, ...opts });
  }

  window.ART = { svg, productSvg, views: (p) => (p.image ? (p.imageBack ? ["front", "back"] : ["front"]) : TWO_SIDED.has(p.art) ? ["front", "back"] : ["front"]), ink, lum };
})();
