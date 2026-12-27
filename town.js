// Draws one building per entry in projects.js.
(function () {
  const COLORS = ["brick", "teal", "mustard", "plum"];
  const HEIGHTS = [120, 88, 142, 104];

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function lot() {
    return `<path class="lot" d="M70 190V80L140 35L210 80V190"/>
      <path class="post" d="M140 190V130"/><rect class="sign" x="88" y="104" width="104" height="34" rx="3"/>
      <text class="sign-text" x="140" y="126">Placeholder</text>`;
  }

  function building(index, color) {
    const top = 190 - HEIGHTS[index % HEIGHTS.length];
    const roof = index % 2
      ? `<path class="roof" d="M56 ${top - 12}H224V${top}H56Z"/>`
      : `<path class="roof" d="M52 ${top}L140 ${top - 38}L228 ${top}Z"/>`;
    let windows = "";
    for (let y = top + 16; y < 124; y += 34)
      for (const x of [84, 128, 172]) windows += `<rect class="glass" x="${x}" y="${y}" width="24" height="20"/>`;
    return `<rect class="${color}" x="64" y="${top}" width="152" height="${190 - top}"/>${roof}${windows}
      <path class="door" d="M126 190V148H154V190Z"/>`;
  }

  const town = document.getElementById("town");
  window.PROJECTS.forEach((project, index) => {
    const item = el("li");
    const color = COLORS.includes(project.color) ? project.color : COLORS[index % COLORS.length];
    item.innerHTML = `<svg class="plot" viewBox="0 0 280 190" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${
      project.placeholder ? lot() : building(index, color)}</svg>`;

    const info = el("div", "info");
    info.append(el("h3", "", project.name), el("p", "", project.description));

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
