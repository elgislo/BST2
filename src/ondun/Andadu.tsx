import { Suspense, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { HR } from '../svid/hradi'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Maelar } from '../utkirtlar/Maelar'
import { AND, Brjost, nullstilla, Ondunarrit, RUM } from './Senur'

const SYNIR = [['thryst', 'Þrýstingurinn'], ['rum', 'Rúmmálin'], ['dautt', 'Dauða rýmið']] as const
type Syn = (typeof SYNIR)[number][0]
/** Þrýstingur í cm vatnssúlu miðað við loftþrýsting. Þanþolið er 200 ml á cm (Guyton 467). */
export const blodruthr = () => Math.max(-14, Math.min(14, -AND.fl / 390))
export const fleidruthr = () => (-5 - (AND.V - RUM.hvild) / 200 + blodruthr() * 0.6) * (1 - AND.gatT)

/** Þrír ferlar yfir tíma: loft í lungum, þrýstingur í blöðrum og þrýstingur í fleiðruholi. */
function Thrystirit() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    let id = 0, t0 = performance.now(), s = 0, lo = -9, hi = 3; const S: [number, number, number][] = []
    const f = () => {
      id = requestAnimationFrame(f); const c = ref.current; if (!c) return; const n = performance.now(); s += ((n - t0) / 1000) * (HR.stopp ? 0 : HR.k); t0 = n
      while (s > 0.05) { s -= 0.05; S.push([AND.V, blodruthr(), fleidruthr()]); if (S.length > 260) S.shift() }
      const d = Math.min(2, devicePixelRatio), W = c.clientWidth, H = c.clientHeight; if (c.width !== Math.round(W * d)) { c.width = W * d; c.height = H * d }
      const x = c.getContext('2d')!, mjo = W < 700, m = Math.min(...S.map((a) => a[2]), -8) - 1, M = Math.max(...S.map((a) => Math.max(a[1], a[2])), 2) + 1; lo += (m - lo) * 0.08; hi += (M - hi) * 0.08
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, W, H); x.font = `${mjo ? 12 : 13}px "Schibsted Grotesk Variable", "Schibsted Grotesk", sans-serif`; x.textBaseline = 'middle'
      const V = H * 0.36, L = 14, R = W - (mjo ? 118 : 196), yV = (v: number) => V - 6 - ((v - 1200) / 4600) * (V - 14), yP = (p: number) => H - 5 - ((p - lo) / (hi - lo)) * (H - V - 12), px = (i: number) => R - ((S.length - 1 - i) / 260) * (R - L)
      x.strokeStyle = 'rgba(255,225,215,.25)'; x.setLineDash([4, 5]); x.beginPath(); x.moveTo(L, yP(0)); x.lineTo(R, yP(0)); x.stroke(); x.setLineDash([])
      const lina = (f: (a: [number, number, number]) => number, l: string, t: string, h: number) => { x.strokeStyle = l; x.lineWidth = 2.5; x.lineJoin = 'round'; x.beginPath(); S.forEach((a, i) => (i ? x.lineTo(px(i), f(a)) : x.moveTo(px(i), f(a)))); x.stroke(); if (!S.length) return; const y = f(S.at(-1)!); x.fillStyle = l; x.beginPath(); x.arc(R, y, 4, 0, 7); x.fill(); x.fillText(t, R + 10, h) }
      if (!S.length) return; const a = S.at(-1)!, tala = (v: number) => `${v > 0.05 ? '+' : v < -0.05 ? '−' : ''}${Math.abs(v).toFixed(1).replace('.', ',')}`; let y1 = Math.max(V + 10, Math.min(H - 26, yP(a[1]))), y2 = Math.min(H - 8, Math.max(y1 + 18, yP(a[2])))
      lina((q) => yV(q[0]), '#8fd4ff', mjo ? `${(a[0] / 1000).toFixed(1).replace('.', ',')} L` : `Loft í lungum ${(a[0] / 1000).toFixed(1).replace('.', ',')} L`, Math.max(9, yV(a[0])))
      lina((q) => yP(q[1]), '#ffd45a', `${mjo ? 'Blöðrur' : 'Lungnablöðrur'} ${tala(a[1])}`, y1); lina((q) => yP(q[2]), '#ff8fb0', `Fleiðruhol ${tala(a[2])}`, y2)
    }
    f(); return () => cancelAnimationFrame(id)
  }, [])
  return <canvas ref={ref} className="rit ha ondunrit" role="img" aria-label="Loft í lungum, þrýstingur í lungnablöðrum og þrýstingur í fleiðruholi yfir tíma" />
}

