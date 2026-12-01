// Tax disputes in Egypt: a stepped path from the assessment notice down to the court; the objection step glows on the golden line.
module.exports = (h) => {
  const { H, NAVY, CYAN, bar, cbar, box, pth, glow, tint, hair } = h;
  let s = '';
  const step = 58, dx = 98, w = 76, hh = 46;
  const pos = [0, 1, 2, 3, 4].map((i) => ({ x: 1080 + i * dx, y: H + (i - 1) * step }));
  // stair connectors between stages
  pos.slice(0, -1).forEach((p, i) => { const q = pos[i + 1]; s += pth(`M${p.x + w} ${p.y} H${q.x + w / 2} V${q.y - hh / 2}`, { so: .5, sw: 2 }); });
  pos.forEach((p, i) => {
    const x = p.x, y = p.y - hh / 2;
    if (i === 1) { s += tint(x - 6, y - 6, w + 12, hh + 12, 12) + glow(box(x, y, w, hh, { r: 10, stroke: CYAN, so: 1, sw: 2.6, fill: 'none' })) + glow(cbar(x + 14, p.y - 6, 48, 7)) + bar(x + 14, p.y + 10, 30, .45, 5); return; }
    if (i === 4) { // the court: a pediment over columns
      s += pth(`M${x + 2} ${y + 12} L${x + w / 2} ${y - 14} L${x + w - 2} ${y + 12} Z`, { sw: 2, so: .85, fill: NAVY });
      [0, 1, 2, 3].forEach((c) => { s += `<rect x="${x + 10 + c * 16}" y="${y + 16}" width="8" height="${hh - 20}" rx="2" fill="${NAVY}" opacity=".8"/>`; });
      s += `<rect x="${x}" y="${y + hh - 2}" width="${w}" height="6" rx="3" fill="${NAVY}"/>`;
      return;
    }
    s += box(x, y, w, hh, { r: 10, so: i === 0 ? .85 : .6, sw: 2 }) + bar(x + 14, p.y - 6, [44, 0, 40, 36][i], i === 0 ? .8 : .6, 5) + bar(x + 14, p.y + 10, [28, 0, 32, 24][i], .4, 5);
  });
  // the notice: a document above the first step
  s += box(1080, H - step - 150, 76, 96, { r: 8, so: .7, sw: 1.8 }) + bar(1094, H - step - 126, 40, .7, 5) + bar(1094, H - step - 108, 48, .4, 5) + bar(1094, H - step - 92, 34, .4, 5);
  s += pth(`M1118 ${H - step - 54} V${H - step - hh / 2 - 6}`, { so: .45, sw: 2, dash: '4 5' });
  return { svg: s, to: pos[1].x - 6, node: false };
};
