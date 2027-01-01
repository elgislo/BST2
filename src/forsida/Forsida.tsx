import { Component, lazy, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { SjalfAgnir, Strigi, type Horn } from '../svid/Leiksvid'
import { LAUST, useNytt } from '../svid/Simi'
import { Merki } from '../svid/Merki'
import Kroppur, { HEITI, type KroppStada } from '../heim/Kroppur'
import { forsaekja, forsaekjaHeila, forsaekjaStod } from '../heim/forsott'
import { SLOD_SVAEDIS, type Kaflaheiti } from '../heim/kaflar'
import type { Lag } from '../heim/Stodgrind'
import { AllirKaflar, Leit, Litaval } from './Gluggar'
import { Aukaliffaeri, bakgrunnurFyrir, Litvinnsla } from './Likami'
import { Skuffa } from '../svid/Skuffa'
import { AUKA, BANKINN, erIBanka, FLOKKAR, flokkurKafla, hlutar, hopurFyrir, kafliFyrir, PROF, type Flokkur, type FlokkurId, type Hopur } from './skipan'
import { sidaFyrir } from './sidur'
import { useThema } from './themu'
import './forsida.css'

const HEIMA = { lykill: '' }

const Stodgrind = lazy(() => import('../heim/Stodgrind')), Fruma = lazy(() => import('./Fruma')), Taugakerfi = lazy(() => import('./Taugakerfi')), Kerfamynd = lazy(() => import('./Kerfamynd')), Stodnofn = lazy(() => import('./Kerfamynd').then((m) => ({ default: m.Stodnofn })))
const LOG: [Lag, string][] = [['bein', 'Beinagrind'], ['vodvar', 'Vöðvar'], ['baedi', 'Bæði']]
const HORN: Record<'likami' | 'fruma' | 'heili', Horn> = {
  likami: { fra: [0, 0.4, 42], a: [0, -0.8, 0] },
  fruma: { fra: [1.5, 1.4, 25], a: [0, -0.1, 0] },
  heili: { fra: [10.4, 0.8, 21.6], a: [0, -0.05, 0] },
}
const MJO = matchMedia('(max-width: 899px)'), ROLEGT = matchMedia('(prefers-reduced-motion: reduce)')
const useMjo = () => useSyncExternalStore((f) => { MJO.addEventListener('change', f); return () => MJO.removeEventListener('change', f) }, () => MJO.matches)
const useStaerd = () => useSyncExternalStore((f) => { addEventListener('resize', f); return () => removeEventListener('resize', f) }, () => `${innerWidth}x${innerHeight}`).split('x').map(Number)
const mac = /mac|iphone|ipad/i.test(navigator.platform)
/** Bein útlimanna sjást á forsíðunni utan við líffærin og vísa á stoðkerfið. */
const UTLIMIR = ['armleggir', 'hendur', 'laerleggir', 'fotleggir', 'faetur']
/** Hlutar sem líkanið á til. Annað sem kaflar nefna er hunsað svo ekkert dofni að óþörfu. */
const TIL = new Set([...Object.keys(HEITI), ...AUKA.map((a) => a.n), 'aedar', ...Object.keys(SLOD_SVAEDIS)])
/** Merkin við líkamann á forsíðunni. Þau eru sömu leiðir og fliparnir efst. */
const VISAR: { id: FlokkurId; p: [number, number, number]; h: number }[] = [{ id: 'taugakerfi', p: [0.5, 7.1, 0.3], h: 90 }, { id: 'liffaeri', p: [-0.85, 2.6, 0.5], h: -120 }, { id: 'frumur', p: [2.15, 1.7, 0.1], h: 70 }, { id: 'stodkerfi', p: [-0.75, -4.6, 0.1], h: -110 }]
/** Á breiðari skjá en síma er fjarlægðin reiknuð hér, svo allur líkaminn sjáist milli efstu raðarinnar og þess sem er neðst. Í síma mælir Vel þetta sjálf. */
const HAED = { likami: 17.65, fruma: 11.5, heili: 9.1 }, BREIDD = { likami: 0, fruma: 14, heili: 2.8 }, SJON = 2 * Math.tan((16 * Math.PI) / 180)
function hornFyrir(l: keyof typeof HORN, w: number, h: number, listi: number, topp: number, nedst: number): Horn {
  const { fra, a } = HORN[l], d0 = Math.hypot(...fra.map((x, i) => x - a[i])), fruma = l === 'fruma'
  const d = Math.min(118, Math.max(fruma ? d0 : 0, (HAED[l] * h) / (Math.max(110, h - topp - nedst) * SJON), (BREIDD[l] * h) / (SJON * (w - listi)))), k = d / d0, y = ((topp - nedst) / 2 / h) * d * SJON
  return { fra: [a[0] + (fra[0] - a[0]) * k, a[1] + (fra[1] - a[1]) * k + y, a[2] + (fra[2] - a[2]) * k], a: [a[0], a[1] + y, a[2]] }
}
/** Myndavélin fer að líffærum flokksins. */
function hornKerfis([y, haed, breidd]: [number, number, number], w: number, h: number, listi: number, topp: number, nedst: number): Horn {
  if (w <= 760) { const d = Math.max(2.5 * haed, 3.9 * breidd); return { fra: [0, y, d], a: [0, y, 0] } }
  // Nöfnin standa sitt hvorum megin og þurfa um 170 punkta hvort.
  const laust = Math.max(160, w - listi - 360), d = Math.min(60, Math.max((haed * h) / (Math.max(110, h - topp - nedst) * SJON), (breidd * h) / (SJON * laust))), m = y + ((topp - nedst) / 2 / h) * d * SJON
  return { fra: [0, m, d], a: [0, m, 0] }
}
const saekjaFlokk = (id: FlokkurId) => { if (id === 'stodkerfi') void forsaekjaStod(); else if (id === 'grunnurinn') forsaekja('grunnur'); else if (id === 'frumur') forsaekja('fruman'); else if (id === 'taugakerfi') { void forsaekjaHeila(); forsaekja('heilinn') } }

/** Ef líkanið hleðst ekki eiga listinn, leitin og bánkinn samt að virka. */
class Myndavorn extends Component<{ children: ReactNode }, { villa: boolean }> {
  state = { villa: false }
  static getDerivedStateFromError() { return { villa: true } }
  render() { return this.state.villa ? <p className="f-villa" role="status">Myndin náðist ekki. Kaflarnir virka samt.</p> : this.props.children }
}

/** Kafli sem stendur einn, eins og Húðin, lítur út eins og lokaður flokkur en opnast beint. */
function Beint({ k, valinn, bent, benda, opna }: { k: Kaflaheiti; valinn?: string; bent?: string; benda: (k: Kaflaheiti | null) => void; opna: (s: string) => void }) {
  return (
    <section className="f-lok"><h3><button type="button" data-kafli={k.slod} className={k.slod === bent || k.slod === valinn ? 'f-bent' : ''} onPointerEnter={(x) => { forsaekja(k.slod); if (x.pointerType === 'mouse') benda(k) }} onPointerLeave={() => benda(null)}
      onFocus={(x) => { if (x.currentTarget.matches(':focus-visible')) { forsaekja(k.slod); benda(k) } }} onBlur={() => benda(null)} onClick={() => opna(k.slod)}>{k.nafn}<svg viewBox="0 0 8 12" width="9" height="13" aria-hidden="true"><path d="M1.5 1.5 6 6l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button></h3></section>
  )
}

/** Hópur með eigin síðu (t.d. Taugarnar, Skynfæri) lítur út eins og Beint og fer beint inn í síðuna án fellilista. */
function BeintSida({ h, bent, bendaHop, opna }: { h: Hopur; bent?: string; bendaHop: (h: Hopur | null) => void; opna: (s: string) => void }) {
  const s = h.sida!
  return (
    <section className="f-lok"><h3><button type="button" data-hopur={s} className={h.k.some((k) => k.slod === bent) ? 'f-bent' : ''} onPointerEnter={(x) => { forsaekja(s); if (x.pointerType === 'mouse') bendaHop(h) }} onPointerLeave={() => bendaHop(null)}
      onFocus={(x) => { if (x.currentTarget.matches(':focus-visible')) { forsaekja(s); bendaHop(h) } }} onBlur={() => bendaHop(null)} onClick={() => opna(s)}>{h.nafn}<svg viewBox="0 0 8 12" width="9" height="13" aria-hidden="true"><path d="M1.5 1.5 6 6l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg></button></h3></section>
  )
}

/** Kaflar flokksins í einum lista. Kafli undir mús lýsist upp á líkaninu og öfugt. */
function Listi({ f, mjo, rofi, valinn, bent, opinn, bendaHop, velja, benda, opna }: { f: Flokkur; mjo: boolean; rofi?: ReactNode; valinn?: string; /** Flokkurinn sem er opinn. */ opinn?: Hopur; bendaHop: (h: Hopur | null) => void; velja: (id?: string) => void; bent?: string; benda: (k: Kaflaheiti | null) => void; opna: (s: string) => void }) {
  const e = useRef<HTMLDivElement>(null)
  useEffect(() => { const b = e.current, k = (valinn && b?.querySelector(`[data-kafli="${valinn}"]`)) || (opinn && b?.querySelector(`[data-hopur="${opinn.id}"]`)); if (!b || !k) return; const r = b.getBoundingClientRect(), s = k.getBoundingClientRect(); if (s.top < r.top || s.bottom > Math.min(r.bottom, innerHeight)) b.scrollTop += s.top - r.top - 40 }, [valinn, opinn])
  return (
    <div className="f-hopar" ref={e}><div>{mjo && opinn && <button type="button" className="f-allirfl" onClick={() => velja()}><span aria-hidden="true">←</span> Allir flokkar</button>}{rofi}{f.hopar.filter((h) => !mjo || !opinn || h === opinn).map((h) => h.sida ? <BeintSida key={h.nafn} h={h} bent={bent} bendaHop={bendaHop} opna={opna} /> : !h.id && h.k.length === 1 && f.hopar.length > 1 ? <Beint key={h.nafn} k={h.k[0]} valinn={valinn} bent={bent} benda={benda} opna={opna} /> : (
      <section key={h.nafn} className={h.id ? `f-lok ${h === opinn ? 'opinn' : ''}` : ''}><h3 hidden={h.id ? mjo && h === opinn : f.hopar.length === 1}>{h.id ? <button type="button" data-hopur={h.id} className={h !== opinn && h.k.some((k) => k.slod === bent) ? 'f-bent' : ''} aria-expanded={h === opinn} onPointerEnter={(x) => { if (x.pointerType === 'mouse') bendaHop(h) }} onPointerLeave={() => bendaHop(null)} onFocus={(x) => { if (x.currentTarget.matches(':focus-visible')) bendaHop(h) }} onBlur={() => bendaHop(null)} onClick={() => velja(h === opinn ? undefined : h.id)}>{h.nafn}<svg viewBox="0 0 12 8" width="13" height="9" aria-hidden="true"><path d="M1.5 1.5 6 6l4.5-4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg></button> : h.nafn}</h3>{(!h.id || h === opinn) && <ul>{h.k.map((k) => (
        <li key={k.slod}><button type="button" data-kafli={k.slod} className={`${k.slod === valinn ? 'fyrst' : ''} ${k.slod === bent ? 'f-bent' : ''}`}
          onPointerEnter={(x) => { forsaekja(k.slod); if (x.pointerType === 'mouse') benda(k) }} onPointerLeave={() => benda(null)}
          onFocus={(x) => { if (x.currentTarget.matches(':focus-visible')) { forsaekja(k.slod); benda(k) } }} onBlur={() => benda(null)} onClick={() => opna(k.slod)}><b>{k.nafn}</b><span>{k.x}</span></button></li>
      ))}</ul>}</section>
    ))}</div></div>
  )
}

