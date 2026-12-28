/** Sef: Kynning, Leiðin og Líffærin svara. */
import { useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leidarkafli, Likamskafli, Svorin, type Stadur, type Svar } from './Dulkaflar'

type Kafli = 'kynning' | 'leidin' | 'svorin'
const KAFLAR: [Kafli, string][] = [['kynning', 'Kynning'], ['leidin', 'Leiðin'], ['svorin', 'Líffærin svara']], NAFN = 'Sef'

const STADIR: Stadur[] = [
  { id: 'stofn', n: 'Heilastofn', l: 'truncus encephali', p: [0, 6.5, -0.14], hl: -1, x: <>Hér byrjar mest af sefinu. Boðin fara út með fjórum heilataugum, III, VII, IX og X. <H b="Gu 730; Gr 45, 46" /></> },
  { id: 'andlit', n: 'Heilataugar III, VII og IX', p: [0.38, 6.44, 0.14], hl: 1, x: <>Þær sinna aðeins höfði og hálsi. Númer III þrengir sjáaldrið. VII og IX koma munnvatninu af stað og VII líka tárunum. <H b="Gu 730, 731; Gr 46" /></> },
  { id: 'flokku', n: 'Flökkutaug', l: 'nervus vagus, X', p: [0.24, 5.1, 0.1], hl: 1, x: <>Um 75% allra sefþráða eru í flökkutaugunum tveimur. Þær fara til hjarta, lungna, maga, lifrar og þarma. Sé skorið á þær missir maginn og þarmarnir spennuna og alvarleg hægðatregða getur fylgt. <H b="Gu 730, 737" /></> },
  { id: 'hnod', n: 'Taugahnoð við líffærin', p: [0.247, 4.27, 0.287], hl: 1, x: <>Hnoðin eru í vegg líffæranna eða rétt við þau, ekki við hrygginn eins og í drifinu. Seinni taugafruman er því örstutt og boðin hitta oftast bara eitt líffæri í einu. <H b="Gu 731, 738" /></> },
  { id: 'spjald', n: 'Spjaldhluti mænunnar', p: [0, 2.0, -0.2], hl: -1, x: <>Úr S2 til S4 koma sefþræðir til neðsta hluta ristilsins, þvagblöðru og kynfæra. Án þeirra tæmast blaðran og endaþarmurinn ekki eðlilega. <H b="Gu 730, 731, 738; Gr 46" /></> },
]
const heild = <><h2>Sefið ræður í ró</h2><p className="latina">pars parasympathica</p>
  <Mal>Sefkerfið er sá hluti dultaugakerfisins sem ræður mestu þegar ekkert liggur á. Það hægir á hjartanu svo það hvílist og kemur meltingunni af stað svo líkaminn nái í næringu. <H b="Gu 734, 735" /></Mal>
  <Mal>Drifið tekur oft allan líkamann í einu. Sefið er nákvæmara og getur til dæmis hægt á hjartanu án þess að hreyfa við maganum. <H b="Gu 738" /></Mal>
  <Mal className="smatt">Smelltu á nafn til að sjá hvað það gerir.</Mal></>

