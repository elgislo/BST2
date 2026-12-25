import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Helix, useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { Kjarni, lerp, OpinFruma } from './sameiginlegt/grunnur'

const LYF = '#a8e05a', IFN = '#ff7a6a', DNA = ['#5aa8ff', '#ffb45a'] as [string, string]

/* ---------- Bólan þar sem TLR9 les DNA ---------- */
/** DNA-bútar svífa í bólunni: miðja, halli. */
const BUTAR: { p: [number, number]; a: number }[] = [{ p: [-1.7, 1.15], a: 0.4 }, { p: [-0.2, 1.85], a: -0.2 }, { p: [1.55, 1.2], a: 0.9 }]
export function Bolan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-hydroxyklorokin'), L = useMjukt(lyf ? 1 : 0, 0.6)
  const tl = useVef({ a: '#b08ad0', b: '#4e2f72', tid: 2.4, hryf: 0.03 }), dn = useVef({ a: '#5aa8ff', b: '#2a5a9a', tid: 2, hryf: 0.02 }), him = useVef({ a: '#c89a62', b: '#7a5430', tid: 5, hryf: 0.03, tvihlida: true }), inn = useVef({ a: '#4a3a5c', b: '#241a34', tid: 2, hryf: 0.01, tvihlida: true })
  const skal = useMemo(() => ({ ut: new THREE.SphereGeometry(3.05, 90, 60, Math.PI, Math.PI), inn: new THREE.SphereGeometry(2.86, 90, 60, Math.PI, Math.PI) }), []), bond = useMemo(() => new THREE.RingGeometry(2.86, 3.05, 120), [])
  return <group position={sima ? [0, 1, 0] : [0.8, 0.1, 0]} scale={sima ? 0.42 : 0.82}>
    <OpinFruma w={11.6} h={7.4} d={3.4} a="#5a7a94" b="#2c4258" himna="#8fb8d0" /><Kjarni p={[-4.2, 1.6, -2]} r={1.15} />
    <group position={[0.9, 0.2, 0]}>
      <mesh geometry={skal.ut} material={him} raycast={() => null} /><mesh geometry={skal.inn} material={inn} raycast={() => null} /><mesh geometry={bond} material={him} raycast={() => null} />
      {/* Viðtakinn stendur í himnu bólunnar */}
      <group position={[0, -1.05, -0.35]} scale={0.8}><mesh geometry={g.tlr} material={tl} raycast={() => null} />{!lyf && <mesh geometry={g.dna} material={dn} raycast={() => null} />}</group>
      {[-0.42, 0.42].map((x) => <mesh key={x} position={[x, -2.75, -0.35]} material={tl} raycast={() => null}><capsuleGeometry args={[0.11, 0.9, 8, 16]} /></mesh>)}
      {BUTAR.map((b, i) => <group key={i} position={[b.p[0], b.p[1], 0.1]} rotation={[0, 0, b.a]}><Helix f={(u, o) => { o.set((u - 0.5) * 1.5, 0.05 * Math.sin(u * 5), 0) }} n={26} litir={DNA} r={0.13} snun={14} k={0.06} />
        <Agnir n={12} litur={LYF} ljos={0.55} f={(k, t, o) => { if (L.current < 0.05) return false; const u = (k + 0.5) / 12, w = u * 14, q = L.current; o.position.set((u - 0.5) * 1.5, Math.cos(w) * 0.2 * (3 - 2 * q) + 0.05 * Math.sin(u * 5), Math.sin(w) * 0.2 * (3 - 2 * q)); o.rotation.set(t * 0.3 + k, k, 0); o.scale.setScalar(q) }}><octahedronGeometry args={[0.105, 0]} /></Agnir></group>)}
      {/* Laust lyf fer inn um himnuna og kemst illa út aftur */}
      <Agnir n={46} litur={LYF} ljos={0.5} f={(i, t, o) => { if (L.current < 0.05) return false; const a = slembi(i, 1100) * 6.283, s = slembi(i, 1101), inni = i < 24, u = (slembi(i, 1102) + t * 0.07) % 1, r = inni ? 2.5 * Math.sqrt(s) : lerp(4.3, 2.3, u); o.position.set(Math.cos(a) * r + 0.06 * Math.sin(t + i), Math.sin(a) * r * (inni ? 0.9 : 0.8) + 0.06 * Math.cos(t * 1.2 + i), 0.35); o.rotation.set(t * 0.5 + i, i, 0); o.scale.setScalar(L.current * (inni ? 1 : Math.min(1, u * 6, (1 - u) * 6))) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
    </group>
    {/* Boð frá viðtakanum og interferón út úr frumunni */}
    <Agnir n={40} litur="#ffe08a" ljos={0.9} r={0.075} f={(i, t, o) => { if (slembi(i, 1103) < L.current * 0.95) return false; const u = (slembi(i, 1104) + t * 0.16) % 1; o.position.set(lerp(0.9, -3.4, mjuk(0, 1, u)) + 0.3 * Math.sin(i + t), lerp(-3.05, 1.3, u * u), 0.35 - 1.2 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    <Agnir n={60} litur={IFN} ljos={0.6} r={0.1} f={(i, t, o) => { if (slembi(i, 1105) < L.current * 0.86) return false; const u = (slembi(i, 1106) + t * 0.09) % 1, y = (slembi(i, 1107) - 0.5) * 3; o.position.set(lerp(-3.6, -7.2, u), 1.4 + y * u + 0.1 * Math.sin(t * 2 + i), 0.5); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    <Merki position={[-5.2, 4.15, 0.4]} texti={lyf ? 'Lítið interferón' : 'Interferón'} flokkur={lyf ? 'daufur' : 'fremst'} />
    <Merki position={[0.7, 2.05, 0.5]} hlid={sima ? 14 : 50} texti={lyf ? 'Lyfið situr á DNA' : 'DNA úr dauðum frumum'} flokkur="lina" />
    <Merki position={[1.9, -1.0, 0.6]} hlid={sima ? 12 : 60} texti="TLR9" flokkur="lina daufur" />
  </group>
}

/* ---------- Gulbletturinn: ljósnemar standa á litarþekjunni ---------- */
const N_L = 1500, GULL = 2.39996
const LJOS = Array.from({ length: N_L }, (_, i) => { const r = 4.6 * Math.sqrt((i + 0.5) / N_L), a = i * GULL; return { x: Math.cos(a) * r, z: Math.sin(a) * r, r } })
/** Hringurinn sem skemmist fyrst liggur utan við miðgrófina. */
const hringur = (r: number) => mjuk(0.85, 1.25, r) * (1 - mjuk(2.1, 2.6, r))
export function Sjonhimna({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.35), D = L, lit = useMemo(() => [new THREE.Color('#d8a860'), new THREE.Color('#c86a58')], [])
  const undir = useVef({ a: '#7a2a26', b: '#3c1014', tid: 2, hryf: 0.03 }), rp = useVef({ a: '#5c3a24', b: '#2a180e', tid: 6, hryf: 0.05 })
  const hlid = (i: number) => D.current * hringur(LJOS[i].r) > 0.25 + 0.6 * slembi(i, 1110)
  return <group position={sima ? [0, 0.75, 0] : [0.85, -0.35, 0]} rotation={[0.62, 0, 0]} scale={sima ? 0.4 : 0.74}>
    <mesh material={undir} position={[0, -1.15, 0]} raycast={() => null}><cylinderGeometry args={[4.75, 4.75, 0.7, 90]} /></mesh><mesh material={rp} position={[0, -0.62, 0]} raycast={() => null}><cylinderGeometry args={[4.75, 4.75, 0.36, 90]} /></mesh>
    {/* Melanínkorn í litarþekjunni og lyfið sem festist við þau */}
    <Agnir n={420} litur="#1a0e08" ljos={0.02} f={(i, _t, o) => { const a = slembi(i, 1111) * 6.283, k = slembi(i, 1112); o.position.set(Math.cos(a) * 4.76, -0.78 + k * 0.32, Math.sin(a) * 4.76); o.rotation.set(i, i * 2, 0); o.scale.set(1.5, 0.8, 0.8) }}><sphereGeometry args={[0.055, 10, 8]} /></Agnir>
    <Agnir n={300} litur={LYF} ljos={0.5} f={(i, t, o) => { if (slembi(i, 1113) > L.current) return false; const jad = i < 130, a = slembi(i, 1114) * 6.283, r = jad ? 4.84 : 0.8 + 1.9 * slembi(i, 1115); o.position.set(Math.cos(a) * r, jad ? -0.78 + 0.32 * slembi(i, 1116) : -0.38, Math.sin(a) * r); o.rotation.set(t * 0.3 + i, i, 0) }}><octahedronGeometry args={[0.07, 0]} /></Agnir>
    {/* Ljósnemarnir: keilur þéttastar í miðju, stafir utar */}
    <Agnir n={N_L} litur="#fff" lita={(i, c) => { c.copy(slembi(i, 1117) < (LJOS[i].r < 0.8 ? 1 : 0.12) ? lit[0] : lit[1]) }} f={(i, t, o) => { if (hlid(i)) return false; const p = LJOS[i], grof = 0.45 * Math.exp(-p.r * p.r * 1.6), h = 0.95 - grof - 0.35 * D.current * hringur(p.r); o.position.set(p.x, -0.44 + h / 2, p.z); o.scale.set(1, h, 1); o.rotation.z = 0.02 * Math.sin(t * 1.2 + p.x) }}><cylinderGeometry args={[0.035, 0.062, 1, 8]} /></Agnir>
    <Merki position={[0, 0.35, 0]} hlid={sima ? -16 : -90} texti="Skörpust sjón" flokkur="lina" />
    <Merki position={[1.55, 0.3, 0.6]} hlid={sima ? 14 : 80} texti={lyf ? 'Ljósnemar horfnir' : 'Ljósnemar'} flokkur="lina fremst" />
    <Merki position={sima ? [-2.2, -0.7, 4.3] : [-4.3, -0.5, 1.6]} hlid={sima ? -8 : -40} texti="Litarþekja" flokkur="lina daufur" />
  </group>
}

/* ---------- Lyfið safnast upp á mánuðum ---------- */
const MAGN = (w: number) => 1 - Math.pow(2, -w / 6.4)
export function Uppsofnun({ gildi: v }: Hlutaeigindi) {
  const X = (w: number) => 12 + (w / 36) * 316, Y = (y: number) => 104 - y * 82
  return <svg viewBox="0 0 340 126" className="ferilgraf" role="img" aria-label="Magn lyfsins í líkamanum hækkar í nokkra mánuði og verður stöðugt eftir um hálft ár">
    <text x="12" y="12" style={{ fill: LYF }}>Lyf í líkamanum</text><path className="as" d="M12 104H328" /><path d="M12 22H328" stroke="#fff" strokeOpacity=".14" strokeDasharray="4 4" />
    <path d={Array.from({ length: 73 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 2)},${Y(MAGN(i / 2))}`).join('')} fill="none" stroke={LYF} strokeWidth="3" />
    <circle cx={X(v)} cy={Y(MAGN(v))} r="6" fill={LYF} stroke="#120a14" strokeWidth="2" /><text x="12" y="122">Byrjun</text><text x="328" y="122" textAnchor="end">36 vikur</text>
  </svg>
}
