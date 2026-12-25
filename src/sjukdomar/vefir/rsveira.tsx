import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'
import { Gluggi } from './sameiginlegt/gluggi'

/** vi: veirur. sy: sýktar frumur. lo: frumur sem losna. bj: bjúgur í veggnum. ta: tappi úr slími og frumum. fa: loft sem lokast inni. mo: mótefni. su: súrefni. */
const STIG = [
  { vi: 0, sy: 0, lo: 0, bj: 0, ta: 0, fa: 0, mo: 0, su: 0, merki: 'Loftið kemst greiðlega um', nar: 'Engin veira' },
  { vi: 0.5, sy: 0.25, lo: 0, bj: 0.1, ta: 0.05, fa: 0, mo: 0, su: 0, merki: 'Veiran sýkir bifhárafrumur', nar: 'Broddarnir skjótast fram' },
  { vi: 1, sy: 0.75, lo: 0.4, bj: 0.6, ta: 0.45, fa: 0.35, mo: 0, su: 0, merki: 'Frumur bólgna og losna', nar: 'Himnurnar renna saman' },
  { vi: 0.8, sy: 0.8, lo: 0.7, bj: 1, ta: 1, fa: 1, mo: 0, su: 0, merki: 'Tappi lokar loftið inni', nar: 'Veiran kemst inn í frumuna' },
  { vi: 0.03, sy: 0, lo: 0.12, bj: 0.15, ta: 0.08, fa: 0.08, mo: 0.5, su: 0, merki: 'Þekjan vex aftur', nar: 'Líkaminn myndar mótefni' },
  { vi: 0.35, sy: 0.04, lo: 0, bj: 0.05, ta: 0.02, fa: 0, mo: 1, su: 0, merki: 'Fáar frumur sýkjast', nar: 'Mótefnið heldur F-próteininu' },
  { vi: 0.35, sy: 0.04, lo: 0, bj: 0.05, ta: 0.02, fa: 0, mo: 1, su: 0, merki: 'Fáar frumur sýkjast', nar: 'Mótefni frá móðurinni' },
  { vi: 0.7, sy: 0.7, lo: 0.65, bj: 0.9, ta: 0.72, fa: 0.7, mo: 0, su: 1, merki: 'Meira súrefni í hverjum andardrætti', nar: 'Veiran er enn að verki' },
]
const L0 = -2.75, L1 = 1.35, NC = 14, N = NC * 2 * 2, NH = 9, DX = (L1 - L0) / NC
/** Þekjufruma i: dálkur, efri eða neðri veggur og fremri eða aftari röð. */
const FR = Array.from({ length: N }, (_, i) => { const c = i % NC, v = Math.floor(i / NC) % 2, z = Math.floor(i / (NC * 2)); return { x: L0 + (c + 0.5) * DX, m: v ? -1 : 1, z: 0.1 - z * 0.4, s: slembi(i, 1), l: slembi(i, 2) } })
const BLODRUR: [number, number, number, number][] = [[2.05, 0.85, 0, 0.5], [2.5, 0.15, 0.05, 0.52], [2.05, -0.55, 0, 0.5], [1.85, 0.15, -0.35, 0.45], [2.45, 0.75, -0.4, 0.42], [2.45, -0.45, -0.4, 0.42]]
const BR = gull(26)
/** Langskurður af berklingi ungbarns með lungnablöðrum og stækkuð mynd af veirunni. */
export function Berklingur({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height)
  const VI = useMjukt(a.vi, 0.8), SY = useMjukt(a.sy, 0.6), LO = useMjukt(a.lo, a.lo < 0.1 ? 1.6 : 0.6), BJ = useMjukt(a.bj, 0.6), TA = useMjukt(a.ta, a.ta < 0.1 ? 1.6 : 0.5), FA = useMjukt(a.fa, 0.6), MO = useMjukt(a.mo, 0.8), SU = useMjukt(a.su, 0.8), T = useRef(0), and = useRef(0), fasi = useRef(0), bl = useRef<(THREE.Mesh | null)[]>([]), veira = useRef<THREE.Group>(null), hr = useRef(0), sam = useRef(0)
  const vodvi = useVef({ a: '#b8545a', b: '#7c2c34', tid: 3, hryf: 0.03, gljai: 0.4 }), slimh = useVef({ a: '#dc9a90', b: '#b05c5c', tid: 3, hryf: 0.02, gljai: 0.5 }), heil = useVef({ a: '#e0a49c', b: '#b0686a', tid: 5, hryf: 0.01, gljai: 0.5 }), veik = useVef({ a: '#a4b468', b: '#6a7c3c', tid: 5, hryf: 0.04, gljai: 0.6 }), himna = useVef({ a: '#dc9c94', b: '#ac6464', tid: 4, hryf: 0.02, gljai: 0.6 })
  const E = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { har: m('#f0d0c4'), kj: m('#5a2850'), slim: m('#b8c070', { transparent: true, opacity: 0.5, roughness: 0.12, clearcoat: 1, depthWrite: false }), bl: m('#eab0a8', { transparent: true, opacity: 0.5, side: THREE.DoubleSide, depthWrite: false }), veira: m('#5c9a54'), f: m('#ffb43c', { emissive: '#8a5208', emissiveIntensity: 0.3 }), g: m('#7ac0a0'), mot: m('#6cc8e8'), rna: m('#a070f0', { emissive: '#4a20a0', emissiveIntensity: 0.4 }) } }, [])
  const G = useMemo(() => { const arm = (h: number, x: number, y: number) => new THREE.CapsuleGeometry(0.13, 0.5, 5, 10).rotateZ(h).translate(x, y, 0); return { fruma: new RoundedBoxGeometry(DX * 0.94, 0.42, 0.38, 4, 0.09), kula: new THREE.SphereGeometry(1, 28, 20), har: new THREE.CapsuleGeometry(0.009, 0.16, 3, 6).translate(0, 0.09, 0), broddur: new THREE.CapsuleGeometry(0.022, 0.09, 4, 8).translate(0, 0.05, 0), haus: new THREE.SphereGeometry(0.036, 12, 10), mot: [arm(0, 0, -0.32), arm(0.75, -0.24, 0.16), arm(-0.75, 0.24, 0.16)], tappi: new THREE.SphereGeometry(1, 40, 28) } }, [])
  /** Hálf vídd berklingsins. Bjúgurinn þrengir hana. */
  const op = (x: number) => 0.72 - 0.26 * BJ.current - 0.05 * Math.sin(x * 1.7 + 1) * (0.5 + BJ.current)
  const W = useMemo(() => ({ y: new THREE.Vector3(0, 1, 0), q: new THREE.Quaternion() }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; fasi.current += d * lerp(1, 2.1, FA.current); and.current = 0.5 - 0.5 * Math.cos(fasi.current * 1.6); sam.current += d * 5 * (1 - 0.9 * SY.current)
    /** Blöðrurnar tæmast ekki þegar tappinn lokar loftið inni. */
    const st = lerp(0.8 + 0.24 * and.current, 1.14 + 0.03 * and.current, FA.current); bl.current.forEach((m, i) => m?.scale.setScalar(BLODRUR[i][3] * st))
    // Veiran í glugganum: kemur að himnunni, broddarnir skjótast fram og himnurnar renna saman. Mótefnin halda henni frá.
    const u = (T.current * 0.12) % 1, inn = 1 - MO.current; hr.current = u; if (veira.current) { const y = lerp(0.62, 0.3, mjuk(0, 0.25, u)) - inn * 0.42 * mjuk(0.5, 0.8, u) + MO.current * 0.12 * Math.sin(u * 6.283); veira.current.position.set(0.05 * Math.sin(T.current * 0.7), y, 0.1); veira.current.scale.setScalar(Math.min(1, VI.current * 4) * mjuk(0, 0.06, u) * (inn > 0.5 ? mjuk(0.93, 0.8, u) : mjuk(1, 0.95, u)) + 0.0001); veira.current.rotation.z = 0.15 * Math.sin(T.current * 0.5) }
  })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.0, 0] : [4.15, -0.35, 0], IK = sima ? 1 : 1.1
  const laus = (i: number) => mjuk(FR[i].l, FR[i].l + 0.12, LO.current), sykt = (i: number) => FR[i].s < SY.current * 1.02 - 0.01
  const fruma = (i: number, o: THREE.Object3D, kj: boolean, t: number) => { const f = FR[i], u = laus(i), b = sykt(i) ? 1 + 0.1 * Math.sin(t * 1.4 + i) * SY.current : 1, y = op(f.x) + 0.21, ty = f.m * lerp(y, 0.32 * Math.sin(i * 3), u); if (u > 0.5 && TA.current < 0.1) return false; o.position.set(f.x + u * lerp(0, 0.55 - f.x, 0.55) * TA.current, ty, f.z + (kj ? 0.19 : 0) + 0.12 * u); o.rotation.z = u * i; if (kj) o.scale.set(0.055, 0.075, 0.05).multiplyScalar(1 - 0.35 * u); else o.scale.set(b * (1 - 0.5 * u), (sykt(i) ? 1.12 : 1) * (1 - 0.35 * u), 1 - 0.3 * u) }
  return <group position={sima ? [0, 2.2, 0] : [0, 0, 0]} scale={sima ? 0.72 : 1}>
    <group position={sima ? [-0.05, 0.75, 0] : [-0.2, 0.75, 0]} scale={sima ? 0.86 : 1.12} rotation={[0.12, sima ? 0 : 0.06, 0]}>
      {/* Veggurinn: sléttur vöðvi yst og bjúgur í laginu undir þekjunni */}
      {[1, -1].map((m) => <group key={m}><Bordi n={60} dypt={0.95} bunga={0.05} f={(u) => { const x = lerp(L0 - 0.1, L1 + 0.15, u), y = op(x) + 0.42, z = 1.42 + 0.03 * Math.sin(x * 3); return m > 0 ? [x, y, x, z] : [x, -z, x, -y] }} efni={slimh} lykill={() => BJ.current} />
        <Bordi n={60} dypt={0.95} bunga={0.07} f={(u) => { const x = lerp(L0 - 0.1, L1 + 0.15, u), z = 1.42 + 0.03 * Math.sin(x * 3), y = z + 0.2; return m > 0 ? [x, z, x, y] : [x, -y, x, -z] }} efni={vodvi} lykill={() => 0} /></group>)}
      <Eintok n={N} geo={G.fruma} efni={heil} f={(i, o, t) => (sykt(i) ? false : fruma(i, o, false, t))} /><Eintok n={N} geo={G.fruma} efni={veik} f={(i, o, t) => (sykt(i) ? fruma(i, o, false, t) : false)} /><Eintok n={N} geo={G.kula} efni={E.kj} f={(i, o, t) => fruma(i, o, true, t)} />
      <Eintok n={N * NH} geo={G.har} efni={E.har} f={(i, o) => { const c = Math.floor(i / NH), f = FR[c]; if (laus(c) > 0.05) return false; const x = f.x + ((i % NH) / (NH - 1) - 0.5) * DX * 0.8, w = Math.sin(sam.current - x * 3); o.position.set(x, f.m * op(f.x), f.z + 0.1 * ((i % 3) - 1)); o.rotation.z = (f.m > 0 ? Math.PI : 0) + 0.5 * w * f.m; o.scale.setScalar(sykt(c) ? 0.7 : 1) }} />
      {/* Slímtappi með dauðum frumum */}
      <Tappi geo={G.tappi} efni={E.slim} f={(m) => { const k = TA.current; m.visible = k > 0.04; m.position.set(0.45, -0.25 * (1 - k), 0.12); m.scale.set(0.35 + 0.65 * k, Math.max(0.05, op(0.45) * (0.3 + 0.78 * k)), 0.35 + 0.15 * k) }} />
      <Agnir n={70} litur="#d8d4a0" f={(i, _t, o) => { if (slembi(i, 3) > TA.current) return false; const w = slembi(i, 4) * 6.283, r = Math.sqrt(slembi(i, 5)) * 0.85, k = TA.current; o.position.set(0.45 + Math.cos(w) * r * (0.35 + 0.6 * k), Math.sin(w) * r * op(0.45) * (0.4 + 0.6 * k), 0.3 + 0.25 * slembi(i, 6)); o.scale.setScalar(0.035 + 0.035 * slembi(i, 7)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      {/* Lungnablöðrur */}
      {BLODRUR.map((b, i) => <mesh key={i} ref={(m) => { bl.current[i] = m }} geometry={G.kula} material={E.bl} position={[b[0], b[1], b[2]]} renderOrder={3} raycast={() => null} />)}
      {/* Loft sem fer inn og út. Tappinn stöðvar það í útöndun. */}
      <Agnir n={90} litur="#9ad8ff" ljos={0.5} f={(i, _t, o) => { const inni = i % 3 === 0, w = slembi(i, 8) * 6.283; if (inni) { const b = BLODRUR[i % 6], r = b[3] * 0.72 * Math.sqrt(slembi(i, 9)); o.position.set(b[0] + Math.cos(w + T.current * 0.3) * r, b[1] + Math.sin(w + T.current * 0.3) * r, b[2] + 0.25); o.scale.setScalar(0.035 * lerp(0.4 + 0.6 * and.current, 1, FA.current)); return } const x = lerp(L0 - 0.2, 1.8, slembi(i, 9)) + 0.75 * (and.current - 0.5) * (1 - 0.75 * TA.current); if (TA.current > 0.3 && Math.abs(x - 0.45) < 0.95 * TA.current) return false; if (slembi(i, 10) < 0.45 * TA.current) return false; o.position.set(x, (slembi(i, 11) - 0.5) * 1.5 * op(x), 0.35); o.scale.setScalar(0.035) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={60} litur="#ff6a5a" ljos={0.6} f={(i, t, o) => { if (slembi(i, 12) > SU.current) return false; const u = (slembi(i, 13) + t * 0.16) % 1, x = lerp(L0 - 0.2, 2.5, u); o.position.set(x, (slembi(i, 14) - 0.5) * lerp(1.2, 0.5, mjuk(-1, 0.4, x)) * op(x) * 1.2 + (x > 1.5 ? (slembi(i, 15) - 0.5) * (x - 1.5) * 1.4 : 0.12), 0.6); o.scale.setScalar(0.042 * Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={70} litur="#5cc050" ljos={0.3} f={(i, t, o) => { if (slembi(i, 16) > VI.current) return false; const u = (slembi(i, 17) + t * 0.05) % 1, x = lerp(L0, L1, slembi(i, 18)) + 0.25 * Math.sin(t * 0.5 + i), m = i % 2 ? 1 : -1; o.position.set(x, m * op(x) * lerp(0.1, 0.95, u) + 0.03 * Math.sin(t + i), 0.4); o.scale.setScalar(0.04 * Math.min(1, u * 8, (1 - u) * 8)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
    </group>
    <Merki position={sima ? [1.1, -2.45, 0.8] : [-0.6, -1.75, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />{!sima && <><Merki position={[2.4, 2.3, 0.3]} texti="Lungnablöðrur" flokkur="daufur" /><Merki position={[-2.0, 2.75, 0.3]} texti="Sléttur vöðvi" flokkur="daufur" /></>}
    <Gluggi p={IP} k={IK} sima={sima} botn="#4c3040">
      <Bordi n={60} dypt={0.1} bunga={0.12} f={(u) => { const x = lerp(-0.82, 0.82, u), b = -Math.sqrt(Math.max(0, 0.9 * 0.9 - x * x)), k = mjuk(0.45, 0.7, hr.current) * mjuk(1, 0.85, hr.current) * (1 - MO.current) * Math.min(1, VI.current * 4); return [x, b, x, Math.max(b + 0.02, -0.12 + 0.02 * Math.sin(x * 9 + T.current) - 0.22 * k * Math.exp(-((x / 0.3) ** 2)))] }} efni={himna} lykill={() => T.current} />
      <group ref={veira}><mesh geometry={G.kula} material={E.veira} scale={0.24} raycast={() => null} />
        <Eintok n={BR.length} geo={G.broddur} efni={E.f} f={(i, o) => { const b = BR[i], nidri = b.y < -0.3 ? mjuk(0.25, 0.42, hr.current) * (1 - MO.current) : 0; o.position.copy(b).multiplyScalar(0.23); o.quaternion.copy(W.q.setFromUnitVectors(W.y, b)); o.scale.set(1, 1 + 1.1 * nidri, 1) }} />
        <Eintok n={BR.length} geo={G.haus} efni={E.f} f={(i, o) => { const b = BR[i], nidri = b.y < -0.3 ? mjuk(0.25, 0.42, hr.current) * (1 - MO.current) : 0; if (i % 4 === 1) return false; o.position.copy(b).multiplyScalar(0.345 + 0.13 * nidri); o.scale.setScalar(1 - 0.45 * nidri) }} />
        <Eintok n={7} geo={G.haus} efni={E.g} kyrr f={(i, o) => { o.position.copy(BR[i * 4 + 1]).multiplyScalar(0.35); o.scale.setScalar(1.15) }} />
        {G.mot.map((x, k) => <Eintok key={k} n={14} geo={x} efni={E.mot} f={(i, o, t) => { const h = mjuk(i / 14, i / 14 + 0.12, MO.current * 1.1); if (h < 0.03) return false; const b = BR[(i * 5 + 2) % 26], w = Math.atan2(b.y, b.x); o.position.set(Math.cos(w) * 0.47, Math.sin(w) * 0.47, 0.12 + 0.1 * b.z); o.rotation.z = w + Math.PI / 2 + 0.08 * Math.sin(t + i); o.scale.setScalar(0.17 * h) }} />)}
      </group>
      <Agnir n={20} litur="#a070f0" ljos={0.5} f={(i, _t, o) => { const u = hr.current, k = mjuk(0.75, 0.88, u) * mjuk(1, 0.95, u) * (1 - MO.current) * Math.min(1, VI.current * 4); if (k < 0.03) return false; const w = i * 0.55; o.position.set(-0.3 + i * 0.032, -0.42 - 0.1 * mjuk(0.75, 1, u) + 0.05 * Math.sin(w * 2.2), 0.2); o.scale.setScalar(0.024 * k) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Agnir n={26} litur="#8cc8ff" ljos={0.2} f={(i, t, o) => { const x = -0.7 + 1.4 * slembi(i, 19); o.position.set(x, -0.08 + 0.02 * Math.sin(x * 9 + t), 0.14 + 0.06 * slembi(i, 20)); o.scale.setScalar(0.028) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
function Tappi({ geo, efni, f }: { geo: THREE.BufferGeometry; efni: THREE.Material; f: (m: THREE.Mesh) => void }) {
  const r = useRef<THREE.Mesh>(null); useFrame(() => { if (r.current) f(r.current) }); return <mesh ref={r} geometry={geo} material={efni} renderOrder={4} raycast={() => null} />
}
