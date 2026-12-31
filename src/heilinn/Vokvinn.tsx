/** Flipinn Vökvinn og varnirnar. Undirsíður: holfin (heilahólfin og leið vökvans),
 * himnurnar (himnurnar þrjár og bilið undir skúminu) og throskuldurinn (blóð-heilaþröskuldurinn). */
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Holfasena, HOLFIN, type Holf, type Stifla } from './Holfin'
import { Himnusena, LOGIN, type Blaeding, type Lag } from './Himnurnar'
import { EFNI, Throskuldssena, type Efni } from './Throskuldur'
import { Kafa } from './Kafa'

type Undir = 'holfin' | 'himnurnar' | 'throskuldurinn'
const UNDIR: [Undir, string][] = [['holfin', 'Hólfin'], ['himnurnar', 'Himnurnar'], ['throskuldurinn', 'Þröskuldurinn']]

/** Vöxtur og hjöðnun þegar leiðin lokast. Gildið er bæði lesið í senunni og sýnt í spjaldinu. */
function useThensla(stiflad: boolean) {
  const r = useRef(0), [t, setT] = useState(0)
  useEffect(() => {
    let a = 0, sidast = performance.now()
    const skref = (nu: number) => {
      const dt = Math.min(0.05, (nu - sidast) / 1000); sidast = nu
      const mark = stiflad ? 1 : 0
      r.current += (mark - r.current) * Math.min(1, dt * 0.5)
      if (Math.abs(r.current - mark) < 0.003) r.current = mark
      setT((g) => (Math.abs(g - r.current) > 0.01 ? r.current : g))
      a = requestAnimationFrame(skref)
    }
    a = requestAnimationFrame(skref)
    return () => cancelAnimationFrame(a)
  }, [stiflad])
  return { f: () => r.current, t }
}

const HOLFATEXTI: Record<Holf, ReactNode> = {
  hlidar: <>Eitt í hvoru hveli, C-laga utan um djúpkjarnana: framhorn, bolur, breitt horn aftast og neðra horn sem sveigir fram í gagnaugablaðið. Mest af vökvanum verður til hér. Þaðan fer hann fram og inn um lítið op í þriðja hólfið. <H b="Gu 746, 747; Gr 877" /></>,
  thridja: <>Mjó rifa í miðlínunni milli stúkanna beggja vegna, varla nokkrir millimetrar á breidd. Hún tekur við úr báðum hliðarhólfunum og skilar vökvanum niður í vatnsleiðsluna. <H b="Gu 746; Gr 877" /></>,
  leidsla: <>Örmjó göng gegnum miðheilann milli þriðja og fjórða hólfsins. Þetta er þrengsti punkturinn á allri leiðinni og þess vegna sá sem stíflast helst, annaðhvort af því að þau lokast fyrir fæðingu eða af því að æxli þrengir að þeim. <H b="Gu 748; Gr 877" /></>,
  fjorda: <>Tígullaga hol milli heilastofnsins að framan og litla heila að aftan. Héðan fer vökvinn út úr hólfakerfinu um þrjú op, eitt í miðju og tvö á hliðunum, og út í bilið undir skúminu. <H b="Gu 746, 747; Gr 877" /></>,
  flaekja: <>Blómkálslaga hnoð af æðum með þunnu þekjulagi utan um, í hliðarhólfunum, aftast í því þriðja og í þaki þess fjórða. Þekjan dælir natríum út í hólfið, klóríðið fylgir á eftir og vatnið kemur með osmósu. Þannig verða til um 500 ml á sólarhring. <H b="Gu 746, 747" /></>,
  skum: <>Vökvafyllt bil milli skúmsins og reifanna, utan um allan heilann og mænuna. Þar flýtur heilinn og þaðan frásogast vökvinn. <H b="Gu 746; Gr 877" /></>,
  korn: <>Örsmáar totur af skúminu sem stingast gegnum vegg bláæðastokksins og virka eins og lokur: vökvi fer út í blóðið en blóð kemst ekki til baka. Þær opnast þegar þrýstingurinn er um 1,5 mmHg hærri en í stokknum. <H b="Gu 747, 748" /></>,
}

