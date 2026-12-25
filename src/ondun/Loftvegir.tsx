import { Suspense, useEffect, useMemo, useState } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Brjost, Klasi, nullstilla } from './Senur'
import { Endinn, Tred, VEGIR, Veggur } from './Vegir'

const FERD: { t: string; q: string; o: string[]; x: string; b: string; horn: Horn }[] = [
  { t: 'Nef', q: 'Hvað gerir nefið við loftið?', o: ['Hitar það, rakar og síar', 'Bætir í það súrefni', 'Fjarlægir koltvísýring'], x: 'Hár við nasirnar grípa stórar agnir, en loftið þyrlast um nefskeljarnar og skilur smærra ryk eftir í slíminu. Á leiðinni hitnar það nær líkamshita og mettar sig af raka áður en það nær í barkann.', b: 'Gu 474', horn: { fra: [3.2, 6.6, 3.4], a: [0, 6.2, 0.6] } },
  { t: 'Kok', q: 'Hvaða hluti koksins er aðeins fyrir loft?', o: ['Nefkok', 'Munnkok', 'Barkakýliskok'], x: 'Úr nefholinu fer loftið beint inn í nefkokið, sem gómfillan getur lokað af þegar þú kyngir. Neðar, í munnkoki og barkakýliskoki, deila loft og matur sömu leið.', b: 'Gr 1040, 1041', horn: { fra: [3, 6.1, 2.2], a: [0, 5.9, 0.3] } },
  { t: 'Barkakýli', q: 'Hvað lokar barkakýlinu þegar þú kyngir?', o: ['Speldið', 'Raddböndin', 'Þindin'], x: 'Inngangur barkakýlisins lokast þegar speldið leggst niður yfir hann við kyngingu. Neðar í rýminu liggja raddböndin, sem eru opin í rólegri öndun en dragast saman og titra þegar þú talar.', b: 'Gu 474; Gr 1059', horn: { fra: [1.4, 5.9, 2.4], a: [0, 5.55, 0.15] } },
  { t: 'Barki', q: 'Hvað kemur í veg fyrir að barkinn falli saman?', o: ['C-laga brjóskskeifur', 'Beinhringir', 'Undirþrýstingur'], x: 'Brjóskskeifurnar ná nær allan hringinn en eru opnar að aftan, þar sem sléttur vöðvi snýr að vélindanu. Bifhár í slímhúðinni sópa slími og föngnum ögnum stöðugt upp á við í kok.', b: 'Gu 472, 473; Gr 172', horn: { fra: [1.6, 5.1, 3], a: [0.05, 4.8, 0] } },
  { t: 'Berkjur', q: 'Hve margar blaðberkjur fara í hægra lungað?', o: ['Þrjár', 'Tvær', 'Fimm'], x: 'Barkinn klofnar í tvær aðalberkjur og síðan fer ein blaðberkja í hvert lungnablað: þrjár til hægri en tvær til vinstri, því hjartað tekur pláss vinstra megin og vinstra lungað er minna.', b: 'Gr 167, 170, 171, 173', horn: { fra: [-0.4, 4.3, 4.2], a: [-0.25, 3.9, 0] } },
  { t: 'Berklingar', q: 'Hvers vegna geta berklingar lokast í astmakasti?', o: ['Þeir hafa sléttan vöðva en ekkert brjósk', 'Þeir fyllast af blóði', 'Brjóskið bólgnar'], x: 'Í berklingunum er brjóskið alveg horfið og veggurinn er nær eingöngu sléttur vöðvi. Þegar bólga, slím og vöðvakrampi koma saman þrengist loftvegurinn skarpt, sérstaklega við útöndun.', b: 'Gu 472, 473, 520; Gr 173', horn: { fra: [-1.6, 3.3, 3], a: [-0.95, 3.15, -0.15] } },
  { t: 'Lungnablöðrur', q: 'Hvers vegna gengur loftskiptunum svona vel hér?', o: ['Yfirborðið er mikið og veggurinn örþunnur', 'Veggurinn er þykkur og sterkur', 'Bifhárin dæla súrefni'], x: 'Um 300 milljónir lungnablaðra breiða úr sér á um 70 fermetrum, en öndunarhimnan á milli lofts og blóðs er að meðaltali aðeins 0,6 míkrómetrar að þykkt.', b: 'Gu 489, 490', horn: { fra: [0, 0.6, 13], a: [0, 0.4, 0] } },
]
const KL: Horn = { fra: [0, 0.6, 13], a: [0, 0.4, 0] }
type Syn = 'vegir' | 'ferd'

