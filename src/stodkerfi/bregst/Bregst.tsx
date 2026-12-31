import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import type { Gerd } from '../alag/Gigt'
import { LinaGraf } from '../sameiginlegt/LinaGraf'
import { Sagarit } from '../sameiginlegt/Sagarit'
import { useTif } from '../sameiginlegt/tif'
import { Beinkrom, KR } from './Beinkrom'
import { DY, Dystrofin, nyDys, Vodvasyni, type Dys } from './Dystrofin'
import { HE, Hendur } from './Hendur'
import { HORN, MAL } from './mal'
import { nyttSlen, SL, Slen, type Slengerd } from './Slen'
import { nyttOI, OI, Stokk, type Kollagen } from './Stokk'
import { BT, FLEST, heillHryggur, reynir, Thynning } from './Thynning'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/sjukdomar'
import { MJO, useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Takkar } from '../../lifur/efni'
import { Merki } from '../../svid/Merki'
import type { Vodvi } from '../vodvar/likan'
import { VO, Vodvamerki, deyfa, sya } from '../vodvar/Likami'
import { Skodun } from '../vodvar/Senur'
import { VOD } from '../vodvar/gogn'
import '../stod.css'

type Ham = 'heild' | 'bein' | 'lidir' | 'vodvar' | 'gata'
type Beinham = 'thynning' | 'krom' | 'stokk'
type Vodvaham = 'dys' | 'slen'
type XY = [number, number]
const Stika = ({ n, v, l }: { n: string; v: number; l: string }) => <div className="fordi"><span>{n}</span><i><b style={{ width: `${Math.min(100, Math.max(0, v * 100))}%`, background: l }} /></i></div>
/** Frauðbein eftir aldri. Einfölduð mynd: um 0,5% tap á ári og hraðara fyrstu árin eftir tíðahvörf. */
const massi = (a: number, kona: boolean) => { const g = 1 - 0.005 * Math.max(0, (kona ? Math.min(a, 50) : a) - 30); return kona && a > 50 ? g - 0.13 * (1 - Math.exp(-(a - 50) / 5)) - 0.0063 * (a - 50) : g }
const ferill = (kona: boolean, x: number) => Array.from({ length: 61 }, (_, i) => [30 + i, massi(30 + i, kona) * x] as XY)
const GIGT: Record<Gerd, { n: string; slod: string; lyf: [string, string][] }> = { slit: { n: 'Slitgigt', slod: 'slitgigt', lyf: [['ibufen', 'Íbúfen']] }, ikt: { n: 'Iktsýki', slod: 'lidagigt', lyf: [['metotrexat', 'Metótrexat'], ['adalimumab', 'Adalimumab']] }, urat: { n: 'Þvagsýrugigt', slod: 'thvagsyrugigt', lyf: [['allopurinol', 'Allópúrínól']] } }
const DYS: [Dys, string][] = [['heilt', 'Heilbrigt'], ['becker', 'Becker'], ['duchenne', 'Duchenne']]
const SLE: [Slengerd, string][] = [['heilt', 'Heilbrigt'], ['slen', 'Vöðvaslensfár'], ['le', 'Lambert-Eaton']]
const KYN: Hluti[] = [
  { id: 'bein', n: 'Beinin', x: 'Bera þig uppi. Þau þola högg af því að þau eru bæði hörð og svolítið sveigjanleg. Ef beinið gisnar, harðnar ekki eða fær gallað kollagen þolir það minna. Þá svignar það eða brotnar.', b: 'Ro 299–301, 767–769', p: [0.1, -0.1, 0.3], hl: -130 },
  { id: 'lidir', n: 'Liðirnir', x: 'Brjósk og liðvökvi láta beinin renna mjúklega hvort á öðru. Ef brjóskið slitnar eða liðurinn bólgnar verður sárt og erfitt að hreyfa hann.', b: '160, 170; Ro 782–785', p: [4.2, -2.1, 1.5], hl: 60 },
  { id: 'vodvar', n: 'Vöðvarnir', x: 'Toga í beinin. Í vöðvarýrnun vantar prótein sem hlífir himnu vöðvaþráðanna þegar þeir togast. Himnan rifnar, þræðirnir deyja smám saman og fita kemur í staðinn.', b: 'Ro 802–803', hl: 100 },
  { id: 'mot', n: 'Boðin í vöðvann', s: 'Boðin', x: 'Taug segir vöðvanum hvenær hann á að toga. Hún losar asetýlkólín sem sest á viðtaka á vöðvanum. Í vöðvaslensfári eyðir ónæmiskerfið viðtökunum. Þá nær boðið ekki til allra þráðanna og þú verður máttlaus þótt vöðvinn sé heill.', b: 'Gu 83–86; Ro 800–801', hl: -90 },
]
/** Myndavélin fer nær þeim hluta sem er valinn. */
const HEILD: Record<string, Horn> = MJO ? { allt: { fra: [1.6, 0.35, 13.8], a: [0, -0.55, 0] }, bein: { fra: [1.4, 0.75, 9.6], a: [0, 0.15, 0] }, lidir: { fra: [2.4, 0.1, 4.6], a: [1.25, -0.25, 0.42] }, vodvar: { fra: [1.6, -0.6, 7.4], a: [0.3, -1.3, 0.2] }, mot: { fra: [-2.4, 0.9, 6], a: [-0.75, 0.5, 0.2] } }
  : { allt: { fra: [1.8, 0.6, 10.4], a: [0, 0, 0] }, bein: { fra: [1.8, 1.1, 6.8], a: [0, 0.8, 0.1] }, lidir: { fra: [1.4, 0.7, 5.8], a: [0.22, 0.35, 0.2] }, vodvar: { fra: [1.8, -0.3, 5.4], a: [0.2, -0.6, 0.2] }, mot: { fra: [-2.4, 1.2, 4.4], a: [-0.7, 0.95, 0.2] } }