/** Valið helst þegar notandinn kemur aftur úr kafla. */
let KYN: 'kona' | 'karl' = 'kona'
/** flokkur er tómur á forsíðunni sjálfri. valinn er kaflinn sem smellt var á á líkamanum. */
export default function Forsida({ fara, flokkur, valinn }: { fara: (s: string) => void; flokkur?: FlokkurId; valinn?: string }) {
  const ny = useNytt(), thema = useThema(), mjo = useMjo(), [w, h] = useStaerd(), f = FLOKKAR.find((x) => x.id === flokkur), stod = flokkur === 'stodkerfi', opinn = hopurFyrir(f, valinn), [kyn, setKyn] = useState(KYN), kerfi = opinn?.kerfi, lif = kerfi && (kyn === 'karl' ? kerfi.karl ?? kerfi.lif : kerfi.lif)
  const [yfirFlokki, setYfirFlokki] = useState<FlokkurId | null>(null), [yfirKafla, setYfirKafla] = useState<Kaflaheiti | null>(null), [yfirLif, setYfirLif] = useState<string | null>(null)
  const [yfirHop, setYfirHop] = useState<Hopur | null>(null), [lag, setLag] = useState<Lag>('baedi'), [kafa, setKafa] = useState(false), [gluggi, setGluggi] = useState<'leit' | 'kaflar' | null>(null), [skuffa, setSkuffa] = useState(!!flokkur)
  const timi = useRef(0), rot = useRef<HTMLDivElement>(null)
  useEffect(() => { setYfirFlokki(null); setYfirHop(null); setYfirKafla(null); setYfirLif(null); setSkuffa(!!flokkur) }, [flokkur, valinn])
  useEffect(() => () => { clearTimeout(timi.current); document.body.style.cursor = '' }, [])
  // Litirnir eru settir á rótina svo glósuhnappurinn, sem er utan forsíðunnar, fái þá líka.
  useLayoutEffect(() => {
    const e = document.documentElement, m = document.querySelector<HTMLMetaElement>('meta[name=theme-color]'), adur = m?.content
    for (const [k, v] of Object.entries(thema.v)) e.style.setProperty(`--f-${k}`, v)
    if (m) m.content = thema.v.bg
    return () => { for (const k of Object.keys(thema.v)) e.style.removeProperty(`--f-${k}`); if (m && adur) m.content = adur }
  }, [thema])
  // Í síma passar myndavélin líkanið í plássið á milli takkanna, sjá Vel í svid/Leiksvid.tsx.
  useLayoutEffect(() => { const adur = { ...LAUST }; return () => { Object.assign(LAUST, adur, { topp: 64 }) } }, [])
  useLayoutEffect(() => {
    if (!mjo) return
    const q = (s: string) => rot.current!.querySelector<HTMLElement>(s), log = q('.f-log'), visir = q('.f-visir')
    LAUST.topp = q('.f-topp')!.getBoundingClientRect().bottom + 6
    LAUST.nedst = (log ? log.offsetHeight + 10 : 0) + (f ? 0 : q('.f-bryggja')!.offsetHeight + (visir?.offsetHeight ? 38 : 0))
    if (!f) LAUST.blad = 0
  }, [mjo, flokkur, opinn, w, h])

  const likan: keyof typeof HORN = flokkur === 'frumur' ? 'fruma' : flokkur === 'taugakerfi' ? 'heili' : 'likami'
  const bakgrunnur = useMemo(() => bakgrunnurFyrir(thema.v.bg, thema.ljost, stod || likan === 'heili'), [thema, stod, likan])
  /** Opnar kafla eða síðu í kafla. */
  const opna = (slod: string) => {
    if (kafa) return
    forsaekja(slod.split('/')[0]); setGluggi(null); setKafa(true)
    timi.current = window.setTimeout(() => fara(slod), ROLEGT.matches ? 0 : 180)
  }
  /** Á forsíðunni fer smellur í flokkinn, inni í flokki opnar hann kaflann. */
  const smellt = (n: string) => {
    const slod = kafliFyrir(n)
    if (!slod) return
    const id = erIBanka(slod) ? undefined : flokkurKafla(slod)
    // Kafli í bánkanum, eins og Hormónin, opnar flokkinn sem líffærið sést í (undirstúkan í Kirtlum).
    const undir = id ? slod : n
    if (!flokkur) fara(`${id ?? 'liffaeri'}/${undir}`)
    else if (id && id !== flokkur) fara(`${id}/${slod}`)
    else if (!opinn && hopurFyrir(f, undir)) fara(`${flokkur}/${undir}`)
    else opna(sidaFyrir(n) ?? slod)
  }
  useEffect(() => {
    const g = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && e.key.toLowerCase() === 'k') { e.preventDefault(); setGluggi('leit') }
      else if (e.key === 'Escape' && !gluggi && flokkur) { if (mjo && skuffa) setSkuffa(false); else fara(opinn ? flokkur : '') }
    }
    addEventListener('keydown', g)
    return () => removeEventListener('keydown', g)
  })

  // Það sem lýsist upp: kafli undir mús, eða flokkur undir mús á forsíðunni.
  const flokkurUndir = !flokkur ? yfirFlokki : null, synaStod = stod || flokkurUndir === 'stodkerfi'
  const syna = (yfirKafla ? hlutar(yfirKafla).filter((n) => !lif || lif.includes(n) || (n === 'aedar' && kerfi?.aedar)) : yfirHop && yfirHop !== opinn ? (yfirHop.kerfi ? [...yfirHop.kerfi.lif, ...(yfirHop.kerfi.karl ?? []), ...(yfirHop.kerfi.aedar ? ['aedar'] : [])] : yfirHop.k.flatMap(hlutar)).filter((n) => !lif || lif.includes(n)) : flokkurUndir === 'taugakerfi' ? ['heili'] : []).filter((n) => TIL.has(n)), aedar = syna.includes('aedar')
  const stakt = syna.length === 1 && !aedar ? syna[0] : null, hudUndir = yfirKafla?.slod === 'hudin', dauft = syna.length > 0 || hudUndir || flokkurUndir === 'frumur' || flokkurUndir === 'stodkerfi'
  // Sé bent á bein þegar aðeins vöðvar sjást, eða öfugt, sýnir líkaminn hvort tveggja.
  const synilegt: Lag = !stod ? 'bein' : opinn && (opinn.id === 'bein' || opinn.id === 'lidir') ? 'bein' : opinn?.id === 'vodvar' ? 'vodvar' : syna.length && lag !== 'baedi' && !syna.some((n) => n.startsWith('v_') === (lag === 'vodvar')) ? 'baedi' : lag
  const s = useMemo((): KroppStada => {
    const vagga = !kafa
    if (stod) return { birta: () => 0, valid: [], aed: () => [0, 0], vagga, hud: thema.ljost ? 1.8 : 0.55 }
    if (lif) return { birta: (n) => (!lif.includes(n) ? 0 : syna.length && !syna.includes(n) ? 0.25 : 1), valid: [], merki: false, aed: () => (kerfi?.aedar ? [thema.ljost ? 1.6 : 1, 1] : [0, 0]), vagga, hud: thema.ljost ? 1.5 : 0.8, kona: !!kerfi?.karl && kyn === 'kona' }
    return {
      birta: (n) => (syna.includes(n) ? 1 : dauft ? 0.14 : n === 'hjarta' ? 1 : 0.84), valid: stakt ? [stakt] : [],
      aed: () => (aedar ? [thema.ljost ? 1.6 : 1, 1] : dauft ? [0.12, 0.3] : thema.ljost ? [1.1, 0.8] : [0.5, 0.8]), vagga, hud: (flokkurUndir === 'frumur' || hudUndir ? 2.4 : 1) * (thema.ljost ? 2 : 1),
    }
  }, [syna.join(), dauft, hudUndir, flokkurUndir, kafa, stod, thema, lif, kyn])

  // Á tölvu er listinn vinstra megin og líkanið á miðjunni í plássinu sem eftir er.
  const listabreidd = f ? 400 : 0, hlidrun = mjo || !f ? 0 : ((listabreidd + 28) / 2) * (0.5735 / h)
  const lagur = h <= 480, topp = !mjo ? (h <= 720 ? 82 : 98) : lagur ? 80 : 126, nedst = !mjo ? (!f ? (h <= 720 ? 102 : 118) : w < 1100 ? 188 : 88) : !f ? (lagur ? 66 : 146) : skuffa ? 0.56 * h + 8 : 80 + (likan === 'likami' && !stod || lagur ? 0 : 52)
  const horn = useMemo(() => (kerfi?.rammi ? hornKerfis(kerfi.rammi, w, h, mjo ? 0 : listabreidd, topp, nedst) : w <= 760 ? HORN[likan] : hornFyrir(likan, w, h, mjo ? 0 : listabreidd, topp, nedst)), [likan, w, h, mjo, listabreidd, topp, nedst, kerfi])
  const bent = yfirKafla?.slod ?? (yfirLif ? kafliFyrir(yfirLif) : undefined)
  const rofi = kerfi?.karl ? ([['kona', 'Kona'], ['karl', 'Karl']] as const).map(([id, t]) => <button key={id} type="button" aria-pressed={kyn === id} onClick={() => { KYN = id; setKyn(id) }}>{t}</button>) : stod && !opinn ? LOG.map(([id, t]) => <button key={id} type="button" aria-pressed={synilegt === id} onClick={() => setLag(id)}>{t}</button>) : null
  const listi = f && <Listi key={f.id} mjo={mjo} rofi={mjo && kerfi?.karl ? <div className="f-rofi f-kyn" role="group" aria-label="Hvað sést á líkaninu">{rofi}</div> : undefined} f={f} valinn={opinn && valinn !== opinn.id ? valinn : undefined} opinn={opinn} bendaHop={setYfirHop} velja={(id) => fara(id ? `${f.id}/${id}` : f.id)} bent={bent} benda={setYfirKafla} opna={opna} />

  return (
    <div className={`forsida ${f ? 'i-flokki' : ''} ${kafa ? 'kafar' : ''}`} ref={rot} style={{ colorScheme: thema.ljost ? 'light' : 'dark', ['--listi' as string]: `${listabreidd}px` }}>
      <div className="f-svid">
        <Myndavorn><SjalfAgnir value={!thema.ljost ? HEIMA : null}><Strigi key={likan} horn={horn} hlidrun={hlidrun} min={likan === 'heili' ? 3 : 1} max={likan === 'heili' ? 50 : 120} simavidd={kerfi?.rammi ? 0.78 : likan === 'fruma' ? 1.35 : 1} maela={!kerfi?.rammi} bakgrunnur={bakgrunnur} ljomi={thema.ljost ? 0 : likan === 'heili' ? 0.14 : likan === 'likami' ? 0.4 : 0.3} lysing={f ? `Þrívíddarmynd: ${f.heiti}. Smelltu á hluta til að opna kafla.` : 'Þrívíður líkami. Smelltu á hann til að velja flokk.'}>
          <Litvinnsla ljost={thema.ljost} stod={stod || likan === 'heili'} />
          {likan === 'fruma' ? <Suspense fallback={null}><Fruma bent={yfirKafla?.slod} opna={opna} /></Suspense>
            : likan !== 'likami' ? <Suspense fallback={null}><Taugakerfi ljost={thema.ljost} bent={yfirKafla?.slod} yfirHop={yfirHop?.sida ?? yfirHop?.id} opna={opna} /></Suspense>
            : <Suspense fallback={null}><Kroppur s={s} onVelja={stod ? undefined : smellt} onYfir={setYfirLif}>
              {!stod && AUKA.map((a) => <Suspense key={a.n} fallback={null}><Aukaliffaeri a={a} birta={lif ? (lif.includes(a.n) ? 1.1 : 0) : syna.includes(a.n) ? 1.1 : dauft ? 0.12 : 0.75} valid={stakt === a.n} ljost={thema.ljost} onVelja={smellt} onYfir={setYfirLif} /></Suspense>)}
              <Suspense fallback={null}><Stodgrind synt={synaStod || !f} adeins={synaStod ? undefined : UTLIMIR} lag={synilegt} valid={stod ? syna : []} onVelja={smellt} onYfir={setYfirLif} /></Suspense>
              {lif && <Suspense fallback={null}><Kerfamynd key={opinn!.id + kyn} lif={lif} kafli={yfirKafla?.slod} onVelja={opna} topp={topp} nedst={nedst} /></Suspense>}
              {stod && opinn && <Suspense fallback={null}><Stodnofn key={opinn.id} hopur={opinn} kafli={yfirKafla?.slod} onVelja={opna} topp={topp} nedst={nedst} /></Suspense>}
              {!f && VISAR.map((v) => <Merki key={v.id} position={v.p} hlid={v.h} texti={FLOKKAR.find((x) => x.id === v.id)!.nafn} flokkur={`f-visar lina ${yfirFlokki === v.id ? 'fremst' : ''}`} onSmell={() => fara(v.id)} />)}
            </Kroppur></Suspense>}
        </Strigi></SjalfAgnir></Myndavorn>
      </div>

      <header className="f-topp">
        <h1><button type="button" onClick={() => fara('')}>Líkaminn</button></h1>
        <nav className="f-rofi f-flokkar" aria-label="Flokkar">{FLOKKAR.map((x) => (
          <button key={x.id} type="button" aria-current={x.id === flokkur ? 'page' : undefined} onPointerEnter={(e) => { saekjaFlokk(x.id); if (e.pointerType === 'mouse') setYfirFlokki(x.id) }} onPointerLeave={() => setYfirFlokki(null)}
            onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setYfirFlokki(x.id) }} onBlur={() => setYfirFlokki(null)} onClick={() => fara(x.id)}>{x.nafn}</button>
        ))}</nav>
        <div className="f-takkar">
          <button type="button" className="f-takki" onClick={() => setGluggi('leit')} aria-label="Leita að kafla"><svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true"><circle cx="7" cy="7" r="4.6" fill="none" stroke="currentColor" strokeWidth="1.8" /><path d="M10.6 10.6 14.4 14.4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg><span>Leita</span><kbd>{mac ? '⌘K' : 'Ctrl K'}</kbd></button>
          <button type="button" className="f-takki" onPointerEnter={() => forsaekja(PROF)} onClick={() => opna(PROF)}>Próf</button>
          <Litaval />
          <button type="button" className="f-takki f-allt" aria-label="Allir kaflar" onClick={() => setGluggi('kaflar')}><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></button>
        </div>
      </header>

      {f && !mjo && <main className="f-listi"><h2>{f.heiti}</h2><p>{f.x}</p>{listi}</main>}
      {f && mjo && <Skuffa heiti={opinn?.nafn ?? f.heiti} efni={opinn?.id} takki={opinn ? 'Sjá kafla' : `${f.fjoldi} ${f.fjoldi % 10 === 1 && f.fjoldi % 100 !== 11 ? 'kafli' : 'kaflar'}`} opin={skuffa} setOpin={setSkuffa}>{listi}</Skuffa>}
      {rofi && !(mjo && kerfi?.karl) && <div className="f-rofi f-log" role="group" aria-label="Hvað sést á líkaninu">{rofi}</div>}
      {!f && <p className="f-visir">{FLOKKAR.find((x) => x.id === yfirFlokki)?.x ?? 'Veldu flokk eða smelltu á líkamann'}</p>}
      {(!mjo || !f) && <nav className="f-bryggja" aria-label="Allur líkaminn">{BANKINN.map((b, i) => <div key={i}>{b.map((k) => <button key={k.slod} type="button" onPointerEnter={() => forsaekja(k.slod)} onFocus={() => forsaekja(k.slod)} onClick={() => opna(k.slod)}>{k.nafn}</button>)}</div>)}</nav>}

      {gluggi === 'leit' && <Leit loka={() => setGluggi(null)} opna={opna} flokkur={flokkur} />}
      {gluggi === 'kaflar' && <AllirKaflar loka={() => setGluggi(null)} opna={opna} />}
    </div>
  )
}
