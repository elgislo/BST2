/** Flipinn Líffærið. Lögin þrjú: Gera (senan og takkarnir), Skilja (textinn) og Kafa (spurningarnar neðst).
 * Undirsíður: sundur (heilinn tekinn í sundur lag fyrir lag), hvelin (hvelatengslin og sjónsviðin) og borkur (lögin sex í berkinum).
 * Heilinn sjálfur er endurnýttur úr src/heili/Senur.tsx; börkurinn og hvelin eru í Borkurinn.tsx og Hvelin.tsx. */
import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Heilinn, type Syn } from '../heili/Senur'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { HR } from '../svid/hradi'
import { stokkva } from '../svid/leid'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Barkarsneid, LAG, LOGIN, type Lag } from './Borkurinn'
import { Hvelasena, type Svid } from './Hvelin'
import { Kafa } from './Kafa'
import { DYPRA, HLUTAR } from './hlutar'

type Undir = 'sundur' | 'hvelin' | 'borkur'
const UNDIR: [Undir, string][] = [['sundur', 'Taka í sundur'], ['hvelin', 'Hvelin tvö'], ['borkur', 'Börkurinn í lögum']]

/* ---------- Taka í sundur ---------- */
type Hopur = 'borkur' | 'rand' | 'tengsl' | 'kjarnar' | 'kirtlar' | 'stofn' | 'litli'
const HOPAR: Record<Hopur, { n: string; hlutar: string[]; syn: Syn; h: string; x: ReactNode }> = {
  borkur: {
    n: 'Börkurinn', hlutar: ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad'], syn: 'utan', h: 'Gráa skelin yst',
    x: <>Börkurinn er þunn skel af frumubolum utan á hvelunum, tveir til fimm millimetrar á þykkt, og flöturinn allur um fjórðungur úr fermetra. Aðeins þriðjungur hans sést utan frá: hitt liggur ofan í skorunum. Þess vegna er heilinn hrukkóttur, fellingarnar koma miklu meiri berki fyrir í sömu hauskúpu. Skorurnar skipta skelinni í fjögur blöð og miðskoran aðskilur hreyfiröndina framan við hana frá skynröndinni aftan við. <H b="Gu 697, 698" r={['ribas10']} /></>,
  },
  rand: {
    n: 'Randkerfið', hlutar: ['gyrdill', 'dreki', 'mandla'], syn: 'sundur', h: 'Hringurinn innan við börkinn',
    x: <>Innan við börkinn liggur hringur af eldri berki og kjörnum utan um heilastofninn. Gyrðilfellingin bugðast yfir hvelatengslunum, drekinn liggur inni í gagnaugablaðinu og mandlan fremst við enda hans. Saman tengja þau skynjun við tilfinningu og minni: mandlan metur hættu og kveikir óttaviðbrögð um undirstúkuna, drekinn festir nýja atburði í minni. <H b="Gu 719, 720; Me 75, 76" /></>,
  },
  tengsl: {
    n: 'Hvelatengslin', hlutar: ['hvelatengsl'], syn: 'midja', h: 'Brúin milli hvelanna',
    x: <>Breiðasta símabrúin í heilanum, hvítt efni sem tengir samsvarandi svæði hvelanna tveggja. Í tíu miðaldra körlum reyndust mýlisklæddu símarnir að meðaltali 138 milljónir og flöturinn þar sem tengslin voru skorin í sundur um 7,2 fersentímetrar. Símarnir koma einkum úr lögum II og III í berkinum. Sjá <a href="#/heilinn/liffaerid/hvelin">Hvelin tvö</a>. <H b="Gu 576, 704" r={['riise11']} /></>,
  },
  kjarnar: {
    n: 'Kjarnarnir', hlutar: ['djupkjarnar', 'stuka', 'undirstuka'], syn: 'sundur', h: 'Grái kjarninn inni í hvítu',
    x: <>Djúpt inni í hvelunum sitja hnoðrar af gráu efni umluktir hvítu. Stúkan er tengistöðin sem nær öll skynboð fara um á leið upp í börkinn, og hún sendir líka boð sem halda berkinum vakandi. Djúpkjarnarnir vinna með hreyfiberkinum að því að hefja og fínstilla lærð hreyfimynstur. Undirstúkan undir stúkunni stýrir hita, þorsta, hungri, dægursveiflu og heiladingli. <H b="Gu 689, 690, 698, 715, 716; Me 74, 75" /></>,
  },
  kirtlar: {
    n: 'Kirtlarnir', hlutar: ['heiladingull', 'heilakongull'], syn: 'midja', h: 'Tveir kirtlar á miðlínunni',
    x: <>Heiladingullinn hangir undir undirstúkunni í beinhólfi í höfuðkúpubotninum. Framhlutinn seytir stýrihormónum að boði undirstúkunnar en afturhlutinn losar hormón sem verða til í henni sjálfri. Heilaköngullinn situr aftan við stúkuna og seytir melatóníni þegar ljósboðin minnka. <H b="Gu 716, 717, 986; Me 74" /></>,
  },
  stofn: {
    n: 'Heilastofninn', hlutar: ['midheili', 'bru', 'maenukylfa'], syn: 'midja', h: 'Stilkurinn niður í mænuna',
    x: <>Allt sem fer milli heila og líkama fer hér um. Miðheilinn efst hýsir sortukjarnann og VTA sem losa dópamín, brúin tengir litla heila við hvelin og hýsir noradrenalín- og serótónínkjarna, og mænukylfan neðst geymir stjórnstöðvar hjartsláttar, æðavíddar og öndunar. Þar víxlast líka flestar hreyfibrautir yfir á hina hliðina. <H b="Gu 506, 669, 673; Me 72, 73, 74" /></>,
  },
  litli: {
    n: 'Litli heili', hlutar: ['litliheili'], syn: 'utan', h: 'Aftan og neðan við hvelin',
    x: <>Hann ber ætlaða hreyfingu saman við það sem raunverulega gerðist og leiðréttir mismuninn. Börkur hans er enn þéttar felldur en börkur hvelanna. Sjá <a href="#/heilinn/hreyfing">Hreyfinguna</a>, þar sem hægt er að teygja sig í glas án hans. <H b="Gu 681, 683, 689; Me 73" /></>,
  },
}
const SUNDURKAFA: [string, ReactNode][] = [
  ['Af hverju er gráa efnið utan á heilanum en innan í mænunni?', <>Gráa efnið er frumubolirnir, hvíta efnið símarnir með mýlisslíðrinu sem gerir það ljóst. Í berkinum liggja bolirnir yst og símarnir inn á við, en í mænunni er gráa efnið fiðrildislaga innst og hvítu brautirnar utan um. <H b="Gu 545, 697" /></>],
  ['Hvað þýðir það að heilinn sé hrukkóttur?', <>Fellingarnar þrefalda flötinn sem kemst fyrir. Um tveir þriðju barkarins liggja ofan í skorunum og sjást ekki utan frá. Dýr með sléttan heilabörk hafa hlutfallslega minni börk miðað við stærð. <H b="Gu 697" r={['ribas10']} /></>],
  ['Hvað er innri hylkið?', <>Þétt knippi af hvítu efni sem liggur milli djúpkjarnanna og stúkunnar. Nær allar brautir milli barkar og mænu þræða sig þar í gegn, svo lítil blæðing þar getur lamað heilan líkamshelming. <H b="Gu 670" /></>],
  ['Hvers vegna skiptir stúkan svona miklu?', <>Ef tengslin milli stúku og tiltekins barkarsvæðis eru rofin hverfur starfsemi svæðisins nánast alveg. Þess vegna eru börkur og stúka stundum talin ein eining, stúku-barkarkerfið. <H b="Gu 698" /></>],
  ['Hvað vegur heilinn?', <>Hann er um það bil tvö prósent af líkamsþyngd en notar um fimmtung af súrefninu í hvíld. Sjá <a href="#/heilinn/svefn">Svefninn</a> um það hvað hann gerir á nóttunni. <H b="Gu 743" /></>],
  ['Hvar liggja mörkin milli blaðanna?', <>Miðskoran skilur ennisblað frá hvirfilblaði, hliðarskoran skilur gagnaugablaðið frá þeim báðum, og hnakkablaðið er aftast. Mörkin eru skorur sem sjást með berum augum, en starfsemin virðir þau ekki nákvæmlega. <H b="Gu 698" r={['ribas10']} /></>],
]
function useSundur() {
  const [hopur, setHopur] = useState<Hopur | null>(null), [syn, setSyn] = useState<Syn>('utan'), [hluti, setHluti] = useState<string | null>(null)
  const velja = (h: Hopur) => { const nyr = hopur === h ? null : h; setHopur(nyr); setHluti(null); if (nyr) setSyn(HOPAR[nyr].syn) }
  const G = hopur ? HOPAR[hopur] : null
  const blad = <>
    <h2>{G ? G.h : 'Heilinn lag fyrir lag'}</h2>
    <Mal>{G ? G.x : <>Heilinn er byggður utan frá og inn: gráa skelin yst, hvíta efnið með símunum innan við hana, kjarnarnir djúpt inni og stilkurinn niður í mænuna. Veldu lag til að sjá hvar það situr, eða smelltu beint á hluta á myndinni. <H b="Gu 697" /></>}</Mal>
    <Takkar merki="Lag" kostir={(Object.keys(HOPAR) as Hopur[]).map((h) => [h, HOPAR[h].n] as [Hopur, string])} gildi={hopur} velja={velja} />
    <Takkar merki="Sýn" kostir={[['utan', 'Utan frá'], ['midja', 'Skorinn í miðju'], ['sundur', 'Sundurtekinn']]} gildi={syn} velja={setSyn} />
    {G && G.hlutar.length > 1 && <Takkar merki="Hluti" kostir={G.hlutar.map((h) => [h, NOFN[h]] as [string, string])} gildi={hluti} velja={(h) => setHluti(hluti === h ? null : h)} />}
    {hluti && <p className="domur" role="status">{NOFN[hluti]}</p>}
    {hluti && HLUTAR[hluti] && <Mal>{HLUTAR[hluti].t} <H b={HLUTAR[hluti].b} r={HLUTAR[hluti].r} /></Mal>}
    {hluti && ((DYPRA[hluti] && DYPRA[hluti][0] !== 'liffaerid') || HORMON[hluti]) && <div className="takkar">{DYPRA[hluti] && DYPRA[hluti][0] !== 'liffaerid' && <button type="button" onClick={() => stokkva(`/heilinn/${DYPRA[hluti][0]}`)}>Sjá nánar: {DYPRA[hluti][1]}</button>}{HORMON[hluti] && <button type="button" onClick={() => stokkva(HORMON[hluti][0])}>{HORMON[hluti][1]}</button>}</div>}
    <Kafa sp={SUNDURKAFA} />
  </>
  return { blad, syn, valid: hluti ? [hluti] : (G?.hlutar ?? []), setHluti }
}
/** Hlutar heilans sem eru líka innkirtlar: hormónin sem þeir losa eru í kaflanum Hormónin. */
const HORMON: Record<string, [string, string]> = { undirstuka: ['/kirtlar/undirstuka', 'Hormón undirstúkunnar'], heiladingull: ['/kirtlar/framhluti', 'Hormón heiladinguls'], heilakongull: ['/kirtlar/heilakongull', 'Melatónín í Hormónunum'] }
const NOFN: Record<string, string> = {
  ennisblad: 'Ennisblað', hreyfiborkur: 'Hreyfibörkur', skynborkur: 'Líkamsskynbörkur', hvirfilblad: 'Hvirfilblað', gagnaugablad: 'Gagnaugablað', hnakkablad: 'Hnakkablað',
  gyrdill: 'Gyrðilfelling', dreki: 'Dreki', mandla: 'Mandla', hvelatengsl: 'Hvelatengsl', djupkjarnar: 'Djúpkjarnar', stuka: 'Stúka', undirstuka: 'Undirstúka',
  heiladingull: 'Heiladingull', heilakongull: 'Heilaköngull', midheili: 'Miðheili', bru: 'Brú', maenukylfa: 'Mænukylfa', litliheili: 'Litli heili',
}

