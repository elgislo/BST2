import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Endinn, Tred, VEGIR, Veggur } from './Vegir'
import { AND, blodrustr, Brjost, Klasi, nullstilla, Ondunarrit, Vefur, type Astand } from './Senur'

type Ham = 'vegir' | 'anda' | 'ferd' | 'skipti' | 'stjorn' | 'prof'
const FERD: { t: string; q: string; o: string[]; x: string; b: string; horn: Horn }[] = [
  { t: 'Nef', q: 'Hvað gerir nefið við loftið?', o: ['Hitar það, rakar og síar', 'Bætir í það súrefni', 'Fjarlægir koltvísýring'], x: 'Hár og slím fanga ryk. Loftið þyrlast um nefskeljarnar og hitnar við þétt háræðanet.', b: '431, 432', horn: { fra: [3.2, 6.6, 3.4], a: [0, 6.2, 0.6] } },
  { t: 'Kok', q: 'Hvaða hluti koksins er aðeins fyrir loft?', o: ['Nefkok', 'Munnkok', 'Barkakýliskok'], x: 'Hinir tveir flytja líka mat og drykk.', b: '432', horn: { fra: [3, 6.1, 2.2], a: [0, 5.9, 0.3] } },
  { t: 'Barkakýli', q: 'Hvað lokar barkakýlinu þegar þú kyngir?', o: ['Speldið', 'Raddböndin', 'Þindin'], x: 'Barkakýlið lyftist og speldið leggst yfir það eins og lok. Raddböndin neðar titra þegar loft fer um þau.', b: '432, 433', horn: { fra: [1.4, 5.9, 2.4], a: [0, 5.55, 0.15] } },
  { t: 'Barki', q: 'Hvað kemur í veg fyrir að barkinn falli saman?', o: ['C-laga brjóskskeifur', 'Beinhringir', 'Undirþrýstingur'], x: 'Skeifurnar eru 16 til 20. Opið snýr að vélindanu svo það geti þanist út þegar þú kyngir.', b: '433', horn: { fra: [1.6, 5.1, 3], a: [0.05, 4.8, 0] } },
  { t: 'Berkjur', q: 'Hve margar blaðberkjur fara í hægra lungað?', o: ['Þrjár', 'Tvær', 'Fimm'], x: 'Ein í hvert blað. Vinstra lungað hefur tvö blöð og er um 10% minna út af hjartanu.', b: '434, 435', horn: { fra: [-0.4, 4.3, 4.2], a: [-0.25, 3.9, 0] } },
  { t: 'Berklingar', q: 'Hvers vegna geta berklingar lokast í astmakasti?', o: ['Þeir hafa sléttan vöðva en ekkert brjósk', 'Þeir fyllast af blóði', 'Brjóskið bólgnar'], x: 'Eftir því sem brjóskið minnkar eykst slétti vöðvinn. Krampi í honum þrengir berklinginn.', b: '435', horn: { fra: [-1.6, 3.3, 3], a: [-0.95, 3.15, -0.15] } },
  { t: 'Lungnablöðrur', q: 'Hvers vegna gengur loftskiptunum svona vel hér?', o: ['Yfirborðið er mikið og veggurinn örþunnur', 'Veggurinn er þykkur og sterkur', 'Bifhárin dæla súrefni'], x: 'Blöðrurnar eru um 300 milljónir. Himnan á milli lofts og blóðs er aðeins 0,5 míkrómetrar.', b: '435, 436', horn: { fra: [0, 0.6, 13], a: [0, 0.4, 0] } },
]
const SJUK: Record<Exclude<Astand, 'vefur'>, { n: string; t: string; b: string }> = {
  heil: { n: 'Heilbrigð', t: 'Súrefni fer úr 105 mmHg í blöðru í 40 mmHg í blóði. Koltvísýringur fer úr 45 í 40. Hvor lofttegund rennur úr hærri hlutþrýstingi í lægri.', b: '442' },
  astmi: { n: 'Astmi', t: 'Slétti vöðvinn herpist og berklingurinn þrengist. Histamín og sefboð geta komið því af stað.', b: '435' },
  berkjubolga: { n: 'Langvinn berkjubólga', t: 'Of mikið slím þrengir loftveginn og truflar bifhárin. Orsökin er oftast reykingar.', b: '451' },
  themba: { n: 'Lungnaþemba', t: 'Veggir blaðranna skemmast og þær renna saman. Yfirborðið minnkar og loft situr eftir í lungunum.', b: '451' },
  bolga: { n: 'Lungnabólga', t: 'Bólga í blöðrunum fyllir þær af vökva. Loftið kemst þá illa að blóðinu.', b: '451' },
  fjall: { n: 'Á háu fjalli', t: 'Í 6000 metra hæð er hlutþrýstingur súrefnis í lofti um 73 mmHg í stað 159. Minna súrefni flæðir í blóðið.', b: '442' },
}
const STJ: { n: string; q: string; o: string[]; takt: number; dypt: number; halda?: boolean; t: string; b: string; co2: number }[] = [
  { n: 'Þú byrjar að hlaupa', q: 'Öndunin eykst strax, áður en CO₂ hækkar. Hvað veldur því?', o: ['Stöðunemar í vöðvum og liðum', 'Miðlægir efnanemar', 'Teygjunemar í berkjum'], takt: 26, dypt: 1700, t: 'Boð um hreyfingu berast öndunarstöðinni strax. Efnaboðin bætast svo við og öndunin eykst smám saman.', b: '448, 449', co2: 0.55 },
  { n: 'Þú heldur niðri í þér andanum', q: 'Hvað neyðir þig að lokum til að anda?', o: ['Hækkandi CO₂ og H⁺', 'Lækkandi köfnunarefni', 'Þreyta í þindinni'], takt: 20, dypt: 1500, halda: true, t: 'Þú stjórnar önduninni með heilaberkinum um stund. Þegar CO₂ og H⁺ ná vissu marki tekur öndunarstöðin við.', b: '447', co2: 0.95 },
  { n: 'Þú oföndar', q: 'Þú andar hratt og djúpt af ásettu ráði. Hvað gerist við CO₂ í blóðinu?', o: ['Það lækkar', 'Það hækkar', 'Það stendur í stað'], takt: 32, dypt: 1900, t: 'Þá hverfur hvatinn til að anda. Sundmenn sem oföndnuðu fyrir köfun hafa misst meðvitund af súrefnisskorti.', b: '448', co2: 0.18 },
  { n: 'Þú færð hita', q: 'Líkamshitinn hækkar. Hvað gerir öndunin?', o: ['Hún verður hraðari', 'Hún verður hægari', 'Hún stöðvast'], takt: 22, dypt: 600, t: 'Hiti eykur öndunartíðnina. Skyndilegur kuldi stöðvar hana hins vegar um stund.', b: '448', co2: 0.45 },
  { n: 'Verkjastingur', q: 'Þú færð skyndilegan og sáran verk. Hvað gerist fyrst?', o: ['Öndunin stöðvast stutta stund', 'Öndunin verður hraðari', 'Ekkert'], takt: 18, dypt: 600, halda: true, t: 'Skyndilegur verkur stöðvar öndun stutt. Langvarandi verkur í líkamanum eykur hana.', b: '448', co2: 0.5 },
]
const SPURN: Spurn[] = [
  { q: 'Hvað veldur því að loft streymir inn í lungun?', o: ['Þrýstingur í lungnablöðrum fellur niður fyrir loftþrýsting', 'Loftþrýstingur hækkar', 'Lungun dragast saman', 'Fleiðran dælir lofti'], x: 'Hann fer úr 760 í 758 mmHg þegar brjóstholið stækkar.', b: '439, 440' },
  { q: 'Hvaða vöðvar vinna við rólega útöndun?', o: ['Engir, hún er óvirk', 'Kviðvöðvar', 'Innri millirifjavöðvar', 'Þindin'], x: 'Þindin og ytri millirifjavöðvar slaka á og lungun skreppa saman af sjálfu sér.', b: '439' },
  { q: 'Hvert er hlutverk yfirborðsspennuefnis (surfaktants)?', o: ['Minnkar líkur á að blöðrurnar falli saman', 'Flytur súrefni', 'Drepur bakteríur', 'Víkkar berklinga'], x: 'Frumur af gerð II í lungnablöðrum seyta því.', b: '435, 439' },
  { q: 'Hvað er andrýmd (vital capacity)?', o: ['Viðbótarloft, öndunarloft og varaloft samanlagt', 'Allt loft í lungum', 'Loftið sem situr alltaf eftir', 'Loft í einum andardrætti'], x: 'Um 4800 ml hjá körlum og 3100 ml hjá konum.', b: '441' },
  { q: 'Hve mikið af öndunarloftinu nær ekki til lungnablaðranna?', o: ['Um 150 ml', 'Um 500 ml', 'Um 1200 ml', 'Ekkert'], x: 'Það situr í dauða rýminu, í leiðsluhluta öndunarvegarins.', b: '440' },
  { q: 'Hvernig er mestur hluti súrefnis fluttur í blóði?', o: ['Bundinn blóðrauða, 98,5%', 'Uppleystur í plasma', 'Sem bíkarbónat', 'Bundinn albúmíni'], x: 'Aðeins 1,5% er uppleyst í plasma.', b: '444' },
  { q: 'Hvernig er mestur hluti koltvísýrings fluttur?', o: ['Sem bíkarbónat, um 70%', 'Bundinn blóðrauða, um 70%', 'Uppleystur, um 70%', 'Sem kolmónoxíð'], x: 'Um 23% bindast blóðrauða og öðrum próteinum og 7% eru uppleyst.', b: '445' },
  { q: 'Hvað fær blóðrauða til að sleppa meira súrefni?', o: ['Hærra CO₂, lægra pH og meiri hiti', 'Lægra CO₂ og hærra pH', 'Kuldi', 'Hærri PO₂'], x: 'Vinnandi vöðvi hefur þetta allt.', b: '444' },
  { q: 'Hvað nema miðlægu efnanemarnir í mænukylfu?', o: ['H⁺ og CO₂ í heila- og mænuvökva', 'Súrefni í blóði', 'Þenslu lungna', 'Blóðþrýsting'], x: 'Útlægir nemar í ósæð og hálsslagæðum nema líka súrefni.', b: '447' },
  { q: 'Hvers vegna er kolmónoxíð hættulegt?', o: ['Það binst blóðrauða yfir 200 sinnum fastar en súrefni', 'Það lokar berkjum', 'Það lækkar pH í maga', 'Það stöðvar þindina'], x: 'Þá kemst mun minna súrefni með blóðinu.', b: '445' },
  { q: 'Hvað gerist ef gat kemur á fleiðruna?', o: ['Loft fer inn í fleiðruholið og lungað fellur saman', 'Lungað þenst út', 'Þindin lamast', 'Ekkert, hitt lungað lokar gatinu'], x: 'Þrýstingur í fleiðruholi er venjulega lægri en loftþrýstingur og það heldur lunganu útþöndu.', b: '438, 439' },
]
const BR: Horn = { fra: [0.4, 3.5, 14.5], a: [0, 3.35, 0] }, ST: Horn = { fra: [1.4, 4.6, 16.5], a: [0, 4.3, 0] }, KL: Horn = { fra: [0, 0.6, 13], a: [0, 0.4, 0] }, VE: Horn = { fra: [0.4, 0.4, 12.5], a: [0, -0.7, 0] }

