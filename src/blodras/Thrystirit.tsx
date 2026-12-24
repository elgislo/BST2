import { useEffect, useRef } from 'react'
import { AED, bylgja, LOTA, type Gerd } from './Aedagerdir'

const ROD: [Gerd, string][] = [['slag', 'Slagæð'], ['lingur', 'Slagæðlingur'], ['har', 'Háræð'], ['blingur', 'Bláæðlingur'], ['blaa', 'Bláæð']]
const lerp = (a: number, b: number, u: number) => a + (b - a) * Math.min(1, Math.max(0, u)), m = (u: number) => u * u * (3 - 2 * u)
/**
 * Þrýstingur á stað u (0 til 5, ein eining á hverja æðagerð). Eðlilegu gildin eru úr Guyton bls. 158, 168:
 * 120/80 í stóru slagæðunum, 35 við upphaf háræða, 10 við enda þeirra og nálægt 0 við hjartað.
 * w er púlsbylgjan. q er þrenging (1) eða víkkun (-1) og breytir ferlinum aðeins til skýringar.
 */
export function thryst(u: number, w: number, q: number) {
  const har = 35 * (1 - 0.42 * q), endi = 10 * (1 - 0.35 * q), nedri = 80 + 24 * q
  if (u < 1) return nedri + 40 * w
  if (u < 2) { const k = m(u - 1); return lerp(nedri, har, k) + 40 * w * (1 - k) }
  if (u < 3) return lerp(har, endi, u - 2)
  if (u < 4) return lerp(endi, endi * 0.5, u - 3)
  return lerp(endi * 0.5, 0.5, m(u - 4))
}
const B = 500, H = 128, X = (u: number) => (u / 5) * B, Y = (p: number) => H - 4 - (p / 150) * (H - 8), NP = 125
const slod = (f: (u: number) => number) => { let d = ''; for (let i = 0; i <= NP; i++) { const u = (i / NP) * 5; d += `${i ? 'L' : 'M'}${X(u).toFixed(1)} ${Y(f(u)).toFixed(1)}` } return d }
const EFRI = slod((u) => thryst(u, 1, 0)), NEDRI = slod((u) => thryst(u, 0, 0))
/** Hvar bylgjan er stödd í slag þegar hún er komin að u. Hún berst frá hjartanu. */
const pulsinn = (u: number) => bylgja(AED.t / LOTA - u * 0.42)

/** Þrýstimælir og ferill sem fylgja slagæðlingnum þegar hann þrengist eða víkkar. */
export default function Thrystirit({ gerd, onVelja }: { gerd: Gerd; onVelja: (g: Gerd) => void }) {
  const lina = useRef<SVGPathElement>(null), depill = useRef<SVGCircleElement>(null), nal = useRef<SVGGElement>(null), bogi = useRef<SVGPathElement>(null), ord = useRef<HTMLElement>(null)
  const k = ROD.findIndex(([g]) => g === gerd)
  useEffect(() => {
    let id = 0, s = ''
    const horn = (p: number) => -120 + (Math.min(150, p) / 150) * 240
    const f = () => {
      const q = (0.5 - AED.v) * 2, u = k + 0.5, p = thryst(u, pulsinn(u), q), n = q > 0.12 ? 1 : q < -0.12 ? -1 : 0
      lina.current?.setAttribute('d', slod((x) => thryst(x, x < 2 ? pulsinn(x) : 0, q)))
      depill.current?.setAttribute('cx', `${X(u)}`); depill.current?.setAttribute('cy', `${Y(p)}`)
      nal.current?.setAttribute('transform', `rotate(${horn(p).toFixed(1)})`)
      bogi.current?.setAttribute('stroke-dasharray', `${Math.max(0.5, ((horn(p) + 120) / 240) * 100)} 200`)
      const t = !n ? 'eðlilegur' : (k < 1 ? n > 0 : n < 0) ? 'hærri en venjulega' : k === 1 ? (n > 0 ? 'fellur meira en venjulega' : 'fellur minna en venjulega') : 'lægri en venjulega'
      if (t !== s && ord.current) { s = t; ord.current.textContent = t }
      id = requestAnimationFrame(f)
    }
    f(); return () => cancelAnimationFrame(id)
  }, [k])
  const RB = 'M-27.7 16A32 32 0 1 1 27.7 16'
  return (
    <div className="thrystirit">
      <figure className="maelir" aria-label={`Þrýstingur í ${ROD[k][1].toLowerCase()}`}>
        <svg viewBox="-42 -40 84 64" aria-hidden="true"><path d={RB} className="braut" pathLength={100} /><path ref={bogi} d={RB} className="fyllt" pathLength={100} />
          <g ref={nal}><path d="M0 5L-2.4 0L0 -26L2.4 0Z" /></g><circle r="3.6" /></svg>
        <figcaption>{ROD[k][1]}<b ref={ord} aria-live="polite" /></figcaption>
      </figure>
      <div className="throun">
        <div className="skyr"><span><i className="heil" />Blóðþrýstingur núna</span><span><i className="striklina" />Eðlilegur</span><em>Einfölduð teikning</em></div>
        <svg viewBox={`0 0 ${B} ${H}`} preserveAspectRatio="none" role="img" aria-label="Blóðþrýstingur frá slagæð til bláæðar. Hann fellur mest í slagæðlingum.">
          <rect x={X(k)} width={B / 5} height={H} className="reitur" />
          {[1, 2, 3, 4].map((i) => <line key={i} x1={X(i)} x2={X(i)} y1={0} y2={H} />)}<line x1={0} x2={B} y1={H - 4} y2={H - 4} />
          <path d={EFRI} className="edli" /><path d={NEDRI} className="edli" /><path ref={lina} className="nu" /><circle ref={depill} r="4.5" className="stadur" />
        </svg>
        {([[0.02, 120, '120'], [0.02, 80, '80'], [2.02, 35, '35'], [2.98, 10, '10'], [4.98, 0, '0']] as const).map(([u, p, t]) => <span key={t} className={`tala ${u > 2.5 ? 'haegri' : ''}`} style={{ left: `${u * 20}%`, bottom: `calc(var(--as) + ${4 + (p / 150) * 120}px)` }}>{t}{p === 120 ? ' mm Hg' : ''}</span>)}
        <div className="as">{ROD.map(([g, n]) => <button key={g} type="button" aria-pressed={g === gerd} onClick={() => onVelja(g)}>{n}</button>)}</div>
      </div>
    </div>
  )
}
