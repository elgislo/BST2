import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { stokkva } from '../svid/leid'
import { SPURN } from './spurn'
import { Heilinn, LIT_T, Taugalikami, type Syn, type Taugahopur } from './Senur'

type Ham = 'heili' | 'leikur' | 'kerfi' | 'ans' | 'vidtakar' | 'prof'
interface H1 { n: string; t: string; b?: string; r?: string[]; syn?: Syn }
const HLUTAR: Record<string, H1> = {
  ennisblad: { n: 'Ennisblað', t: 'Fremst er framhluti ennisbarkar sem heldur utan um vinnsluminni, áætlanagerð, dómgreind og afleiðingar gjörða. Broca-svæðið er hér líka.', b: 'Gu 700, 703; Me 78' },
  hreyfiborkur: { n: 'Hreyfibörkur', t: 'Fellingin framan við miðskoruna. Sendir hreyfiboð niður mænubrautir til viljastýrðra vöðva á gagnstæðri hlið líkamans.', b: 'Gu 669; Me 77, 78' },
  skynborkur: { n: 'Líkamsskynbörkur', t: 'Fellingin aftan við miðskoruna í hvirfilblaði. Tekur við snertingu, sársauka, hita og stöðuskyni um stúkuna og staðsetur áreitið.', b: 'Gu 698; Me 77' },
  hvirfilblad: { n: 'Hvirfilblað', t: 'Túlkar líkamsskyn og rýmisskipan líkamans, svo þú þekkir lögun og áferð hlutar með þreifingu einni saman.', b: 'Gu 698, 699; Me 77' },
  gagnaugablad: { n: 'Gagnaugablað', t: 'Hýsir heyrnarbörkinn og úrvinnslu hljóða, og lyktarsvæðið liggur falið í innri fellingum blaðsins.', b: 'Gu 698, 701; Me 77' },
  hnakkablad: { n: 'Hnakkablað', t: 'Tekur við sjónboðum um stúkuna. Sjóntengslasvæðin greina liti, form og hreyfingu og bera saman við minni.', b: 'Gu 698; Me 77' },
  gyrdill: { n: 'Gyrðilfelling', t: 'Hluti randbarkarins sem tengir framennisbörkum við djúp randkerfissvæði og tekur þátt í tilfinningum, hegðun og sársaukaupplifun.', b: 'Gu 700, 720; Me 75', r: ['rolls'], syn: 'midja' },
  dreki: { n: 'Dreki', t: 'Lykilstöð í randkerfinu fyrir flutning skammtímaminnis í langtímaminni. Án hans festast nýjar minningar ekki.', b: 'Gu 719; Me 75', r: ['mcdonald'], syn: 'sundur' },
  mandla: { n: 'Mandla', t: 'Kjarnaklasi í randkerfinu sem tengir skynáreiti við tilfinningar, einkum ótta, árvekni og viðbrögð við hættu.', b: 'Gu 719, 720; Me 75, 76', r: ['mcdonald'], syn: 'sundur' },
  hvelatengsl: { n: 'Hvelatengsl', t: 'Þétt knippi hvíts efnis sem tengir samsvarandi svæði beggja heilahvela svo þau geti deilt upplýsingum og samstillt verk sín.', b: 'Gu 704; Me 77', syn: 'midja' },
  djupkjarnar: { n: 'Djúpkjarnar', t: 'Gráir kjarnar djúpt í hvelunum sem vinna með hreyfiberki og stúku að því að skipuleggja, hefja og fínstilla flókin hreyfimynstur.', b: 'Gu 689, 690; Me 75', syn: 'sundur' },
  stuka: { n: 'Stúka', t: 'Helsta tengistöðin á leið nær allra skynboða (nema hluta lyktar) upp í heilabörkinn; síar áreiti og heldur berkinum vakandi.', b: 'Gu 698; Me 74', syn: 'midja' },
  undirstuka: { n: 'Undirstúka', t: 'Stjórnstöð samvægis: stýrir dultaugakerfinu og heiladingli, og stillir líkamshita, vatnsjafnvægi, þorsta, hungur og dægursveiflur.', b: 'Gu 715, 716; Me 74', syn: 'midja' },
  heiladingull: { n: 'Heiladingull', t: 'Innkirtill undir undirstúkunni. Framhlutinn seytir stýrihormónum að boði hennar en afturhlutinn losar ADH og oxýtósín frá taugaendum hennar.', b: 'Gu 716, 717; Me 74', syn: 'midja' },
  heilakongull: { n: 'Heilaköngull', t: 'Lítill innkirtill sem fær ljósboð um undirstúku og seytir melatóníni í myrkri.', b: 'Gu 986', syn: 'midja' },
  midheili: { n: 'Miðheili', t: 'Efsti hluti heilastofnsins. Efri og neðri hólar stýra sjón- og heyrnarviðbrögðum, og hér eru einnig sortukjarninn og VTA, sem losa dópamín.', b: 'Me 73, 74', syn: 'midja' },
  bru: { n: 'Brú', t: 'Tengir litla heila og hærri svæði, stillir lengd innöndunar með mænukylfunni og hýsir noradrenalín- og serótónínkjarna.', b: 'Gu 506; Me 72, 73', syn: 'midja' },
  maenukylfa: { n: 'Mænukylfa', t: 'Neðsti hluti heilastofnsins með lífsnauðsynlegum stjórnstöðvum fyrir hjartslátt, æðavídd, öndun, uppköst og hósta. Hér víxlast flestar hreyfibrautir.', b: 'Gu 669, 673; Me 72', syn: 'midja' },
  litliheili: { n: 'Litli heili', t: 'Ber ætlaðar hreyfingar saman við raunverulega stöðu líkamans, samhæfir jafnvægi og tímasetningu. Áfengi hamlar honum svo göngulag verður reikað.', b: 'Gu 681, 689; Me 73', syn: 'utan' },
  broca: { n: 'Broca-svæði', t: 'Í ennisblaði, hjá um 95% fólks í vinstra hveli. Skipuleggur og ræsir hreyfimynstur munns, tungu og barkakýlis til að mynda orð.', b: 'Gu 700, 704' },
  wernicke: { n: 'Wernicke-svæði', t: 'Aftarlega í vinstra gagnaugablaði hjá flestum. Tengir saman heyrn, sjón og minni til að skilja merkingu talaðs og ritaðs máls.', b: 'Gu 699, 701, 704' },
}
const nofn = Object.fromEntries(Object.entries(HLUTAR).map(([k, v]) => [k, v.n]))
/** Hvar hver hluti er skoðaður nánar í kaflanum Heilinn. */
const DYPRA: Record<string, [string, string]> = {
  ennisblad: ['liffaerid', 'Líffærið'], hreyfiborkur: ['hreyfing', 'Hreyfingin'], skynborkur: ['skynjun', 'Skynjunin'], hvirfilblad: ['skynjun', 'Skynjunin'],
  gagnaugablad: ['mal', 'Málið'], hnakkablad: ['liffaerid', 'Líffærið'], gyrdill: ['tilfinningar', 'Tilfinningar'], dreki: ['minni', 'Minnið'],
  mandla: ['tilfinningar', 'Tilfinningar'], hvelatengsl: ['liffaerid', 'Líffærið'], djupkjarnar: ['hreyfing', 'Hreyfingin'], stuka: ['skynjun', 'Skynjunin'],
  undirstuka: ['tilfinningar', 'Tilfinningar'], heilakongull: ['svefn', 'Svefninn'], midheili: ['tilfinningar', 'Tilfinningar'], bru: ['svefn', 'Svefninn'],
  maenukylfa: ['blodflaedi', 'Blóðflæðið'], litliheili: ['hreyfing', 'Hreyfingin'], broca: ['mal', 'Málið'], wernicke: ['mal', 'Málið'],
}
const LEIKUR: { q: string; s: string[]; syn: Syn; x: string; b: string; r?: string[] }[] = [
  { q: 'Fluga sest á höndina og þú veist nákvæmlega hvar hún er.', s: ['skynborkur'], syn: 'utan', x: 'Líkamsskynbörkurinn staðsetur snertinguna á líkamskorti sínu.', b: 'Me 77; Gu 698' },
  { q: 'Þú ákveður að hreyfa stórutána.', s: ['hreyfiborkur'], syn: 'utan', x: 'Hreyfibörkurinn sendir boð niður pýramídabrautina til vöðva á gagnstæðri hlið.', b: 'Gu 669; Me 78' },
  { q: 'Þú sérð rautt ljós.', s: ['hnakkablad'], syn: 'utan', x: 'Frumsjónbörkurinn er aftast í hnakkablaðinu.', b: 'Me 77; Gu 698' },
  { q: 'Þú heyrir uppáhaldslagið þitt.', s: ['gagnaugablad'], syn: 'utan', x: 'Heyrnarbörkurinn er í gagnaugablaðinu.', b: 'Me 77; Gu 698' },
  { q: 'Þú hugsar um afleiðingarnar og hættir við.', s: ['ennisblad'], syn: 'utan', x: 'Framhluti ennisbarkar metur afleiðingar, skipuleggur fram í tímann og hemur skyndihvatir.', b: 'Gu 703; Me 78' },
  { q: 'Þú stendur á einum fæti án þess að detta.', s: ['litliheili'], syn: 'utan', x: 'Litli heili samhæfir jafnvægi og fínstillir vöðvasamdrátt í rauntíma.', b: 'Gu 681; Me 73' },
  { q: 'Blóðþrýstingurinn fellur og hjartað þarf að slá hraðar.', s: ['maenukylfa'], syn: 'midja', x: 'Hjarta- og æðastjórnstöðin situr í mænukylfunni.', b: 'Gu 673; Me 72' },
  { q: 'Þér er of heitt og þig þyrstir.', s: ['undirstuka'], syn: 'midja', x: 'Undirstúkan skynjar blóðhita og styrk líkamsvökva og kveikir á svita og þorsta.', b: 'Gu 715, 716; Me 74' },
  { q: 'Skynboð frá líkamanum eru send áfram til barkarins.', s: ['stuka'], syn: 'midja', x: 'Nær öll skynboð fara um stúkuna áður en þau ná heilaberkinum.', b: 'Gu 698; Me 74' },
  { q: 'Hægra hvelið fær að vita hvað það vinstra gerði.', s: ['hvelatengsl'], syn: 'midja', x: 'Milljónir síma í hvelatengslunum flytja upplýsingar í báðar áttir milli hvela.', b: 'Gu 704; Me 77' },
  { q: 'Þú lítur ósjálfrátt í átt að leiftri.', s: ['midheili'], syn: 'midja', x: 'Efri hólar miðheilans stýra sjónviðbrögðum og ósjálfráðum augn- og höfuðhreyfingum.', b: 'Me 73, 74' },
  { q: 'Öndunarstöðin í mænukylfunni fær aðstoð úr næstu hæð fyrir ofan.', s: ['bru'], syn: 'midja', x: 'Öndunarstöð í efri brú stillir lengd innöndunar og öndunartíðni með mænukylfunni.', b: 'Gu 506' },
  { q: 'Það dimmir og melatónín losnar.', s: ['heilakongull'], syn: 'midja', x: 'Heilaköngullinn seytir melatóníni þegar ljósboð frá augum minnka.', b: 'Gu 986' },
  { q: 'Handleggirnir sveiflast af sjálfu sér þegar þú gengur.', s: ['djupkjarnar'], syn: 'sundur', x: 'Djúpkjarnarnir keyra lærð og ómeðvituð hreyfimynstur í bakgrunninum.', b: 'Gu 690; Me 75' },
  { q: 'Þú verður skyndilega hrædd eða hræddur.', s: ['mandla'], syn: 'sundur', x: 'Mandlan metur hættu í umhverfinu og kveikir á óttaviðbrögðum um undirstúku.', b: 'Gu 719; Me 75, 76', r: ['mcdonald'] },
]
const TRE: { k: string; d: number; n: string; synd: Partial<Record<Taugahopur, number>>; t: string; b: string }[] = [
  { k: 'mtk', d: 0, n: 'Miðtaugakerfi', synd: { heili: 1, maena: 1 }, t: 'Heili og mæna. Samþætta skynboð, geyma minningar og senda skipanir til vöðva og líffæra.', b: 'Gr 31, 32; Me 66' },
  { k: 'heili', d: 1, n: 'Heili', synd: { heili: 1 }, t: 'Í heilaberkinum einum eru um 100 milljarðar taugafrumna. Grátt efni (frumubolir) klæðir hvelin að utan en hvítt efni (símar) fyllir þau að innan.', b: 'Gu 697; Gr 32; Me 77' },
  { k: 'maena', d: 1, n: 'Mæna', synd: { maena: 1 }, t: 'Flytur skyn- og hreyfiboð milli heila og líkama og keyrir sjálfstæð mænuviðbrögð. Gráa efnið er fiðrildislaga innst en hvíta efnið utan um.', b: 'Gu 545; Gr 32; Me 71' },
  { k: 'utk', d: 0, n: 'Úttaugakerfi', synd: { heilat: 1, maenut: 1 }, t: 'Allar taugar og hnoð utan heila og mænu: 12 pör heilatauga, 31 par mænutauga, taugahnoð og skynnemar.', b: 'Gr 31, 109, 866; Me 66, 67' },
  { k: 'vil', d: 1, n: 'Viltaugakerfi', synd: { maenut: 1, heilat: 0.6 }, t: 'Tekur við meðvituðu skyni og stýrir beinagrindarvöðvum. Ein hreyfitaugafruma nær alla leið frá mænu út í vöðvann.', b: 'Gr 33, 34; Gu 729; Me 66' },
  { k: 'dul', d: 1, n: 'Dultaugakerfi', synd: { drift: 0.9, sef: 0.9 }, t: 'Ósjálfráð stjórn á sléttum vöðvum, hjarta og kirtlum. Tvær hreyfitaugafrumur í röð tengjast í hnoði utan miðtaugakerfis.', b: 'Gr 38, 39; Gu 729; Me 68' },
  { k: 'drift', d: 2, n: 'Driftaugakerfi', synd: { drift: 1, maena: 0.6 }, t: 'Kemur úr brjóst- og efsta lendarhluta mænu (T1–L2). Hnoðin liggja nálægt hryggnum og kerfið virkjar líkamann til átaka.', b: 'Gr 39, 40; Gu 729; Me 68' },
  { k: 'sef', d: 2, n: 'Seftaugakerfi', synd: { sef: 1, maena: 0.4 }, t: 'Kemur úr heilastofni (heilataugar III, VII, IX og X) og spjaldhluta mænu (S2–S4). Flökkutaugin ber um 75% boðanna og hnoðin eru við líffærin.', b: 'Gr 39, 45; Gu 730, 731' },
  { k: 'ens', d: 2, n: 'Þarmataugakerfi', synd: { ens: 1 }, t: 'Tvö samofin tauganet í vegg meltingarvegarins með fleiri taugafrumum en öll mænan. Stýrir hreyfingum og seyti þarmanna sjálfstætt en tekur við merkjum frá drif- og seftaugum.', b: 'Gr 47; Gu 756' },
]
const AHRIF: Record<string, { d: string; s: string; q: string; dx: string; sx: string }> = {
  auga: { q: 'Hvað gerir sjáaldrið?', d: 'Víkkar', s: 'Þrengist', dx: 'Geislavöðvi lithimnunnar dregst saman.', sx: 'Hringvöðvi lithimnunnar dregst saman.' },
  hjarta: { q: 'Hvað gerir hjartað?', d: 'Slær hraðar og fastar', s: 'Slær hægar', dx: 'Bæði gáttir og hvolf dragast fastar saman.', sx: 'Asetýlkólín hægir á hjartslættinum.' },
  berkjur: { q: 'Hvað gera berkjurnar?', d: 'Víkka', s: 'Þrengjast', dx: 'Slétti vöðvinn slaknar og loftið á greiðari leið.', sx: 'Slétti vöðvinn dregst saman.' },
  munnvatn: { q: 'Hvað verður um munnvatnið?', d: 'Það minnkar', s: 'Það eykst', dx: 'Þess vegna þornar munnurinn þegar þú ert stressuð eða stressaður.', sx: 'Munnvatnið undirbýr meltinguna.' },
  magi: { q: 'Hvað gerist í maga og þörmum?', d: 'Hreyfingar minnka og hringvöðvar herpast', s: 'Hreyfingar aukast og hringvöðvar slaka á', dx: 'Meltingin getur beðið.', sx: 'Meltingin er á fullu.' },
  lifur: { q: 'Hvað gerir lifrin við sykurinn?', d: 'Brýtur glýkógen í glúkósa', s: 'Geymir hann sem glýkógen', dx: 'Glúkósinn fer í blóðið og verður að orku.', sx: 'Hún eykur líka gallseyti.' },
  bris: { q: 'Hvað gerir brisið?', d: 'Seytir glúkagoni en minna insúlíni og ensímum', s: 'Seytir insúlíni og meltingarensímum', dx: 'Blóðsykurinn hækkar.', sx: 'Næringin er melt og geymd.' },
  bladra: { q: 'Hvað gerir þvagblaðran?', d: 'Veggurinn slaknar og innri hringvöðvinn herpist', s: 'Veggurinn dregst saman og innri hringvöðvinn slaknar', dx: 'Þvagið situr kyrrt.', sx: 'Blaðran tæmist.' },
  merg: { q: 'Hvað gerir nýrnahettumergurinn?', d: 'Losar adrenalín og noradrenalín', s: 'Engin þekkt áhrif', dx: 'Fyrirhnoðafruman nær alla leið. Hormónin lengja áhrifin.', sx: 'Seftaugakerfið hefur engin þekkt áhrif þar.' },
  sviti: { q: 'Hvað gera svitakirtlarnir?', d: 'Seyta meira', s: 'Engin þekkt áhrif', dx: 'Svitinn eykst.', sx: 'Seftaugakerfið hefur engin þekkt áhrif þar.' },
}
const ROD = Object.keys(AHRIF)
/** Viðtakarnir sem boðefni dultaugakerfisins setjast á. Taflan er úr Guyton 733 og 736. */
const VIDTAKAR: { id: string; n: string; bod: string; t: string; liff: string[]; b: string }[] = [
  { id: 'a1', n: 'α1', bod: 'Noradrenalín', t: 'Dregur saman slétta vöðva. Æðar þrengjast, sjáaldrið víkkar, hringvöðvar í þörmum og þvagblöðru herpast og hárin rísa.', liff: ['auga', 'magi', 'bladra'], b: 'Gu 733, 734' },
  { id: 'a2', n: 'α2', bod: 'Noradrenalín', t: 'Situr meðal annars á taugaendanum sjálfum og hemur frekari losun boðefnis. Þannig heldur kerfið aftur af sér.', liff: [], b: 'Gu 733' },
  { id: 'b1', n: 'β1', bod: 'Noradrenalín og adrenalín', t: 'Hraðar hjartslættinum og eykur kraft hjartavöðvans. Hann losar líka fitu úr fituvef.', liff: ['hjarta'], b: 'Gu 733, 734' },
  { id: 'b2', n: 'β2', bod: 'Adrenalín', t: 'Slakar á sléttum vöðvum. Berkjur víkka, æðar í vöðvum víkka, þarmar og blöðruveggur slakna, og lifrin losar glúkósa úr glýkógeni.', liff: ['berkjur', 'lifur', 'magi', 'bladra'], b: 'Gu 733, 734' },
  { id: 'b3', n: 'β3', bod: 'Noradrenalín og adrenalín', t: 'Er einkum á fituvef og kveikir varmamyndun.', liff: [], b: 'Gu 733' },
  { id: 'm', n: 'Múskarínviðtaki', bod: 'Asetýlkólín', t: 'Er á öllum líffærum sem eftirhnoðafrumur með asetýlkólín örva: allt seftaugakerfið, og líka svitakirtlarnir, sem fá driftaugar en nota samt asetýlkólín.', liff: ['auga', 'munnvatn', 'hjarta', 'berkjur', 'magi', 'bladra', 'sviti'], b: 'Gu 731, 733' },
  { id: 'n', n: 'Nikótínviðtaki', bod: 'Asetýlkólín', t: 'Er í öllum taugahnoðum dultaugakerfisins, á frumum nýrnahettumergsins og í taugavöðvamótum beinagrindarvöðva.', liff: ['merg'], b: 'Gu 733' },
]
const UT: Horn = { fra: [4.6, 1, 2.1], a: [0, -0.06, 0] }, IN: Horn = { fra: [4.9, 0.3, 0.5], a: [0, -0.1, 0] }, SU: Horn = { fra: [7.4, 1.2, 2.4], a: [0, -0.12, -0.05] }, HE: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }, AN: Horn = { fra: [2.6, 4.2, 15.6], a: [0, 3.35, 0] }, VD: Horn = { fra: [2.3, 4.1, 18.8], a: [0, 3.3, 0] }
const sam = <T,>(a: T[]) => [...a].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])

