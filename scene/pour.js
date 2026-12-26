// Liquid edge: a full color that runs down the screen like glaze. k = 0 (dry) to 1 (covered).
const DR = [[.04, .05, .5], [.13, .045, .95], [.215, .04, .35], [.31, .055, .72], [.405, .04, .25], [.5, .05, 1], [.6, .045, .42], [.69, .05, .8], [.775, .038, .3], [.87, .055, .9], [.965, .045, .55]];
export function edge(k, w, h, len = w < h ? .2 : .36) {
  const n = 140, wide = w < h ? 1.75 : 1, grow = Math.sin(Math.PI * Math.min(1, k * 1.05)) ** .8, base = k * h * (1 + len * .25) - 2, pts = [];
  for (let i = 0; i <= n; i++) { const x = i / n; let y = 0; for (const [c, r, l] of DR) { const d = Math.abs(x - c) / (r * wide * .54); y += l * Math.exp(-(d ** 3.2) * .72); } pts.push([x * w, base + (y * len + Math.sin(x * 9 + 1) * .025) * h * grow]); }
  return pts;
}
export const pour = (k, w, h, len) => { const p = edge(k, w, h, len); let s = `M0 -2H${w.toFixed(0)}`; for (let i = p.length - 1; i >= 0; i--) s += `L${p[i][0].toFixed(1)} ${p[i][1].toFixed(1)}`; return s + 'Z'; };
