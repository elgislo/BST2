import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { FEST, NR, type Vodvi } from './likan'
import { VO, Vodvamerki, deyfa, sya, type Tog } from './Likami'
import { FJOR, HREYFINGAR, THRI, TVI, skref, type Hl, type Togar } from './hreyfingar'
import { Atridasena, HR, Hreyfisena, Leiksena, Skodun, setjaNofn } from './Senur'
import { LinaGraf } from '../sameiginlegt/LinaGraf'
import { BOLUR, TAUGAR } from './atridi'
import { Laeristognun, LENGST, MSMAX, Okklatognun, RIFNAR, SVAR, TO, halli, lengdNu, lengdarferill } from './Tognun'
import { SPURNINGAR, stokka } from './leikur'
import { TAUGNOFN, VOD, type Svaedi } from './gogn'
import { LITIR } from './efni'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/vodvar'
import { MJO, useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Takkar } from '../../lifur/efni'
import '../stod.css'
import './vodvar.css'

type Ham = 'heild' | 'hreyf' | 'skoda' | 'taug' | 'bolur' | 'tognun' | 'leikur'
setjaNofn(Object.fromEntries(Object.entries(VOD).map(([k, v]) => [k, v.n])))
const TOGNAFN: Record<Tog, string> = { s: 'Styttist', l: 'Lengist og hemlar', k: 'Heldur kyrru' }
const KYN: Hluti[] = [
  { id: 'axl_mid', n: 'Axlarvöðvi', la: 'Deltoideus', x: 'Lyftir handleggnum út frá síðunni og upp, og hemlar þegar hann sígur aftur niður. Ef taugin í vöðvann skaddast er varla hægt að lyfta hendinni.', b: 'TG 89, 123', hl: 80 },
  { id: 'brjost_nedri', n: 'Stóri brjóstvöðvi', s: 'Brjóstvöðvi', la: 'Pectoralis major', x: 'Dregur handlegginn að bolnum og þvert yfir brjóstið. Breiði bakvöðvinn togar á móti honum og dregur handlegginn aftur.', b: 'TG 89, 97', hl: -120 },
  { id: 'tvi_langi', n: 'Tvíhöfði arms', s: 'Tvíhöfði', la: 'Biceps brachii', x: 'Beygir olnbogann og snýr lófanum upp. Á meðan slaknar á þríhöfðanum aftan á handleggnum svo hann getur teygst. Þegar þú réttir úr skipta þeir um hlutverk.', b: '190; TG 94', hl: 80 },
  { id: 'langi_kvid', n: 'Langi kviðvöðvi', s: 'Kviðvöðvi', la: 'Rectus abdominis', x: 'Togar bringubeinið í átt að grindinni þegar þú sest upp. Ef hann er máttlítill, til dæmis eftir kviðaðgerð, er erfitt að setjast beint upp úr legu.', b: 'TG 166, 168', hl: -130 },
  { id: 'laer_beini', n: 'Fjórhöfði læris', s: 'Fjórhöfði', la: 'Quadriceps femoris', x: 'Réttir úr hnénu og lyftir þér upp úr stól. Hann rýrnar mjög hratt ef hnéð meiðist eða þú liggur lengi í rúminu, og þá verður erfitt að standa upp.', b: 'TG 143–144, 156', hl: 100 },
  { id: 'skoflung_fr', n: 'Fremri sköflungsvöðvi', s: 'Sköflungsvöðvi', la: 'Tibialis anterior', x: 'Lyftir ristinni í hverju skrefi svo tærnar rekist ekki í gólfið. Ef taugin í vöðvann skaddast dragast tærnar eftir gólfinu.', b: 'TG 142, 159', hl: -100 },
]
/** Hausarnir sem tilheyra hverjum hluta kynningarinnar. Þríhöfðinn sést með tvíhöfðanum af því að þeir vinna sem par. */
const HAUSAR: Record<string, Vodvi[]> = { axl_mid: ['axl_mid', 'axl_fram', 'axl_aftur'], brjost_nedri: ['brjost_nedri', 'brjost_efri'], tvi_langi: [...TVI, ...THRI], langi_kvid: ['langi_kvid'], laer_beini: FJOR, skoflung_fr: ['skoflung_fr'] }
/** Hreyfingarnar eftir því hvað hreyfist mest. */
const HOPAR: [string, string[]][] = [['Fætur', ['standa', 'ganga', 'taer']], ['Handleggur', ['lyfta', 'yta', 'toga', 'bolli', 'skrufa']], ['Bolur og háls', ['setjast', 'hofud', 'snua', 'kassi']]]
const TAUGAHOPAR: [string, string[]][] = [['Handleggur', ['holhond', 'langa', 'vodvahud', 'geisla', 'mid', 'oln']], ['Fótleggur', ['laer', 'lokgats', 'efrirass', 'skoflungs', 'dalks']]]
const SVAEDI: { n: string; sv: Svaedi[]; horn: Horn }[] = [
  { n: 'Allt að framan', sv: [], horn: { fra: [2.6, 0.9, 10.6], a: [0, 0.05, 0] } }, { n: 'Allt að aftan', sv: [], horn: { fra: [2.6, 0.9, -10.6], a: [0, 0.05, 0] } },
  { n: 'Háls og öxl', sv: ['hals', 'oxl'], horn: { fra: [2, 2.5, 4], a: [0.25, 1.75, 0.2] } }, { n: 'Bak', sv: ['oxl', 'bolur'], horn: { fra: [1.2, 1.7, -5.6], a: [0, 1.15, 0.1] } }, { n: 'Kviður', sv: ['bolur'], horn: { fra: [1.8, 0.8, 5.2], a: [0, 0.7, 0.2] } },
  { n: 'Armur', sv: ['armur', 'fram'], horn: { fra: [2.6, 1.2, 4.6], a: [0.72, 0.95, 0.2] } }, { n: 'Hönd', sv: ['fram', 'hond'], horn: { fra: [1.8, 0.38, 2.35], a: [1.27, 0.2, 0.42] } },
  { n: 'Mjöðm', sv: ['mjodm'], horn: { fra: [3.6, 0.5, -3.8], a: [0.25, 0.1, 0.2] } }, { n: 'Læri', sv: ['laeri', 'mjodm'], horn: { fra: [2, -0.3, 4], a: [0.2, -0.5, 0.2] } }, { n: 'Fótleggur', sv: ['leggur', 'il'], horn: { fra: [3.2, -1.3, -3.4], a: [0.22, -1.6, 0.2] } },
]
const TOGHORN: Record<'laeri' | 'okkli', Horn> = { laeri: { fra: [3.1, -0.15, -3.1], a: [0.2, -0.55, 0.1] }, okkli: { fra: [2.45, -1.8, 1.0], a: [0.3, -2.12, 0.27] } }
const Taug = ({ k }: { k: Vodvi }) => { const t = VOD[k].t; return t ? <>{TAUGNOFN[t][0]} <i>({TAUGNOFN[t][1]})</i></> : <>Engin, þetta er bandvefur</> }

