/* World Anime and Manga Atlas: drawings for entries with no free picture, picked from what the entry is. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    star: h => `<path d="M110 26l14 32 34 3-26 22 8 34-30-18-30 18 8-34-26-22 34-3z" fill="hsl(${h} 85% 70%)" stroke="#1a0710" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="70" r="6" fill="#1a0710"/><circle cx="120" cy="70" r="6" fill="#1a0710"/><circle cx="102" cy="68" r="2" fill="#fff"/><circle cx="122" cy="68" r="2" fill="#fff"/><path d="M104 84q6 5 12 0" stroke="#1a0710" stroke-width="3" fill="none"/>`,
    tv: h => `<rect x="58" y="42" width="104" height="72" rx="12" fill="hsl(${h} 30% 18%)" stroke="hsl(${h} 70% 65%)" stroke-width="4"/><rect x="68" y="52" width="84" height="52" rx="6" fill="hsl(${h} 70% 60%)"/><path d="M92 30l18 12 18-12" stroke="hsl(${h} 70% 65%)" stroke-width="4" fill="none"/><path d="M106 68l14 10-14 10z" fill="#fff"/>`,
    film: h => `<rect x="56" y="44" width="108" height="70" rx="8" fill="#1a0710"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${62 + i * 17}" y="48" width="9" height="7" fill="#fbf5ff"/><rect x="${62 + i * 17}" y="103" width="9" height="7" fill="#fbf5ff"/>`).join("")}<rect x="66" y="60" width="88" height="38" fill="hsl(${h} 70% 60%)"/>`,
    manga: h => `<rect x="66" y="30" width="88" height="100" rx="4" fill="#fbf5ff" stroke="#1a0710" stroke-width="3"/><path d="M66 70h88M110 30v40M66 100h50M116 70v60" stroke="#1a0710" stroke-width="3"/><circle cx="88" cy="50" r="10" fill="hsl(${h} 70% 60%)"/><path d="M124 84q12 10 22 0" stroke="hsl(${h} 70% 50%)" stroke-width="3" fill="none"/>`,
    lnovel: h => `<rect x="70" y="30" width="80" height="100" rx="6" fill="hsl(${h} 60% 55%)" stroke="#1a0710" stroke-width="3"/><circle cx="110" cy="66" r="20" fill="#fbf5ff"/><circle cx="103" cy="64" r="3" fill="#1a0710"/><circle cx="117" cy="64" r="3" fill="#1a0710"/><path d="M82 104h56M82 114h40" stroke="#fbf5ff" stroke-width="4"/>`,
    hero: h => `<path d="M84 44q26-26 52 0l-4 30H88z" fill="hsl(${h} 80% 55%)" stroke="#1a0710" stroke-width="3"/><circle cx="110" cy="70" r="24" fill="#ffe0c4" stroke="#1a0710" stroke-width="3"/><ellipse cx="101" cy="70" rx="4" ry="6" fill="#1a0710"/><ellipse cx="119" cy="70" rx="4" ry="6" fill="#1a0710"/><path d="M104 84q6 4 12 0" stroke="#1a0710" stroke-width="3" fill="none"/><path d="M80 120q30-26 60 0" fill="hsl(${(h + 180) % 360} 60% 50%)" stroke="#1a0710" stroke-width="3"/>`,
    studio: h => `<rect x="62" y="56" width="96" height="62" fill="hsl(${h} 25% 30%)" stroke="hsl(${h} 70% 65%)" stroke-width="3"/><path d="M62 56l48-26 48 26z" fill="hsl(${h} 35% 40%)" stroke="hsl(${h} 70% 65%)" stroke-width="3"/><circle cx="110" cy="86" r="14" fill="hsl(${h} 80% 65%)"/>`,
    pencil: h => `<path d="M76 122l8-28 52-52 20 20-52 52z" fill="hsl(${h} 70% 60%)" stroke="#1a0710" stroke-width="3" stroke-linejoin="round"/><path d="M76 122l8-28 20 20z" fill="#ffe0c4" stroke="#1a0710" stroke-width="3" stroke-linejoin="round"/>`,
    mic: h => `<rect x="96" y="30" width="28" height="52" rx="14" fill="hsl(${h} 70% 60%)" stroke="#1a0710" stroke-width="3"/><path d="M84 70q0 28 26 28t26-28" stroke="#1a0710" stroke-width="4" fill="none"/><path d="M110 98v18M94 118h32" stroke="#1a0710" stroke-width="4"/>`
  };
  function pick(k) { return ({ anime: "tv", movie: "film", manga: "manga", lightnovel: "lnovel", character: "hero", studio: "studio", mangaka: "pencil", seiyu: "mic" })[k] || "star"; }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 60% 40%)" opacity=".28"/>${E[pick(k)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#fbf5ff" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.AnimeArt = { draw, E };
})();