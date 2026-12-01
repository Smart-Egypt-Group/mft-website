// ERP data readiness for AI: a master-data table; two duplicate cards merge above it, one row has a missing field, the cleaned record glows on the golden line.
module.exports = (h) => {
  const { H, NAVY, CYAN, bar, hair, box, pth, cyanCheck, glow, tint } = h;
  let s = '';
  // duplicate cards merging (top)
  s += box(1092, 262, 120, 64, { r: 10, so: .6, sw: 1.5 }) + bar(1108, 284, 70, .6, 5) + bar(1108, 304, 46, .5, 5);
  s += box(1106, 276, 120, 64, { r: 10, so: .85, sw: 2 }) + bar(1122, 298, 70, .7, 5) + bar(1122, 318, 46, .55, 5);
  s += pth('M1238 308 C 1270 308, 1280 300, 1300 300', { sw: 2, so: .7 }) + pth('M1292 292 L1302 300 L1292 308', { sw: 2, so: .7 });
  s += box(1316, 268, 140, 64, { r: 10, so: .85, sw: 2 }) + bar(1332, 290, 84, .75, 5) + bar(1332, 310, 56, .55, 5);
  // the table
  const x0 = 1080, x1 = 1496, cols = [1080, 1222, 1367];
  s += box(x0, H - 4 * 40 - 20, x1 - x0, 8 * 40 + 20, { r: 12, so: .55, sw: 1.5 });
  s += `<rect x="${x0 + 1}" y="${H - 4 * 40 - 19}" width="${x1 - x0 - 2}" height="30" rx="11" fill="${NAVY}"/>`;
  [1100, 1242, 1387].forEach((x) => { s += `<rect x="${x}" y="${H - 4 * 40 - 7}" width="56" height="6" rx="3" fill="#FFFFFF" opacity=".9"/>`; });
  [-3, -2, -1, 0, 1, 2, 3].forEach((k, i) => {
    const y = H + k * 40;
    s += hair(x0 + 12, y + 20, x1 - 12, y + 20, .14);
    if (k === 0) {
      s += tint(x0 + 8, y - 15, x1 - x0 - 16, 30) + glow(`<rect x="1100" y="${y - 5}" width="96" height="10" rx="5" fill="${CYAN}"/><rect x="1242" y="${y - 5}" width="76" height="10" rx="5" fill="${CYAN}"/><rect x="1387" y="${y - 5}" width="56" height="10" rx="5" fill="${CYAN}"/>`) + cyanCheck(1474, y, 12);
      return;
    }
    s += bar(1100, y, [96, 72, 104, 0, 66, 90, 80][i], .7, 5);
    if (k === 2) s += `<rect x="1242" y="${y - 7}" width="80" height="14" rx="4" fill="none" stroke="${NAVY}" stroke-opacity=".6" stroke-width="1.5" stroke-dasharray="4 4"/>`;
    else s += bar(1242, y, [70, 58, 84, 0, 62, 0, 50][i], .55, 5);
    s += bar(1387, y, [48, 62, 40, 0, 56, 44, 60][i], .55, 5);
  });
  return { svg: s, to: 1080, node: false };
};
