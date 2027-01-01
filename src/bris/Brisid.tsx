import { bida, tifa } from '../svid/hradi'
import { Suspense, useEffect, useRef, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { BRISHLUTAR } from '../data/organs'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Nagrannar, Safar, type Bilun, type Sjonarhorn } from './BrisidSena'
import { astandG, BETA, Betafruma, Eyja, LIT, Stjornbord, TLIT, type Teg } from './Senur'
import { EFRI, NEDRI, nulla, S, type Madur } from './likan'
import { SPURN } from './spurnbris'

type Ham = 'hlutar' | 'safi' | 'stjorn' | 'leikur' | 'eyja' | 'bilun' | 'prof'
const HAMIR: [Ham, string][] = [['hlutar', 'Líffærið'], ['safi', 'Safarnir'], ['stjorn', 'Blóðsykur'], ['leikur', 'Vertu brisið'], ['eyja', 'Briseyja og beta-fruma'], ['bilun', 'Þegar það bregst'], ['prof', 'Prófa mig']]
const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
const HORN: Record<'hlutar' | 'safi' | 'krabbi', Horn> = MJO
  ? { hlutar: { fra: [0.3, 0.8, 5.2], a: [0.02, -0.4, 0] }, safi: { fra: [0.1, 0.6, 4.1], a: [-0.14, -0.32, 0] }, krabbi: { fra: [0.2, 0.8, 5.2], a: [-0.1, -0.2, 0] } }
  : { hlutar: { fra: [0.5, 0.9, 5], a: [-0.28, 0.02, 0] }, safi: { fra: [0.1, 0.55, 3.7], a: [-0.38, 0.06, 0] }, krabbi: { fra: [0.3, 0.8, 5], a: [-0.5, 0.25, 0] } }
const HORN_STJORN: Horn = { fra: [0.6, 0.1, 21], a: [0, -1.3, 0] }
const HORN_BETA: Horn = { fra: [0.8, 0.8, 16.5], a: [0, -0.3, 0] }
const HORN_EYJA: Horn = { fra: [1, 1.5, 13.5], a: [0, 0, 0] }

