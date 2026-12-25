import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { Strigi, type Horn } from '../svid/Leiksvid'
import Kroppur, { HEITI, type KroppStada } from './Kroppur'
import { Uppsetning } from './Uppsetning'
import { forsaekja, forsaekjaStod } from './forsott'
import { KAFLAR, SLOD_LIFFAERIS, SLOD_SVAEDIS, STODKAFLAR, type Kaflaheiti } from './kaflar'
import type { Lag } from './Stodgrind'
import './heim.css'

const Stodgrind = lazy(() => import('./Stodgrind'))
const LOG: [Lag, string][] = [['bein', 'Beinagrind'], ['vodvar', 'Vöðvar'], ['baedi', 'Bæði']]
const HEILL: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }
/** Á síma liggja titill og flipar yfir höfðinu nema líkaminn sé færður neðar. */
const HEILL_SIMI: Horn = { fra: [0, 3.8, 33.5], a: [0, 2.5, 0] }
const FOKUS: Record<string, Horn> = {
  hjarta: { fra: [1, 4.1, 3.4], a: [0.2, 3.8, 0.35] },
  bris: { fra: [0.6, 2.2, 3.6], a: [0.1, 1.95, 0.3] },
  lifur: { fra: [-0.2, 2.8, 4.6], a: [-0.2, 2.55, 0.3] },
  varnir: { fra: [0.4, 4.4, 4], a: [0, 4.4, 0.4] },
  ofnaemi: { fra: [0.8, 5, 6], a: [0, 4.8, 0.3] },
  sogaedar: { fra: [0.5, 4.2, 5.2], a: [0.1, 4.0, 0.4] },
  kirtlar: { fra: [1.5, 6.9, 3], a: [0, 6.8, 0] },
  heili: { fra: [1.4, 7.1, 5.2], a: [0, 7.0, 0] },
  taugar: { fra: [1.4, 7.1, 5.2], a: [0, 7.0, 0] },
  heilkenni: { fra: [1.4, 7.1, 5.2], a: [0, 7.0, 0] },
  raskanir: { fra: [1.4, 7.1, 5.2], a: [0, 7.0, 0] },
  ondun: { fra: [0.8, 4.4, 6.2], a: [0, 4.2, 0.2] },
  melting: { fra: [0.6, 1.6, 6.5], a: [0, 1.4, 0.3] },
  nyrun: { fra: [0.6, 1.2, 6.2], a: [0, 1.0, 0] },
  aexlun: { fra: [0.5, -0.6, 5.4], a: [0, -0.8, 0.2] },
  himna: { fra: [0.4, 2.6, 1.1], a: [0, 2.4, 0.4] },
  fruman: { fra: [0.4, 2.6, 1.1], a: [0, 2.4, 0.4] },
  frumuskipting: { fra: [0.4, 2.6, 1.1], a: [0, 2.4, 0.4] },
  'stod-vodvar': { fra: [3, 1.6, 9.4], a: [0.5, 0.8, 0] }, 'stod-sinar': { fra: [3.4, -2.2, -4.6], a: [0.7, -2.7, 0] }, 'stod-beinvefur': { fra: [1.6, -0.6, 5.6], a: [0.5, -0.7, 0] }, 'stod-beinvoxtur': { fra: [1.4, 7.2, 4.6], a: [0.35, 6.7, 0] }, 'stod-beinagrind': { fra: [2.6, 2.6, 7.6], a: [0.6, 2.4, 0] }, 'stod-lidir': { fra: [4.2, 1.4, 6.6], a: [1.7, 1.6, 0] }, 'stod-alag': { fra: [2.6, -1.6, 7.2], a: [0.7, -1.7, 0] }, 'stod-sjukdomar': { fra: [4.6, 1.2, 10.5], a: [0.6, 0.6, 0] }, 'stod-samdrattur': { fra: [2.6, 3.2, 3.2], a: [1.95, 2.9, -0.2] }, 'stod-kraftur': { fra: [3.6, 2.6, 4.4], a: [2.1, 2.2, -0.2] }, 'stod-orka': { fra: [2.6, -1.2, 5.4], a: [0.7, -1.3, 0] },
}
const einfalt = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/þ/g, 'th').replace(/ð/g, 'd').replace(/æ/g, 'ae')