export default function Vodvar({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('heild', SPURN), { setHam } = PS, [leik, setLeik] = useState(false), leikur = PS.profa && leik, ham: Ham = leikur ? 'leikur' : PS.ham, [i, setI] = useState(0), [bil, setBil] = useState(-1), [f, setF] = useState(0), sledi = useRef<HTMLInputElement>(null)
  const [lag, setLag] = useState(0), [sv, setSv] = useState(0), [valinn, setValinn] = useState<Vodvi | null>(null), [flett, setFlett] = useState<Vodvi[]>([])
  const [ta, setTa] = useState(0), [slitin, setSlitin] = useState(false), [bo, setBo] = useState(0)
  const [rod, setRod] = useState<number[]>(() => stokka()), [nr, setNr] = useState(0), [stig, setStig] = useState(0), [svar, setSvar] = useState<{ k: Vodvi; rett: boolean } | null>(null)
  const [tog, setTog] = useState<'laeri' | 'okkli'>('laeri'), [rif, setRif] = useState(0), [spennt, setSpennt] = useState(false)
  useEffect(() => { TO.rif = rif / 100; if (!rif) TO.gengur = true }, [rif]); useEffect(() => { TO.spennt = spennt; TO.ms = 0; TO.gengur = true }, [spennt, tog, ham]); useEffect(() => { if (ham !== 'tognun') setRif(0) }, [ham])
  const kynning = useKynning(KYN, { n: 'Vöðvar hreyfa beinin með því að toga', allt: 'Allir vöðvar', smatt: 'Smelltu á vöðva til að sjá hvað hann gerir.', texti: <>
    <Mal>Vöðvarnir festast í bein með sinum. Þegar vöðvi styttist togar hann í beinið og liðurinn hreyfist. <H b="189–190" /></Mal>
    <Mal>Til að hreyfa beinið til baka þarf annar vöðvi að toga á móti. Þess vegna vinna þeir flestir í pörum, og á meðan annar dregst saman slaknar á hinum. <H b="190; TG 30" /></Mal>
  </> })
  useEffect(() => { if (PS.profa) return; setBil(-1); setF(0) }, [i, ham, PS.profa])
  // Hreyfingin stoppar við lok hvers skrefs. Þegar eitthvað bilar, og í „Prófa mig“, endurtekur hún sig.
  useEffect(() => { HR.gengur = true; HR.stopp = ham === 'hreyf' && !PS.profa && bil < 0 ? skref(HREYFINGAR[i])[0][1] : null }, [i, ham, bil, PS.profa])
  const h = HREYFINGAR[i], B = bil >= 0 ? h.bilanir[bil] : null, F = h.fasar[Math.min(f, h.fasar.length - 1)], T = TAUGAR[ta], Bo = BOLUR[bo]
  const onFasi = useCallback((x: number) => setF(x), [])
  // Skoðun: flettu lögum og einstökum vöðvum burt.
  useEffect(() => {
    if (leikur) return
    if (ham === 'heild') { const v = kynning.valid; VO.valinn = -1; VO.fest = null; sya(() => 1); deyfa((k) => (v && !HAUSAR[v].includes(k) ? 0.8 : 0)) }
    if (PS.profa) { VO.smella = null; return }
    if (ham === 'heild') { VO.smella = (k) => { const e = k && KYN.find((x) => HAUSAR[x.id].includes(k)); if (e) kynning.smella(e.id); else kynning.nulla() }; return }
    if (ham === 'taug' || ham === 'bolur') { VO.smella = (k) => { if (k) skoda(k) }; return }
    if (ham === 'hreyf') { VO.smella = (k) => { if (k) skoda(k) }; return }
    const v = valinn ? VOD[valinn] : null
    sya((k) => (k === valinn ? 1 : VOD[k].lag < lag || flett.includes(k) || (v && VOD[k].lag < v.lag && (VOD[k].sv === v.sv || SKYLD[v.sv]?.includes(VOD[k].sv))) ? 0 : 1)); deyfa((k) => (valinn && k !== valinn ? 0.82 : 0))
    VO.valinn = valinn ? NR[valinn] : -1; VO.fest = valinn
    VO.smella = (k) => setValinn(k)
  }, [ham, lag, valinn, flett, PS.profa, leikur, kynning.valid])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h2, x, y) => {
    const nr = (L: { id: string }[]) => Math.max(0, L.findIndex((m) => m.id === x))
    setValinn(null)
    if (h2 === 'hreyf') { setI(nr(HREYFINGAR)); setBil(y ? +y : -1); setF(0); HR.gengur = true }
    if (h2 === 'taug') { setTa(nr(TAUGAR)); setSlitin(true) }
    if (h2 === 'bolur') setBo(nr(BOLUR))
    if (h2 === 'tognun') { setTog(x as 'laeri' | 'okkli'); setSpennt(false); setRif(x === 'okkli' ? 60 : 0) }
  })
  const skoda = (k: Vodvi) => { setFlett([]); setLag(0); setValinn(k); const s = SVAEDI.findIndex((x) => x.sv[0] === VOD[k].sv); setSv(s > 0 ? s : 0); setHam('skoda') }
  const sp = SPURNINGAR[rod[nr % rod.length]]
  const svara = useCallback((k: Vodvi, hl: 0 | 1) => setSvar((x) => { if (x?.rett) return x; const rett = sp.rett.some((r) => r.k === k && (r.hl === 'b' || (r.hl === 'v') === (hl === 0) || !sp.hlid)); if (rett && !x) setStig((n) => n + 1); return { k, rett } }), [sp])
  const horn = useMemo(() => simahorn(ham === 'heild' ? SVAEDI[0].horn : ham === 'hreyf' ? (h.id === 'standa' ? haekka(h.horn) : h.horn) : ham === 'taug' ? (T.id === 'dalks' ? haekka(T.horn) : T.horn) : ham === 'bolur' ? BOLUR[bo].horn : ham === 'tognun' ? laekka(TOGHORN[tog]) : ham === 'leikur' ? sp.horn : SVAEDI[sv].horn), [ham, h, sv, ta, bo, sp, tog])
  /** Nöfn á þeim vöðvum sem vinna í atriðinu, í hreyfingunum aðeins í skrefinu sem sést. Þegar eitthvað er slitið eru það þeir sem duttu út. */
  const merkin = useMemo(() => ham === 'hreyf' ? merkja(B?.breyta ? [[['hryggrettir'], 's', 'v']] : B ? [[B.burt, 's', 'v']] : F.togar, h.horn, B ? 2 : 3, F.thett) : ham === 'taug' ? merkja(T.togar, T.horn, 3) : ham === 'bolur' ? merkja(Bo.togar, Bo.horn, 3) : [], [ham, h, B, F, T, Bo])
  /** Leikur eitt skref. `strax` byrjar á því, annars líður hreyfingin áfram þangað. */
  const leika = (j: number, strax = false) => { const [a, b] = skref(h)[j]; if (strax) HR.t = a; HR.stopp = b; HR.gengur = true }
  const hreyf = <>
    <h2>{B ? B.hnappur : h.sp[simi ? 1 : 0]}</h2>
    {!B && <Takkar merki="Skref" kostir={h.fasar.map((x, j): [string, string] => [String(j), `${j + 1}. ${x.n}`])} gildi={String(f)} velja={(x) => leika(+x, true)} />}
    <Mal className="meginmal lagmark">{B ? B.t : F.t}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => (B ? setBil(-1) : leika((f + 1) % h.fasar.length))}>{B ? 'Til baka í skrefin' : f + 1 < h.fasar.length ? 'Næsta skref' : 'Byrja aftur'}</button>{h.bilanir.map((b, j) => bil !== j && <button key={j} type="button" onClick={() => setBil(j)}>{b.hnappur}</button>)}</div>
    <Takkar merki="Hvað hreyfist" kostir={HOPAR.map(([n]): [string, string] => [n, n])} gildi={hopur(HOPAR, h.id)[0]} velja={(x) => setI(HREYFINGAR.findIndex((y) => y.id === HOPAR.find((z) => z[0] === x)![1][0]))} />
    <Takkar merki="Hreyfing" kostir={hopur(HOPAR, h.id)[1].map((x): [string, string] => [x, HREYFINGAR.find((y) => y.id === x)!.n])} gildi={h.id} velja={(x) => setI(HREYFINGAR.findIndex((y) => y.id === x))} />
    <div className="styrkur"><label>Hreyfingin<input ref={sledi} type="range" min={0} max={100} step={0.5} defaultValue={0} onPointerUp={(e) => e.currentTarget.blur()} onChange={(e) => { HR.gengur = false; const L = (B?.lyk ?? h.lyk); HR.t = (+e.target.value / 100) * L[L.length - 1].t * 0.9999 }} /></label></div>
    <ul className="lykill i-rod">{(['s', 'l', 'k'] as Tog[]).map((t) => <li key={t}><i style={{ background: LITIR[t] }} />{TOGNAFN[t]}</li>)}</ul>
    <Mal className="smatt">Smelltu á vöðva til að sjá hvar hann festist.</Mal>
  </>
  const taug = <>
    <Mal className="smatt">Vöðvi togar aðeins ef taugin segir honum það. Hér sérðu hvað dettur út ef hún skaddast. <H b="TG 18–19" /></Mal>
    <h2>{slitin ? T.nl : T.n}</h2>
    {!slitin && <p className="latina">{T.la}</p>}
    <Mal className="meginmal lagmark">{slitin ? T.tl : T.t}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => setSlitin(!slitin)}>{slitin ? 'Laga taugina' : 'Klippa á taugina'}</button></div>
    <Takkar merki="Hvar" kostir={TAUGAHOPAR.map(([n]): [string, string] => [n, n])} gildi={hopur(TAUGAHOPAR, T.id)[0]} velja={(x) => { setTa(TAUGAR.findIndex((y) => y.id === TAUGAHOPAR.find((z) => z[0] === x)![1][0])); setSlitin(false) }} />
    <Takkar merki="Taug" kostir={hopur(TAUGAHOPAR, T.id)[1].map((x): [string, string] => [x, TAUGAR.find((y) => y.id === x)!.n])} gildi={T.id} velja={(x) => { setTa(TAUGAR.findIndex((y) => y.id === x)); setSlitin(false) }} />
  </>
  const bolur = <>
    <Mal className="smatt">Handleggir og fætur þurfa stöðugan bol til að hreyfast frá. Hér sérðu vöðvana sem halda honum uppi og anda fyrir þig. <H b="TG 161–162" /></Mal>
    <h2>{Bo.n}</h2>
    {Bo.la && <p className="latina">{Bo.la}</p>}
    <Mal className="meginmal lagmark">{Bo.t}</Mal>
    <div className="valkostir i-rod">{BOLUR.map((x, j) => <button key={x.id} type="button" aria-pressed={bo === j} onClick={() => setBo(j)}>{x.n}</button>)}</div>
  </>
  const togval = <div className="valkostir i-rod">{([['laeri', 'Í vöðva'], ['okkli', 'Í liðbandi']] as const).map(([k, n]) => <button key={k} type="button" aria-pressed={tog === k} onClick={() => { setTog(k); setRif(0); setSpennt(false) }}>{n}</button>)}</div>
  const samhengi = <Mal className="smatt">Vöðvar og liðbönd þola aðeins visst tog. Hér sérðu hvað gerist þegar það verður of mikið.</Mal>
  const tognun = tog === 'laeri' ? <>
    {samhengi}
    <h2>{!rif ? 'Vöðvinn hemlar um leið og hann lengist' : rif < 40 ? 'Fáir þræðir rifna' : rif < 85 ? 'Fleiri þræðir rifna' : 'Vöðvinn slitnar í sundur'}</h2>
    <Mal className="meginmal lagmark">{!rif ? <>Rétt áður en fóturinn lendir sveiflast fótleggurinn fram. Aftanlærisvöðvarnir hemla hann og eru þá lengstir. Þá er hætta á tognun. <H r={['higashihara14']} /></>
      : rif < 40 ? <>Í vægri tognun er rifan lítil og vökvi safnast fyrir inni í vöðvanum. <H b="Gr 599" /></>
        : rif < 85 ? <>Eftir því sem áverkinn er meiri rifna fleiri þræðir. <H b="Gr 599" /></>
          : <>Vöðvinn er alveg slitinn og togið nær ekki lengur í beinið. <H b="Gr 599" /></>}</Mal>
    {togval}
    <div className="styrkur"><label>Hve mikið rifnar<input type="range" min={0} max={100} value={rif} onChange={(e) => setRif(+e.target.value)} /></label></div>
    <LinaGraf x={[0, 1]} y={[70, 125]} h={150} linur={[{ p: lengdarferill(), litur: '#4fb4ff' }]} svaedi={[0.74, 0.96]} nu={() => [TO.u, lengdNu()]} asar={['Eitt skref', 'Lengd vöðvans (%)']} merki={[{ x: 0.2, t: 'Á jörðu' }, { x: LENGST, t: 'Hemlar' }]} lysing="Lengd tvíhöfða læris yfir eitt hlaupaskref" onDrag={(x) => { setRif(0); setTimeout(() => { TO.gengur = false; TO.u = Math.min(0.999, x) }) }} />
    <Mal className="smatt">Langi haus tvíhöfðans tognar oftast. Önnur mæling bendir til þess að hættan sé mest um leið og fóturinn lendir. Lengdin er reiknuð úr líkaninu. <H r={['yagiz24', 'ono14']} /></Mal>
  </> : <>
    {samhengi}
    <h2>{spennt ? 'Vöðvarnir halda á móti' : 'Vöðvarnir svara of seint'}</h2>
    <Mal className="meginmal lagmark">{spennt ? <>Dálksvöðvarnir snúa ilinni út. Ef þeir toga strax halda þeir ökklanum. Séu þeir máttlausir verður ökklinn óstöðugur og liðbandið utan á honum rifnar oft. <H b="TG 147, 148" /></>
      : <>Fóturinn lendir skakkt og rúllar inn á um 50 millisekúndum. Dálksvöðvarnir svara ekki fyrr en eftir um 60. Þá er fremsta liðbandið þegar rifnað. <H r={['fong09']} /></>}</Mal>
    {togval}
    <div className="takkar"><button type="button" className="adal" onClick={() => { TO.ms = 0; TO.gengur = true }}>Stíga skakkt</button><button type="button" aria-pressed={spennt} onClick={() => setSpennt(!spennt)}>Spenna vöðvana fyrst</button></div>
    <LinaGraf x={[0, MSMAX]} y={[0, 55]} h={150} linur={[{ p: Array.from({ length: 81 }, (_, i) => [i * 2, halli(i * 2, spennt)] as [number, number]), litur: spennt ? '#c792ff' : '#ff8a5a' }]} svaedi={spennt ? undefined : [SVAR, MSMAX]} nu={() => [TO.ms, halli(TO.ms, spennt)]} asar={['Millisekúndur', 'Halli ökklans (°)']} merki={spennt ? [0, 50, 100, 150].map((x) => ({ x, t: String(x) })) : [{ x: RIFNAR, t: 'Rifnar' }, { x: 108, t: 'Vöðvarnir svara' }]} lysing="Halli ökklans fyrstu 160 millisekúndurnar" onDrag={(x) => { TO.gengur = false; TO.ms = x }} />
    <dl className="stadreyndir"><div><dt>139 á móti 346 newtonum</dt><dd>Fremsta bandið þolir minnst. Hælbandið þolir rúmlega tvöfalt meira.</dd></div></dl>
    <Mal className="smatt">Í einu óhappi sem náðist á mælitæki fór ökklinn í 48 gráður. Ferillinn er einfaldaður. <H b="Gr 640" r={['fong09']} /></Mal>
  </>
  const profval = <Takkar merki="Próf" kostir={[['nei', 'Spurningar'], ['ja', 'Finndu togið']]} gildi={leik ? 'ja' : 'nei'} velja={(x) => setLeik(x === 'ja')} />
  const leikblad = <>
    <h2>{svar?.rett ? 'Rétt' : sp.titill}</h2>
    <p className="meginmal lagmark">{svar ? svar.rett ? <>{VOD[svar.k].n} {TOGORD[sp.tog]}.</> : <>{VOD[svar.k].n} togar ekki núna. {VOD[svar.k].g}</> : <>Hreyfingin endurtekur sig. Smelltu á vöðva sem {TOGORD[sp.tog]}.</>}</p>
    <div className="takkar">{svar && !svar.rett && <button type="button" onClick={() => setSvar({ k: sp.rett[0].k, rett: true })}>Sýna svarið</button>}{svar?.rett && <button type="button" className="adal" onClick={() => { setSvar(null); if ((nr + 1) % rod.length === 0) setRod(stokka()); setNr(nr + 1) }}>Næsta hreyfing</button>}</div>
    <p className="smatt">Rétt í fyrstu tilraun: {stig} af {nr + (svar ? 1 : 0)}</p>
  </>
  const v = valinn ? VOD[valinn] : null
  const skodun = <>
    {!v && <Mal className="smatt">Í hreyfingunum sjást aðeins vöðvarnir sem vinna. Hér eru þeir allir, í lögum hver utan á öðrum.</Mal>}
    <h2>{v ? v.n : ['Ysta lagið', 'Annað lag', 'Þriðja lag', 'Innsta lagið'][lag]}</h2>
    {v ? <>
      <p className="latina">{v.la}</p>
      <Mal className="meginmal lagmark">{v.g} <H b={v.b} r={v.r} /></Mal>
      <Mal sem="div" className=""><dl className="festur"><div><dt><i style={{ background: '#2fd0b0' }} />Frá</dt><dd>{v.f.split(' → ')[0]}</dd></div>{v.f.includes('→') && <div><dt><i style={{ background: '#ff8a3a' }} />Í</dt><dd>{v.f.split(' → ')[1]}</dd></div>}<div><dt><i style={{ background: '#ffe08a' }} />Taug</dt><dd><Taug k={valinn!} /></dd></div></dl></Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => { setFlett([...flett, valinn!]); setValinn(null) }}>Fletta honum burt</button><button type="button" onClick={() => setValinn(null)}>Sýna hina</button></div>
    </> : <Mal className="meginmal lagmark">{[<>Smelltu á vöðva og flettu honum burt til að sjá hvað er undir. Stóru vöðvarnir yst hreyfa útlimina.</>, <>Undir stóru vöðvunum liggja þeir sem stýra herðablaðinu, réttu baki og mjöðm.</>, <>Hér eru vöðvar sem liggja þétt að beini og skorða liðina.</>, <>Innst eru þindin, grindarbotninn og vöðvarnir sem toga lærið upp.</>][lag]} <H b="TG 83–84, 119–120, 151–152" /></Mal>}
    <div className="styrkur"><label>Fletta lögum<input type="range" min={0} max={3} step={1} value={lag} onChange={(e) => { setLag(+e.target.value); setValinn(null) }} /></label></div>
    <div className="valkostir i-rod">{SVAEDI.map((s, j) => <button key={s.n} type="button" aria-pressed={sv === j} onClick={() => setSv(j)}>{s.n}</button>)}</div>
    {flett.length > 0 && <div className="takkar"><button type="button" onClick={() => setFlett([])}>Setja {flett.length === 1 ? 'vöðvann' : `${flett.length} vöðva`} aftur á</button></div>}
  </>
  return (
    <Leiksvid titill="Vöðvarnir" heim={heim} ham={PS.flipi} hamir={[['heild', 'Vöðvarnir'], ['hreyf', 'Hreyfingar'], ['skoda', 'Flettu þeim af'], ['taug', 'Taugarnar'], ['bolur', 'Bolur og öndun'], ['tognun', 'Tognun'], ['profa', 'Prófa mig']]} onHam={(x) => { setHam(x as Ham); setValinn(null); setSlitin(false); setLeik(false); kynning.nulla() }} lykill={PS.profa ? `profa${leik}${leikur ? nr : ''}` : ham === 'heild' ? kynning.lykill : `${ham}${{ hreyf: h.id + bil, skoda: valinn ?? lag, taug: T.id + slitin, bolur: Bo.id, tognun: tog + spennt, leikur: nr }[ham]}`} blad={PS.profa ? <>{profval}{leikur ? leikblad : PS.blad}</> : { heild: kynning.blad, hreyf, skoda: skodun, taug, bolur, tognun, leikur: leikblad }[ham]}>
      <Strigi key={ham === 'tognun' ? tog : ham} horn={horn} hlidrun={0.12} ljomi={0.28} lysing={{ heild: 'Líkami séður að framan með öllum vöðvum', hreyf: `Beinagrind sem hreyfir sig: ${h.n}. Vöðvarnir sem vinna lýsast.`, skoda: 'Líkami með öllum vöðvum sem hægt er að fletta burt', taug: `${T.n} frá mænu og út í vöðvana. ${slitin ? T.nl : ''}`, bolur: `Bolurinn: ${Bo.n}`, tognun: tog === 'laeri' ? 'Hlaupandi beinagrind með vöðvana aftan á lærinu' : 'Ökkli séður utan frá með þremur liðböndum', leikur: 'Líkami sem endurtekur eina hreyfingu' }[ham]}><Suspense fallback={null}>
        {ham === 'hreyf' ? <Hreyfisena i={i} bilun={bil} onFasi={onFasi} sledi={sledi} merki={merkin} /> : ham === 'taug' ? <Atridasena a={T} slitin={slitin} merki={merkin} /> : ham === 'bolur' ? <Atridasena a={Bo} slitin={false} merki={merkin} /> : ham === 'tognun' ? tog === 'laeri' ? <Laeristognun /> : <Okklatognun /> : ham === 'leikur' ? <Leiksena i={sp.i} bil={sp.bil} synt={!!svar?.rett} onSmella={svara} /> : ham === 'heild' ? <Skodun merki={null}>{KYN.filter((x) => kynning.sest(x.id)).map((x) => <Vodvamerki key={x.id} k={x.id as Vodvi} hlid={x.hl! > 0 ? 0 : 1} texti={x.n} hl={x.hl! * (MJO ? 0.5 : 1)} flokkur={kynning.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kynning.smella(x.id)} />)}</Skodun> : <Skodun merki={valinn} />}
      </Suspense></Strigi>
    </Leiksvid>
  )
}
const SKYLD: Partial<Record<Svaedi, Svaedi[]>> = { mjodm: ['bolur', 'laeri'], laeri: ['mjodm'], bolur: ['oxl', 'mjodm'], oxl: ['armur', 'hals'], hals: ['oxl'], fram: ['hond'], hond: ['fram'], leggur: ['il'], il: ['leggur'], armur: ['oxl', 'fram'] }
const hopur = (H: [string, string[]][], id: string) => H.find((x) => x[1].includes(id))!
/** Helstu vöðvarnir í atriðinu, einn úr hverjum hópi sem togar, þeir ystu fyrst. Nafnið fer þeim megin sem vöðvinn snýr við myndavélinni. */
function merkja(L: Togar[], horn: Horn, mest: number, thett = 0): [Vodvi, 0 | 1, string, number][] {
  const s = new Map<string, [Vodvi, Hl]>(), dx = horn.fra[0] - horn.a[0], dz = horn.fra[2] - horn.a[2]
  for (const [v, , hl] of L) { const k = [...v].sort((a, b) => VOD[a].lag - VOD[b].lag)[0]; if (k && !s.has(nafn(k))) s.set(nafn(k), [k, hl]) }
  const ut: [Vodvi, 0 | 1, string, number][] = [], upptekid: [number, number][] = []
  for (const [n, [k, hl]] of [...s].sort((a, b) => VOD[a[1][0]].lag - VOD[b[1][0]].lag)) {
    if (ut.length >= (simi ? Math.min(thett || 2, mest) : mest)) break
    // Nöfn sem lentu í sömu hæð fara sitt hvorum megin. Vöðvar handleggsins teljast allir í sömu hæð af því að hann beygist.
    const o = hl === 'h' ? 1 : 0, m = FEST[k].m, y = ['armur', 'fram', 'hond'].includes(VOD[k].sv) ? 0.5 : m[1] * 0.3, laust = (x: number) => !upptekid.some(([a, b]) => a === x && Math.abs(b - y) < (thett ? 9 : simi ? 0.7 : 0.45))
    let x = ((o ? -m[0] : m[0]) * 0.3 - horn.a[0]) * dz - (m[2] * 0.3 - horn.a[2]) * dx < 0 ? -1 : 1
    if (!laust(x)) x = -x; if (!laust(x)) continue
    upptekid.push([x, y]); ut.push([k, o, n, x * 80])
  }
  return ut
}
const nafn = (k: Vodvi) => VOD[k].n.split(',')[0]
function einstok(L: Vodvi[]): [Vodvi, string][] { const s = new Map<string, Vodvi>(); for (const k of L) { const n = VOD[k].n.split(',')[0]; if (!s.has(n)) s.set(n, k) } return [...s].map(([n, k]) => [k, n]) }
/** Á síma hylur spjaldið neðri hlutann, svo myndavélin fer aftar og líkaminn ofar. */
const simi = typeof matchMedia !== 'undefined' && matchMedia('(max-width: 760px)').matches
/** Í tognuninni er spjaldið hærra, svo myndefnið þarf að fara enn ofar á síma. */
const laekka = (h: Horn): Horn => (simi ? { fra: [h.fra[0], h.fra[1] - 0.24, h.fra[2]], a: [h.a[0], h.a[1] - 0.24, h.a[2]] } : h)
/** Þegar staðið er upp nær höfuðið hærra en við sjáum í upphafi. */
const haekka = (h: Horn): Horn => (simi ? { fra: [h.fra[0] * 1.12, h.fra[1] + 0.35, h.fra[2] * 1.12], a: [h.a[0], h.a[1] + 0.35, h.a[2]] } : h)
function simahorn(h: Horn): Horn {
  if (!simi) return h; const d = h.fra.map((v, i) => v - h.a[i]), l = Math.hypot(...d), y = l * 0.035
  return { ...h, a: [h.a[0], h.a[1] - y, h.a[2]], fra: [h.a[0] + d[0] * 1.3, h.a[1] - y + d[1] * 1.3, h.a[2] + d[2] * 1.3] }
}
const TOGORD: Record<Tog, string> = { s: 'togar og styttist', l: 'togar og lengist', k: 'heldur á móti' }
