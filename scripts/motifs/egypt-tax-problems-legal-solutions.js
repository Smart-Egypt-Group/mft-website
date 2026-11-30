// Tax problems in Egypt (pillar): a four-column register (problem, basis, remedy, prevention); one row's prevention control glows on the golden line.
module.exports = (h) => {
  const { H, NAVY, bar, cbar, hair, glow, tint } = h;
  let s = '';
  const cols = [1084, 1190, 1296, 1404], widths = [[82, 60, 74, 52, 70, 64, 88, 56, 66, 78, 58], [64, 80, 52, 70, 58, 76, 60, 72, 50, 66, 74], [74, 56, 80, 62, 70, 52, 66, 78, 60, 54, 72], [60, 76, 58, 72, 54, 80, 66, 50, 74, 62, 68]];
  s += `<rect x="1072" y="${H - 5 * 42 - 46}" width="440" height="30" rx="8" fill="${NAVY}" opacity=".9"/>`;
  cols.forEach((x) => { s += `<rect x="${x}" y="${H - 5 * 42 - 34}" width="44" height="6" rx="3" fill="#FFFFFF" opacity=".9"/>`; });
  cols.slice(1).forEach((x) => { s += hair(x - 12, H - 5 * 42 - 12, x - 12, H + 4 * 42 + 18, .16); });
  for (let k = -5; k <= 4; k++) {
    const y = H + k * 42;
    if (k === 0) {
      s += tint(1072, y - 18, 440, 36, 8);
      cols.slice(0, 3).forEach((x, j) => { s += bar(x, y, widths[j][k + 6] * .8, .55, 5); });
      s += glow(cbar(cols[3], y, 92, 9));
      continue;
    }
    cols.forEach((x, j) => { s += bar(x, y, widths[j][k + 6] * (j === 0 ? 1 : .85), j === 0 ? .82 : .45, 5); });
    if (k !== -1) s += hair(1072, y + 21, 1512, y + 21, .08);
  }
  s += hair(1072, H + 4 * 42 + 26, 1512, H + 4 * 42 + 26, .45) + hair(1072, H + 4 * 42 + 32, 1512, H + 4 * 42 + 32, .45);
  return { svg: s, to: cols[3], node: false };
};
