// AI risk assessment and audit planning: a heat grid above a ranked audit universe; the top-ranked unit on the golden line.
module.exports = (h) => {
  const { H, NAVY, CYAN, bar, hair, ring, dot, glow, tint } = h;
  let s = '';
  // heat grid (impact × likelihood), navy only, top right
  const gx = 1316, gy = 262, cs = 30, gap = 8;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 5; c++) {
    const o = .1 + ((c + (3 - r)) / 7) * .78;
    s += `<rect x="${gx + c * (cs + gap)}" y="${gy + r * (cs + gap)}" width="${cs}" height="${cs}" rx="6" fill="${NAVY}" opacity="${o.toFixed(2)}"/>`;
  }
  s += hair(gx - 12, gy - 6, gx - 12, gy + 4 * (cs + gap), .35, 1.5) + hair(gx - 12, gy + 4 * (cs + gap), gx + 5 * (cs + gap), gy + 4 * (cs + gap), .35, 1.5);
  // ranked audit universe: rows below the golden line shrink with risk
  const rows = [1, 2, 3, 4, 5];
  rows.forEach((k, i) => {
    const y = H + k * 38, w = 300 - i * 46;
    s += ring(1090, y, 9, { so: .45, sw: 1.5 }) + bar(1116, y, w, .8 - i * .1, 8);
    for (let d = 0; d < 3; d++) s += dot(1450 + d * 18, y, 4.5, NAVY, d < 3 - Math.floor(i / 2) ? .8 : .18);
  });
  // faded rows above: units outside this year's plan
  [-2, -1].forEach((k) => { const y = H + k * 38; s += ring(1090, y, 9, { so: .2, sw: 1.5 }) + bar(1116, y, 150 + k * 20, .18, 8); });
  // the top-ranked unit, on the plan line
  s += tint(1070, H - 19, 441, 38, 10) + glow(`<circle cx="1090" cy="${H}" r="10" fill="${CYAN}"/>` + `<rect x="1116" y="${H - 5}" width="330" height="10" rx="5" fill="${CYAN}"/>`);
  for (let d = 0; d < 3; d++) s += dot(1462 + d * 16, H, 5, CYAN, 1);
  s += hair(1070, H + 6 * 38 - 10, 1511, H + 6 * 38 - 10, .3);
  return { svg: s, to: 1080, node: false };
};
