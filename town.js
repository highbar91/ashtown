// Draws the city, then one district per entry in projects.js.
(function () {
  // Same numbers every visit, so the city never changes shape.
  function random(seed) {
    return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  }

  // A tower standing on y = base. The left half is shaded, the right half is lit.
  function tower(x, base, w, h, cap = "flat", taper = 0.7) {
    const top = base - h, half = w / 2, t = half * taper;
    let s = `<path class="a" d="M${x - half} ${base}L${x - t} ${top}H${x}V${base}Z"/><path class="b" d="M${x + half} ${base}L${x + t} ${top}H${x}V${base}Z"/>`;
    if (cap === "needle") s += `<path class="a" d="M${x - t} ${top}L${x} ${top - w * 1.9}V${top}Z"/><path class="b" d="M${x + t} ${top}L${x} ${top - w * 1.9}V${top}Z"/>`;
    if (cap === "dome") s += `<path class="a" d="M${x - t} ${top}A${t} ${t} 0 0 1 ${x} ${top - t}V${top}Z"/><path class="b" d="M${x + t} ${top}A${t} ${t} 0 0 0 ${x} ${top - t}V${top}Z"/>`;
    if (cap === "crown") s += `<path class="a" d="M${x - t} ${top}L${x - half * 1.5} ${top - 10}L${x - t} ${top - 20}H${x}V${top}Z"/><path class="b" d="M${x + t} ${top}L${x + half * 1.5} ${top - 10}L${x + t} ${top - 20}H${x}V${top}Z"/><path class="line" d="M${x} ${top - 20}V${top - 20 - w}"/>`;
    if (cap === "slant") s += `<path class="a" d="M${x - t} ${top}L${x} ${top - t}V${top}Z"/><path class="b" d="M${x} ${top}V${top - t}L${x + t} ${top - t * 2}V${top}Z"/>`;
    const inset = Math.min(t, half) * 0.5;
    if (w > 15) s += `<path class="win" d="M${x - inset} ${top + 12}V${base - 8}"/>`;
    if (w > 24) s += `<path class="win" stroke-dashoffset="5" d="M${x + inset} ${top + 20}V${base - 8}"/>`;
    return s;
  }

  function hanging(x, y, w, h) {
    return `<g transform="translate(0 ${2 * y}) scale(1 -1)">${tower(x, y, w, h, "needle", 0.5)}</g>`;
  }

  function skyline(seed, base, from, to, step, minH, maxH, center) {
    const r = random(seed), caps = ["flat", "needle", "dome", "crown", "slant", "needle"];
    let s = "";
    for (let x = from; x < to; x += step * (0.7 + r() * 0.6)) {
      const near = Math.max(0, 1 - Math.abs(x - center) / ((to - from) / 2));
      const h = minH + (maxH - minH) * near ** 1.4 * (0.55 + r() * 0.45);
      s += tower(Math.round(x), base, Math.round(step * (0.55 + r() * 0.4)), Math.round(h), caps[Math.floor(r() * 6)], 0.55 + r() * 0.4);
    }
    return s;
  }

  const ship = `<path fill="#e9dccb" d="M0 0L34 -5L58 0L34 5Z"/><path fill="#8b7f8f" d="M8 0L20 -13L30 -4Z"/><path stroke="#ffb45e" stroke-width="2" d="M-46 0H-2"/>`;

  document.getElementById("city").innerHTML = `
    <defs>
      <linearGradient id="planet" x1="1" y1="0" x2="0" y2="1"><stop stop-color="#f2b183"/><stop offset=".5" stop-color="#c8705a"/><stop offset="1" stop-color="#3a2c46"/></linearGradient>
      <linearGradient id="hull" x2="0" y2="1"><stop stop-color="#59526c"/><stop offset="1" stop-color="#1b2138"/></linearGradient>
      <radialGradient id="haze"><stop stop-color="#d98a6c" stop-opacity=".5"/><stop offset="1" stop-color="#d98a6c" stop-opacity="0"/></radialGradient>
      <clipPath id="disc"><circle cx="1110" cy="330" r="285"/></clipPath>
    </defs>
    <g fill="none" stroke="#d9a98a" transform="rotate(-14 1110 330)"><ellipse cx="1110" cy="330" rx="480" ry="82" stroke-width="16" opacity=".45"/><ellipse cx="1110" cy="330" rx="525" ry="94" stroke-width="5" opacity=".5"/></g>
    <circle cx="1110" cy="330" r="285" fill="url(#planet)"/>
    <g clip-path="url(#disc)" fill="none" stroke="#7d3f45" opacity=".28" transform="rotate(-14 1110 330)"><path stroke-width="26" d="M800 215Q1110 265 1420 215"/><path stroke-width="12" d="M800 275Q1110 330 1420 275"/><path stroke-width="38" d="M800 430Q1110 490 1420 430"/></g>
    <g fill="none" stroke="#f0c9a4" transform="rotate(-14 1110 330)"><path stroke-width="16" opacity=".75" d="M630 330A480 82 0 0 0 1590 330"/><path stroke-width="5" opacity=".7" d="M585 330A525 94 0 0 0 1635 330"/></g>
    <g transform="translate(0 235)"><g class="ship">${ship}</g></g>
    <g transform="translate(0 420) scale(.6)"><g class="ship slow">${ship}</g></g>
    <g class="far">${skyline(41, 655, 235, 1370, 30, 50, 330, 800)}</g>
    <ellipse cx="800" cy="655" rx="680" ry="260" fill="url(#haze)" opacity=".6"/>
    <g class="mid">${skyline(97, 660, 215, 1390, 46, 35, 270, 800)}
      <path class="line" d="M480 560H700M880 530H1110M650 480H790"/></g>
    <g class="near">${tower(800, 665, 120, 370, "flat", 0.42)}${tower(800, 296, 48, 90, "needle", 0.6)}
      <path class="a" d="M730 300L800 288V318Z"/><path class="b" d="M870 300L800 288V318Z"/>
      <path class="a" d="M705 440L800 424V462Z"/><path class="b" d="M895 440L800 424V462Z"/>
      ${tower(708, 668, 56, 215, "crown", 0.6)}${tower(893, 668, 60, 250, "dome", 0.65)}
      ${skyline(23, 672, 190, 690, 62, 22, 120, 690)}${skyline(71, 672, 925, 1420, 62, 22, 130, 925)}</g>
    <g class="mid">${[[430, 60, 34], [540, 80, 40], [660, 70, 46], [955, 75, 46], [1065, 85, 40], [1170, 60, 34]].map(([x, h, w]) => hanging(x, 730, w, h)).join("")}</g>
    <path fill="url(#hull)" d="M130 668H1470L1300 716L1080 752L920 772L850 850L800 900L750 850L680 772L520 752L300 716Z"/>
    <path fill="#ffffff12" d="M800 668H1470L1300 716L1080 752L920 772L850 850L800 900Z"/>
    <ellipse cx="800" cy="668" rx="670" ry="13" fill="#8a7683"/>
    <path class="win" d="M240 692H1360M420 724H1180M690 762H910"/>
    <path class="win" d="M800 790V890"/>`;

  const DISTRICTS = {
    spires: ["The Spires", () => tower(195, 300, 44, 110, "slant") + tower(410, 300, 48, 130, "dome") + tower(245, 304, 48, 150, "needle", 0.55) + tower(355, 304, 46, 165, "crown", 0.6) + tower(300, 308, 66, 172, "needle", 0.5) + tower(145, 306, 34, 55, "dome") + tower(460, 306, 38, 70, "needle")],
    gardens: ["The Gardens", () => {
      const trees = [[205, 34], [240, 52], [360, 48], [395, 34], [330, 28]].map(([x, h], i) => `<path class="line" d="M${x} 302V${302 - h}"/><ellipse class="leaf ${i % 2 ? "alt" : ""}" cx="${x}" cy="${300 - h}" rx="${h * 0.5}" ry="${h * 0.62}"/>`).join("");
      return tower(118, 303, 38, 90, "dome") + tower(486, 303, 40, 115, "needle") + tower(290, 302, 34, 90, "needle", 0.5) + trees +
        `<path class="glass" d="M155 304A145 165 0 0 1 445 304Z"/><path class="line" opacity=".7" d="M300 139V304M300 139Q215 190 212 304M300 139Q385 190 388 304M172 235H428"/>` + tower(300, 142, 16, 14, "needle");
    }],
    shipyards: ["The Shipyards", () => `<circle class="ring" cx="315" cy="185" r="112"/><circle class="ring in" cx="315" cy="185" r="96"/>` +
      `<path class="a" d="M205 190L262 176L262 204Z"/><path class="b" d="M262 176H372L438 190L372 204H262Z"/><path class="a" d="M280 176L300 150H336L356 176Z"/><path class="light" d="M378 184H412V188H378Z"/>` +
      tower(140, 304, 46, 150, "crown") + tower(188, 306, 34, 80, "flat", 0.9) + tower(470, 304, 44, 120, "slant") + tower(425, 306, 34, 60, "dome") + tower(270, 306, 30, 38) + tower(350, 306, 40, 30)],
    foundry: ["The Foundry", () => tower(180, 302, 40, 200, "flat", 0.65) + tower(236, 302, 40, 165, "flat", 0.65) + tower(420, 302, 46, 215, "flat", 0.65) +
      `<circle class="light" cx="180" cy="98" r="7"/><circle class="light" cx="236" cy="133" r="7"/><circle class="light" cx="420" cy="83" r="8"/>` +
      `<path class="a" d="M130 306V250L190 225V250L250 225V250L310 225V306Z"/><path class="b" d="M310 306V200H400L470 240V306Z"/><path class="light" d="M335 306V262A22 22 0 0 1 379 262V306Z"/><path class="win" d="M145 272H298M400 262H462"/>` + tower(488, 306, 32, 70, "dome")],
    observatory: ["The Observatory", () => tower(150, 303, 40, 120, "crown") + tower(462, 303, 42, 95, "needle") +
      `<path class="b" d="M318 168L440 70L464 98L346 200Z"/><path class="a" d="M436 62L472 104L480 97L444 55Z"/>` +
      `<path class="a" d="M195 240A105 105 0 0 1 300 135V240Z"/><path class="b" d="M405 240A105 105 0 0 0 300 135V240Z"/><path class="a" d="M180 306V240H300V306Z"/><path class="b" d="M300 306V240H420V306Z"/><path class="win" d="M194 262H408M194 284H408"/>` + tower(200, 307, 28, 40, "dome")],
  };
  const KINDS = Object.keys(DISTRICTS);

  function island() {
    return `<g class="mid">${hanging(215, 355, 26, 45)}${hanging(385, 355, 28, 55)}</g>
      <path fill="#39405f" d="M50 304L130 345L205 372L262 425L300 470V304Z"/><path fill="#6b5f78" d="M550 304L478 340L400 368L345 428L300 470V304Z"/>
      <path fill="#2c3350" d="M130 345L205 372L262 425L228 340Z"/><path fill="#85717f" d="M478 340L400 368L372 330Z"/>
      <ellipse cx="300" cy="304" rx="250" ry="15" fill="#8a7683"/><path class="win" d="M95 322H505"/>`;
  }

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  const town = document.getElementById("town");
  window.PROJECTS.forEach((project, index) => {
    const kind = KINDS.includes(project.district) ? project.district : KINDS[index % KINDS.length];
    const [place, draw] = DISTRICTS[kind];
    const last = index === window.PROJECTS.length - 1;
    const item = el("li", project.placeholder ? "empty" : "");
    // The transit line runs straight down the middle. Districts dock to it on alternate sides, and it ends at the last one.
    item.innerHTML = `<svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V${last ? 62 : 100}"/></svg>
      <svg class="place" viewBox="0 0 600 480" aria-hidden="true">${island()}<g class="near plan">${draw()}</g></svg>`;

    const info = el("div", "info");
    info.append(el("h3", "", project.name), el("p", "district", project.placeholder ? `${place}, not built yet` : place), el("p", "", project.description));

    const actions = el("div", "actions");
    for (const link of project.links || []) {
      const a = el("a", "", link.label);
      a.href = link.url;
      actions.append(a);
    }
    for (const download of project.downloads || []) {
      const a = el("a", "download", download.label);
      a.href = download.file;
      a.download = "";
      if (download.note) a.append(el("small", "", download.note));
      actions.append(a);
    }
    if (actions.children.length) info.append(actions);
    item.append(info);
    town.append(item);
  });
})();
