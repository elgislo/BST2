/** Flipinn Blóðflæðið. Lögin þrjú: Gera (senan og takkarnir), Skilja (textinn) og Kafa (spurningarnar neðst).
 * Undirsíður: hringurinn (slagæðarnar og hringur Willis), svaedin (hvaða æð nærir hvaða hluta barkarins)
 * og stjornin (sjálfstýringin: þrýstingur, koltvísýringur og virkni).
 * Æðanetið og reikningurinn eru í aedar.ts, lífeðlisfræðin í sjalfstyring.ts. */
import { Suspense, useMemo, useState, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Aedasena, Svaedasena } from './Aedakerfi'
import { Aedlingasena } from './Aedlingur'
import { AEDAR, daud, reikna, SVAEDI, type Svaedi } from './aedar'
import { domur, flaedi, HVILD, surefni, syndVidd, vidd, type Astand } from './sjalfstyring'
import { Kafa } from './Kafa'

type Undir = 'hringurinn' | 'svaedin' | 'stjornin'
const tala = (x: number, n = 0) => x.toFixed(n).replace('.', ',')
const UNDIR: [Undir, string][] = [['hringurinn', 'Hringurinn'], ['svaedin', 'Svæðin'], ['stjornin', 'Sjálfstýringin']]

/* ---------- Hringur Willis ---------- */
/** Æðarnar sem hægt er að loka með hnöppum. Hinar eru opnaðar með því að smella á þær á myndinni. */
const LOKANIR: [string, string][] = [
  ['innri-hals-v', 'Hálsslagæð'], ['midsl-v', 'Miðheilaslagæð'], ['grunnsl-n', 'Grunnslagæð'], ['hryggsl-v', 'Hryggslagæð'],
]
const TENGI = ['framtengi', 'aftengi-v', 'aftengi-h']

/** Telur upp svæðin sem fá ekkert blóð, hvoru megin fyrir sig. */
function hlidar(dautt: { id: string; svaedi: Svaedi }[]): string {
  const rada = (x: string[]) => (x.length < 2 ? x[0] : `${x.slice(0, -1).join(', ')} og ${x[x.length - 1]}`)
  const hop = (endir: string) => rada([...new Set(dautt.filter((d) => d.id.endsWith(endir)).map((d) => SVAEDI[d.svaedi].ef))])
  const v = hop('-v'), h = hop('-h'), mid = rada([...new Set(dautt.filter((d) => !/-[vh]$/.test(d.id)).map((d) => SVAEDI[d.svaedi].ef))])
  const hlutar = [v && `svæði ${v} vinstra megin`, h && `svæði ${h} hægra megin`, mid && `svæði ${mid}`].filter(Boolean) as string[]
  return rada(hlutar)
}