const HOLFAKAFA: [string, ReactNode][] = [
  ['Af hverju flýtur heilinn?', <>Af því að vökvinn og heilinn hafa næstum sömu eðlisþyngd, munurinn er um 4%. Þess vegna hreyfist heilinn með höfuðkúpunni þegar höggið kemur í stað þess að kremjast undan eigin þunga. Oft er sagt að um 150 ml séu í öllu kerfinu, en ný segulómun mælir um 200 ml í höfuðkúpunni einni. <H b="Gu 746" r={['wu21vokvi']} /></>],
  ['Hvað er hnykkur á hina hliðina?', <>Við mjög harðan skell ýtir vökvinn heilanum með kúpunni þeim megin sem höggið kemur, en hinum megin dregst kúpan frá heilanum andartak og hann skellur svo á innra borðið. Marblettir verða því oft á öfugum enda, einkum framan og neðan á ennis- og gagnaugablöðum. <H b="Gu 746" /></>],
  ['Hvernig verður vökvinn til?', <>Æðaflækjan flytur natríum virkt út í hólfið. Klóríðið fylgir hleðslunni og vatnið kemur á eftir með osmósu. Niðurstaðan er vökvi með svipaðan styrk natríums og blóðvökvinn, um 15% meira klóríð, um 40% minna kalíum og um 30% minni sykur. <H b="Gu 747" /></>],
  ['Hvað er vatnshöfuð?', <>Vökvinn kemst ekki leiðar sinnar og safnast fyrir. Lokist vatnsleiðslan þenjast hliðarhólfin og það þriðja út en fjórða hólfið ekki. Stíflist frásogið undir skúminu eða í kornunum safnast vökvi bæði utan á heilanum og inni í hólfunum. Hjá ungbörnum stækkar höfuðið sjálft af því að saumarnir í kúpunni eru ekki grónir. <H b="Gu 748; Gr 877" /></>],
  ['Hvað er gert við vatnshöfði?', <>Algengasta úrræðið er hjáveita: mjó slanga úr hólfinu, undir húðinni og niður í kviðarholið, þar sem vökvinn frásogast í blóðið. <H b="Gu 748; Gr 305" /></>],
  ['Hvað þarf að stíflast mikið til að þrýstingurinn hækki?', <>Myndunin er næstum föst, svo frásogið ræður þrýstingnum. Venjulega er hann 100 til 250 mm vatns liggjandi, en við æxli eða blæðingu þar sem kornin stíflast getur hann farið í 400 til 600 mm vatns. Hækkunin sést á augnbotninum sem bólginn sjóntaugardiskur. <H b="Gu 748" r={['whiteley06']} /></>],
  ['Hefur heilinn sogæðar?', <>Ekki eiginlegar. Prótein sem lekur út úr háræðunum fer í staðinn með vökvanum eftir bilunum kringum æðarnar sem stingast inn í heilann, út í bilið undir skúminu og þaðan í blóðið um kornin. Sömu leið berast dauðar hvítfrumur burt þegar sýking kemur upp. <H b="Gu 747" /></>],
]

const tala = (x: number) => Math.round(x).toString()

function useHolfin() {
  const [stifla, setStifla] = useState<Stifla>('engin')
  const [valid, setValid] = useState<Holf | null>(null)
  const th = useThensla(stifla !== 'engin')
  const thr = 130 + th.t * 330
  const blad = <>
    <h2>{valid ? HOLFIN[valid].n : stifla === 'engin' ? 'Heilinn flýtur í eigin vökva' : th.t > 0.5 ? 'Hólfin þenjast út' : 'Leiðin er lokuð'}</h2>
    <Mal>{valid ? HOLFATEXTI[valid]
      : stifla === 'engin'
        ? <>Æðaflækjan í hólfunum gerir um 500 ml af heila- og mænuvökva á sólarhring, margfalt það sem kerfið rúmar. Vökvinn rennur úr hliðarhólfunum gegnum þriðja hólfið og vatnsleiðsluna í það fjórða, út í bilið undir skúminu og loks í bláæðastokkinn um skúmkornin. Smelltu á hólf til að lesa um það. <H b="Gu 746, 747" /></>
        : stifla === 'leidsla'
          ? <>Vatnsleiðslan er lokuð. Vökvinn heldur áfram að myndast fyrir ofan hana, svo hliðarhólfin og það þriðja þenjast út meðan fjórða hólfið helst eins. Þetta er algengasta gerð vatnshöfuðs og orsökin er oftast lokun fyrir fæðingu eða æxli síðar. <H b="Gu 748; Gr 877, 878" /></>
          : <>Kornin taka ekki við. Blóð eða sýking í vökvanum getur stíflað þessar örsmáu totur, og þá safnast vökvi bæði utan á heilanum og inni í öllum hólfunum fjórum. Þrýstingurinn hækkar af því að myndunin heldur áfram óbreytt. <H b="Gu 748" /></>}</Mal>
    <p className="domur" role="status">Þrýstingur {tala(thr)} mm vatns ({(thr / 13.6).toFixed(0)} mmHg) · venjulegt 65 til 195</p>
    <Takkar merki="Loka leiðinni" kostir={[['engin', 'Opið'], ['leidsla', 'Vatnsleiðslan'], ['korn', 'Skúmkornin']]} gildi={stifla} velja={(s) => { setStifla(s); setValid(null) }} />
    {valid && <div className="takkar"><button type="button" onClick={() => setValid(null)}>Loka skýringunni</button></div>}
    <Mal className="smatt">Lögun hólfanna er dregin eftir legu þeirra og er skýringarmynd, ekki mæling. Útþenslan er ýkt.</Mal>
    <Kafa sp={HOLFAKAFA} />
  </>
  return { blad, stifla, valid, velja: (h: Holf) => setValid((v) => (v === h ? null : h)), thensla: th.f }
}