/* ---------- Hvelin tvö ---------- */
const HVELAKAFA: [string, ReactNode][] = [
  ['Af hverju víxlast sjónsviðin?', <>Það er ekki augað sem víxlast heldur sjónsviðið. Það sem er vinstra megin við það sem þú horfir á lendir á hægri helmingi beggja sjónhimna, og þeir taugaþræðir fara saman aftur í hægra hvelið. Þess vegna fer vinstra sjónsviðið í hægra hvelið, hvort sem þú notar annað augað eða bæði. <H b="Gu 621, 622" /></>],
  ['Af hverju eru málstöðvarnar bara öðrum megin?', <>Hjá flestum eru þær í vinstra hveli. Broca-svæðið í ennisblaði skipuleggur hreyfingar munns og barkakýlis til að mynda orð, og Wernicke-svæðið aftar í gagnaugablaðinu tengir hljóð og merkingu. <H b="Gu 700, 704" r={['mazoyer14']} /></>],
  ['Hvað gerist í raun þegar tengslin eru skorin?', <>Aðgerðin var gerð við illvíga flogaveiki. Guyton lýsir unglingi þar sem aðeins vinstri helmingurinn skildi bæði ritað og talað mál; sá hægri skildi ritað mál en gat ekki talað. Hann gat brugðist við skipun sem aðeins hægra hvelið sá, án þess að það vinstra vissi hvers vegna. <H b="Gu 705" r={['gazzaniga05']} /></>],
  ['Eru þá tvær meðvitundir í hausnum?', <>Um það er deilt. Guyton lýsir tveimur aðskildum meðvitundum. Nýrri rannsókn á tveimur sjúklingum fann hins vegar að þeir gátu gert grein fyrir áreiti alls staðar í sjónsviðinu, hvort sem þeir svöruðu með vinstri hendi, hægri hendi eða með orðum, og höfundarnir telja að um sé að ræða eina meðvitund með klofna skynjun. <H b="Gu 705" r={['pinto17', 'pinto17b']} /></>],
  ['Hvað fer yfir þótt tengslin séu farin?', <>Fremri tengslin eru eftir, miklu minni brú framar á miðlínunni. Guyton lýsir því að tilfinningaviðbrögð héldust samstillt milli hvelanna þótt hvelatengslin væru skorin, af því að fremri tengslin voru heil. <H b="Gu 705" /></>],
  ['Hvaða hönd stýrir hvoru hveli?', <>Hvort hvel stýrir hendinni hinum megin, því hreyfibrautirnar víxlast í mænukylfunni. Þess vegna getur hægra hvelið látið vinstri höndina benda á hlut sem vinstra hvelið getur ekki nefnt. <H b="Gu 669, 673, 705" /></>],
]
function useHvelin() {
  const [svid, setSvid] = useState<Svid>('vinstra'), [skorid, setSkorid] = useState(false), [sundur, setSundur] = useState(0), [keyrsla, setKeyrsla] = useState(0)
  const T = useRef(99), S = useRef(0)
  S.current = sundur
  useEffect(() => { T.current = 0 }, [keyrsla, svid, skorid])
  const [, tik] = useState(0)
  useEffect(() => { const id = setInterval(() => tik((n) => n + 1), 120); return () => clearInterval(id) }, [])
  const haegra = svid === 'vinstra', lokid = keyrsla > 0 && T.current > 2.7
  const domur = !lokid ? '' : haegra && skorid ? 'Getur ekki sagt hvað það var, en bendir á það með vinstri hendi'
    : haegra ? 'Boðið fór yfir tengslin og hún eða hann getur sagt hvað það var'
      : 'Vinstra hvelið sá það sjálft og getur sagt hvað það var'
  const blad = <>
    <h2>{skorid ? 'Hvelatengslin skorin' : 'Hvelin tala saman'}</h2>
    <Mal>{skorid
      ? <>Nú kemst ekkert yfir miðlínuna. Það sem birtist í vinstra sjónsviðinu fer í hægra hvelið og stöðvast þar: málstöðvarnar í vinstra hveli fá það aldrei. Hægra hvelið getur samt látið vinstri höndina benda á hlutinn. <H b="Gu 705" r={['gazzaniga05']} /></>
      : <>Það sem birtist vinstra megin í sjónsviðinu fer í hægra hvelið og öfugt. Málstöðvarnar eru í vinstra hveli hjá flestum, svo boð úr hægra hveli þurfa að fara yfir hvelatengslin til að komast í orð. Þau eru breiðasta símabrúin í heilanum. <H b="Gu 621, 700, 704" /></>}</Mal>
    <Takkar merki="Spjaldið birtist" kostir={[['vinstra', 'Vinstra megin'], ['haegra', 'Hægra megin']]} gildi={svid} velja={setSvid} />
    <Takkar merki="Hvelatengslin" kostir={[['heil', 'Heil'], ['skorin', 'Skorin']]} gildi={skorid ? 'skorin' : 'heil'} velja={(v) => setSkorid(v === 'skorin')} />
    <div className="takkar"><button type="button" className="adal" onClick={() => setKeyrsla((n) => n + 1)}>Sýna spjaldið</button></div>
    {domur && <p className="domur" role="status">{domur}</p>}
    <Sledi n="Draga hvelin í sundur" v={sundur} set={setSundur} gildi={`${Math.round(sundur * 100)}%`} />
    <Mal className="smatt">Þú horfir framan á heilann, eins og á móti manneskjunni. Þess vegna er vinstra hvelið hægra megin á myndinni.</Mal>
    <Kafa sp={HVELAKAFA} />
  </>
  return { blad, svid, skorid, sundur: () => S.current, t: () => T.current, syna: keyrsla > 0, klukka: T }
}

