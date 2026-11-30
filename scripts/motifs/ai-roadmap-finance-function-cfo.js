// AI roadmap for finance: a value-versus-risk portfolio matrix of use cases as circles; the one chosen first glows on the golden line; a three-gate track below.
module.exports = (h) => {
  const { H, NAVY, CYAN, hair, ring, dot, glow, tick, pth } = h;
  const x0 = 1090, x1 = 1496, y0 = 268, y1 = 668;
  let s = hair(x0, y0, x0, y1, .6, 2) + hair(x0, y1, x1, y1, .6, 2);
  s += hair((x0 + x1) / 2, y0 + 10, (x0 + x1) / 2, y1 - 6, .3, 1.5).replace('/>', ' stroke-dasharray="4 7"/>');
  s += hair(x0 + 6, 440, x1 - 10, 440, .3, 1.5).replace('/>', ' stroke-dasharray="4 7"/>');
  s += pth(`M${x0 - 7} ${y0 + 12} L${x0} ${y0} L${x0 + 7} ${y0 + 12}`, { sw: 2, so: .6 }) + pth(`M${x1 - 12} ${y1 - 7} L${x1} ${y1} L${x1 - 12} ${y1 + 7}`, { sw: 2, so: .6 });
  // use cases: [x, y, r, filled]
  [[1150, 330, 22, 1], [1240, 380, 14, 0], [1350, 320, 30, 0], [1440, 395, 18, 1], [1170, 620, 12, 0], [1250, 500, 16, 1], [1420, 610, 24, 0], [1460, 500, 13, 0]].forEach(([x, y, r, fl]) => {
    s += fl ? dot(x, y, r, NAVY, .85) : ring(x, y, r, { so: .7, sw: 2 });
  });
  const cx = 1180, r = 26;
  s += glow(`<circle cx="${cx}" cy="${H}" r="${r}" fill="${CYAN}"/>`) + tick(cx, H, 10, '#FFFFFF', 3);
  s += ring(cx, H, r + 14, { stroke: CYAN, so: .6, sw: 1.5 });
  // three gates: 30, 60, 90 (no numbers drawn)
  [1150, 1290, 1430].forEach((x, i) => { s += hair(x - 50, 712, x + 50, 712, .6, 3); s += i < 2 ? dot(x + 50, 712, 6, NAVY, .9) : ring(x + 50, 712, 8, { sw: 2.5 }); });
  return { svg: s, to: cx - r, node: false };
};
