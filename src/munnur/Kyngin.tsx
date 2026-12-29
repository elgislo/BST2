import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Fljot } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { elta, nyStada, type Stada } from './hreyfing'
import { MJO, Snid, stadur } from './Likon'
import { Loft, NEFLEID } from './Loft'
import { HORN } from './Snidid'

type T5 = [number, number][]
interface Lykill { s: Stada; /** bitinn: [z, y, hálf breidd, hálf hæð, halli] */ b: [number, number, number, number, number] }
const st = (tunga: T5, x: Partial<Stada> = {}): Stada => ({ ...nyStada(), tunga, ...x })
const UPP: Partial<Stada> = { gomur: [-6.4, 9] }
/** Lykilrammar kyngingarinnar. Bilið á milli þeirra er eitt skref. */
const LYKLAR: Lykill[] = [
  { s: st([[0, 0], [0, 0], [0, -2.5], [0, -2], [0, 0]]), b: [63, -39.5, 9, 4, 0] },
  { s: st([[0, 0], [0, -2], [0, -1], [1, 8.5], [4, 9]]), b: [50, -38.5, 8, 4.2, 0.05] },
  { s: st([[1, 0], [0, -3], [0, 6], [0, 9], [4, 9]], UPP), b: [36, -43, 7, 5.4, 0.7] },
  { s: st([[2, 0], [0, 3], [0, 8], [0, 9], [4, 9]], { ...UPP, bark: [4.5, 14], lok: 0.55, radd: 1 }), b: [23.5, -56, 5.4, 7.5, 0.1] },
  { s: st([[-11, -2], [-4, 5], [0, 8], [0, 9], [3, 8]], { ...UPP, bark: [5, 15], lok: 1, radd: 1, kok: [-54, 10], velinda: 4 }), b: [12.6, -82, 3.8, 10, -0.04] },
  { s: st([[-9, -2], [-3, 3], [0, 6], [0, 7], [2, 5]], { gomur: [-6, 8.4], bark: [5, 15], lok: 1, radd: 1, kok: [-86, 9], velinda: 6 }), b: [9.2, -108, 3.4, 12, -0.08] },
  { s: st([[-2, 0], [0, 1], [0, 2], [0, 2], [0, 1]], { gomur: [-2, 3], bark: [2, 5], lok: 0.35, radd: 0.5, kok: [-112, 4], velinda: 5 }), b: [4, -134, 3.2, 12, -0.13] },
  { s: st([[0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]), b: [-1, -162, 3, 9, -0.13] },
]
const bl = (a: number, b: number, k: number) => a + (b - a) * k
function milli(t: number): Lykill {
  const i = Math.min(LYKLAR.length - 2, Math.floor(t)), k = t - i, A = LYKLAR[i], B = LYKLAR[i + 1], v = (a: number[], b: number[]) => a.map((x, j) => bl(x, b[j], k))
  return { s: { tunga: A.s.tunga.map((x, j) => v(x, B.s.tunga[j]) as [number, number]), gomur: v(A.s.gomur, B.s.gomur) as [number, number], kok: (A.s.kok[1] < 0.1 ? [B.s.kok[0], bl(0, B.s.kok[1], k)] : B.s.kok[1] < 0.1 ? [A.s.kok[0], bl(A.s.kok[1], 0, k)] : v(A.s.kok, B.s.kok)) as [number, number], bark: v(A.s.bark, B.s.bark) as [number, number], lok: bl(A.s.lok, B.s.lok, k), radd: bl(A.s.radd, B.s.radd, k), kjalki: 0, varir: [0, 0, 0], velinda: bl(A.s.velinda, B.s.velinda, k) }, b: v(A.b, B.b) as Lykill['b'] }
}
type Vandi = 'ekkert' | 'gomur' | 'bond'
interface Gangur { t: number; mark: number }
const NEFUPP: [number, number][] = [[34, -47], [22, -42], [18, -29], [28, -18], [48, -14], [76, -16], [100, -26], [111, -36], [114, -50]], BARKLEID: [number, number][] = [[24, -66], [18, -82], [22, -92], [24.5, -101], [24, -112], [18, -134], [12, -158]]
function Bitinn({ g, vandi }: { g: MutableRefObject<Gangur>; vandi: Vandi }) {
  const r = useRef<THREE.Mesh>(null), geo = useMemo(() => { const x = new THREE.IcosahedronGeometry(1, 16), P = x.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const k = 1 + 0.07 * Math.sin(v.x * 7 + 1) * Math.sin(v.y * 6) + 0.05 * Math.sin(v.z * 9); P.setXYZ(i, v.x * k, v.y * k, v.z * k) } x.computeVertexNormals(); return x }, [])
  useFrame(() => { const m = r.current; if (!m) return; const [z, y, rz, ry, h] = milli(g.current.t).b, k = vandi === 'ekkert' || g.current.t < 2 ? 1 : 0.8; m.position.set(...stadur(z, y, -2)); m.rotation.x = h; m.scale.set(0.62 * k, (ry / 10) * k, (rz / 10) * k); m.visible = g.current.t < 6.95 })
  return <mesh ref={r} geometry={geo} raycast={() => null}><meshPhysicalMaterial color="#e8b45a" roughness={0.55} clearcoat={0.6} envMapIntensity={0.4} /></mesh>
}
function Stjorn({ g, s, vandi, setSkref }: { g: MutableRefObject<Gangur>; s: MutableRefObject<Stada>; vandi: Vandi; setSkref: (n: number) => void }) {
  const sid = useRef(-1)
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), x = g.current; if (x.t < x.mark) x.t = Math.min(x.mark, x.t + dt * 0.85)
    const m = milli(x.t).s; if (vandi === 'gomur') m.gomur = [0, 0]; if (vandi === 'bond') { m.radd = 0; m.lok *= 0.12; m.bark = [m.bark[0] * 0.3, m.bark[1] * 0.3] }
    elta(s.current, m, Math.min(1, dt * 14)); s.current.kok[0] = m.kok[0]
    const n = x.t < 0.4 ? 0 : x.t < 1.6 ? 1 : x.t < 2.55 ? 2 : x.t < 3.5 ? 3 : x.t < 4.8 ? 4 : 5; if (n !== sid.current) { sid.current = n; setSkref(n) }
  })
  return null
}
const MARK = [0, 1.3, 2.2, 3.1, 4.3, 6]
const SKREF: { h: string; x: ReactNode; m?: [string, number, number, number] }[] = [
  { h: 'Bitinn er tilbúinn', x: <>Tennur og munnvatn hafa gert matinn að mjúkum bita á tungunni. Kokið er opið og þú andar. <H b="Gu 763; Gr 1048" /></>, m: ['Biti', 63, -36, -60] },
  { h: 'Tungan ýtir bitanum aftur', x: <>Þetta er eina skrefið sem þú stýrir. Tungubroddurinn þrýstir upp í góminn og bitinn rennur aftur í kok. <H b="Gu 763" /></>, m: ['Tungubroddur', 86, -44, -70] },
  { h: 'Mjúki gómurinn lokar upp í nefið', x: <>Bitinn snertir viðkvæmt svæði við gómbogana. Heilastofninn tekur við og héðan í frá gerist allt ósjálfrátt. <H b="Gu 764" /></>, m: ['Mjúki gómur', 22, -24, 70] },
  { h: 'Barkakýlið lyftist og lokast', x: <>Raddböndin klemmast saman, barkakýlið fer upp og fram og lokið sveiflast yfir. Raddböndin skipta mestu, lokið hjálpar til. Öndun stöðvast. <H b="Gu 764, 765; Gr 1065" /></>, m: ['Barkakýlislok', 26, -82, -80] },
  { h: 'Kokið kreistir', x: <>Vöðvarnir í kokveggnum dragast saman, efst fyrst og svo niður. Hringvöðvinn efst í vélindanu slaknar og færslan á barkakýlinu togar það opið. <H b="Gu 764" /></>, m: ['Kokvöðvar kreista', 10, -58, 70] },
  { h: 'Vélindað tekur við', x: <>Allt opnast aftur og þú andar. Bylgjan nær niður í maga á 8 til 10 sekúndum en þyngdaraflið flýtir fyrir ef þú situr upprétt(ur). <H b="Gu 765" /></>, m: ['Vélinda', 5, -124, 80] },
]
export default function Kyngin({ ramma }: { ramma: Rammi }) {
  const [skref, setSkref] = useState(0), [vandi, setV] = useState<Vandi>('ekkert'), s = useRef(nyStada()), g = useRef<Gangur>({ t: 0, mark: 0 }), S = SKREF[skref]
  const fara = (n: number) => { if (MARK[n] < g.current.t || n === 0) g.current.t = Math.max(0, MARK[n] - 0.7); g.current.mark = MARK[n] }
  const haetta = vandi !== 'ekkert' && skref >= (vandi === 'gomur' ? 2 : 3), m = S.m!
  return <Leiksvid {...ramma} lykill={`${skref}${vandi}`} blad={<>{vandi === 'ekkert' && <Mal className="smatt">Matur og loft fara um sama kokið. Á innan við tveimur sekúndum þarf að loka upp í nef og niður í barka, svo bitinn eigi aðeins eina leið. <H b="Gu 763, 764" /></Mal>}<p className="talning">{skref} / 5</p>
    <h2>{vandi === 'gomur' ? 'Hvað ef gómurinn lokast ekki?' : vandi === 'bond' ? 'Hvað ef barkinn lokast ekki?' : S.h}</h2>
    <Mal>{haetta ? vandi === 'gomur' ? <>Ef taugarnar í góminn bila lokast ekki á milli koks og nefs. Þá kemur matur og drykkur upp í nefið. <H b="Gu 799" /></> : <>Ef raddböndin lokast ekki eða barkakýlið lyftist ekki lendir matur í barkanum og jafnvel lungunum. Þetta getur gerst við lömun eða djúpa svæfingu. <H b="Gu 764, 799" /></> : S.x}</Mal>
    <div className="takkar">{vandi === 'ekkert' ? <button type="button" className="adal" onClick={() => fara((skref + 1) % 6)}>{skref === 5 ? 'Byrja aftur' : 'Næsta skref'}</button> : <button type="button" className="adal" onClick={() => { setV('ekkert'); setSkref(0); g.current = { t: 0, mark: 0 } }}>Til baka í skrefin</button>}<button type="button" onClick={() => { g.current = { t: 0, mark: 7 } }}>{vandi === 'ekkert' ? 'Kyngja í einu' : 'Kyngja aftur'}</button></div>
    <div className="takkar">{([['gomur', 'Hvað ef gómurinn lokast ekki?'], ['bond', 'Hvað ef barkinn lokast ekki?']] as const).filter(([x]) => x !== vandi).map(([x, t]) => <button key={x} type="button" onClick={() => { setV(x); g.current = { t: 0, mark: 7 } }}>{t}</button>)}</div>
    <Mal className="smatt">Hér er hægt á ferðinni. Fjórar heilataugar bera boðin til vöðvanna: V, IX, X og XII. <H b="Gu 764" /></Mal></>}>
    <Strigi horn={HORN} hlidrun={0.145} min={7} max={90} ljomi={0.2} lysing="Biti fer úr munni gegnum kok niður í vélinda"><Suspense fallback={null}>
      <Stjorn g={g} s={s} vandi={vandi} setSkref={setSkref} /><Snid s={s} />
      <Bitinn g={g} vandi={vandi} />
      <Loft leid={NEFLEID} hradi={(t) => (g.current.t > 1.7 && g.current.t < 6 ? 0 : 0.34 * Math.sin(t * 1.5))} magn={() => (g.current.t > 1.7 && g.current.t < 5.8 ? 0 : 1)} n={90} />
      <Fljot leid={NEFUPP.map(([z, y]) => stadur(z, y, -3))} n={46} litur="#e8b45a" magn={() => (vandi === 'gomur' && g.current.t > 2 ? 1 : 0)} r={0.1} hradi={0.32} dreif={0.16} ljos={0.2} />
      <Fljot leid={BARKLEID.map(([z, y]) => stadur(z, y, -3))} n={46} litur="#e8b45a" magn={() => (vandi === 'bond' && g.current.t > 3 ? 1 : 0)} r={0.1} hradi={0.32} dreif={0.16} ljos={0.2} />
      {!haetta && <Merki key={skref} position={stadur(m[1], m[2], 4)} hlid={MJO ? Math.sign(m[3]) * 26 : m[3]} texti={m[0]} flokkur="lina" />}
      {haetta && <Merki key={vandi} position={vandi === 'gomur' ? stadur(60, -13, 4) : stadur(23, -122, 4)} hlid={-80} texti={vandi === 'gomur' ? 'Matur í nefholi' : 'Matur í barka'} flokkur="lina" />}
    </Suspense></Strigi>
  </Leiksvid>
}
