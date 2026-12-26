import { Suspense, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent, type ReactNode } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../../components/Mal'
import { H } from '../../components/Smatt'
import { Kafa } from '../../heilinn/Kafa'
import { Ljomi, SKERPA } from '../../hjarta/Ljomi'
import type { Rammi } from '../../lifur/efni'
import { setjaFellt } from '../../svid/Blad'
import { Klukkan } from '../../svid/hradi'
import { stokkva } from '../../svid/leid'
import { Leiksvid } from '../../svid/Leiksvid'
import { useNytt } from '../../svid/Simi'
import { Garpur, Ulfaldi } from './EydiGarpur'
import { Eydisvid, Myndavel } from './EydiLand'
import { Linsa } from './EydiLinsa'
import { Attaviti, Leidarbord, Maelar, Skeytatakn, Umferd, type Skjar } from './EydiMaelar'
import { nystada, utlit, type Leikstada } from './eydi-heimur'
import { byrja, elstaNidur, gong, HJARTA, hjartaU, hlutfall, hreyfa, KJARNI, kreista, lokid, naestaUpp, nytt, rad, sidast, skref, sleppa, vinda, ytaNidur, type Eydi, type Orsok, type Rad } from './eydi-likan'
import './eydi.css'

type Bod = Rad | 'bid' | 'gott' | 'bidthett' | 'bidthunnt' | 'bidlitid'
/** Þegar ekkert er eftir að gera en punkturinn er samt utan við er beðið, og spjaldið segir eftir hverju. */
const beda = (F: Eydi): Bod => { const t = Math.abs(F.thett), m = Math.abs(F.magn); return Math.max(t, m) < 0.3 ? 'gott' : t >= m || F.magn > 0 ? (F.thett > 0 ? 'bidthett' : 'bidthunnt') : 'bidlitid' }
/** Síminn sýnir aðeins fyrri setninguna. */
const BOD: Record<Exclude<Bod, 'bid'>, string[]> = {
  upp: ['Blóðið er of þétt', 'Strjúktu bláu göngunum upp í vegginn.', 'ADH sendir þau upp. Þá fer vatn úr þvaginu aftur í blóðið.'],
  nidur: ['Blóðið er of þunnt', 'Strjúktu göngunum niður úr veggnum.', 'Án ADH fara þau inn í frumuna. Þá fer meira vatn með þvaginu.'],
  kjarni: ['Rúmmálið er að minnka', 'Snúðu kjarnanum í hringi.', 'Aldósterón lætur smíða dælu fyrir salt og vatnið eltir. Hún er lengi í smíðum.'],
  hjarta: ['Of mikið er í æðunum', 'Kreistu hjartað.', 'Þandar gáttir losa ANP. Þá fara salt og vatn með þvaginu.'],
  bidthett: ['Öll göngin eru opin', 'Nú sparar nýrað eins mikið vatn og það getur.', 'ADH sparar vatn en býr það ekki til.'],
  bidthunnt: ['Öll göngin eru komin inn', 'Bíddu, umframvatnið fer með þvaginu.', 'Án ADH hleypir veggurinn litlu vatni í gegn.'],
  bidlitid: ['Dælurnar eru pantaðar', 'Bíddu, þær eru lengi í smíðum.', 'Þær halda í saltið og vatnið eltir.'],
  gott: ['Allt í jafnvægi', 'Haltu punktinum í græna reitnum.', 'Göngin fara fljótt inn aftur en dælurnar endast lengi.'],
}

/** Rekur hermunina áfram. Er á undan öllu öðru í hverjum ramma. */
function Stjorn({ L, onBod, onLok }: { L: Leikstada; onBod: (b: Bod) => void; onLok: (F: Eydi) => void }) {
  const bod = useRef<Bod>('bid'), fra = useRef(0)
  useFrame((_, dt0) => {
    const F = L.F, dt = Math.min(dt0, 0.1)
    L.atvik = []
    if (dt > 0) { if (L.vindur && !lokid(F)) vinda(F, 9.5 * dt); for (let r = dt; r > 0; r -= 1 / 60) skref(F, Math.min(r, 1 / 60), L.H) }
    L.atvik = F.atvik; F.atvik = []; L.kreist *= Math.exp(-dt * 7)
    for (const a of L.atvik) { if (a.t === 'anp' || a.t === 'tomt') L.kreist = 1; if (a.t === 'lok') { onLok(F); if (F.fasi === 'tap') L.hristir = 1 } }
    if (lokid(F)) L.lokT += dt
    fra.current += dt; const nu: Bod = F.fasi === 'bid' ? 'bid' : rad(F, 0.3) ?? beda(F)
    if (nu !== bod.current && (fra.current > 1.6 || bod.current === 'bid')) { bod.current = nu; fra.current = 0; onBod(nu) }
  }, -2)
  return null
}