const HRINGKAFA: [string, ReactNode][] = [
  ['Af hverju er hringur þarna yfirleitt?', <>Fjórar slagæðar bera blóð upp í höfuðið: tvær hálsslagæðar að framan og tvær hryggslagæðar að aftan. Þær renna saman í hring neðan á heilanum, hring Willis, og þaðan liggja æðarnar út á yfirborðið. Hringurinn gerir að verkum að blóð getur komið úr fleiri en einni átt að hverjum stað. <H b="Gu 743; Gr 880, 883" /></>],
  ['Er hringurinn heill hjá öllum?', <>Nei, og það er reglan frekar en undantekningin. Í 300 manns sem fóru í segulómun af æðunum var hringurinn heill hjá 50, eða 16,6%. Algengasta frávikið var að báðar aftari tengiæðarnar vantaði eða voru örmjóar, hjá um þriðjungi. Í öðrum hópi reyndist hringurinn ófullkominn hjá 41% heilbrigðra. <H r={['bhat15', 'ezzatian14']} /></>],
  ['Af hverju stendur tengiæðin kyrr þegar allt er heilt?', <>Af því að þrýstingurinn er svipaður beggja vegna. Blóð rennur aðeins þegar þrýstimunur er á endunum, svo tengiæðin bíður þangað til eitthvað lokast hinum megin. Þá snýst flæðið við og hún fer að bera blóð yfir. <H b="Gu 743" /></>],
  ['Hvað gerist ef hálsslagæðin lokast alveg?', <>Ef tengiæðarnar eru opnar getur hin hliðin og grunnslagæðin fyllt upp í svæðið og einkennin geta orðið lítil sem engin. Ef þær eru mjóar eða vantar fær allt framhvelið sömu megin ekkert. Þess vegna skiptir lögun hringsins svona miklu. <H b="Gr 883" r={['bhat15']} /></>],
  ['Hvers vegna bjargar hringurinn ekki miðheilaslagæðinni?', <>Af því að hún er handan hringsins. Tengiæðarnar liggja milli æðanna áður en þær greinast út á yfirborðið; þegar stíflan er komin lengra út er engin leið framhjá. Þess vegna er stífla í miðheilaslagæð miklu alvarlegri en stífla neðan við hringinn. <H b="Gr 883; Ro 816" /></>],
  ['Hvað sýnir myndin ekki?', <>Hún segir aðeins hvort leið er opin, ekki hversu mikið blóð fer um hana. Í líkamanum ræðst það af vídd tengiæðanna, sem er mjög misjöfn, og af því hversu hratt stíflan myndast: hæg þrenging gefur æðunum í kring tíma til að stækka. Sjá <a href="#/sjukdomar/heilablodfall">heilablóðfall</a>. <H b="Ro 815, 816" r={['bhat15']} /></>],
]

function useHringur() {
  const [stiflad, setStiflad] = useState<Set<string>>(new Set())
  const [hringur, setHringur] = useState<'heill' | 'ofullkominn'>('heill')
  const [valin, setValin] = useState<string | null>(null)
  const allt = useMemo(() => new Set([...stiflad, ...(hringur === 'ofullkominn' ? TENGI : [])]), [stiflad, hringur])
  const f = useMemo(() => reikna(allt), [allt])
  const velja = (id: string) => {
    if (TENGI.includes(id) && hringur === 'ofullkominn') return
    setValin(id)
    setStiflad((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n })
  }
  const dautt = daud(f)
  const nofn = [...new Set(dautt.map((d) => SVAEDI[d.svaedi].n))]
  const talning = hlidar(dautt)
  const blad = <>
    <h2>{stiflad.size === 0 ? 'Fjórar æðar og einn hringur' : nofn.length === 0 ? 'Hringurinn bjargaði því' : 'Svæði án blóðs'}</h2>
    <Mal>{stiflad.size === 0
      ? <>Tvær hálsslagæðar að framan og tvær hryggslagæðar að aftan bera blóðið upp í höfuðið og mætast í hring neðan á heilanum. Þaðan liggja þrjár æðar út í hvort hvel. Smelltu á æð til að loka henni og sjáðu hvort blóðið finnur aðra leið. <H b="Gu 743; Gr 880, 883" /></>
      : nofn.length === 0
        ? <>Blóðið kemst samt á alla staði: það fer hina leiðina um hringinn. Taktu eftir tengiæðunum, sem stóðu nánast kyrrar áður en nú snýst flæðið í þeim við. Þess vegna getur fólk gengið með lokaða hálsslagæð án þess að vita af því. <H b="Gr 883" r={['bhat15']} /></>
        : <>Blóðið kemst ekki í {talning}. Hringurinn nær ekki þangað, annaðhvort af því að stíflan er handan við hann eða af því að tengiæðina vantar. Hvað þessi svæði gera sést undir <a href="#/heilinn/blodflaedi/svaedin">Svæðin</a>. <H b="Gr 883; Ro 816" /></>}</Mal>
    <Takkar merki="Loka æð" kostir={LOKANIR} gildi={LOKANIR.find(([id]) => stiflad.has(id))?.[0] ?? null} velja={velja} />
    <Takkar merki="Hringurinn" kostir={[['heill', 'Heill'], ['ofullkominn', 'Tengiæðar vantar']]} gildi={hringur} velja={setHringur} />
    {stiflad.size > 0 && <div className="takkar"><button type="button" onClick={() => { setStiflad(new Set()); setValin(null) }}>Opna allt aftur</button></div>}
    <Mal className="smatt">Myndin segir hvort leið er opin, ekki hversu mikið blóð fer um hana. Vídd tengiæðanna er mjög misjöfn milli fólks.</Mal>
    <Kafa sp={HRINGKAFA} />
  </>
  return { blad, f: () => f, stiflad: allt, vantar: new Set(hringur === 'ofullkominn' ? TENGI : []), valin, velja }
}

