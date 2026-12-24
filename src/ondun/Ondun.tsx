import { Suspense, useEffect, useMemo, useState } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { SPURN } from './spurn'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Endinn, Tred, VEGIR, Veggur } from './Vegir'
import { AND, blodrustr, Brjost, Klasi, nullstilla, Ondunarrit, Vefur, type Astand } from './Senur'

type Ham = 'vegir' | 'anda' | 'ferd' | 'skipti' | 'stjorn' | 'prof'
const FERD: { t: string; q: string; o: string[]; x: string; b: string; horn: Horn }[] = [
  { t: 'Nef', q: 'Hvað gerir nefið við loftið?', o: ['Hitar það, rakar og síar', 'Bætir í það súrefni', 'Fjarlægir koltvísýring'], x: 'Hár við nasirnar grípa stórar agnir, en loftið þyrlast um nefskeljarnar og skilur smærra ryk eftir í slíminu. Á leiðinni hitnar það nær líkamshita og mettar sig af raka áður en það nær í barkann.', b: 'Gu 474', horn: { fra: [3.2, 6.6, 3.4], a: [0, 6.2, 0.6] } },
  { t: 'Kok', q: 'Hvaða hluti koksins er aðeins fyrir loft?', o: ['Nefkok', 'Munnkok', 'Barkakýliskok'], x: 'Úr nefholinu fer loftið beint inn í nefkokið, sem gómfillan getur lokað af þegar þú kyngir. Neðar, í munnkoki og barkakýliskoki, deila loft og matur sömu leið.', b: 'Gr 1040, 1041', horn: { fra: [3, 6.1, 2.2], a: [0, 5.9, 0.3] } },
  { t: 'Barkakýli', q: 'Hvað lokar barkakýlinu þegar þú kyngir?', o: ['Speldið', 'Raddböndin', 'Þindin'], x: 'Inngangur barkakýlisins lokast þegar speldið leggst niður yfir hann við kyngingu. Neðar í rýminu liggja raddböndin, sem eru opin í rólegri öndun en dragast saman og titra þegar þú talar.', b: 'Gu 474; Gr 1059', horn: { fra: [1.4, 5.9, 2.4], a: [0, 5.55, 0.15] } },
  { t: 'Barki', q: 'Hvað kemur í veg fyrir að barkinn falli saman?', o: ['C-laga brjóskskeifur', 'Beinhringir', 'Undirþrýstingur'], x: 'Brjóskskeifurnar ná nær allan hringinn en eru opnar að aftan, þar sem sléttur vöðvi snýr að vélindanu. Bifhár í slímhúðinni sópa slími og föngnum ögnum stöðugt upp á við í kok.', b: 'Gu 472, 473; Gr 172', horn: { fra: [1.6, 5.1, 3], a: [0.05, 4.8, 0] } },
  { t: 'Berkjur', q: 'Hve margar blaðberkjur fara í hægra lungað?', o: ['Þrjár', 'Tvær', 'Fimm'], x: 'Barkinn klofnar í tvær aðalberkjur og síðan fer ein blaðberkja í hvert lungnablað: þrjár til hægri en tvær til vinstri, því hjartað tekur pláss vinstra megin og vinstra lungað er minna.', b: 'Gr 167, 170, 171, 173', horn: { fra: [-0.4, 4.3, 4.2], a: [-0.25, 3.9, 0] } },
  { t: 'Berklingar', q: 'Hvers vegna geta berklingar lokast í astmakasti?', o: ['Þeir hafa sléttan vöðva en ekkert brjósk', 'Þeir fyllast af blóði', 'Brjóskið bólgnar'], x: 'Í berklingunum er brjóskið alveg horfið og veggurinn er nær eingöngu sléttur vöðvi. Þegar bólga, slím og vöðvakrampi koma saman þrengist loftvegurinn skarpt, sérstaklega við útöndun.', b: 'Gu 472, 473, 520; Gr 173', horn: { fra: [-1.6, 3.3, 3], a: [-0.95, 3.15, -0.15] } },
  { t: 'Lungnablöðrur', q: 'Hvers vegna gengur loftskiptunum svona vel hér?', o: ['Yfirborðið er mikið og veggurinn örþunnur', 'Veggurinn er þykkur og sterkur', 'Bifhárin dæla súrefni'], x: 'Um 300 milljónir lungnablaðra breiða úr sér á um 70 fermetrum, en öndunarhimnan á milli lofts og blóðs er að meðaltali aðeins 0,6 míkrómetrar að þykkt.', b: 'Gu 489, 490', horn: { fra: [0, 0.6, 13], a: [0, 0.4, 0] } },
]
const SJUK: Record<Exclude<Astand, 'vefur'>, { n: string; t: string; b: string }> = {
  heil: { n: 'Heilbrigð', t: 'Í lungnablöðrunum er hlutþrýstingur súrefnis um 104 mmHg en aðeins 40 mmHg í blóðinu sem kemur inn, svo súrefni flæðir hratt yfir. Koltvísýringur fer í hina áttina, úr 45 í 40 mmHg.', b: 'Gu 488, 495, 503' },
  astmi: { n: 'Astmi', t: 'Mastfrumur losa histamín og hvítkornaefni sem vekja krampa í slétta vöðva berklinganna, bólgu í veggnum og þykkt slím. Þrengingin er verst við útöndun þegar þrýstingur í brjóstholi kreistir berklingana saman.', b: 'Gu 473, 520' },
  berkjubolga: { n: 'Langvinn berkjubólga', t: 'Reykur og langvinn sýking lama bifhárin og auka slímmyndun. Slím og bólga þrengja smáa loftvegi svo loftið á erfitt með að komast út.', b: 'Gu 517' },
  themba: { n: 'Lungnaþemba', t: 'Veggir lungnablaðranna eyðast og blöðrurnar renna saman í stærri hol. Yfirborðið fyrir loftskipti getur minnkað allt að fimmfalt og smáir loftvegir falla saman við útöndun svo loft lokast inni.', b: 'Gu 491, 517, 518' },
  bolga: { n: 'Lungnabólga', t: 'Sýking í lungnablöðrunum gerir himnuna leka svo vökvi og blóðfrumur fylla blöðrurnar. Loftið kemst ekki að blóðinu á sýkta svæðinu og súrefnismettunin fellur.', b: 'Gu 518, 519' },
  fjall: { n: 'Á háu fjalli', t: 'Í rúmum 6000 metra hæð er loftþrýstingur fallinn í 349 mmHg og hlutþrýstingur súrefnis í andrúmslofti er aðeins 73 mmHg í stað 159 við sjávarmál. Þrýstingsmunurinn inn í blóðið minnkar því verulega.', b: 'Gu 528' },
}
const STJ: { n: string; q: string; o: string[]; takt: number; dypt: number; halda?: boolean; t: string; b: string; co2: number }[] = [
  { n: 'Þú byrjar að hlaupa', q: 'Öndunin eykst strax, áður en CO₂ hækkar. Hvað veldur því?', o: ['Hreyfiboð frá heila og nemar í vöðvum', 'Miðlægir efnanemar', 'Teygjunemar í berkjum'], takt: 26, dypt: 1700, t: 'Þegar heilinn sendir hreyfiboð í vöðvana sendir hann um leið forboð til öndunarstöðvarinnar í heilastofni, og stöðunemar í vöðvum og liðum bætast við. Efnaþættirnir fínstilla svo öndunina eftir 30 til 40 sekúndur.', b: 'Gu 510, 511; 448', co2: 0.55 },
  { n: 'Þú heldur niðri í þér andanum', q: 'Hvað neyðir þig að lokum til að anda?', o: ['Hækkandi CO₂ og H⁺', 'Lækkandi köfnunarefni', 'Þreyta í þindinni'], takt: 20, dypt: 1500, halda: true, t: 'Þú getur haldið niðri í þér andanum af vilja um stund. Á meðan safnast CO₂ upp í blóðinu, smýgur yfir blóð-heilaþröskuldinn og myndar H⁺ sem örvar efnanæma svæðið í mænukylfunni þar til öndunin tekur völdin.', b: 'Gu 507, 508, 512', co2: 0.95 },
  { n: 'Þú oföndar', q: 'Þú andar hratt og djúpt af ásettu ráði. Hvað gerist við CO₂ í blóðinu?', o: ['Það lækkar', 'Það hækkar', 'Það stendur í stað'], takt: 32, dypt: 1900, t: 'Oföndun blæs koltvísýringnum úr blóðinu, en hann er helsti hvatinn til að anda við eðlilegar aðstæður. Þess vegna getur súrefnið klárast í köfun áður en koltvísýringurinn nær að kalla á nýjan andardrátt.', b: 'Gu 508, 512; 448', co2: 0.18 },
  { n: 'Þú færð hita', q: 'Líkamshitinn hækkar. Hvað gerir öndunin?', o: ['Hún verður hraðari', 'Hún verður hægari', 'Hún stöðvast'], takt: 22, dypt: 600, t: 'Hiti eykur öndunartíðnina. Skyndilegur kuldi stöðvar hana hins vegar um stund.', b: '448', co2: 0.45 },
  { n: 'Verkjastingur', q: 'Þú færð skyndilegan og sáran verk. Hvað gerist fyrst?', o: ['Öndunin stöðvast stutta stund', 'Öndunin verður hraðari', 'Ekkert'], takt: 18, dypt: 600, halda: true, t: 'Skyndilegur verkur stöðvar öndun stutt. Langvarandi verkur í líkamanum eykur hana.', b: '448', co2: 0.5 },
]
const BR: Horn = { fra: [0.4, 3.5, 14.5], a: [0, 3.35, 0] }, ST: Horn = { fra: [1.4, 4.6, 16.5], a: [0, 4.3, 0] }, KL: Horn = { fra: [0, 0.6, 13], a: [0, 0.4, 0] }, VE: Horn = { fra: [0.4, 0.4, 12.5], a: [0, -0.7, 0] }