const KAFA: [string, ReactNode][] = [
  ['Hver er munurinn á þéttni og rúmmáli?', <>Þéttnin segir hve mikið af salti er í hverjum lítra. Rúmmálið segir hve mikill vökvinn er. Hreint vatn þynnir blóðið. Blóð sem þú gefur og súpa sem er jafn sölt og blóðið breyta bara rúmmálinu. Salthnetur hækka hvort tveggja, því saltið dregur vatn út úr frumunum. Svitinn er saltminni en blóðið, svo það þéttist um leið og það minnkar. <H b="Gu 292, 293, 294, 358, 870" /></>],
  ['Hvað gerir ADH?', <>Osmónemar í undirstúkunni skreppa saman þegar blóðið þéttist og þá losnar ADH úr heiladinglinum. Ein prósenta dugar. Í safnpíplunni sest það á V2-viðtaka blóðmegin á frumunni og blöðrur með aquaporin-2 renna saman við himnuna sem snýr að þvaginu. Nýrnamergurinn fyrir utan er mjög saltur og dregur vatnið til sín. Göngin koma á 5 til 10 mínútum og fara á öðrum 5 til 10. <H b="Gu 339, 355, 357, 905; 513" /></>],
  ['Af hverju er aldósterón svona seint?', <>Það fer alla leið inn í kjarnann og lætur lesa gen. Frumurnar smíða þá fleiri natríumdælur og natríumgöng. Fyrstu áhrifin sjást eftir um 45 mínútur og þau eru mest eftir nokkrar klukkustundir. Natríum fer úr þvaginu í blóðið, kalíum úr blóðinu í þvagið og vatnið eltir saltið. Þess vegna eykst rúmmálið en þéttnin breytist lítið. Angíótensín II og hátt kalíum í blóði kalla á það. <H b="Gu 338, 925, 926, 927; 513" /></>],
  ['Hvenær losnar ANP?', <>Þegar rúmmálið er mikið teygist á gáttunum og þær losa ANP. Það eykur síunina í nýrunum aðeins, hamlar upptöku á natríum og vatni í safnpíplunum og dregur úr reníni. Áhrifin eru hófleg í raun og miklu minni en hér. Leikurinn sýnir bara áhrifin í safnpíplunni. <H b="Gu 339, 376; 511, 513, 527" /></>],
  ['Er hægt að komast af án þess að drekka?', <>Ekki fyrir okkur. Þéttast verður þvagið um 1.200 til 1.400 mOsm/L og við þurfum að losa okkur við úrgang, svo minnst hálfur lítri fer á dag. Í miklum hita geta bæst við einn til tveir lítrar af svita á klukkustund. Hoppmúsin í áströlsku eyðimörkinni nær 10.000 mOsm/L og þarf aldrei að drekka. <H b="Gu 285, 286, 345, 346, 347" /></>],
  ['Hverju er sleppt í leiknum?', <>Hér ræður þú hormónunum en í líkamanum svara þau sjálf. Mínútur og klukkustundir eru þjappaðar saman, og hraðinn, mörkin og stærðirnar eru valin fyrir leikinn. Þorstanum er sleppt þótt hann og ADH séu saman aðalvörnin gegn of þéttu blóði. Mikið blóðtap kallar líka á ADH, og aldósterón sparar salt í svitanum. Natríumdælur og natríumgöng eru alltaf til staðar þótt engar dælur sjáist fyrr en þú pantar þær, og aldósterón fjölgar þeim. Í safnpíplunni eltir vatnið saltið aðeins ef vatnsgöngin eru opin. ANP fer ekki sjálft að göngunum heldur sest á viðtaka, og boð inni í frumunni loka þeim. <H b="Gu 296, 346, 358, 359, 871, 905, 926, 927; GG 696" /></>],
]
const LEIDIR: [string, string][] = [['Stýrðu vatninu', '/nyrun/vatn'], ['Blóðþrýstingur og nýrun', '/nyrun/thryst'], ['Nýrnahettan', '/innkirtlar/nyrnahettan'], ['Hormónin', '/kirtlar'], ['Svitinn', '/utkirtlar/svitinn']]
const fjoldi = (n: number, e: string, f: string) => `${n} ${n % 10 === 1 && n % 100 !== 11 ? e : f}`