const SVOR: Record<string, Svar> = {
  auga: { n: 'Sjáaldur', h: 'Sjáaldrið þrengist', x: <>Hringvöðvinn í lithimnunni dregst saman þegar birtan er mikil, svo minna ljós fellur á sjónhimnuna. Sefið stillir líka augasteininn svo þú sjáir það sem er nálægt. <H b="Gu 735" /></> },
  munnvatn: { n: 'Munnvatnskirtlar', h: 'Munnvatnið rennur', x: <>Kirtlarnir seyta miklu og þunnu munnvatni. Lyktin af mat dugar til að koma þessu af stað, svo munnurinn er tilbúinn áður en þú bítur. <H b="Gu 735, 738" /></> },
  hjarta: { n: 'Hjarta', h: 'Hjartað hægir á sér', x: <>Flökkutaugin fer mest til gáttanna, þar sem takturinn verður til. Þess vegna hægir hún á taktinum en breytir kraftinum minna. Mjög sterk örvun getur stöðvað hjartað í nokkrar sekúndur. <H b="Gu 111, 735" /></> },
  berkjur: { n: 'Berkjur', h: 'Berkjurnar þrengjast', x: <>Slétti vöðvinn í veggnum dregst svolítið saman. Hjá fólki með astma eru berkjurnar þröngar fyrir og þá getur þetta gert öndunina erfiðari. <H b="Gu 473, 734" /></> },
  lifur: { n: 'Lifur', h: 'Lifrin geymir sykur', x: <>Hún býr til svolítið af glýkógeni úr glúkósa. Það er forðinn sem drifið losar aftur þegar á þarf að halda. <H b="Gu 734, 736" /></> },
  magi: { n: 'Magi og þarmar', h: 'Meltingin fer af stað', x: <>Hreyfingarnar aukast og hringvöðvarnir slakna, svo fæðan kemst áfram. Kirtlarnir seyta meiru á sama tíma. <H b="Gu 734, 735" /></> },
  bris: { n: 'Bris', h: 'Brisið seytir meltingarensímum', x: <>Brissafi með miklu af ensímum fer í skeifugörnina. Þetta gerist oft um leið og munnvatnið og magasafinn renna, svo ensímin eru tilbúin þegar fæðan kemur. <H b="Gu 734, 738" /></> },
  bladra: { n: 'Þvagblaðra', h: 'Blaðran tæmist', x: <>Full blaðra teygist og sendir boð til spjaldhluta mænunnar. Sefið svarar: veggurinn dregst saman, hringvöðvinn slaknar og þvagið rennur. <H b="Gu 734, 738" /></> },
}
export default function Sefkerfi({ ramma }: { ramma: Rammi }) {
  const [k, setK] = useState<Kafli>(() => undirslod(['kynning', 'leidin', 'svorin'] as const, 'kynning')), rod = <Takkar merki="Sýn á kaflana" kostir={KAFLAR} gildi={k} velja={setK} />
  if (k === 'svorin') return <Svorin ramma={ramma} rod={rod} stadur={NAFN} kerfi="sef" svor={SVOR} heild={<><h2>Ró og melting</h2><Mal>Sefið hægir á hjartanu en örvar meltinguna. Það er sama asetýlkólínið á báðum stöðum og það er líffærið sem ræður svarinu. <H b="Gu 731, 733, 735" /></Mal><Mal className="smatt">Smelltu á líffæri til að senda sefboð þangað. Nýrnahettumergur og svitakirtlar eru ekki með, því þar eru driftaugar. <H b="Gu 734, 735" /></Mal></>} />
  if (k === 'leidin') return <Leidarkafli ramma={ramma} rod={rod} stadur={NAFN} kerfi="sef"
    heild={['Löng fruma og svo stutt', <>Hér eru líka tvær frumur í röð, en öfugt við drifið. Fyrri fruman nær alla leið frá heilastofninum að hjartanu. Hnoðið er í hjartanu sjálfu og seinni fruman er örstutt. <H b="Gu 731" /></>]}
    hlutar={{
      soma1: { n: 'Mænukylfa', x: <>Neðsti hluti heilastofnsins. Flökkutaugin leggur af stað héðan með boðin til hjartans. <H b="Gu 206, 739; Gr 46" /></> },
      fyrri: { n: 'Fyrirhnoðafruma', x: <>Langur sími í flökkutauginni. Hann fer niður hálsinn og í brjóstholið án þess að skipta um frumu. <H b="Gu 730, 731" /></> },
      hnod: { n: 'Taugahnoð', x: <>Lítil þyrping frumubola í vegg líffærisins. Af því að hún er þar hittir boðið bara þetta eina líffæri. <H b="Gu 731, 738; Gr 46" /></> },
      seinni: { n: 'Eftirhnoðafruma', x: <>Hún er frá broti úr millimetra upp í nokkra sentimetra og losar asetýlkólín. <H b="Gu 731" /></> },
      hjarta: { n: 'Hjarta', x: <>Flökkutaugin fer mest til gáttanna. Þar verður takturinn til og þess vegna hægir hún á slættinum. <H b="Gu 111" /></> },
    }}
    skref={[
      ['Boðið leggur af stað', <>Fyrri fruman er í mænukylfunni. Síminn liggur í flökkutauginni og boðið fer í einum áfanga alla leið að hjartanu. <H b="Gu 730, 731" /></>],
      ['Asetýlkólín í hnoðinu', <>Fyrri fruman losar asetýlkólín og það sest á nikótínviðtaka á seinni frumunni. Þetta skref er eins og í drifinu. <H b="Gu 731, 733" /></>],
      ['Stuttur spölur eftir', <>Seinni fruman er í hjartanu sjálfu og boðið er komið á leiðarenda nær samstundis. <H b="Gu 731" /></>],
      ['Asetýlkólín hægir á hjartanu', <>Hér losnar aftur asetýlkólín, en nú sest það á múskarínviðtaka og hjartað hægir á sér. Ensím brýtur það niður á nokkrum sekúndum, svo taugin getur breytt taktinum hratt. <H b="Gu 731, 732, 733, 735" /></>],
    ]} />
  return <Likamskafli ramma={ramma} rod={rod} stadur={NAFN} lykill="sef" stadir={STADIR} heild={heild} lysing="Líkami með seftaugunum lýstum upp" synd={(v) => ({ sef: 0.95, maena: v === 'spjald' ? 1 : 0.35, heili: v === 'stofn' ? 0.6 : 0.32 })} />
}