/* ---------- Svæðin ---------- */
const SVAEDATEXTI: Record<Svaedi, ReactNode> = {
  fram: <>Hún liggur upp fyrir framan og svo aftur eftir innhlið hvelsins, ofan á hvelatengslunum. Hún nærir innhliðina og efstu röndina, og þar situr fótasvæðið í hreyfi- og skynberkinum. Stífla þar lamar fótinn hinum megin meira en höndina. <H b="Gu 668; Gr 882" /></>,
  mid: <>Hún er beint framhald innri hálsslagæðarinnar og fer út í hliðarskoruna. Hún nærir mestalla hliðina á hvelinu: andlits- og handarsvæðin, sem taka mest pláss í berkinum, og málstöðvarnar, sem eru í vinstra hveli hjá flestum. Þess vegna fylgir stíflu þar oft máttleysi í andliti og hendi og tap á máli. <H b="Gu 668, 700, 704; Ro 816" /></>,
  aftur: <>Hún kemur úr grunnslagæðinni að aftan og liggur aftur í hnakkablaðið. Þar er sjónbörkurinn. Hún nærir líka neðri hluta gagnaugablaðsins. Stífla þar tekur helminginn úr sjónsviðinu beggja augna, en hreyfingin er í lagi. <H b="Gu 621, 622; Gr 882" /></>,
  djup: <>Mjóar greinar fara beint upp af miðheilaslagæðinni í djúpkjarnana, stúkuna og innra hylkið. Þær eru endaæðar: ekkert kemur í staðinn ef ein lokast. Af því að allar brautir milli barkar og mænu þræða sig um innra hylkið getur örlítið drep þar lamað heilan líkamshelming. <H b="Gu 670, 690" /></>,
  stofn: <>Greinar af grunnslagæðinni og hryggslagæðunum nærast heilastofninn og litla heila. Þar liggja stjórnstöðvar öndunar og hjartsláttar og allar brautir milli heila og líkama, svo lítið drep þar getur haft stór áhrif. <H b="Gu 506, 669, 673" /></>,
}
const SVAEDAKAFA: [string, ReactNode][] = [
  ['Af hverju lamast fóturinn við eina æð og höndin við aðra?', <>Af því að líkamskortið í hreyfiberkinum liggur þvert yfir hvelið: fóturinn efst og inni á miðlínunni, höndin og andlitið utar á hliðinni. Fremri heilaslagæðin nærir innhliðina og efstu röndina, miðheilaslagæðin hliðina. <H b="Gu 668; Gr 882" /></>],
  ['Hvað eru vatnaskil?', <>Mörkin milli tveggja æðasvæða fá blóð úr greinum beggja og eru því lengst frá báðum uppsprettum. Þessi vatnaskil verða verst úti þegar blóðþrýstingur fellur um allan líkamann, til dæmis í losti, því þangað nær þrýstingurinn síðast. <H b="Ro 814, 815" /></>],
  ['Hvers vegna eru djúpgreinarnar svona hættulegar?', <>Þær eru mjóar, koma beint af stórri slagæð með fullum þrýstingi og engin önnur æð nærir sama svæði. Innra hylkið sem þær næra er þétt knippi þar sem nánast allar brautir milli barkar og mænu liggja saman. <H b="Gu 670" /></>],
  ['Er þetta nákvæm skipting?', <>Nei. Skiptingin á myndinni er dregin eftir legu og er skýringarmynd, ekki mæling. Mörkin eru breytileg milli fólks og greinarnar skarast á jaðrinum. <H b="Gr 882" /></>],
  ['Hvað notar heilinn mikið súrefni?', <>Hann er um 2% af líkamsþyngd en fær um 15% af blóðinu sem hjartað dælir í hvíld og notar um 3,5 ml af súrefni á 100 g á mínútu. Blóðflæðið er 50 til 65 ml á 100 g á mínútu, eða 750 til 900 ml á mínútu fyrir allan heilann. <H b="Gu 743, 744" /></>],
]
function useSvaedin() {
  const [valid, setValid] = useState<Svaedi | null>(null)
  const daudSv = { fram: false, mid: false, aftur: false, djup: false, stofn: false }
  const blad = <>
    <h2>{valid ? SVAEDI[valid].n : 'Þrjú svæði í hvoru hveli'}</h2>
    <Mal>{valid ? SVAEDATEXTI[valid] : <>Hver slagæð á sinn hluta af berkinum og þau skarast lítið. Þess vegna segja einkennin til um hvaða æð það var: hvaða vöðvar, hvaða skyn, hvaða sjónsvið. Veldu æð til að sjá hvað hún nærir. <H b="Gr 882; Ro 816" /></>}</Mal>
    <Takkar merki="Slagæð" kostir={(['fram', 'mid', 'aftur', 'djup', 'stofn'] as Svaedi[]).map((s) => [s, SVAEDI[s].n] as [Svaedi, string])} gildi={valid} velja={(s) => setValid(valid === s ? null : s)} />
    <Mal className="smatt">Skiptingin er dregin eftir legu og er skýringarmynd, ekki mæling. Mörkin eru breytileg og greinarnar skarast á jaðrinum.</Mal>
    <Kafa sp={SVAEDAKAFA} />
  </>
  return { blad, valid, daud: daudSv }
}

