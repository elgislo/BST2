import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Helix, useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { lerp, OpinFruma, type P3 } from './sameiginlegt/grunnur'
import { Lidur, useSkemmd } from './sameiginlegt/lidur'
import { Tharmaveggur } from './sameiginlegt/tharmur'

const SP = '#4aa8ff', ASA = '#ffae3a', TNF = '#ff6a7a'

/* ---------- Lyfið og tengið sem bakteríurnar klippa ---------- */
/** Þung atóm súlfasalasíns (PDB-sameindin SAS), langásinn á x og N=N tengið í miðju. Fyrstu 17 eru súlfapýridín, hin 5-ASA. */
const ATOM: [string, P3][] = [['C', [-6.51, 1.97, 0.38]], ['C', [-7.11, 2.77, 1.34]], ['C', [-6.73, 4.1, 1.44]], ['C', [-5.75, 4.57, 0.58]], ['C', [-5.2, 3.72, -0.35]], ['N', [-5.58, 2.46, -0.42]], ['N', [-6.89, 0.63, 0.27]], ['S', [-6.17, -0.33, -0.87]], ['O', [-6.31, 0.36, -2.11]], ['O', [-6.64, -1.65, -0.61]], ['C', [-4.45, -0.37, -0.53]], ['C', [-3.93, -1.33, 0.31]], ['C', [-2.58, -1.36, 0.58]], ['C', [-1.73, -0.41, 0.0]], ['C', [-2.26, 0.56, -0.84]], ['C', [-3.61, 0.58, -1.11]], ['N', [-0.39, -0.44, 0.27]], ['N', [0.39, 0.44, -0.27]], ['C', [1.73, 0.41, -0.0]], ['C', [2.57, 1.36, -0.58]], ['C', [3.94, 1.33, -0.31]], ['C', [4.46, 0.34, 0.54]], ['C', [3.61, -0.59, 1.12]], ['C', [2.26, -0.56, 0.85]], ['C', [4.84, 2.33, -0.92]], ['O', [5.78, 0.31, 0.81]], ['O', [6.03, 2.3, -0.68]], ['O', [4.34, 3.27, -1.74]]]
const TENGI: [number, number][] = [[0, 1], [0, 5], [0, 6], [1, 2], [2, 3], [3, 4], [4, 5], [6, 7], [7, 8], [7, 9], [7, 10], [10, 11], [10, 15], [11, 12], [12, 13], [13, 14], [13, 16], [14, 15], [16, 17], [17, 18], [18, 19], [18, 23], [19, 20], [20, 21], [20, 24], [21, 22], [21, 25], [22, 23], [24, 26], [24, 27]]
const NA = ATOM.length, NT = TENGI.length, SKIL = 17, NM = 9
const STAFUR = TENGI.map(([i, j]) => { const a = new THREE.Vector3(...ATOM[i][1]), b = new THREE.Vector3(...ATOM[j][1]); return { p: a.clone().add(b).multiplyScalar(0.5), l: a.distanceTo(b), q: new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()), h: i >= SKIL ? 1 : j >= SKIL ? 2 : 0 } })
const HVARF: P3 = [0.55, 1.75, 1.0], KLIPP = 0.42
export function Klippt({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-sulfasalasin'), L = useMjukt(lyf ? 1 : 0, 0.5), bk = useRef<THREE.Group>(null), T = useRef(0)
  const him = useVef({ a: '#5f9a6a', b: '#2f5a3c', tid: 5, hryf: 0.04, tvihlida: true }), inn = useVef({ a: '#33503a', b: '#182a1e', tid: 2, hryf: 0.01, tvihlida: true }), en = useVef({ a: '#b48ad8', b: '#523078', tid: 2.4, hryf: 0.03 })
  /** Bakterían er opnuð að framan: hálft hylki. */
  const skel = useMemo(() => [1.62, 1.5].map((r) => { const l = 1.5, p: THREE.Vector2[] = []; for (let i = 0; i <= 24; i++) { const a = -Math.PI / 2 + (i / 24) * Math.PI / 2; p.push(new THREE.Vector2(Math.max(0.001, Math.cos(a) * r), -l + Math.sin(a) * r)) } for (let i = 0; i <= 24; i++) { const a = (i / 24) * Math.PI / 2; p.push(new THREE.Vector2(Math.max(0.001, Math.cos(a) * r), l + Math.sin(a) * r)) } return new THREE.LatheGeometry(p, 60, Math.PI / 2, Math.PI) }), [])
  const bond = useMemo(() => { const f = (s: THREE.Shape | THREE.Path, r: number) => { s.moveTo(-1.5, -r); s.lineTo(1.5, -r); s.absarc(1.5, 0, r, -Math.PI / 2, Math.PI / 2, false); s.lineTo(-1.5, r); s.absarc(-1.5, 0, r, Math.PI / 2, Math.PI * 1.5, false) }, s = new THREE.Shape(), h = new THREE.Path(); f(s, 1.62); f(h, 1.5); s.holes.push(h); return new THREE.ShapeGeometry(s, 30) }, [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const b = bk.current; if (b) { const s = Math.max(0.001, L.current); b.scale.setScalar(s); b.visible = s > 0.02; b.position.y = HVARF[1] + 0.05 * Math.sin(T.current * 0.7) } })
  const o = useMemo(() => ({ e: new THREE.Euler(), q: new THREE.Quaternion(), v: new THREE.Vector3() }), []), K = 0.112
  /** Staða sameindar k. h er helmingurinn: 0 súlfapýridín, 1 5-ASA. Skilar stærð. */
  const stada = (k: number, h: number, t: number) => {
    const u = (k / NM + t * 0.036) % 1, y0 = 0.35 + 2.7 * slembi(k, 1120), l = L.current
    let x = lerp(-6.4, 7, u), y = y0 + 0.15 * Math.sin(t * 0.7 + k), z = 0.75 + 0.5 * slembi(k, 1121), s = Math.min(1, u * 12, (1 - u) * 12), rx = t * 0.5 + k, rz = 0.35 * Math.sin(t * 0.5 + k * 2)
    if (l > 0.02) {
      let X: number, Y: number, Z = HVARF[2] + 0.25, S = Math.min(1, u * 12), RZ = 0
      if (u < KLIPP) { const m = mjuk(0.1, KLIPP - 0.04, u); X = lerp(-6.4, HVARF[0], Math.pow(u / KLIPP, 0.8)); Y = lerp(y0, HVARF[1], m); RZ = rz * (1 - m) }
      else {
        const w = (u - KLIPP) / (1 - KLIPP), a = mjuk(0, 0.12, w)
        if (h === 0) { const xs = -2.6 + 2.2 * slembi(k, 1122); X = lerp(HVARF[0] - 0.35 * a, xs, mjuk(0.05, 0.4, w)); Y = lerp(HVARF[1], -3.2, mjuk(0.12, 0.62, w)); X += 9.5 * Math.max(0, w - 0.6) * 1.2; Z = lerp(HVARF[2] + 0.25, 0.75, mjuk(0.2, 0.5, w)); RZ = -1.2 * mjuk(0.1, 0.4, w) + 1.1 * mjuk(0.45, 0.62, w); S = Math.min(1, (1 - w) * 7) }
        else { X = lerp(HVARF[0] + 0.35 * a, 3.6 + 1.6 * slembi(k, 1123), mjuk(0.05, 0.6, w)); Y = lerp(HVARF[1], 0.15 + 1.1 * slembi(k, 1124), mjuk(0.1, 0.8, w)) + 0.08 * Math.sin(t + k); RZ = 0.9 * mjuk(0.1, 0.5, w); S = Math.min(1, (1 - w) * 7) }
      }
      x = lerp(x, X, l); y = lerp(y, Y, l); z = lerp(z, Z, l); s = lerp(s, S, l); rz = lerp(rz, RZ, l)
    }
    o.v.set(x, y, z); o.q.setFromEuler(o.e.set(rx * (u > KLIPP - 0.1 && u < KLIPP + 0.05 && l > 0.5 ? 0.2 : 1), 0, rz)); return s * K
  }
  const brotid = (k: number, t: number) => L.current > 0.5 && (k / NM + t * 0.036) % 1 > KLIPP
  const c = useMemo(() => ATOM.map(([e], i) => new THREE.Color(e === 'O' ? '#ff5a4a' : e === 'S' ? '#ffe25a' : e === 'N' && (i === 16 || i === 17) ? '#ffffff' : i < SKIL ? SP : ASA)), [])
  return <group position={sima ? [0, 0.95, 0] : [0.72, 0.15, 0]} scale={sima ? 0.42 : 0.8}>
    <Tharmaveggur />
    <group ref={bk} position={HVARF}>
      <group rotation={[0, 0, Math.PI / 2]}><mesh geometry={skel[0]} material={him} raycast={() => null} /><mesh geometry={skel[1]} material={inn} raycast={() => null} /></group><mesh geometry={bond} material={him} raycast={() => null} />
      <Agnir n={70} litur="#86c094" ljos={0.05} f={(i, _t, q) => { const a = slembi(i, 1125) * 6.283, x = (slembi(i, 1126) - 0.5) * 3; q.position.set(x, Math.cos(a) * 1.72, -Math.abs(Math.sin(a)) * 1.72); q.rotation.set(-a, 0, 0) }}><capsuleGeometry args={[0.018, 0.3, 4, 6]} /></Agnir>
      <mesh geometry={g.ensim} material={en} position={[0, 0, -0.35]} scale={0.6} raycast={() => null} />
    </group>
    <Agnir n={NM * NA} litur="#fff" ljos={0.3} lita={(i, q) => { q.copy(c[i % NA]) }} f={(i, t, q) => { const k = Math.floor(i / NA), j = i % NA, h = j < SKIL ? 0 : 1, s = stada(k, h, t); if (s < 0.002) return false; q.position.set(...ATOM[j][1]).multiplyScalar(s).applyQuaternion(o.q).add(o.v); q.scale.setScalar(s / K * (j === 16 || j === 17 ? 1.15 : 1)) }}><sphereGeometry args={[0.078, 14, 10]} /></Agnir>
    <Agnir n={NM * NT} litur="#fff" ljos={0.3} lita={(i, q) => { const h = STAFUR[i % NT].h; q.set(h === 2 ? '#ffffff' : h ? ASA : SP) }} f={(i, t, q) => { const k = Math.floor(i / NT), b = STAFUR[i % NT]; if (b.h === 2 && brotid(k, t)) return false; const s = stada(k, b.h ? 1 : 0, t); if (s < 0.002) return false; q.position.copy(b.p).multiplyScalar(s).applyQuaternion(o.q).add(o.v); q.quaternion.copy(o.q).multiply(b.q); q.scale.set(s / K, b.l * s, s / K) }}><cylinderGeometry args={[0.032, 0.032, 1, 8]} /></Agnir>
    {/* Ljósbjarmi þegar tengið rofnar */}
    <Agnir n={NM * 8} litur="#fff6c0" ljos={1} r={0.05} f={(i, t, q) => { const k = Math.floor(i / 8), u = ((k / NM + t * 0.036) % 1 - KLIPP) / 0.035; if (L.current < 0.6 || u < 0 || u > 1) return false; const a = (i % 8) * 0.785; q.position.set(HVARF[0] + Math.cos(a) * 0.9 * u, HVARF[1] + Math.sin(a) * 0.9 * u, HVARF[2] + 0.4); q.scale.setScalar(1 - u) }} />
    {lyf ? <><Merki position={[-0.9, 3.0, 0.8]} hlid={sima ? -14 : -50} texti="Baktería" flokkur="lina daufur" /><Merki position={[1.5, 2.1, 1]} hlid={sima ? 16 : 70} texti="Ensím klippir tengið" flokkur="lina fremst" /><Merki position={[4.2, 0.2, 1]} texti="5-ASA verður eftir" /><Merki position={[-3.6, -3.2, 0.8]} texti="Í blóðið" /></>
      : <><Merki position={[0, 3.6, 0.8]} texti="Sameindin er heil" flokkur="fremst" /><Merki position={[-3.4, -0.75, 0.6]} hlid={sima ? -8 : -40} texti="Þarmaveggur" flokkur="lina daufur" /></>}
  </group>
}

/* ---------- Kveikjan: NF-kB bíður bundið í umfryminu ---------- */
const HRINGUR = 12, KJ: P3 = [2.9, 0.1, 0], BID: P3 = [-1.7, -0.35, 0.4]
export function Kveikjan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-sulfasalasin'), L = useMjukt(lyf ? 1 : 0, 0.8), T = useRef(0), nf = useRef<THREE.Group>(null), ik = useRef<THREE.Mesh>(null), ad = useRef<THREE.Group>(null), gen = useRef(0)
  const eNf = useVef({ a: '#6f8fe0', b: '#2c3f86', tid: 2.4, hryf: 0.03 }), eIk = useVef({ a: '#e0a050', b: '#7a4a18', tid: 2.4, hryf: 0.03 }), eKi = useVef({ a: '#58b8a0', b: '#1f5a4c', tid: 2.6, hryf: 0.05 }), him = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 4, hryf: 0.03, tvihlida: true }), inn = useVef({ a: '#4a3468', b: '#241638', tid: 2, hryf: 0.01, tvihlida: true })
  const kj = useMemo(() => ({ ut: new THREE.SphereGeometry(2.45, 80, 56, Math.PI, Math.PI), inn: new THREE.SphereGeometry(2.3, 80, 56, Math.PI, Math.PI), bond: new THREE.RingGeometry(2.3, 2.45, 100) }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); if (L.current > 0.5) T.current = T.current > 0.2 && T.current < 11 ? Math.min(HRINGUR, T.current + d * 3) : 0; else T.current = (T.current + d) % HRINGUR
    const t = T.current, los = mjuk(1.8, 3, t) * (1 - mjuk(10.8, 11.8, t)), inni = mjuk(3, 5, t) * (1 - mjuk(9.6, 10.8, t)), a = nf.current, b = ik.current, c = ad.current; gen.current = mjuk(5.4, 6, t) * (1 - mjuk(9.2, 9.8, t))
    if (a) { a.position.set(lerp(BID[0], KJ[0], inni), lerp(BID[1], 0.45, inni) + 0.5 * Math.sin(Math.PI * inni), BID[2] - 0.3 * inni); a.scale.setScalar(Math.max(0.001, 0.52 * (1 - mjuk(0.86, 1, inni)))) }
    if (b) { b.scale.setScalar(Math.max(0.001, 1 - los)); b.position.y = 0.9 * los }
    if (c) c.scale.setScalar(Math.max(0.001, 0.46 * mjuk(0.82, 0.98, inni)))
  })
  return <group position={sima ? [0, 1, 0] : [0.8, 0.1, 0]} scale={sima ? 0.42 : 0.82}>
    <OpinFruma w={11.8} h={7.4} d={3.2} a="#7a6a4a" b="#40351f" himna="#d8bf8a" />
    <group position={KJ}><mesh geometry={kj.ut} material={him} raycast={() => null} /><mesh geometry={kj.inn} material={inn} raycast={() => null} /><mesh geometry={kj.bond} material={him} raycast={() => null} />
      <Helix f={(u, o) => { const x = (u - 0.5) * 4.1; o.set(x, -0.35 + 0.28 * Math.sin(x * 1.1) * Math.min(1, Math.abs(x) / 0.8), -0.1) }} n={64} r={0.2} snun={34} k={0.07} />
      <group ref={ad} position={[0, -0.35, -0.1]} rotation={[0.25, 0, 0]}><mesh geometry={g.adna} material={eNf} raycast={() => null} /></group>
    </group>
    <group ref={nf} position={BID}><mesh geometry={g.nfkb} material={eNf} raycast={() => null} /><mesh ref={ik} geometry={g.ikb} material={eIk} raycast={() => null} /></group>
    {/* IkB er merkt og brotið niður */}
    <Agnir n={26} litur="#e0a050" ljos={0.35} f={(i, _t, o) => { const u = mjuk(2, 4.6, T.current); if (u < 0.03 || u > 0.98) return false; const a = slembi(i, 1127) * 6.283, r = 0.35 + 1.2 * u * slembi(i, 1128); o.position.set(BID[0] + Math.cos(a) * r, BID[1] + 0.95 + Math.sin(a) * r * 0.8 + 0.4 * u, 0.8); o.scale.setScalar(1 - u) }}><icosahedronGeometry args={[0.1, 1]} /></Agnir>
    {/* IKK situr undir frumuhimnunni. Lyfið sest á það. */}
    <group position={[-4.25, 1.55, 0]}><mesh material={eKi} scale={[0.85, 1.05, 0.7]} raycast={() => null}><icosahedronGeometry args={[0.72, 12]} /></mesh><mesh material={eKi} position={[0.55, -0.75, 0]} scale={[0.8, 0.65, 0.65]} raycast={() => null}><icosahedronGeometry args={[0.62, 12]} /></mesh>
      <Agnir n={3} litur={ASA} ljos={0.45} f={(i, t, o) => { if (L.current < 0.05) return false; const r = 0.75 + 2 * (1 - L.current), a = [-0.35, -0.75, 0.15][i]; o.position.set(Math.cos(a) * r + 0.05 * Math.sin(t + i), Math.sin(a) * r, 0.42); o.rotation.set(t * 0.2 + i, i, 0.6); o.scale.setScalar(L.current) }}><capsuleGeometry args={[0.09, 0.3, 8, 14]} /></Agnir></group>
    {/* Bólguboð að utan lenda á himnunni */}
    <Agnir n={16} litur={TNF} ljos={0.6} r={0.12} f={(i, t, o) => { const u = (slembi(i, 1129) + t * 0.12) % 1, y = 1.6 + (slembi(i, 1130) - 0.5) * 2.2; o.position.set(lerp(-6.9, -5.95, u), y + 0.1 * Math.sin(t * 2 + i), 0.3); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 8)) }} />
    <Agnir n={14} litur="#fff0a0" ljos={0.9} r={0.075} f={(i, t, o) => { const u = (i / 14 + t * 0.35) % 1; if (L.current > 0.4 || T.current > 3) return false; o.position.set(lerp(-3.5, BID[0] - 0.4, u), lerp(1.0, BID[1] + 0.9, u) + 0.1 * Math.sin(i * 2), 0.6); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    {/* Ný boðefni út úr frumunni */}
    <Agnir n={44} litur={TNF} ljos={0.6} r={0.11} f={(i, t, o) => { const u = (slembi(i, 1131) + t * 0.13) % 1, m = gen.current; if (m < 0.03) return false; const a = 0.35 + slembi(i, 1132) * 0.9; o.position.set(KJ[0] + Math.cos(a) * lerp(0.6, 5.2, u), -0.1 - Math.sin(a) * lerp(0.3, 4.6, u), 0.45); o.scale.setScalar(m * Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Merki position={[-4.3, 2.55, 0.4]} texti={lyf ? 'Lyfið heldur aftur af IKK' : 'IKK kveikir'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[-1.7, -1.75, 0.8]} texti={lyf ? 'NF-kB situr fast' : 'NF-kB losnar'} />
    <Merki position={[2.9, 2.75, 0.3]} texti={lyf ? 'Kjarninn fær ekki boð' : 'Kveikt á bólgugenum'} flokkur={lyf ? 'daufur' : 'fremst'} />
  </group>
}

/* ---------- Liðurinn ---------- */
export function Hnui({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), b = useMjukt(lyf ? 0.42 : 1, 0.6), e = useSkemmd(!lyf)
  return <group position={sima ? [0, 0.95, 0] : [0.75, 0.1, 0]} rotation={[0.12, -0.18, 0]} scale={sima ? 0.52 : 1.05}>
    <Lidur b={b} e={e} />
    <Merki position={[-3.4, 0, 0.3]} texti="Bein" flokkur="daufur" />
    <Merki position={[sima ? -0.5 : -1.1, lyf ? 1.7 : 2.05, 0.2]} hlid={sima ? -20 : -60} texti={lyf ? 'Minni bólga' : 'Bólgin liðhimna'} flokkur="lina fremst" />
  </group>
}

/* ---------- Tveir sem brjóta súlfapýridín mishratt niður ---------- */
const KA = Math.LN2 / 3, TOF = 4.5
const MAGN = (h: number, th: number, st: number) => { const k = Math.LN2 / th, t = h - TOF; return t <= 0 ? 0 : (st * KA / (KA - k)) * (Math.exp(-k * t) - Math.exp(-KA * t)) }
const HAEGT = (h: number) => MAGN(h, 14, 1), HRATT = (h: number) => MAGN(h, 6, 0.62)
export function Nidurbrot({ gildi: v }: Hlutaeigindi) {
  const X = (h: number) => 12 + (h / 15.5) * 316, Y = (y: number) => 104 - y * 118, lina = (f: (h: number) => number) => Array.from({ length: 63 }, (_, i) => `${i ? 'L' : 'M'}${X(i / 4)},${Y(f(i / 4))}`).join('')
  return <svg viewBox="0 0 340 126" className="ferilgraf" role="img" aria-label="Súlfapýridín birtist í blóðinu um fjórum tímum eftir töku og verður hærra hjá þeim sem brjóta það hægt niður">
    <text x="12" y="12" style={{ fill: '#9ccfff' }}>Hægt niðurbrot</text><text x="328" y="12" textAnchor="end" style={{ fill: '#3f86d8' }}>Hratt niðurbrot</text><path className="as" d="M12 104H328" />
    <path d={lina(HAEGT)} fill="none" stroke="#9ccfff" strokeWidth="3" /><path d={lina(HRATT)} fill="none" stroke="#3f86d8" strokeWidth="3" />
    <path d={`M${X(v)} 20V104`} stroke="#fff" strokeOpacity=".25" />{([[HAEGT, '#9ccfff'], [HRATT, '#3f86d8']] as const).map(([f, c]) => <circle key={c} cx={X(v)} cy={Y(f(v))} r="6" fill={c} stroke="#120a14" strokeWidth="2" />)}
    <text x="12" y="122">8:00</text><text x="328" y="122" textAnchor="end">23:30</text>
  </svg>
}
