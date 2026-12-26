/* Flipinn Inn: skeiðklukkan, brautirnar þrjár og verkjamælirinn. Les G í hverjum ramma og skrifar beint í síðuna, ekki í React. */
import { useEffect, useRef, type CSSProperties, type RefObject } from 'react'
import { HR } from '../svid/hradi'
import type { Inn } from './inn-heimur'
import { GERDIR, HALD, HEILD, MORK, SEINKUN, THRAEDIR, VEG, vegur } from './inn-likan'

const t1 = (s: number) => s.toFixed(s < 10 ? 3 : 1).replace('.', ',')
const stutt = (s: number) => (s < 1 ? `${Math.round(s * 1000)} ms` : `${s.toFixed(2).replace('.', ',')} s`)
const MAE = (VEG.fotur / HEILD) * 100

/** Hraðinn í m/s eins og hann er skrifaður á síðunni. */
const hradi = (x: number) => (x < 10 ? x.toString().replace('.', ',') : String(x))

export function Maelar({ G }: { G: RefObject<Inn> }) {
  const klukka = useRef<HTMLElement>(null), seink = useRef<HTMLElement>(null), kula = useRef<(HTMLElement | null)[]>([]), tid = useRef<(HTMLElement | null)[]>([]), verk = useRef<HTMLElement>(null), tala = useRef<HTMLElement>(null), halda = useRef<HTMLDivElement>(null), rot = useRef<HTMLDivElement>(null), sam = useRef<(HTMLElement | null)[]>([])
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f)
      const g = G.current, h = g.h
      if (klukka.current) klukka.current.textContent = t1(h.t)
      if (seink.current) seink.current.textContent = h.stig === 'hlaup' ? (HR.stopp ? 'Hlé' : `Hægt ×${SEINKUN}`) : h.stig === 'bid' ? '' : HR.stopp ? 'Hlé' : 'Raunhraði'
      GERDIR.forEach((q, i) => {
        const p = h.puls.find((x) => x.leidtogi && x.g === q), k = kula.current[i], c = h.koma[q], tt = tid.current[i]
        const u = c !== null ? 1 : p ? Math.min(1, vegur(h, p) / HEILD) : 0
        if (k) k.style.left = `${u * 100}%`
        if (tt) tt.textContent = c !== null ? stutt(c) : ''
        k?.parentElement?.classList.toggle('komin', c !== null)
        if (sam.current[i]) sam.current[i]!.textContent = c !== null ? stutt(c) : ''
      })
      if (verk.current) verk.current.style.width = `${(h.verkur * 100).toFixed(1)}%`
      if (tala.current) tala.current.textContent = `${Math.round(h.verkur * 100)}`
      if (halda.current) { const u = Math.min(1, h.nidri / HALD); halda.current.style.setProperty('--u', `${u * 100}%`); halda.current.classList.toggle('virkt', h.nidri > 0) }
      rot.current?.classList.toggle('inn-undir', h.verkur < MORK)
    }
    f()
    return () => cancelAnimationFrame(id)
  }, [G])
  return <div className="inn-maelar" ref={rot} role="group" aria-label="Kapphlaupið og verkjamælirinn">
    <div className="inn-klukka"><b ref={klukka}>0,000</b><span>s</span><em ref={seink} /></div>
    <div className="inn-brautir">{GERDIR.map((g, i) => <div key={g} className="inn-braut" style={{ '--c': THRAEDIR[g].litur } as CSSProperties}>
      <span className="inn-nafn">{THRAEDIR[g].nafn} <i>{THRAEDIR[g].stafur}</i><small>{hradi(THRAEDIR[g].hradi)} m/s</small></span>
      <div className="inn-lina"><i className="inn-mae" style={{ left: `${MAE}%` }} /><b ref={(e) => { kula.current[i] = e }} /></div>
      <output ref={(e) => { tid.current[i] = e }} />
    </div>)}
      <div className="inn-skyr"><span>Táin</span><span style={{ left: `${MAE}%` }}>Mænan</span><span>Heilinn</span></div>
    </div>
    <div className="inn-sam">{GERDIR.map((g, i) => <span key={g} style={{ '--c': THRAEDIR[g].litur } as CSSProperties}>{THRAEDIR[g].nafn} <output ref={(e) => { sam.current[i] = e }} /></span>)}</div>
    <div className="inn-verkur"><span className="inn-vnafn">Verkur</span><div className="inn-stika"><i ref={verk} /><u style={{ left: `${MORK * 100}%` }} /></div><output><b ref={tala}>0</b></output></div>
    <div className="inn-halda" ref={halda}><span>Haltu verknum undir strikinu í {HALD} sekúndur</span><i /></div>
  </div>
}