/* ---------- Himnurnar ---------- */
const LAGATEXTI: Record<Lag, ReactNode> = {
  bein: <>Kúpan er úr tveimur þéttum beinlögum með svampkenndu lagi á milli sem heitir dípló. Hún er sterk, en um leið þýðir hún að ekkert rúm er aflögu: það sem bætist við inni í henni ýtir einhverju öðru burt. <H b="Gr 876" /></>,
  utanbast: <>Ekki raunverulegt bil. Ysta lag hörðu himnunnar er beinhimna kúpunnar að innan og situr fast á beininu. Bilið verður ekki til fyrr en eitthvað þrýstir því upp, nær alltaf blóð. <H b="Gr 877" /></>,
  hord: <>Ysta og sterkasta himnan, í tveimur lögum. Þar sem lögin skilja sig að myndast bláæðastokkar sem taka við blóðinu frá heilanum. Hún er líka eina himnan sem skynjar sársauka, um greinar frá þrenndartauginni og efstu hálstaugunum. <H b="Gr 873, 876" /></>,
  skum: <>Þunn og æðalaus himna sem liggur upp að þeirri hörðu. Hún fylgir ekki skorum heilans heldur brúar þær, og frá henni ganga örfínir þræðir niður í reifarnar. <H b="Gr 876" /></>,
  bil: <>Eina bilið sem er raunverulega til í venjulegu ástandi. Þar er vökvinn sem heilinn flýtur í, og þar sem skúmið brúar stórar skorur verður bilið að hálfgerðum brunnum. Slagæðarnar liggja um þetta bil. <H b="Gr 877" /></>,
  reifar: <>Innsta himnan, örþunn, og hún fylgir hverri fellingu og hverri skoru. Þegar æð stingur sér inn í heilann tekur hún reifarnar með sér og eftir verður bil kringum æðina sem vökvinn rennur eftir. <H b="Gr 877; Gu 747" /></>,
  borkur: <>Gráa lagið yst á heilanum, lagt í fellingar svo meira komist fyrir. Reifarnar liggja ofan í hverri skoru en skúmið brúar þær. <H b="Gr 877" /></>,
  stokkur: <>Hol milli laganna í hörðu himnunni sem bláæðablóðið rennur eftir. Sá efsti liggur eftir miðlínunni ofan á heilanum og það er þangað sem vökvinn skilar sér um kornin. <H b="Gu 747; Gr 873" /></>,
  korn: <>Tota af skúminu sem stingst gegnum vegg stokksins. Hún hleypir vökva, uppleystu próteini og jafnvel heilum blóðkornum út í blóðið en ekki til baka. <H b="Gu 747" /></>,
}
const BLAEDINGAR: Record<Blaeding, ReactNode> = {
  engin: <>Himnurnar þrjár liggja hver innan í annarri: hörð himna yst, skúm þar innan við og reifar þétt að heilanum. Aðeins eitt bil er raunverulega til, það undir skúminu, og þar er vökvinn. Smelltu á lag til að lesa um það. <H b="Gr 876, 877" /></>,
  utanbast: <>Slagæð í hörðu himnunni rifnar, oftast við brot á kúpunni, og blóðið undir slagæðarþrýstingi flettir himnunni frá beininu. Af því að himnan er gróin föst við saumana verður blóðið linsulaga. Þetta safnast hratt fyrir og þrýstir á heilann. <H b="Gr 877" /></>,
  undirhord: <>Bláæð sem liggur frá heilanum yfir í stokkinn rifnar og blóðið sker sig inn í innsta frumulag hörðu himnunnar. Það dreifist yfir stærra svæði og verður hálfmánalaga, og af því að þrýstingurinn er lágur getur það safnast hægt. <H b="Gr 877" /></>,
  undirskum: <>Blóð fer beint út í vökvann sjálfan, oftast þegar gúlpur á æð neðan á heilanum springur. Blóðkornin berast með vökvanum um allt og geta stíflað skúmkornin, svo frásogið minnkar og þrýstingurinn hækkar. <H b="Gu 748; Gr 877" /></>,
}
const HIMNUKAFA: [string, ReactNode][] = [
  ['Af hverju er ekkert bil undir hörðu himnunni?', <>Af því að innsta lag hennar liggur beint að skúminu. Það sem kallað er blæðing undir hörðu himnunni er í raun blóð sem sker sig inn í þetta innsta frumulag og klýfur það. <H b="Gr 877" /></>],
  ['Hvers vegna finnur maður til þegar heilinn sjálfur skynjar ekki sársauka?', <>Heilavefurinn hefur enga sársaukanema, en hörð heilahimna hefur þá marga og fær taugar frá öllum þremur greinum þrenndartaugarinnar, vagustaug og efstu hálstaugum. Tog eða þrýstingur á himnuna og á æðarnar er það sem finnst. <H b="Gr 876" /></>],
  ['Hvað er heilahimnubólga?', <>Sýking í tveimur innri himnunum, skúminu og reifunum, og þar með í vökvanum á milli þeirra. Hún berst oftast með blóðinu. Einkennin byrja ósértækt en geta versnað hratt. <H b="Gr 878" /></>],
  ['Hvar er stungið þegar vökvi er tekinn?', <>Í bilið undir skúminu neðst í mjóbakinu, neðan við endann á mænunni. Þar er vökvi í kringum taugaræturnar en engin mæna til að rekast á. <H b="Gu 748" /></>],
  ['Af hverju er þykktin á myndinni ýkt?', <>Af því að himnurnar eru örþunnar. Hér eru þær dregnar sem greinileg lög svo röðin sjáist: bein, hörð himna, skúm, vökvabil og reifar ofan í hverri skoru. <H b="Gr 876" /></>],
]
function useHimnur() {
  const [valid, setValid] = useState<Lag | null>(null)
  const [blaeding, setBlaeding] = useState<Blaeding>('engin')
  const blad = <>
    <h2>{valid ? LOGIN[valid].n : blaeding === 'engin' ? 'Þrjár himnur og eitt bil' : blaeding === 'utanbast' ? 'Blæðing utan við hörðu himnuna' : blaeding === 'undirhord' ? 'Blæðing undir hörðu himnunni' : 'Blæðing undir skúminu'}</h2>
    <Mal>{valid ? LAGATEXTI[valid] : BLAEDINGAR[blaeding]}</Mal>
    <Takkar merki="Blæðing" kostir={[['engin', 'Engin'], ['utanbast', 'Utan við hörðu'], ['undirhord', 'Undir hörðu'], ['undirskum', 'Undir skúmi']]} gildi={blaeding} velja={(b) => { setBlaeding(b); setValid(null) }} />
    {valid && <div className="takkar"><button type="button" onClick={() => setValid(null)}>Loka skýringunni</button></div>}
    <Mal className="smatt">Sneiðin er skýringarmynd og þykkt laganna er ýkt. Himnurnar eru í raun örþunnar.</Mal>
    <Kafa sp={HIMNUKAFA} />
  </>
  return { blad, valid, blaeding, velja: (l: Lag) => setValid((v) => (v === l ? null : l)) }
}

