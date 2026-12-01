// Zakat and tax problems and legal solutions: a column of warning markers, each joined to a control; the resolved one checks in cyan on the golden line.
module.exports = (h) => {
  const { H, NAVY, bar, hair, box, pth, cyanCheck } = h;
  let s = bar(1090, 282, 89, .4) + bar(1395, 282, 55, .4) + hair(1080, 300, 1500, 300, .3);
  const tri = (cx, cy, r) => pth(`M${cx} ${cy - r} L${cx + r * 1.1} ${cy + r * .8} L${cx - r * 1.1} ${cy + r * .8} Z`, { sw: 2.4, so: .85 }) + `<rect x="${cx - 1.5}" y="${cy - r * .35}" width="3" height="${r * .55}" rx="1.5" fill="${NAVY}"/><circle cx="${cx}" cy="${cy + r * .45}" r="2" fill="${NAVY}"/>`;
  [-4, -3, -2, -1, 0, 1, 2].forEach((k, i) => {
    const y = H + k * 58;
    if (k === 0) { s += cyanCheck(1420, y, 19) + bar(1450, y, 40, .55, 5); return; }
    s += tri(1110, y, 15) + hair(1138, y, 1388, y, .28, 1.5).replace('/>', ' stroke-dasharray="4 7"/>');
    s += box(1398, y - 16, 96, 32, { r: 8, so: .7, sw: 1.8 }) + bar(1412, y, [44, 60, 36, 52, 0, 48, 40][i], .55, 5);
  });
  s += hair(1080, H + 3 * 58 - 14, 1500, H + 3 * 58 - 14, .45) + hair(1080, H + 3 * 58 - 8, 1500, H + 3 * 58 - 8, .45);
  return { svg: s, to: 1401, node: false };
};
