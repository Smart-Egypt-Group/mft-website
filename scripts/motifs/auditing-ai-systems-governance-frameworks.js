// Auditing AI systems: the model inventory as stacked cards passing control gates; the system under audit on the golden line.
module.exports = (h) => {
  const { H, NAVY, CYAN, W, bar, hair, box, ring, pth, glow, sparkle, cyanCheck } = h;
  let s = '';
  const gates = [1330, 1400, 1470];
  gates.forEach((x) => { s += hair(x, 285, x, 700, .3, 2).replace('/>', ' stroke-dasharray="4 7"/>'); s += `<rect x="${x - 12}" y="272" width="24" height="10" rx="5" fill="${NAVY}" opacity=".7"/>`; });
  [-3, -2, -1, 1, 2].forEach((k) => {
    const y = H + k * 70, o = Math.abs(k) === 3 ? .35 : .7;
    s += box(1072, y - 26, 190, 52, { r: 12, so: o, sw: 1.8 }) + sparkle(1100, y, 11, NAVY).replace('fill="' + NAVY + '"', `fill="${NAVY}" opacity="${o}"`) + bar(1124, y - 7, 96, o * .8, 5) + bar(1124, y + 9, 60, o * .55, 5);
    const passed = Math.abs(k) < 3 ? (k < 0 ? 3 : 2) : 1;
    gates.forEach((x, i) => { s += i < passed ? `<circle cx="${x}" cy="${y}" r="8" fill="${NAVY}" opacity="${o}"/>` : ring(x, y, 8, { so: .3, sw: 1.5 }); });
    s += hair(1262, y, gates[passed - 1] - 8, y, o * .45, 1.5);
  });
  // the system under audit
  s += glow(box(1072, H - 30, 190, 60, { r: 13, stroke: CYAN, so: 1, sw: 3 })) + sparkle(1102, H, 13, CYAN) + bar(1128, H - 8, 100, .85, 5) + bar(1128, H + 10, 64, .55, 5);
  s += glow(pth(`M1262 ${H} L1452 ${H}`, { stroke: CYAN, so: 1, sw: 3 }));
  gates.slice(0, 2).forEach((x) => { s += `<circle cx="${x}" cy="${H}" r="10" fill="${W}" stroke="${CYAN}" stroke-width="3"/>`; });
  s += cyanCheck(1470, H, 17);
  return { svg: s, to: 1072, node: false };
};