/* ---------- Sjálfstýringin ---------- */
const STJORNKAFA: [string, ReactNode][] = [
  ['Hvað er sjálfstýring?', <>Æðarnar þrengjast þegar þrýstingurinn hækkar og víkka þegar hann lækkar, svo flæðið helst nánast óbreytt milli 60 og 140 mmHg meðalslagæðaþrýstings. Hjá fólki með háþrýsting færist efri mörkin upp í 160 til 180. Undir 60 ræður hún ekki við það. Deilt er um hve breitt bilið er. Samantekt á 143 rannsóknum fann jafnt flæði aðeins á milli um 80 og 100 mmHg. Aðrir telja að sú aðferð geri mörkin óskýr og að bilið sé breitt. <H b="Gu 745" r={['wang23sj', 'paulson24']} /></>],
  ['Af hverju víkkar koltvísýringur æðarnar?', <>Hann binst vatni og myndar kolsýru sem gefur frá sér vetnisjónir, og vetnisjónirnar víkka æðarnar. Um 70% hækkun á koltvísýringi í slagæðablóði um það bil tvöfaldar flæðið, en lengra kemst það ekki. Mjólkursýra og aðrar sýrur gera það sama. <H b="Gu 743, 744" /></>],
  ['Hvers vegna sortnar fyrir augum þegar fólk andar of hratt?', <>Hröð öndun blæs koltvísýringnum út. Þá fækkar vetnisjónunum, æðarnar þrengjast og flæðið minnkar. Sjónbörkurinn aftast er meðal þess sem finnur fyrst fyrir því. <H b="Gu 743, 744" /></>],
  ['Hvað gerir súrefnisskortur?', <>Heilinn notar um 3,5 ml af súrefni á 100 g á mínútu og það breytist lítið. Falli súrefnisþrýstingur í vefnum niður fyrir um 30 mmHg víkka æðarnar strax. Venjulegt gildi er 35 til 40 mmHg og undir 20 mmHg fer starfsemin úr lagi. <H b="Gu 744" /></>],
  ['Hvernig veit æðin að frumurnar eru að vinna?', <>Stjarnfrumurnar liggja bæði að taugamótunum og að æðaveggnum. Þegar örvandi taugafrumur losa glútamat hækkar kalsíum í fótum stjarnfrumnanna og slagæðlingurinn við hliðina víkkar. Hvaða efni bera boðin er ekki fullvíst; nituroxíð, afurðir arakídonsýru, kalíumjónir og adenósín hafa öll verið nefnd. <H b="Gu 744" /></>],
  ['Hvað breytist þegar fólk kreppir hnefann?', <>Flæðið í hreyfiberkinum hinum megin eykst strax. Mælingar á einstökum blettum í berkinum sýna 100 til 150% breytingu á sekúndum eftir því hvað svæðið er að gera. Lestur eykur flæðið í sjónberkinum og í málsvæðunum. <H b="Gu 744" /></>],
  ['Er myndin í réttum hlutföllum?', <>Nei. Víddin á myndinni er ýkt svo breytingin sjáist; talan á spjaldinu er sú sem reikningurinn gefur. Ferlarnir eru stilltir að myndum 61-2 og 61-4 hjá Guyton og þættirnir þrír eru margfaldaðir saman til skýringar. <H b="Gu 744, 745" /></>],
]
function useStjornin() {
  const [thrystingur, setThrystingur] = useState(90)
  const [pco2, setPco2] = useState(40)
  const [virkni, setVirkni] = useState(0)
  const a: Astand = { thrystingur, pco2, virkni }
  const q = flaedi(a), v = vidd(a)
  const blad = <>
    <h2>Flæðið helst þótt þrýstingurinn breytist</h2>
    <Mal>{domur(a)} <H b="Gu 743, 744, 745" /></Mal>
    <Ferill a={a} />
    <p className="domur" role="status">Flæði {tala(q)} ml á 100 g á mínútu · vídd {tala(v * 100)}% af hvíld · súrefni {tala(surefni(a), 1)} ml á 100 g á mínútu</p>
    <Sledi n="Meðalslagæðaþrýstingur" v={thrystingur} set={setThrystingur} min={20} max={200} step={1} gildi={`${thrystingur} mmHg`} />
    <Sledi n="Koltvísýringur í slagæðablóði" v={pco2} set={setPco2} min={15} max={100} step={1} gildi={`${pco2} mmHg`} />
    <Takkar merki="Svæðið" kostir={[['hvild', 'Í hvíld'], ['vinna', 'Að vinna']]} gildi={virkni > 0.5 ? 'vinna' : 'hvild'} velja={(k) => setVirkni(k === 'vinna' ? 1 : 0)} />
    <div className="takkar"><button type="button" onClick={() => { setThrystingur(90); setPco2(40); setVirkni(0) }}>Núllstilla</button></div>
    <Mal className="smatt">Víddin á myndinni er ýkt svo breytingin sjáist. Hvíldarflæðið {HVILD} ml á 100 g á mínútu er miðja bilsins sem Guyton gefur, 50 til 65. Mörkin 60 og 140 mmHg eru líka þaðan, en ný samantekt bendir til að bilið geti verið mun þrengra. <H r={['wang23sj']} /></Mal>
    <Kafa sp={STJORNKAFA} />
  </>
  return { blad, a }
}

