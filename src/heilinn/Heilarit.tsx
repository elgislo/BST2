/** Heilarit sem skrifast jafnóðum. Lögunin kemur úr rit() í svefn.ts og fylgir stiginu sem nu() skilar. */
import { useEffect, useRef } from 'react'
import { HR } from '../svid/hradi'
import { BYLGJA, rit, type Stig } from './svefn'

const B = 330, H = 86, N = 240, SEK = 6
export function Heilarit({ nu, merki }: { nu: () => Stig; merki?: () => string }) {
  const p = useRef<SVGPolylineElement>(null), t = useRef<SVGTextElement>(null)
  useEffect(() => {
    const y = new Float32Array(N), q = { t: 0, n: 0 }
    let id = 0, sidast = performance.now()
    const f = (nuna: number) => {
      const dt = Math.min(0.05, (nuna - sidast) / 1000) * (HR.stopp ? 0 : HR.k); sidast = nuna
      q.t += dt
      const s = nu(), skref = Math.min(N, Math.round((dt * N) / SEK))
      for (let i = 0; i < skref; i++) { y.copyWithin(0, 1); q.n += SEK / N; y[N - 1] = rit(s, q.n) }
      if (p.current && skref) p.current.setAttribute('points', Array.from(y, (v, i) => `${((i / (N - 1)) * B).toFixed(1)},${(H / 2 - v * (H / 2 - 4)).toFixed(1)}`).join(' '))
      const m = merki?.() ?? `${BYLGJA[s].n}, ${BYLGJA[s].hz} á sekúndu`
      if (t.current && t.current.textContent !== m) t.current.textContent = m
      id = requestAnimationFrame(f)
    }
    id = requestAnimationFrame(f)
    return () => cancelAnimationFrame(id)
  }, [nu, merki])
  return <figure className="heilarit"><svg viewBox={`0 0 ${B} ${H}`} role="img" aria-label="Heilarit sem skrifast jafnóðum eftir svefnstiginu">
    <polyline ref={p} points="" /><text ref={t} x={B - 4} y={13} textAnchor="end" />
  </svg><figcaption>Sex sekúndur. Lögunin er hermd eftir lýsingu á heilariti, ekki mæling.</figcaption></figure>
}