/* ---------- Börkurinn í lögum ---------- */
const LAGTEXTI: Record<Lag, ReactNode> = {
  I: <>Efst, rétt undir yfirborðinu. Hér eru nánast engir frumubolir heldur toppgreinar píramídafrumnanna úr lögunum fyrir neðan og þræðir sem liggja lárétt. Ásamt lagi II tekur það við dreifðum boðum neðan úr heilanum sem stilla hversu auðvelt er að kveikja á svæðinu. <H b="Gu 576" /></>,
  II: <>Þétt lag af litlum frumum. Ásamt lagi III sendir það síma út í önnur barkarsvæði: stutt til nágrannasvæða og yfir hvelatengslin í samsvarandi svæði hinum megin. <H b="Gu 576" /></>,
  III: <>Stærri píramídafrumur. Héðan liggja flestir símarnir sem tengja barkarsvæði saman. Lög I til III sjá um tengingarnar innan barkarins sjálfs. <H b="Gu 576, 698" /></>,
  IV: <>Hér lenda skynboðin sem koma upp frá stúkunni. Þau kveikja fyrst á þessu lagi og breiðast svo bæði upp á við og niður. Granule cells eru þar litlar og með stutta síma, svo þær vinna mest innan barkarins. Lagið er þykkast í frumskynsvæðunum. <H b="Gu 576, 697, 698" /></>,
  V: <>Stærstu frumurnar í berkinum. Þaðan liggja digrir símar langt niður: í djúpkjarna, heilastofn og alla leið niður í mænu. Hreyfiboðin fara um þetta lag. <H b="Gu 576, 698" /></>,
  VI: <>Neðst, við hvíta efnið. Héðan fer gríðarlegur fjöldi síma aftur til baka í stúkuna, í sama hluta hennar og sendi boðin upp. Börkur og stúka vinna svo þétt saman að þau eru stundum talin ein eining. <H b="Gu 576, 698" /></>,
}
const BORKURKAFA: [string, ReactNode][] = [
  ['Hvað er grátt og hvað er hvítt?', <>Gráa efnið er frumubolirnir og tengingar þeirra. Hvíta efnið er símarnir, ljósir af mýlisslíðrinu utan um þá. Í berkinum er gráa efnið yst, tveir til fimm millimetrar, og hvíta efnið fyllir hvelin undir. <H b="Gu 697" /></>],
  ['Eru lögin eins alls staðar?', <>Nei. Lag IV er þykkt og þétt í frumskynsvæðunum sem taka við miklu af stúkunni, en þunnt í hreyfiberkinum þar sem lag V með stóru píramídafrumunum ræður. Þess vegna er hægt að kortleggja börkinn eftir því hvernig lögin líta út. <H b="Gu 576, 697, 698" /></>],
  ['Hvaða frumugerðir eru þarna?', <>Þrjár helstar: granule cells með stutta síma sem vinna innan barkarins, og píramídafrumur og spólufrumur sem senda nánast alla símana út úr honum. Sumar granule cells örva með glútamati, aðrar hemja með GABA. <H b="Gu 697" /></>],
  ['Af hverju fer boðið fyrst í lag IV?', <>Af því að þangað enda skynbrautirnar frá stúkunni. Þaðan dreifist það bæði upp í lög II og III, sem senda það áfram til annarra barkarsvæða, og niður í lög V og VI sem senda það út úr berkinum. <H b="Gu 576" /></>],
  ['Hvað er súlan í berkinum?', <>Frumur sem liggja hver upp af annarri gegnum lögin bregðast við svipuðu áreiti og vinna saman sem eining. Þessi lóðrétta skipan sést vel í skynberkinum. <H b="Gu 576, 697" /></>],
  ['Hvað er þykktin í raun?', <>Guyton gefur tvo til fimm millimetra. Myndin hér er teygð langt upp til að lögin sjáist, og hlutföll laganna eru skýringarmynd en ekki mæling. <H b="Gu 697" /></>],
]
function useBorkur() {
  const [lag, setLag] = useState<Lag | null>(null)
  const blad = <>
    <h2>{lag ? `Lag ${lag}: ${LAG[lag].n}` : 'Sex lög af frumum'}</h2>
    <Mal>{lag ? LAGTEXTI[lag] : <>Börkurinn er ekki einn massi heldur sex lög sem gera hvert sitt. Boðin koma upp úr hvíta efninu og enda í lagi IV; þaðan fara þau bæði upp og niður. Veldu lag til að sjá hvaða frumur sitja þar og hvert símarnir liggja. <H b="Gu 576, 697" /></>}</Mal>
    <Takkar merki="Lag" kostir={LOGIN.map((l) => [l, l] as [Lag, string])} gildi={lag} velja={(l) => setLag(lag === l ? null : l)} />
    <Mal className="smatt">Þykkt laganna er skýringarmynd. Í raun er öll skelin tveir til fimm millimetrar og hlutföllin breytileg eftir svæðum.</Mal>
    <Kafa sp={BORKURKAFA} />
  </>
  return { blad, lag }
}