const BIL: Record<string, { n: string; ml: string; bil: [number, number]; x: string; b: string }> = {
  ond: { n: 'Öndunarloft', ml: '500 ml', bil: [2300, 2800], x: 'Loftið í einum rólegum andardrætti.', b: 'Gu 469' }, vid: { n: 'Viðbótarloft', ml: '3000 ml', bil: [2800, 5800], x: 'Það sem kemst inn í viðbót eftir venjulega innöndun ef þú fyllir lungun alveg.', b: 'Gu 469' },
  vara: { n: 'Varaloft', ml: '1100 ml', bil: [1200, 2300], x: 'Það sem þú getur kreist út eftir venjulega útöndun.', b: 'Gu 469' }, leif: { n: 'Loftleif', ml: '1200 ml', bil: [0, 1200], x: 'Það sem situr eftir sama hve fast þú blæst. Þess vegna helst súrefnið í blóðinu nokkuð jafnt á milli andardrátta.', b: 'Gu 469, 470' },
  rymd: { n: 'Andrýmd', ml: '4600 ml', bil: [1200, 5800], x: 'Allt loftið sem þú getur hreyft: viðbótarloft, öndunarloft og varaloft saman.', b: 'Gu 469' }, hvild: { n: 'Hvíldarloft', ml: '2300 ml', bil: [0, 2300], x: 'Loftið sem er í lungunum á milli rólegra andardrátta: varaloft og loftleif saman.', b: 'Gu 469' }, allt: { n: 'Heildarrými', ml: '5800 ml', bil: [0, 5800], x: 'Allt loftið sem lungun taka eftir dýpstu innöndun.', b: 'Gu 469' },
}
const MYNSTUR: [string, number, number][] = [['Róleg öndun', 12, 500], ['Hröð og grunn', 30, 200], ['Hæg og djúp', 6, 1000]]
const BR: Horn = { fra: [0.4, 3.5, 14.5], a: [0, 3.35, 0] }
const L1 = (ml: number) => (ml / 1000).toFixed(1).replace('.', ',')

