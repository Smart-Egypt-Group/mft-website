// New tax laws in Egypt 2025 and 2026: a fanned stack of gazette sheets under a seal; the amended line on the front sheet glows on the golden line.
module.exports = (h) => {
  const { H, NAVY, bar, cbar, hair, box, ring, glow, tint, doc } = h;
  let s = '';
  s += `<g transform="rotate(7 1330 500)" opacity=".55">${box(1170, 262, 300, 430, { r: 12, so: .6, sw: 1.6 })}</g>`;
  s += `<g transform="rotate(3.5 1310 500)" opacity=".8">${box(1140, 266, 310, 440, { r: 12, so: .7, sw: 1.8 })}</g>`;
  s += doc(1104, 270, 320, 452, 0, { head: 46 });
  const xs = 1130;
  [-7, -6, -5, -4, -3, -2, -1, 1, 2, 3, 4].forEach((k, i) => { const y = H + k * 30; s += bar(xs, y, [230, 196, 250, 180, 222, 160, 240, 210, 186, 236, 150][i], k < -4 ? .6 : .42, 5); });
  // the amended line: old wording struck through, new wording in cyan
  s += tint(1116, H - 15, 290, 30, 7);
  s += bar(xs, H, 70, .28, 5) + hair(xs - 4, H, xs + 74, H, .7, 2);
  s += glow(cbar(xs + 88, H, 170, 8));
  // the seal
  s += ring(1372, 668, 34, { sw: 2.4, so: .85 }) + ring(1372, 668, 25, { sw: 1.4, so: .5, dash: '3 4' }) + `<circle cx="1372" cy="668" r="11" fill="${NAVY}" opacity=".85"/>`;
  s += bar(xs, 668, 120, .55, 5) + bar(xs, 690, 80, .35, 5);
  return { svg: s, to: xs + 88, node: false };
};
