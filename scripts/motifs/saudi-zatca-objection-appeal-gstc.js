// ZATCA objection and appeal: a rising path of four steps (assessment, objection, committee, appeal); the objection step glows on the golden line.
module.exports = (h) => {
  const { H, CYAN, NAVY, pth, ring, dot, doc, glow, hair, bar } = h;
  let s = '';
  const L = [[1076, 690, 1172], [1172, H, 1292], [1292, 424, 1412], [1412, 292, 1504]];
  let d = `M${L[0][0]} ${L[0][1]}`;
  L.forEach(([x0, y, x1], i) => { d += ` L${x1} ${y}`; if (i < L.length - 1) d += ` L${x1} ${L[i + 1][1]}`; });
  s += pth(d, { sw: 4, so: .9 });
  s += pth(`M1076 ${690 + 16} H1504`, { sw: 1.5, so: .25 });
  s += doc(1088, 560, 74, 96, 2, { head: 22, gap: 18 });
  s += ring(1352, 424, 14, { sw: 3 }) + dot(1352, 424, 4, NAVY, 1);
  // the appellate step: a balance on the top landing
  const bx = 1458, by = 292;
  s += `<rect x="${bx - 2}" y="${by - 96}" width="4" height="84" rx="2" fill="${NAVY}" opacity=".85"/>` + hair(bx - 40, by - 86, bx + 40, by - 86, .85, 3);
  s += pth(`M${bx - 40} ${by - 86} L${bx - 52} ${by - 52} H${bx - 28} Z`, { sw: 2, so: .8 }) + pth(`M${bx + 40} ${by - 86} L${bx + 28} ${by - 52} H${bx + 52} Z`, { sw: 2, so: .8 });
  s += bar(bx - 22, by - 12, 44, .7, 5);
  s += glow(`<circle cx="1232" cy="${H}" r="13" fill="${CYAN}"/>`) + ring(1232, H, 28, { stroke: CYAN, so: 1, sw: 2.5 });
  return { svg: s, to: 1219, node: false };
};
