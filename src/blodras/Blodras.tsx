import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurn'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import Aedagerdir, { AED, type Gerd } from './Aedagerdir'
import Thrystirit from './Thrystirit'
import { AFANGAR, Ferdalag } from './Ferdalag'
import Haraed, { type HaraedSyn } from './Haraed'

type Ham = 'ferd' | 'aedar' | 'haraed' | 'prof'
const HEILL: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }, BYRJUN: Horn = { fra: [1.6, 4.3, 7.5], a: [0.42, 3.5, 0.4] }
const HH: Horn = { fra: [-2.5, 2.2, 21], a: [0, 0.2, 0] }
const HARAED: [HaraedSyn, string, string, string][] = [
  ['loft', 'Súrefni og koltvísýringur', 'Háræðar eru aðeins 4 til 9 míkrómetrar að þvermáli, svo rauð blóðkorn þurfa að treðast í gegn í einfaldri röð. Veggurinn er örþunnur og súrefni og koltvísýringur eru fituleysanleg og smjúga beint gegnum frumuhimnurnar, hvert í sína áttina eftir styrkhallanum.', 'Gu 177, 179, 180'],
  ['vokvi', 'Vökvinn síast út og inn', 'Fremst í háræðinni er blóðþrýstingurinn hærri en dráttarkraftur próteinanna í blóðvökvanum, svo vökvi þrýstist út um glufur á milli frumna í veggnum. Eftir því sem líður á háræðina fellur blóðþrýstingurinn, en próteinin verða eftir inni og draga vökvann aftur inn.', 'Gu 177, 184, 185'],
  ['allt', 'Allt í einu', 'Blóðið er aðeins eina til þrjár sekúndur í háræðinni, en á þeim tíma skilar nær níu tíundu af vökvanum sem síaðist út sér aftur inn. Sá tíundi sem verður eftir fer í sogháræðar ásamt þeim próteinum sem sluppu út, og heitir þar vessi.', 'Gu 158, 185, 187'],
]
const GERDIR: { id: Gerd; n: string; t: string; x: string; b: string; mm: string; horn: Horn }[] = [
  { id: 'slag', n: 'Slagæð', t: 'Slagæð', x: 'Flytur blóð frá hjartanu undir háum þrýstingi. Sterkur og teygjanlegur veggurinn þenst út við hvert slag og jafnar flæðið á milli slaga. Þessi þrýstibylgja er púlsinn, en viðnám og teygjanleiki deyfa hana þar til hún hverfur í háræðunum.', b: 'Gu 157, 167, 170; Gr 27', mm: 'um 120/80 mm Hg', horn: { fra: [-9.6, 2.6, 12.5], a: [-11, -0.75, 0] } },
  { id: 'lingur', n: 'Slagæðlingur', t: 'Slagæðlingur', x: 'Þetta er kraninn í kerfinu. Þykkir sléttir vöðvar í veggnum geta þrengt æðina eða víkkað hana margfalt. Örlítil breyting á þvermáli ræður gríðarlegu um viðnámið, og hér fellur þrýstingurinn mest áður en blóðið nær háræðunum.', b: 'Gu 157, 163, 164', mm: 'fellur í um 35 mm Hg', horn: { fra: [-3.6, 2.2, 10], a: [-4.4, -0.6, 0] } },
  { id: 'har', n: 'Háræð', t: 'Háræð', x: 'Veggurinn er aðeins eitt lag af æðaþelsfrumum á þunnri grunnhimnu, um hálfur míkrómetri á þykkt. Háræðarnar eru svo margar að samanlagður þverskurður þeirra er gífurlegur. Þess vegna hægir blóðið á sér niður í brot úr millimetra á sekúndu og gefur tíma fyrir efnaskiptin.', b: 'Gu 158, 177', mm: '35 til 10 mm Hg', horn: { fra: [0.8, 1, 11.5], a: [0, -0.7, 0] } },
  { id: 'blingur', n: 'Bláæðlingur', t: 'Bláæðlingur', x: 'Þar sem háræðarnar sameinast taka bláæðlingarnir við. Þrýstingurinn er orðinn lágur og vöðvinn í veggnum veikari en í slagæðlingum, en samt geta þeir dregist saman og skilað blóðinu áfram í bláæðar.', b: 'Gu 157, 177; Gr 27', mm: 'um 10 mm Hg og lækkar', horn: { fra: [5.4, 1.8, 10], a: [4.8, -0.6, 0] } },
  { id: 'blaa', n: 'Bláæð', t: 'Bláæð', x: 'Holrýmið er vítt, vöðvalagið þunnt og útlagið þykkast. Yfir sextíu prósent alls blóðs eru í bláæðum hverju sinni og þær virka sem forðabúr. Þrýstingurinn er lágur, svo lokur í veggnum hindra að blóðið renni til baka.', b: 'Gu 157, 173, 175; Gr 27', mm: 'nálægt 0 við hjartað', horn: { fra: [10.4, 2.4, 14], a: [10.6, -0.6, 0] } },
]
const NONA: number[] = []
const lesaMerkt = (): string[] => { try { return JSON.parse(localStorage.getItem('ferdir') ?? '[]') } catch { return [] } }