const FYRST: Record<Sjonarhorn, string | null> = { allt: null, gangar: 'brisras', slag: 'miltisslagaed', blaa: 'portaed' }
const BIL: Record<Bilun, { n: string; x: string; b?: string; r?: string[]; y: string; yb?: string; yr?: string[] }> = {
  steinn: { n: 'Gallsteinn', x: 'Kólesteról getur fallið út í gallblöðrunni og myndað steina. Stífli steinn sameiginlega opið við skeifugörn kemst hvorki gall né brissafi niður.', b: 'Gu 786, 801', y: 'Gallsteinar (um 42%) og áfengi (um 21%) eru algengustu orsakir bráðrar brisbólgu.', yr: ['zilio19'] },
  bolga: { n: 'Brisbólga', x: 'Trypsínógen safnast upp og yfirbugar trypsínhemilinn inni í brisinu svo ensímin fara að melta sjálfan kirtilinn.', b: 'Gu 781, 801', r: ['walk'], y: 'Greining krefst tveggja af þremur: dæmigerðra kviðverkja, lípasa eða amýlasa yfir þreföldum efri mörkum, eða einkennandi myndar.', yr: ['wang19'] },
  krabbi: { n: 'Krabbamein', x: 'Algengast eftir fimmtugt og oftar í körlum. Einkenni eru fá þar til það er langt gengið, oft komið í eitla, lifur eða lungu.', b: '467', y: 'Tengist feitum mat, miklu áfengi, erfðum, reykingum og langvinnri brisbólgu.', yb: '467' },
  hring: { n: 'Hringbris', x: 'Meðfæddur galli. Brisvefur umlykur skeifugörnina og getur þrengt að henni. Um eitt af hverjum 12.000 til 15.000 börnum.', r: ['ojo', 'takase'], y: 'Algengara er klofið bris, sem fannst hjá 4,5% af 8.260 manns. Þar renna gangar fósturbrumanna tveggja ekki saman.', yr: ['ojo', 'takase'] },
}
const FOLK: [Madur, string, string, string, string[]?][] = [
  ['heill', 'Heilbrigt bris', 'Beta-frumur losa insúlín þegar blóðsykur hækkar og alfa-frumur losa glúkagon þegar hann fellur, svo fastandi gildi haldist við 80–90 mg/dl.', 'Gu 939, 949'],
  ['t1', 'Sykursýki 1', 'Eyðing beta-frumna (oft vegna sjálfsofnæmis) veldur algerum insúlínskorti; þetta eru um 2% sykursýkitilfella í heiminum en yfir 15% sums staðar í Norður-Evrópu. Prófaðu að gefa mat og sprauta svo insúlíni.', 'Gu 950', ['green21']],
  ['t2', 'Sykursýki 2', 'Langalgengasta formið. Vefir verða ónæmir fyrir insúlíni svo brisið losar æ meira þar til beta-frumurnar örmagnast. Hreyfing, megrun og lyf auka næmið.', 'Gu 951, 952'],
]
const HRING = {
  hatt: ['Blóðsykur er of hár', 'Beta-frumur losa insúlín', 'Glúkósi fer inn í vöðva. Lifur og vöðvar mynda glýkógen', 'Blóðsykur lækkar'],
  lagt: ['Blóðsykur er of lágur', 'Alfa-frumur losa glúkagon', 'Lifrin brýtur niður glýkógen og myndar nýjan glúkósa', 'Blóðsykur hækkar'],
  edlilegt: ['Blóðsykur er eðlilegur', 'Lítið losnar af insúlíni og glúkagoni', 'Frumur nota jafn mikið og lifrin losar'],
}
const SKREF: { t: string; x: string; r: string[]; g: number }[] = [
  { t: 'Glúkósi fer inn', x: 'Glúkósi berst inn í beta-frumu manns um ferjupróteinin GLUT1 og GLUT2.', r: ['rorsman'], g: 0.2 },
  { t: 'Glúkókínasi skynjar', x: 'Ensímið glúkókínasi er hálfmettað við um 6 mmól/L af glúkósa. Hraði þess breytist því mikið nálægt því gildi og það virkar sem glúkósaskynjari.', r: ['wang97'], g: 0.35 },
  { t: 'ATP eykst', x: 'Efnaskipti glúkósa í hvatberum aukast og hlutfall ATP og ADP hækkar.', r: ['rorsman', 'choi'], g: 0.45 },
  { t: 'K⁺-göng lokast', x: 'ATP-næm K⁺-göng lokast. Við lágan glúkósa eru þau opin og halda himnuspennunni nálægt −70 til −80 mV.', r: ['rorsman'], g: 0.55 },
  { t: 'Himnan afskautast', x: 'Þegar göngin lokast afskautast himnan og rafvirkni frumunnar eykst.', r: ['choi', 'rorsman'], g: 0.68 },
  { t: 'Ca²⁺ hækkar', x: 'Rafvirknin veldur því að styrkur Ca²⁺ í umfrymi hækkar.', r: ['rorsman'], g: 0.8 },
  { t: 'Insúlín losnar', x: 'Ca²⁺ kemur af stað útfrymun. Seytikorn með insúlíni renna saman við himnuna og tæmast.', r: ['rorsman'], g: 1 },
]
const FRUMUR: Record<Teg, { n: string; h: string; x: string; b?: string; r?: string[] }> = {
  b: { n: 'Beta-fruma', h: 'Insúlín', x: 'Lækkar blóðsykur. Hár blóðsykur örvar losunina (um 55 til 60% frumna í eyjum).', b: 'Gu 939, 941', r: ['todorov10'] },
  a: { n: 'Alfa-fruma', h: 'Glúkagon', x: 'Hækkar blóðsykur. Lágur blóðsykur örvar losunina (um 25 til 35% frumna í eyjum).', b: 'Gu 939, 948', r: ['todorov10'] },
  d: { n: 'Delta-fruma', h: 'Sómatóstatín', x: 'Hamlar staðbundið losun bæði insúlíns og glúkagons (um 10% frumna í eyjum).', b: 'Gu 939, 949', r: ['xu'] },
  x: { n: 'Aðrar frumur', h: 'M.a. sómatóstatín og brisfjölpeptíð', x: 'Það sem eftir stendur af 100%, m.a. delta- og PP-frumur.', b: 'Gu 939', r: ['cabrera'] },
}

