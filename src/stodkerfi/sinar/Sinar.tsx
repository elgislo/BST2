import { Suspense, useEffect, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { LinaGraf } from '../sameiginlegt/LinaGraf'
import { BY, Bylgjur, SLETT, togkraftur } from './Bylgjur'
import { RE, Rettisin, type Fingurmein } from './Rettisin'
import { Gripsena, Hlaupasena, Meinsena, SE, grip, slokkvaRetta } from './Senur'
import { MEIN } from './mein'
import { HRADAR, orka, type Hradi } from './skref'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/sinar'
import { MJO, useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Merki } from '../../svid/Merki'
import '../stod.css'

type Ham = 'heild' | 'bygging' | 'gormur' | 'grip' | 'retti' | 'mein'
const simi = typeof matchMedia !== 'undefined' && matchMedia('(max-width: 760px)').matches
const HORN: Record<Exclude<Ham, 'mein'>, Horn> = {
  heild: { fra: [5.2, 0.3, -7.6], a: [0.1, -0.45, 0] }, bygging: { fra: [5.2, 0.3, -7.6], a: [0.1, -0.45, 0] }, gormur: { fra: [5, -1.5, -3], a: [0.1, -1.95, -0.05] }, grip: simi ? { fra: [4.9, 2.0, 1.75], a: [0.55, 1.42, 1.0] } : { fra: [3.6, 1.95, 1.7], a: [0.7, 1.4, 1.2] }, retti: { fra: [0.5, 0.5, 9.6], a: [0, -0.2, 0] },
}
/** Á síma hylur spjaldið neðri hlutann, svo myndavélin fer aftar og myndefnið ofar. */
function simahorn(h: Horn): Horn { if (!simi) return h; const d = h.fra.map((v, i) => v - h.a[i]), l = Math.hypot(...d), y = l * 0.13; return { a: [h.a[0], h.a[1] - y, h.a[2]], fra: [h.a[0] + d[0] * 1.45, h.a[1] - y + d[1] * 1.45, h.a[2] + d[2] * 1.45] } }
const tala = (x: number, n = 1) => x.toFixed(n).replace('.', ',')
const Stika = ({ n, v, l }: { n: string; v: number; l: string }) => <div className="fordi"><span>{n}</span><i><b style={{ width: `${Math.min(100, Math.max(0, v * 100))}%`, background: l }} /></i></div>
const FERILL = Array.from({ length: 61 }, (_, i) => [i / 10, togkraftur(i / 10)] as [number, number])
const FINGUR: { id: Fingurmein; hn: string; n: string; t: React.ReactNode }[] = [
  { id: 'heil', hn: 'Heil sin', n: 'Ein sin, þrjú bönd', t: <>Réttisinin klofnar yfir hnúanum. Miðbandið réttir miðliðinn. Ytri böndin fara fram hjá honum og rétta ysta liðinn. <H b="TG 116; Gr 802" /></> },
  { id: 'hamar', hn: 'Hvað ef ytri böndin slitna?', n: 'Hamarfingur', t: <>Bolti sem lendir á fingurgómnum getur slitið ytri böndin. Fingurgómurinn lafir þá og réttist ekki nema þú ýtir honum upp með hinni hendinni. <H b="TG 117" /></> },
  { id: 'hnapp', hn: 'Hvað ef miðbandið slitnar?', n: 'Hnappagatsfingur', t: <>Skurður eða bruni ofan á fingrinum getur slitið miðbandið. Ytri böndin renna niður fyrir liðinn og toga hann þá í beygju í stað þess að rétta hann. <H b="TG 117" /></> },
  { id: 'svanur', hn: 'Hvað ef beygisinin slitnar?', n: 'Svanshálsfingur', t: <>Í iktsýki getur djúpa beygisinin slitnað. Þá ofréttist miðliðurinn og ysti liðurinn beygist. <H b="TG 117" /></> },
]

/** Staðirnir eru í hnitum Bylgjur. */
const KYN: Hluti[] = [
  { id: 'vodvi', n: 'Kálfavöðvi', x: 'Styttist og togar. Hann situr uppi á fótleggnum en lyftir samt hælnum, af því að sinin ber togið alla leið niður.', b: 'TG 144–145', p: [0.98, -8.3, 0.3], hl: 70 },
  { id: 'sin', n: 'Hásin', la: 'Tendo calcaneus', x: 'Þræðirnir eru úr kollageni og liggja allir í sömu átt og vöðvinn togar. Þess vegna þolir sinin mikið tog. Ef hún slitnar togar vöðvinn út í loftið og hællinn lyftist ekki.', b: 'TG 4, 145', p: [0.7, -9.5, 0.36], hl: 70 },
  { id: 'fruma', n: 'Sinafrumur', x: 'Þær búa til kollagenið. Þær eru fáar, og kjarni hásinarinnar endurnýjast varla eftir að við hættum að stækka. Það skýrir líklega hvers vegna sinar gróa hægt.', b: 'TG 4', r: ['heinemeier13'], p: [0.6, -9.95, 0.36], hl: -110 },
  { id: 'bein', n: 'Hælbein', la: 'Calcaneus', x: 'Tekur við toginu. Það nær langt aftur fyrir ökklann og gefur kálfanum gott vogarafl þegar hann lyftir líkamanum upp á tær.', b: 'TG 145', p: [0.5, -10.62, 0.25], hl: -80 },
]

export default function Sinar({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('heild', SPURN), { ham, setHam } = PS, [e, setE] = useState(0), [hr, setHr] = useState<Hradi>('skokk'), [haegt, setHaegt] = useState(true), [ulnl, setUlnl] = useState(20), [kreppa, setKreppa] = useState(false), [slokkt, setSlokkt] = useState(false), [fi, setFi] = useState(0), [kr, setKr] = useState(0), [me, setMe] = useState(0), [sjuk, setSjuk] = useState(false)
  const kynning = useKynning(KYN, { n: 'Sin tengir vöðva við bein', allt: 'Öll sinin', texti: <>
    <Mal>Vöðvinn nær sjálfur ekki alla leið í beinið. Á milli er sin, sterkt band sem ber togið áfram. <H b="189; TG 4" /></Mal>
    <Mal>Þess vegna geta vöðvar verið langt frá liðnum sem þeir hreyfa. Kálfinn lyftir hælnum og vöðvar í framhandleggnum kreppa fingurna. <H b="TG 104, 145" /></Mal>
  </> })
  useEffect(() => { BY.e = ham === 'heild' ? (kynning.valid === 'vodvi' ? 5 : 0) : e }, [e, ham, kynning.valid]); useEffect(() => { SE.haegt = haegt }, [haegt]); useEffect(() => { SE.ulnl = ulnl }, [ulnl]); useEffect(() => { SE.kreppa = kreppa ? 1 : 0 }, [kreppa, ham]); useEffect(() => { if (ham === 'grip') slokkvaRetta(slokkt) }, [slokkt, ham])
  useEffect(() => { RE.mein = FINGUR[fi].id; RE.kreppt = kr / 100 }, [fi, kr]); useEffect(() => { SE.sjuk = sjuk }, [sjuk, me, ham])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h2, x) => {
    setSjuk(h2 === 'mein'); setKreppa(h2 === 'grip'); setSlokkt(false)
    if (h2 === 'bygging') setE(+x)
    if (h2 === 'grip') setUlnl(+x)
    if (h2 === 'retti') { setFi(FINGUR.findIndex((m) => m.id === x)); setKr(0) }
    if (h2 === 'mein') setMe(MEIN.findIndex((m) => m.id === x))
  })
  const h = HRADAR[hr], F = FINGUR[fi], M = MEIN[me]
  const bygging = <>
    <Mal className="smatt">Vöðvinn hreyfir ekkert fyrr en togið nær í beinið. Togaðu í sinina og sjáðu hvað gerist á leiðinni. <H b="TG 12" /></Mal>
    <h2>{e < 0.4 ? 'Þræðirnir liggja í bylgjum' : e < SLETT ? 'Bylgjurnar réttast' : 'Nú berst togið í beinið'}</h2>
    <Mal className="meginmal lagmark">{e < 0.4 ? <>Sin er knippi af kollageni sem tengir vöðva við bein. Þræðirnir liggja allir í sömu átt og vöðvinn togar. <H b="TG 4" /></>
      : e < SLETT ? <>Fyrst fer togið í að slétta úr bylgjunum. Sinin gefur því aðeins eftir í byrjun og dregur úr rykknum. <H b="TG 12" r={['hansen01', 'franchi07']} /></>
        : <>Þræðirnir eru orðnir beinir og sinin stífnar. Vöðvinn getur nú hreyft beinið. <H b="TG 12" r={['hansen01']} /></>}</Mal>
    <div className="styrkur"><label>Toga í sinina<input type="range" min={0} max={6} step={0.05} value={e} onChange={(x) => setE(+x.target.value)} /></label></div>
    <LinaGraf x={[0, 6]} y={[0, 4.8]} h={150} linur={[{ p: FERILL, litur: '#ffb14a' }]} svaedi={[0, SLETT]} nu={() => [BY.e, togkraftur(BY.e)]} asar={['Lenging (%)', 'Tog']} merki={[0, 3, 6].map((x) => ({ x, t: String(x) }))} lysing="Tog í sin eftir því hve mikið hún lengist" onDrag={setE} />
    <Mal className="smatt">Bylgjurnar eru stækkaðar. Í rottusinum hverfa þær áður en sinin hefur lengst um 3%. <H r={['hansen01']} /></Mal>
  </>
  const gormur = <>
    <Mal className="smatt">Hvert skref kostar vöðvana vinnu. Hér sérðu hvernig sinin sparar þeim hluta af henni.</Mal>
    <h2>Hásinin er gormur</h2>
    <Mal className="meginmal lagmark">Þegar þú stígur í fótinn teygist á hásininni og hún geymir orku. Þegar þú spyrnir skreppur hún saman og skilar nær allri orkunni. Vöðvinn þarf þá að vinna minna. <H r={['kharazi21', 'lai14']} /></Mal>
    <div className="valkostir i-rod">{(Object.keys(HRADAR) as Hradi[]).map((k) => <button key={k} type="button" aria-pressed={hr === k} onClick={() => setHr(k)}>{HRADAR[k].n}</button>)}<button type="button" aria-pressed={haegt} onClick={() => setHaegt(!haegt)}>Hægt</button></div>
    <LinaGraf x={[0, 1]} y={[0, 12.5]} h={150} linur={[{ p: Array.from({ length: 81 }, (_, i) => [i / 80, orka(hr, i / 80) * h.J] as [number, number]), litur: '#ffb14a' }]} svaedi={[0, h.st]} nu={() => [SE.u, orka(hr, SE.u) * h.J]} asar={['Eitt skref', 'Orka í vinstri hásin (J)']} merki={[{ x: h.st / 2, t: 'Á jörðu' }, { x: (1 + h.st) / 2, t: 'Á lofti' }]} lysing="Orka í hásininni yfir eitt skref" />
    <dl className="stadreyndir"><div><dt>{tala(h.F)} sinnum líkamsþyngdin</dt><dd>Mesti kraftur í sininni.</dd></div><div><dt>{tala(h.e)}% lengri</dt><dd>Mesta teygjan á sininni.</dd></div><div><dt>{tala(h.J)} júl skila sér</dt><dd>Það nægir til að lyfta einu kílói um {tala(h.J / 9.81)} m.</dd></div></dl>
    <Mal className="smatt">Mælt á ellefu manns á hlaupabretti. Aðrar rannsóknir hafa fengið hærri kraft. Ferillinn er einfaldaður og teygjan ýkt. <H r={['kharazi21']} /></Mal>
  </>
  const nuna = slokkt ? -52 : ulnl
  const gripblad = <>
    <Mal className="smatt">Þú kreppir hnefann með vöðvum í framhandleggnum. Hér sérðu af hverju staða úlnliðsins ræður svo miklu um gripið. <H b="TG 104, 118" /></Mal>
    <h2>{slokkt ? 'Úlnliðurinn bognar með' : ulnl < -8 ? 'Boginn úlnliður, veikt grip' : 'Aflið kemur úr framhandleggnum'}</h2>
    <Mal className="meginmal lagmark">{slokkt ? <>Sinarnar sem kreppa fingurna fara líka yfir úlnliðinn. Ef enginn heldur á móti beygja þær hann um leið og gripið tapar afli. Þetta gerist þegar geislataugin skaddast. Þá lafir höndin. <H b="TG 30, 104, 125" /></>
      : ulnl < -8 ? <>Með úlnliðinn boginn um 30° mældist gripið 13,9 kg. Þegar hann var reistur um 45° mældist það 27,9 kg. <H r={['bhardwaj11']} /></>
        : <>Vöðvarnir sem kreppa fingurna eru uppi í framhandlegg og toga í langar sinar. Um leið og þú grípur halda aðrir vöðvar úlnliðnum reistum. <H b="TG 104, 118" /></>}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => setKreppa(!kreppa)}>{kreppa ? 'Sleppa' : 'Kreppa hnefann'}</button><button type="button" aria-pressed={slokkt} onClick={() => { setSlokkt(!slokkt); if (!slokkt) setKreppa(true) }}>{slokkt ? 'Kveikja aftur á úlnliðsréttunum' : 'Hvað ef úlnliðsréttarnir lamast?'}</button></div>
    <div className="styrkur"><label>Úlnliður<input type="range" min={-45} max={45} value={ulnl} disabled={slokkt} onChange={(x) => setUlnl(+x.target.value)} /></label></div>
    <Stika n="Gripstyrkur" v={kreppa ? Math.max(0.12, grip(nuna) / 30) : 0} l="#ffb14a" />
    <Mal className="smatt">Því fastar sem þú grípur, þeim mun meira vinna úlnliðsréttarnir. <H b="TG 118" /></Mal>
    <Mal className="smatt"><a href="#/stod-lidir">Togaðu í beygisin inni í slíðrinu</a> eða sjáðu <a href="#/sjukdomar/karpal">hvað gerist þegar þrengir að í úlnliðnum</a>.</Mal>
  </>
  const retti = <>
    <Mal className="smatt">Ein sin réttir tvo liði í fingrinum. Slíttu hana á ólíkum stöðum og sjáðu hvaða liður bregst. <H b="TG 116–117" /></Mal>
    <h2>{F.n}</h2>
    <Mal className="meginmal lagmark">{F.t}</Mal>
    <div className="valkostir i-rod">{FINGUR.map((x, j) => <button key={x.id} type="button" aria-pressed={fi === j} onClick={() => setFi(j)}>{x.hn}</button>)}</div>
    <div className="styrkur"><label>Rétta og kreppa<input type="range" min={0} max={100} value={kr} onChange={(x) => setKr(+x.target.value)} /></label></div>
    <Mal className="smatt">{fi === 0 ? <>Litlir vöðvar í hendinni toga líka í ytri böndin. Þess vegna geturðu beygt hnúann og haldið fingrinum beinum um leið, til dæmis þegar þú skrifar. <H b="Gr 804; TG 116" /></> : <>Reyndu að rétta fingurinn með sleðanum og sjáðu hvaða liður verður eftir.</>}</Mal>
  </>
  const mein = <>
    <Mal className="smatt">Sinar slitna, bólgna og þrengjast. Prófaðu hverja fyrst heila og sjáðu svo hvað þú getur ekki lengur gert.</Mal>
    <h2>{sjuk ? M.ns : M.n}</h2>
    <Mal className="meginmal lagmark">{sjuk ? M.ts : M.t}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => setSjuk(!sjuk)}>{M.hnappur[sjuk ? 1 : 0]}</button></div>
    <div className="valkostir i-rod">{MEIN.map((x, j) => <button key={x.id} type="button" aria-pressed={me === j} onClick={() => { setMe(j); setSjuk(false) }}>{x.flipi}</button>)}</div>
    {sjuk && M.smatt && <Mal className="smatt">{M.smatt}</Mal>}
    <Mal className="smatt"><a href="#/stod-lidir">Gikkfingur og sinaslíðrið</a> eru í kaflanum um liði.</Mal>
  </>
  const LY: Record<Ham, string> = { heild: 'Hásin séð aftan frá á milli kálfavöðva og hælbeins', bygging: 'Hásin séð aftan frá með bylgjóttum þráðum á milli vöðva og hælbeins', gormur: `Beinagrind á ferð með gorm utan um hásinina: ${h.n}`, grip: 'Framhandleggur og hönd sem kreppir hnefa', retti: `Vísifingur með réttisin: ${F.n}`, mein: sjuk ? M.ns : M.n }
  return (
    <Leiksvid titill="Sinar" heim={heim} ham={PS.flipi} hamir={[['heild', 'Sinin'], ['bygging', 'Úr vöðva í bein'], ['gormur', 'Hásinin'], ['grip', 'Gripið'], ['retti', 'Réttisinin'], ['mein', 'Þegar sin gefur sig'], ['profa', 'Prófa mig']]} onHam={(x) => { kynning.nulla(); setHam(x); setSjuk(false); setKreppa(false); setSlokkt(false) }} lykill={PS.profa ? 'profa' : ham === 'heild' ? kynning.lykill : `${ham}${{ bygging: '', gormur: hr, grip: `${slokkt}${ulnl < -8}`, retti: F.id, mein: M.id + sjuk }[ham]}`} blad={PS.blad ?? { heild: kynning.blad, bygging, gormur, grip: gripblad, retti, mein }[ham]}>
      <Strigi key={ham === 'heild' ? 'bygging' : ham} horn={simahorn(ham === 'mein' ? M.horn : HORN[ham])} hlidrun={0.12} ljomi={ham === 'retti' ? 0.12 : 0.3} lysing={LY[ham]}><Suspense fallback={null}>
        {ham === 'heild' ? <Bylgjur>{KYN.filter((x) => kynning.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kynning.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kynning.smella(x.id)} />)}</Bylgjur> : ham === 'bygging' ? <Bylgjur><Merki position={[0.98, -8.3, 0.3]} texti="Vöðvi" hlid={70} flokkur="lina" /><Merki position={[0.7, -9.5, 0.36]} texti="Sin" hlid={70} flokkur="lina" /><Merki position={[0.5, -10.62, 0.25]} texti="Hælbein" hlid={-80} flokkur="lina" /></Bylgjur> : ham === 'gormur' ? <Hlaupasena h={hr} /> : ham === 'grip' ? <Gripsena /> : ham === 'retti' ? <Rettisin /> : <Meinsena i={me} />}
      </Suspense></Strigi>
    </Leiksvid>
  )
}
