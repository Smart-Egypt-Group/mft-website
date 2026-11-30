// AI inventory and demand forecasting: a stock-level sawtooth falling to the reorder point and refilled; safety stock dashed below; the reorder point glows on the golden line.
module.exports = (h) => {
  const { H, NAVY, CYAN, hair, pth, glow, ring, dot } = h;
  let s = hair(1080, 290, 1080, 712, .55, 2) + hair(1080, 712, 1496, 712, .55, 2);
  const top = 330, ss = 650, low = 610;
  // sawtooth: refill to top, fall past H to low, refill
  const pts = [[1080, top], [1180, low], [1180, top + 10], [1290, low + 12], [1290, top - 6], [1400, low - 4], [1400, top + 4]];
  s += pth('M' + pts.map((p) => p.join(' ')).join(' L'), { sw: 3, so: .9 });
  s += pth(`M1400 ${top + 4} L1490 ${top + 4 + 90 * (low - 4 - top - 4) / 110}`, { sw: 2.5, so: .6, dash: '6 7' });
  s += hair(1086, ss, 1490, ss, .6, 2).replace('/>', ' stroke-dasharray="3 7"/>');
  // reorder point on the golden line: where each fall crosses H
  const cross = (a, b) => a[0] + (H - a[1]) * (b[0] - a[0]) / (b[1] - a[1]);
  const xs = [cross(pts[0], pts[1]), cross(pts[2], pts[3]), cross(pts[4], pts[5])];
  s += glow(`<rect x="1080" y="${H - 1.5}" width="${1490 - 1080}" height="3" rx="1.5" fill="${CYAN}" opacity=".9"/>`);
  xs.slice(0, 2).forEach((x) => { s += dot(x, H, 5, NAVY, .9); });
  s += glow(`<circle cx="${xs[2].toFixed(1)}" cy="${H}" r="9" fill="${CYAN}"/>`) + ring(xs[2], H, 20, { stroke: CYAN, so: 1, sw: 2 });
  // replenishment orders as small arrows at each refill
  [1180, 1290, 1400].forEach((x) => { s += pth(`M${x} ${ss + 30} L${x} ${ss + 52}`, { sw: 2, so: .6 }) + pth(`M${x - 6} ${ss + 36} L${x} ${ss + 28} L${x + 6} ${ss + 36}`, { sw: 2, so: .6 }); });
  return { svg: s, to: 1080, node: false };
};