/** Ferillinn: flæði á móti þrýstingi, með punktinum þar sem staðan er núna. */
function Ferill({ a }: { a: Astand }) {
  const B = 320, H = 118, x = (p: number) => 28 + ((p - 20) / 180) * (B - 40), y = (q: number) => H - 20 - (q / 130) * (H - 32)
  const slod = useMemo(() => {
    let d = ''
    for (let i = 0; i <= 90; i++) { const p = 20 + (i / 90) * 180; d += `${i ? 'L' : 'M'}${x(p).toFixed(1)} ${y(flaedi({ ...a, thrystingur: p })).toFixed(1)}` }
    return d
  }, [a.pco2, a.virkni])
  return <svg className="flaedirit" viewBox={`0 0 ${B} ${H}`} role="img" aria-label={`Flæði ${tala(flaedi(a))} ml á 100 g á mínútu við ${a.thrystingur} mmHg`}>
    <line x1={28} y1={H - 20} x2={B - 12} y2={H - 20} stroke="currentColor" strokeWidth={1} opacity={0.45} />
    <line x1={28} y1={6} x2={28} y2={H - 20} stroke="currentColor" strokeWidth={1} opacity={0.45} />
    <rect x={x(60)} y={6} width={x(140) - x(60)} height={H - 26} fill="currentColor" opacity={0.08} />
    <path d={slod} fill="none" stroke="#ff8a6a" strokeWidth={2.2} />
    <circle cx={x(a.thrystingur)} cy={y(flaedi(a))} r={4.5} fill="#ffd84a" />
    <text x={x(60)} y={H - 7} fontSize={9} fill="currentColor" opacity={0.7} textAnchor="middle">60</text>
    <text x={x(140)} y={H - 7} fontSize={9} fill="currentColor" opacity={0.7} textAnchor="middle">140 mmHg</text>
    <text x={4} y={y(55) + 3} fontSize={9} fill="currentColor" opacity={0.7}>55</text>
  </svg>
}

