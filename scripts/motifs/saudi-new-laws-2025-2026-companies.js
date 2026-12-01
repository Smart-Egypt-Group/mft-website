// New laws 2025 and 2026: two years of months with effective dates marked, law documents above; the next action date glows on the golden line.
module.exports = (h) => {
  const { H, CYAN, NAVY, bar, box, doc, glow, hair, dot } = h;
  let s = '';
  s += doc(1092, 262, 108, 120, 2, { head: 26, gap: 20 }) + doc(1236, 262, 108, 120, 2, { head: 26, gap: 20 }) + doc(1380, 262, 108, 120, 2, { head: 26, gap: 20 });
  const x0 = 1112, st = 33, sz = 25;
  const on = [[1, 5, 9], [0, 3, 6, 11]];
  [H - 132, H - 66].forEach((y, r) => {
    s += bar(1062, y, 34, .55, 5);
    for (let c = 0; c < 12; c++) {
      const x = x0 + c * st;
      s += on[r].includes(c) ? `<rect x="${x}" y="${y - sz / 2}" width="${sz}" height="${sz}" rx="6" fill="${NAVY}" opacity=".88"/>` : box(x, y - sz / 2, sz, sz, { r: 6, so: .45, sw: 1.5 });
    }
  });
  for (let c = 2; c < 12; c++) s += box(x0 + c * st, H - sz / 2, sz, sz, { r: 6, so: .22, sw: 1.5, dash: '3 4' });
  s += glow(`<rect x="${x0 + st}" y="${H - sz / 2 - 3}" width="${sz + 6}" height="${sz + 6}" rx="7" fill="${CYAN}"/>`);
  [1, 5, 9].forEach((c) => { s += hair(x0 + c * st + sz / 2, 383, x0 + c * st + sz / 2, H - 132 - sz / 2, .35, 1.5); });
  s += hair(1062, H + 70, 1500, H + 70, .45) + hair(1062, H + 76, 1500, H + 76, .45) + dot(1500, H + 73, 4, NAVY, .8);
  return { svg: s, to: x0 + st, node: false };
};