export default function Ondun({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('vegir'), [i, setI] = useState(0), [svar, setSvar] = useState(''), [rangt, setRangt] = useState<string[]>([])
  const [, tik] = useState(0), [buid, setBuid] = useState({ inn: false, ut: false, gat: false }), [gat, setGat] = useState(false)
  const [vg, setVg] = useState<string>('barki'), [allir, setAllir] = useState(false), leikur = useNafnaleikur(VEGIR, { fjoldi: 9 })
  const [ast, setAst] = useState<Astand>('heil'), [vinna, setVinna] = useState(0.2), [st, setSt] = useState(0), [ss, setSs] = useState('')
  useEffect(() => { nullstilla(); setGat(false) }, [ham])
  useEffect(() => { const id = setInterval(() => { tik((n) => n + 1); setBuid((b) => { const n = { inn: b.inn || AND.V > 5850, ut: b.ut || AND.V < 1300, gat: b.gat || AND.gat > 0 }; return n.inn === b.inn && n.ut === b.ut && n.gat === b.gat ? b : n }) }, 150); return () => clearInterval(id) }, [])
  const halda = (x: -1 | 1) => ({ onPointerDown: () => { AND.hvatt = x }, onPointerUp: () => { AND.hvatt = 0 }, onPointerLeave: () => { if (AND.hvatt === x) AND.hvatt = 0 }, onPointerCancel: () => { AND.hvatt = 0 }, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); AND.hvatt = x } }, onKeyUp: () => { AND.hvatt = 0 }, onContextMenu: (e: React.MouseEvent) => e.preventDefault() })
  const P = blodrustr(), inn = AND.fl > 60, ut = AND.fl < -60
  const aBlad = (
    <><p className="talning">Þrýstingur í lungnablöðrum: {Math.round(P)} mmHg</p><h2>{gat ? 'Loftbrjóst' : inn ? 'Innöndun' : ut ? 'Útöndun' : 'Hvíld'}</h2>
      <p className="meginmal lagmark">{gat ? <>Loft komst inn í fleiðruholið. Lungað skreppur saman þótt brjóstkassinn hreyfist. <H b="438, 439" /></> : inn ? <>Þindin sígur og ytri millirifjavöðvar lyfta rifjunum. Þrýstingurinn fellur og loft streymir inn. <H b="438, 439" /></> : ut ? <>Vöðvarnir slaka á og lungun skreppa saman. Þrýstingurinn hækkar og loft fer út. <H b="439" /></> : <>Þrýstingurinn er jafn úti og inni. Ekkert loft er á ferð. <H b="440" /></>}</p>
      <div className="hormonatakkar"><button type="button" style={{ '--c': '#5cb8ff' } as React.CSSProperties} {...halda(1)}><b>Anda inn</b><span>Haltu inni</span></button><button type="button" style={{ '--c': '#e2934a' } as React.CSSProperties} {...halda(-1)}><b>Anda út</b><span>Haltu inni</span></button></div>
      <ul className="radir"><li className={buid.inn ? 'buid' : ''}>{buid.inn ? 'Lungun full: 3100 ml af viðbótarlofti' : 'Fylltu lungun alveg'}</li><li className={buid.ut ? 'buid' : ''}>{buid.ut ? 'Varaloftið búið. 1200 ml sitja alltaf eftir, loftleifin' : 'Tæmdu þau eins og þú getur'}</li></ul>
</>
  )
  const F = FERD[i], fRett = !!F && svar === F.o[0], fk = useMemo(() => (F ? [...F.o].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]) : []), [i])
  const fBlad = !F ? <><h2>Súrefnið er komið í blóðið</h2><p className="meginmal">Leiðin er: nef, kok, barkakýli, barki, berkjur, berklingar og lungnablöðrur.</p><div className="takkar"><button type="button" className="adal" onClick={() => { setI(0); setSvar(''); setRangt([]) }}>Aftur</button><button type="button" onClick={() => setHam('skipti')}>Skoða loftskiptin</button></div></> : (
    <><p className="talning">{F.t}, {i + 1} / {FERD.length}</p><h2>{F.q}</h2><div className="valkostir">{fk.map((x) => <button key={x} type="button" disabled={rangt.includes(x)} className={fRett && x === F.o[0] ? 'svar-rett' : rangt.includes(x) ? 'svar-rangt' : ''} onClick={() => { if (fRett) return; setSvar(x); if (x !== F.o[0]) setRangt([...rangt, x]) }}>{x}</button>)}</div>
      {svar && !fRett && <p className="domur rangt">Ekki þetta. Reyndu aftur.</p>}{fRett && <><p className="meginmal">{F.x} <H b={F.b} /></p><div className="takkar"><button type="button" className="adal" onClick={() => { setI(i + 1); setSvar(''); setRangt([]) }}>Áfram</button></div></>}</>
  )
  const lit = <ul className="lykill"><li><i style={{ background: '#ff7a6a' }} />Súrefni</li><li><i style={{ background: '#7fb4ff' }} />Koltvísýringur</li>{ast === 'vefur' && <li><i style={{ background: '#c9f06a' }} />Bíkarbónat</li>}</ul>
  const sBlad = (
    <><div className="valkostir i-rod"><button type="button" aria-pressed={ast !== 'vefur'} onClick={() => setAst('heil')}>Í lungum</button><button type="button" aria-pressed={ast === 'vefur'} onClick={() => setAst('vefur')}>Í vefjum</button></div>
      {ast === 'vefur' ? <><h2>Innri öndun</h2><p className="meginmal">Súrefni fer úr 100 mmHg í blóði í 40 í frumunum. Koltvísýringur fer úr 45 í 40 hina leiðina. <H b="442" /></p>
        <div className="styrkur"><label>Vinna vöðvans<input type="range" min={0} max={1} step={0.01} value={vinna} onChange={(e) => setVinna(+e.target.value)} /></label></div><p className="meginmal">{vinna > 0.6 ? 'Hiti, sýra og koltvísýringur aukast. Blóðrauðinn sleppir þá meira súrefni.' : 'Róleg fruma þarf lítið súrefni.'} <H b="444" /></p>
        <div className="maelistikur">{([['Bíkarbónat', 70], ['Bundið próteinum', 23], ['Uppleyst', 7]] as const).map(([n, p]) => <div key={n}><span>{n}, {p}% af CO₂</span><i className="an-striks"><u style={{ width: `${p}%`, background: p === 70 ? '#c9f06a' : '#7fb4ff' }} /></i></div>)}</div></>
        : <><h2>{SJUK[ast].n}</h2><p className="meginmal">{SJUK[ast].t} <H b={SJUK[ast].b} /></p><div className="valkostir i-rod">{(Object.keys(SJUK) as (keyof typeof SJUK)[]).map((n) => <button key={n} type="button" aria-pressed={ast === n} onClick={() => setAst(n)}>{SJUK[n].n}</button>)}</div></>}{lit}</>
  )
  const S = STJ[st], sr = ss === S.o[0], sk = useMemo(() => [...S.o].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]), [st])
  const velja = (k: number) => { setSt(k); setSs(''); nullstilla(); if (STJ[k].halda) AND.halda = true }
  useEffect(() => { if (ham === 'stjorn') velja(0) }, [ham])
  const stBlad = (
    <><div className="valkostir i-rod">{STJ.map((x, k) => <button key={x.n} type="button" aria-pressed={k === st} onClick={() => velja(k)}>{x.n}</button>)}</div><h2>{S.q}</h2>
      {!ss && <div className="valkostir">{sk.map((x) => <button key={x} type="button" onClick={() => { setSs(x); AND.halda = false; AND.takt = S.takt; AND.dypt = S.dypt }}>{x}</button>)}</div>}
      {ss && <><p className={`domur ${sr ? 'rett' : 'rangt'}`}>{sr ? 'Rétt' : 'Ekki rétt'}: {S.o[0][0].toLowerCase() + S.o[0].slice(1)}</p><p className="meginmal">{S.t} <H b={S.b} /></p></>}
      <div className="maelistikur"><div><span>CO₂ í blóði</span><i><u style={{ width: `${(ss ? S.co2 : S.halda ? 0.75 : 0.5) * 100}%` }} /></i></div></div></>
  )
  const V = VEGIR.find((x) => x.id === (leikur.virkt ? leikur.nu : vg)) ?? VEGIR[0], vi = VEGIR.indexOf(V)
  const vBlad = leikur.virkt ? leikur.blad : (
    <><h2>{V.n}</h2><p className="meginmal">{V.x} <H b={V.b} /></p>
      <div className="takkar"><button type="button" className="adal" onClick={() => { setAllir(false); leikur.byrja() }}>Nafnaleikur</button><button type="button" onClick={() => setVg(VEGIR[(vi + 1) % VEGIR.length].id)}>Dýpra</button></div>
      <ol className="skrefalisti">{VEGIR.map((x, k) => <li key={x.id}>{(k === 0 || x.hluti !== VEGIR[k - 1].hluti) && <div className="fyrirsogn">{x.hluti}{k ? ', loftskipti' : ', engin loftskipti'}</div>}<button type="button" aria-current={x.id === V.id} onClick={() => { setVg(x.id); setAllir(false) }}>{x.n}</button></li>)}</ol></>
  )
  const vVelja = (id: string) => { if (leikur.virkt) leikur.smella(id); else { setVg(id); setAllir(false) } }
  const blad = ham === 'vegir' ? vBlad : ham === 'anda' ? aBlad : ham === 'ferd' ? fBlad : ham === 'skipti' ? sBlad : ham === 'stjorn' ? stBlad : <Prof spurningar={SPURN} />
  const klasi = ham === 'skipti' ? ast !== 'vefur' : ham === 'ferd' && (i >= 6)
  return (
    <Leiksvid titill="Öndunin" heim={heim} ham={ham} hamir={[['vegir', 'Loftvegirnir'], ['anda', 'Andaðu'], ['ferd', 'Leið loftsins'], ['skipti', 'Loftskiptin'], ['stjorn', 'Hver stjórnar?'], ['prof', 'Prófa mig']]} onHam={setHam} lykill={ham + (ham === 'vegir' ? leikur.lykill || V.id : ham === 'ferd' ? i : ham === 'skipti' ? ast : ham === 'stjorn' ? st : '')} nidri={ham === 'anda' || ham === 'stjorn' ? <Ondunarrit /> : undefined} blad={blad} stillingar={ham === 'vegir' ? (leikur.virkt ? undefined : <div className="hliddalkur"><Veggur v={V} /><button type="button" aria-pressed={allir} onClick={() => setAllir(!allir)}>Sýna öll nöfn</button></div>) : ham === 'anda' ? <button type="button" aria-pressed={gat} onClick={() => { AND.gat = gat ? 0 : 1; setGat(!gat) }}>Gat á fleiðruna</button> : undefined}>
      {ham === 'vegir' ? <Strigi key={V.stort ? 'v1' : 'v2'} horn={leikur.virkt || allir ? (V.stort ? { fra: [0.8, 4.3, 6.4], a: [0, 3.95, 0] } : { fra: [0.8, 2, 15.5], a: [0.1, 1.9, 0] }) : V.horn} hlidrun={0.08} min={1.2} max={24} ljomi={0.3} lysing={V.stort ? 'Berkjutréð í lungunum' : 'Endaberklingur og lungnablöðrur, mikið stækkað'}><Suspense fallback={null}>{V.stort ? <Tred valid={leikur.virkt ? leikur.lyst : V.id} allir={allir && !leikur.virkt} nofn={!leikur.virkt || leikur.nofn} onVelja={vVelja} /> : <Endinn valid={leikur.virkt ? leikur.lyst : V.id} allir={allir && !leikur.virkt} nofn={!leikur.virkt || leikur.nofn} onVelja={vVelja} />}</Suspense></Strigi>
        : klasi ? <Strigi key="k" horn={KL} hlidrun={0.12} ljomi={0.35} lysing="Berklingur og lungnablöðrur"><Klasi a={ham === 'skipti' ? ast : 'heil'} /></Strigi>
        : ham === 'skipti' ? <Strigi key="v" horn={VE} hlidrun={0.13} ljomi={0.35} lysing="Háræð í vef"><Vefur vinna={vinna} /></Strigi>
          : <Strigi key="b" horn={ham === 'ferd' ? F.horn : ham === 'stjorn' ? ST : BR} hlidrun={ham === 'ferd' ? 0.12 : 0.1} ljomi={0.3} lysing="Brjóstkassi sem andar"><Suspense fallback={null}><Brjost rif={ham === 'ferd' ? 0.1 : 0.34} lunga={ham === 'ferd' ? 0.3 : 0.9} nofn={ham === 'anda' || ham === 'prof'} taugar={ham === 'stjorn'} stod={ham === 'ferd' ? Math.min(i, 5) : undefined} skinn={ham === 'ferd' || ham === 'stjorn'} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
