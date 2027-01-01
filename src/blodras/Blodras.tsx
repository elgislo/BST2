import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurn'
import { MJO, useKynning, type Hluti } from '../liffaerin/Kynning'
import { Merki } from '../svid/Merki'
import LEIDIR from '../data/leidir.json'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import Aedagerdir, { AED, type Gerd } from './Aedagerdir'
import Thrystirit from './Thrystirit'
import { AFANGAR, Ferdalag } from './Ferdalag'
import Haraed, { type HaraedSyn } from './Haraed'

type Ham = 'heild' | 'ferd' | 'aedar' | 'haraed' | 'prof'
export const HEILL: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }, BYRJUN: Horn = { fra: [1.6, 4.3, 7.5], a: [0.42, 3.5, 0.4] }
export const HH: Horn = { fra: [-2.5, 2.2, 21], a: [0, 0.2, 0] }
export const HARAED: [HaraedSyn, string, string, string, string[]?][] = [
  ['loft', 'Súrefni og koltvísýringur', 'Háræðar eru aðeins 4 til 9 míkrómetrar að þvermáli, svo rauð blóðkorn þurfa að treðast í gegn í einfaldri röð. Veggurinn er örþunnur og súrefni og koltvísýringur eru fituleysanleg og smjúga beint gegnum frumuhimnurnar, hvert í sína áttina eftir styrkfallandanum.', 'Gu 177, 179, 180'],
  ['vokvi', 'Vökvinn síast út og fer í sogæðarnar', 'Blóðþrýstingurinn ýtir vökva út um glufur á milli frumna í veggnum. Það gerist eftir allri háræðinni en mest fremst, því þar er þrýstingurinn hæstur. Próteinin í blóðinu hægja á vökvanum en draga hann yfirleitt ekki aftur inn. Sogæðarnar skila honum í blóðið. Geri þær það ekki safnast hann fyrir í vefnum og hann bólgnar.', 'Gu 177, 184, 187', ['woodcock12', 'michel04']],
  ['allt', 'Allt í einu', 'Blóðið er aðeins eina til þrjár sekúndur í háræðinni, en á þeim tíma skiptir það um lofttegundir og missir dálítinn vökva. Vökvinn fer í sogháræðar ásamt þeim próteinum sem sluppu út, og heitir þar vessi.', 'Gu 158, 187', ['woodcock12', 'michel04']],
]
export const GERDIR: { id: Gerd; n: string; t: string; x: string; b: string; mm: string; horn: Horn }[] = [
  { id: 'slag', n: 'Slagæð', t: 'Slagæð', x: 'Flytur blóð frá hjartanu undir háum þrýstingi. Sterkur og teygjanlegur veggurinn þenst út við hvert slag og jafnar flæðið á milli slaga. Þessi þrýstibylgja er púlsinn, en viðnám og teygjanleiki deyfa hana þar til hún hverfur í háræðunum.', b: 'Gu 157, 167, 170; Gr 27', mm: 'um 120/80 mm Hg', horn: { fra: [-9.6, 2.6, 12.5], a: [-11, -0.75, 0] } },
  { id: 'lingur', n: 'Slagæðlingur', t: 'Slagæðlingur', x: 'Þetta er kraninn í kerfinu. Þykkir sléttir vöðvar í veggnum geta þrengt æðina eða víkkað hana margfalt. Örlítil breyting á þvermáli ræður gríðarlegu um viðnámið, og hér fellur þrýstingurinn mest áður en blóðið nær háræðunum.', b: 'Gu 157, 163, 164', mm: 'fellur í um 35 mm Hg', horn: { fra: [-3.6, 2.2, 10], a: [-4.4, -0.6, 0] } },
  { id: 'har', n: 'Háræð', t: 'Háræð', x: 'Veggurinn er aðeins eitt lag af æðaþelsfrumum á þunnri grunnhimnu, um hálfur míkrómetri á þykkt. Háræðarnar eru svo margar að samanlagður þverskurður þeirra er gífurlegur. Þess vegna hægir blóðið á sér niður í brot úr millimetra á sekúndu og gefur tíma fyrir efnaskiptin.', b: 'Gu 158, 177', mm: '35 til 10 mm Hg', horn: { fra: [0.8, 1, 11.5], a: [0, -0.7, 0] } },
  { id: 'blingur', n: 'Bláæðlingur', t: 'Bláæðlingur', x: 'Þar sem háræðarnar sameinast taka bláæðlingarnir við. Þrýstingurinn er orðinn lágur og vöðvinn í veggnum veikari en í slagæðlingum, en samt geta þeir dregist saman og skilað blóðinu áfram í bláæðar.', b: 'Gu 157, 177; Gr 27', mm: 'um 10 mm Hg og lækkar', horn: { fra: [5.4, 1.8, 10], a: [4.8, -0.6, 0] } },
  { id: 'blaa', n: 'Bláæð', t: 'Bláæð', x: 'Holrýmið er vítt, vöðvalagið þunnt og útlagið þykkast. Yfir sextíu prósent alls blóðs eru í bláæðum hverju sinni og þær virka sem forðabúr. Þrýstingurinn er lágur, svo lokur í veggnum hindra að blóðið renni til baka.', b: 'Gu 157, 173, 175; Gr 27', mm: 'nálægt 0 við hjartað', horn: { fra: [10.4, 2.4, 14], a: [10.6, -0.6, 0] } },
]
const NONA: number[] = []
export const lesaMerkt = (): string[] => { try { return JSON.parse(localStorage.getItem('ferdir') ?? '[]') } catch { return [] } }

