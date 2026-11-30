// Process mining: the designed flow with loops and variants above; the deviating path that skips approval runs on the golden line.
module.exports = (h) => {
  const { H, NAVY, CYAN, W, hair, ring, pth, glow } = h;
  let s = '';
  const top = H - 150, xs = [1090, 1195, 1300, 1405, 1495];
  // designed path
  s += pth(`M${xs[0]} ${top} L${xs[4]} ${top}`, { so: .7, sw: 3 });
  // rework loop over the third step, and a second loop
  s += pth(`M${xs[2] - 16} ${top - 18} C ${xs[2] - 40} ${top - 90}, ${xs[2] + 40} ${top - 90}, ${xs[2] + 16} ${top - 18}`, { so: .45, sw: 2 });
  s += pth(`M${xs[1] - 14} ${top - 18} C ${xs[1] - 30} ${top - 62}, ${xs[1] + 30} ${top - 62}, ${xs[1] + 14} ${top - 18}`, { so: .3, sw: 1.5 });
  // a lower, rarer variant
  s += pth(`M${xs[1]} ${top + 22} C ${xs[1]} ${H + 120}, ${xs[3]} ${H + 120}, ${xs[3]} ${top + 22}`, { so: .22, sw: 1.5, dash: '4 6' });
  xs.forEach((x, i) => { s += `<circle cx="${x}" cy="${top}" r="20" fill="${i === 1 ? W : NAVY}" stroke="${NAVY}" stroke-width="2.5" opacity="${i === 1 ? 1 : .88}"/>`; if (i !== 1) s += `<circle cx="${x}" cy="${top}" r="6" fill="${W}"/>`; });
  // the skipped step (approval) drawn hollow; the deviation bypasses it on the golden line
  s += ring(xs[1], top, 9, { so: .5, sw: 2 });
  s += glow(pth(`M${xs[0]} ${top + 22} L${xs[0]} ${H} L${xs[3]} ${H} L${xs[3]} ${top + 22}`, { stroke: CYAN, so: 1, sw: 3.5 }));
  s += glow(`<circle cx="${xs[0]}" cy="${H}" r="9" fill="${CYAN}"/>`) + ring(xs[3], H, 14, { stroke: CYAN, so: 1, sw: 3 });
  // frequency ticks under the main path
  for (let i = 0; i < 12; i++) s += hair(1090 + i * 37, H + 160, 1090 + i * 37, H + 160 - [30, 52, 40, 64, 28, 46, 58, 34, 50, 26, 44, 38][i], .3, 6);
  return { svg: s, to: xs[0] - 9, node: false };
};
