/** Drif: Kynning, Leiðin úr mænunni, Líffærin svara og Adrenalínið. Líkanið af mergfrumunni er það sama og í Innkirtlunum. */
import { Suspense, useRef, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { LIFF } from '../heili/Senur'
import { Losun, nyr, type Merg } from '../innkirtlar/Mergurinn'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { stokkva } from '../svid/leid'
import { Maelar } from '../utkirtlar/Maelar'
import { Leidarkafli, Likamskafli, Svorin, type Kaflagerd, type Stadur, type Svar } from './Dulkaflar'

type Kafli = 'kynning' | 'leidin' | 'svorin' | 'adrenalin'
const KAFLAR: [Kafli, string][] = [['kynning', 'Kynning'], ['leidin', 'Leiðin úr mænunni'], ['svorin', 'Líffærin svara'], ['adrenalin', 'Adrenalínið']]
const NAFN = 'Drif'

const STADIR: Stadur[] = [
  { id: 'maena', n: 'Mænan, T1 til L2', p: [0, 3.5, -0.56], hl: -1, x: <>Drifið leggur af stað úr miðhluta mænunnar, frá T1 niður að L2. Úr hálsi og spjaldi kemur ekkert drif, svo boðin þangað þurfa að ferðast upp eða niður utan við mænuna. <H b="Gu 729; Gr 40, 42" /></> },
  { id: 'kedja', n: 'Sympathetic trunk', l: 'truncus sympathicus', p: [0.27, 4.4, -0.33], hl: 1, x: <>Röð af taugahnoðum sín hvorum megin við hrygginn, frá höfuðkúpu niður að rófubeini. Hún ber boðin upp og niður. Þess vegna nær drifið til alls líkamans þótt það komi úr stuttum kafla mænunnar. <H b="Gr 40, 42" /></> },
  { id: 'hals', n: 'Superior cervical ganglion', l: 'ganglion cervicale superius', p: [0.27, 5.5, -0.18], hl: 1, x: <>Efsta hnoðið í hálsinum. Öll drifboð til höfuðsins skipta hér um frumu, líka þau sem víkka sjáaldrið. Skaddist leiðin hingað nær drifið ekki til augans þeim megin og sjáaldrið víkkar ekki. <H b="Gr 42; Gu 735" /></> },
  { id: 'celiac', n: 'Celiac ganglion', l: 'ganglion coeliacum', p: [0.1, 2.5, 0.12], hl: 1, x: <>Hnoð framan við hrygginn, við upptök stóru slagæðanna í kviðnum. Hér skipta flest boð til maga, lifrar og þarma um frumu. <H b="Gu 729, 757; Gr 44, 45" /></> },
  { id: 'merg', n: 'Nýrnahettumergur', l: 'medulla glandulae suprarenalis', p: LIFF.merg.o, hl: -1, x: <>Hingað fer taugin beint úr mænunni án þess að skipta um frumu. Mergurinn losar adrenalín út í blóðið og það nær líka til frumna sem engin driftaug liggur að. <H b="Gu 730, 736" /></> },
]
const heild = <><h2>Drifið býr þig undir átök</h2><p className="latina">pars sympathica</p>
  <Mal>Drifkerfið er sá hluti dultaugakerfisins sem tekur við þegar mikið liggur við. Hjartað slær hraðar, berkjurnar víkka og sykur fer út í blóðið, því vöðvarnir þurfa súrefni og orku strax. Meltingin má bíða og hægir á sér. <H b="Gu 734, 738, 739" /></Mal>
  <Mal>Þetta gerist hratt. Hjartslátturinn getur tvöfaldast á 3 til 5 sekúndum. <H b="Gu 729" /></Mal>
  <Mal className="smatt">Smelltu á nafn til að sjá hvað það gerir.</Mal></>

const SVOR: Record<string, Svar> = {
  auga: { n: 'Sjáaldur', h: 'Sjáaldrið víkkar', x: <>Geislavöðvinn í lithimnunni dregst saman og togar sjáaldrið út. Þá kemst meira ljós inn í augað. <H b="Gu 735" /></> },
  munnvatn: { n: 'Munnvatnskirtlar', h: 'Munnurinn þornar', x: <>Æðarnar til kirtlanna herpast og þá vantar vökva í munnvatnið. Það sem kemur er lítið og þykkt. <H b="Gu 734, 735" /></> },
  hjarta: { n: 'Hjarta', h: 'Hjartað slær hraðar og fastar', x: <>Hver sláttur er kröftugri og slættirnir eru fleiri, svo vöðvarnir fá meira blóð. Án drifs dælir hjartað allt að 30% minna en venjulega, líka í hvíld. <H b="Gu 111, 735" /></> },
  berkjur: { n: 'Berkjur', h: 'Berkjurnar víkka', x: <>Slétti vöðvinn í veggnum slaknar og loftið á greiðari leið. Fáar driftaugar ná hingað, svo það er mest adrenalínið í blóðinu sem gerir þetta. <H b="Gu 473, 734" /></> },
  lifur: { n: 'Lifur', h: 'Lifrin sleppir sykri', x: <>Hún brýtur niður glýkógen og glúkósinn fer út í blóðið. Þannig fá vöðvarnir og heilinn eldsneyti án þess að þú borðir. <H b="Gu 734, 736, 738" /></> },
  magi: { n: 'Magi og þarmar', h: 'Meltingin hægir á sér', x: <>Hreyfingarnar minnka, hringvöðvarnir herpast og æðarnar þrengjast. Blóðið fer frekar í vöðvana. Standi þetta lengi getur fæðan stöðvast og hægðatregða fylgt. <H b="Gu 735, 738, 757" /></> },
  bris: { n: 'Bris', h: 'Lítill brissafi kemur', x: <>Æðarnar þrengjast og kirtlarnir seyta litlu. Engin fæða er á leiðinni á meðan maginn bíður. <H b="Gu 734, 735" /></> },
  merg: { n: 'Nýrnahettumergur', h: 'Adrenalín fer í blóðið', x: <>Mergurinn losar adrenalín og noradrenalín. Þau berast um allan líkamann og halda áhrifunum gangandi eftir að taugaboðin hætta. <H b="Gu 736" /></> },
  bladra: { n: 'Þvagblaðra', h: 'Blaðran heldur í þvagið', x: <>Veggurinn slaknar og hringvöðvinn við útganginn herpist. Þá safnast þvagið fyrir í stað þess að renna. <H b="Gu 733, 734" /></> },
  sviti: { n: 'Svitakirtlar', h: 'Svitinn sprettur fram', x: <>Svitinn kælir líkamann þegar vöðvarnir hitna. Hér losa driftaugarnar asetýlkólín en ekki noradrenalín eins og næstum alls staðar annars staðar. <H b="Gu 731, 735" /></> },
}
function Adrenalin({ ramma, rod }: Kaflagerd) {
  const [n, setN] = useState(0), s = useRef<Merg>(nyr())
  const blad = <>{rod}<h2>{n ? 'Adrenalínið fer út í blóðið' : 'Drifið á sinn eigin kirtil'}</h2>
    <Mal>{n ? <>Taugin losar asetýlkólín og kalsíum streymir inn í frumuna. Þá tæmast kornin út í blóðið. Um 80% er adrenalín og 20% noradrenalín. <H b="Gu 732, 736" /></> : <>Þetta er fruma í nýrnahettumergnum. Hún er í raun seinni taugafruman í drifinu, en í stað þess að senda boð eftir taug losar hún hormón út í blóðið. <H b="Gu 730" /></>}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => { s.current.timi = 0; setN(n + 1) }}>{n ? 'Senda aftur' : 'Senda boð'}</button><button type="button" onClick={() => stokkva('/innkirtlar/mergurinn')}>Meira um merginn</button></div>
    <Maelar merki={[['Adrenalín', '#d6ff6a'], ['Noradrenalín', '#7ae0ff'], ['Hjartsláttur', '#ff7a8a']]} f={() => [[s.current.adr], [s.current.nor], [s.current.puls]]} />
    <Mal>Hormónin hverfa hægt úr blóðinu. Áhrifin endast því í 2 til 4 mínútur, 5 til 10 sinnum lengur en af taugunum. Taugarnar og mergurinn vinna sama verk, svo hvort um sig getur að mestu tekið við ef hitt bregst. <H b="Gu 736" /></Mal>
    <Mal className="smatt">Tíminn hér er 15-falt hraðari en í líkamanum.</Mal></>
  return <Leiksvid {...ramma} stadur={NAFN} lykill={`drif-adr-${n}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [-1, 1.5, 24] : [-2, 1.4, 17], a: [0, MJO ? -2.6 : -0.3, 0] }} hlidrun={0.12} min={4} max={70} ljomi={0.22} lysing="Fruma í nýrnahettumerg með taug og háræð"><Suspense fallback={null}><Losun s={s} /></Suspense></Strigi>
  </Leiksvid>
}
export default function Drifkerfi({ ramma }: { ramma: Rammi }) {
  const [k, setK] = useState<Kafli>(() => undirslod(['kynning', 'leidin', 'svorin', 'adrenalin'] as const, 'kynning')), rod = <Takkar merki="Sýn á kaflana" kostir={KAFLAR} gildi={k} velja={setK} />
  if (k === 'adrenalin') return <Adrenalin ramma={ramma} rod={rod} />
  if (k === 'svorin') return <Svorin ramma={ramma} rod={rod} stadur={NAFN} kerfi="drif" svor={SVOR} heild={<><h2>Sum líffæri herða á sér, önnur hægja</h2><Mal>Drifið er ekki bara bensíngjöf. Það örvar það sem hjálpar í átökunum og hemur hitt, svo orkan og blóðið fari þangað sem þörfin er mest. <H b="Gu 733, 735, 738" /></Mal><Mal className="smatt">Smelltu á líffæri til að senda drifboð þangað.</Mal></>} />
  if (k === 'leidin') return <Leidarkafli ramma={ramma} rod={rod} stadur={NAFN} kerfi="drif"
    heild={['Tvær frumur í röð', <>Hreyfitaug til vöðva er ein fruma alla leið. Í drifinu eru þær tvær og þær mætast í taugahnoði rétt við hrygginn. Fyrri fruman er stutt og sú seinni löng. <H b="Gu 729; Gr 39, 41" /></>]}
    hlutar={{
      soma1: { n: 'Hliðarhorn mænunnar', x: <>Hér liggur frumubolur fyrri frumunnar. Hliðarhornið er aðeins þar sem drifið fer út, frá T1 til L2. <H b="Gu 729; Gr 39, 40" /></> },
      fyrri: { n: 'Fyrirhnoðafruma', x: <>Síminn fer út um framrót mænunnar og yfir í hnoðið. Endinn losar asetýlkólín. <H b="Gu 729, 731" /></> },
      hnod: { n: 'Taugahnoð', x: <>Þyrping af frumubolum í sympathetic trunk. Boðið getur skipt um frumu hér eða farið upp eða niður í annað hnoð fyrst. <H b="Gu 729; Gr 41, 42" /></> },
      seinni: { n: 'Eftirhnoðafruma', x: <>Löng taug frá hnoðinu alla leið að líffærinu. Flestar losa noradrenalín úr hnúðum á endanum. <H b="Gu 729, 731, 732" /></> },
      hjarta: { n: 'Hjarta', x: <>Noradrenalínið herðir bæði á tíðninni og kraftinum. <H b="Gu 111, 735" /></> },
    }}
    skref={[
      ['Boðið leggur af stað', <>Fyrri fruman er í hliðarhorni mænunnar. Boðið fer eftir símanum út um framrótina og að hnoðinu. <H b="Gu 729" /></>],
      ['Asetýlkólín brúar bilið', <>Fyrri fruman losar asetýlkólín í hnoðinu. Það sest á nikótínviðtaka á seinni frumunni og þá kviknar nýtt boð þar. Án þess kæmist boðið ekki lengra. <H b="Gu 731, 733" /></>],
      ['Seinni fruman tekur við', <>Hún er löng og ber boðið frá hnoðinu alla leið að hjartanu. <H b="Gu 729; Gr 43" /></>],
      ['Noradrenalín herðir á hjartanu', <>Endinn losar noradrenalín og hjartað slær hraðar og fastar. Taugin sogar mest af því aftur upp og áhrifin dvína á nokkrum sekúndum. Annars slægi hjartað hratt áfram eftir að hættan er liðin. <H b="Gu 732, 735" /></>],
    ]} />
  return <Likamskafli ramma={ramma} rod={rod} stadur={NAFN} lykill="drif" stadir={STADIR} heild={heild} lysing="Líkami með driftaugunum lýstum upp" synd={(v) => ({ drift: v === 'maena' ? 0.4 : 0.95, maena: v === 'maena' ? 1 : 0.5 })} />
}
