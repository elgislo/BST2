/** Flipinn Skynjunin. Undirsíður: kortid (líkamskortið í skynberkinum og fígúran í réttum hlutföllum)
 * og punktarnir (tveggja punkta prófið með nemum, berki og hliðarhömlun).
 * Gögnin og reikningurinn eru í skyn.ts. */
import { Suspense, useMemo, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Kortsena } from './Kortid'
import { Punktasena } from './Punktarnir'
import { SVAEDI, STADIR, tveir, virkni, type Hluti, type Stadur } from './skyn'
import { Kafa } from './Kafa'

type Undir = 'kortid' | 'punktarnir'
const UNDIR: [Undir, string][] = [['kortid', 'Kortið'], ['punktarnir', 'Tveir punktar']]
const tala = (x: number, n = 0) => x.toFixed(n).replace('.', ',')

/* ---------- Kortið ---------- */
const KORTTEXTI: Record<Hluti, ReactNode> = {
  taer: <>Tærnar og kynfærin eru innst, niðri á innhlið hvelsins þar sem fremri heilaslagæðin nærir börkinn. Svæðið er lítið þótt húðin sé það ekki. <H b="Gu 576; Gr 882" /></>,
  fotur: <>Fóturinn og fótleggurinn liggja efst á hvelinu og niður á innhliðina. Þess vegna lamast og dofnar fóturinn frekar en höndin þegar fremri heilaslagæðin stíflast. <H b="Gu 576; Gr 882" /></>,
  bolur: <>Bolurinn fær lítið svæði miðað við flatarmál sitt. Nemarnir eru fáir og dreifðir, og þess vegna greinir húðin á bakinu ekki tvo punkta nálægt hvorn öðrum. <H b="Gu 576, 578" /></>,
  haals: <>Háls, hnakki og öxl liggja á milli bolsins og handleggsins á kortinu, í sömu röð og á líkamanum sjálfum. <H b="Gu 576" /></>,
  handleggur: <>Upphandleggur, olnbogi, framhandleggur og úlnliður raðast í röð niður eftir ræmunni og taka hvert um sig lítið pláss. <H b="Gu 576" /></>,
  hond: <>Höndin fær stórt svæði og þumallinn mest af fingrunum. Hver fingur á sinn reit í röð. Þetta er ástæðan fyrir því að fingurgómur greinir tvo punkta sem eru aðeins einn til tveir millimetrar á milli. <H b="Gu 576, 578" /></>,
  andlit: <>Andlitið, nefið og augað taka stórt svæði, næststærst á eftir vörunum. Höfuðið er yst á hliðinni, þar sem miðheilaslagæðin nærir börkinn. <H b="Gu 576; Gr 882" /></>,
  varir: <>Varirnar fá mesta plássið af öllum líkamshlutum. Það er ekki af því að þær séu stórar heldur af því að nemarnir í þeim eru svo margir. <H b="Gu 576" /></>,
  munnur: <>Tungan, tennurnar, gómurinn og kokið eru neðst á ræmunni, næst hliðarskorunni. Boðin þaðan koma með þrenndartauginni en ekki úr mænunni. <H b="Gu 574, 576" /></>,
}
const KORTKAFA: [string, ReactNode][] = [
  ['Af hverju eru varirnar stærstar á kortinu?', <>Af því að stærð svæðisins fer eftir fjölda nemanna, ekki eftir stærð líkamshlutans. Varirnar og þumallinn eru þéttsettir sérhæfðum taugaendum, en í húðinni á bolnum eru þeir fáir. <H b="Gu 576" /></>],
  ['Hvaða leið fór boðið hingað?', <>Frá nemanum upp mænuna, yfir á hina hliðina í mænukylfunni, þaðan upp í stúkuna og loks í þessa ræmu. Þess vegna fær hvert hvel boð frá hinni hlið líkamans. Leiðina sjálfa má skoða í <a href="#/maena/brautir">Mænan og taugarnar</a>. <H b="Gu 574, 576" /></>],
  ['Er kortið bara eitt?', <>Nei, þau eru tvö. Þetta er skynsvæði I, sem er miklu stærra og skýrara. Skynsvæði II liggur neðar og þar er skipanin óljós: andlitið framarlega, armarnir í miðju og fæturnir aftast. <H b="Gu 575" /></>],
  ['Hvernig er börkurinn skipulagður undir yfirborðinu?', <>Í lóðréttum súlum sem ganga gegnum öll sex lögin. Hver súla er 0,3 til 0,5 millimetrar í þvermál með um tíu þúsund frumum, og hver þeirra svarar einni gerð skyns frá einum bletti: sumar liðaskyni, aðrar hárum, aðrar þrýstingi. <H b="Gu 577" /></>],
  ['Hvað tapast ef þetta svæði eyðileggst?', <>Nákvæm staðsetning, mat á þrýstingi, mat á þyngd, þekking á lögun hluta í hendi og tilfinning fyrir áferð. Gróf staðsetning helst, og sársauki og hiti finnast áfram en illa staðsettir. <H b="Gu 577" /></>],
  ['Hvað gerir svæðið þar fyrir aftan?', <>Það er tengslasvæðið. Þangað koma boð frá kortinu, frá stúkunni og líka frá sjón og heyrn, og þar er lagt saman í heila mynd af hlutnum sem haldið er á. Rafertingu þar hefur fylgt að fólk finnur hlut sem er ekki til staðar. <H b="Gu 577" /></>],
]
function useKortid() {
  const [valid, setValid] = useState<Hluti | null>(null)
  const velja = (h: Hluti) => setValid((v) => (v === h ? null : h))
  const blad = <>
    <h2>{valid ? SVAEDI.find((s) => s.id === valid)!.n : 'Líkaminn á korti í berkinum'}</h2>
    <Mal>{valid ? KORTTEXTI[valid]
      : <>Aftan við miðskoruna liggur ræma þar sem allur líkaminn er teiknaður upp í röð: tærnar innst við miðlínuna og kokið yst niðri. Stærð hvers svæðis fer eftir fjölda nemanna í líkamshlutanum, ekki eftir stærð hans. Fígúran við hliðina er dregin í sömu hlutföllum. Smelltu á lit eða líkamshluta. <H b="Gu 576" /></>}</Mal>
    <Takkar merki="Líkamshluti" kostir={SVAEDI.map((s) => [s.id, s.n] as [Hluti, string])} gildi={valid} velja={velja} />
    <Mal className="smatt">Hlutföllin eru dregin eftir korti Penfields hjá Guyton og eru skýringarmynd, ekki mæling.</Mal>
    <Kafa sp={KORTKAFA} />
  </>
  return { blad, valid, velja }
}