export default function Loftvegir({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['vegir', 'ferd'] as const, 'vegir')), [i, setI] = useState(0), [svar, setSvar] = useState(''), [rangt, setRangt] = useState<string[]>([])
  const [vg, setVg] = useState('barki'), [allir, setAllir] = useState(false), leikur = useNafnaleikur(VEGIR, { fjoldi: 9 })
  useEffect(() => { nullstilla() }, [syn])
  const F = FERD[i], fRett = !!F && svar === F.o[0], fk = useMemo(() => (F ? [...F.o].map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1]) : []), [i])
  const fBlad = !F ? <><h2>Súrefnið er komið í blóðið</h2><Mal>Leiðin er: nef, kok, barkakýli, barki, berkjur, berklingar og lungnablöðrur.</Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setI(0); setSvar(''); setRangt([]) }}>Aftur</button><button type="button" onClick={() => ramma.onHam('skipti')}>Skoða loftskiptin</button></div></> : (
    <><p className="talning">{F.t}, {i + 1} / {FERD.length}</p><h2>{F.q}</h2><div className="valkostir">{fk.map((x) => <button key={x} type="button" disabled={rangt.includes(x)} className={fRett && x === F.o[0] ? 'svar-rett' : rangt.includes(x) ? 'svar-rangt' : ''} onClick={() => { if (fRett) return; setSvar(x); if (x !== F.o[0]) setRangt([...rangt, x]) }}>{x}</button>)}</div>
      {svar && !fRett && <p className="domur rangt">Ekki þetta. Reyndu aftur.</p>}{fRett && <><Mal>{F.x} <H b={F.b} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setI(i + 1); setSvar(''); setRangt([]) }}>Áfram</button></div></>}</>
  )
  const V = VEGIR.find((x) => x.id === (leikur.virkt ? leikur.nu : vg)) ?? VEGIR[0], vi = VEGIR.indexOf(V)
  const vBlad = leikur.virkt ? leikur.blad : (
    <><h2>{V.n}</h2><Mal>{V.x} <H b={V.b} /></Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => { setAllir(false); leikur.byrja() }}>Nafnaleikur</button><button type="button" onClick={() => setVg(VEGIR[(vi + 1) % VEGIR.length].id)}>Dýpra</button></div>
      <ol className="skrefalisti">{VEGIR.map((x, k) => <li key={x.id}>{(k === 0 || x.hluti !== VEGIR[k - 1].hluti) && <div className="fyrirsogn">{x.hluti}{k ? ', loftskipti' : ', engin loftskipti'}</div>}<button type="button" aria-current={x.id === V.id} onClick={() => { setVg(x.id); setAllir(false) }}>{x.n}</button></li>)}</ol></>
  )
  const vVelja = (id: string) => { if (leikur.virkt) leikur.smella(id); else { setVg(id); setAllir(false) } }
  return (
    <Leiksvid {...ramma} lykill={syn + (syn === 'vegir' ? leikur.lykill || V.id : i)} blad={<>{!leikur.virkt && <Takkar merki="Sýn" kostir={[['vegir', 'Greinarnar'], ['ferd', 'Fylgja loftinu']]} gildi={syn} velja={setSyn} />}{syn === 'vegir' ? vBlad : fBlad}</>} stillingar={syn === 'vegir' && !leikur.virkt ? <div className="hliddalkur"><Veggur v={V} /><button type="button" aria-pressed={allir} onClick={() => setAllir(!allir)}>Sýna öll nöfn</button></div> : undefined}>
      {syn === 'vegir' ? <Strigi key={V.stort ? 'v1' : 'v2'} horn={leikur.virkt || allir ? (V.stort ? { fra: [0.8, 4.3, 6.4], a: [0, 3.95, 0] } : { fra: [0.8, 2, 15.5], a: [0.1, 1.9, 0] }) : V.horn} hlidrun={0.08} min={1.2} max={24} ljomi={0.3} lysing={V.stort ? 'Berkjutréð í lungunum' : 'Endaberklingur og lungnablöðrur, mikið stækkað'}><Suspense fallback={null}>{V.stort ? <Tred valid={leikur.virkt ? leikur.lyst : V.id} allir={allir && !leikur.virkt} nofn={!leikur.virkt || leikur.nofn} onVelja={vVelja} /> : <Endinn valid={leikur.virkt ? leikur.lyst : V.id} allir={allir && !leikur.virkt} nofn={!leikur.virkt || leikur.nofn} onVelja={vVelja} />}</Suspense></Strigi>
        : i >= 6 ? <Strigi key="k" horn={KL} hlidrun={0.12} ljomi={0.35} lysing="Berklingur og lungnablöðrur"><Klasi a="heil" /></Strigi>
          : <Strigi key="b" horn={F.horn} hlidrun={0.12} ljomi={0.3} lysing="Leið loftsins niður í lungun"><Suspense fallback={null}><Brjost rif={0.1} lunga={0.3} stod={Math.min(i, 5)} skinn /></Suspense></Strigi>}
    </Leiksvid>
  )
}
