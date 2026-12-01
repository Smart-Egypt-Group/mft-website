// AI prompts for accountants and auditors: a prompt built from five stacked blocks (role, context, task, constraints, format); the constraints block glows on the golden line; a checked answer card beside it.
module.exports = (h) => {
  const { H, NAVY, CYAN, bar, box, pth, glow, tick, doc } = h;
  let s = box(1074, H - 3 * 68 - 46, 252, 5 * 68 + 74, { r: 16, so: .5, sw: 1.5 });
  [-3, -2, -1, 0, 1].forEach((k, i) => {
    const y = H + k * 68;
    if (k === 0) {
      s += glow(`<rect x="1094" y="${y - 24}" width="212" height="48" rx="12" fill="${CYAN}"/>`) + `<rect x="1110" y="${y - 8}" width="16" height="16" rx="4" fill="#FFFFFF"/>` + `<rect x="1140" y="${y - 3}" width="120" height="6" rx="3" fill="#FFFFFF" opacity=".9"/>`;
      return;
    }
    s += box(1094, y - 24, 212, 48, { r: 12, so: .75, sw: 2 }) + `<rect x="1110" y="${y - 8}" width="16" height="16" rx="4" fill="${NAVY}" opacity=".88"/>` + bar(1140, y, [110, 140, 92, 0, 124][i], .6, 5);
  });
  s += bar(1094, H + 68 + 46, 90, .45, 5);
  s += pth(`M1340 ${H - 40} L1372 ${H - 40}`, { sw: 2.5, so: .7 }) + pth(`M1364 ${H - 48} L1374 ${H - 40} L1364 ${H - 32}`, { sw: 2.5, so: .7 });
  s += doc(1384, H - 150, 116, 220, 6, { head: 30, gap: 24 });
  s += `<circle cx="1442" cy="${H + 110}" r="20" fill="${NAVY}"/>` + tick(1442, H + 110, 8, '#FFFFFF', 3);
  return { svg: s, to: 1094, node: false };
};