/* ---------- Blóð-heilaþröskuldurinn ---------- */
const HLUTATEXTI: Record<string, ReactNode> = {
  thel: <>Þelfrumurnar klæða háræðina að innan. Í flestum háræðum líkamans eru rifur á milli þeirra sem hleypa vatni og smáum sameindum út. Í heilanum eru engar slíkar rifur. <H b="Gu 749; RD 117" /></>,
  tengi: <>Himnurnar á tveimur frumum sem liggja saman eru bræddar saman í samfellda rönd. Þetta er ástæðan fyrir þröskuldinum: það er engin leið á milli frumnanna, bara gegnum þær. <H b="Gu 749; RD 117" /></>,
  stjarna: <>Stjarnfrumurnar leggja fætur utan á háræðina svo þeir þekja hana nánast alla. Þeir liggja líka að taugamótunum og segja æðinni að víkka þegar frumurnar vinna. <H b="Gu 744" /></>,
  beri: <>Sumt sem kemst ekki gegnum himnuna sjálfa á sér sérstakt prótein sem ber það yfir. Sykurinn fer þannig inn, og levódópa notar þann bera sem flytur amínósýrur. Leptín á sér líka sinn bera inn í undirstúkuna. <H b="Gu 749; RD 131" /></>,
  peri: <>Frumur sem liggja utan á þelinu, undir grunnhimnunni, og umlykja háræðina að hluta. Í heilanum eru þær óvenju margar og teljast hluti af þröskuldinum. <H b="RD 117" /></>,
}
const EFNISTEXTI: Record<string, ReactNode> = {
  beint: <>Fer beint gegnum frumuhimnurnar. Þröskuldurinn hleypir vatni, koltvísýringi, súrefni og flestu sem leysist í fitu greiðlega í gegn, þar á meðal alkóhóli og svæfingarlyfjum. <H b="Gu 749" /></>,
  litid: <>Kemst illa í gegn. Sölt eins og natríum, klóríð og kalíum fara hægt yfir, og þess vegna er samsetning vökvans í heilanum önnur en í blóðvökvanum. <H b="Gu 747, 749" /></>,
  beri: <>Kemst ekki gegnum himnuna af sjálfu sér heldur þarf prótein sem ber það yfir. Sykurinn á sinn bera, og levódópa fer yfir með þeim sem flytja amínósýrur og breytist svo í dópamín inni í heilanum. Dópamín sjálft kemst ekki. <H b="Gu 749; RD 131; GG 615" /></>,
  ekki: <>Kemst nánast ekki neitt. Prótein í blóðvökva og stórar sameindir sem leysast ekki í fitu stöðvast við vegginn. Þess vegna er oft ómögulegt að ná lyfi eins og mótefni inn í heilann. <H b="Gu 749" /></>,
}
const THROSKKAFA: [string, ReactNode][] = [
  ['Af hverju kemst alkóhól inn en ekki mótefni?', <>Leiðin gegnum frumuna liggur um himnuna sjálfa, sem er fita. Litlar sameindir sem leysast í fitu renna beint í gegn, en stórar vatnssæknar sameindir eiga enga leið: hvorki gegnum himnuna né á milli frumnanna, því þéttitengin loka þar. <H b="Gu 749" /></>],
  ['Eru einhver svæði án þröskuldar?', <>Já, nokkur. Hlutar undirstúkunnar, heilaköngullinn og svæði í botni fjórða hólfsins hleypa efnum greiðar inn. Þar sitja nemar sem þurfa að finna hvað er í blóðinu: seltu, sykur, angíótensín II og leptín. <H b="Gu 749" /></>],
  ['Hvað þýðir þetta fyrir lyf?', <>Mörg lyf ná aldrei nógum styrk í heilanum. Ógleðilyfið dómperidón kemst til dæmis ekki inn í heilann sjálfan en nær samt til uppkastastöðvarinnar, sem er utan þröskuldsins, og því slær það á ógleði af parkinsonlyfjum án þess að eyðileggja áhrif þeirra. Í heilahimnubólgu verður þröskuldurinn lekur og þá kemst penisillín inn. <H b="RD 129" /></>],
  ['Hvernig kemst sykurinn inn?', <>Með sínu eigin flutningspróteini, og það þarf ekki insúlín. Þess vegna fá taugafrumurnar sykur þótt insúlín vanti alveg. Á hinn bóginn er nánast enginn forði: aðeins um tveggja mínútna sykur geymdur sem mjölvi í frumunum. <H b="Gu 749, 750" /></>],
  ['Hvað gerist ef þröskuldurinn bilar?', <>Þá lekur vökvi út í vefinn og bjúgur myndast. Af því að heilinn er lokaður inni í beinhylki þrýstir bjúgurinn á æðarnar, flæðið minnkar, súrefnið minnkar og veggurinn verður enn lekari. Tveir vítahringir fara af stað og þess vegna er bráður heilabjúgur hættulegur. <H b="Gu 749" /></>],
  ['Af hverju er þetta svona í heilanum en ekki annars staðar?', <>Taugafrumur svara efnum sem berast með blóðinu, til dæmis boðefnum og söltum, og þær mega ekki hrærast við hverja máltíð. Þröskuldurinn heldur umhverfi þeirra stöðugu. <H b="Gu 748, 749" /></>],
]
function useThroskuldur() {
  const [val, setVal] = useState(EFNI[0].id)
  const [valid, setValid] = useState<string | null>(null)
  const efni: Efni = EFNI.find((e) => e.id === val)!
  const blad = <>
    <h2>{valid ? MERKIHEITI[valid] : efni.n}</h2>
    <Mal>{valid ? HLUTATEXTI[valid] : EFNISTEXTI[efni.leid]}</Mal>
    <Takkar merki="Efni" kostir={EFNI.map((e) => [e.id, e.n] as [string, string])} gildi={val} velja={(x) => { setVal(x); setValid(null) }} />
    {valid && <div className="takkar"><button type="button" onClick={() => setValid(null)}>Loka skýringunni</button></div>}
    <Mal className="smatt">Myndin er skýringarmynd: hlutföllin eru ýkt og agnirnar sýna leiðina, ekki hraðann.</Mal>
    <Kafa sp={THROSKKAFA} />
  </>
  return { blad, efni, valid, velja: setValid }
}
const MERKIHEITI: Record<string, string> = { thel: 'Þelfruman', tengi: 'Þéttitengin', stjarna: 'Stjarnfrumufæturnir', beri: 'Flutningsprótein', peri: 'Pericyte' }

