import { useEffect, useRef, type ReactNode } from 'react'

type XY = [number, number]
/** Línurit með punkti sem fylgir senunni. nu() er lesið í hverjum ramma svo React þarf ekki að teikna aftur. */
export function LinaGraf({ x, y, linur, nu, asar, merki = [], svaedi, h = 150, lysing, onDrag }: {
  x: XY; y: XY; linur: { p: XY[]; litur: string; brot?: boolean }[]; nu?: () => XY; asar: [string, string]; merki?: { x: number; t: string }[]; svaedi?: [number, number]; h?: number; lysing: string; onDrag?: (x: number) => void; children?: ReactNode
}) {
  const W = 340, V = 26, N = 34, T = 12, H = h, X = (v: number) => V + ((v - x[0]) / (x[1] - x[0])) * (W - V - 8), Y = (v: number) => H - N - ((v - y[0]) / (y[1] - y[0])) * (H - N - T)
  const p = useRef<SVGGElement>(null), svg = useRef<SVGSVGElement>(null), les = useRef(nu)
  les.current = nu
  useEffect(() => {
    let id = 0
    const f = () => { const q = les.current?.(); if (q && p.current) p.current.setAttribute('transform', `translate(${X(Math.min(x[1], Math.max(x[0], q[0])))} ${Y(Math.min(y[1], Math.max(y[0], q[1])))})`); id = requestAnimationFrame(f) }
    f(); return () => cancelAnimationFrame(id)
  })
  const draga = (e: React.PointerEvent) => { if (!onDrag || !svg.current) return; const r = svg.current.getBoundingClientRect(), u = ((e.clientX - r.left) / r.width) * W; onDrag(Math.min(x[1], Math.max(x[0], x[0] + ((u - V) / (W - V - 8)) * (x[1] - x[0])))) }
  return (
    <svg ref={svg} className={`linagraf ${onDrag ? 'draganlegt' : ''}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={lysing} onPointerDown={(e) => { if (onDrag) { e.currentTarget.setPointerCapture(e.pointerId); draga(e) } }} onPointerMove={(e) => { if (e.buttons) draga(e) }}>
      {svaedi && <rect x={X(svaedi[0])} y={T} width={X(svaedi[1]) - X(svaedi[0])} height={H - N - T} className="svaedi" />}
      <path className="as" d={`M${V} ${T}V${H - N}H${W - 8}`} />
      {linur.map((l, i) => <path key={i} d={'M' + l.p.map(([a, b]) => `${X(a).toFixed(1)} ${Y(b).toFixed(1)}`).join('L')} stroke={l.litur} strokeDasharray={l.brot ? '4 5' : undefined} className="lina" />)}
      {merki.map((m) => <g key={m.t}><path className="as" d={`M${X(m.x)} ${H - N}v5`} /><text x={X(m.x)} y={H - N + 18} textAnchor="middle">{m.t}</text></g>)}
      <text x={W - 8} y={H - 2} textAnchor="end">{asar[0]}</text><text x={V + 6} y={T + 4}>{asar[1]}</text>
      {nu && <g ref={p}><circle r="6.5" /></g>}
    </svg>
  )
}