const aSlagaed = LEIDIR.slag.fotv[Math.round(LEIDIR.slag.fotv.length * 0.55)] as [number, number, number], aBlaaed = LEIDIR.blaa.foth[Math.round(LEIDIR.blaa.foth.length * 0.2)] as [number, number, number], ihendi = LEIDIR.blaa.handv[0] as [number, number, number]
export const KYN: Hluti[] = [
  { id: 'hjarta', n: 'Hjartað', la: 'Cor', x: 'Dælan sem heldur blóðinu á hreyfingu. Það fer allan hringinn á um það bil mínútu í hvíld en allt að sex sinnum á mínútu í mikilli áreynslu, því þá þurfa vöðvarnir meira súrefni.', b: 'Gu 4', p: [0.35, 3.75, 0.5], hl: 130 },
  { id: 'slag', n: 'Slagæðar', la: 'Arteriae', x: 'Flytja blóðið frá hjartanu út í vefina. Þrýstingurinn er hár og blóðið fer hratt, svo veggurinn er sterkur.', b: 'Gu 157', p: aSlagaed, hl: 120 },
  { id: 'har', n: 'Háræðar', la: 'Vasa capillaria', x: 'Örþunnar æðar sem tengja slagæðar og bláæðar, svo smáar að þær sjást ekki hér. Aðeins í þeim komast súrefni og næring út til frumnanna og úrgangur inn í blóðið. Nær engin fruma er lengra en 50 míkrómetra frá háræð.', b: 'Gu 5, 157', p: ihendi, hl: 100 },
  { id: 'blaa', n: 'Bláæðar', la: 'Venae', x: 'Flytja blóðið aftur til hjartans undir lágum þrýstingi og geyma meira en helming alls blóðs. Þær geta dregist saman og skilað hluta af forðanum þegar líkaminn þarf á því að halda.', b: 'Gu 157', p: aBlaaed, hl: -120 },
  { id: 'lungna', n: 'Lungnahringrás', s: 'Lungun', la: 'Circulatio pulmonalis', x: 'Hægra hvolfið sendir blóðið til lungnanna. Þar losnar það við koltvísýring og sækir nýtt súrefni áður en vinstra hvolfið dælir því út um líkamann.', b: 'Gu 5, 101, 157', p: [-0.75, 4.35, 0.2], hl: -130 },
]
export const AEDASYN: Record<string, string[]> = { slag: ['slagaedar'], blaa: ['blaaedar'], lungna: ['lungnaslagaedar', 'lungnablaaedar'] }

