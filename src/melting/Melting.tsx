import { bida } from '../svid/hradi'
import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Takkar } from '../lifur/efni'
import { SPURN } from './spurn'
import { EFNI, FAERI, Liffaerakort, Maltid, type Matur, type Stod } from './MaltidSena'
import { Staekkun } from './Sameind'

type Ham = 'maltid' | 'kort' | 'prof'
interface Stopp { s: Stod; t: string; q: string; o: string[]; x: string; b: string; brot: number; r?: string[] }
const velinda = (brot: number): Stopp => ({ s: 'velinda', t: 'Vélinda', q: 'Hvað flytur tugguna niður í maga?', o: ['Bylgjusamdráttur í vöðvum', 'Þyngdaraflið eitt', 'Bifhár'], x: 'Vöðvabylgja (peristalsis) ýtir tuggunni niður á 8 til 10 sekúndum og neðri hringvöðvinn slakar á rétt á undan henni.', b: 'Gu 765', brot })
const ristill: Stopp = { s: 'ristill', t: 'Ristill', q: 'Hvað gerist við leifarnar?', o: ['Vatn og sölt eru tekin upp og bakteríur mynda vítamín', 'Pepsín klýfur þær', 'Gall leysir þær upp'], x: 'Af um 1,5 lítra sem kemur inn í ristilinn skila sér innan við 100 ml í hægðirnar. Ristilbakteríur mynda líka K-vítamín og B-vítamín.', b: 'Gu 797, 798', brot: 1 }
const MATUR: Record<Matur, { n: string; x: string; s: Stopp[] }> = {
  kolvetni: { n: 'Brauð', x: 'Sterkja er löng keðja af glúkósa.', s: [
    { s: 'munnur', t: 'Munnur', q: 'Þú ert enn að tyggja. Hvað er þegar farið að vinna á sterkjunni?', o: ['Amýlasi í munnvatni', 'Pepsín', 'Gall'], x: 'Alfa-amýlasi (ptýalín) í munnvatninu byrjar að vatnsrjúfa sterkjuna í maltósa og stuttar glúkósakeðjur.', b: 'Gu 775, 790', brot: 0.3 },
    velinda(0.3),
    { s: 'magi', t: 'Magi', q: 'Hvað gerist við sterkjuna í maganum?', o: ['Amýlasinn vinnur þar til magasýran stöðvar hann', 'Pepsín klýfur hana', 'Hún er tekin upp í blóðið'], x: 'Munnvatnsamýlasinn getur brotið niður 30 til 40% sterkjunnar áður en magasýran lækkar pH niður fyrir 4 og stöðvar hann.', b: 'Gu 766, 790', brot: 0.4 },
    { s: 'skeifa', t: 'Skeifugörn', q: 'Hvaðan kemur öflugri amýlasi?', o: ['Frá brisinu', 'Frá lifrinni', 'Frá gallblöðrunni'], x: 'Brisamýlasi klárar sterkjuna hratt í skeifugörn og efri ásgörn um leið og bíkarbónat brissafans hlutleysir sýruna.', b: 'Gu 781, 782, 790', brot: 0.7 },
    { s: 'tharmar', t: 'Smáþarmar', q: 'Hvaða ensím klýfur maltósa í glúkósa?', o: ['Maltasi', 'Laktasi', 'Lípasi'], x: 'Ensím á örtotum þarmafrumnanna klára tvísykrurnar: maltasi, súkrasi, laktasi og alfa-dextrínasi.', b: 'Gu 790', brot: 1 },
    { s: 'frasog', t: 'Frásog', q: 'Hvert fara einsykrurnar?', o: ['Í háræðar og með portæð til lifrar', 'Í vessaæðar og þaðan í bláæð við háls', 'Beint í ristilinn'], x: 'Glúkósi (yfir 80% kolvetnanna) berst inn í þekjufrumurnar með Na⁺-samflutningi og þaðan í háræðar og portæð til lifrar.', b: 'Gu 790, 795, 796; Gr 354', brot: 1 }] },
  protein: { n: 'Kjúklingur', x: 'Prótein er keðja af amínósýrum.', s: [
    { s: 'munnur', t: 'Munnur', q: 'Hvað gerist við próteinið í munninum?', o: ['Það er aðeins tuggið og malað', 'Amýlasi klýfur það', 'Trypsín klýfur það'], x: 'Tennurnar mala fæðuna og auka yfirborðið fyrir ensím síðar. Engin próteinmelting hefst hér.', b: 'Gu 763, 791', brot: 0.1 },
    velinda(0.1),
    { s: 'magi', t: 'Magi', q: 'Hvaða ensím byrjar á próteininu?', o: ['Pepsín', 'Lípasi', 'Laktasi'], x: 'Saltsýran virkjar pepsínógen í pepsín (kjörsýrustig pH 2–3), sem brýtur m.a. kollagen og sinnir 10–20% próteinmeltingar. Basískt slím ver magavegginn.', b: 'Gu 778, 779, 791', brot: 0.45 },
    { s: 'skeifa', t: 'Skeifugörn', q: 'Próteinbrot og fitusýrur í maukinu losa hormón. Hvaða?', o: ['CCK', 'Gastrín', 'Insúlín'], x: 'CCK losar ensímríkan brissafa. Trypsín, kýmótrypsín og karboxýfjölpeptíðasi brjóta peptíðin niður í smápeptíð.', b: 'Gu 758, 783, 791', brot: 0.75 },
    { s: 'tharmar', t: 'Smáþarmar', q: 'Hvað klárar stuttu peptíðin?', o: ['Peptíðasar á örtotum og inni í þekjufrumunum', 'Gallsölt', 'Amýlasi'], x: 'Yfir 99% próteinanna skila sér út í blóðið sem stakar amínósýrur eftir lokaúrvinnslu í þekjufrumunum.', b: 'Gu 791', brot: 1 },
    { s: 'frasog', t: 'Frásog', q: 'Hvert fara amínósýrurnar?', o: ['Í háræðar og með portæð til lifrar', 'Í vessaæðar', 'Aftur í magann'], x: 'Flestar amínósýrur og smápeptíð fara inn í þekjufrumur með Na⁺-samflutningi og berast með portæð til lifrar.', b: 'Gu 797; Gr 354', brot: 1 }] },
  fita: { n: 'Smjör', x: 'Þríglýseríð er glýseról með þremur fitusýrum.', s: [
    { s: 'munnur', t: 'Munnur', q: 'Fitan er komin í munninn. Hvar fer nær öll melting hennar fram?', o: ['Í smáþörmum', 'Í munni', 'Í ristli'], x: 'Tungulípasi brýtur niður undir 10% fitunnar í maganum; nær öll fitumelting bíður smáþarmanna.', b: 'Gu 792', brot: 0.05 },
    velinda(0.05),
    { s: 'magi', t: 'Magi', q: 'Hvaða áhrif hefur fita á magann?', o: ['Hún hægir á tæmingu hans', 'Hún flýtir tæmingunni', 'Engin'], x: 'Fita í skeifugörn losar CCK og GIP sem hægja á magatæmingu svo tími gefist til fitumeltingar.', b: 'Gu 758, 780', brot: 0.15 },
    { s: 'skeifa', t: 'Skeifugörn', q: 'Fitan er í stórum dropum. Hvað þarf fyrst?', o: ['Gall til að sundra dropunum', 'Pepsín', 'Bakteríur'], x: 'CCK tæmir gallblöðruna. Gallsölt og lesitín sundra fitunni í örsmáa dropa og auka yfirborðið allt að þúsundfalt fyrir brislípasann.', b: 'Gu 785, 792', brot: 0.75 },
    { s: 'tharmar', t: 'Smáþarmar', q: 'Hvað verður til þegar brislípasi klýfur þríglýseríð?', o: ['Fríar fitusýrur og 2-einglýseríð', 'Glúkósi og frúktósi', 'Amínósýrur'], x: 'Gallsaltamísellur ferja fitusýrurnar og einglýseríðin að örtotunum þar sem þau flæða inn í þekjufrumurnar.', b: 'Gu 792, 797', brot: 1 },
    { s: 'frasog', t: 'Frásog', q: 'Hvaða leið fer mest af fitunni?', o: ['Í vessaæðar og framhjá lifrinni', 'Með portæð til lifrar', 'Beint í ristilinn'], x: 'Inni í frumunum endurmyndast þríglýseríð og pakkast í kýlómíkrón sem fara í miðsogæð totunnar og um brjóstrás í blóðrásina.', b: 'Gu 794, 797; Gr 29', brot: 1 }] },
  mjolk: { n: 'Mjólk', x: 'Mjólkursykur er glúkósi og galaktósi saman.', s: [
    { s: 'munnur', t: 'Munnur', q: 'Hvað gerir munnvatnið við mjólkursykurinn?', o: ['Ekkert, amýlasinn vinnur bara á sterkju', 'Amýlasinn klýfur hann', 'Pepsín klýfur hann'], x: 'Mjólkursykur er tvísykra. Amýlasinn í munnvatninu klippir sterkju en ekki hann, svo hann fer óbreyttur niður.', b: 'Gu 775, 789, 790', brot: 0 },
    velinda(0),
    { s: 'magi', t: 'Magi', q: 'Klofnar mjólkursykurinn í maganum?', o: ['Nei, ekkert ensím þar klýfur hann', 'Já, pepsín klýfur hann', 'Já, sýran ein klýfur hann'], x: 'Magasafinn hefur ekkert ensím sem klýfur tvísykrur. Mjólkursykurinn bíður smáþarmanna.', b: 'Gu 778, 790', brot: 0 },
    { s: 'skeifa', t: 'Skeifugörn', q: 'Klýfur brissafinn mjólkursykurinn?', o: ['Nei, ensímin í honum vinna á öðru', 'Já, brisamýlasi', 'Já, trypsín'], x: 'Brissafinn hlutleysir sýruna og ensímin í honum klippa sterkju, prótein og fitu. Mjólkursykurinn fer óbreyttur áfram.', b: 'Gu 781, 782, 790', brot: 0 },
    { s: 'tharmar', t: 'Smáþarmar', q: 'Hvaða ensím klýfur mjólkursykur?', o: ['Laktasi', 'Maltasi', 'Lípasi'], x: 'Laktasi situr á örtotum þarmafrumnanna og klýfur mjólkursykur í glúkósa og galaktósa. Aðeins stakar sykrur komast inn í frumurnar.', b: 'Gu 787, 790', brot: 1 },
    { s: 'frasog', t: 'Frásog', q: 'Hvert fara glúkósinn og galaktósinn?', o: ['Í háræðar og með portæð til lifrar', 'Í vessaæðar', 'Í ristilinn'], x: 'Báðar sykrurnar fara inn í þekjufrumurnar með natríum og þaðan í háræðar og portæð til lifrar.', b: 'Gu 790, 795, 796', brot: 1 }] },
  samloka: { n: 'Samloka', x: 'Brauð, kjúklingur og smjör saman.', s: [
    { s: 'munnur', t: 'Munnur', q: 'Hvað af samlokunni byrjar að meltast af alvöru í munni?', o: ['Sterkjan í brauðinu', 'Próteinið í kjúklingnum', 'Smjörið'], x: 'Alfa-amýlasi í munnvatni byrjar strax að kljúfa sterkjuna í maltósa.', b: 'Gu 775, 790', brot: 0.2 },
    velinda(0.2),
    { s: 'magi', t: 'Magi', q: 'Maginn þenst út og prótein koma niður. Hvaða hormón losnar?', o: ['Gastrín', 'Sekretín', 'CCK'], x: 'Gastrín örvar sýruseytingu (um histamín úr ECL-frumum) og pepsín byrjar á kjúklingapróteininu.', b: 'Gu 758, 779, 791', brot: 0.45 },
    { s: 'skeifa', t: 'Skeifugörn', q: 'Súrt mauk kemur niður. Hvaða hormón kallar á bíkarbónat?', o: ['Sekretín', 'Gastrín', 'Adrenalín'], x: 'Sekretín kallar á basískan brissafa en CCK á brisensím og gall, sem sameinast hér í skeifugörninni.', b: 'Gu 782, 783, 785', brot: 0.75 },
    { s: 'tharmar', t: 'Smáþarmar', q: 'Hvað gerir smáþarmana svona góða í frásogi?', o: ['Fellingar, totur og örtotur stækka yfirborðið margfalt', 'Þykkur vöðvaveggur', 'Mjög lágt pH'], x: 'Saman gefa þær um 30 fermetra frásogsflöt, á stærð við hálfan badmintonvöll.', b: 'Gu 793', r: ['helander2014'], brot: 1 },
    { s: 'frasog', t: 'Leiðir skilja', q: 'Hvað fer ekki beint um portæð til lifrar?', o: ['Mestöll fitan (kýlómíkrón)', 'Glúkósinn', 'Amínósýrurnar'], x: 'Einsykrur og amínósýrur fara um háræðar og portæð til lifrar, en langkeðjufita fer um vessaæðar og brjóstrás.', b: 'Gu 794, 796, 797', brot: 1 }, ristill] },
}
/** Sama leið án laktasa: mjólkursykurinn fer óklofinn í ristilinn. */
const VANTAR: Stopp[] = [...MATUR.mjolk.s.slice(0, 4),
  { s: 'tharmar', t: 'Smáþarmar', q: 'Laktasa vantar. Hvað verður um mjólkursykurinn?', o: ['Hann fer óklofinn áfram og heldur vatni hjá sér', 'Maltasi klýfur hann í staðinn', 'Hann er tekinn upp heill'], x: 'Hjá mörgum dregur úr laktasa eftir barnæsku. Óklofinn mjólkursykur kemst ekki inn í frumurnar, svo hann situr eftir í þörmunum og dregur vatn til sín með osmósu.', b: 'Ro 577, 579, 580', r: ['laktosi_andi'], brot: 0 },
  { s: 'ristill', t: 'Ristill', q: 'Hvað gera ristilbakteríurnar við mjólkursykurinn?', o: ['Gerja hann í gas og sýrur', 'Kljúfa hann í glúkósa sem fer í blóðið', 'Ekkert'], x: 'Bakteríurnar gerja hann í vetni, koltvísýring og stuttar fitusýrur. Gasið þenur ristilinn og veldur verkjum og vatnið sem fylgdi sykrinum veldur niðurgangi nokkrum klukkustundum eftir mjólkina.', b: 'Gu 798, 804; Ro 577', r: ['laktosi_andi', 'laktosi_ensim'], brot: 1 }]