const TITILL: Record<Orsok, string> = { thett: 'Blóðið varð of þétt', thunnt: 'Blóðið varð of þunnt', litid: 'Of lítið varð eftir í æðunum', mikid: 'Of mikið safnaðist í æðarnar' }
function hversvegna(F: Eydi): ReactNode {
  if (F.fasi === 'sigur') return <>Blóðið var í græna reitnum {hlutfall(F)}% af leiðinni. Þú sendir {F.notad.gong === 1 ? 'ein' : F.notad.gong} vatnsgöng upp í vegginn og lést smíða {fjoldi(F.notad.daelur, 'dælu', 'dælur')}. {F.notad.anp ? <>Hjartað losaði ANP {fjoldi(F.notad.anp, 'sinni', 'sinnum')}.</> : 'Hjartað þurfti ekkert ANP að losa.'}</>
  if (F.orsok === 'thett') return <>{sidast(F) === 'hnetur' ? 'Saltið úr hnetunum gerði blóðið enn þéttara.' : 'Of mikið vatn fór með svita og þvagi.'} Þá dregst vatn út úr frumunum og þær skreppa saman. {gong(F) < 6 ? 'Fleiri göng í veggnum hefðu haldið meira vatni inni.' : 'Göngin voru opin en það dugði ekki. ADH sparar vatn en býr það ekki til.'} <H b="Gu 293, 296, 356" /></>
  if (F.orsok === 'thunnt') return <>Of mikið vatn varð eftir. Það fer inn í frumurnar og þær bólgna, líka í heilanum. Þess vegna koma hausverkur, ógleði og rugl. {gong(F) > 1 ? 'Göngin hefðu þurft að fara niður svo vatnið kæmist út með þvaginu.' : 'Göngin voru komin inn en vatnið kom hraðar en nýrun gátu losað það.'} <H b="Gu 295, 356; 527" /></>
  if (F.orsok === 'litid') return <>Rúmmálið féll og hjartað fékk of lítið blóð til að dæla. {F.notad.daelur < 3 ? 'Dæla sem er pöntuð of seint nær ekki að bjarga. Snúðu kjarnanum um leið og punkturinn fer til vinstri.' : 'Dælurnar halda í salt og vatn en þær eru lengi í smíðum.'} <H b="Gu 273, 927" /></>
  return <>Salt og vatn safnaðist fyrir. Þá verður meira blóð í æðunum og blóðþrýstingurinn hækkar. Gáttirnar voru þandar og hefðu getað losað meira ANP. <H b="Gu 339, 371" /></>
}
function Lokablad({ F, aftur }: { F: Eydi; aftur: (d: number) => void }) {
  const v = F.fasi === 'sigur'
  return <>
    <h2>{v ? 'Yfir eyðimörkina!' : TITILL[F.orsok!]}</h2>
    <Mal>{hversvegna(F)}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => aftur(v ? F.dagur + 1 : F.dagur)}>{v ? `Áfram á dag ${F.dagur + 1}` : 'Reyna aftur'}</button></div>
    <Umferd F={F} />
    <Kafa sp={KAFA} />
    <div className="takkar eydleidir">{LEIDIR.map(([n, s]) => <button key={s} type="button" onClick={() => stokkva(s)}>{n}</button>)}</div>
  </>
}