export default function Heim({ fara, stod }: { fara: (s: string) => void; stod: boolean }) {
  const [yfir, setYfir] = useState<Kaflaheiti | null>(null)
  const [kafa, setKafa] = useState<string | null>(null)
  const [ekki, setEkki] = useState<string | null>(null)
  const [synd, setSynd] = useState(false)
  const [leit, setLeit] = useState('')
  const [lag, setLag] = useState<Lag>('baedi')
  const [grind, setGrind] = useState(stod)
  if (stod && !grind) setGrind(true) // líkanið er sótt þegar flipinn er fyrst opnaður
  useEffect(() => { setEkki(null); setYfir(null) }, [stod])
  const timi = useRef(0), simi = matchMedia('(max-width: 760px)').matches
  const opna = (slod: string) => {
    if (kafa) return
    forsaekja(slod); setKafa(slod); setSynd(false)
    clearTimeout(timi.current)
    timi.current = window.setTimeout(() => fara(slod), matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 180)
  }
  const s = useMemo((): KroppStada => {
    if (stod) return { birta: () => 0, valid: [], aed: () => [0, 0] as [number, number], vagga: !kafa, hud: 0.55 }
    const h = yfir?.hluti ?? [], aedar = h.includes('aedar')
    return {
      birta: (n) => (kafa && kafa !== n && kafa !== 'blodras' ? 0.2 : h.length && !h.includes(n) ? 0.12 : n === 'hjarta' ? 1 : 0.82),
      valid: h.length === 1 ? h.filter((x) => x !== 'aedar') : [],
      aed: () => (aedar ? [1, 1] : h.length ? [0.12, 0.3] : [0.5, 0.8]),
      vagga: !kafa,
    }
  }, [yfir, kafa, stod])
  const q = einfalt(leit.trim())
  // Leitin nær yfir báða flipana. Flipinn sem er opinn kemur fyrst.
  const hopar = useMemo(() => {
    const flipi = (s: boolean) => (s ? STODKAFLAR : KAFLAR).map((h) => ({ ...h, stod: s }))
    if (!q) return flipi(stod)
    return [...flipi(stod), ...flipi(!stod)].map((h) => ({ ...h, k: h.k.filter((k) => einfalt(`${h.hopur} ${k.nafn} ${k.x} ${k.leit ?? ''}`).includes(q)) })).filter((h) => h.k.length > 0)
  }, [q, stod])
  return (
    <div className={`leiksvid heimili ${kafa ? 'kafar' : ''}`}>
      <div className="svidsmynd inn">
        <Strigi horn={(kafa && FOKUS[kafa]) || (simi ? HEILL_SIMI : HEILL)} hlidrun={0.07} min={1} max={44} ljomi={0.4} lysing={stod ? 'Þrívíður líkami með beinagrind og vöðvum. Smelltu á svæði til að opna kafla.' : 'Þrívíður líkami með líffærum og æðum. Smelltu á líffæri til að opna kafla.'}>
          <Suspense fallback={null}><Kroppur s={s} onVelja={stod ? undefined : (n) => { if (SLOD_LIFFAERIS[n]) opna(SLOD_LIFFAERIS[n]); else setEkki(HEITI[n]) }}>
            {grind && <Suspense fallback={null}><Stodgrind synt={stod} lag={lag} valid={stod ? yfir?.hluti ?? [] : []} onVelja={(n, heiti) => { if (SLOD_SVAEDIS[n]) opna(SLOD_SVAEDIS[n]); else setEkki(heiti) }} /></Suspense>}
          </Kroppur></Suspense>
        </Strigi>
      </div>
      <header className="topp">
        <h1>Líkaminn</h1>
        <div className="kerfi" role="group" aria-label="Hluti líkamans">
          <button type="button" aria-pressed={!stod} onClick={() => fara('')}>Líffæri</button>
          <button type="button" aria-pressed={stod} onPointerEnter={forsaekjaStod} onClick={() => fara('stodkerfi')}>Stoðkerfi</button>
        </div>
      </header>
      {!synd && !kafa && <Uppsetning />}
      <button type="button" className="valmynd" aria-expanded={synd} onClick={() => setSynd(!synd)}>{synd ? 'Loka' : 'Kaflar'}</button>
      <nav className={`efnisyfirlit ${synd ? 'opid' : ''}`} aria-label="Kaflar">
        <div className="kaflaleit">
          <input type="search" value={leit} onChange={(e) => setLeit(e.target.value)} placeholder="Leita að kafla eða efni" aria-label="Leita að kafla eða efni" />
        </div>
        {hopar.map((h) => (
          <section key={h.hopur}><h2>{h.hopur}{h.stod !== stod && <small>{h.stod ? 'Stoðkerfi' : 'Líffæri'}</small>}</h2>
            <ul>{h.k.map((k) => <li key={k.slod}><button type="button" onPointerDown={() => forsaekja(k.slod)} onPointerEnter={(e) => { forsaekja(k.slod); if (e.pointerType === 'mouse') setYfir(k) }} onPointerLeave={() => setYfir(null)} onFocus={() => { forsaekja(k.slod); setYfir(k) }} onBlur={() => setYfir(null)} onClick={() => opna(k.slod)}><b>{k.nafn}</b><span>{k.x}</span></button></li>)}</ul>
          </section>
        ))}
        {hopar.length === 0 && <p className="kaflaleit-tom">Enginn kafli fannst. Prófaðu styttra leitarorð.</p>}
        <div className="efnisbotn">
          <button type="button" onClick={() => opna('heimildir')}>Heimildir og leyfi</button>
        </div>
      </nav>
      {stod && !kafa && <div className="lagarofi" role="group" aria-label="Lag líkamans">{LOG.map(([id, t]) => <button key={id} type="button" aria-pressed={lag === id} onClick={() => setLag(id)}>{t}</button>)}</div>}
      <p className="visir" aria-live="polite">{ekki ? `${ekki}: kaflinn er ekki tilbúinn.` : stod ? 'Smelltu á líkamann eða veldu kafla. Dragðu til að snúa.' : 'Smelltu á líffæri eða veldu kafla. Dragðu til að snúa.'}</p>
    </div>
  )
}