export default function Heili({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('heili'), [syn, setSyn] = useState<Syn>('utan'), [val, setVal] = useState<string | null>(null)
  const [rod, setRod] = useState(() => sam(LEIKUR)), [li, setLi] = useState(0), [rangt, setRangt] = useState<string | null>(null), [rett, setRett] = useState(false), [villur, setVillur] = useState(0)
  const [tre, setTre] = useState('mtk'), [stada, setStada] = useState<'drif' | 'sef'>('drif'), [ai, setAi] = useState(0), [asvar, setAsvar] = useState(''), [vi, setVi] = useState(0)
  useEffect(() => { setVal(null); setSyn('utan'); setAsvar('') }, [ham])
  const synTakkar = <div className="valkostir i-rod">{([['utan', 'Utan frá'], ['midja', 'Skorinn í miðju'], ['sundur', 'Sundurtekinn']] as const).map(([s, t]) => <button key={s} type="button" aria-pressed={syn === s} onClick={() => setSyn(s)}>{t}</button>)}</div>
  const D = val ? HLUTAR[val] : null
  const dypra = val ? DYPRA[val] : null
  const hBlad = <>{D ? <><h2>{D.n}</h2><Mal className="meginmal lagmark">{D.t} <H b={D.b} r={D.r} /></Mal></> : <><h2>Smelltu á hluta heilans</h2><Mal className="meginmal lagmark">Þessi kafli er yfirlitið. Kaflinn <b>Heilinn</b> tekur svo hvert kerfi fyrir sig og leyfir þér að fikta í því. Vinstra hvelið er ráðandi fyrir tungumál og rökhugsun hjá um 95% fólks, en það hægra er sérhæfðara fyrir tónlist, rýmisskyn og raddblæ. <H b="Gu 701, 702" /></Mal></>}
    <div className="takkar">{dypra ? <button type="button" onClick={() => stokkva(`/heilinn/${dypra[0]}`)}>Sjá í Heilanum: {dypra[1]}</button> : <button type="button" onClick={() => stokkva('/heilinn')}>Opna kaflann Heilinn</button>}</div>{synTakkar}
    <div className="valkostir i-rod">{Object.keys(HLUTAR).filter((k) => syn === 'utan' ? !HLUTAR[k].syn || HLUTAR[k].syn === 'utan' : syn === 'midja' ? HLUTAR[k].syn === 'midja' : HLUTAR[k].syn === 'sundur' || HLUTAR[k].syn === 'midja').map((k) => <button key={k} type="button" aria-pressed={val === k} onClick={() => setVal(val === k ? null : k)}>{HLUTAR[k].n}</button>)}</div></>
  // Leikurinn
  const L = rod[li], lVelja = (n: string) => { if (rett || !L) return; if (L.s.includes(n)) { setRett(true); setRangt(null) } else { setRangt(n); setVillur(villur + 1) } }
  const [visb, setVisb] = useState(false), kostir = useMemo(() => (L ? sam([L.s[0], ...sam([...new Set(LEIKUR.filter((x) => x.syn === L.syn).map((x) => x.s[0]))].filter((x) => !L.s.includes(x))).slice(0, 2)]) : []), [L])
  useEffect(() => { setVisb(false); if (ham === 'leikur' && L) setSyn(L.syn) }, [ham, li, rod])
  const lBlad = !L ? <><h2>Þú fannst allt</h2><Mal>Villur á leiðinni: {villur}.</Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setRod(sam(LEIKUR)); setLi(0); setVillur(0); setRett(false) }}>Aftur</button></div></> : (
    <><p className="talning">{li + 1} / {rod.length}</p><h2>{L.q}</h2>{!rett && <p className="undirtitill">Hvaða hluti heilans sér um þetta? Smelltu á hann á myndinni.</p>}
      <div className="lagmark">{rett ? <><p className="domur rett">{nofn[L.s[0]]}</p><Mal>{L.x} <H b={L.b} r={L.r} /></Mal></> : rangt ? <p className="domur rangt">Þetta er {nofn[rangt].toLowerCase()}. Reyndu aftur.</p> : null}{!rett && visb && <div className="valkostir i-rod">{kostir.map((k) => <button key={k} type="button" onClick={() => lVelja(k)}>{nofn[k]}</button>)}</div>}</div>
      <div className="takkar">{!rett && !visb && <button type="button" className="adal" onClick={() => setVisb(true)}>Vísbending</button>}{rett ? <button type="button" className="adal" onClick={() => { setLi(li + 1); setRett(false); setRangt(null) }}>Næsta</button> : <button type="button" onClick={() => { setRett(true); setVillur(villur + 1); setRangt(null) }}>Sýna svarið</button>}</div></>
  )
  const T = TRE.find((x) => x.k === tre)!
  const kBlad = <><h2>{T.n}</h2><Mal>{T.t} <H b={T.b} /></Mal><div className="taugatre">{TRE.map((x) => <button key={x.k} type="button" style={{ marginLeft: x.d * 22 }} aria-pressed={x.k === tre} onClick={() => setTre(x.k)}>{x.n}</button>)}</div></>
  // Drif eða sef
  const org = ROD[ai], A = org ? AHRIF[org] : null, rettA = A ? (stada === 'drif' ? A.d : A.s) : '', ak = useMemo(() => (A ? sam([A.d, A.s]) : []), [ai])
  const byrja = (s: 'drif' | 'sef') => { setStada(s); setAi(0); setAsvar('') }
  const aBlad = (
    <><div className="valkostir i-rod"><button type="button" aria-pressed={stada === 'drif'} onClick={() => byrja('drif')}>Hundur eltir þig</button><button type="button" aria-pressed={stada === 'sef'} onClick={() => byrja('sef')}>Þú hvílist eftir mat</button></div>
      {A ? <><p className="talning">{stada === 'drif' ? 'Driftaugakerfið' : 'Seftaugakerfið'}, {ai + 1} / {ROD.length}</p><h2>{A.q}</h2><div className="valkostir">{ak.map((x) => <button key={x} type="button" className={asvar ? (x === rettA ? 'svar-rett' : x === asvar ? 'svar-rangt' : 'dauft') : ''} onClick={() => { if (!asvar) setAsvar(x) }}>{x}</button>)}</div>
        {asvar && <><Mal>{stada === 'drif' ? A.dx : A.sx} <H b="Gu 734, 735; Me 69" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setAi(ai + 1); setAsvar('') }}>Næsta</button></div></>}</>
        : <><h2>{stada === 'drif' ? 'Tilbúin í átök' : 'Hvíld og melting'}</h2><Mal>{stada === 'drif' ? 'Driftaugakerfið virkjar orkuforða, hækkar hjartslátt og þrýsting og sendir blóð til vöðva — og adrenalín úr nýrnahettumerg lengir áhrifin um allan líkamann.' : 'Seftaugakerfið hægir á hjartanu, örvar meltingu og sparar orku. Hnoðin liggja við sjálf líffærin svo áhrifin verða staðbundnari.'} <H b="Gu 731, 734, 736; Me 68" /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => byrja(stada === 'drif' ? 'sef' : 'drif')}>{stada === 'drif' ? 'Prófa hvíldina' : 'Prófa flóttann'}</button></div></>}
      <ul className="lykill"><li><i style={{ background: stada === 'drif' ? LIT_T.driftF : LIT_T.sefF }} />Fyrirhnoðafruma, {stada === 'drif' ? 'stutt' : 'löng'}</li><li><i style={{ background: stada === 'drif' ? LIT_T.driftE : LIT_T.sefE }} />Eftirhnoðafruma, {stada === 'drif' ? 'löng' : 'stutt'}</li></ul></>
  )
  // Viðtakarnir
  const V = VIDTAKAR[vi]
  const vBlad = (
    <><h2>{V.n}</h2><Mal className="meginmal lagmark">{V.t} <H b={V.b} /></Mal>
      <p className="domur" role="status">Boðefnið er {V.bod.toLowerCase()}{V.liff.length ? ` · ${V.liff.length} staðir lýsa` : ''}</p>
      <div className="valkostir i-rod">{VIDTAKAR.map((x, k) => <button key={x.id} type="button" aria-pressed={k === vi} onClick={() => setVi(k)}>{x.n}</button>)}</div>
      <Mal className="smatt">Driftaugakerfið notar noradrenalín á alla þessa staði nema svitakirtla og hnoðin, og adrenalín úr nýrnahettumergnum berst með blóðinu á sömu viðtaka. Seftaugakerfið notar asetýlkólín alls staðar. <H b="Gu 731, 736" /></Mal></>
  )
  const blad = ham === 'heili' ? hBlad : ham === 'leikur' ? lBlad : ham === 'kerfi' ? kBlad : ham === 'ans' ? aBlad : ham === 'vidtakar' ? vBlad : <Prof spurningar={SPURN} />
  // Málstöðvarnar eru blettir á yfirborðinu, ekki heil blöð, svo valið lýsi ekki öllu blaðinu.
  const malstod = val === 'broca' || val === 'wernicke' ? val : null
  const heilinn = ham === 'heili' || ham === 'leikur' || ham === 'prof', nu = ham === 'leikur' && L ? (rett ? L.s : []) : val && !malstod ? [val] : []
  const org2 = ham === 'ans' && A ? org : null
  return (
    <Leiksvid titill="Taugakerfið" heim={heim} ham={ham} hamir={[['heili', 'Heilinn'], ['leikur', 'Hvar gerist það?'], ['kerfi', 'Skipulagið'], ['ans', 'Drif eða sef'], ['vidtakar', 'Viðtakarnir'], ['prof', 'Prófa mig']]} onHam={setHam} lykill={ham + (ham === 'leikur' ? li : ham === 'ans' ? stada + ai : ham === 'vidtakar' ? vi : '')} blad={blad}>
      {heilinn ? <Strigi key="h" horn={syn === 'utan' ? UT : syn === 'midja' ? IN : SU} hlidrun={0.12} ljomi={0.3} min={1.5} max={14} lysing="Heili sem hægt er að skera og taka í sundur"><Suspense fallback={null}><Heilinn syn={syn} valid={nu} nofn={ham === 'leikur' && !rett ? {} : nofn} stadir={ham === 'heili'} onVelja={ham === 'leikur' ? lVelja : ham === 'heili' ? (n) => setVal(val === n ? null : n) : () => {}} malstod={ham === 'heili' ? malstod : null} /></Suspense></Strigi>
        : <Strigi key="l" horn={ham === 'ans' ? AN : ham === 'vidtakar' ? VD : HE} hlidrun={ham === 'kerfi' ? 0.07 : 0.1} ljomi={0.35} max={44} lysing="Líkami með taugum"><Suspense fallback={null}><Taugalikami synd={ham === 'kerfi' ? T.synd : ham === 'vidtakar' ? BAEDI : TOMT} stada={ham === 'ans' ? stada : null} valid={org2} svar={!!asvar} hopur={ham === 'vidtakar' && V.liff.length ? V.liff : undefined} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
const TOMT = {}
const BAEDI = { drift: 0.4, sef: 0.4 }
