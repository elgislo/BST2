import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { BLODIN, GEIRAR, type Hlid } from './geirar'
import { Aedar, Berkjuhelft, Berkjur, Blodin, Geirarnir, Hjarta, IFleidru } from './Likon'

const SYNIR = [['blod', 'Blöðin'], ['geirar', 'Geirarnir'], ['rot', 'Lungaportið'], ['fleidra', 'Fleiðran']] as const
type Syn = (typeof SYNIR)[number][0]
const HORN: Record<Syn, Horn> = { blod: { fra: [0.5, 4.15, 7.4], a: [0, 3.9, 0.1] }, geirar: { fra: [0.7, 4.15, 7.8], a: [0, 3.9, 0.1] }, rot: { fra: [0.2, 4, 5.4], a: [0, 3.9, 0] }, fleidra: { fra: [0.6, 3.9, 8.2], a: [0, 3.7, 0.1] } }

/** Lunganu snúið svo hliðin sem veit að hjartanu sjáist. */
function Innhlid({ hlid, children }: { hlid: Hlid; children: ReactNode }) {
  const r = useRef<THREE.Group>(null), s = hlid === 'H' ? -1 : 1
  useFrame((_, dt) => { if (r.current) r.current.rotation.y += (s * 1.42 - r.current.rotation.y) * Math.min(1, dt * 3) })
  return <group position={[0, 0, 0]}><group ref={r}><group position={[-s * 0.62, 0, 0]}>{children}</group></group></group>
}
const ROTNOFN: Record<Hlid, { id: string; p: [number, number, number]; texti: string; hl: number }[]> = {
  H: [{ id: 'berkja', p: [-0.06, 4.4, -0.1], texti: 'Aðalberkja', hl: 110 }, { id: 'slag', p: [-0.04, 4.34, 0.3], texti: 'Lungnaslagæð', hl: -110 }, { id: 'blaa', p: [-0.16, 3.97, 0.1], texti: 'Lungnabláæðar', hl: -110 }],
  V: [{ id: 'berkja', p: [0.06, 4.36, -0.1], texti: 'Aðalberkja', hl: -110 }, { id: 'slag', p: [0.12, 4.34, 0.36], texti: 'Lungnaslagæð', hl: 110 }, { id: 'blaa', p: [0.22, 4.03, 0.03], texti: 'Lungnabláæðar', hl: 110 }],
}
const ROTX: Record<string, [string, ReactNode]> = {
  berkja: ['Aðalberkjan', <>Hún liggur aftast í lungaportinu. Hægra megin er hún víðari og brattari en vinstra megin. <H b="Gr 169, 172, 173" /></>],
  slag: ['Lungnaslagæðin', <>Hún kemur með súrefnissnautt blóð frá hægra hvolfi hjartans. Þess vegna er hún blá hér. <H b="Gr 167, 169" /></>],
  blaa: ['Lungnabláæðarnar', <>Tvær úr hvoru lunga. Þær skila súrefnisríku blóði í vinstri gátt og liggja neðst í hliðinu. <H b="Gr 167, 169" /></>],
}