export default function Andadu({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'thryst')), [, tik] = useState(0), [buid, setBuid] = useState({ inn: false, ut: false }), [gat, setGat] = useState(false), [bil, setBil] = useState<string | null>(null), [takt, setTakt] = useState(12), [dypt, setDypt] = useState(500)
  useEffect(() => { nullstilla(); setGat(false); setTakt(12); setDypt(500) }, [syn])
  useEffect(() => { AND.takt = takt; AND.dypt = dypt }, [takt, dypt])
  useEffect(() => { const id = setInterval(() => { tik((n) => n + 1); setBuid((b) => { const n = { inn: b.inn || AND.V > 5650, ut: b.ut || AND.V < 1300 }; return n.inn === b.inn && n.ut === b.ut ? b : n }) }, 150); return () => clearInterval(id) }, [])
  const halda = (x: -1 | 1) => ({ onPointerDown: () => { AND.hvatt = x }, onPointerUp: () => { AND.hvatt = 0 }, onPointerLeave: () => { if (AND.hvatt === x) AND.hvatt = 0 }, onPointerCancel: () => { AND.hvatt = 0 }, onKeyDown: (e: KeyboardEvent) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); AND.hvatt = x } }, onKeyUp: () => { AND.hvatt = 0 }, onContextMenu: (e: MouseEvent) => e.preventDefault() })
  const takkar = <div className="hormonatakkar"><button type="button" style={{ '--c': '#5cb8ff' } as CSSProperties} {...halda(1)}><b>Anda inn</b><span>Haltu inni</span></button><button type="button" style={{ '--c': '#e2934a' } as CSSProperties} {...halda(-1)}><b>Anda út</b><span>Haltu inni</span></button></div>
  const inn = AND.fl > 60, ut = AND.fl < -60, afl = AND.hvatt !== 0, B = bil ? BIL[bil] : null, min = takt * dypt, virk = takt * Math.max(0, dypt - 150)
  const T: Record<Syn, ReactNode> = {
    thryst: <><h2>{gat ? 'Hvað ef gat kemur á fleiðruna?' : inn ? 'Innöndun' : ut ? 'Útöndun' : 'Hvíld'}</h2>
      <Mal className="meginmal lagmark">{gat ? <>Þá fer loft inn í fleiðruholið og sogið hverfur. Lungað dregst saman þótt brjóstkassinn hreyfist áfram. Þetta heitir loftbrjóst. Það kemur oftast án þekktrar ástæðu en getur líka komið eftir áverka. <H b="Gu 465, 466; Gr 167" /></> : inn ? <>Þindin sígur og {afl ? 'hálsvöðvar hjálpa til við að lyfta rifjunum' : 'brjóstholið stækkar'}. Þrýstingurinn í blöðrunum fellur niður fyrir loftþrýsting og loftið streymir inn. <H b="Gu 465, 466" /></> : ut ? <>{afl ? 'Kviðvöðvarnir ýta þindinni upp' : 'Þindin slakar á og lungun dragast saman af sjálfu sér'}. Þrýstingurinn í blöðrunum fer yfir loftþrýsting og loftið streymir út. <H b="Gu 465, 466" /></> : <>Þrýstingurinn í blöðrunum er sá sami og úti, svo ekkert loft er á ferð. <H b="Gu 466" /></>}</Mal>{takkar}
      <div className="takkar"><button type="button" onClick={() => { AND.gat = gat ? 0 : 1; setGat(!gat) }}>{gat ? 'Loka gatinu' : 'Hvað ef gat kemur á fleiðruna?'}</button></div>
      <Mal className="smatt">Tölurnar eru í cm vatnssúlu miðað við loftþrýsting. Í fleiðruholinu er alltaf sog, um −5 í hvíld og −7,5 í rólegri innöndun. Það heldur lungunum þöndum. <H b="Gu 465, 466" /></Mal></>,
    rum: <><h2>{B ? `${B.n}: ${B.ml}` : 'Hve mikið loft kemst fyrir?'}</h2><Mal>{B ? <>{B.x} <H b={B.b} /></> : <>Fylltu lungun alveg og tæmdu þau svo eins og þú getur. <H b="Gu 469" /></>}</Mal>{takkar}
      {!B && <ul className="radir"><li className={buid.inn ? 'buid' : ''}>{buid.inn ? 'Lungun full: 5800 ml' : 'Fylltu lungun alveg'}</li><li className={buid.ut ? 'buid' : ''}>{buid.ut ? '1200 ml sitja alltaf eftir' : 'Tæmdu þau eins og þú getur'}</li></ul>}
      <Takkar merki="Rúmmál" kostir={Object.entries(BIL).map(([k, v]) => [k, v.n] as [string, string])} gildi={bil} velja={(k) => setBil(k === bil ? null : k)} /><Mal className="smatt">Meðaltöl ungra karla. Hjá konum eru þau 20 til 25% minni og hjá stóru íþróttafólki stærri. <H b="Gu 469" /></Mal></>,
    dautt: <><h2>{virk < 0.45 * min ? 'Mest af loftinu snýr við á miðri leið' : virk > 4800 ? 'Mikið af fersku lofti' : '150 ml ná aldrei í blöðrurnar'}</h2><Mal>Síðasti hluti hvers andardráttar fyllir bara nef, barka og berkjur. Þar verða engin loftskipti og það loft fer beint út aftur. <H b="Gu 471, 472" /></Mal>
      <Takkar merki="Öndunarmynstur" kostir={MYNSTUR.map((x) => [x[0], x[0]] as [string, string])} gildi={MYNSTUR.find((x) => x[1] === takt && x[2] === dypt)?.[0] ?? null} velja={(n) => { const m = MYNSTUR.find((x) => x[0] === n)!; setTakt(m[1]); setDypt(m[2]) }} />
      <Sledi n="Tíðni" v={takt} set={setTakt} min={5} max={36} step={1} gildi={`${takt} á mínútu`} /><Sledi n="Dýpt" v={dypt} set={setDypt} min={150} max={1500} step={10} gildi={`${dypt} ml`} />
      <Maelar merki={[['Loft á mínútu', '#8fd4ff'], ['Þar af í blöðrur', '#7fe0b0']]} f={() => [[min / 12000, `${L1(min)} L`], [virk / 12000, `${L1(virk)} L`]]} />
      <Mal className="smatt">Prófaðu mynstrin þrjú. Þau hreyfa öll 6 lítra á mínútu en skila mjög mismiklu í blöðrurnar. <H b="Gu 471, 472" /></Mal></>,
  }
  return <Leiksvid {...ramma} lykill={syn + (syn === 'rum' ? bil : '')} nidri={syn === 'thryst' ? <Thrystirit /> : <Ondunarrit bil={B?.bil} />} blad={<><Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{syn === 'thryst' && !gat && <Mal className="smatt">Lungun hafa enga vöðva til að soga loft. Það streymir inn og út af því að þrýstingurinn í þeim breytist. Andaðu og fylgstu með honum. <H b="Gu 465, 466" /></Mal>}{T[syn]}</>}>
    <Strigi horn={BR} hlidrun={0.1} ljomi={0.3} lysing="Brjóstkassi sem andar"><Suspense fallback={null}><Brjost rif={0.34} lunga={syn === 'dautt' ? 0.45 : 0.9} gler={syn === 'dautt'} nofn={!MJO && syn === 'thryst'} /></Suspense></Strigi>
  </Leiksvid>
}