/* ---------- Tveggja punkta prófið ---------- */
const PUNKTAKAFA: [string, ReactNode][] = [
  ['Af hverju er munurinn svona mikill?', <>Af því að nemarnir eru misþéttir. Á fingurgómi duga einn til tveir millimetrar, en á baki þarf oftast þrjá til sjö sentimetra. Hvert svæði á líkamanum sendir í sinn reit í berkinum, og því fleiri nemar því stærri reitur. <H b="Gu 576, 578" /></>],
  ['Hvað er hliðarhömlun?', <>Þegar ein taugafruma er vakin sendir hún um leið hemjandi boð til hliðanna. Þannig hindrar hún að virknin leki út til nágrannanna og dalurinn milli toppanna tveggja dýpkar. Andstæðan skerpist og það verður auðveldara að greina tvo punkta. <H b="Gu 578" /></>],
  ['Hvar gerist hliðarhömlunin?', <>Á hverri einustu stöð á leiðinni: í kjörnunum í mænukylfunni, í stúkunni og í berkinum sjálfum. <H b="Gu 578" /></>],
  ['Hvað segir myndin ekki?', <>Hún sýnir tvo toppa og hvernig þeir renna saman, en virkniferlarnir eru reiknaðir til skýringar en ekki mældir. Mörkin eru stillt þannig að þau lendi á bilunum sem Guyton gefur. <H b="Gu 578" /></>],
  ['Er þetta notað í skoðun?', <>Já, tveggja punkta prófið er gamalt og einfalt próf á því hvort skynleiðin frá húðinni og kortið í berkinum séu heil. Hver staður á líkamanum hefur sitt eigið viðmið. <H b="Gu 578" /></>],
]
function usePunktar() {
  const [stadur, setStadur] = useState<Stadur>('fingur')
  const [hlidar, setHlidar] = useState(true)
  const [d, setD] = useState<Record<Stadur, number>>({ fingur: 4, bak: 60 })
  const s = STADIR[stadur], fj = d[stadur]
  const tveirNu = tveir(fj, s.breidd, hlidar)
  const blad = <>
    <h2>{tveirNu ? 'Tveir punktar' : 'Finnst sem einn punktur'}</h2>
    <Mal>{tveirNu
      ? <>Tveir aðskildir toppar vakna í berkinum með dal á milli, og þá verða punktarnir tveir. Á {s.ef} þarf {s.mork[0]} til {s.mork[1]} millimetra á milli nálanna til þess. <H b="Gu 578" /></>
      : <>Toppar nálanna tveggja skarast svo mikið að þeir renna saman í einn. Berkinum berst ein bunga og þá finnst ein snerting, hversu vel sem reynt er. Dragðu nálarnar sundur. <H b="Gu 578" /></>}</Mal>
    <Ferill stadur={stadur} fjarlaegd={fj} hlidar={hlidar} />
    <p className="domur" role="status">Bil milli nálanna {tala(fj)} mm · {tveirNu ? 'tveir punktar finnast' : 'finnst sem einn'}</p>
    <Sledi n="Bil milli nálanna" v={fj} set={(v) => setD((x) => ({ ...x, [stadur]: v }))} min={0} max={stadur === 'fingur' ? 10 : 100} step={stadur === 'fingur' ? 0.2 : 1} gildi={`${tala(fj, stadur === 'fingur' ? 1 : 0)} mm`} />
    <Takkar merki="Staður" kostir={[['fingur', 'Fingurgómur'], ['bak', 'Bak']]} gildi={stadur} velja={setStadur} />
    <Takkar merki="Hliðarhömlun" kostir={[['a', 'Á'], ['af', 'Af']]} gildi={hlidar ? 'a' : 'af'} velja={(k) => setHlidar(k === 'a')} />
    <Mal className="smatt">Nemarnir í húðinni eru sýndir strjálli en þeir eru og ferlarnir eru reiknaðir til skýringar.</Mal>
    <Kafa sp={PUNKTAKAFA} />
  </>
  return { blad, stadur, fjarlaegd: fj, hlidar }
}

