// AI in accounts payable: a stack of vendor invoices read into a column of extracted fields; the field matched to the order glows.
module.exports = (h) => {
  const { H, NAVY, CYAN, bar, cbar, hair, box, pth, glow, cyanCheck, doc } = h;
  let s = '';
  // the incoming stack of bills
  s += box(1072, 262, 150, 196, { r: 12, so: .25, sw: 1.5 }) + box(1082, 272, 150, 196, { r: 12, so: .45, sw: 1.5 });
  s += doc(1092, 282, 150, 196, 5, { head: 34, gap: 24 });
  // the scan beam across the front bill
  s += hair(1086, 410, 1250, 410, .5, 2) + hair(1086, 416, 1250, 416, .2, 1.5);
  // the purchase order below, waiting to be matched
  s += doc(1092, 612, 150, 116, 2, { head: 28, gap: 22 });
  s += pth('M1242 664 C 1278 664, 1278 600, 1300 586', { so: .35, sw: 1.5, dash: '4 5' });
  // extracted fields: label and value per row
  const x0 = 1300, widths = [110, 80, 128, 96, 0, 118, 70, 104, 88];
  [-6, -5, -4, -3, -2, -1, 0, 1, 2, 3].forEach((k, i) => {
    const y = H + k * 40;
    if (k === 0) { s += bar(x0, y, 38, .35, 5) + glow(cbar(x0 + 56, y, 108)) ; return; }
    s += bar(x0, y, 38, .35, 5) + bar(x0 + 56, y, [110, 80, 128, 96, 74, 118, 0, 70, 104, 88][i] || 90, .8, 6);
  });
  s += pth(`M1252 360 C 1276 360, 1276 ${H - 6 * 40}, ${x0 - 8} ${H - 6 * 40}`, { so: .35, sw: 1.5 });
  s += cyanCheck(1486, H, 16);
  return { svg: s, to: x0 + 56, node: false };
};