export default function Blodras({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('ferd'), [af, setAf] = useState(-1), [i, setI] = useState(0), [ferd, setFerd] = useState(false), [rangt, setRangt] = useState(NONA), [villur, setVillur] = useState(0), [merkt, setMerkt] = useState(lesaMerkt)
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
    <><h2>Vertu blóðkorn</h2><p className="meginmal">Veldu áfangastað og rataðu þangað og heim aftur um réttar æðar.</p>{val}<p className="smatt">Meginhringrás sér öllum vefjum líkamans nema lungunum fyrir blóði, en lungnahringrás fer um lungun. <H b="Gu 157" /></p></>
  ) : lok ? (
    <><h2>Hringnum er lokað</h2><p className="meginmal">{villur === 0 ? 'Þú rataðir alla leið án þess að villast.' : `Þú villtist ${villur} sinnum.`} Leiðin:</p><p className="smatt">{a.leggir.map((x) => x.n).join(' → ')}</p>{val}</>
  ) : (
    <><p className="talning">{a.n}, {i + 1} / {a.leggir.length}</p>
      {ferd ? <><h2>{leggur.n}</h2><p className="meginmal">{leggur.x} <H b={leggur.b} /></p>{leggur.haraed && komid && <p className="meginmal">{leggur.haraed}</p>}
        <div className="takkar"><button type="button" className="adal" disabled={!komid} onClick={() => { setI(i + 1); setFerd(false); setKomid(false); setRangt(NONA) }}>{komid ? 'Áfram' : 'Á leiðinni'}</button></div></>
        : <><h2>{leggur.q}</h2><div className="valkostir">{kostir.map(([, x, k]) => <button key={x} type="button" disabled={rangt.includes(k)} className={rangt.includes(k) ? 'svar-rangt' : ''} onClick={() => { if (k === 0) { setKomid(false); setFerd(true) } else { setRangt([...rangt, k]); setVillur(villur + 1) } }}>{x}</button>)}</div>
          {rangt.length > 0 && <p className="domur rangt">Þar er lokað. Reyndu aðra leið.</p>}</>}
      <div className="takkar"><button type="button" onClick={() => setAf(-1)}>Hætta</button></div></>
  )
  const aedablad = (
    <><div className="valkostir i-rod aedaval" role="group" aria-label="Æðagerð">{GERDIR.map((x, k) => <button key={x.id} type="button" aria-pressed={k === g} onClick={() => setG(k)}>{x.n}</button>)}</div>
      <h2>{G.t}</h2><p className="talning">{G.mm}</p><p className="meginmal">{G.x} <H b={G.b} /></p>
      {(G.id === 'slag' || G.id === 'lingur' || G.id === 'har') && <><label className="sleda">Þrengja<input type="range" min="0" max="1" step="0.01" value={vidd} aria-label="Vídd slagæðlings" onChange={(e) => setVidd(+e.target.value)} />Víkka</label>
        <p className="meginmal">{vidd < 0.35 ? 'Slagæðlingurinn er þröngur. Viðnámið vex í fjórða veldi þegar æðin þrengist, þrýstingurinn safnast upp í slagæðunum og minna blóð kemst í háræðarnar.' : vidd > 0.65 ? 'Slagæðlingurinn er víður. Viðnámið fellur skarpt, blóðþrýstingurinn í slagæðunum lækkar og háræðarnar fyllast.' : 'Þrengdu slagæðlinginn og sjáðu hvernig þrýstingurinn breytist báðum megin við hann.'} <H b="Gu 157, 163, 164" /></p></>}
      {G.id === 'blaa' && <div className="takkar"><button type="button" className="adal" onClick={() => { AED.dael = 1 }}>Spenna vöðvann</button></div>}
      {G.id === 'har' && <div className="takkar"><button type="button" onClick={() => setHam('haraed')}>Fara inn í háræð</button></div>}</>
  )
  const haraed = (
    <><p className="talning">{h + 1} / {HARAED.length}</p><h2>{hh[1]}</h2><p className="meginmal">{hh[2]} <H b={hh[3]} /></p>
      <ul className="lykill">
        {hh[0] !== 'vokvi' && <><li><i style={{ background: '#ff4038' }} />Súrefni</li><li><i style={{ background: '#8ea2c9' }} />Koltvísýringur</li></>}
        {hh[0] !== 'loft' && <><li><i style={{ background: '#49c6ff' }} />Vökvi</li><li><i style={{ background: '#7fe0b0' }} />Vessi</li></>}
      </ul>
      <div className="takkar"><button type="button" className="adal" onClick={() => setH((h + 1) % HARAED.length)}>{h === HARAED.length - 1 ? 'Aftur á byrjun' : 'Áfram'}</button></div>
      <p className="smatt">Sameindir eru ekki í réttum stærðarhlutföllum.</p></>
  )
  return (
    <Leiksvid titill="Blóðrásin" heim={heim} ham={ham} hamir={[['ferd', 'Vertu blóðkorn'], ['aedar', 'Æðarnar'], ['haraed', 'Inni í háræð'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); setAf(-1) }} lykill={ham === 'ferd' ? `f${af}${i}${ferd}` : `${ham}${h}${g}`} blad={ham === 'ferd' ? ferdblad : ham === 'aedar' ? aedablad : ham === 'haraed' ? haraed : <Prof spurningar={SPURN} />} nidri={ham === 'aedar' && <Thrystirit gerd={G.id} onVelja={(x) => setG(GERDIR.findIndex((y) => y.id === x))} />}>
      {ham === 'aedar' ? <Strigi key="a" horn={G.horn} hlidrun={0.13} ljomi={0.3} lysing={`${G.t}. ${G.x}`}><Aedagerdir gerd={G.id} /></Strigi>
        : ham === 'haraed' ? <Strigi key="h" horn={HH} hlidrun={0.12} ljomi={0.3} lysing="Rauð blóðkorn fara í einfaldri röð um háræð"><Haraed syn={hh[0]} /></Strigi>
          : <Strigi key={a ? 'f' : 'b'} horn={a ? BYRJUN : HEILL} hlidrun={a ? 0.12 : 0.05} ljomi={a ? 0.35 : 0.5} lysing="Æðakerfi líkamans"><Suspense fallback={null}>{a ? <Ferdalag a={a} i={i} ferd={ferd} onKomid={() => setKomid(true)} /> : <Kroppur s={s} />}</Suspense></Strigi>}
    </Leiksvid>
  )
}