/** Virknin í berkinum: tveir toppar sem renna saman þegar nálarnar nálgast. */
function Ferill({ stadur, fjarlaegd, hlidar }: { stadur: Stadur; fjarlaegd: number; hlidar: boolean }) {
  const B = 320, H = 96, b = STADIR[stadur].breidd, sv = stadur === 'fingur' ? 7 : 80
  const x = (q: number) => B / 2 + (q / sv) * (B / 2 - 14), y = (v: number) => H - 14 - (v / 2) * (H - 26)
  const slod = useMemo(() => {
    let d = ''
    for (let i = 0; i <= 120; i++) { const q = (i / 120 - 0.5) * 2 * sv; d += `${i ? 'L' : 'M'}${x(q).toFixed(1)} ${y(virkni(q, fjarlaegd, b, hlidar)).toFixed(1)}` }
    return d
  }, [fjarlaegd, b, hlidar, sv])
  return <svg className="flaedirit" viewBox={`0 0 ${B} ${H}`} role="img" aria-label="Virknin í berkinum">
    <line x1={10} y1={H - 14} x2={B - 10} y2={H - 14} stroke="currentColor" strokeWidth={1} opacity={0.45} />
    {[-1, 1].map((h) => <line key={h} x1={x((h * fjarlaegd) / 2)} y1={H - 14} x2={x((h * fjarlaegd) / 2)} y2={12} stroke="#cfd8e8" strokeWidth={1} opacity={0.5} strokeDasharray="3 3" />)}
    <path d={slod} fill="none" stroke="#ff7a4a" strokeWidth={2.2} />
  </svg>
}

/* ---------- Flipinn ---------- */
const HORN_KORT: Horn = MJO ? { fra: [6.6, 1.8, 3.9], a: [0.42, 0.02, 0.04] } : { fra: [5.6, 1.6, 3.3], a: [0.42, 0.02, 0.04] }
const HORN_PUNKT: Horn = MJO ? { fra: [0.2, 0.9, 22], a: [0, 2.15, 0] } : { fra: [0.3, 1.1, 19], a: [0, 1.45, 0] }
const LYSING: Record<Undir, string> = {
  kortid: 'Líkamskortið á skynberkinum og fígúra þar sem hver hluti er í hlutfalli við svæðið sitt',
  punktarnir: 'Tvær nálar á húð, nemarnir undir þeim og virknin sem þær vekja í berkinum',
}

export default function Skynjunin({ ramma }: { ramma: Rammi }) {
  const [undir, setUndir] = useState<Undir>(() => undirslod(['kortid', 'punktarnir'] as const, 'kortid'))
  const K = useKortid(), P = usePunktar()
  const blad = <><Takkar merki="Sýn" kostir={UNDIR} gildi={undir} velja={(u) => { setUndir(u); location.hash = `/heilinn/skynjun/${u}` }} />{undir === 'kortid' ? K.blad : P.blad}</>
  return <Leiksvid {...ramma} lykill={undir} blad={blad}>
    {undir === 'kortid'
      ? <Strigi key="k" horn={HORN_KORT} hlidrun={0.12} ljomi={0.3} min={1.5} max={14} lysing={LYSING.kortid}><Suspense fallback={null}>
        <group position={[0, -7, 0.08]}><Kortsena valid={K.valid} onVelja={K.velja} /></group>
      </Suspense></Strigi>
      : <Strigi key="p" horn={HORN_PUNKT} hlidrun={0.1} ljomi={0.32} min={3} max={22} lysing={LYSING.punktarnir}><Suspense fallback={null}>
        <group position={[0, -1.4, 0]}><Punktasena stadur={P.stadur} fjarlaegd={P.fjarlaegd} hlidar={P.hlidar} /></group>
      </Suspense></Strigi>}
  </Leiksvid>
}