function Sykurrit() {
  const c = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f)
      const e = c.current, x = e?.getContext('2d')
      if (!e || !x) return
      const d = Math.min(2, devicePixelRatio), b = e.clientWidth, h = e.clientHeight
      if (e.width !== Math.round(b * d) || e.height !== Math.round(h * d)) { e.width = Math.round(b * d); e.height = Math.round(h * d) }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h)
      const y = (v: number) => h - 4 - (v / 2.3) * (h - 8), W = b - 96
      x.fillStyle = 'rgba(90,210,150,.2)'; x.fillRect(0, y(EFRI), W, y(NEDRI) - y(EFRI))
      x.font = '14px "Schibsted Grotesk Variable", sans-serif'; x.fillStyle = '#8fe0b6'; if (S.saga.length > 80) x.fillText('eðlilegt', 6, y(1) + 5)
      const s = S.saga, nofn: [string, string][] = [['Blóðsykur', LIT.g], ['Insúlín', LIT.i], ['Glúkagon', LIT.k]]
      const endar = [0, 1, 2].map((k) => ({ k, y: y((s.at(-1)?.[k] ?? 0) * (k ? 1.6 : 1)) })).sort((p, q) => p.y - q.y)
      endar.forEach((p, i) => { if (i) p.y = Math.max(p.y, endar[i - 1].y + 15) })
      for (let i = 2; i >= 0; i--) if (endar[i].y > h - 5 - (2 - i) * 15) endar[i].y = h - 5 - (2 - i) * 15
      for (const k of [2, 1, 0]) { x.strokeStyle = nofn[k][1]; x.lineWidth = k ? 1.8 : 3.5; x.beginPath(); s.forEach((p, i) => x.lineTo((i / 260) * W, y(p[k] * (k ? 1.6 : 1)))); x.stroke(); x.fillStyle = nofn[k][1]; x.fillText(nofn[k][0], (Math.max(0, s.length - 1) / 260) * W + 8, endar.find((p) => p.k === k)!.y + 4) }
    }
    f()
    return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={c} className="rit" role="img" aria-label="Blóðsykur, insúlín og glúkagon yfir tíma" />
}
/** Sama röð þegar blóðsykurinn er of hár, en insúlínið vantar eða virkar illa. */
const HATT: Partial<Record<Madur, string[]>> = {
  t1: ['Blóðsykur er of hár', 'Beta-frumurnar vantar og nær ekkert insúlín losnar', 'Með insúlínsprautu kemst glúkósi inn í vöðva', 'Blóðsykur lækkar'],
  t2: ['Blóðsykur er of hár', 'Beta-frumur losa mikið insúlín', 'Vöðvar og lifur svara því illa', 'Blóðsykur lækkar hægt'],
}
function useAstand() {
  const [s, setS] = useState({ a: 'edlilegt' as keyof typeof HRING, n: 0, hlaup: false })
  useEffect(() => {
    const id = setInterval(() => {
      const a = astandG(), h = a === 'hatt' ? S.i * (S.madur === 't1' ? 0.4 : 1) : S.k, fyrri = S.saga.at(-8)?.[0] ?? S.g, nidur = S.g < fyrri - 0.006, upp = S.g > fyrri + 0.006
      const n = a === 'edlilegt' ? -1 : h < 0.12 ? 0 : h < 0.25 ? 1 : (a === 'hatt' ? nidur : upp) ? 3 : 2
      setS({ a, n, hlaup: S.hlaup })
    }, 150)
    return () => clearInterval(id)
  }, [])
  return s
}
function Nuna() {
  const { a, n } = useAstand()
  return <Mal sem="ol" className="radir" aria-live="off">{((a === 'hatt' && HATT[S.madur]) || HRING[a]).map((x, i) => <li key={a + i} className={n < 0 || i === n ? 'nu' : i < n ? 'buid' : ''}>{x}</li>)}</Mal>
}

