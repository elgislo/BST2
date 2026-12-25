import { Component, lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { Strigi, type Horn } from '../svid/Leiksvid'
import Kroppur, { HEITI, type KroppStada } from '../heim/Kroppur'
import { forsaekja, forsaekjaStod } from '../heim/forsott'
import type { Kaflaheiti } from '../heim/kaflar'
import type { Lag } from '../heim/Stodgrind'
import { AllirKaflar, Leit, Litaval } from './Gluggar'
import { Aukaliffaeri, bakgrunnurFyrir, haed, Linur, Litvinnsla, Skra, type Lina } from './Likami'
import { AUKA, hlutar, kafliFyrir, LIFFAERAKORT, NIDRI, STODKERFISKORT, type Hlid, type Kort } from './skipan'
import { useThema } from './themu'
import './forsida.css'

const Stodgrind = lazy(() => import('../heim/Stodgrind'))
const LOG: [Lag, string][] = [['bein', 'Beinagrind'], ['vodvar', 'Vöðvar'], ['baedi', 'Bæði']]
const HEILL: Horn = { fra: [0, 0.4, 39], a: [0, -0.85, 0] }
const MJO = matchMedia('(max-width: 899px)'), ROLEGT = matchMedia('(prefers-reduced-motion: reduce)')
/** Á síma er líkaminn á milli flipanna og kortaraðarinnar. Þegar skúffan er opin færist valið líffæri upp fyrir hana.
 * Strigi fjarlægir myndavélina sjálfur og lyftir miðjunni á skjám undir 760 px, svo þar þarf aðrar tölur. */
function simahorn(y: number | null): Horn {
  const mjor = innerWidth < 760, a = y === null ? (mjor ? 3.4 : -1.2) : mjor ? y - 0.7 : y - 4
  return { fra: [0, a + 0.8, y === null ? (mjor ? 31 : 44) : mjor ? 22 : 33], a: [0, a, 0] }
}
const useMjo = () => useSyncExternalStore((f) => { MJO.addEventListener('change', f); return () => MJO.removeEventListener('change', f) }, () => MJO.matches)
const mac = /mac|iphone|ipad/i.test(navigator.platform)
/** Hlutar sem líkanið á til. Annað sem kaflar nefna er hunsað svo ekkert dofni að óþörfu. */
const TIL = new Set([...Object.keys(HEITI), ...AUKA.map((a) => a.n), 'aedar', ...STODKERFISKORT.flatMap((k) => k.liffaeri)])
const kortFyrir = (kort: Kort[], n: string | null) => (n ? kort.find((k) => k.k.some((x) => x.slod === kafliFyrir(n))) : undefined)
/** Ef líkanið hleðst ekki eiga kortin, leitin og bryggjan samt að virka. */
class Myndavorn extends Component<{ children: ReactNode }, { villa: boolean }> {
  state = { villa: false }
  static getDerivedStateFromError() { return { villa: true } }
  render() { return this.state.villa ? <p className="f-villa" role="status">Myndin náðist ekki. Kaflarnir virka samt.</p> : this.props.children }
}
/** Hvað er valið: kort, og kannski líffæri sem smellt var á. */
interface Val { kort: string; liffaeri?: string }

export default function Forsida({ fara, stod }: { fara: (s: string) => void; stod: boolean }) {
  const thema = useThema(), mjo = useMjo(), kort = stod ? STODKERFISKORT : LIFFAERAKORT
  const [val, setVal] = useState<Val | null>(null), [yfirKort, setYfirKort] = useState<string | null>(null), [yfirKafla, setYfirKafla] = useState<Kaflaheiti | null>(null), [yfirLif, setYfirLif] = useState<string | null>(null)
  const [lag, setLag] = useState<Lag>('baedi'), [grind, setGrind] = useState(stod), [kafa, setKafa] = useState(false), [gluggi, setGluggi] = useState<'leit' | 'kaflar' | null>(null)
  if (stod && !grind) setGrind(true) // líkanið er sótt þegar flipinn er fyrst opnaður
  const rot = useRef<HTMLDivElement>(null), svg = useRef<SVGSVGElement>(null), timi = useRef(0)
  useEffect(() => { setVal(null); setYfirKort(null); setYfirKafla(null); setYfirLif(null) }, [stod])
  useEffect(() => () => { clearTimeout(timi.current); document.body.style.cursor = '' }, [])
  // Litirnir eru settir á rótina svo glósuhnappurinn, sem er utan forsíðunnar, fái þá líka.
  useLayoutEffect(() => {
    const e = document.documentElement, m = document.querySelector<HTMLMetaElement>('meta[name=theme-color]'), adur = m?.content
    for (const [k, v] of Object.entries(thema.v)) e.style.setProperty(`--f-${k}`, v)
    if (m) m.content = thema.v.bg
    return () => { for (const k of Object.keys(thema.v)) e.style.removeProperty(`--f-${k}`); if (m && adur) m.content = adur }
  }, [thema])

  const bakgrunnur = useMemo(() => bakgrunnurFyrir(thema.v.bg, thema.ljost, stod), [thema, stod])
  const opna = (slod: string) => {
    if (kafa) return
    forsaekja(slod); setGluggi(null); setKafa(true)
    timi.current = window.setTimeout(() => fara(slod), ROLEGT.matches ? 0 : 180)
  }
  const velja = (v: Val | null) => { setVal(v); setYfirKort(null); setYfirKafla(null) }
  const loka = () => {
    const id = val?.kort
    velja(null)
    requestAnimationFrame(() => rot.current?.querySelector<HTMLElement>(`[data-kort="${id}"] button, [data-flis="${id}"]`)?.focus({ preventScroll: true }))
  }
  const veljaLiffaeri = (n: string) => { const k = kortFyrir(kort, n); if (k) velja({ kort: k.id, liffaeri: n }) }
  useEffect(() => {
    const f = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); setGluggi('leit') }
      else if (e.key === 'Escape' && !gluggi && val) loka()
    }
    addEventListener('keydown', f)
    return () => removeEventListener('keydown', f)
  })

  // Það sem lýsist upp: kafli undir mús, annars líffærið sem var smellt á, annars allt kortið.
  const virkt = kort.find((k) => k.id === (yfirKort ?? val?.kort)), bent = yfirKort ?? kortFyrir(kort, yfirLif)?.id
  const einn = (yfirKafla ? hlutar(yfirKafla, stod) : !yfirKort && val?.liffaeri ? [val.liffaeri] : []).filter((n) => TIL.has(n))
  const syna = einn.length ? einn : virkt?.liffaeri ?? [], aedar = einn.length ? einn.includes('aedar') : !!virkt?.aedar
  const stakt = einn.length === 1 && einn[0] !== 'aedar' ? einn[0] : null, dauft = syna.length > 0 || aedar
  // Sé valið bein þegar aðeins vöðvar sjást, eða öfugt, sýnir líkaminn hvort tveggja.
  const synilegt: Lag = val && syna.length && lag !== 'baedi' && !syna.some((n) => n.startsWith('v_') === (lag === 'vodvar')) ? 'baedi' : lag
  const lykill = `${syna}|${stakt}|${aedar}`, hud = virkt?.festa === 'hud'
  const s = useMemo((): KroppStada => {
    const vagga = !kafa && !val
    if (stod) return { birta: () => 0, valid: [], aed: () => [0, 0], vagga, hud: thema.ljost ? 1.8 : 0.55 }
    return {
      birta: (n) => (syna.includes(n) ? 1 : dauft ? 0.14 : n === 'hjarta' ? 1 : 0.84), valid: stakt ? [stakt] : [],
      aed: () => (aedar ? [thema.ljost ? 1.6 : 1, 1] : dauft ? [0.12, 0.3] : thema.ljost ? [1.1, 0.8] : [0.5, 0.8]), vagga, hud: (hud ? 2.2 : 1) * (thema.ljost ? 2 : 1),
    }
  }, [lykill, hud, kafa, val, stod, thema])
  const linur = useMemo((): Lina[] => (mjo ? [] : kort.map((k) => {
    // Sé eitt líffæri valið færist lína kortsins á það.
    const a = k.id === virkt?.id && stakt ? AUKA.find((x) => x.n === stakt)?.net ?? [stakt] : null
    return { id: k.id, hlid: k.hlid, festa: a ?? (k.festa ? [k.festa] : undefined), naerri: a ? undefined : k.naerri }
  })), [kort, mjo, virkt?.id, stakt])

  const valid = kort.find((k) => k.id === val?.kort), likan = val?.liffaeri && (AUKA.find((a) => a.n === val.liffaeri)?.net[0] ?? val.liffaeri)
  const horn = useMemo(() => (mjo ? simahorn(valid ? haed(likan || valid.festa, likan ? undefined : valid.naerri) : null) : HEILL), [mjo, valid, likan])
  const fyrst = val?.liffaeri ? kafliFyrir(val.liffaeri) : ''
  const heiti = val?.liffaeri && (HEITI[val.liffaeri] ?? AUKA.find((a) => a.n === val.liffaeri)?.heiti)
  const spjald = (k: Kort) => (
    <div className="f-spjald">
      <header><div><h2>{k.nafn}</h2>{heiti && <p>Þú valdir: {heiti}</p>}</div><button type="button" className="f-loka" aria-label="Loka" onClick={loka}>×</button></header>
      <ul>{[...k.k].sort((a, b) => Number(b.slod === fyrst) - Number(a.slod === fyrst)).map((x) => (
        <li key={x.slod}><button type="button" className={x.slod === fyrst ? 'fyrst' : ''}
          onPointerEnter={(e) => { forsaekja(x.slod); if (e.pointerType === 'mouse') setYfirKafla(x) }} onPointerLeave={() => setYfirKafla(null)}
          onFocus={() => { forsaekja(x.slod); setYfirKafla(x) }} onBlur={() => setYfirKafla(null)} onClick={() => opna(x.slod)}><b>{x.nafn}</b><span>{x.x}</span></button></li>
      ))}</ul>
    </div>
  )
  const dalkur = (hlid: Hlid) => (
    <div className={`f-dalkur ${valid?.hlid === hlid ? 'opinn' : ''}`}>
      {kort.filter((k) => k.hlid === hlid).map((k) => {
        const opid = val?.kort === k.id
        return (
          <section key={k.id} data-kort={k.id} className={`f-kort ${opid ? 'opid' : ''} ${bent === k.id ? 'f-bent' : ''}`} onPointerEnter={(e) => { if (e.pointerType === 'mouse' && !opid) setYfirKort(k.id) }} onPointerLeave={() => setYfirKort(null)}>
            {opid ? spjald(k) : <button type="button" aria-expanded={false} onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setYfirKort(k.id) }} onBlur={() => setYfirKort(null)} onClick={() => velja({ kort: k.id })}><b>{k.nafn}</b><span>{k.k.map((x) => x.nafn).join(', ')}</span></button>}
          </section>
        )
      })}
    </div>
  )

  return (
    <div className={`forsida ${kafa ? 'kafar' : ''} ${stod && !einn.length && virkt ? 'an-merkja' : ''}`} ref={rot} style={{ colorScheme: thema.ljost ? 'light' : 'dark' }}>
      <div className="f-svid">
        <Myndavorn><Strigi horn={horn} hlidrun={0} min={1} max={62} bakgrunnur={bakgrunnur} ljomi={thema.ljost ? 0 : 0.4} lysing={stod ? 'Þrívíður líkami með beinagrind og vöðvum. Smelltu á svæði til að sjá kaflana um það.' : 'Þrívíður líkami með líffærum og æðum. Smelltu á líffæri til að sjá kaflana um það.'}>
          <Litvinnsla ljost={thema.ljost} stod={stod} />
          <Suspense fallback={null}><Kroppur s={s} onVelja={stod ? undefined : veljaLiffaeri} onYfir={setYfirLif}>
            <Skra skra="likami" /><Skra skra="liffaeri" />
            <Linur linur={linur} svg={svg} rot={rot} />
            {!stod && AUKA.map((a) => <Suspense key={a.n} fallback={null}><Skra skra={a.skra} /><Aukaliffaeri a={a} birta={syna.includes(a.n) ? 1.1 : dauft ? 0.12 : 0.75} valid={stakt === a.n} ljost={thema.ljost} onVelja={veljaLiffaeri} onYfir={setYfirLif} /></Suspense>)}
            {grind && <Suspense fallback={null}><Skra skra="stod-heim" /><Stodgrind synt={stod} lag={synilegt} valid={stod ? syna : []} onVelja={veljaLiffaeri} /></Suspense>}
          </Kroppur></Suspense>
        </Strigi></Myndavorn>
      </div>
      <svg className="f-linur" ref={svg} aria-hidden="true">{!mjo && kort.map((k) => <g key={k.id} data-lina={k.id} className={virkt?.id === k.id || bent === k.id ? 'virk' : ''}><polyline /><circle r="4" cx="-99" /></g>)}</svg>

      <header className="f-topp">
        <h1>Líkaminn</h1>
        <div className="f-rofar">
          <div className="f-rofi" role="group" aria-label="Hluti líkamans">
            <button type="button" aria-pressed={!stod} onClick={() => fara('')}>Líffæri</button>
            <button type="button" aria-pressed={stod} onPointerEnter={forsaekjaStod} onClick={() => fara('stodkerfi')}>Stoðkerfi</button>
          </div>
          {stod && <div className="f-rofi litill" role="group" aria-label="Lag líkamans">{LOG.map(([id, t]) => <button key={id} type="button" aria-pressed={synilegt === id} onClick={() => setLag(id)}>{t}</button>)}</div>}
        </div>
        <div className="f-takkar">
          <button type="button" className="f-takki" onClick={() => setGluggi('leit')} aria-label="Leita að kafla"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M10.6 10.6 14.4 14.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg><span>Leita</span><kbd>{mac ? '⌘K' : 'Ctrl K'}</kbd></button>
          <Litaval />
          <button type="button" className="f-takki" onClick={() => setGluggi('kaflar')}>Allir kaflar</button>
        </div>
      </header>

      {!mjo && <main className="f-dalkar" aria-label="Kaflar eftir líkamshlutum">{dalkur('v')}{dalkur('h')}</main>}
      {mjo && <nav className="f-flisar" aria-label="Kaflar eftir líkamshlutum">{kort.map((k) => <button key={k.id} type="button" data-flis={k.id} aria-pressed={val?.kort === k.id} onClick={() => velja({ kort: k.id })}>{k.nafn}</button>)}</nav>}
      <nav className="f-bryggja" aria-label="Sjúkdómar, lyf og upprifjun">{NIDRI.map((k) => <button key={k.slod} type="button" onPointerEnter={() => forsaekja(k.slod)} onFocus={() => forsaekja(k.slod)} onClick={() => opna(k.slod)}>{k.nafn}</button>)}</nav>
      {mjo && valid && <section className="f-skuffa" aria-label={valid.nafn}>{spjald(valid)}</section>}

      {gluggi === 'leit' && <Leit loka={() => setGluggi(null)} opna={opna} stod={stod} />}
      {gluggi === 'kaflar' && <AllirKaflar loka={() => setGluggi(null)} opna={opna} />}
    </div>
  )
}
