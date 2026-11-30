// AI cash-flow forecasting: actual cash continues as a dashed forecast in a widening band; the back-tested week glows on the golden line.
module.exports = (h) => {
  const { H, NAVY, CYAN, hair, pth, dot, ring, glow, f } = h;
  let s = '';
  const base = 500, top = 270;
  s += hair(1072, top, 1072, base, .35, 2) + hair(1072, base, 1500, base, .35, 2);
  const yAt = (x) => 420 - Math.sin((x - 1080) / 38) * 26 - (x - 1080) * .08;
  let d = '';
  for (let x = 1080; x <= 1300; x += 6) d += `${d ? ' L' : 'M'}${x} ${f(yAt(x))}`;
  s += pth(d, { sw: 3, so: .9 });
  const x1 = 1300, y1 = yAt(1300);
  const fy = (x) => y1 - Math.sin((x - 1300) / 38) * 18 - (x - 1300) * .05;
  const U = [], D = [], F = [];
  for (let x = x1; x <= 1496; x += 6) { const w = (x - x1) * .26; U.push([x, f(fy(x) - w)]); D.push([x, f(fy(x) + w)]); F.push([x, f(fy(x))]); }
  const line = (pts) => pts.map(([x, y], i) => `${i ? 'L' : 'M'}${x} ${y}`).join(' ');
  s += pth(line(U), { so: .3, sw: 1.2, dash: '2 5' }) + pth(line(D), { so: .3, sw: 1.2, dash: '2 5' });
  const fd = line(F);
  s += pth(fd, { sw: 3, so: .9, dash: '8 7' }) + dot(x1, y1, 5, NAVY, 1);
  // the back-test: thirteen weeks on the golden line, one tested week lit, error bars below
  const wx = (i) => 1090 + i * 31.5;
  for (let i = 0; i < 13; i++) s += hair(wx(i), H - 8, wx(i), H + 8, .4, 1.5);
  const err = [26, 40, 18, 34, 22, 48, 30, 0, 20, 36, 16, 28, 24];
  err.forEach((e, i) => { if (i !== 7) s += `<rect x="${f(wx(i) - 6)}" y="${H + 26}" width="12" height="${e}" rx="3" fill="${NAVY}" opacity=".5"/>`; });
  const tx = wx(7);
  s += hair(tx, fy(tx) + 4, tx, H - 14, .45, 1.5).replace('/>', ' stroke-dasharray="4 5"/>');
  s += glow(`<circle cx="${f(tx)}" cy="${H}" r="9" fill="${CYAN}"/>`) + ring(f(tx), H, 21, { stroke: CYAN, so: 1 });
  s += hair(1080, H + 120, 1500, H + 120, .25);
  return { svg: s, to: tx - 9, node: false };
};
