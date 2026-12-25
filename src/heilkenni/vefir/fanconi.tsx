import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { AMINO, BIKAR, FOSFAT, NA, Nyrungi, SYKUR, type Efni } from '../Pipla'
import { Mott, Rammi, S } from '../Rammi'

const ALLT = [SYKUR, AMINO, FOSFAT, BIKAR]
export const Piplan = ({ v }: Senueigindi) => <Nyrungi merkt="nar" lykill={v} efni={ALLT.map((c) => ({ c, h: 'nar', tap: v ? 0.75 : 0.02, n: 34 } as Efni))} merki={v ? 'Efnin enda í þvaginu' : 'Efnin fara aftur í blóðið'} />
export const Efnin = ({ v }: Senueigindi) => <Nyrungi merkt="nar" lykill={v} efni={[{ c: ALLT[v], h: 'nar', tap: 0.75, n: 90 }]} merki={['Glúkósi í þvagi', 'Amínósýrur í þvagi', 'Fosfat í þvagi', 'Bíkarbónat í þvagi'][v]} />

/** Röð af frumum úr bugapíplu nær með burstajaðri og hvatberum. */
const FX = [-2.4, -1.2, 0, 1.2, 2.4], EITUR = '#a8c040'
function Frumurod({ skadi, eitur, kafna = 0, merki, lykill }: { skadi: number; eitur: number; kafna?: number; merki: string; lykill: number }) {
  const sk = useMjukt(skadi, 0.7), ka = useMjukt(kafna, 0.7), ei = useMjukt(eitur, 1), upp = (i: number) => slembi(i, 1) > sk.current * 0.85
  return <Rammi y={0.35} snu={[0.14, -0.2, 0]}>
    {FX.map((x) => <group key={x} position={[x, -0.35, 0]}><mesh renderOrder={4} raycast={() => null}><boxGeometry args={[1.12, 2, 1.1]} /><meshPhysicalMaterial color="#b07a80" transparent opacity={0.3} depthWrite={false} roughness={0.5} /></mesh><mesh position={[0, -0.45, -0.1]} raycast={() => null}><sphereGeometry args={[0.32, 32, 24]} /><Mott c="#5a4080" /></mesh></group>)}
    <Agnir n={240} litur="#b88a78" ljos={0.06} f={(i, t, o) => { const c = i % 5, a = Math.floor(i / 5), h = 1 - 0.7 * S(sk.current, slembi(i, 2) * 0.5, slembi(i, 2) * 0.5 + 0.5); o.position.set(FX[c] - 0.48 + (a % 12) * 0.087, 0.68 + 0.24 * h, -0.42 + Math.floor(a / 12) * 0.28); o.rotation.z = 0.06 * Math.sin(t * 1.5 + i); o.scale.set(1, h, 1) }}><capsuleGeometry args={[0.032, 0.42, 6, 8]} /></Agnir>
    <Agnir n={40} litur="#e08848" ljos={0} lita={(i, c) => { const k = S(ka.current, slembi(i, 3) * 0.5, slembi(i, 3) * 0.5 + 0.4); c.setRGB(0.75 - 0.5 * k, 0.33 - 0.1 * k, 0.12 + 0.12 * k) }} f={(i, t, o) => { const c = i % 5, a = Math.floor(i / 5); o.position.set(FX[c] + (a % 2 ? 0.3 : -0.3) + 0.04 * Math.sin(t + i), -1.05 + a * 0.2, 0.35); o.rotation.set(0, 0, 1.2 + i) }}><capsuleGeometry args={[0.075, 0.2, 8, 14]} /></Agnir>
    <Agnir n={72} litur="#fff" r={0.085} lita={(i, c) => { c.set(ALLT[i % 4]) }} f={(i, t, o) => { const u = (slembi(i, 4) + t * 0.09) % 1, inn = upp(i), c = FX[i % 5] + (slembi(i, 5) - 0.5) * 0.7; if (inn) { const a = S(u, 0.1, 0.35); o.position.set(c - (1 - a) * 1.2, 1.75 - 0.5 * a - S(u, 0.35, 0.95) * 3.5, 0.55) } else o.position.set(-3.4 + u * 6.8, 1.5 + slembi(i, 6) * 0.7, 0.4 * (slembi(i, 7) - 0.5)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={26} litur={EITUR} ljos={0.25} f={(i, t, o) => { if (slembi(i, 8) > ei.current) return false; const u = (slembi(i, 9) + t * 0.08) % 1; o.position.set(FX[i % 5] + (slembi(i, 10) - 0.5) * 0.8, -2 + S(u, 0, 0.6) * (1 + slembi(i, 11) * 0.8), 0.62); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }}><dodecahedronGeometry args={[0.1, 0]} /></Agnir>
    <Merki position={[-2.9, 2.45, 0]} texti="Pípla" flokkur="daufur" /><Merki position={[-2.9, -1.85, 0]} texti="Blóð" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.65, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Orsakir = ({ v }: Senueigindi) => <Frumurod skadi={1} eitur={v === 1 ? 1 : 0} kafna={v === 2 ? 1 : 0} lykill={v} merki={['Gen bilar og fruman nær ekki efnunum', 'Lyf eða eitur safnast í frumunum', 'Súrefni vantar'][v]} />

/** Leysikorn í frumu. safn: cystín safnast í kristalla. lyf: cysteamín kemur cystíninu út aðra leið. */
const KORN: [number, number, number][] = [[-1.55, 0.75, 0.2], [0.35, 1.05, 0.1], [1.65, 0.1, 0.3], [-0.55, -0.95, 0.3], [1.1, -1.15, 0]]
export function Leysikornin({ v }: Senueigindi) {
  const sa = useMjukt([0, 1, 0.35][v], 0.6), ly = useMjukt(v === 2 ? 1 : 0, 0.8), ut = useMjukt([1, 0, 0.8][v], 1)
  return <Rammi y={0.35} snu={[0.12, -0.2, 0]}>
    <mesh renderOrder={5} scale={[2.75, 2, 1.3]} raycast={() => null}><sphereGeometry args={[1, 64, 48]} /><meshPhysicalMaterial color="#a88098" transparent opacity={0.16} depthWrite={false} roughness={0.4} /></mesh>
    <mesh position={[-1.7, -0.45, -0.2]} raycast={() => null}><sphereGeometry args={[0.55, 40, 30]} /><Mott c="#5a4080" /></mesh>
    {KORN.map((p, i) => <mesh key={i} position={p} renderOrder={4} raycast={() => null}><sphereGeometry args={[0.52, 40, 30]} /><meshPhysicalMaterial color="#6a9ac0" transparent opacity={0.28} depthWrite={false} roughness={0.35} /></mesh>)}
    {/* Kristallar */}
    <Agnir n={60} litur="#d8d0e8" ljos={0.12} f={(i, t, o) => { const s = S(sa.current, slembi(i, 21) * 0.7, slembi(i, 21) * 0.7 + 0.3); if (s < 0.03) return false; const p = KORN[i % 5]; o.position.set(p[0] + (slembi(i, 22) - 0.5) * 0.6, p[1] + (slembi(i, 23) - 0.5) * 0.6, p[2] + (slembi(i, 24) - 0.5) * 0.5); o.rotation.set(i, i * 2 + t * 0.1, i * 3); o.scale.set(s, s * (0.8 + slembi(i, 25)), s) }}><cylinderGeometry args={[0.075, 0.075, 0.22, 6]} /></Agnir>
    {/* Cystín á leið út */}
    <Agnir n={40} litur="#e0c878" ljos={0.2} r={0.06} f={(i, t, o) => { if (slembi(i, 26) > ut.current) return false; const u = (slembi(i, 27) + t * 0.14) % 1, p = KORN[i % 5], w = slembi(i, 28) * 6.283, r = 0.15 + S(u, 0.2, 1) * 1.05; o.position.set(p[0] + Math.cos(w) * r, p[1] + Math.sin(w) * r, p[2] + 0.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Agnir n={22} litur="#d04a3c" ljos={0.2} f={(i, t, o) => { if (slembi(i, 29) > ly.current) return false; const p = KORN[i % 5], w = i * 2.4 + t * 0.4; o.position.set(p[0] + Math.cos(w) * 0.56, p[1] + Math.sin(w) * 0.56, p[2] + 0.2); o.rotation.set(t, i, 0) }}><icosahedronGeometry args={[0.085, 0]} /></Agnir>
    <Merki position={[1.65, 0.95, 0.4]} texti="Leysikorn" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={['Cystín kemst út', 'Kristallar safnast upp', 'Lyfið opnar aðra leið út'][v]} flokkur="fremst" />
  </Rammi>
}
export const Medferdin = ({ v }: Senueigindi) => v ? <Frumurod skadi={0.25} eitur={0} lykill={v} merki="Frumurnar geta náð sér" /> : <Nyrungi merkt="nar" lykill={v} efni={[{ c: FOSFAT, h: 'nar', tap: 0.75, n: 60 }, { c: BIKAR, h: 'nar', tap: 0.75, n: 60 }, { c: NA, h: 'nar', tap: 0.4, n: 40 }]} merki="Bætt er upp það sem tapast" />
export const Fjoldinn = (_: Senueigindi) => <Punktar n={1000} b={40} lit={1} c="#d8c8f0" merki="1 af 115.000 til 260.000" />
