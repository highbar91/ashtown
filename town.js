// Draws the moving city at the top, then one district per entry in projects.js.
(function () {
  // Same numbers every visit, so the city never changes shape.
  let seed = 4127;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---- The city ----
  const canvas = document.getElementById("city"), ctx = canvas.getContext("2d");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PAGE = [246, 248, 250], BLUE = [36, 72, 245];
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const css = (c, alpha = 1) => `rgba(${c.map(Math.round).join()},${alpha})`;
  const REACH = 13;

  const blocks = [];
  for (let i = -REACH; i <= REACH; i++) for (let j = -REACH; j <= REACH; j++) {
    const away = Math.hypot(i, j);
    if (away > REACH) continue;
    const tall = Math.exp(-(away * away) / 34);
    blocks.push({ i, j, away, size: 0.3 + random() * 0.1, height: 0.12 + random() * 0.5 + random() ** 2 * 6.5 * tall, phase: random() * 6.3, signal: random() < 0.3 ? 1 : 0, lift: 0 });
  }
  blocks.sort((a, b) => a.i + a.j - b.i - b.j);

  let width, height, unit, cx, cy, pointer = null;
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, 1.5);
    width = canvas.clientWidth; height = canvas.clientHeight;
    canvas.width = width * ratio; canvas.height = height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const wide = width > 760;
    unit = wide ? Math.max(38, width * 0.034) : 27;
    cx = width * (wide ? 0.64 : 0.5);
    cy = height * (wide ? 0.66 : 0.72);
  }
  const at = (i, j, z = 0) => [cx + (i - j) * unit, cy + (i + j) * unit * 0.5 - z * unit];

  function face(points, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    points.forEach(([x, y], n) => (n ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.closePath();
    ctx.fill();
  }

  function frame(time) {
    ctx.clearRect(0, 0, width, height);
    // A pulse spreads out from the center and lights some buildings as it passes.
    const pulse = (4 + time * 1.8) % (REACH + 8);
    for (const b of blocks) {
      const [bx, by] = at(b.i, b.j);
      if (bx < -unit || bx > width + unit || by - b.height * unit * 1.1 > height + unit) continue;
      let target = b.signal * Math.exp(-((b.away - pulse) ** 2) / 3);
      if (pointer) {
        target = Math.max(target, Math.exp(-((bx - pointer[0]) ** 2 + ((by - pointer[1]) * 2) ** 2) / (unit * unit * 9)));
      }
      b.lift += (target - b.lift) * (time ? 0.12 : 1);
      const z = b.height * (1 + 0.07 * Math.sin(time * 0.8 + b.phase)) + b.lift * 1.3;
      const fog = Math.min(1, (b.away / REACH) ** 2.2);
      const tint = (color) => mix(mix(color, BLUE, b.lift * 0.85), PAGE, fog);
      const { i, j, size: r } = b;
      const L = at(i - r, j + r, z), F = at(i + r, j + r, z), R = at(i + r, j - r, z), B = at(i - r, j - r, z);
      const drop = ([x, y]) => [x, y + z * unit];
      // Walls fade into the ground.
      const wall = (color) => {
        const g = ctx.createLinearGradient(0, F[1], 0, F[1] + Math.max(z * unit, 1));
        g.addColorStop(0, css(tint(color))); g.addColorStop(1, css(mix(tint(color), PAGE, 0.8)));
        return g;
      };
      face([L, F, drop(F), drop(L)], wall([196, 206, 224]));
      face([F, R, drop(R), drop(F)], wall([112, 126, 156]));
      face([L, F, R, B], css(mix(mix([255, 255, 255], [150, 170, 255], b.lift), PAGE, fog)));
    }
  }

  let visible = true, last = 0;
  function loop(now) {
    if (!visible) return;
    if (now - last > 30) { last = now; frame(now / 1000); }
    requestAnimationFrame(loop);
  }
  new ResizeObserver(() => { resize(); frame(last / 1000); }).observe(canvas);
  resize(); frame(0);
  if (!still) {
    new IntersectionObserver(([entry]) => {
      const was = visible; visible = entry.isIntersecting;
      if (visible && !was) requestAnimationFrame(loop);
    }).observe(canvas);
    const header = canvas.parentElement;
    header.addEventListener("pointermove", (e) => { const box = canvas.getBoundingClientRect(); pointer = [e.clientX - box.left, e.clientY - box.top]; });
    header.addEventListener("pointerleave", () => { pointer = null; });
    requestAnimationFrame(loop);
  }

  // ---- Districts ----
  // Each building is [x, y, width, depth, height, blue?] on a 10 by 10 plot.
  const DISTRICTS = {
    spires: ["The Spires", [[1, 1, 1.5, 1.5, 3.5], [4, 1, 1.5, 1.5, 6], [7.3, 1, 1.5, 1.5, 3], [1, 4, 1.5, 1.5, 5], [4, 4, 2, 2, 8.5, 1], [7.3, 4.2, 1.5, 1.5, 4.5], [1.2, 7.3, 1.5, 1.5, 2.2], [4.2, 7.3, 1.5, 1.5, 3.4], [7.3, 7.3, 1.5, 1.5, 1.6]]],
    gardens: ["The Gardens", [[1, 1, 3.4, 3.4, 0.5], [5.6, 1, 3.4, 3.4, 0.5], [2, 2, 1.4, 1.4, 1.2, 0, 0.5], [6.6, 2, 1.4, 1.4, 1.8, 0, 0.5], [1, 5.6, 3.4, 3.4, 0.5], [1.7, 6.3, 2, 2, 1.1, 0, 0.5], [5.6, 5.6, 3.4, 3.4, 0.5], [6.2, 6.2, 2.2, 2.2, 1.1, 1, 0.5], [6.8, 6.8, 1, 1, 1.4, 1, 1.6]]],
    shipyards: ["The Shipyards", [[1, 1, 8, 1.2, 3.2], [1, 2.6, 1.2, 6.4, 2.4], [3.6, 4, 5, 1.1, 0.8, 1], [3.6, 6.2, 5, 1.1, 0.8], [3.6, 8.2, 3, 0.8, 0.5]]],
    foundry: ["The Foundry", [[1, 1, 1.1, 1.1, 7], [3, 1, 1.1, 1.1, 5.6], [5, 1, 1.1, 1.1, 7.6, 1], [1, 3, 7.8, 2.6, 2.6], [1, 6.4, 3.4, 2.5, 1.4], [5.4, 6.4, 3.4, 2.5, 1.9]]],
    observatory: ["The Observatory", [[1.4, 1.4, 7.2, 7.2, 0.9], [2.4, 2.4, 5.2, 5.2, 1.3, 0, 0.9], [3.4, 3.4, 3.2, 3.2, 1.3, 0, 2.2], [4.3, 4.3, 1.4, 1.4, 2.8, 1, 3.5]]],
  };
  const KINDS = Object.keys(DISTRICTS);

  function plan(buildings, empty) {
    const p = (x, y, z = 0) => `${200 + (x - y) * 17},${132 + (x + y) * 8.5 - z * 14}`;
    const shape = (className, ...points) => `<polygon class="${className}" points="${points.join(" ")}"/>`;
    let s = shape("ground", p(0, 0), p(10, 0), p(10, 10), p(0, 10));
    for (const [x, y, w, d, h, key, z = 0] of buildings) {
      const X = x + w, Y = y + d, t = z + h;
      if (empty) { if (!z) s += shape("footprint", p(x, y), p(X, y), p(X, Y), p(x, Y)); continue; }
      s += `<g class="${key ? "key" : ""}">` + shape("left", p(x, Y, t), p(X, Y, t), p(X, Y, z), p(x, Y, z)) +
        shape("right", p(X, Y, t), p(X, y, t), p(X, y, z), p(X, Y, z)) + shape("top", p(x, y, t), p(X, y, t), p(X, Y, t), p(x, Y, t)) + "</g>";
    }
    return `<svg class="plan" viewBox="20 40 360 270" aria-hidden="true">${s}</svg>`;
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
    const [place, buildings] = DISTRICTS[kind];
    const item = el("li", project.placeholder ? "empty" : "");
    item.innerHTML = plan(buildings, project.placeholder);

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