const useStaerd = () => { const [s, setS] = useState(() => [innerWidth, innerHeight]); useEffect(() => { const f = () => setS([innerWidth, innerHeight]); addEventListener('resize', f); return () => removeEventListener('resize', f) }, []); return s }
/** Merkin í linsunni. Staðirnir eru þeir sömu og hermunin notar. */
const Hond = () => <svg className="eydhond" viewBox="0 0 40 48" aria-hidden="true"><path d="M14 27V8a4 4 0 0 1 8 0v13l9 2.500c3 .9 4.600 3 4.200 6l-1.400 9.500a7 7 0 0 1-6.900 6H19a8 8 0 0 1-6.600-3.500L5 30.500c-1.500-2.600 1.800-5 4-3z" fill="#fffaf3" stroke="#3a1a22" strokeWidth="2.200" strokeLinejoin="round" /></svg>

export default function Eydimorkin({ ramma }: { ramma: Rammi }) {
  const [lota, setLota] = useState({ n: 0, dagur: 1 }), [bod, setBod] = useState<Bod>('bid'), [lok, setLok] = useState<Eydi | null>(null), [opid, setOpid] = useState(false), ny = useNytt(), [w, h] = useStaerd(), u = utlit(w, h)
  const L = useMemo(() => nystada(nytt(lota.dagur)), [lota])
  const S: Skjar = { linsa: useRef(null), atta: useRef(null), leid: useRef(null), skeyti: useRef(null), svar: useRef(null), tal: useRef(null), thvag: useRef(null) }, sidstiLykill = useRef(0)
  const af = () => { byrja(L.F); if (ny) setjaFellt(true) }
  const aftur = (dagur: number) => { setLok(null); setOpid(false); setLota((l) => ({ n: l.n + 1, dagur })); setBod('bid'); if (ny) setjaFellt(true) }
  // Fyrsta skiptið er spjaldið opið í síma svo reglan sjáist öll.
  useEffect(() => { if (!ny) return; const id = requestAnimationFrame(() => setjaFellt(false)); return () => cancelAnimationFrame(id) }, [ny])
  useEffect(() => { if (!lok) return; const id = setTimeout(() => { setOpid(true); if (ny) requestAnimationFrame(() => setjaFellt(false)) }, 3000); return () => clearTimeout(id) }, [lok, ny])
  useEffect(() => {
    if (import.meta.env.DEV) Object.assign(window, { EYDI: L })
    const nid = (e: KeyboardEvent) => {
      const F = L.F, takki = (e.target as Element).closest?.('button, a, input, dialog, [role=tab]'); if (lokid(F) || e.ctrlKey || e.metaKey || e.altKey) return
      if (F.fasi === 'bid') { if ((e.key === 'Enter' || e.key === ' ') && !takki) { e.preventDefault(); af() } if (!e.key.startsWith('Arrow') || takki) return; byrja(F) }
      if (takki && !e.key.startsWith('Arrow')) return
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); const t = performance.now(); if (t - sidstiLykill.current > 110) { sidstiLykill.current = t; (e.key === 'ArrowUp' ? naestaUpp : elstaNidur)(F) } }
      else if (e.key === 'ArrowRight') { e.preventDefault(); L.vindur = true } else if ((e.key === 'ArrowLeft' || e.key === ' ') && !e.repeat) { e.preventDefault(); kreista(F) }
    }
    const upp = (e: KeyboardEvent) => { if (e.key === 'ArrowRight') L.vindur = false }, blur = () => { L.vindur = false }
    addEventListener('keydown', nid); addEventListener('keyup', upp); addEventListener('blur', blur)
    return () => { removeEventListener('keydown', nid); removeEventListener('keyup', upp); removeEventListener('blur', blur) }
  }, [L])
  const stadur = (e: PointerEvent<HTMLDivElement>): [number, number] => { const r = e.currentTarget.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, 1 - (e.clientY - r.top) / r.height] }
  const nidur = (e: PointerEvent<HTMLDivElement>) => { e.currentTarget.setPointerCapture(e.pointerId); if (L.F.fasi === 'bid') af(); ytaNidur(L.F, L.H, ...stadur(e), u.B); e.currentTarget.dataset.grip = L.H.hvad ? '1' : '' }
  const faera = (e: PointerEvent<HTMLDivElement>) => { if (!L.H.hvad) return; const [a, b] = stadur(e); hreyfa(L.F, L.H, Math.min(1, Math.max(0, a)), Math.min(1, Math.max(0, b)), u.B) }
  const lausn = (e: PointerEvent<HTMLDivElement>) => { sleppa(L.F, L.H, u.B); e.currentTarget.dataset.grip = '' }
  const lb = u.lh * u.B, [h2, ...x] = BOD[bod === 'bid' ? 'gott' : bod], pr = (a: number) => `${100 * a}%`
  const spjald = opid && lok ? <Lokablad F={lok} aftur={aftur} /> : bod === 'bid' && !lok ? <>
    <h2>{lota.dagur > 1 ? `Eyðimörkin, dagur ${lota.dagur}` : 'Eyðimörkin'}</h2>
    <p className="meginmal">{lota.dagur > 1 ? 'Sólin er heitari og enginn veit hvað kemur næst. Haltu punktinum í græna reitnum.' : 'Þú ert hormónin þrjú sem gæta blóðsins. Haltu rauða punktinum í græna reitnum svo göngumaðurinn komist alla leið.'}</p>
    <div className="takkar"><button type="button" className="adal eydaf" onClick={af}>Af stað</button></div>
    <p className="meginmal smatt eydlyklar">Lyklar: ↑ göng upp, ↓ göng niður, → snúa kjarnanum, ← kreista hjartað.</p>
  </> : <><h2>{lok ? (lok.fasi === 'sigur' ? 'Þarna er þorpið!' : 'Úps!') : h2}</h2>{!lok && x.map((t) => <p key={t} className="meginmal">{t}</p>)}</>
  return (
    <Leiksvid {...ramma} stadur="Eyðimörkin" lykill={`eydimorkin${opid ? 'lok' : ''}`} blad={spjald}>
      <Canvas key={`mynd${lota.n}`} shadows dpr={SKERPA} camera={{ fov: 32, near: 0.1, far: 220 }} gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }} scene={{ environmentIntensity: 0.2 }} role="img" aria-label="Göngumaður á leið yfir eyðimörk og nærmynd af vegg safnpíplunnar í nýranu">
        <Klukkan /><color attach="background" args={['#e9c48a']} />
        <Stjorn L={L} onBod={setBod} onLok={setLok} /><Myndavel L={L} />
        <Suspense fallback={null}><Eydisvid L={L} /><Garpur L={L} /><Ulfaldi L={L} /><Linsa L={L} /></Suspense>
        <Maelar L={L} S={S} /><Ljomi styrkur={0.22} throskuldur={1} />
      </Canvas>
      <span className="eydtal" ref={S.tal} aria-hidden="true" />
      <div className={`eydhud ${lok ? 'lokid' : ''} ${opid ? 'opid' : ''}`} key={`hud${lota.n}`}>
        <div className="eydleidk" style={{ left: u.rx, top: u.ry, width: u.rb }}><Leidarbord r={S.leid} F={L.F} /></div>
        <div className="eydskeyti" ref={S.skeyti} role="status" style={{ left: u.simi ? 10 : u.rx - 4, top: u.ry + 42 }}><Skeytatakn /><p><b /><span /></p></div>
        <div className="eydattak" style={{ left: u.ax, top: u.ay, width: u.as, height: u.as }}><Attaviti r={S.atta} /></div>
        <div ref={S.linsa} className="eydlinsa" style={{ left: u.lx - lb / 2, top: u.ly - u.lh / 2, width: lb, height: u.lh, '--hj': pr(hjartaU(u.B)) } as CSSProperties} onPointerDown={nidur} onPointerMove={faera} onPointerUp={lausn} onPointerCancel={lausn}>
          <b className="heiti">Veggur safnpíplunnar</b><b className="thvag" ref={S.thvag}>Þvag</b><b className="blod">Blóð</b><b className="adh" style={{ top: pr(0.475) }}>ADH</b><b className="ald" style={{ left: pr(KJARNI.u + (KJARNI.r * 1.32) / u.B), top: pr(1 - KJARNI.v) }}>Aldósterón</b><b className="anp" style={{ left: pr(hjartaU(u.B)), top: pr(1 - HJARTA.v - HJARTA.r - 0.02) }}>ANP</b>
          <Hond /><span className="eydsvar" ref={S.svar} role="status" />
        </div>
      </div>
    </Leiksvid>
  )
}
