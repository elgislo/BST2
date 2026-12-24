import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import Aedagerdir, { AED, type Gerd } from './Aedagerdir'
import { AFANGAR, Ferdalag } from './Ferdalag'
import Haraed, { type HaraedSyn } from './Haraed'

type Ham = 'ferd' | 'aedar' | 'haraed' | 'prof'
const HEILL: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }, BYRJUN: Horn = { fra: [1.6, 4.3, 7.5], a: [0.42, 3.5, 0.4] }
const HH: Horn = { fra: [-2.5, 2.2, 21], a: [0, 0.2, 0] }
const HARAED: [HaraedSyn, string, string, string][] = [
  ['loft', 'Súrefni og koltvísýringur', 'Rauð blóðkorn og háræðar eru næstum jafnbreið, svo kornin fara í einfaldri röð. Súrefni flæðir út í vefinn og koltvísýringur inn í blóðið.', '43, 371'],
  ['vokvi', 'Vökvinn síast út og inn', 'Í fyrri hluta háræðar er blóðþrýstingur hærri en osmótískur þrýstingur blóðsins og vökvi síast út. Í seinni hlutanum snýst þetta við og vökvi fer inn aftur.', '372'],
  ['allt', 'Allt í einu', 'Um 85% vökvans sem síast út fara aftur inn í háræðina. Afgangurinn fer í sogháræðar og heitir þá vessi.', '372'],
]
const GERDIR: { id: Gerd; n: string; t: string; x: string; b: string; mm: string; horn: Horn }[] = [
  { id: 'slag', n: 'Slagæð', t: 'Slagæð', x: 'Flytur blóð frá hjartanu. Miðlagið er þykkt og teygjanlegt. Það þenst út við hvert slag og ýtir blóðinu áfram þegar hvolfin slaka á.', b: '370, 371', mm: 'um 110/70 mm Hg', horn: { fra: [-9.6, 3.2, 11], a: [-11, 0, 0] } },
  { id: 'lingur', n: 'Slagæðlingur', t: 'Slagæðlingur', x: 'Þetta er kraninn. Sléttir vöðvar þrengja hann eða víkka og ráða þannig flæði til háræðanna. Hér fellur þrýstingurinn mest.', b: '371, 374', mm: 'fellur í um 35 mm Hg', horn: { fra: [-3.6, 2.2, 10], a: [-4.4, 0, 0] } },
  { id: 'har', n: 'Háræð', t: 'Háræð', x: 'Veggurinn er aðeins æðaþel og grunnhimna. Þess vegna skiptast efni hér milli blóðs og vefja. Blóðið rennur hægt og gefur tíma til þess.', b: '371, 372', mm: '35 til 16 mm Hg', horn: { fra: [0.8, 1.6, 10.5], a: [0, 0, 0] } },
  { id: 'blingur', n: 'Bláæðlingur', t: 'Bláæðlingur', x: 'Verður til þar sem háræðar sameinast. Hann skilar blóðinu í bláæðar.', b: '373', mm: 'um 16 mm Hg og lækkar', horn: { fra: [5.4, 1.8, 10], a: [4.8, 0, 0] } },
  { id: 'blaa', n: 'Bláæð', t: 'Bláæð', x: 'Vítt hol og þunnt miðlag, en útlagið er þykkast. Þrýstingur er lágur. Lokur hindra að blóðið renni til baka.', b: '373, 375', mm: 'nálægt 0 við hjartað', horn: { fra: [10.4, 2.4, 14], a: [10.6, 0.2, 0] } },
]
const SPURN: Spurn[] = [
  { q: 'Hvaða æðar stýra helst blóðflæði til háræða?', o: ['Slagæðlingar', 'Bláæðar', 'Ósæðin', 'Bláæðlingar'], x: 'Samdráttur í vegg þeirra minnkar flæðið og hækkar blóðþrýsting.', b: '371' },
  { q: 'Hvar er blóðþrýstingur hæstur?', o: ['Í ósæð', 'Í háræðum', 'Í holæðum', 'Í bláæðlingum'], x: 'Hann lækkar jafnt og þétt eftir því sem fjær dregur vinstra hvolfi.', b: '374' },
  { q: 'Hvers vegna síast vökvi út í byrjun háræðar?', o: ['Blóðþrýstingur er hærri en osmótískur þrýstingur blóðsins', 'Osmótískur þrýstingur er hærri', 'Háræðin dregst saman', 'Vessi þrýstir á'], x: 'Um miðja háræðina snýst þetta við.', b: '372' },
  { q: 'Hvað heldur uppi osmótískum þrýstingi blóðsins?', o: ['Prótein í blóðvökva', 'Rauð blóðkorn', 'Súrefni', 'Blóðflögur'], x: 'Prótein eru næstum engin í millifrumuvökvanum.', b: '372' },
  { q: 'Hvaða tvær dælur hjálpa bláæðablóði heim?', o: ['Vöðvadæla og öndunardæla', 'Natríumdæla og kalíumdæla', 'Vinstra hvolf og milta', 'Slagæðar og háræðar'], x: 'Báðar þurfa lokur í bláæðum til að blóðið fari í rétta átt.', b: '375' },
  { q: 'Hvaða æðar í fullorðnum flytja súrefnissnautt blóð frá hjartanu?', o: ['Lungnaslagæðar', 'Lungnabláæðar', 'Kransæðar', 'Nýrnaslagæðar'], x: 'Slagæð er skilgreind eftir stefnu blóðsins, ekki súrefni.', b: '379' },
  { q: 'Hvaða breyting eykur viðnám í æðum?', o: ['Þrengri æðar', 'Þynnra blóð', 'Styttri æðar', 'Víkkun slagæðlinga'], x: 'Viðnám fer eftir vídd holsins, seigju blóðs og heildarlengd æða.', b: '374' },
  { q: 'Hvað veldur æðahnútum?', o: ['Lekar bláæðalokur', 'Of þykkt miðlag slagæða', 'Of lágt pH', 'Skortur á blóðflögum'], x: 'Blóðið rennur til baka, þrýstingurinn eykst og æðin víkkar.', b: '373' },
  { q: 'Hvað sameinast og verður portæð?', o: ['Miltisbláæð og efri hengisbláæð', 'Efri og neðri holæð', 'Lifrarslagæð og lifrarbláæð', 'Nýrnabláæðar'], x: 'Portæðin flytur næringarríkt blóð til lifrar.', b: '396' },
  { q: 'Hver er heildarrúmmál blóðs í fullorðnum?', o: ['Um 5 lítrar', 'Um 2 lítrar', 'Um 9 lítrar', 'Um 12 lítrar'], x: 'Tapist meira en 10% fellur blóðþrýstingur.', b: '374' },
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
    <><h2>Vertu blóðkorn</h2><p className="meginmal">Veldu áfangastað og rataðu þangað og heim aftur um réttar æðar.</p>{val}<p className="smatt">Meginhringrás fer um líkamann og lungnahringrás um lungun. <H b="377, 379" /></p></>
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
    <><div className="valkostir i-rod" role="group" aria-label="Æðagerð">{GERDIR.map((x, k) => <button key={x.id} type="button" aria-pressed={k === g} onClick={() => setG(k)}>{x.n}</button>)}</div>
      <h2>{G.t}</h2><p className="talning">{G.mm}</p><p className="meginmal">{G.x} <H b={G.b} /></p>
      {G.id === 'lingur' && <><label className="sleda">Þrengja<input type="range" min="0" max="1" step="0.01" value={vidd} aria-label="Vídd slagæðlings" onChange={(e) => setVidd(+e.target.value)} />Víkka</label>
        <p className="meginmal">{vidd < 0.35 ? 'Þröngur. Viðnám eykst, minna blóð kemst í háræðarnar og blóðþrýstingur hækkar.' : vidd > 0.65 ? 'Víður. Viðnám minnkar, háræðarnar fyllast og blóðþrýstingur lækkar.' : 'Dragðu sleðann og sjáðu hvað gerist í háræðunum.'}</p></>}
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
    <Leiksvid titill="Blóðrásin" heim={heim} ham={ham} hamir={[['ferd', 'Vertu blóðkorn'], ['aedar', 'Æðarnar'], ['haraed', 'Inni í háræð'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); setAf(-1) }} lykill={ham === 'ferd' ? `f${af}${i}${ferd}` : `${ham}${h}${g}`} blad={ham === 'ferd' ? ferdblad : ham === 'aedar' ? aedablad : ham === 'haraed' ? haraed : <Prof spurningar={SPURN} />}>
      {ham === 'aedar' ? <Strigi key="a" horn={G.horn} hlidrun={0.13} ljomi={0.3} lysing={`${G.t}. ${G.x}`}><Aedagerdir gerd={G.id} /></Strigi>
        : ham === 'haraed' ? <Strigi key="h" horn={HH} hlidrun={0.12} ljomi={0.3} lysing="Rauð blóðkorn fara í einfaldri röð um háræð"><Haraed syn={hh[0]} /></Strigi>
          : <Strigi key={a ? 'f' : 'b'} horn={a ? BYRJUN : HEILL} hlidrun={a ? 0.12 : 0.05} ljomi={a ? 0.35 : 0.5} lysing="Æðakerfi líkamans"><Suspense fallback={null}>{a ? <Ferdalag a={a} i={i} ferd={ferd} onKomid={() => setKomid(true)} /> : <Kroppur s={s} />}</Suspense></Strigi>}
    </Leiksvid>
  )
}