const stokka = <T,>(L: T[]) => { const A = [...L]; for (let i = A.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [A[i], A[j]] = [A[j], A[i]] } return A }

export default function Bregst({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('heild', SPURN), { setHam } = PS, [leik, setLeik] = useState(false), leikur = PS.profa && leik, ham: Ham = leikur ? 'gata' : PS.ham, [be, setBe] = useState<Beinham>('thynning'), [vd, setVd] = useState<Vodvaham>('dys')
  const [ald, setAld] = useState(35), [kona, setKona] = useState(true), [forskot, setForskot] = useState(false)
  const [dv, setDv] = useState(100), [man, setMan] = useState(0), [barn, setBarn] = useState(true)
  const [kg, setKg] = useState<Kollagen>('heilt'), [haed, setHaed] = useState(40)
  const [gi, setGi] = useState<Gerd>('slit'), [gt, setGt] = useState(45)
  const [dy, setDy] = useState<Dys>('heilt'), [syni, setSyni] = useState(false), [ar, setAr] = useState(4)
  const [sl, setSl] = useState<Slengerd>('heilt'), [lyf, setLyf] = useState(false), [upp, setUpp] = useState(false)
  const [rod, setRod] = useState(() => stokka(MAL)), [nr, setNr] = useState(0), [gert, setGert] = useState<number[]>([]), [rangt, setRangt] = useState<string[]>([]), [leyst, setLeyst] = useState(false), [heilt, setHeilt] = useState(false), [fyrsta, setFyrsta] = useState(0), [nalaegt, setNalaegt] = useState<Horn | null>(null)
  const kynning = useKynning(KYN, { n: 'Hvað getur bilað?', allt: 'Allur líkaminn', texti: <>
    <Mal>Til að hreyfa þig þarftu bein sem bera, liði sem renna, vöðva sem toga og taugar sem segja vöðvunum að toga. <H b="156, 189; Gu 83" /></Mal>
    <Mal>Ef eitt af þessu bregst finnurðu fyrir því, en á ólíkan hátt. Bein brotna, liðir verða aumir og vöðvar missa máttinn. <H b="170; Ro 768, 800–802" /></Mal>
  </> })
  // Aðeins vöðvar útlimanna sjást, svo hryggurinn og liðir handanna eru berir.
  useEffect(() => { if (ham !== 'heild') return; const v = kynning.valid; sya((k) => (['armur', 'laeri', 'leggur'].includes(VOD[k].sv) ? 1 : 0)); deyfa(() => (v === 'bein' || v === 'lidir' ? 0.75 : 0)); VO.smella = PS.profa ? null : (k) => (k ? kynning.smella(VOD[k].sv === 'armur' ? 'mot' : 'vodvar') : kynning.nulla()); return () => { VO.smella = null } }, [ham, kynning.valid, PS.profa]) // eslint-disable-line react-hooks/exhaustive-deps
  useTif(150)
  const M = nr < rod.length ? rod[nr] : null, kostir = useMemo(() => (M ? stokka([M.rett, ...Object.keys(M.rangt)]) : []), [M])
  const nyttMal = (i: number) => { setNr(i); setGert([]); setRangt([]); setLeyst(false); setHeilt(false); setNalaegt(null) }
  // Senur kaflans deila ástandi með þrautinni svo hver flipi stillir sitt upp á nýtt.
  useEffect(() => { heillHryggur(); nyttOI(); nyDys(); nyttSlen(); setUpp(false); setLyf(false); if (ham === 'gata') M?.byrja() }, [ham, M, PS.T])
  useEffect(() => { if (ham !== 'bein') return; BT.massi = massi(ald, kona) * (forskot ? 1.1 : 1) }, [ham, ald, kona, forskot])
  useEffect(() => { if (ham !== 'bein') return; KR.skortur = 1 - dv / 100; KR.timi = man / 24; KR.barn = barn }, [ham, dv, man, barn])
  useEffect(() => { if (ham !== 'bein') return; nyttOI(); OI.gerd = kg }, [ham, kg, be])
  useEffect(() => { if (ham === 'bein') OI.haed = haed / 100 }, [ham, haed])
  useEffect(() => { if (ham !== 'lidir') return; HE.gerd = gi; HE.t = gt / 100 }, [ham, gi, gt])
  useEffect(() => { if (ham !== 'vodvar') return; nyDys(); DY.gerd = dy }, [ham, dy])
  useEffect(() => { DY.ald = ar }, [ar])
  useEffect(() => { if (ham !== 'vodvar') return; nyttSlen(); setUpp(false); SL.gerd = sl }, [ham, sl])
  useEffect(() => { if (ham === 'vodvar') { SL.lyf = lyf; SL.upp = upp } }, [ham, lyf, upp])
  // Nöfnin eru falin þar til málið er leyst eða spurningunni svarað.
  useEffect(() => {
    if (!PS.profa) return
    document.body.classList.toggle('leyna-merki', leikur ? !leyst : !PS.svarad); return () => document.body.classList.remove('leyna-merki')
  }, [PS.profa, PS.svarad, leikur, leyst])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h, x) => {
    const seinna = (f: () => void) => { const id = setTimeout(f, 700); return () => clearTimeout(id) }
    if (h === 'bein') {
      if (x === 'thynning' || x === 'brot') { setBe('thynning'); setAld(75); setKona(true); setForskot(false); if (x === 'brot') return seinna(() => { BT.lyfta++ }) }
      else if (x === 'krom' || x === 'meyra') { setBe('krom'); setBarn(x === 'krom'); setDv(0); setMan(24) }
      else { setBe('stokk'); setKg(x as Kollagen); setHaed(75); return seinna(() => { OI.sleppa++ }) }
    }
    if (h === 'lidir') { setGi(x as Gerd); setGt(90) }
    if (h === 'vodvar') {
      if (x === 'slen' || x === 'le') { setVd('slen'); setSl(x); setLyf(false); return seinna(() => setUpp(true)) }
      setVd('dys'); setSyni(x === 'syni'); setAr(12); setDy(x === 'becker' ? 'becker' : 'duchenne')
      if (x !== 'syni') return seinna(() => { DY.eftir += 4 })
    }
  })

  const m0 = massi(ald, kona) * (forskot ? 1.1 : 1)
  const beRofi = <div className="valkostir i-rod">{([['thynning', 'Beinþynning'], ['krom', 'Beinkröm'], ['stokk', 'Stökk bein']] as [Beinham, string][]).map(([k, n]) => <button key={k} type="button" aria-pressed={be === k} onClick={() => setBe(k)}>{n}</button>)}</div>
  const vdRofi = <div className="valkostir i-rod">{([['dys', 'Vöðvarýrnun'], ['slen', 'Vöðvaslensfár']] as [Vodvaham, string][]).map(([k, n]) => <button key={k} type="button" aria-pressed={vd === k} onClick={() => setVd(k)}>{n}</button>)}</div>
  const thynning = <>
    <Mal className="smatt">Beinið gisnar hægt og enginn finnur fyrir því fyrr en það brotnar. Dragðu aldurinn og reyndu svo á hrygginn. <H b="Ro 768–770" /></Mal>
    <h2>{BT.brot ? (BT.brot === 1 ? 'Liðbolur féll saman' : `${BT.brot} liðbolir hafa fallið saman`) : m0 > 0.93 ? 'Þétt og samtengt' : m0 > 0.72 ? 'Bjálkarnir þynnast' : 'Tengslin eru slitin'}</h2>
    <Mal className="meginmal lagmark">{BT.brot ? <>Liðbolurinn fleygast að framan, bakið bognar og hæðin minnkar. Oft er þetta það fyrsta sem segir til um sjúkdóminn. <H b="Ro 768–770" /></>
      : m0 > 0.93 ? <>Mestur er beinmassinn á fyrstu fullorðinsárum. Eftir það brjóta beinbrjótar örlítið meira niður en beinmyndunarfrumur ná að byggja. <H b="Ro 768" /></>
        : <>Láréttu bjálkarnir hverfa fyrst og þá svigna þeir lóðréttu. Kalkið í beininu er eðlilegt, það er bara orðið of lítið af því. <H b="Ro 768–769; Gu 969" /></>}</Mal>{beRofi}
    <LinaGraf x={[30, 90]} y={[0.3, 1.15]} h={132} linur={[{ p: ferill(false, forskot ? 1.1 : 1), litur: '#7fb6e8', brot: kona }, { p: ferill(true, forskot ? 1.1 : 1), litur: '#ff9ac8', brot: !kona }]} nu={() => [ald, m0]} asar={['Aldur', 'Frauðbein']} merki={[40, 50, 60, 70, 80].map((x) => ({ x, t: String(x) }))} lysing="Frauðbein eftir aldri kvenna og karla" onDrag={(x) => setAld(Math.round(x))} />
    <div className="styrkur"><label>{ald} ára<input type="range" min={30} max={90} value={ald} onChange={(e) => setAld(+e.target.value)} /></label></div>
    <div className="valkostir i-rod"><button type="button" aria-pressed={kona} onClick={() => setKona(true)}>Kona</button><button type="button" aria-pressed={!kona} onClick={() => setKona(false)}>Karl</button><button type="button" aria-pressed={forskot} onClick={() => setForskot(!forskot)}>Sterkari bein á yngri árum</button></div>
    <div className="takkar"><button type="button" className="adal" disabled={BT.i || BT.brot >= FLEST} onClick={() => { BT.lyfta++ }}>Lyfta innkaupapoka</button>{BT.brot > 0 && <button type="button" onClick={heillHryggur}>Heill hryggur</button>}</div>
    <Stika n="Reynir á liðbol" v={reynir()} l={reynir() > 1 ? '#ff5230' : reynir() > 0.75 ? '#ffb14a' : '#8fc7a0'} />{BT.brot > 0 && <div className="fordi"><span>Hæðartap</span><b>{BT.cm.toFixed(1).replace('.', ',')} cm</b></div>}
    <Mal className="smatt">Estrógen heldur aftur af beinbrjótum og því tapast bein hraðar eftir tíðahvörf. Ferlarnir eru einfaldaðir. <H b="Ro 768–769" /> <a href="#/sjukdomar/beinthynning">Beinþynning í sjúkdómaskránni</a></Mal>
  </>
  const kromRofi = <div className="valkostir i-rod"><button type="button" aria-pressed={barn} onClick={() => setBarn(true)}>Barn: beinkröm</button><button type="button" aria-pressed={!barn} onClick={() => setBarn(false)}>Fullorðinn: beinmeyra</button></div>
  const krom = <>
    <Mal className="smatt">Bein harðna aðeins ef nóg er af kalki, og til þess þarf D-vítamín. Taktu það burt og sjáðu af hverju börn og fullorðnir fara ólíkt út úr því. <H b="Ro 299–301" /></Mal>
    <h2>{KR.s < 0.08 ? 'Beinið harðnar jafnóðum' : barn ? (KR.s < 0.5 ? 'Vaxtarplöturnar þykkna' : 'Fæturnir svigna') : KR.s < 0.5 ? 'Nýja beinið harðnar ekki' : 'Sprungur í veiku beini'}</h2>
    <Mal className="meginmal lagmark">{KR.s < 0.08 ? <>Beinmyndunarfrumur leggja fyrst niður mjúkan grunn úr kollageni. Svo setjast kalsíum og fosfat í hann. D-vítamín sér til þess að nóg frásogist úr fæðunni. <H b="Ro 299–301; Gu 968" /></>
      : barn ? <>Brjóskið í vaxtarplötunni nær ekki að kalkast. Það hleðst upp og beinendarnir breikka. Mjúk beinin bogna svo undan þunganum þegar barnið gengur. <H b="Ro 300–301" /></>
        : <>Vaxtarplöturnar eru lokaðar svo lögunin helst. Nýja beinið er samt mjúkt og veikt og það koma fíngerðar sprungur, helst í hryggjarliði og lærleggsháls. <H b="Ro 301" /></>}</Mal>{beRofi}{kromRofi}
    <div className="styrkur"><label>D-vítamín<input type="range" min={0} max={100} value={dv} onChange={(e) => setDv(+e.target.value)} /></label></div>
    <div className="styrkur"><label>{man === 1 ? '1 mánuður liðinn' : `${man} mánuðir liðnir`}<input type="range" min={0} max={24} value={man} onChange={(e) => setMan(+e.target.value)} /></label></div>
    <Stika n="Kalkað bein" v={1 - 0.5 * KR.s} l="#e0c48a" /><Stika n="Mjúkur grunnur" v={0.06 + 0.5 * KR.s} l="#e0708f" />
    <Mal className="smatt">Blóðkalkið helst nálægt eðlilegu af því að kalkkirtlarnir sækja kalk í beinin. Fosfatið fellur. Sveigjan er ýkt og beinin eru af fullorðnum. <H b="Ro 300; Gu 968" /></Mal>
  </>
  const KOL: Record<Kollagen, [string, string, string]> = {
    heilt: ['Átta heilar sameindir', 'Kollagen af gerð I er þrjár keðjur sem vefjast í gorm. Það gefur beininu seiglu svo það svignar örlítið undan höggi.', 'Ro 767'],
    minna: ['Rétt kollagen en of lítið', 'Annað genið skilar engu nothæfu. Sameindirnar sem myndast eru heilar en helmingi færri. Þetta er vægasta gerðin og ævilengdin er eðlileg.', 'Ro 767'],
    gallad: ['Ein gölluð keðja skemmir allan gorminn', 'Gallaðar keðjur komast inn í gorminn með þeim heilu. Hann vindst ekki rétt og er brotinn niður. Þess vegna er þetta alvarlegra en að framleiða helmingi minna.', 'Ro 767'],
  }
  const kolRofi = <div className="valkostir i-rod">{([['heilt', 'Heilbrigt'], ['minna', 'Of lítið'], ['gallad', 'Gallaðar keðjur']] as [Kollagen, string][]).map(([k, n]) => <button key={k} type="button" aria-pressed={kg === k} onClick={() => setKg(k)}>{n}</button>)}</div>
  const stokk = <>
    <Mal className="smatt">Hér er nóg kalk en kollagenið er gallað. Það er meðfætt og beinin brotna við lítið högg. Slepptu lóðinu á beinin þrjú og berðu saman. <H b="Ro 767" /></Mal>
    <h2>{OI.brotid ? 'Beinið hrökk í sundur' : KOL[kg][0]}</h2>
    <Mal className="meginmal lagmark">{KOL[kg][1]} <H b={KOL[kg][2]} /></Mal>{beRofi}{kolRofi}
    <div className="styrkur"><label>Fallhæð<input type="range" min={5} max={100} value={haed} onChange={(e) => setHaed(+e.target.value)} /></label></div>
    <div className="takkar"><button type="button" className="adal" disabled={OI.brotid} onClick={() => { OI.sleppa++ }}>Sleppa lóðinu</button>{OI.brotid && <button type="button" onClick={nyttOI}>Nýtt bein</button>}</div>
    <div className="fordi"><span>Heilar sameindir</span><b>{kg === 'heilt' ? '8 af 8' : kg === 'minna' ? '4 af 4' : '2 af 8'}</b></div>
    <Mal className="smatt">Osteogenesis imperfecta sést líka utan beina: augnhvítan getur verið blá, heyrnin skert og tennurnar litlar. {kg === 'gallad' && 'Tvær af þremur keðjum gormsins eru eins. Sé helmingur þeirra gallaður lendir gölluð keðja í þremur af hverjum fjórum gormum. '}Fallhæðin er ekki mælikvarði. <H b="Ro 767" /></Mal>
  </>
  const bein = { thynning, krom, stokk }[be]

  const X = GIGT[gi]
  const giRofi = <div className="valkostir i-rod">{(Object.keys(GIGT) as Gerd[]).map((k) => <button key={k} type="button" aria-pressed={gi === k} onClick={() => setGi(k)}>{GIGT[k].n}</button>)}</div>
  const lidir = <>
    <Mal className="smatt">Læknir getur oft séð á því hvaða liðir eru sárir um hvaða gigt er að ræða. Berðu saman hvar hver þeirra byrjar.</Mal>
    <h2>{gi === 'slit' ? 'Ystu liðirnir og þumalrótin' : gi === 'ikt' ? 'Hnúarnir, báðum megin' : 'Stóra táin fyrst'}</h2>
    <Mal className="meginmal lagmark">{gi === 'slit' ? <>Beinnabbar mynda harða hnúta við ystu fingurliðina, sem kallast Heberdenshnútar. Hnúarnir sleppa yfirleitt. Annars leggst slitgigt á hné, mjaðmir og hrygg. <H b="Ro 783" /></>
      : gi === 'ikt' ? <>Bólgan er samhverf og leggst á hnúa, miðliði fingra og úlnlið. Ystu liðirnir sleppa oftast. Þegar liðböndin gefa sig hallast fingurnir út að litla fingri. <H b="Ro 785" /></>
        : <>Um helmingur fyrstu kasta er í grunnlið stóru táar. Síðar bætast við rist, ökkli og hæll. Eftir mörg ár hlaðast kristallar upp í hnúta. <H b="Ro 786–789" /></>}</Mal>{giRofi}
    <div className="styrkur"><label>Árin líða<input type="range" min={0} max={100} value={gt} onChange={(e) => setGt(+e.target.value)} /></label></div>
    <Mal sem="div" className=""><dl className="stadreyndir"><div><dt>Hvar byrjar hún?</dt><dd>{gi === 'slit' ? 'Í brjóskinu sem slitnar og trosnar.' : gi === 'ikt' ? 'Í liðhimnunni sem ónæmiskerfið ræðst á.' : 'Í liðvökvanum þar sem þvagsýra kristallast.'}</dd></div></dl></Mal>
    <Mal className="smatt"><a href="#/stod-alag">Sjáðu inn í liðinn</a> eða opnaðu <a href={`#/sjukdomar/${X.slod}`}>{X.n.toLowerCase()} í sjúkdómaskránni</a>. Lyf sem tengjast: {X.lyf.map(([s, n], i) => <span key={s}>{i ? ', ' : ''}<a href={`#/lyf/${s}`}>{n}</a></span>)}.</Mal>
  </>

  const dysRofi = <div className="valkostir i-rod">{DYS.map(([k, n]) => <button key={k} type="button" aria-pressed={dy === k} onClick={() => setDy(k)}>{n}</button>)}</div>
  const dys = <>
    <Mal className="smatt">Vöðvar þola tog af því að himna þráðanna er studd innan frá. Taktu stuðninginn burt og láttu vöðvann vinna. <H b="Ro 802" /></Mal>
    {!syni ? <>
      <h2>{dy === 'heilt' ? 'Fjöðrun innan við himnuna' : dy === 'becker' ? 'Stytt dystrófín' : DY.rof > 0.3 ? 'Himnan rifnar við samdrátt' : 'Tengingin er horfin'}</h2>
      <Mal className="meginmal lagmark">{dy === 'heilt' ? <>Dystrófín tengir aktínið við prótein í himnunni og grindina fyrir utan. Þegar vöðvinn togar dreifist krafturinn og himnan helst heil. <H b="Ro 802" r={['petrof93']} /></>
        : dy === 'becker' ? <>Genið skilar einhverju dystrófíni en það er oft gallað. Himnan rifnar sjaldnar og sjúkdómurinn er vægari og hægari. <H b="Ro 802–803" /></>
          : <>Ekkert dystrófín myndast. Kalsíum flæðir inn um rifurnar og kreatínkínasi lekur út í blóðið. Þræðirnir deyja hraðar en þeir ná að endurnýjast. <H b="Ro 802–803" r={['petrof93']} /></>}</Mal>{vdRofi}{dysRofi}
      <div className="takkar"><button type="button" className="adal" onClick={() => { DY.eftir += 1 }}>Dragast saman</button><button type="button" onClick={() => { DY.eftir += 6 }}>Hlaupa upp stiga</button></div>
      <Stika n="Rifur í himnu" v={DY.rof} l="#ff5230" /><Stika n="Kreatínkínasi í blóði" v={DY.ck} l="#ff9a3a" />
    </> : <>
      <h2>{dy === 'heilt' ? 'Jafnir þræðir' : DY.vodvi > 0.8 ? 'Misstórir þræðir' : DY.vodvi > 0.4 ? 'Fita og örvefur koma í staðinn' : 'Lítið eftir af vöðva'}</h2>
      <Mal className="meginmal lagmark">{dy === 'heilt' ? <>Þræðirnir eru svipaðir að stærð og kjarnarnir liggja út við himnuna. <H b="Ro 803" /></> : <>Kálfarnir geta litið út fyrir að vera sterkir en stækka af því að fita og bandvefur fylla í skörðin. Kjarnar lenda inni í þráðum sem hafa endurnýjast. <H b="Ro 802–803" /></>}</Mal>{vdRofi}{dysRofi}
      <div className="styrkur"><label>{ar} ára<input type="range" min={2} max={22} value={ar} onChange={(e) => setAr(+e.target.value)} /></label></div>
      <div className="skipting"><span style={{ flexGrow: DY.vodvi, background: '#e0707a' }}>{DY.vodvi > 0.2 ? 'Vöðvi' : ''}</span><span style={{ flexGrow: DY.fita, background: '#f0c64a' }}>{DY.fita > 0.14 ? 'Fita' : ''}</span><span style={{ flexGrow: DY.or, background: '#c9a58f' }}>{DY.or > 0.2 ? 'Örvefur' : ''}</span></div>
    </>}
    <div className="valkostir i-rod"><button type="button" aria-pressed={!syni} onClick={() => setSyni(false)}>Himnan</button><button type="button" aria-pressed={syni} onClick={() => setSyni(true)}>Vöðvasýni</button></div>
    <Mal className="smatt">Genið er á X-litningi og leggst því nánast bara á drengi, um 1 af hverjum 5.000. Einkennin sjást fyrir fimm ára aldur og flestir nota hjólastól á unglingsárum. Hjartavöðvinn skemmist líka. <H b="Ro 802–803" r={['crisafulli20']} /></Mal>
  </>
  const sjuk = SL.S
  const slRofi = <div className="valkostir i-rod">{SLE.map(([k, n]) => <button key={k} type="button" aria-pressed={sl === k} onClick={() => { setSl(k); setLyf(false) }}>{n}</button>)}</div>
  const slen = <>
    <Mal className="smatt">Hér er vöðvinn heill en boðið frá tauginni kemst illa til hans. Haltu augunum uppi og sjáðu hvað gerist þegar vöðvinn þreytist. <H b="Ro 800–801" /></Mal>
    <h2>{sl === 'heilt' ? 'Mikið upp á að hlaupa' : sl === 'slen' ? (lyf ? 'Boðefnið endist lengur' : SL.afl < 0.45 ? 'Augnlokin síga' : 'Rétt yfir þröskuldinum') : SL.ta > 3 ? 'Krafturinn eykst við notkun' : 'Of lítið boðefni losnar'}</h2>
    <Mal className="meginmal lagmark">{sl === 'heilt' ? <>Hvert boð er um þrefalt sterkara en þarf. Þótt boðefnið minnki aðeins við mikla notkun svara allir þræðirnir. <H b="Gu 85" /></>
      : sl === 'slen' ? (lyf ? <>Kólínesterasahemill hægir á niðurbroti asetýlkólíns. Það vegur upp á móti því hve fáir viðtakar eru eftir. <H b="Ro 801; Gu 86–87" /></> : <>Mótefni eyða asetýlkólínviðtökum. Í byrjun dugir boðið en við notkun losnar minna boðefni og einn þráður af öðrum dettur út. <H b="Ro 800–801; Gu 86" /></>)
        : <>Hér ráðast mótefni á kalsíumgöng í taugaendanum. Lítið losnar í fyrstu en kalsíum safnast upp við endurtekin boð. Kólínesterasahemill hjálpar ekki. <H b="Ro 801" /></>}</Mal>{vdRofi}{slRofi}
    <div className="takkar"><button type="button" className="adal" aria-pressed={upp} onClick={() => setUpp(!upp)}>{upp ? 'Hvíla augun' : 'Horfa upp og halda'}</button>{sl !== 'heilt' && <button type="button" aria-pressed={lyf} onClick={() => setLyf(!lyf)}>Kólínesterasahemill</button>}</div>
    <Stika n="Þræðir sem svara" v={SL.afl} l={SL.afl > 0.7 ? '#8fc7a0' : SL.afl > 0.4 ? '#ffb14a' : '#ff5230'} /><Stika n="Styrkur boðsins" v={sjuk / 3} l="#a89bff" />
    <Mal className="smatt">{sl === 'le' ? <>Lambert-Eaton fylgir oft smáfrumukrabbameini í lunga. <H b="Ro 801" /></> : <>Vöðvaslensfár byrjar oft í augnvöðvum, með sigin augnlok og tvísýni. Hóstarkirtillinn er stækkaður hjá um 60% sjúklinga. <H b="Ro 800–801" /></>} <a href="#/sjukdomar/vodvaslensfar">Vöðvaslensfár í sjúkdómaskránni</a></Mal>
  </>
  const vodvar = { dys, slen }[vd]

  const velja = (k: string) => { if (!M || leyst) return; if (k === M.rett) { setLeyst(true); if (!rangt.length) setFyrsta((x) => x + 1) } else if (!rangt.includes(k)) setRangt([...rangt, k]) }
  const gata = !M ? <>
    <h2>Öll málin eru leyst</h2><p className="meginmal lagmark">Þú fannst bilunina í fyrstu tilraun í {fyrsta} af {rod.length} málum.</p>
    <div className="takkar"><button type="button" className="adal" onClick={() => { setRod(stokka(MAL)); setFyrsta(0); nyttMal(0) }}>Byrja aftur</button></div>
  </> : <>
    <p className="talning">Mál {nr + 1} af {rod.length}</p><h2>{leyst ? M.rett : 'Hvað bilaði?'}</h2>
    {leyst ? <Mal className="meginmal lagmark">{M.sk} <H b={M.b} r={M.r} /></Mal> : <p className="meginmal lagmark">{M.saga}</p>}
    {!leyst && <><div className="profanir">{M.prof.map((p, i) => <button key={p.n} type="button" aria-pressed={gert.includes(i)} onClick={() => { p.f(); setNalaegt(p.horn ?? null); setGert((x) => [...x.filter((y) => y !== i), i]) }}>{p.n}</button>)}</div>
      {gert.length > 0 && <p className="meginmal nidurstada" key={gert[gert.length - 1]}>{M.prof[gert[gert.length - 1]].sa}</p>}
      <div className="greining" role="group" aria-label="Hvað bilaði?">{kostir.map((k) => <button key={k} type="button" disabled={!gert.length || rangt.includes(k)} onClick={() => velja(k)}>{k}</button>)}</div>
      {!gert.length ? <p className="smatt">Skoðaðu fyrst hvað er að gerast og veldu svo greiningu.</p> : rangt.length > 0 && <p className="meginmal rangt" key={rangt.length}>{rangt[rangt.length - 1]}? {M.rangt[rangt[rangt.length - 1]]}</p>}</>}
    {leyst && <><div className="takkar"><button type="button" className="adal" onClick={() => nyttMal(nr + 1)}>{nr + 1 < rod.length ? 'Næsta mál' : 'Ljúka'}</button><button type="button" aria-pressed={heilt} onClick={() => { setNalaegt(null); if (heilt) M.byrja(); else M.laga(); setHeilt(!heilt) }}>{heilt ? 'Sýna bilunina' : 'Sýna heilbrigt'}</button></div>
      <p className="smatt">Rétt í fyrstu tilraun: {fyrsta}. {M.meira && <a href={`#/sjukdomar/${M.meira[0]}`}>{M.meira[1]} í sjúkdómaskránni</a>}</p></>}
  </>

  const lykill = `${ham}${ham === 'bein' ? be : ham === 'vodvar' ? vd : ham === 'gata' ? `${M?.id}${leyst}` : ''}`
  const profval = <Takkar merki="Próf" kostir={[['nei', 'Spurningar'], ['ja', 'Hvað bilaði?']]} gildi={leik ? 'ja' : 'nei'} velja={(x) => setLeik(x === 'ja')} />
  const horn = ham === 'heild' ? HEILD[kynning.valid ?? 'allt'] : ham === 'gata' ? nalaegt ?? M?.horn ?? HORN.thynning : ham === 'bein' ? HORN[be] : ham === 'lidir' ? HORN.hendur : HORN[vd]
  const lysing = ham === 'heild' ? 'Beinagrind með vöðvum á handleggjum og fótleggjum' : ham === 'gata' ? M?.lysing ?? 'Hryggur' : ham === 'bein' ? { thynning: 'Hryggur og frauðbein sem gisnar', krom: 'Fótleggir og bjálki úr beini', stokk: 'Lærleggur undir lóði og kollagen' }[be] : ham === 'lidir' ? 'Hendur eða fótur með merktum liðum' : vd === 'dys' ? 'Himna vöðvaþráðar með dystrófíni' : 'Augu og vöðvaþræðir'
  const slenrit = (ham === 'vodvar' && vd === 'slen') || (ham === 'gata' && M?.id === 'slen')
  return (
    <Leiksvid titill="Stoðkerfið bregst" heim={heim} ham={PS.flipi} hamir={[['heild', 'Stoðkerfið'], ['bein', 'Bein'], ['lidir', 'Liðir'], ['vodvar', 'Vöðvar'], ['profa', 'Prófa mig']]} onHam={(x) => { kynning.nulla(); setLeik(false); setHam(x) }} lykill={PS.profa ? `profa${leik}${leikur ? lykill : ''}` : ham === 'heild' ? kynning.lykill : lykill} blad={PS.profa ? <>{profval}{leikur ? gata : PS.blad}</> : { heild: kynning.blad, bein, lidir, vodvar, gata }[ham]}
      nidri={slenrit ? <Sagarit key="s" nafn="Endaplötuspenna miðað við þröskuld" bil={[0, 3.3]} rodir={[{ saga: () => SL.saga, litur: '#c4b6ff' }]} linur={[{ v: 1, t: 'Þröskuldur', litur: '#ffc45a' }]} eining={() => ''} /> : undefined}>
      <Strigi key={ham === 'gata' ? `g${M?.id}` : ham === 'bein' ? be : ham === 'vodvar' ? vd + syni : ham} horn={horn} hlidrun={0.12} ljomi={0.3} lysing={lysing}><Suspense fallback={null}>
        {ham === 'heild' ? <Skodun merki={null}>{KYN.filter((x) => kynning.sest(x.id)).map((x) => { const m = { hlid: x.hl! * (MJO ? 0.5 : 1), texti: x.n, flokkur: kynning.valid === x.id ? 'lina fremst' : 'lina', onSmell: () => kynning.smella(x.id) }; return x.p ? <Merki key={x.id} position={x.p} {...m} /> : <Vodvamerki key={x.id} k={(x.id === 'mot' ? 'tvi_langi' : 'laer_beini') as Vodvi} hlid={x.hl! > 0 ? 0 : 1} texti={m.texti} hl={m.hlid} flokkur={m.flokkur} onSmell={m.onSmell} /> })}</Skodun>
          : ham === 'gata' ? M?.sena() ?? <Thynning /> : ham === 'bein' ? { thynning: <Thynning />, krom: <Beinkrom />, stokk: <Stokk /> }[be] : ham === 'lidir' ? <Hendur /> : vd === 'dys' ? (syni ? <Vodvasyni /> : <Dystrofin />) : <Slen />}
      </Suspense></Strigi>
    </Leiksvid>
  )
}
