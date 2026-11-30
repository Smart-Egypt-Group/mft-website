// AI tax compliance review: the e-invoice and the ledger side by side, every line linked; the one line that does not agree glows.
module.exports = (h) => {
  const { H, NAVY, CYAN, bar, cbar, hair, box, pth, dot, glow, bang, doc, qr } = h;
  let s = '';
  const L = 1072, Rx = 1336, w = 166;
  s += doc(L, 272, w, 466, 0, { head: 40 }) + doc(Rx, 272, w, 466, 0, { head: 40 });
  const ks = [-5, -4, -3, -2, -1, 0, 1, 2];
  const lw = [108, 84, 120, 96, 112, 120, 90, 104], rw = [96, 116, 80, 110, 88, 120, 102, 92];
  ks.forEach((k, i) => {
    const y = H + k * 40;
    if (k === 0) {
      s += glow(cbar(L + 18, y, lw[i]));
      s += bar(Rx + w - 18 - rw[i], y, rw[i], .25, 6);
      s += pth(`M${L + w + 6} ${y} L${Rx - 6} ${y}`, { so: .35, sw: 1.5, dash: '4 6' });
      return;
    }
    s += bar(L + 18, y, lw[i], .75, 6) + bar(Rx + w - 18 - rw[i], y, rw[i], .75, 6);
    s += dot(L + w + 8, y, 3.5) + dot(Rx - 8, y, 3.5) + hair(L + w + 8, y, Rx - 8, y, .4, 1.5);
  });
  s += bang((L + w + Rx) / 2, H, 17);
  s += qr(L + w - 84, 662, 11, 6, 808);
  s += hair(Rx + 18, 680, Rx + w - 18, 680, .55) + hair(Rx + 18, 686, Rx + w - 18, 686, .55);
  return { svg: s, to: L + 18, node: false };
};