const HORN_HOLF: Horn = MJO ? { fra: [5.6, 1.4, 2.6], a: [0, -0.06, 0] } : { fra: [4.8, 1.2, 2.2], a: [0, -0.06, 0] }
const HORN_THR: Horn = MJO ? { fra: [0.2, 0.3, 23], a: [-0.08, 0, 0] } : { fra: [0.3, 0.5, 17.5], a: [-0.08, 0, 0] }
const HORN_HIM: Horn = MJO ? { fra: [0.1, 0.6, 17], a: [0, 0, 0] } : { fra: [0.2, 0.5, 13], a: [0, 0, 0] }
const LYSING: Record<Undir, string> = {
  holfin: 'Heilahólfin fjögur inni í gegnsæjum heila og vökvinn sem rennur um þau',
  himnurnar: 'Sneið gegnum höfuðkúpuvegginn með himnunum þremur og bilinu undir skúminu',
  throskuldurinn: 'Háræð í heila með þéttitengjum og stjarnfrumufótum, og efni sem reyna að komast út í vefinn',
}

export default function Vokvinn({ ramma }: { ramma: Rammi }) {
  const [undir, setUndir] = useState<Undir>(() => undirslod(['holfin', 'himnurnar', 'throskuldurinn'] as const, 'holfin'))
  const H = useHolfin(), M = useHimnur(), T = useThroskuldur()
  const blad = <><Takkar merki="Sýn" kostir={UNDIR} gildi={undir} velja={(u) => { setUndir(u); location.hash = `/heilinn/vokvi/${u}` }} />{undir === 'holfin' ? H.blad : undir === 'himnurnar' ? M.blad : T.blad}</>
  return <Leiksvid {...ramma} lykill={undir} blad={blad}>
    {undir === 'holfin'
      ? <Strigi key="h" horn={HORN_HOLF} hlidrun={0.12} ljomi={0.3} min={1.5} max={14} lysing={LYSING.holfin}><Suspense fallback={null}>
        <group position={[0, -7, 0.08]}><Holfasena stifla={H.stifla} valid={H.valid} onVelja={H.velja} thensla={H.thensla} /></group>
      </Suspense></Strigi>
      : undir === 'himnurnar'
        ? <Strigi key="m" horn={HORN_HIM} hlidrun={0.1} ljomi={0.3} min={4} max={24} lysing={LYSING.himnurnar}><Suspense fallback={null}>
          <Himnusena valid={M.valid} onVelja={M.velja} blaeding={M.blaeding} />
        </Suspense></Strigi>
        : <Strigi key="t" horn={HORN_THR} hlidrun={0.1} ljomi={0.32} min={4} max={30} lysing={LYSING.throskuldurinn}><Suspense fallback={null}>
        <Throskuldssena efni={T.efni} valid={T.valid} onVelja={T.velja} />
      </Suspense></Strigi>}
  </Leiksvid>
}