const SMA = ['skeifugorn', 'asgorn', 'dausgorn'], DIGUR = ['botnristill', 'risristill', 'thverristill', 'fallristill', 'bugaristill']
const HVAR: [string, string[], string, string, string[]?][] = [
  ['Hér myndast gall.', ['lifur'], 'Lifrarfrumur framleiða 600 til 1000 ml af galli á dag, sem fer svo í gallblöðruna til geymslu og þykkingar.', 'Gu 783, 784'], ['Hér er gall geymt og þykkt.', ['gallbladra'], 'Hún getur þykkt gallið 5- til 20-falt og tæmist þegar CCK kemur eftir fitumáltíð.', 'Gu 784, 785'], ['Hér verður mestallt frásog næringarefna og yfir 80% vökvans.', SMA, 'Smáþarmarnir eru skeifugörn, ásgörn og dausgörn. Fellingar, totur og örtotur skapa um 30 m² yfirborð.', 'Gu 793, 794', ['helander2014']],
  ['Hér verður pepsínógen að pepsíni.', ['magi'], 'Saltsýran úr veggfrumum magans klýfur óvirkt pepsínógen í virkt pepsín.', 'Gu 777, 778'], ['Héðan kemur bíkarbónat sem hlutleysir magasýru.', ['bris'], 'Brissafinn er basískur (pH um 8,0), hlutleysir sýruna og stöðvar pepsín.', 'Gu 775, 782, 783'], ['Hér byrjar amýlasi á sterkju.', ['munnvatn', 'tunga', 'tennur'], 'Munnvatnskirtlar (einkum munnvatnskirtlar við eyru) seyta alfa-amýlasa.', 'Gu 775, 790'],
  ['K-vítamín verður til hér, þökk sé bakteríum.', DIGUR, 'Bakteríur ristilsins mynda K-vítamín, B12, þíamín og ríbóflavín — K-vítamínið er nauðsynlegt fyrir storknun.', 'Gu 798'], ['Hringvöðvi hér neðst hindrar bakflæði.', ['velinda'], 'Neðri hringvöðvi vélindans er venjulega spenntur (um 30 mmHg) og ver slímhúðina gegn magasýru.', 'Gu 765'], ['Hér er B12-vítamín tekið upp.', ['dausgorn'], 'B12 binst innri þætti úr maganum, sem verndar það þar til viðtakar í neðsta hluta dausgarnar taka það upp.', 'Gu 778, 800'],
  ['Hér mætast gall, brissafi og súrt mauk.', ['skeifugorn'], 'Sekretín og CCK losna úr slímhúð skeifugarnar og kalla á bíkarbónat, ensím og gall.', 'Gu 758, 781; Gr 335'], ['Héðan koma trypsín og lípasi.', ['bris'], 'Trypsínógen er geymt óvirkt í brisinu og virkjast fyrst í skeifugörninni.', 'Gu 781'], ['Hér losnar gastrín.', ['magi'], 'G-frumur í neðri hluta magans losa gastrín við þenslu og prótein í fæðu.', 'Gu 758, 779'],
]
const nafn = (id: string) => FAERI.find((l) => l.id === id)!.n
const BYRJUN: Horn = { fra: [2.6, 6.5, 6.4], a: [0, 6.12, 0.8] }, KORT: Horn = { fra: [0.5, 3.4, 18], a: [0, 2.75, 0] }

