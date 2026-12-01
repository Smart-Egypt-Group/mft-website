// AI and personal data: ledger rows with personal fields masked before a border gate; the protected field crossing on the golden line.
module.exports = (h) => {
  const { H, NAVY, CYAN, W, bar, hair, box, pth, glow } = h;
  let s = '';
  const mask = (x, y, w, o) => box(x, y - 11, w, 22, { r: 11, so: o, sw: 1.5, dash: '3 4' }) + Array.from({ length: Math.floor((w - 16) / 12) }, (_, i) => `<circle cx="${x + 14 + i * 12}" cy="${y}" r="2.6" fill="${NAVY}" opacity="${o}"/>`).join('');
  [-5, -4, -3, -2, -1, 1, 2, 3, 4].forEach((k, i) => {
    const y = H + k * 40, o = Math.abs(k) >= 4 ? .3 : .7;
    s += bar(1072, y, [70, 54, 82, 60, 76, 66, 58, 80, 50][i], o, 6) + mask(1172, y, 110, o) + bar(1300, y, [40, 56, 34, 48, 44, 52, 38, 46, 42][i], o * .8, 6);
  });
  s += hair(1072, H - 5 * 40 - 26, 1360, H - 5 * 40 - 26, .35);
  // border gate: two posts with a gap on the golden line
  s += `<rect x="1420" y="290" width="8" height="${H - 34 - 290}" rx="4" fill="${NAVY}" opacity=".88"/><rect x="1420" y="${H + 34}" width="8" height="${730 - H - 34}" rx="4" fill="${NAVY}" opacity=".88"/>`;
  s += hair(1450, 300, 1450, 720, .2, 1.5).replace('/>', ' stroke-dasharray="3 6"/>');
  // the protected field crossing the gate
  s += glow(`<rect x="1172" y="${H - 13}" width="120" height="26" rx="13" fill="${CYAN}"/>`) + Array.from({ length: 8 }, (_, i) => `<circle cx="${1188 + i * 12.5}" cy="${H}" r="3" fill="${W}"/>`).join('');
  s += glow(pth(`M1292 ${H} L1408 ${H}`, { stroke: CYAN, so: 1, sw: 3, dash: '5 6' }));
  s += glow(`<rect x="1452" y="${H - 12}" width="34" height="28" rx="6" fill="${CYAN}"/>`) + pth(`M1460 ${H - 12} L1460 ${H - 21} A 9 9 0 0 1 1478 ${H - 21} L1478 ${H - 12}`, { stroke: CYAN, so: 1, sw: 3.5 }) + `<circle cx="1469" cy="${H + 2}" r="3.5" fill="${W}"/>`;
  return { svg: s, to: 1172, node: false };
};