/* ---------- Flipinn ---------- */
const HORN_HRINGUR: Horn = MJO ? { fra: [0.1, -1.9, 3.6], a: [0, -0.16, 0.06] } : { fra: [0.1, -1.5, 2.9], a: [0, -0.14, 0.06] }
const HORN_SVAEDI: Horn = MJO ? { fra: [5.4, 1.2, 2.5], a: [0, -0.06, 0] } : { fra: [4.6, 1, 2.1], a: [0, -0.06, 0] }
const HORN_AEDLINGUR: Horn = MJO ? { fra: [0.4, 0.2, 20], a: [-0.4, -0.2, 0] } : { fra: [0.6, 0.3, 15.5], a: [-0.3, -0.1, 0] }
const LYSING: Record<Undir, string> = {
  hringurinn: 'Slagæðar heilans og hringurinn neðan á honum, þar sem hægt er að loka æð og sjá hvert blóðið kemst',
  svaedin: 'Heilabörkurinn litaður eftir því hvaða slagæð nærir hvern hluta',
  stjornin: 'Slagæð á yfirborði barkarins og slagæðlingur sem víkkar og þrengist',
}

export default function Blodflaedi({ ramma }: { ramma: Rammi }) {
  const [undir, setUndir] = useState<Undir>(() => undirslod(['hringurinn', 'svaedin', 'stjornin'] as const, 'hringurinn'))
  const H1 = useHringur(), S = useSvaedin(), T = useStjornin()
  const blad = <><Takkar merki="Sýn" kostir={UNDIR} gildi={undir} velja={(u) => { setUndir(u); location.hash = `/heilinn/blodflaedi/${u}` }} />{undir === 'hringurinn' ? H1.blad : undir === 'svaedin' ? S.blad : T.blad}</>
  return <Leiksvid {...ramma} lykill={undir} blad={blad}>
    {undir === 'hringurinn'
      ? <Strigi key="h" horn={HORN_HRINGUR} hlidrun={0.1} ljomi={0.3} min={1} max={10} lysing={LYSING.hringurinn}><Suspense fallback={null}>
        <group position={[0, -6.9, 0]}><Aedasena f={H1.f} stiflad={H1.stiflad} vantar={H1.vantar} valin={H1.valin} onVelja={H1.velja} /></group>
      </Suspense></Strigi>
      : undir === 'svaedin'
        ? <Strigi key="s" horn={HORN_SVAEDI} hlidrun={0.12} ljomi={0.3} min={1.5} max={14} lysing={LYSING.svaedin}><Suspense fallback={null}>
          <group position={[0, -7, 0.08]}><Svaedasena valid={S.valid} daud={S.daud} /></group>
        </Suspense></Strigi>
        : <Strigi key="a" horn={HORN_AEDLINGUR} hlidrun={0.1} ljomi={0.32} min={3} max={26} lysing={LYSING.stjornin}><Suspense fallback={null}>
          <Aedlingasena vidd={() => syndVidd(T.a)} flaedi={() => flaedi(T.a) / HVILD} virkni={() => T.a.virkni} />
        </Suspense></Strigi>}
  </Leiksvid>
}

export { AEDAR }
