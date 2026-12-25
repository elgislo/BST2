import { useEffect, useRef } from 'react'

export interface Ferill { n: string; l: string; f: (x: number) => number; brot?: boolean }
export interface Kvardi { ny: string; x: [number, number]; y: [number, number]; xs: [number, string][]; ys: [number, string][] }
const B = 330, H = 158, V0 = 34, N0 = 26, O0 = 20
/** Línurit með föstum kvarða. Ferlarnir og punkturinn eru lesnir í hverjum ramma, svo þeir hreyfast mjúkt án þess að spjaldið teiknist upp á nýtt. */
export function Graf({ k, ferlar, punktur, lysing, xn, anlykils }: { anlykils?: boolean; k: Kvardi; ferlar: () => Ferill[]; punktur?: () => [number, number, string?] | null; lysing: string; xn: string }) {
  const X = (x: number) => V0 + ((x - k.x[0]) / (k.x[1] - k.x[0])) * (B - V0 - 8), Y = (y: number) => H - N0 - ((y - k.y[0]) / (k.y[1] - k.y[0])) * (H - N0 - O0)
  const l = useRef<(SVGPathElement | null)[]>([]), c = useRef<SVGCircleElement>(null), t = useRef<SVGTextElement>(null), f = useRef(ferlar), p = useRef(punktur); f.current = ferlar; p.current = punktur
  const F = ferlar()
  useEffect(() => { let id = 0; const g = () => {
    f.current().forEach((q, i) => { const e = l.current[i]; if (!e) return; let d = ''; for (let j = 0; j <= 70; j++) { const x = k.x[0] + (j / 70) * (k.x[1] - k.x[0]); d += `${j ? 'L' : 'M'}${X(x).toFixed(1)} ${Y(Math.max(k.y[0], Math.min(k.y[1], q.f(x)))).toFixed(1)}` } e.setAttribute('d', d) })
    const q = p.current?.(); if (c.current && t.current) { c.current.style.display = t.current.style.display = q ? '' : 'none'; if (q) { const a = X(q[0]), b = Y(q[1]); c.current.setAttribute('cx', a.toFixed(1)); c.current.setAttribute('cy', b.toFixed(1)); const h = a > B * 0.62; t.current.setAttribute('x', (a + (h ? -9 : 9)).toFixed(1)); t.current.setAttribute('y', (b < 40 ? b + 18 : b - 9).toFixed(1)); t.current.setAttribute('text-anchor', h ? 'end' : 'start'); if (t.current.textContent !== (q[2] ?? '')) t.current.textContent = q[2] ?? '' } }
    id = requestAnimationFrame(g) }; g(); return () => cancelAnimationFrame(id) }, [k])
  return <figure className="ondungraf"><svg viewBox={`0 0 ${B} ${H}`} className="ferilgraf" role="img" aria-label={lysing}>
    {k.ys.map(([y, n]) => <g key={n}><path d={`M${V0} ${Y(y)}H${B - 8}`} className="net" /><text x={V0 - 5} y={Y(y) + 4} textAnchor="end">{n}</text></g>)}{k.xs.map(([x, n]) => <text key={n} x={X(x)} y={H - 10} textAnchor="middle">{n}</text>)}
    <path className="as" d={`M${V0} ${O0}V${H - N0}H${B - 8}`} /><text x={0} y={11}>{k.ny}</text><text x={B - 8} y={11} textAnchor="end">{xn}</text>
    {F.map((q, i) => <path key={q.n} ref={(e) => { l.current[i] = e }} fill="none" stroke={q.l} strokeWidth={q.brot ? 2 : 3} strokeDasharray={q.brot ? '5 5' : undefined} strokeLinejoin="round" />)}
    <circle ref={c} r="5" /><text ref={t} className="gildi" /></svg>
    {F.length > 1 && !anlykils && <ul className="lykill i-rod">{F.map((q) => <li key={q.n}><i style={{ background: q.l }} />{q.n}</li>)}</ul>}</figure>
}
