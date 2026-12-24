import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { Heilinn, Hnevidbragd, LIT_T, RV, rvSkref, Taugalikami, type Skadi, type Syn, type Taugahopur } from './Senur'

type Ham = 'heili' | 'leikur' | 'kerfi' | 'ans' | 'vidbragd' | 'prof'
interface H1 { n: string; t: string; b?: string; r?: string[]; syn?: Syn }
const HLUTAR: Record<string, H1> = {
  ennisblad: { n: 'Ennisblað', t: 'Fremst er framhluti ennisbarkar: persónuleiki, dómgreind, áætlanir og siðferði. Broca-svæðið er hér líka.', b: '255' },
  hreyfiborkur: { n: 'Hreyfibörkur', t: 'Fellingin framan við miðskoruna. Stýrir viljastýrðum hreyfingum á gagnstæðri hlið líkamans.', b: '255' },
  skynborkur: { n: 'Líkamsskynbörkur', t: 'Fellingin aftan við miðskoruna. Tekur við snertingu, sársauka, hita og stöðuskyni og staðsetur það nákvæmlega.', b: '254' },
  hvirfilblad: { n: 'Hvirfilblað', t: 'Túlkar líkamsskynið. Með því þekkir þú lögun og áferð hlutar án þess að sjá hann.', b: '254, 255' },
  gagnaugablad: { n: 'Gagnaugablað', t: 'Hér er heyrnarbörkurinn. Lyktarbörkurinn er innanvert í blaðinu.', b: '254, 255' },
  hnakkablad: { n: 'Hnakkablað', t: 'Sjónbörkurinn. Sjóntengslasvæðið ber það sem þú sérð saman við fyrri reynslu.', b: '254, 255' },
  gyrdill: { n: 'Gyrðilfelling', t: 'Hluti randkerfisins. Tengist tilfinningum, athöfnum og minni.', b: '253', r: ['rolls'], syn: 'midja' },
  dreki: { n: 'Dreki', t: 'Hluti randkerfisins. Nauðsynlegur til að mynda nýjar minningar.', b: '253', r: ['mcdonald'], syn: 'sundur' },
  mandla: { n: 'Mandla', t: 'Hluti randkerfisins. Tengist ótta og tilfinningalegu minni.', b: '253', r: ['mcdonald'], syn: 'sundur' },
  hvelatengsl: { n: 'Hvelatengsl', t: 'Hvítt efni sem tengir heilahvelin saman. Hvort hvelið fær þannig að vita hvað hitt gerir.', b: '253', syn: 'midja' },
  djupkjarnar: { n: 'Djúpkjarnar', t: 'Grátt efni djúpt í hvelunum. Hjálpa til við að hefja og stöðva hreyfingar og stilla vöðvaspennu.', b: '253', syn: 'sundur' },
  stuka: { n: 'Stúka', t: 'Áframsendir nær öll skynboð til heilabarkarins. Á þátt í að halda meðvitund.', b: '251, 259', syn: 'midja' },
  undirstuka: { n: 'Undirstúka', t: 'Stýrir dultaugakerfinu og heiladingli. Stillir líkamshita, hungur, þorsta og dægursveiflur.', b: '251, 259', syn: 'midja' },
  heiladingull: { n: 'Heiladingull', t: 'Kirtill undir stjórn undirstúkunnar. Geymir líka vasópressín og oxýtósín frá henni.', b: '251', syn: 'midja' },
  heilakongull: { n: 'Heilaköngull', t: 'Seytir melatóníni.', b: '259', syn: 'midja' },
  midheili: { n: 'Miðheili', t: 'Stýrir hreyfingum höfuðs, augna og bols sem svari við því sem þú sérð og heyrir.', b: '259', syn: 'midja' },
  bru: { n: 'Brú', t: 'Vinnur með mænukylfunni að stjórn öndunar. Upptök heilatauga V til VIII.', b: '259', syn: 'midja' },
  maenukylfa: { n: 'Mænukylfa', t: 'Stýrir hjartslætti, vídd æða og öndun. Hefur líka stöðvar fyrir kyngingu, uppköst, hósta og hnerra.', b: '259', syn: 'midja' },
  litliheili: { n: 'Litli heili', t: 'Samhæfir hreyfingar og stýrir líkamsstöðu og jafnvægi. Áfengi hamlar honum og þess vegna verður göngulagið óstöðugt.', b: '251', syn: 'utan' },
  broca: { n: 'Broca-svæði', t: 'Í ennisblaði, hjá 97% fólks í vinstra hveli. Kemur orðunum á vöðvana sem mynda talið.', b: '255' },
  wernicke: { n: 'Wernicke-svæði', t: 'Í vinstra gagnauga- og hvirfilblaði. Túlkar merkingu talaðra orða.', b: '255' },
}
const nofn = Object.fromEntries(Object.entries(HLUTAR).map(([k, v]) => [k, v.n]))
const LEIKUR: { q: string; s: string[]; syn: Syn; x: string; b: string; r?: string[] }[] = [
  { q: 'Fluga sest á höndina og þú veist nákvæmlega hvar hún er.', s: ['skynborkur'], syn: 'utan', x: 'Líkamsskynbörkurinn staðsetur snertinguna.', b: '254' },
  { q: 'Þú ákveður að hreyfa stórutána.', s: ['hreyfiborkur'], syn: 'utan', x: 'Hreyfibörkurinn sendir boðin til vöðva á gagnstæðri hlið.', b: '255' },
  { q: 'Þú sérð rautt ljós.', s: ['hnakkablad'], syn: 'utan', x: 'Frumsjónbörkurinn er í hnakkablaðinu.', b: '254' },
  { q: 'Þú heyrir uppáhaldslagið þitt.', s: ['gagnaugablad'], syn: 'utan', x: 'Heyrnarbörkurinn er í gagnaugablaðinu.', b: '254' },
  { q: 'Þú hugsar um afleiðingarnar og hættir við.', s: ['ennisblad'], syn: 'utan', x: 'Framhluti ennisbarkar sér um dómgreind og framsýni.', b: '255' },
  { q: 'Þú stendur á einum fæti án þess að detta.', s: ['litliheili'], syn: 'utan', x: 'Litli heili stýrir jafnvægi og líkamsstöðu.', b: '251' },
  { q: 'Blóðþrýstingurinn fellur og hjartað þarf að slá hraðar.', s: ['maenukylfa'], syn: 'midja', x: 'Hjarta- og æðastjórnstöðin er í mænukylfunni.', b: '259' },
  { q: 'Þér er of heitt og þig þyrstir.', s: ['undirstuka'], syn: 'midja', x: 'Undirstúkan er hitastillir líkamans og stýrir líka þorsta og hungri.', b: '251, 259' },
  { q: 'Skynboð frá líkamanum eru send áfram til barkarins.', s: ['stuka'], syn: 'midja', x: 'Nær öll skynboð fara um stúkuna.', b: '259' },
  { q: 'Hægra hvelið fær að vita hvað það vinstra gerði.', s: ['hvelatengsl'], syn: 'midja', x: 'Símar hvelatengslanna liggja á milli hvelanna.', b: '253' },
  { q: 'Þú lítur ósjálfrátt í átt að leiftri.', s: ['midheili'], syn: 'midja', x: 'Efri hólar miðheilans samhæfa augu og höfuð við sjónáreiti.', b: '259' },
  { q: 'Öndunarstöðin í mænukylfunni fær aðstoð úr næstu hæð fyrir ofan.', s: ['bru'], syn: 'midja', x: 'Öndunarhópur brúarinnar stillir öndunina með mænukylfunni.', b: '259' },
  { q: 'Það dimmir og melatónín losnar.', s: ['heilakongull'], syn: 'midja', x: 'Heilaköngullinn seytir melatóníni.', b: '259' },
  { q: 'Handleggirnir sveiflast af sjálfu sér þegar þú gengur.', s: ['djupkjarnar'], syn: 'sundur', x: 'Djúpkjarnarnir stýra ómeðvituðum vöðvasamdrætti.', b: '253' },
  { q: 'Þú verður skyndilega hrædd eða hræddur.', s: ['mandla'], syn: 'sundur', x: 'Randkerfið stýrir tilfinningum og mandlan tengist einkum ótta.', b: '253', r: ['mcdonald'] },
]
const TRE: { k: string; d: number; n: string; synd: Partial<Record<Taugahopur, number>>; t: string; b: string }[] = [
  { k: 'mtk', d: 0, n: 'Miðtaugakerfi', synd: { heili: 1, maena: 1 }, t: 'Heili og mæna. Vinna úr skynboðum og eru uppspretta hugsana, tilfinninga og minninga.', b: '222, 223' },
  { k: 'heili', d: 1, n: 'Heili', synd: { heili: 1 }, t: 'Um 85 milljarðar taugafrumna. Grátt efni er yst í hvelunum og hvítt efni innar.', b: '222, 252' },
  { k: 'maena', d: 1, n: 'Mæna', synd: { maena: 1 }, t: 'Um 100 milljónir taugafrumna. Ber boð upp og niður og stýrir mænuviðbrögðum. Grátt efni er innst, H-laga.', b: '222, 241, 243' },
  { k: 'utk', d: 0, n: 'Úttaugakerfi', synd: { heilat: 1, maenut: 1 }, t: 'Allur taugavefur utan heila og mænu: 12 pör heilatauga, 31 par mænutauga, taugahnoð og skynnemar.', b: '223, 224' },
  { k: 'vil', d: 1, n: 'Viltaugakerfi', synd: { maenut: 1, heilat: 0.6 }, t: 'Hreyfihluti þess stýrir beinagrindarvöðvum og er háður vilja. Ein hreyfitaugafruma nær alla leið að vöðvanum.', b: '224, 266' },
  { k: 'dul', d: 1, n: 'Dultaugakerfi', synd: { drift: 0.9, sef: 0.9 }, t: 'Ósjálfrátt. Stýrir sléttum vöðvum, hjarta og kirtlum. Tvær hreyfitaugafrumur í röð með hnoði á milli.', b: '224, 266' },
  { k: 'drift', d: 2, n: 'Driftaugakerfi', synd: { drift: 1, maena: 0.6 }, t: 'Kemur úr brjóst- og efsta lendarhluta mænu. Hnoðin eru nálægt hryggnum. Undirbýr átök.', b: '268, 271' },
  { k: 'sef', d: 2, n: 'Seftaugakerfi', synd: { sef: 1, maena: 0.4 }, t: 'Kemur úr heilastofni og spjaldhluta mænu. Flökkutaugin ber um 80% boðanna. Hnoðin eru við líffærin.', b: '269' },
  { k: 'ens', d: 2, n: 'Þarmataugakerfi', synd: { ens: 1 }, t: 'Yfir 100 milljónir taugafrumna í vegg meltingarvegarins. Bókin telur það til dultaugakerfisins en í glósunum er það sérstakur flokkur.', b: '224' },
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
const VSK: [string, string, string][] = [
  ['Hamarinn slær', 'Höggið á hnéskeljarbandið togar í fjórhöfða lærisins.', '243, 244'], ['1. Skynnemi', 'Vöðvaspólur í vöðvanum nema teygjuna og kveikja boð.', '243, 244'], ['2. Skyntaugafruma', 'Boðið fer um afturrót inn í mænuna. Frumubolurinn er í hnoðinu.', '241, 244'], ['3. Úrvinnsla', 'Í gráa efninu örvar skyntaugafruman hreyfitaugafrumu beint. Boð fer líka til heilans.', '243, 244'], ['4. Hreyfitaugafruma', 'Boðið fer út um framrótina.', '241, 244'], ['5. Svarandi vefur', 'Fjórhöfðinn dregst saman og réttir úr hnénu.', '244'], ['Viðbragð', 'Hröð og ósjálfráð svörun við áreiti. Sláðu á hnéð og fylgdu boðinu.', '243'],
]
const SKADAR: Record<Skadi, { n: string; ja: boolean; x: string; b: string }> = {
  enginn: { n: 'Ekkert', ja: true, x: '', b: '244' }, skyn: { n: 'Skyntaugin', ja: false, x: 'Boðið kemst ekki inn í mænuna.', b: '244' }, hreyfi: { n: 'Hreyfitaugin', ja: false, x: 'Mænan fær boðið en vöðvinn aldrei.', b: '244' }, heili: { n: 'Leiðin til heilans', ja: true, x: 'Úrvinnslan er í mænunni. Heilinn þarf ekki að taka þátt.', b: '243' },
}
const SPURN: Spurn[] = [
  { q: 'Hvað tilheyrir miðtaugakerfinu?', o: ['Heili og mæna', 'Heilataugar og mænutaugar', 'Taugahnoð og skynnemar', 'Drif- og seftaugakerfi'], x: 'Allt hitt er í úttaugakerfinu.', b: '222, 223' },
  { q: 'Hve mörg pör eru af heilataugum og mænutaugum?', o: ['12 og 31', '10 og 24', '31 og 12', '12 og 33'], x: 'Mænutaugarnar skiptast í 8 háls-, 12 brjóst-, 5 lendar-, 5 spjald- og 1 rófutaug.', b: '224, 242' },
  { q: 'Hvaða hluti heilans stýrir hjartslætti og vídd æða?', o: ['Mænukylfa', 'Stúka', 'Litli heili', 'Hnakkablað'], x: 'Hjarta- og æðastjórnstöðin er þar.', b: '259' },
  { q: 'Hvað gerist oft þegar litli heili skaddast?', o: ['Samhæfing hreyfinga tapast', 'Sjónin tapast', 'Öndun stöðvast', 'Málskilningur tapast'], x: 'Það heitir ataxía.', b: '251' },
  { q: 'Hvar eru upptök driftaugakerfisins?', o: ['Í brjóst- og efsta lendarhluta mænu', 'Í heilastofni og spjaldhluta mænu', 'Í heilaberki', 'Í hálshluta mænu'], x: 'Seftaugakerfið kemur úr heilastofni og spjaldhluta mænu.', b: '268, 269' },
  { q: 'Hvaða taug ber um 80% seftaugaboðanna?', o: ['Flökkutaug (X)', 'Augntaug (II)', 'Settaug', 'Þindartaug'], x: 'Hún nær til hjarta, öndunarvegar og stórs hluta meltingarvegarins.', b: '269' },
  { q: 'Hvaða boðefni losa allar fyrirhnoðafrumur dultaugakerfisins?', o: ['Asetýlkólín', 'Noradrenalín', 'Dópamín', 'GABA'], x: 'Flestar eftirhnoðafrumur driftaugakerfisins losa noradrenalín.', b: '271' },
  { q: 'Hvers vegna eru áhrif driftaugakerfisins langvinnari?', o: ['Noradrenalín brotnar hægar niður og hormón bætast við', 'Taugarnar eru styttri', 'Boðin eru sterkari', 'Það hefur fleiri heilataugar'], x: 'Nýrnahettumergurinn losar adrenalín og noradrenalín í blóðið.', b: '271' },
  { q: 'Hvernig eru frumurnar í seftaugakerfinu?', o: ['Löng fyrirhnoðafruma og stutt eftirhnoðafruma', 'Stutt fyrirhnoðafruma og löng eftirhnoðafruma', 'Báðar langar', 'Aðeins ein fruma'], x: 'Hnoðin eru við líffærið eða í vegg þess.', b: '269' },
  { q: 'Hvað fer um afturrót mænutaugar?', o: ['Aðeins skynboð', 'Aðeins hreyfiboð', 'Bæði skyn- og hreyfiboð', 'Mænuvökvi'], x: 'Hreyfiboðin fara út um framrótina.', b: '241' },
  { q: 'Hver er rétt röð í viðbragðsboga?', o: ['Skynnemi, skyntaug, úrvinnsla, hreyfitaug, svarandi vefur', 'Skyntaug, skynnemi, hreyfitaug, úrvinnsla, svarandi vefur', 'Hreyfitaug, úrvinnsla, skyntaug, skynnemi, svarandi vefur', 'Skynnemi, hreyfitaug, úrvinnsla, skyntaug, svarandi vefur'], x: 'Hnéviðbragðið er dæmi um slíkan boga.', b: '243, 244' },
  { q: 'Manneskja skilur tal en á erfitt með að tala. Hvaða svæði er líklega skaddað?', o: ['Broca-svæði', 'Wernicke-svæði', 'Sjónbörkur', 'Líkamsskynbörkur'], x: 'Skaði á Wernicke-svæði truflar hins vegar málskilninginn.', b: '255, 256' },
  { q: 'Hvaða heilahvel stýrir hægri hendi?', o: ['Það vinstra', 'Það hægra', 'Bæði jafnt', 'Litli heili einn'], x: 'Brautirnar víxlast á leiðinni.', b: '258' },
]
const UT: Horn = { fra: [4.6, 1, 2.1], a: [0, -0.06, 0] }, IN: Horn = { fra: [4.9, 0.3, 0.5], a: [0, -0.1, 0] }, SU: Horn = { fra: [7.4, 1.2, 2.4], a: [0, -0.12, -0.05] }, HE: Horn = { fra: [0, 0.6, 32.5], a: [0, -0.7, 0] }, AN: Horn = { fra: [2.6, 4.2, 15.6], a: [0, 3.35, 0] }, HN: Horn = { fra: [-17.6, 2.4, 3], a: [0, 0.45, -1.2] }
const sam = <T,>(a: T[]) => [...a].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])