const LENGD = 60
const VIDBURDIR = [['Máltíð', () => { S.matur += 0.75 }], ['Hlaup', () => { S.hlaup = true; bida(() => { S.hlaup = false }, 6500) }], ['Sætur drykkur', () => { S.matur += 0.5 }], ['Langt á milli máltíða', () => { S.fasta = 7 }]] as const
function Leikur() {
  const [s, setS] = useState({ gangur: false, t: LENGD, inni: 0, alls: 0, nu: '', buid: false })
  const met = Number(localStorage.getItem('sykurmet') ?? 0)
  const byrja = () => { nulla('heill', true); setS({ gangur: true, t: LENGD, inni: 0, alls: 0, nu: 'Haltu línunni í græna beltinu', buid: false }) }
  useEffect(() => { nulla('heill', true); return () => { S.handvirkt = false } }, [])
  useEffect(() => {
    if (!s.gangur) return
    let t = LENGD, inni = 0, alls = 0, i = 0, naest = LENGD - 4, nu = 'Haltu línunni í græna beltinu'
    const haetta = tifa(() => {
      t -= 0.1; alls++; if (S.g < EFRI && S.g > NEDRI) inni++
      if (t < naest) { const v = VIDBURDIR[i === 0 ? 0 : Math.floor(Math.random() * 4)]; v[1](); nu = v[0]; i++; naest -= 9 }
      if (t <= 0) { haetta(); const p = Math.round((inni / alls) * 100); if (p > Number(localStorage.getItem('sykurmet') ?? 0)) localStorage.setItem('sykurmet', String(p)); setS({ gangur: false, t: 0, inni, alls, nu, buid: true }) } else setS({ gangur: true, t, inni, alls, nu, buid: false })
    }, 100)
    return haetta
  }, [s.gangur])
  const gefa = (h: 'i' | 'k') => { S[h] = Math.min(1, S[h] + 0.22) }
  useEffect(() => { const f = (e: KeyboardEvent) => { if (e.repeat) return; if (e.key === 'ArrowLeft') gefa('i'); if (e.key === 'ArrowRight') gefa('k') }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [])
  const p = s.alls ? Math.round((s.inni / s.alls) * 100) : 0
  if (!s.gangur) return <>{s.buid ? <><p className="talning">Besti árangur {Math.max(met, p)}%</p><h2>{p}% tímans í jafnvægi</h2><Mal>Bris í heilbrigðum líkama gerir þetta allan sólarhringinn með neikvæðri afturvirkni. <H b="Gu 949" /></Mal></> : <><h2>Vertu brisið</h2><Mal>Matur og hreyfing breyta blóðsykrinum. Þú losar hormónin. Haltu grænu línunni í beltinu í eina mínútu.</Mal><Mal className="smatt">Tvö hormón togast á: insúlín niður á við og glúkagon upp á við. Örvatakkarnir virka líka.</Mal></>}
    <div className="takkar"><button type="button" className="adal" onClick={byrja}>{s.buid ? 'Aftur' : 'Byrja'}</button></div></>
  return <><p className="talning">{Math.ceil(s.t)} sekúndur eftir, {p}% í jafnvægi</p><h2>{s.nu}</h2>
    <div className="hormonatakkar"><button type="button" style={{ ['--c' as string]: LIT.i }} onPointerDown={() => gefa('i')} onClick={(e) => { if (e.detail === 0) gefa('i') }}><b>Insúlín</b><span>lækkar</span></button><button type="button" style={{ ['--c' as string]: LIT.k }} onPointerDown={() => gefa('k')} onClick={(e) => { if (e.detail === 0) gefa('k') }}><b>Glúkagon</b><span>hækkar</span></button></div></>
}

const lesaSlod = (): { ham: Ham; fruma: 'eyja' | 'beta' } => {
  const [k, u] = location.hash.replace(/^#\/?/, '').split('/')
  if (k === 'hormon' || k === 'blodsykur') return { ham: 'stjorn', fruma: 'eyja' }
  if (u === 'beta') return { ham: 'eyja', fruma: 'beta' }
  return { ham: HAMIR.some(([x]) => x === u) ? (u as Ham) : 'hlutar', fruma: 'eyja' }
}

export default function Brisid({ heim }: { heim: () => void }) {
  const upphaf = lesaSlod()
  const [ham, setHam] = useState<Ham>(upphaf.ham)
  const [frumaSyn, setFrumaSyn] = useState<'eyja' | 'beta'>(upphaf.fruma)
  const [syn, setSyn] = useState<Sjonarhorn>('allt'), [valid, setValid] = useState<string | null>(null), [nofn, setNofn] = useState(!MJO), [bordar, setBordar] = useState(false), [bilun, setBilun] = useState<Bilun>('steinn')
  const [hver, setHver] = useState<Madur>('heill'), [hlaup, setHlaup] = useState(false)
  const [skref, setSkref] = useState(0), [g, setG] = useState(0.2)
  const [teg, setTeg] = useState<'madur' | 'mus'>('madur'), [valin, setValin] = useState<Teg | null>(null), [sneid, setSneid] = useState(0)

  const glu = (v: number) => { BETA.g = v; setG(v) }
  const stilla = (h: Ham, fruma: 'eyja' | 'beta' = 'eyja') => {
    setHam(h); setHlaup(false)
    if (h === 'stjorn') { nulla('heill'); setHver('heill') }
    if (h === 'eyja') { setFrumaSyn(fruma); if (fruma === 'beta') { setSkref(0); glu(0.2) } }
  }
  useEffect(() => { nulla('heill') }, [])
  useEffect(() => {
    const f = () => { const [k] = location.hash.replace(/^#\/?/, '').split('/'); if (k === 'bris' || k === 'hormon' || k === 'blodsykur') { const s = lesaSlod(); stilla(s.ham, s.fruma) } }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])

  const velja = (m: Madur) => { setHver(m); setHlaup(false); nulla(m) }
  const v = BRISHLUTAR.find((h) => h.id === valid), B = BIL[bilun]
  const f = FOLK.find((x) => x[0] === hver)!, sk = SKREF[skref]
  const hl: [Teg, string][] = teg === 'madur' ? [['b', '57,1%'], ['a', '32,6%'], ['d', '10,2%']] : [['b', '77%'], ['a', '18%'], ['x', 'um 5%']]
  const fr = valin ? FRUMUR[valin] : null

  const blad = ham === 'hlutar' ? (
    <>{v ? <><h2>{v.nafn}</h2><p className="latina">{v.latina}</p><Mal>{v.texti} <H b={v.bls} r={v.refs} /></Mal></>
      : <><h2>Brisið hefur tvö verk</h2><Mal>Það sendir brissafa í skeifugörnina svo maturinn brotni niður, og losar insúlín og glúkagon beint í blóðið svo blóðsykurinn haldist jafn. <H b="Gu 781, 939" /></Mal><Mal>Komist safinn ekki í þarmana nýtist allt að 60% fitunnar ekki, og stór hluti próteina og kolvetna fer líka til spillis. Vanti insúlín hækkar blóðsykurinn af því að sykurinn kemst illa inn í frumurnar. <H b="Gu 801, 950" /></Mal><Mal>Það liggur þvert aftan við magann, með höfuðið í boga skeifugarnarinnar og halann við miltað. <H b="Gr 335" /></Mal></>}
      <div className="takkar">{([['allt', 'Yfirlit'], ['gangar', 'Gangar'], ['slag', 'Slagæðar'], ['blaa', 'Bláæðar']] as [Sjonarhorn, string][]).map(([k, t]) => <button key={k} type="button" aria-pressed={k === syn} onClick={() => { setSyn(k); setValid(FYRST[k]) }}>{t}</button>)}</div>
      <div className="takkar"><button type="button" aria-pressed={nofn} onClick={() => setNofn(!nofn)}>Sýna nöfn</button></div></>
  ) : ham === 'safi' ? (
    <>{!bordar && <Mal className="smatt">Skeifugörnin þolir illa súrt mauk úr maganum. Brisið sendir henni því basískan safa, og ensím sem melta matinn. <H b="Gu 781, 783" /></Mal>}<h2>{bordar ? 'Eftir máltíð' : 'Milli mála'}</h2><Mal>{bordar ? <>Súrt mauk og fita koma í skeifugörn. Hún losar CCK og sekretín; Oddi-hringvöðvinn slakar á, gallblaðran tæmist og basískur brissafi streymir út. <H b="Gu 782, 783, 785" /></> : <>Oddi-hringvöðvinn við skeifugörn er lokaður. Gallið frá lifrinni safnast í gallblöðruna og þykknar þar 5- til 20-falt. <H b="Gu 784, 785" /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => setBordar(!bordar)}>{bordar ? 'Fasta' : 'Borða'}</button><button type="button" aria-pressed={nofn} onClick={() => setNofn(!nofn)}>Sýna nöfn</button></div>
      <ul className="lykill i-rod"><li><i style={{ background: '#7ce0ff' }} />Brissafi, pH um 8,0 (8,0–8,3)</li><li><i style={{ background: '#c8f03a' }} />Gall</li></ul>
      <Mal className="smatt">Brissafinn hlutleysir magasýru, stöðvar pepsín og flytur ensím. Gallsölt og lesitín sundra fitunni í örsmáa dropa. <H b="Gu 775, 783, 792" /></Mal></>
  ) : ham === 'stjorn' ? (
    <>{hver === 'heill' && <Mal className="smatt">Heilinn getur varla notað annað en glúkósa. Blóðsykurinn má því ekki falla of lágt, en of hár blóðsykur skemmir æðar. <H b="Gu 949, 950" /></Mal>}<h2>{{ heill: 'Hvað heldur blóðsykrinum jöfnum?', t1: 'Hvað ef beta-frumurnar eyðast?', t2: 'Hvað ef frumurnar hætta að svara insúlíni?' }[hver]}</h2>
      <div className="valkostir i-rod" role="group" aria-label="Hver">{FOLK.map(([m, t]) => <button key={m} type="button" aria-pressed={m === hver} onClick={() => velja(m)}>{t}</button>)}</div>
      <Mal>{f[2]} <H b={f[3]} r={f[4]} /></Mal>
      <h3 className="lidan">Hvað á að gera?</h3>
      <div className="takkar"><button type="button" className="adal" onClick={() => { S.matur = Math.min(2, S.matur + 0.9) }}>Borða máltíð</button><button type="button" aria-pressed={hlaup} onClick={() => { S.hlaup = !hlaup; setHlaup(!hlaup) }}>{hlaup ? 'Hætta að hlaupa' : 'Hlaupa'}</button><button type="button" onClick={() => { S.matur = 0; S.fasta = 10 }}>Fasta</button>{hver !== 'heill' && <button type="button" onClick={() => { S.i = Math.min(1.6, S.i + (hver === 't2' ? 1.2 : 0.55)) }}>Sprauta insúlíni</button>}</div>
      <Nuna /></>
  ) : ham === 'leikur' ? <Leikur /> : ham === 'eyja' ? (
    <>
      <div className="valkostir i-rod" role="group" aria-label="Sýn í briseyju">
        <button type="button" aria-pressed={frumaSyn === 'eyja'} onClick={() => setFrumaSyn('eyja')}>Briseyjan</button>
        <button type="button" aria-pressed={frumaSyn === 'beta'} onClick={() => { setFrumaSyn('beta'); setSkref(0); glu(0.2) }}>Inni í beta-frumu</button>
      </div>
      {frumaSyn === 'beta' ? (
        <>{skref === 0 && <Mal className="smatt">Beta-fruman þarf að vita hve mikill sykur er í blóðinu. Hún mælir hann með því að brenna honum: meiri sykur gefur meira ATP. <H r={['rorsman', 'choi']} /></Mal>}<p className="talning">{skref + 1} / {SKREF.length}</p><h2>{sk.t}</h2><Mal>{sk.x} <H r={sk.r} /></Mal>
          <div className="takkar"><button type="button" disabled={!skref} onClick={() => { setSkref(skref - 1); glu(SKREF[skref - 1].g) }}>Til baka</button><button type="button" className="adal" onClick={() => { const n = (skref + 1) % SKREF.length; setSkref(n); glu(SKREF[n].g) }}>{skref === SKREF.length - 1 ? 'Byrja aftur' : 'Næsta skref'}</button></div>
          <div className="styrkur"><label><span>Glúkósi í blóði</span><input type="range" min="0" max="1" step="0.01" value={g} onChange={(e) => glu(+e.target.value)} /></label></div>
          <Mal className="smatt">Dragðu sleðann og sjáðu hvenær göngin lokast og insúlín losnar.</Mal></>
      ) : (
        <>{!valin && <Mal className="smatt">Brisið er líka hormónakirtill. Eyjarnar losa insúlín og glúkagon beint í blóðið og stýra þannig blóðsykrinum. <H b="Gu 939" /></Mal>}<div className="valkostir i-rod" role="group" aria-label="Tegund"><button type="button" aria-pressed={teg === 'madur'} onClick={() => { setTeg('madur'); setValin(null) }}>Maður</button><button type="button" aria-pressed={teg === 'mus'} onClick={() => { setTeg('mus'); setValin(null) }}>Mús</button></div>
          <ul className="hormonaval">{hl.map(([t, h]) => <li key={t}><button type="button" aria-pressed={t === valin} onClick={() => setValin(t === valin ? null : t)}><i style={{ background: TLIT[t] }} /><b>{FRUMUR[t].n} {h}</b><span>{FRUMUR[t].h}</span></button></li>)}</ul>
          {fr ? <Mal>{fr.x} <H b={fr.b} r={fr.r} /></Mal> : <Mal>{teg === 'madur' ? <>Í brisinu eru 1 til 2 milljónir Langerhans-eyja (um 1% kirtilfrumnanna). Í manni eru frumugerðirnar dreifðar um eyjuna. <H b="Gu 939" r={['cabrera']} /></> : <>Í nagdýrum mynda beta-frumur kjarna með möttli úr öðrum frumum. Sneiddu eyjuna til að sjá það. <H r={['cabrera']} /></>}</Mal>}
          <div className="styrkur"><label><span>Sneiða eyjuna</span><input type="range" min="0" max="1" step="0.01" value={sneid} onChange={(e) => setSneid(+e.target.value)} /></label></div>
          <Mal className="smatt">{teg === 'madur' ? <>Hlutföll úr brisi eins heilbrigðs gjafa. <H r={['ionescu']} /> Þau eru breytileg milli eyja. </> : null}Skýringarmynd.</Mal></>
      )}
    </>
  ) : ham === 'bilun' ? (
    <><h2>{B.n}</h2><Mal>{B.x} <H b={B.b} r={B.r} /></Mal><Mal className="smatt">{B.y} <H b={B.yb} r={B.yr} /></Mal>
      <div className="takkar">{(Object.keys(BIL) as Bilun[]).map((k) => <button key={k} type="button" aria-pressed={k === bilun} onClick={() => setBilun(k)}>{BIL[k].n}</button>)}</div>
      {bilun === 'bolga' && <Mal className="smatt">Í arfgengri brisbólgu getur brisið líklega ekki óvirkjað trypsín eins og það á að gera. <H r={['whit']} /></Mal>}
      {!MJO && <div className="takkar"><button type="button" aria-pressed={nofn} onClick={() => setNofn(!nofn)}>Sýna nöfn</button></div>}</>
  ) : <Prof spurningar={SPURN} />

  const rit = ham === 'stjorn' || ham === 'leikur'
  return (
    <Leiksvid titill="Brisið og blóðsykurinn" heim={heim} ham={ham} hamir={HAMIR} onHam={(h) => { location.hash = `/bris/${h}` }}
      lykill={ham === 'hlutar' ? `h${valid}` : ham === 'safi' ? `s${bordar}` : ham === 'bilun' ? `b${bilun}` : ham === 'leikur' ? ham : ham === 'eyja' ? `e${frumaSyn}${skref}${teg}${valin}` : `${ham}${hver}`}
      blad={blad} nidri={rit && <Sykurrit />}>
      {rit ? (
        <Strigi key="st" horn={HORN_STJORN} hlidrun={0.13} ljomi={0.3} min={5} lysing="Smáþarmar, lifur, bris og vöðvi tengd með æð. Glúkósi og hormón ferðast á milli."><Suspense fallback={null}><Stjornbord /></Suspense></Strigi>
      ) : ham === 'eyja' && frumaSyn === 'beta' ? (
        <Strigi key="bt" horn={HORN_BETA} hlidrun={0.13} ljomi={0.3} min={4} lysing="Beta-fruma með jónagöngum, hvatbera og seytikornum"><Betafruma skref={skref} /></Strigi>
      ) : ham === 'eyja' ? (
        <Strigi key="ey" horn={HORN_EYJA} hlidrun={0.13} ljomi={0.2} min={4} lysing="Briseyja úr hundruðum frumna"><Eyja teg={teg} valin={valin} sneid={sneid} /></Strigi>
      ) : ham === 'safi' || ham === 'bilun' ? (
        <Strigi key="s" horn={ham === 'bilun' && bilun === 'krabbi' ? HORN.krabbi : HORN.safi} hlidrun={0.1} ljomi={0.3} min={1.2} max={9} lysing="Bris, gallrásir og skeifugörn með flæði galls og brissafa"><Suspense fallback={null}><Safar bordar={ham === 'safi' ? bordar : bilun === 'steinn'} bilun={ham === 'bilun' ? bilun : null} nofn={nofn} /></Suspense></Strigi>
      ) : (
        <Strigi key="h" horn={HORN.hlutar} hlidrun={0.1} ljomi={0.25} min={1.2} max={11} lysing="Bris með æðum og nágrannalíffærum"><Suspense fallback={null}><Nagrannar syn={syn} valid={valid} onVelja={setValid} nofn={nofn && ham === 'hlutar'} merki={ham === 'hlutar'} /></Suspense></Strigi>
      )}
    </Leiksvid>
  )
}