/* ---------- Flipinn ---------- */
export const HORN_HEILI: Horn = MJO ? { fra: [5.4, 1.2, 2.5], a: [0, -0.06, 0] } : { fra: [4.6, 1, 2.1], a: [0, -0.06, 0] }
export const HORN_SUNDUR: Horn = MJO ? { fra: [9.2, 1.5, 3], a: [0, -0.12, -0.05] } : { fra: [7.4, 1.2, 2.4], a: [0, -0.12, -0.05] }
export const HORN_MIDJA: Horn = { fra: [4.9, 0.3, 0.5], a: [0, -0.1, 0] }
const HORN_HVEL: Horn = MJO ? { fra: [0, 10.4, 7], a: [0, -0.1, 0.7] } : { fra: [0, 8.8, 5.9], a: [0, -0.1, 0.55] }
const HORN_BORKUR: Horn = MJO ? { fra: [1.4, 1.1, 13.4], a: [-0.1, 0.1, 0] } : { fra: [1.6, 1.2, 10.4], a: [-0.1, 0.1, 0] }
const LYSING: Record<Undir, string> = {
  sundur: 'Heili sem hægt er að skera í miðju og taka í sundur í hluta sína',
  hvelin: 'Heilahvelin tvö með hvelatengslunum á milli og leið frá sjónsviði yfir í hitt hvelið',
  borkur: 'Sneið gegnum heilabörkinn með lögunum sex og símunum sem liggja út úr þeim',
}
/** Klukkan fyrir hvelasenuna. Hún telur í ramma svo hraðastillingin og pásan gildi. */
function Klukka({ t }: { t: { current: number } }) {
  useFrame((_, dt) => { t.current += Math.min(0.05, dt) * (HR.stopp ? 0 : HR.k) })
  return null
}
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [undir, setUndir] = useState<Undir>(() => undirslod(['sundur', 'hvelin', 'borkur'] as const, 'sundur'))
  const S = useSundur(), V = useHvelin(), B = useBorkur()
  const blad = <><Takkar merki="Sýn" kostir={UNDIR} gildi={undir} velja={(u) => { setUndir(u); location.hash = `/heilinn/liffaerid/${u}` }} />{undir === 'sundur' ? S.blad : undir === 'hvelin' ? V.blad : B.blad}</>
  return <Leiksvid {...ramma} lykill={undir} blad={blad}>
    {undir === 'sundur'
      ? <Strigi key="s" horn={S.syn === 'utan' ? HORN_HEILI : S.syn === 'midja' ? HORN_MIDJA : HORN_SUNDUR} hlidrun={0.12} ljomi={0.3} min={1.5} max={14} lysing={LYSING.sundur}><Suspense fallback={null}>
        <Heilinn syn={S.syn} valid={S.valid} nofn={NOFN} onVelja={(n) => S.setHluti(n)} />
      </Suspense></Strigi>
      : undir === 'hvelin'
        ? <Strigi key="h" horn={HORN_HVEL} hlidrun={0.1} ljomi={0.32} min={1.5} max={16} lysing={LYSING.hvelin}><Suspense fallback={null}>
          <Klukka t={V.klukka} />
          <group scale={2}><group position={[0, -7, 0.08]}><Hvelasena svid={V.svid} skorid={V.skorid} sundur={V.sundur} t={V.t} syna={V.syna} /></group></group>
        </Suspense></Strigi>
        : <Strigi key="b" horn={HORN_BORKUR} hlidrun={0.1} ljomi={0.3} min={2} max={26} lysing={LYSING.borkur}><Suspense fallback={null}>
          <Barkarsneid valid={B.lag} />
        </Suspense></Strigi>}
  </Leiksvid>
}