export default function Ondun({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('vegir'), [i, setI] = useState(0), [svar, setSvar] = useState(''), [rangt, setRangt] = useState<string[]>([])
  const [, tik] = useState(0), [buid, setBuid] = useState({ inn: false, ut: false, gat: false }), [gat, setGat] = useState(false)
  const [vg, setVg] = useState<string>('barki'), [allir, setAllir] = useState(false), leikur = useNafnaleikur(VEGIR, { fjoldi: 9 })
  const [ast, setAst] = useState<Astand>('heil'), [vinna, setVinna] = useState(0.2), [st, setSt] = useState(0), [ss, setSs] = useState('')
  useEffect(() => { nullstilla(); setGat(false) }, [ham])
  useEffect(() => { const id = setInterval(() => { tik((n) => n + 1); setBuid((b) => { const n = { inn: b.inn || AND.V > 5650, ut: b.ut || AND.V < 1300, gat: b.gat || AND.gat > 0 }; return n.inn === b.inn && n.ut === b.ut && n.gat === b.gat ? b : n }) }, 150); return () => clearInterval(id) }, [])
  const halda = (x: -1 | 1) => ({ onPointerDown: () => { AND.hvatt = x }, onPointerUp: () => { AND.hvatt = 0 }, onPointerLeave: () => { if (AND.hvatt === x) AND.hvatt = 0 }, onPointerCancel: () => { AND.hvatt = 0 }, onKeyDown: (e: React.KeyboardEvent) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); AND.hvatt = x } }, onKeyUp: () => { AND.hvatt = 0 }, onContextMenu: (e: React.MouseEvent) => e.preventDefault() })
  const P = blodrustr(), inn = AND.fl > 60, ut = AND.fl < -60
  const aBlad = (
    <><p className="talning">Þrýstingur í lungnablöðrum: {Math.round(P)} mmHg</p><h2>{gat ? 'Loftbrjóst' : inn ? 'Innöndun' : ut ? 'Útöndun' : 'Hvíld'}</h2>
      <p className="meginmal lagmark">{gat ? <>Loft komst inn í fleiðruholið og eyddi undirþrýstingnum sem hélt lunganu við brjóstvegginn. Teygjanleikinn dregur lungað þá saman þótt brjóstkassinn hreyfist. <H b="Gu 465, 466; Gr 167" /></> : inn ? <>Þindin dregst saman og sígur niður, og ytri millirifjavöðvar lyfta rifjunum. Þrýstingurinn í blöðrunum fellur örlítið undir loftþrýsting og dregur loft inn. <H b="Gu 465, 466" /></> : ut ? <>Þindin slakar á og teygjanleiki lungnanna og brjóstveggsins kreistir þau saman. Þrýstingurinn hækkar örlítið yfir loftþrýsting og ýtir loftinu út. <H b="Gu 465, 466, 468" /></> : <>Þrýstingurinn í lungnablöðrunum er jafn loftþrýstingi úti, svo ekkert loft er á ferð. <H b="Gu 466" /></>}</p>
      <div className="hormonatakkar"><button type="button" style={{ '--c': '#5cb8ff' } as React.CSSProperties} {...halda(1)}><b>Anda inn</b><span>Haltu inni</span></button><button type="button" style={{ '--c': '#e2934a' } as React.CSSProperties} {...halda(-1)}><b>Anda út</b><span>Haltu inni</span></button></div>
      <ul className="radir"><li className={buid.inn ? 'buid' : ''}>{buid.inn ? 'Lungun full: 3000 ml af viðbótarlofti' : 'Fylltu lungun alveg'}</li><li className={buid.ut ? 'buid' : ''}>{buid.ut ? 'Varaloftið búið. 1200 ml sitja alltaf eftir, loftleifin' : 'Tæmdu þau eins og þú getur'}</li></ul>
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
      {ast === 'vefur' ? <><h2>Innri öndun</h2><p className="meginmal">Í vefjaháræðunum kemur blóðið með um 95 mmHg hlutþrýsting súrefnis á móti 40 mmHg í millifrumuvökvanum, svo súrefnið flæðir inn í frumurnar. Koltvísýringur fer hina leiðina, úr 45 í 40 mmHg. <H b="Gu 496, 501" /></p>
        <div className="styrkur"><label>Vinna vöðvans<input type="range" min={0} max={1} step={0.01} value={vinna} onChange={(e) => setVinna(+e.target.value)} /></label></div><p className="meginmal">{vinna > 0.6 ? 'Þegar vöðvinn vinnur hækka hiti, sýra og koltvísýringur. Það hliðrar súrefnisferli blóðrauðans til hægri (Bohr-áhrif) svo hann sleppir mun meira súrefni á réttum stað.' : 'Í hvíld losnar aðeins lítill hluti súrefnisins af blóðrauðanum og afgangurinn er varasjóður.'} <H b="Gu 499, 500" /></p>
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