function Rif() { const g = useNet('ondun'), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8c8ac', roughness: 0.6, transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide }), []); return <mesh geometry={g.rif} material={m} renderOrder={7} raycast={() => null} /> }

export default function Lungun({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn0] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'blod')), [bl, setBl] = useState('lungaHE'), [sundur, setSundur] = useState(0), [g, setG] = useState('H1'), [tek, setTek] = useState<string[]>([]), [gs, setGs] = useState(0.35), [hlid, setHlid] = useState<Hlid>('H'), [r, setR] = useState('berkja'), [and, setAnd] = useState(0.15), [him, setHim] = useState<'idra' | 'vegg' | null>(null)
  const setSyn = (x: Syn) => { setSyn0(x); leikur.haetta(); setTek([]) }
  const leikur = useNafnaleikur(BLODIN, { fjoldi: 5 }), B = BLODIN.find((x) => x.id === bl)!, G = GEIRAR.find((x) => x.id === g)!, tekinn = tek.includes(g)
  const T: Record<Syn, ReactNode> = {
    blod: leikur.virkt ? leikur.blad : <><h2>{B.n}</h2><Mal>{B.x} <H b={B.b} /></Mal><Sledi n="Draga blöðin í sundur" v={sundur} set={setSundur} /><div className="takkar"><button type="button" className="adal" onClick={() => leikur.byrja()}>Nafnaleikur</button></div>
      <Mal className="smatt">Blöðin eru aðskilin nær alla leið inn að lungaporti og renna hvert við annað þegar þú andar. Vinstra lungað er minna því hjartað þarf pláss. <H b="Gr 167, 169" /></Mal></>,
    geirar: <><p className="talning">Geiri {G.nr}, {BLODIN.find((x) => x.id === G.blad)!.n.toLowerCase()}</p><h2>{tekinn ? 'Geirinn er farinn, hinir virka áfram' : G.n}</h2><Mal>{tekinn ? <>Geiri er minnsti hluti lungans sem skurðlæknir getur fjarlægt án þess að skaða það sem er við hliðina. <H b="Gr 173" /></> : <>Hver geiri er eins og keila með toppinn inn að lungaportinu. Hann hefur sína eigin geiraberkju og sína eigin slagæðargrein. <H b="Gr 173" /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => setTek(tekinn ? tek.filter((x) => x !== g) : [...tek, g])}>{tekinn ? 'Setja geirann aftur' : 'Taka geirann'}</button></div><Sledi n="Draga geirana í sundur" v={gs} set={setGs} />
      <Mal className="smatt">Geirarnir eru tíu í hvoru lunga, en vinstra megin renna sumir saman. Mörkin hér eru reiknuð út frá berkjunum í líkaninu. <H b="Gr 173" /></Mal></>,
    rot: <><Takkar merki="Hvort lungað" kostir={[['H', 'Hægra lunga'], ['V', 'Vinstra lunga']]} gildi={hlid} velja={setHlid} /><h2>{ROTX[r][0]}</h2><Mal>{ROTX[r][1]}</Mal><Takkar merki="Hluti" kostir={[['berkja', 'Berkja'], ['slag', 'Slagæð'], ['blaa', 'Bláæðar']]} gildi={r} velja={setR} />
      <Mal className="smatt">Hér snýr sú hlið að þér sem liggur annars að hjartanu. Allt sem fer inn og út úr lunganu fer um þetta eina hlið, líka taugar og sogæðar. <H b="Gr 167, 169" /></Mal></>,
    fleidra: <><h2>{him === 'vegg' ? 'Veggfleiðran' : him === 'idra' ? 'Iðrafleiðran' : and > 0.6 ? 'Lungun fylla kimana' : 'Tvær himnur og örþunnur vökvi'}</h2><Mal>{him === 'vegg' ? <>Hún klæðir brjóstvegginn, þindina og miðmætið. Bláa skelin hér er hún. <H b="Gr 166; 435" /></> : him === 'idra' ? <>Hún er föst við yfirborð lungans og fylgir því niður í skorurnar. Hún er nær sársaukalaus. <H b="Gr 166" /></> : and > 0.6 ? <>Í djúpri innöndun renna lungun niður í rýmið við þindina. Í rólegri öndun gera þau það ekki. <H b="Gr 166, 167" /></> : <>Á milli himnanna eru aðeins nokkrir millilítrar af vökva. Hann heldur lunganu við vegginn en leyfir því samt að renna. <H b="Gu 465, 466, 483" /></>}</Mal>
      <Sledi n="Andardráttur" v={and} set={(v) => { setAnd(v); setHim(null) }} gildi={and < 0.3 ? 'útöndun' : and < 0.6 ? 'róleg innöndun' : 'djúp innöndun'} /><Takkar merki="Himna" kostir={[['vegg', 'Veggfleiðra'], ['idra', 'Iðrafleiðra']]} gildi={him} velja={(v) => setHim(him === v ? null : v)} />
      <Mal className="smatt">Kiminn við þindina er dýpstur í útöndun. Þar safnast vökvi fyrst ef hann myndast og þaðan er hann tekinn með nál. <H b="Gr 166, 167" /></Mal></>,
  }
  const nofn = syn === 'blod' && (!leikur.virkt || leikur.nofn) ? (leikur.virkt ? BLODIN.filter((x) => x.id === leikur.lyst) : BLODIN) : []
  return <Leiksvid {...ramma} lykill={`${syn}${leikur.lykill}${syn === 'blod' ? bl : syn === 'geirar' ? g + tekinn : syn === 'rot' ? hlid + r : him ?? ''}`} blad={<>{!leikur.virkt && <Takkar merki="Hluti" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />}{T[syn]}</>}>
    <Strigi key={syn === 'rot' ? 'rot' : 'fram'} horn={HORN[syn]} hlidrun={0.12} min={2} max={22} ljomi={0.25} lysing={SYNIR.find((x) => x[0] === syn)![1]}><Suspense fallback={null}>
      {syn === 'blod' && <><Blodin valid={leikur.virkt ? leikur.lyst : sundur > 0.02 ? bl : bl} sundur={leikur.virkt ? 0.35 : sundur} onVelja={(id) => (leikur.virkt ? leikur.smella(id) : setBl(id))} /><Berkjur smaar={false} /><Hjarta />{nofn.length > 0 && <Nofn listi={nofn.map((x) => ({ id: x.id, p: x.nafn.map((v, i) => v + x.stad[i] * (leikur.virkt ? 0.35 : sundur)) as [number, number, number], texti: x.n, hlid: x.hlid === 'H' ? -1 : 1, bent: x.id === (leikur.virkt ? leikur.lyst : bl) }))} onSmell={leikur.virkt ? undefined : setBl} />}</>}
      {syn === 'geirar' && <><Geirarnir valid={g} sundur={gs} tekinn={tek} onVelja={setG} /><Berkjur />{!tekinn && <Merki key={g} position={G.m.map((v, i) => v + (v - (i ? (i === 1 ? 3.95 : 0) : G.hlid === 'H' ? -0.3 : 0.36)) * gs * 0.75 + (i === 2 ? 0.25 : 0)) as [number, number, number]} hlid={G.hlid === 'H' ? -90 : 90} texti={G.n} flokkur="lina fremst" />}</>}
      {syn === 'rot' && <Innhlid key={hlid} hlid={hlid}><Blodin hlid={hlid} /><Berkjuhelft hlid={hlid} /><Aedar hlid={hlid} stofn={false}  />{ROTNOFN[hlid].map((x) => <Merki key={x.id} position={x.p} hlid={x.hl} texti={x.texti} flokkur={`lina ${x.id === r ? 'fremst' : ''}`} onSmell={() => setR(x.id)} />)}</Innhlid>}
      {syn === 'fleidra' && <><IFleidru b={() => and} valid={him} onVelja={(id) => setHim(id as 'idra')} /><Berkjur smaar={false} /><Hjarta /><Rif />{!MJO && <><Merki position={[-1.05, 2.95, 0.35]} hlid={-90} texti="Kimi við þindina" flokkur="lina" /><Merki position={[1.02, 4.4, 0.5]} hlid={80} texti="Fleiðruhol" flokkur="lina" /></>}</>}
    </Suspense></Strigi>
  </Leiksvid>
}
