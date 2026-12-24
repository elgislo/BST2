import { Suspense, useMemo, useRef, useState } from 'react'
import { Strigi, type Horn } from '../svid/Leiksvid'
import Kroppur, { HEITI, type KroppStada } from './Kroppur'
import { Uppsetning } from './Uppsetning'
import { forsaekja } from './forsott'
import { KAFLAR, SLOD_LIFFAERIS, type Kaflaheiti } from './kaflar'

const HEILL: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }
const FOKUS: Record<string, Horn> = {
  hjarta: { fra: [1, 4.1, 3.4], a: [0.2, 3.8, 0.35] }, bris: { fra: [0.6, 2.2, 3.6], a: [0.1, 1.95, 0.3] }, varnir: { fra: [0.4, 4.4, 4], a: [0, 4.4, 0.4] },
  kirtlar: { fra: [1.5, 6.9, 3], a: [0, 6.8, 0] }, himna: { fra: [0.4, 2.6, 1.1], a: [0, 2.4, 0.4] }, mitosa: { fra: [0.4, 2.6, 1.1], a: [0, 2.4, 0.4] },
}
export default function Heim({ fara }: { fara: (s: string) => void }) {
  const [yfir, setYfir] = useState<Kaflaheiti | null>(null)
  const [kafa, setKafa] = useState<string | null>(null)
  const [ekki, setEkki] = useState<string | null>(null)
  const [synd, setSynd] = useState(false)
  const timi = useRef(0)
  const opna = (slod: string) => {
    if (kafa) return
    forsaekja(slod); setKafa(slod); setSynd(false)
    clearTimeout(timi.current)
    timi.current = window.setTimeout(() => fara(slod), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180)
  }
  const s: KroppStada = useMemo(() => {
    const h = yfir?.hluti ?? [], aedar = h.includes('aedar')
    return {
      birta: (n) => (kafa && kafa !== n && kafa !== 'blodras' ? 0.2 : h.length && !h.includes(n) ? 0.12 : n === 'hjarta' ? 1 : 0.82),
      valid: h.length === 1 ? h.filter((x) => x !== 'aedar') : [],
      aed: () => (aedar ? [1, 1] : h.length ? [0.12, 0.3] : [0.5, 0.8]),
      vagga: !kafa,
    }
  }, [yfir, kafa])
  return (
    <div className={`leiksvid heimili ${kafa ? 'kafar' : ''}`}>
      <div className="svidsmynd inn">
        <Strigi horn={(kafa && FOKUS[kafa]) || HEILL} hlidrun={0.07} min={1} max={44} ljomi={0.4} lysing="Þrívíður líkami með líffærum og æðum. Smelltu á líffæri til að opna kafla.">
          <Suspense fallback={null}><Kroppur s={s} onVelja={(n) => { if (SLOD_LIFFAERIS[n]) opna(SLOD_LIFFAERIS[n]); else setEkki(n) }} /></Suspense>
        </Strigi>
      </div>
      <header className="topp"><h1>Líkaminn</h1></header>
      {!synd && !kafa && <Uppsetning />}
      <button type="button" className="valmynd" aria-expanded={synd} onClick={() => setSynd(!synd)}>{synd ? 'Loka' : 'Kaflar'}</button>
      <nav className={`efnisyfirlit ${synd ? 'opid' : ''}`} aria-label="Kaflar">
        {KAFLAR.map((h) => (
          <section key={h.hopur}><h2>{h.hopur}</h2>
            <ul>{h.k.map((k) => <li key={k.slod}><button type="button" onPointerDown={() => forsaekja(k.slod)} onPointerEnter={(e) => { forsaekja(k.slod); if (e.pointerType === 'mouse') setYfir(k) }} onPointerLeave={() => setYfir(null)} onFocus={() => { forsaekja(k.slod); setYfir(k) }} onBlur={() => setYfir(null)} onClick={() => opna(k.slod)}><b>{k.nafn}</b><span>{k.x}</span></button></li>)}</ul>
          </section>
        ))}
      </nav>
      <p className="visir" aria-live="polite">{ekki ? `${HEITI[ekki]}: kaflinn er ekki tilbúinn.` : 'Smelltu á líffæri eða veldu kafla. Dragðu til að snúa.'}</p>
    </div>
  )
}