export default function Heili({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('heili'), [syn, setSyn] = useState<Syn>('utan'), [val, setVal] = useState<string | null>(null)
  const [rod, setRod] = useState(() => sam(LEIKUR)), [li, setLi] = useState(0), [rangt, setRangt] = useState<string | null>(null), [rett, setRett] = useState(false), [villur, setVillur] = useState(0)
  const [tre, setTre] = useState('mtk'), [stada, setStada] = useState<'drif' | 'sef'>('drif'), [ai, setAi] = useState(0), [asvar, setAsvar] = useState(''), [skadi, setSkadi] = useState<Skadi>('enginn'), [spa, setSpa] = useState<boolean | null>(null), [, tik] = useState(0)
  useEffect(() => { setVal(null); setSyn('utan'); setAsvar(''); RV.t = 99 }, [ham])
  useEffect(() => { if (ham !== 'vidbragd') return; const id = setInterval(() => tik((n) => n + 1), 90); return () => clearInterval(id) }, [ham])
  const synTakkar = <div className="valkostir i-rod">{([['utan', 'Utan frá'], ['midja', 'Skorinn í miðju'], ['sundur', 'Sundurtekinn']] as const).map(([s, t]) => <button key={s} type="button" aria-pressed={syn === s} onClick={() => setSyn(s)}>{t}</button>)}</div>
  const D = val ? HLUTAR[val] : null
  const hBlad = <>{D ? <><h2>{D.n}</h2><p className="meginmal lagmark">{D.t} <H b={D.b} r={D.r} /></p></> : <><h2>Smelltu á hluta heilans</h2><p className="meginmal lagmark">Vinstra hvelið er mikilvægara fyrir mál og rökhugsun hjá flestum. Það hægra fyrir tónlist, andlit og rýmisskyn. <H b="258" /></p></>}{synTakkar}
    <div className="valkostir i-rod">{Object.keys(HLUTAR).filter((k) => syn === 'utan' ? !HLUTAR[k].syn || HLUTAR[k].syn === 'utan' : syn === 'midja' ? HLUTAR[k].syn === 'midja' : HLUTAR[k].syn === 'sundur' || HLUTAR[k].syn === 'midja').map((k) => <button key={k} type="button" aria-pressed={val === k} onClick={() => setVal(val === k ? null : k)}>{HLUTAR[k].n}</button>)}</div></>
  // Leikurinn
  const L = rod[li], lVelja = (n: string) => { if (rett || !L) return; if (L.s.includes(n)) { setRett(true); setRangt(null) } else { setRangt(n); setVillur(villur + 1) } }
  useEffect(() => { if (ham === 'leikur' && L) setSyn(L.syn) }, [ham, li, rod])
  const lBlad = !L ? <><h2>Þú fannst allt</h2><p className="meginmal">Villur á leiðinni: {villur}.</p><div className="takkar"><button type="button" className="adal" onClick={() => { setRod(sam(LEIKUR)); setLi(0); setVillur(0); setRett(false) }}>Aftur</button></div></> : (
    <><p className="talning">{li + 1} / {rod.length}. Smelltu á réttan stað</p><h2>{L.q}</h2>
      <div className="lagmark">{rett ? <><p className="domur rett">{nofn[L.s[0]]}</p><p className="meginmal">{L.x} <H b={L.b} r={L.r} /></p></> : rangt ? <p className="domur rangt">Þetta er {nofn[rangt].toLowerCase()}. Reyndu aftur.</p> : null}</div>
      <div className="takkar">{rett ? <button type="button" className="adal" onClick={() => { setLi(li + 1); setRett(false); setRangt(null) }}>Næsta</button> : <button type="button" onClick={() => { setRett(true); setVillur(villur + 1); setRangt(null) }}>Sýna svarið</button>}</div>{!rett && synTakkar}</>
  )
  const T = TRE.find((x) => x.k === tre)!
  const kBlad = <><h2>{T.n}</h2><p className="meginmal">{T.t} <H b={T.b} /></p><div className="taugatre">{TRE.map((x) => <button key={x.k} type="button" style={{ marginLeft: x.d * 22 }} aria-pressed={x.k === tre} onClick={() => setTre(x.k)}>{x.n}</button>)}</div></>
  // Drif eða sef
  const org = ROD[ai], A = org ? AHRIF[org] : null, rettA = A ? (stada === 'drif' ? A.d : A.s) : '', ak = useMemo(() => (A ? sam([A.d, A.s]) : []), [ai])
  const byrja = (s: 'drif' | 'sef') => { setStada(s); setAi(0); setAsvar('') }
  const aBlad = (
    <><div className="valkostir i-rod"><button type="button" aria-pressed={stada === 'drif'} onClick={() => byrja('drif')}>Hundur eltir þig</button><button type="button" aria-pressed={stada === 'sef'} onClick={() => byrja('sef')}>Þú hvílist eftir mat</button></div>
      {A ? <><p className="talning">{stada === 'drif' ? 'Driftaugakerfið' : 'Seftaugakerfið'}, {ai + 1} / {ROD.length}</p><h2>{A.q}</h2><div className="valkostir">{ak.map((x) => <button key={x} type="button" className={asvar ? (x === rettA ? 'svar-rett' : x === asvar ? 'svar-rangt' : 'dauft') : ''} onClick={() => { if (!asvar) setAsvar(x) }}>{x}</button>)}</div>
        {asvar && <><p className="meginmal">{stada === 'drif' ? A.dx : A.sx} <H b="271, 272" /></p><div className="takkar"><button type="button" className="adal" onClick={() => { setAi(ai + 1); setAsvar('') }}>Næsta</button></div></>}</>
        : <><h2>{stada === 'drif' ? 'Tilbúin í átök' : 'Hvíld og melting'}</h2><p className="meginmal">{stada === 'drif' ? 'Driftaugakerfið losar orku og flýtir blóði og súrefni til vöðva. Ein fyrirhnoðafruma getur örvað 20 eða fleiri eftirhnoðafrumur og áhrifin verða víðtæk.' : 'Seftaugakerfið sparar orku og byggir upp forða. Fyrirhnoðafruman tengist fáum frumum og áhrifin eru staðbundin.'} <H b="269, 271" /></p><div className="takkar"><button type="button" className="adal" onClick={() => byrja(stada === 'drif' ? 'sef' : 'drif')}>{stada === 'drif' ? 'Prófa hvíldina' : 'Prófa flóttann'}</button></div></>}
      <ul className="lykill"><li><i style={{ background: stada === 'drif' ? LIT_T.driftF : LIT_T.sefF }} />Fyrirhnoðafruma, {stada === 'drif' ? 'stutt' : 'löng'}</li><li><i style={{ background: stada === 'drif' ? LIT_T.driftE : LIT_T.sefE }} />Eftirhnoðafruma, {stada === 'drif' ? 'löng' : 'stutt'}</li></ul></>
  )
  const sk = rvSkref(RV.t), stopp = skadi === 'skyn' ? 2 : skadi === 'hreyfi' ? 4 : 9, lokid = RV.t > 7 && RV.t < 90, V = VSK[Math.min(sk, stopp)], S = SKADAR[skadi]
  const vBlad = (
    <><h2>{lokid && spa !== null ? (spa === S.ja ? 'Rétt hjá þér' : 'Ekki rétt') : V[0]}</h2><p className="meginmal lagmark">{lokid && skadi !== 'enginn' ? <>{S.ja ? 'Viðbragðið virkar.' : 'Ekkert viðbragð.'} {S.x} <H b={S.b} /></> : <>{V[1]} <H b={V[2]} /></>}</p>
      {skadi === 'enginn' || spa !== null ? <div className="takkar"><button type="button" className="adal" onClick={() => { RV.t = 0 }}>Slá á hnéð</button></div> : <><p className="talning">Virkar viðbragðið samt?</p><div className="takkar"><button type="button" onClick={() => { setSpa(true); RV.t = 0 }}>Já</button><button type="button" onClick={() => { setSpa(false); RV.t = 0 }}>Nei</button></div></>}
      <p className="talning">Hvað er skaddað?</p><div className="valkostir i-rod">{(Object.keys(SKADAR) as Skadi[]).map((k) => <button key={k} type="button" aria-pressed={skadi === k} onClick={() => { setSkadi(k); setSpa(null) }}>{SKADAR[k].n}</button>)}</div></>
  )
  const blad = ham === 'heili' ? hBlad : ham === 'leikur' ? lBlad : ham === 'kerfi' ? kBlad : ham === 'ans' ? aBlad : ham === 'vidbragd' ? vBlad : <Prof spurningar={SPURN} />
  const heilinn = ham === 'heili' || ham === 'leikur' || ham === 'prof', nu = ham === 'leikur' && L ? (rett ? L.s : []) : val && val !== 'broca' && val !== 'wernicke' ? [val] : val === 'broca' ? ['ennisblad'] : val === 'wernicke' ? ['gagnaugablad'] : []
  const org2 = ham === 'ans' && A ? org : null
  return (
    <Leiksvid titill="Taugakerfið" heim={heim} ham={ham} hamir={[['heili', 'Heilinn'], ['leikur', 'Hvar gerist það?'], ['kerfi', 'Skipulagið'], ['ans', 'Drif eða sef'], ['vidbragd', 'Hnéviðbragðið'], ['prof', 'Prófa mig']]} onHam={setHam} lykill={ham + (ham === 'leikur' ? li : ham === 'ans' ? stada + ai : '')} blad={blad}>
      {heilinn ? <Strigi key="h" horn={syn === 'utan' ? UT : syn === 'midja' ? IN : SU} hlidrun={0.12} ljomi={0.3} min={1.5} max={14} lysing="Heili sem hægt er að skera og taka í sundur"><Suspense fallback={null}><Heilinn syn={syn} valid={nu} nofn={ham === 'leikur' && !rett ? {} : nofn} stadir={ham === 'heili'} onVelja={ham === 'leikur' ? lVelja : ham === 'heili' ? (n) => setVal(val === n ? null : n) : () => {}} /></Suspense></Strigi>
        : ham === 'vidbragd' ? <Strigi key="v" horn={HN} hlidrun={0.1} ljomi={0.35} max={44} lysing="Hné, læri og mænusneið með viðbragðsboga"><Suspense fallback={null}><Hnevidbragd skadi={skadi} /></Suspense></Strigi>
          : <Strigi key="l" horn={ham === 'ans' ? AN : HE} hlidrun={ham === 'ans' ? 0.1 : 0.07} ljomi={0.35} max={44} lysing="Líkami með taugum"><Suspense fallback={null}><Taugalikami synd={ham === 'kerfi' ? T.synd : TOMT} stada={ham === 'ans' ? stada : null} valid={org2} svar={!!asvar} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
const TOMT = {}
