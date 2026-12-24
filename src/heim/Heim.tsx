import { Suspense, useMemo, useRef, useState } from 'react'
import { Strigi, type Horn } from '../svid/Leiksvid'
import Kroppur, { HEITI, type KroppStada } from './Kroppur'
import { Uppsetning } from './Uppsetning'
import { forsaekja } from './forsott'
import { KAFLAR, SLOD_LIFFAERIS, type Kaflaheiti } from './kaflar'
import './heim.css'

const HEILL: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }
const FOKUS: Record<string, Horn> = {
  hjarta: { fra: [1, 4.1, 3.4], a: [0.2, 3.8, 0.35] },
  bris: { fra: [0.6, 2.2, 3.6], a: [0.1, 1.95, 0.3] },
  varnir: { fra: [0.4, 4.4, 4], a: [0, 4.4, 0.4] },
  sogaedar: { fra: [0.5, 4.2, 5.2], a: [0.1, 4.0, 0.4] },
  kirtlar: { fra: [1.5, 6.9, 3], a: [0, 6.8, 0] },
  heili: { fra: [1.4, 7.1, 5.2], a: [0, 7.0, 0] },
  taugar: { fra: [1.4, 7.1, 5.2], a: [0, 7.0, 0] },
  ondun: { fra: [0.8, 4.4, 6.2], a: [0, 4.2, 0.2] },
  melting: { fra: [0.6, 1.6, 6.5], a: [0, 1.4, 0.3] },
  nyrun: { fra: [0.6, 1.2, 6.2], a: [0, 1.0, 0] },
  aexlun: { fra: [0.5, -0.6, 5.4], a: [0, -0.8, 0.2] },
  himna: { fra: [0.4, 2.6, 1.1], a: [0, 2.4, 0.4] },
  fruman: { fra: [0.4, 2.6, 1.1], a: [0, 2.4, 0.4] },
  frumuskipting: { fra: [0.4, 2.6, 1.1], a: [0, 2.4, 0.4] },
}
const einfalt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')

export default function Heim({ fara }: { fara: (s: string) => void }) {
  const [yfir, setYfir] = useState<Kaflaheiti | null>(null)
  const [kafa, setKafa] = useState<string | null>(null)
  const [ekki, setEkki] = useState<string | null>(null)
  const [synd, setSynd] = useState(false)
  const [leit, setLeit] = useState('')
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
  const q = einfalt(leit.trim())
  const hopar = useMemo(() => KAFLAR.map((h) => ({
    hopur: h.hopur,
    k: !q ? h.k : h.k.filter((k) => einfalt(`${h.hopur} ${k.nafn} ${k.x} ${k.leit ?? ''}`).includes(q)),
  })).filter((h) => h.k.length > 0), [q])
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
        <div className="kaflaleit">
          <input type="search" value={leit} onChange={(e) => setLeit(e.target.value)} placeholder="Leita að kafla eða efni" aria-label="Leita að kafla eða efni" />
        </div>
        {hopar.map((h) => (
          <section key={h.hopur}><h2>{h.hopur}</h2>
            <ul>{h.k.map((k) => <li key={k.slod}><button type="button" onPointerDown={() => forsaekja(k.slod)} onPointerEnter={(e) => { forsaekja(k.slod); if (e.pointerType === 'mouse') setYfir(k) }} onPointerLeave={() => setYfir(null)} onFocus={() => { forsaekja(k.slod); setYfir(k) }} onBlur={() => setYfir(null)} onClick={() => opna(k.slod)}><b>{k.nafn}</b><span>{k.x}</span></button></li>)}</ul>
          </section>
        ))}
        {hopar.length === 0 && <p className="kaflaleit-tom">Enginn kafli fannst. Prófaðu styttra leitarorð.</p>}
        <div className="efnisbotn">
          <button type="button" onClick={() => opna('heimildir')}>Heimildir og leyfi</button>
        </div>
      </nav>
      <p className="visir" aria-live="polite">{ekki ? `${HEITI[ekki]}: kaflinn er ekki tilbúinn.` : 'Smelltu á líffæri eða veldu kafla. Dragðu til að snúa.'}</p>
    </div>
  )
}