const STODVAR: [Stod, string][] = [['munnur', 'Munnur'], ['velinda', 'Vélinda'], ['magi', 'Magi'], ['skeifa', 'Skeifugörn'], ['tharmar', 'Smáþarmar'], ['frasog', 'Frásog'], ['ristill', 'Ristill']]

export default function Melting({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('kort'), [matur, setMatur] = useState<Matur | null>(null), [i, setI] = useState(0), [ferd, setFerd] = useState(false), [komid, setKomid] = useState(false), [rangt, setRangt] = useState<number[]>([]), [villur, setVillur] = useState(0)
  const [spyrja, setSpyrja] = useState(false), [vantar, setVantar] = useState(false), [bid, setBid] = useState(false), [gert, setGert] = useState(false)
  const [valid, setValid] = useState(''), [leit, setLeit] = useState<{ n: number; rett: number; svar: string } | null>(null)
  const M = matur ? MATUR[matur] : null, SS = !M ? [] : matur === 'mjolk' && vantar ? VANTAR : M.s, s = SS[i], lok = !!M && !s
  const kostir = useMemo(() => (s ? s.o.map((x, k) => [Math.random(), x, k] as const).sort((a, b) => a[0] - b[0]) : []), [s])
  const fara = (n: number) => { setI(n); setFerd(!spyrja); setKomid(false); setGert(false); setRangt([]) }
  const byrja = (m: Matur, sp = spyrja, v = false) => { setMatur(m); setVantar(v); setSpyrja(sp); setBid(false); setI(0); setFerd(!sp); setKomid(false); setGert(false); setRangt([]); setVillur(0) }
  // Sameindin klofnar þegar maturinn er kominn vel á veg, og í sjálfspilun heldur ferðin áfram eftir lestur.
  useEffect(() => { if (!ferd || gert) return; return bida(() => setGert(true), 2100) }, [ferd, gert, i, matur])
  useEffect(() => { if (spyrja || !komid || bid || !s) return; return bida(() => fara(i + 1), 5200) }, [komid, bid, spyrja, i, s])
  const val = <div className="matarval">{(Object.keys(MATUR) as Matur[]).map((m) => <button key={m} type="button" onClick={() => byrja(m)}><span aria-hidden="true">{(m === 'samloka' ? ['kolvetni', 'protein', 'fita'] as const : [m]).map((e) => <i key={e} style={{ background: EFNI[e] }} />)}</span><b>{MATUR[m].n}</b>{MATUR[m].x}</button>)}</div>
  const hamur = <div className="takkar" role="group" aria-label="Aðferð"><button type="button" aria-pressed={!spyrja} onClick={() => setSpyrja(false)}>Horfa</button><button type="button" aria-pressed={spyrja} onClick={() => setSpyrja(true)}>Svara á leiðinni</button></div>
  const mjolkTakki = <div className="takkar"><button type="button" aria-pressed={vantar} onClick={() => byrja('mjolk', spyrja, !vantar)}>{vantar ? 'Með laktasa' : 'Hvað ef laktasa vantar?'}</button></div>
  const maltid = !M ? <><h2>Hvað viltu senda í gegn?</h2><Mal className="smatt">Líkaminn nær ekki næringunni úr matnum fyrr en hann er kominn í litlar sameindir. Kolvetni, prótein og fita eru klippt á ólíkum stöðum. Veldu mat og fylgdu honum út í blóðið. <H b="Gu 789–792" /></Mal>{hamur}{val}</>
    : lok ? <><h2>{matur === 'samloka' ? 'Öll leiðin búin' : vantar ? 'Sykurinn komst aldrei í blóðið' : 'Komið í blóðið'}</h2>{spyrja && <Mal>{villur ? `Röng svör á leiðinni: ${villur}.` : 'Allt rétt í fyrstu tilraun.'}</Mal>}{matur === 'mjolk' && <><div className="maelar"><div><span>Maðurinn finnur</span><b>{vantar ? 'uppþembu, vindverki og niðurgang' : 'ekkert'}</b></div></div>{mjolkTakki}</>}<Mal>{vantar ? 'Án laktasa nýtist mjólkursykurinn ekki. Bakteríurnar fá hann og maðurinn finnur fyrir því.' : matur === 'fita' ? 'Fitan fór um vessaæðar og framhjá lifrinni. Berðu það saman við brauðið.' : matur === 'samloka' ? 'Brauðið og kjúklingurinn fóru með portæð til lifrar en smjörið um vessaæðar.' : 'Þetta fór með portæð til lifrar. Fitan fer aðra leið.'} <H b="Gu 794, 796, 797; Gr 354" /></Mal>{hamur}{val}</>
      : (
        <><p className="talning">{M.n}{vantar ? ', enginn laktasi' : ''}, {i + 1} / {SS.length}</p>
          {ferd ? <><h2>{s!.t}</h2><Mal>{s!.x} <H b={s!.b} r={s!.r} /></Mal><div className="takkar">{spyrja ? <button type="button" className="adal" disabled={!komid} onClick={() => fara(i + 1)}>{komid ? 'Áfram' : 'Á leiðinni'}</button> : <><button type="button" className="adal" onClick={() => setBid(!bid)}>{bid ? 'Halda áfram' : 'Staldra við'}</button><button type="button" onClick={() => fara(i + 1)}>Næsta stöð</button></>}</div></>
            : <><h2>{s!.q}</h2>{i === 0 && <Mal>{M.x}</Mal>}<div className="valkostir">{kostir.map(([, x, k]) => <button key={x} type="button" disabled={rangt.includes(k)} className={rangt.includes(k) ? 'svar-rangt' : ''} onClick={() => { if (k === 0) { setKomid(false); setFerd(true) } else { setRangt([...rangt, k]); setVillur(villur + 1) } }}>{x}</button>)}</div>{rangt.length > 0 && <p className="domur rangt">Ekki þetta. Reyndu aftur.</p>}</>}
          {matur === 'mjolk' && vantar && ferd && (s!.s === 'ristill' || s!.s === 'tharmar') && <div className="maelar"><div><span>Maðurinn finnur</span><b>{s!.s === 'ristill' && gert ? 'uppþembu, vindverki og niðurgang' : 'ekkert'}</b></div></div>}
          <div className="takkar"><button type="button" onClick={() => setMatur(null)}>Velja annan mat</button>{matur === 'mjolk' && <button type="button" aria-pressed={vantar} onClick={() => byrja('mjolk', spyrja, !vantar)}>{vantar ? 'Með laktasa' : 'Hvað ef laktasa vantar?'}</button>}</div></>
      )
  const h = leit ? HVAR[leit.n] : null, l = FAERI.find((x) => x.id === valid)
  const kort = leit ? (!h ? <><h2>{leit.rett} af {HVAR.length} rétt</h2><div className="takkar"><button type="button" className="adal" onClick={() => setLeit({ n: 0, rett: 0, svar: '' })}>Aftur</button><button type="button" onClick={() => setLeit(null)}>Spurningar</button></div></> : (
    <><p className="talning">{leit.n + 1} / {HVAR.length}, smelltu á líffærið</p><h2>{h[0]}</h2>
      {leit.svar && <><p className={`domur ${h[1].includes(leit.svar) ? 'rett' : 'rangt'}`}>{h[1].includes(leit.svar) ? `Rétt, ${nafn(leit.svar).toLowerCase()}` : `${nafn(leit.svar)} er ekki rétt. Rétt svar er ${nafn(h[1][0]).toLowerCase()}.`}</p><Mal>{h[2]} <H b={h[3]} r={h[4]} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => setLeit({ ...leit, n: leit.n + 1, svar: '' })}>Næsta</button></div></>}</>
  )) : l ? <><h2>{l.n}</h2><Mal>{l.x} <H b={l.b} /></Mal>{innerWidth < 760 ? <Takkar merki="Hlutar" kostir={[['', 'Allt'], [valid, l.n]]} gildi={valid} velja={setValid} /> : <div className="takkar"><button type="button" onClick={() => setValid('')}>Allur meltingarvegurinn</button></div>}</>
    : <><h2>Meltingin gerir matinn nothæfan</h2><Mal>Frumurnar geta ekki notað brauð eða kjöt eins og það er. Meltingarvegurinn brýtur matinn niður í litlar sameindir og hleypir þeim út í blóðið, sem ber þær um allan líkamann. <H b="Gu 753, 789" /></Mal>
      <Mal>Hann er ein löng pípa frá munni að endaþarmsopi. Munnvatnskirtlar, lifur, gallblaðra og bris liggja utan við hana og losa í hana safa sem þarf til að brjóta matinn niður. <H b="Gu 753, 774, 781, 784" /></Mal><Mal className="smatt">Smelltu á líffæri til að sjá hvað það gerir.</Mal></>
  const smella = (n: string) => { if (!leit) setValid(valid === n ? '' : n); else if (h && !leit.svar) setLeit({ ...leit, svar: n, rett: leit.rett + (h[1].includes(n) ? 1 : 0) }) }
  const st = (s ?? SS.at(-1))?.s
  return (
    <Leiksvid titill="Meltingin" heim={heim} ham={ham} hamir={[['kort', 'Líffærin'], ['maltid', 'Máltíðin'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); setMatur(null); setLeit(null); setValid('') }} lykill={ham === 'maltid' ? `${matur}${vantar}${i}${ferd}` : ham === 'kort' ? `k${valid}` : `p${leit?.n}`} blad={ham === 'maltid' ? maltid : ham === 'kort' ? kort : <><Takkar merki="Próf" kostir={[['spurn', 'Spurningar'], ['hvar', 'Hvar gerist það?']]} gildi={leit ? 'hvar' : 'spurn'} velja={(x) => setLeit(x === 'hvar' ? { n: 0, rett: 0, svar: '' } : null)} />{leit ? kort : <Prof spurningar={SPURN} />}</>}
      stillingar={ham === 'maltid' && M && !lok ? <Staekkun matur={matur!} stod={st!} gert={gert} vantar={vantar} /> : undefined}
      nidri={ham === 'maltid' && M && <ol className="leidarkort">{STODVAR.filter(([k]) => SS.some((x) => x.s === k)).map(([k, t], n) => <li key={k} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={st === k && !lok} disabled={spyrja && n > i} onClick={() => fara(n)}>{t}</button></li>)}</ol>}>
      {ham === 'maltid' && M ? <Strigi key={`${matur}${vantar}`} horn={BYRJUN} hlidrun={0.06} ljomi={0.35} lysing="Fæða ferðast um meltingarveginn"><Suspense fallback={null}><Maltid matur={matur!} stod={st!} ferd={ferd || lok} brot={(s ?? SS.at(-1)!).brot} onKomid={() => setKomid(true)} gas={vantar && st === 'ristill'} /></Suspense></Strigi>
        : <Strigi key="k" horn={KORT} hlidrun={0.1} ljomi={0.35} lysing="Meltingarfærin í líkamanum"><Suspense fallback={null}><Liffaerakort valid={leit ? (leit.svar ? h?.[1][0] ?? '' : '') : ham === 'kort' ? valid : ''} onVelja={ham === 'maltid' ? () => {} : smella} nofn={ham === 'kort' && !leit} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
