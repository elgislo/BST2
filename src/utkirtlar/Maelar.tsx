import { useEffect, useRef } from 'react'

/** Mælar sem lesa gildi beint úr hermun í hverjum ramma, án þess að teikna spjaldið upp á nýtt. f skilar 0 til 1 og texta. */
export function Maelar({ merki, f }: { merki: [string, string][]; f: () => [number, string?][] }) {
  const r = useRef<(HTMLElement | null)[]>([]), t = useRef<(HTMLElement | null)[]>([]), fall = useRef(f); fall.current = f
  useEffect(() => { let id = 0; const g = () => { fall.current().forEach(([v, x], i) => { const e = r.current[i], b = t.current[i]; if (e) e.style.width = `${Math.max(0, Math.min(1, v)) * 100}%`; if (b && x !== undefined && b.textContent !== x) b.textContent = x }); id = requestAnimationFrame(g) }; g(); return () => cancelAnimationFrame(id) }, [])
  return <div className="lifrarmaelar">{merki.map(([n, c], i) => <div key={n}><span>{n}</span><i><em ref={(e) => { r.current[i] = e }} style={{ background: c, opacity: 0.6 }} /></i><span><b ref={(e) => { t.current[i] = e }} style={{ color: c }} /></span></div>)}</div>
}
