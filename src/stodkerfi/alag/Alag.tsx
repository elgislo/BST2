import { Suspense, useEffect, useRef, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { MJO, useKynning, type Hluti } from '../../liffaerin/Kynning'
import { Merki } from '../../svid/Merki'
import { useTif } from '../sameiginlegt/tif'
import { GI, Gigt, type Gerd } from './Gigt'
import { Hne, KN, type Band } from './Hne'
import { SK, Skalar } from './Skalar'
import { STELL, TF, Thofi } from './Thofi'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { Takkar } from '../../lifur/efni'
import { SPURN } from '../spurn/alag'
import '../stod.css'

type Ham = 'heild' | 'skal' | 'hne' | 'thofi' | 'gigt'
type Thofaham = 'dagur' | 'stada' | 'los'
const simi = matchMedia('(max-width: 760px)').matches
const HORN: Record<Ham, Horn> = simi ? { heild: { fra: [0.4, 0.3, 19], a: [0.4, -1.4, 0] }, skal: { fra: [0.4, 0.3, 19], a: [0.4, -1.4, 0] }, hne: { fra: [0.9, 0.5, 20], a: [0.95, -1.5, 0] }, thofi: { fra: [0.9, 0.4, 20], a: [0.95, -1.6, 0] }, gigt: { fra: [0.4, 0.4, 20], a: [0.4, -2.1, 0] } }
  : { heild: { fra: [0.4, 0.3, 12], a: [0, -0.1, 0] }, skal: { fra: [0.4, 0.3, 12], a: [0, -0.1, 0] }, hne: { fra: [0.4, 0.4, 11.4], a: [0, -0.05, 0] }, thofi: { fra: [0.4, 0.3, 11.6], a: [0, -0.05, 0] }, gigt: { fra: [0.3, 0.3, 12], a: [0, -0.1, 0] } }
const KYN: (Hluti & { l: 'oxl' | 'mjodm' })[] = [
  { id: 'oxl', l: 'oxl', n: 'Öxl', x: 'Skálin er lítil og grunn svo stór hluti kúlunnar stendur út úr. Þess vegna nær höndin langt í allar áttir, en öxlin fer líka auðveldlega úr lið.', b: 'Gr 707, 712', p: [1.66, 3.23, 0.95], hl: 80 },
  { id: 'vor', l: 'oxl', n: 'Brjóskvör', x: 'Hringur úr brjóski á brún skálarinnar. Hann dýpkar hana svo kúlan sitji betur. Rifni hann þegar öxlin fer úr lið gerist það frekar aftur.', b: 'Gr 558, 707, 712', p: [1.48, 3.0, 0.9], hl: -110 },
  { id: 'mjodm', l: 'mjodm', n: 'Mjöðm', x: 'Djúp skál sem lykur næstum alveg um kúluna. Mjöðmin hreyfist því minna en öxlin, en hún ber líkamann án þess að fara úr skorðum.', b: 'Gr 558', p: [0.92, -1.8, 1.0], hl: MJO ? -100 : 100 },
  { id: 'bond', l: 'mjodm', n: 'Liðbönd', x: 'Þrjú sterk bönd liggja úr mjaðmabeininu í lærlegginn. Þau strekkjast þegar þú stendur og halda mjöðminni stöðugri með lítilli vinnu vöðva.', b: 'Gr 558–560', p: [1.02, -2.03, 1.0], hl: -110 },
]
const Stika = ({ n, v, l }: { n: string; v: number; l: string }) => <div className="fordi"><span>{n}</span><i><b style={{ width: `${Math.min(100, Math.max(0, v * 100))}%`, background: l }} /></i></div>
const hiti = (v: number) => (v > 0.7 ? '#ff5230' : v > 0.4 ? '#ffb14a' : '#8fc7a0')
const BOND: [Band, string][] = [['fremra', 'Fremra krossband'], ['aftara', 'Aftara krossband'], ['innra', 'Innra hliðarband'], ['ytra', 'Ytra hliðarband']]
/** Vatnið í þófanum klukkan t, talið í tímum frá því farið er á fætur. */
const vatn = (t: number) => (t <= 16 ? 1 - (1 - Math.exp(-t / 5)) / (1 - Math.exp(-3.2)) : (1 - Math.exp(-(t - 16) / 2.6)) / (1 - Math.exp(-8 / 2.6)))
const klukka = (t: number) => `${String(Math.floor((7 + t) % 24)).padStart(2, '0')}:00`
const GIGT: Record<Gerd, { n: string; slod: string }> = { slit: { n: 'Slitgigt', slod: 'slitgigt' }, ikt: { n: 'Iktsýki', slod: 'lidagigt' }, urat: { n: 'Þvagsýrugigt', slod: 'thvagsyrugigt' } }

export default function Alag({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('heild', SPURN), { ham, setHam } = PS
  const kynning = useKynning(KYN, { n: 'Hreyfanlegur eða stöðugur', allt: 'Báðir liðirnir', texti: <><Mal>Því lausar sem beinin falla saman, því lengra kemst liðurinn. En þá heldur minna á móti þegar togað er í hann. Öxlin er gerð til að hreyfast og mjöðmin til að bera. <H b="157; Gr 558, 712" /></Mal>
    <Mal>Þar sem beinin halda ekki sjálf gera liðbönd og vöðvar það. Gefi þau sig rennur liðurinn til, slitnar eða fer úr lið. <H b="Gr 611, 707, 712" /></Mal></> })
  const [sk, setSk] = useState(0), [sv, setSv] = useState(0), [tog, setTog] = useState(0), [vo, setVo] = useState(false), [lb, setLb] = useState(true)
  const [be, setBe] = useState(20), [prova, setProva] = useState<'be' | 'ytt' | 'hl'>('be'), [ytt, setYtt] = useState(0), [hl, setHl] = useState(0), [slit, setSlit] = useState<Record<Band, number>>({ fremra: 0, aftara: 0, innra: 0, ytra: 0 }), [thm, setThm] = useState(0), [thr, setThr] = useState(false), timar = useRef<ReturnType<typeof setTimeout>[]>([])
  const [th, setTh] = useState<Thofaham>('dagur'), [t, setT] = useState(0), [spila, setSpila] = useState(false), [st, setSt] = useState(1), [rifa, setRifa] = useState(0), [man, setMan] = useState(0)
  const [gi, setGi] = useState<Gerd>('slit'), [gt, setGt] = useState(0)
  useTif(150)
  const haetta = () => { timar.current.forEach(clearTimeout); timar.current = []; setThr(false) }
  const nyttHne = () => { haetta(); setBe(20); setYtt(0); setHl(0); setSlit({ fremra: 0, aftara: 0, innra: 0, ytra: 0 }); setThm(0) }
  const iLid = () => { SK.oxlUr = 0; SK.mjodmUr = 0; setTog(0) }
  useEffect(() => { setSk(0); setSv(0); setProva('be'); setVo(false); setLb(true); iLid(); nyttHne(); setTh('dagur'); setT(0); setSpila(false); setSt(1); setRifa(0); setMan(0); setGi('slit'); setGt(0); GI.kast = 0; return haetta }, [ham, PS.T])
  useEffect(() => { SK.ham = sk; SK.v = sv / 100; SK.tog = tog / 100; SK.vodvar = vo ? 1 : 0; SK.lidbond = lb ? 1 : 0 }, [sk, sv, tog, vo, lb])
  useEffect(() => { KN.beygja = be / 100; KN.ytt = ytt / 100; KN.hlid = hl / 100; KN.slit = slit; KN.thofi = thm }, [be, ytt, hl, slit, thm])
  useEffect(() => { TF.vokvi = vatn(t); TF.stell = st; TF.rifa = rifa / 100; TF.gromt = man / 12 }, [t, st, rifa, man])
  useEffect(() => { GI.gerd = gi; GI.t = gt / 100 }, [gi, gt])
  useEffect(() => { if (!spila) return; const id = setInterval(() => setT((x) => { if (x >= 24) { setSpila(false); return 24 } return Math.min(24, x + 0.25) }), 130); return () => clearInterval(id) }, [spila])
  const thrennan = () => {
    nyttHne(); setThr(true); const b = (ms: number, f: () => void) => timar.current.push(setTimeout(f, ms))
    b(500, () => { setBe(28); setHl(100) }); b(1500, () => setSlit((s) => ({ ...s, innra: 1 }))); b(2300, () => setYtt(80)); b(3000, () => setSlit((s) => ({ ...s, fremra: 1 }))); b(3700, () => setThm(1)); b(5200, () => { setHl(35); setYtt(25); setThr(false) })
  }
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h, x) => {
    if (h === 'skal') { setSk(x === 'ur' ? 1 : 2); if (x === 'ur') setTog(85) }
    if (h === 'hne') { if (x === 'thrennan') thrennan(); else if (x === 'laest') setBe(0); else { setSlit({ fremra: 0, aftara: 0, innra: 0, ytra: 0, [x]: 1 }); if (x === 'fremra') setYtt(80); else setHl(80) } }
    if (h === 'thofi') { setTh(x as Thofaham); if (x === 'los') setRifa(90); else setSpila(true) }
    if (h === 'gigt') { setGi(x as Gerd); setGt(x === 'urat' ? 45 : 80); GI.kast = x === 'urat' ? 1 : 0 }
  })

  const ur = SK.oxlUr, mur = SK.mjodmUr
  const skal = <>
    <Mal className="smatt">Öxl og mjöðm eru báðar kúla í skál, en öxlin fer miklu auðveldar úr lið. Hreyfðu þær og togaðu í þær til að sjá af hverju. <H b="Gr 558, 712" /></Mal>
    <div className="valkostir i-rod">{['Hreyfa', 'Toga úr lið', 'Skálarnar'].map((n, i) => <button key={n} type="button" aria-pressed={sk === i} onClick={() => { setSk(i); iLid(); setSv(0) }}>{n}</button>)}</div>
    <h2>{sk === 2 ? 'Grunn skál og djúp' : sk === 1 ? (ur && mur ? 'Báðir úr lið' : ur ? 'Öxlin fór úr lið' : mur ? 'Mjöðmin fór úr lið' : 'Hvor gefur fyrst eftir?') : sv > 45 ? 'Mjöðmin stoppar, öxlin heldur áfram' : 'Hreyfanleiki eða stöðugleiki'}</h2>
    <Mal className="meginmal lagmark">{sk === 2 ? <>Axlarskálin er lítil og grunn, svo stór hluti kúlunnar stendur út úr. Mjaðmarskálin nær næstum alveg utan um lærleggshöfuðið. Brjóskvör dýpkar báðar. <H b="Gr 558, 707" /></>
      : sk === 1 ? (ur ? <>Kúlan rann fram og niður. Þannig fara nánast allar axlir úr lið. Brjóskvörin getur rifnað með og þá gerist það frekar aftur. <H b="Gr 712" /></> : vo ? <>Vöðvarnir í kringum öxlina draga kúluna inn í skálina. Þess vegna þolir hún meira tog þegar þeir eru spenntir. <H b="Gr 707, 709" r={['parsons02']} /></> : <>Öxlin treystir mest á vöðva, sinar og liðbönd. Mjöðmin hefur djúpa skál og þrjú sterk liðbönd. <H b="Gr 558–560, 707" /></>)
        : <>Sama kúla í skál en ólík hönnun. Öxlin nær langt af því að skálin er grunn. Mjöðmin ber líkamann og fórnar hreyfingu fyrir stöðugleika. <H b="Gr 558, 707" /></>}</Mal>
    {sk === 0 && <><div className="styrkur"><label>Lyfta út til hliðar<input type="range" min={0} max={100} value={sv} onChange={(e) => setSv(+e.target.value)} /></label></div><Stika n="Öxl" v={(sv * 1.7) / 180} l="#ffb14a" /><Stika n="Mjöðm" v={Math.min(45, sv * 1.7) / 180} l="#4fe0b0" /></>}
    {sk === 1 && <><div className="styrkur"><label>Tog<input type="range" min={0} max={100} value={tog} onChange={(e) => setTog(+e.target.value)} /></label></div>
      <div className="takkar"><button type="button" aria-pressed={vo} onClick={() => setVo(!vo)}>Spenna snúningshettuna</button><button type="button" aria-pressed={!lb} onClick={() => setLb(!lb)}>{lb ? 'Hvað ef mjaðmarliðböndin slitna?' : 'Laga mjaðmarliðböndin'}</button>{(ur || mur) ? <button type="button" className="adal" onClick={iLid}>Setja aftur í lið</button> : null}</div>
      <Stika n="Öxlin heldur" v={SK.oxl} l={SK.oxl > 0.4 ? '#8fc7a0' : '#ff7a4a'} /><Stika n="Mjöðmin heldur" v={SK.mjodm} l={SK.mjodm > 0.4 ? '#8fc7a0' : '#ff7a4a'} /></>}
    {sk === 2 && <ul className="lykill i-rod"><li><i style={{ background: '#5fa8a0' }} />Brjóskvör</li><li><i style={{ background: '#4a7f92' }} />Liðbrjósk</li></ul>}
    <Mal className="smatt">{sk === 0 ? <>Herðablaðið snýst með þegar handleggurinn fer upp fyrir öxl. Án þess kemst höndin ekki upp fyrir höfuð. Mjaðmagrindin er höfð kyrr hér. <H b="Gr 89, 99" /></> : sk === 1 ? <>Styrkurinn er sýndur í hlutföllum en ekki mældum krafti. Holhandartaugin liggur rétt neðan við öxlina og getur skaðast. <H b="Gr 712" /></> : <>Upphandleggurinn og lærleggurinn eru teknir burt svo sjáist ofan í skálarnar.</>}</Mal>
  </>

  const S = KN.spenna, laus = KN.slit.fremra && ytt > 25 ? 'fram' : KN.slit.aftara && ytt < -25 ? 'aftur' : KN.slit.innra && hl > 25 ? 'inn' : KN.slit.ytra && hl < -25 ? 'ut' : ''
  const mest = BOND.reduce((a, b) => (S[b[0]] > S[a[0]] ? b : a))
  const hne = <>
    <Mal className="smatt">Beinin í hnénu halda ekki hvort öðru á sínum stað. Það gera liðböndin. Slíttu eitt í einu og sjáðu hvað það gerði. <H b="Gr 611–612" /></Mal>
    <h2>{thr ? 'Óheppna þrennan' : thm ? 'Þrennt slitnar í einu' : laus === 'fram' ? 'Leggurinn rennur fram' : laus === 'aftur' ? 'Leggurinn sígur aftur' : laus ? 'Liðurinn gapir' : S[mest[0]] > 0.55 ? `${mest[1]} heldur á móti` : be < 6 ? 'Læst í réttu' : 'Fjögur bönd halda hnénu'}</h2>
    <Mal className="meginmal lagmark">{thr || thm ? <>Högg utan á hnéð þvingar það inn á við. Innra hliðarbandið slitnar og svo fremra krossbandið. Innri liðþófinn er fastur við hliðarbandið og rifnar oft með. <H b="Gr 607, 613" /></>
      : laus === 'fram' ? <>Fremra krossbandið hindrar að sköflungurinn renni fram undan lærleggnum. Læknir togar legginn svona fram þegar bandið er prófað. <H b="Gr 612, 614" /></>
        : laus === 'aftur' ? <>Aftara krossbandið hindrar að sköflungurinn renni aftur. Það er prófað með því að ýta leggnum aftur á beygðu hné. <H b="Gr 612, 615" /></>
          : laus ? <>Hliðarböndin halda hjöruliðnum í einum fleti. Slitni annað þeirra opnast hnéð þeim megin. <H b="Gr 611, 615" /></>
            : be < 6 ? <>Í fullri réttu snýst lærleggurinn aðeins inn og öll böndin strekkjast. Þá þarf nánast engan vöðvakraft til að standa. <H b="Gr 612–613" /></>
              : <>Lærleggurinn stendur á næstum flötum sköflungi. Krossböndin stöðva skrið fram og aftur en hliðarböndin halla til hliðanna. <H b="Gr 611–612" /></>}</Mal>
    <div className="rofabond">{BOND.map(([k, n]) => <button key={k} type="button" className="fordi" aria-pressed={!!slit[k]} title={slit[k] ? 'Laga bandið' : 'Slíta bandið'} onClick={() => setSlit({ ...slit, [k]: slit[k] ? 0 : 1 })}><span>{n}</span>{slit[k] ? <em>slitið</em> : <i><b style={{ width: `${S[k] * 100}%`, background: hiti(S[k]) }} /></i>}</button>)}</div>
    <Takkar merki="Prófun" kostir={[['be', 'Beygja'], ['ytt', 'Fram og aftur'], ['hl', 'Til hliðar']]} gildi={prova} velja={setProva} />
    {prova === 'be' ? <div className="styrkur"><label>Beygja hnéð<input type="range" min={0} max={100} value={be} onChange={(e) => setBe(+e.target.value)} /></label></div>
      : prova === 'ytt' ? <div className="styrkur"><label>Ýta leggnum aftur – toga fram<input type="range" min={-100} max={100} value={ytt} onChange={(e) => setYtt(+e.target.value)} /></label></div>
        : <div className="styrkur"><label>Þvinga hnéð út – inn<input type="range" min={-100} max={100} value={hl} onChange={(e) => setHl(+e.target.value)} /></label></div>}
    <div className="takkar"><button type="button" className="adal" disabled={thr} onClick={thrennan}>Hvað ef hnéð fær högg utan á sig?</button>{!thr && (thm > 0 || Object.values(slit).some(Boolean)) && <button type="button" onClick={nyttHne}>Heilt hné</button>}</div>
    <Mal className="smatt">Smelltu á band til að slíta það. Fremra krossbandið tekur mest þegar hnéð er lítið beygt en það aftara nálægt 90 gráðum. <H b="" r={['markolf95', 'li04']} /> Hnéskelin er tekin af og bilið er ýkt.</Mal>
  </>

  const cm = (1 - vatn(t)) * 1.8, P = STELL[st], los = TF.ut > 0.2
  const thofi = <>
    <Mal className="smatt">Þófarnir á milli hryggjarliðanna bera þunga líkamans allan daginn. Hér sérðu hvað dagurinn, stellingin og slit gera við þá. <H b="Gr 78" /></Mal>
    <div className="valkostir i-rod">{([['dagur', 'Sólarhringur'], ['stada', 'Stellingar'], ['los', 'Brjósklos']] as [Thofaham, string][]).map(([k, n]) => <button key={k} type="button" aria-pressed={th === k} onClick={() => setTh(k)}>{n}</button>)}</div>
    {th === 'dagur' && <>
      <h2>{t < 1 ? 'Hæst á morgnana' : t <= 16 ? 'Þófarnir þynnast yfir daginn' : t < 23 ? 'Vatnið sogast inn í svefni' : 'Aftur í fulla hæð'}</h2>
      <Mal className="meginmal lagmark">Hlaupkjarninn heldur í vatn og ber þungann. Undir álagi dagsins fer vatn úr þófunum og hryggurinn styttist um allt að tæpa tvo sentimetra. Það gengur til baka í hvíld. <H b="Gr 78; 133" r={['jentzsch20']} /></Mal>
      <div className="styrkur"><label>Klukkan {klukka(t)}<input type="range" min={0} max={24} step={0.25} value={t} onChange={(e) => { setSpila(false); setT(+e.target.value) }} /></label></div>
      <div className="takkar"><button type="button" className="adal" aria-pressed={spila} onClick={() => { if (t >= 24) setT(0); setSpila(!spila) }}>{spila ? 'Stansa' : 'Láta daginn líða'}</button></div>
      <Stika n="Vatn í þófanum" v={0.55 + 0.45 * vatn(t)} l="#4fb4ff" /><div className="fordi"><span>Líkamshæð</span><b>{cm < 0.05 ? 'full' : `−${cm.toFixed(1).replace('.', ',')} cm`}</b></div>
    </>}
    {th === 'stada' && <>
      <h2>{st === 0 ? 'Hvíld fyrir þófann' : st === 3 ? 'Margfaldur þrýstingur' : st === 2 ? 'Svipað og að standa' : 'Þunginn hvílir á þófanum'}</h2>
      <Mal className="meginmal lagmark">{st === 3 ? <>Þegar þú lyftir þungu með bogið bak toga bakvöðvarnir fast á móti og þrýstingurinn fer upp í um 2,3 MPa. <H b="" r={['wilke99', 'neidlinger06']} /></>
        : st === 0 ? <>Þrýstingurinn er lægstur þegar þú liggur, um 0,1 MPa. Þá kemst vatn aftur inn. <H b="" r={['wilke99']} /></>
          : st === 2 ? <>Eldri mælingar sýndu hærri þrýsting í sitjandi stöðu. Nýrri mæling bendir til þess að hann sé svipaður eða lægri en þegar staðið er. <H b="" r={['wilke99']} /></>
            : <>Í uppréttri stöðu er þrýstingurinn um 0,5 MPa. Hlaupkjarninn dreifir honum jafnt á endaplöturnar og trefjahringinn. <H b="Gr 78" r={['wilke99']} /></>}</Mal>
      <div className="valkostir i-rod">{STELL.map((x, i) => <button key={x.n} type="button" aria-pressed={st === i} onClick={() => setSt(i)}>{x.n}</button>)}</div>
      <Stika n="Þrýstingur" v={TF.p / 2.3} l={hiti(TF.p / 2.3)} />
      <Mal className="smatt">{P.n === 'Sitja' ? 'Vatn flæðir betur um þófann þegar þú skiptir oft um stellingu. ' : ''}Tölurnar koma úr einum einstaklingi með nema í þófanum milli L4 og L5. <H b="" r={['wilke99']} /></Mal>
    </>}
    {th === 'los' && <>
      <h2>{rifa > 65 && man > 6 ? 'Líkaminn étur bútinn' : los ? 'Kjarninn þrýstir á taugarót' : rifa > 20 ? 'Rifan nær lengra út' : 'Heill trefjahringur'}</h2>
      <Mal className="meginmal lagmark">{rifa > 65 && man > 6 ? <>Brjósklos getur minnkað af sjálfu sér á mánuðum. Það á helst við þegar stór biti er kominn út fyrir hringinn en síður um litla bungu. <H b="" r={['chiu15']} /></>
        : los ? <>Kjarninn fer oftast aftur og út til hliðar því þar er taugarótin rétt hjá. Verkurinn finnst þá niður eftir fætinum þótt meinið sé í bakinu. <H b="Gr 78, 79" /></>
          : <>Trefjahringurinn er úr lögum sem liggja á víxl og halda kjarnanum inni. Með aldri og sliti koma rifur í hann. <H b="Gr 78" /></>}</Mal>
      <div className="styrkur"><label>Rifa í trefjahringnum<input type="range" min={0} max={100} value={rifa} onChange={(e) => { setRifa(+e.target.value); setMan(0) }} /></label></div>
      {rifa > 65 && <div className="styrkur"><label>{man ? `${man} ${man === 1 ? 'mánuður' : 'mánuðir'} liðnir` : 'Mánuðir líða'}<input type="range" min={0} max={12} value={man} onChange={(e) => setMan(+e.target.value)} /></label></div>}
      <Stika n="Þrýst á taugarót" v={TF.thrystir} l="#ff5230" />
      <Mal className="smatt">Skurðurinn er rétt vinstra megin við miðju, horft er frá vinstri.</Mal>
    </>}
  </>

  const X = GIGT[gi], K = GI.kast > 0.12
  const gigt = <>
    <Mal className="smatt">Liðurinn skemmist í öllum þremur, en það byrjar á ólíkum stað. Láttu árin líða og berðu þær saman. <H b="Ro 782–789" /></Mal>
    <div className="valkostir i-rod">{(Object.keys(GIGT) as Gerd[]).map((k) => <button key={k} type="button" aria-pressed={gi === k} onClick={() => { setGi(k); setGt(0); GI.kast = 0 }}>{GIGT[k].n}</button>)}</div>
    <h2>{gi === 'slit' ? (gt < 15 ? 'Heilbrigður liður' : gt < 55 ? 'Brjóskið trosnar' : 'Bein við bein') : gi === 'ikt' ? (gt < 10 ? 'Heilbrigður liður' : gt < 45 ? 'Liðhimnan bólgnar' : gt < 80 ? 'Pannus étur brjóskið' : 'Fingurnir skekkjast') : K ? 'Kast' : gt < 45 ? 'Kristallar í vökvanum' : 'Hnútur úr þvagsýru'}</h2>
    <Mal className="meginmal lagmark">{gi === 'slit' ? <>Byrjar í brjóskinu. Það missir próteóglýkön, trosnar og eyðist. Beinið undir þéttist og myndar nabba við jaðrana. Bólgan er lítil. <H b="Ro 782–783; Gr 614" /></>
      : gi === 'ikt' ? <>Byrjar í liðhimnunni. Ónæmiskerfið ræðst á hana, hún þykknar og vex inn yfir brjóskið sem pannus. Hann eyðir bæði brjóski og beini. <H b="Ro 784–786" /></>
        : <>Byrjar með þvagsýrukristöllum. Átfrumur gleypa þá og losa IL-1 sem kallar á daufkyrninga. Kastið gengur yfir á dögum eða vikum. <H b="Ro 786–789" /></>}</Mal>
    <div className="styrkur"><label>Árin líða<input type="range" min={0} max={100} value={gt} onChange={(e) => setGt(+e.target.value)} /></label></div>
    {gi === 'urat' && <div className="takkar"><button type="button" className="adal" onClick={() => { GI.kast = 1 }}>Koma af stað kasti</button></div>}
    <Stika n="Brjósk eftir" v={GI.brjosk} l="#6fb0cc" /><Stika n="Bólga" v={GI.bolga} l="#ff5230" /><Stika n="Breytt bein" v={GI.bein} l="#e0c48a" />
    <Mal className="smatt">{gi === 'slit' ? <>Leggst á hné, mjaðmir, hrygg, þumalrót og ystu fingurliði. Beinin gróa ekki saman. <H b="Ro 782–783" /></> : gi === 'ikt' ? <>Leggst á sömu smáliði beggja handa en hlífir oftast ystu fingurliðunum. <H b="Ro 784–786" /></> : <>Um helmingur fyrstu kasta er í grunnlið stóru táar. <H b="Ro 786–789" /></>} <a href={`#/sjukdomar/${X.slod}`}>{X.n} í sjúkdómaskránni</a></Mal>
  </>
  const LY: Record<Ham, string> = { heild: 'Axlarliður og mjaðmarliður hlið við hlið', skal: 'Axlarliður og mjaðmarliður hlið við hlið', hne: 'Hné með krossböndum, hliðarböndum og liðþófum', thofi: 'Lendhryggur skorinn langsum með hryggþófa milli L4 og L5', gigt: `Liður með merkjum um ${GIGT[gi].n.toLowerCase()}` }
  const nofn = (l: 'oxl' | 'mjodm') => <>{KYN.filter((x) => x.l === l && kynning.sest(x.id)).map((x) => <Merki key={x.id} position={x.p!} hlid={x.hl! * (MJO ? 0.5 : 1)} texti={x.n} flokkur={kynning.valid === x.id ? 'lina fremst' : 'lina'} onSmell={() => kynning.smella(x.id)} />)}</>
  return (
    <Leiksvid titill="Liðir undir álagi" heim={heim} ham={PS.flipi} hamir={[['heild', 'Liðirnir'], ['skal', 'Öxl eða mjöðm'], ['hne', 'Hné'], ['thofi', 'Hryggþófi'], ['gigt', 'Þrjár gigtir'], ['profa', 'Prófa mig']]} onHam={(x) => { kynning.nulla(); setHam(x) }} lykill={PS.profa ? 'profa' : ham === 'heild' ? kynning.lykill : `${ham}${ham === 'skal' ? sk : ham === 'thofi' ? th : ham === 'gigt' ? gi : ''}`} blad={PS.blad ?? { heild: kynning.blad, skal, hne, thofi, gigt }[ham]}>
      <Strigi key={ham} horn={HORN[ham]} hlidrun={0.12} ljomi={0.3} lysing={LY[ham]}><Suspense fallback={null}>{{ heild: <Skalar oxl={nofn('oxl')} mjodm={nofn('mjodm')} />, skal: <Skalar />, hne: <Hne />, thofi: <Thofi ham={th} />, gigt: <Gigt /> }[ham]}</Suspense></Strigi>
    </Leiksvid>
  )
}
