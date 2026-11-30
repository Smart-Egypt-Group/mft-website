// ZATCA penalties and audit readiness: the VAT return, the e-invoice record and the ledger meet under a magnifying glass; the reconciled point checks in cyan.
module.exports = (h) => {
  const { H, doc, hair, ring, pth, cyanCheck, bar } = h;
  let s = '';
  const cards = [1080, 1222, 1364];
  cards.forEach((x, i) => { s += doc(x, 270, 118, 158, 4, { head: 28, gap: 22 }); s += hair(x + 59, 428, 1290, H - 30, .45, 2); });
  s += ring(1290, H, 52, { sw: 4.5, so: .9 }) + ring(1290, H, 44, { sw: 1.5, so: .3 });
  s += pth(`M${1290 + 37} ${H + 37} L${1290 + 92} ${H + 92}`, { sw: 14, so: .9 });
  s += cyanCheck(1290, H, 22);
  s += hair(1080, 712, 1482, 712, .45) + hair(1080, 718, 1482, 718, .45) + bar(1080, 744, 120, .5, 5) + bar(1080, 764, 76, .4, 5);
  return { svg: s, to: 1268, node: false };
};
