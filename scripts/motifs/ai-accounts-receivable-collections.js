// AI in receivables and collections: a ranked call list with a risk gauge per customer; the account moved up to call next glows.
module.exports = (h) => {
  const { H, NAVY, CYAN, bar, cbar, hair, ring, pth, glow, tint, tick, f } = h;
  let s = '';
  const gx = 1104, R = 15;
  const arc = (cx, cy, r, p) => { const a = -Math.PI / 2 + Math.PI * 2 * p; const big = p > .5 ? 1 : 0; return `M${cx} ${cy - r} A ${r} ${r} 0 ${big} 1 ${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`; };
  const risk = [.35, .55, .25, .45, .82, .3, .6, .4, .2];
  const amt = [96, 140, 72, 118, 132, 84, 150, 66, 104];
  [-4, -3, -2, -1, 0, 1, 2, 3, 4].forEach((k, i) => {
    const y = H + k * 50;
    if (k === 0) {
      s += tint(1080, y - 22, 431, 44, 10);
      s += ring(gx, y, R, { stroke: CYAN, so: .3, sw: 4 }) + glow(pth(arc(gx, y, R, risk[i]), { stroke: CYAN, so: 1, sw: 4 }));
      s += glow(cbar(1140, y, 150)) + glow(cbar(1500 - amt[i], y, amt[i]));
      return;
    }
    s += ring(gx, y, R, { so: .15, sw: 4 }) + pth(arc(gx, y, R, risk[i]), { so: k < 0 ? .45 : .85, sw: 4 });
    s += bar(1140, y, [120, 150, 96, 136, 0, 110, 128, 90, 140][i], k < 0 ? .3 : .8) + bar(1500 - amt[i], y, amt[i], k < 0 ? .25 : .7);
    if (k < 0) s += tick(1318, y, 7, NAVY, 2.2);
  });
  // the move up: the model lifts this customer from lower in the list to next in line
  s += pth(`M1066 ${H + 150} C 1050 ${H + 110}, 1050 ${H + 30}, 1074 ${H + 12}`, { so: .45, sw: 1.8, dash: '5 5' });
  s += hair(1080, H - 4 * 50 - 34, 1500, H - 4 * 50 - 34, .3);
  return { svg: s, to: gx - R - 4, node: false };
};
