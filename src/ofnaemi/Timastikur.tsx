import { useEffect, useRef, useState } from 'react'
import { hr } from '../svid/hradi'
import type { Gerd } from './Gerdir'
import { HNUTAR, klst, ordTimi, sid, snemm, stada, TI } from './timi'
import { Mal } from '../components/Mal'
import { H as Tilvisun } from '../components/Smatt'
import { KEDJA, SAMAN } from './gogn'
import type { Sam } from './Samanburdur'

const W = 1000, H = 92, Y = (v: number) => H - 6 - v * 70
const ferill = (f: (h: number) => number) => 'M' + Array.from({ length: 141 }, (_, i) => { const s = i / 140; return `${(s * W).toFixed(1)} ${Y(f(klst(s))).toFixed(1)}` }).join('L')
const F1 = ferill(snemm), F2 = ferill(sid)
/** Stika með tímanum frá snertingu. Hún spilar sig sjálf þegar skipt er um skref. */
export function Timastika({ skref, virkt }: { skref: number; virkt: boolean }) {
  const [s, setS] = useState(TI.s), til = useRef<number | null>(null), hradi = useRef(0.05)
  const setja = (x: number) => { TI.s = Math.min(1, Math.max(0, x)); setS(TI.s) }
  useEffect(() => { setja(skref === 3 ? 0 : stada(1.4)); til.current = stada(skref === 3 ? 0.42 : 9); hradi.current = 0.055 }, [skref])
  useEffect(() => {
    let id = 0, t0 = performance.now()
    const f = () => { id = requestAnimationFrame(f); const n = performance.now(), dt = Math.min(0.05, (n - t0) / 1000) * hr(); t0 = n; if (til.current === null) return; setja(TI.s + dt * hradi.current); if (TI.s >= til.current) til.current = null }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  const h = klst(s)
  return <div className="ofntimi">
    <button type="button" onClick={() => { setja(0); til.current = 1; hradi.current = 0.06 }}>Spila allt</button>
    <div className="ofnstika">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        <path className="a" d={virkt ? `${F1}L${W} ${H}L0 ${H}Z` : `M0 ${H - 6}L${W} ${H - 6}`} /><path className="b" d={virkt ? `${F2}L${W} ${H}L0 ${H}Z` : ''} /><path className="lina" d={`M${s * W} 0V${H}`} />
      </svg>
      {virkt ? <><span className="n1">Snemmviðbragð</span><span className="n2">Síðviðbragð</span></> : <span className="n0">Ekkert viðbragð</span>}
      <input type="range" min={0} max={1} step={0.002} value={s} aria-label="Tími frá snertingu" aria-valuetext={ordTimi(h)} onChange={(e) => { til.current = null; setja(+e.target.value) }} />
      <div className="ofnkvardi" aria-hidden="true">{HNUTAR.map(([a, , n]) => <i key={n} style={{ left: `${a * 100}%` }}>{n}</i>)}</div>
    </div>
    <output>{ordTimi(h)}</output>
  </div>
}

const MIN = Math.log10(1), MAX = Math.log10(20 * 1440), X = (min: number) => ((Math.log10(min) - MIN) / (MAX - MIN)) * 100
const BIL: Record<Gerd, [number, number, boolean?][]> = { I: [[2, 60], [120, 1440, true]], II: [], III: [[240, 600], [7 * 1440, 12 * 1440]], IV: [[720, 4320]] }
const LIT: Record<Gerd, string> = { I: '#ff9a6a', II: '#6fa6ff', III: '#f0b84a', IV: '#5fd0c4' }
/** Hvenær hver gerð kemur fram, á lógaritmískum tímaás frá mínútu að 20 dögum. */
export function Gerdatimi({ g, onVelja }: { g: Gerd; onVelja: (g: Gerd) => void }) {
  return <div className="gerdatimi">
    {(Object.keys(BIL) as Gerd[]).map((k) => <button key={k} type="button" aria-pressed={k === g} onClick={() => onVelja(k)} style={{ '--c': LIT[k] } as React.CSSProperties}><b>{k}</b><span>{BIL[k].map(([a, b, d], i) => <i key={i} className={d ? 'dauft' : ''} style={{ left: `${X(a)}%`, width: `${X(b) - X(a)}%` }} />)}{k === 'II' && <em>fer eftir mótefnunum</em>}</span></button>)}
    <div className="ofnkvardi" aria-hidden="true">{([[1, '1 mín.'], [10, '10 mín.'], [60, '1 klst.'], [480, '8 klst.'], [1440, '1 dagur'], [4320, '3 dagar'], [14400, '10 dagar']] as const).map(([m, n]) => <i key={n} style={{ left: `${X(m)}%` }}>{n}</i>)}</div>
  </div>
}
/** Samanburðartafla. Sést undir senunni á tölvu og í spjaldinu á síma. */
export function Samtafla({ k }: { k: Sam }) {
  const s = SAMAN[k]
  return <Mal sem="div" className="samtafla"><table><thead><tr><td /><th scope="col">{s.v}</th><th scope="col">{s.h}</th></tr></thead><tbody>{s.rod.map(([r, a, b]) => <tr key={r}><th scope="row">{r}</th><td>{a}</td><td>{b}</td></tr>)}</tbody></table><p><Tilvisun b={s.br} r={s.rr} /></p></Mal>
}
/** Keðjan frá vaka að einkennum. Hlekkirnir þar sem inngripið verkar eru litaðir. */
export function Inngripskedja({ hvar, virkt }: { hvar: number[]; virkt: boolean }) {
  return <ol className="ofnkedja" aria-label="Hvar inngripið verkar">{KEDJA.map((n, i) => <li key={n} className={hvar.includes(i) ? (virkt ? 'hitt' : 'mark') : ''}>{n}</li>)}</ol>
}
