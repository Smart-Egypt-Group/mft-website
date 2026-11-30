// Tax inspection readiness: three sources reconciled line by line beside a tabbed inspection file; the matched row glows on the golden line.
module.exports = (h) => {
  const { H, NAVY, W, bar, cbar, hair, box, pth, glow, tint, tick } = h;
  let s = '';
  const cols = [1086, 1170, 1254], cw = 62;
  cols.forEach((x) => { s += `<rect x="${x}" y="${H - 6 * 36 - 14}" width="${cw}" height="24" rx="6" fill="${NAVY}" opacity=".9"/>` + `<rect x="${x + 12}" y="${H - 6 * 36 - 5}" width="30" height="6" rx="3" fill="${W}" opacity=".9"/>`; });
  for (let k = -5; k <= 4; k++) {
    const y = H + k * 36;
    if (k === 0) { s += tint(1076, y - 16, 252, 32, 8); cols.forEach((x) => { s += glow(cbar(x, y, cw - 8, 8)); }); continue; }
    const ws = [[50, 44, 54], [38, 52, 46], [54, 40, 50], [46, 54, 36], [42, 46, 52], [0, 0, 0], [52, 38, 48], [40, 50, 44], [48, 42, 54], [36, 52, 40]][k + 5];
    cols.forEach((x, j) => { s += bar(x, y, ws[j], .55, 5); });
    s += hair(cols[0] + cw - 6, y, cols[1] - 6, y, .14) + hair(cols[1] + cw - 6, y, cols[2] - 6, y, .14);
  }
  s += hair(1076, H + 4 * 36 + 24, 1328, H + 4 * 36 + 24, .45) + hair(1076, H + 4 * 36 + 30, 1328, H + 4 * 36 + 30, .45);
  // the inspection file: a folder with tabs and a ticked checklist
  const fx = 1356, fy = 318, fw = 150, fh = 400;
  [0, 1, 2, 3].forEach((t) => { s += box(fx + fw - 6, fy + 30 + t * 62, 18, 46, { r: 5, so: .55, sw: 1.5 }); });
  s += pth(`M${fx} ${fy + 22} a10 10 0 0 1 10 -10 h44 l12 -14 h${fw - 76} a10 10 0 0 1 10 10 V${fy + fh} H${fx} Z`, { sw: 2.2, so: .9, fill: W });
  [0, 1, 2, 3, 4, 5].forEach((r) => { const y = fy + 60 + r * 52; s += `<circle cx="${fx + 26}" cy="${y}" r="11" fill="${NAVY}" opacity="${r < 4 ? .88 : .25}"/>` + (r < 4 ? tick(fx + 26, y, 5, W, 2.2) : '') + bar(fx + 46, y, [74, 60, 82, 56, 70, 50][r], r < 4 ? .55 : .25, 5); });
  return { svg: s, to: 1076, node: false };
};