export default function Blodras({ heim }: { heim: () => void }) {
  const kyn = useKynning(KYN, { n: 'Blóðið fer í lokaðan hring', allt: 'Allt', texti: <><Mal>Hjartað dælir blóðinu út um slagæðar og það kemur aftur um bláæðar. Á leiðinni færir það frumunum súrefni, næringu og hormón og tekur við úrgangi. <H b="Gu 157" /></Mal><Mal>Þetta má ekki stöðvast, því frumurnar eiga nær engan forða af súrefni. Fái heilinn ekkert blóð missir fólk meðvitund á fáeinum sekúndum. <H b="Gu 149, 557" /></Mal></> })
  const ks: KroppStada = useMemo(() => ({ birta: (n) => (n === 'hjarta' ? (kyn.valid && kyn.valid !== 'hjarta' ? 0.25 : 1) : 0), valid: [], merki: false, vagga: false, aed: (n) => (!kyn.valid || kyn.valid === 'har' ? [0.95, 1] : AEDASYN[kyn.valid]?.includes(n) ? [1, 1] : [0.12, 0]) }), [kyn.valid])
  const [ham, setHam] = useState<Ham>('heild'), [af, setAf] = useState(-1), [i, setI] = useState(0), [ferd, setFerd] = useState(false), [rangt, setRangt] = useState(NONA), [villur, setVillur] = useState(0), [merkt, setMerkt] = useState(lesaMerkt)
  const [h, setH] = useState(0), [g, setG] = useState(0), [vidd, setVidd] = useState(0.5)
  const a = AFANGAR[af], leggur = a?.leggir[i], lok = !!a && i >= a.leggir.length
  const s: KroppStada = useMemo(() => ({ birta: (n) => (n === 'hjarta' ? 1 : 0), valid: [], aed: () => [0.95, 1], vagga: true }), [])
  const kostir = useMemo(() => (leggur ? leggur.o.map((x, k) => [Math.random(), x, k] as const).sort((p, q) => p[0] - q[0]) : []), [leggur])
  const byrja = (k: number) => { setAf(k); setI(0); setFerd(false); setRangt(NONA); setVillur(0) }
  useEffect(() => { if (lok && a && !merkt.includes(a.id)) { const n = [...merkt, a.id]; setMerkt(n); try { localStorage.setItem('ferdir', JSON.stringify(n)) } catch { /* vistun ekki leyfð */ } } }, [lok])
  const [komid, setKomid] = useState(false)
  useEffect(() => { AED.vidd = vidd }, [vidd])
  const hh = HARAED[h], G = GERDIR[g]
  const val = <div className="valkostir i-rod">{AFANGAR.map((x, k) => <button key={x.id} type="button" onClick={() => byrja(k)}>{merkt.includes(x.id) ? '✓ ' : ''}{x.n}</button>)}</div>
  const ferdblad = !a ? (
    <><h2>Vertu blóðkorn</h2><Mal>Eitt blóðkorn þarf að komast frá hjartanu, skila súrefninu á réttum stað og rata heim aftur. Veldu áfangastað og finndu leiðina.</Mal>{val}<Mal className="smatt">Meginhringrás sér öllum vefjum líkamans nema lungunum fyrir blóði, en lungnahringrás fer um lungun. <H b="Gu 157" /></Mal></>
  ) : lok ? (
    <><h2>Hringnum er lokað</h2><Mal>{villur === 0 ? 'Þú rataðir alla leið án þess að villast.' : `Þú villtist ${villur} sinnum.`} Leiðin:</Mal><Mal className="smatt">{a.leggir.map((x) => x.n).join(' → ')}</Mal>{val}</>
  ) : (
    <><p className="talning">{a.n}, {i + 1} / {a.leggir.length}</p>
      {ferd ? <><h2>{leggur.n}</h2><Mal>{leggur.x} <H b={leggur.b} /></Mal>{leggur.haraed && komid && <Mal>{leggur.haraed}</Mal>}
        <div className="takkar"><button type="button" className="adal" disabled={!komid} onClick={() => { setI(i + 1); setFerd(false); setKomid(false); setRangt(NONA) }}>{komid ? 'Áfram' : 'Á leiðinni'}</button></div></>
        : <><h2>{leggur.q}</h2><div className="valkostir">{kostir.map(([, x, k]) => <button key={x} type="button" disabled={rangt.includes(k)} className={rangt.includes(k) ? 'svar-rangt' : ''} onClick={() => { if (k === 0) { setKomid(false); setFerd(true) } else { setRangt([...rangt, k]); setVillur(villur + 1) } }}>{x}</button>)}</div>
          {rangt.length > 0 && <p className="domur rangt">Þar er lokað. Reyndu aðra leið.</p>}</>}
      <div className="takkar"><button type="button" onClick={() => setAf(-1)}>Hætta</button></div></>
  )
  const aedablad = (
    <><Mal className="smatt">Blóðið þarf að komast hratt út í vefina en fara svo hægt um örþunnar háræðar. Æðarnar breytast því á leiðinni. <H b="Gu 157, 158" /></Mal><div className="valkostir i-rod aedaval" role="group" aria-label="Æðagerð">{GERDIR.map((x, k) => <button key={x.id} type="button" aria-pressed={k === g} onClick={() => setG(k)}>{x.n}</button>)}</div>
      <h2>{G.t}</h2><p className="talning">{G.mm}</p><Mal>{G.x} <H b={G.b} /></Mal>
      {(G.id === 'slag' || G.id === 'lingur' || G.id === 'har') && <><label className="sleda">Þrengja<input type="range" min="0" max="1" step="0.01" value={vidd} aria-label="Vídd slagæðlings" onChange={(e) => setVidd(+e.target.value)} />Víkka</label>
        <Mal>{vidd < 0.35 ? 'Slagæðlingurinn er þröngur. Viðnámið vex í fjórða veldi þegar æðin þrengist, þrýstingurinn safnast upp í slagæðunum og minna blóð kemst í háræðarnar.' : vidd > 0.65 ? 'Slagæðlingurinn er víður. Viðnámið fellur skarpt, blóðþrýstingurinn í slagæðunum lækkar og háræðarnar fyllast.' : 'Þrengdu slagæðlinginn og sjáðu hvernig þrýstingurinn breytist báðum megin við hann.'} <H b="Gu 157, 163, 164" /></Mal></>}
      {G.id === 'blaa' && <div className="takkar"><button type="button" className="adal" onClick={() => { AED.dael = 1 }}>Spenna vöðvann</button></div>}
      {G.id === 'har' && <div className="takkar"><button type="button" onClick={() => setHam('haraed')}>Fara inn í háræð</button></div>}</>
  )
  const haraed = (
    <>{h === 0 && <Mal className="smatt">Allt hitt í blóðrásinni er til þess gert að koma blóðinu hingað. Aðeins í háræðum skilar það súrefni og næringu og tekur við úrgangi. <H b="Gu 157, 177" /></Mal>}<p className="talning">{h + 1} / {HARAED.length}</p><h2>{hh[1]}</h2><Mal>{hh[2]} <H b={hh[3]} r={hh[4]} /></Mal>{hh[0] === 'vokvi' && <Mal className="smatt">Eldri skýring er að blóðið dragi mest af vökvanum aftur inn aftast í háræðinni. Tortora segir að það séu um 85%. <H b="372" /></Mal>}
      <ul className="lykill">
        {hh[0] !== 'vokvi' && <><li><i style={{ background: '#ff4038' }} />Súrefni</li><li><i style={{ background: '#8ea2c9' }} />Koltvísýringur</li></>}
        {hh[0] !== 'loft' && <><li><i style={{ background: '#49c6ff' }} />Vökvi</li><li><i style={{ background: '#7fe0b0' }} />Vessi</li></>}
      </ul>
      <div className="takkar"><button type="button" className="adal" onClick={() => setH((h + 1) % HARAED.length)}>{h === HARAED.length - 1 ? 'Aftur á byrjun' : 'Áfram'}</button></div>
      <Mal className="smatt">Sameindir eru ekki í réttum stærðarhlutföllum.</Mal></>
  )
  return (
    <Leiksvid titill="Blóðrásin" heim={heim} ham={ham} hamir={[['heild', 'Æðakerfið'], ['ferd', 'Vertu blóðkorn'], ['aedar', 'Æðarnar'], ['haraed', 'Inni í háræð'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); setAf(-1); kyn.nulla() }} lykill={ham === 'heild' ? kyn.lykill : ham === 'ferd' ? `f${af}${i}${ferd}` : `${ham}${h}${g}`} blad={ham === 'heild' ? kyn.blad : ham === 'ferd' ? ferdblad : ham === 'aedar' ? aedablad : ham === 'haraed' ? haraed : <Prof spurningar={SPURN} />} nidri={ham === 'aedar' && <Thrystirit gerd={G.id} onVelja={(x) => setG(GERDIR.findIndex((y) => y.id === x))} />}>
      {ham === 'heild' ? <Strigi key="k" horn={HEILL} hlidrun={0.08} ljomi={0.5} lysing="Hjartað og æðarnar í öllum líkamanum"><Suspense fallback={null}><Kroppur s={ks} onVelja={kyn.smella} />{KYN.filter((x) => kyn.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kyn.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kyn.smella(x.id)} />)}</Suspense></Strigi>
        : ham === 'aedar' ? <Strigi key="a" horn={G.horn} hlidrun={0.13} ljomi={0.3} lysing={`${G.t}. ${G.x}`}><Aedagerdir gerd={G.id} /></Strigi>
        : ham === 'haraed' ? <Strigi key="h" horn={HH} hlidrun={0.12} ljomi={0.3} lysing="Rauð blóðkorn fara í einfaldri röð um háræð"><Haraed syn={hh[0]} /></Strigi>
          : <Strigi key={a ? 'f' : 'b'} horn={a ? BYRJUN : HEILL} hlidrun={a ? 0.12 : 0.05} ljomi={a ? 0.35 : 0.5} lysing="Æðakerfi líkamans"><Suspense fallback={null}>{a ? <Ferdalag a={a} i={i} ferd={ferd} onKomid={() => setKomid(true)} /> : <Kroppur s={s} />}</Suspense></Strigi>}
    </Leiksvid>
  )
}
