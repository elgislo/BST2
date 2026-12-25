import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import GYR from '../../data/mork/gyrasi.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { type P3, Skurdur, lerp } from './sameiginlegt/grunnur'

const LYF = '#ff8ad0', DNA = '#ffc46a', DNB = '#7fe3ff', HYLKI = <capsuleGeometry args={[0.055, 0.11, 8, 14]} />, G = GYR as unknown as { lyf: Sameind[]; mg: P3[] }

/* ---------- Gýrasinn ---------- */
/** Vendipunktar: hliðið uppi opnast um neðri mótin, útgangurinn niðri um efri mótin. */
const NEDRI = -4.3, LOTA = 7.5
export function Gyrasi({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-gyrasi'), K = useMjukt(lyf ? 1 : 0, 0.8), T = useTimi(lyf), v = useRef<THREE.Group>(null), h = useRef<THREE.Group>(null), t = useRef<THREE.Group>(null), l = useRef<THREE.Group>(null)
  const e = { av: useVef({ a: '#6f9fd8', b: '#2c4c86', tid: 1.8, hryf: 0.04 }), ah: useVef({ a: '#5fb8a4', b: '#235c52', tid: 1.8, hryf: 0.04 }), b: useVef({ a: '#9a7fd0', b: '#4a3580', tid: 1.8, hryf: 0.04 }), d: useVef({ a: DNA, b: '#b3701e', tid: 3, hryf: 0.02 }), t: useVef({ a: DNB, b: '#2a7f9c', tid: 3, hryf: 0.02 }) }
  useFrame(() => {
    const u = (T.current / LOTA) % 1, k = K.current, uppi = mjuk(0.2, 0.34, u) * (1 - mjuk(0.52, 0.62, u)) * (1 - k), nidri = mjuk(0.66, 0.76, u) * (1 - mjuk(0.9, 0.98, u)) * (1 - k), tif = k * 0.012 * Math.sin(T.current * 9) * mjuk(0.3, 0.4, u) * (1 - mjuk(0.6, 0.7, u))
    const snu = (o: THREE.Group | null, s: number) => { if (!o) return; const a = s * (0.17 * uppi + tif), b = -s * 0.2 * nidri; o.position.set(-NEDRI * Math.sin(a) * -1, NEDRI * (1 - Math.cos(a)), 0); o.rotation.z = a + b; o.position.x += s * -0.12 * nidri }
    snu(v.current, 1); snu(h.current, -1)
    if (t.current) {
      // Án lyfs fer DNA-hlutinn alla leið í gegn. Með lyfi kemur hann að lokuðu hliði og hrekkur frá.
      const y0 = u < 0.6 ? lerp(4.6, -2.75, mjuk(0, 0.2, u) * 0.36 + mjuk(0.34, 0.54, u) * 0.64) : lerp(-2.75, -6.4, mjuk(0.75, 0.96, u)), y1 = lerp(4.6, 1.95, mjuk(0, 0.32, u) * (1 - mjuk(0.62, 0.95, u))) + 0.05 * Math.sin(T.current * 7)
      t.current.position.y = lerp(y0, y1, k); t.current.scale.setScalar(Math.max(0.001, Math.min(1, u * 12, (1 - u) * 16)))
    }
    if (l.current) { const f = 1 - mjuk(0, 0.8, k); l.current.visible = k > 0.03; l.current.position.set(0, 3.4 * f, 1.5 * f); l.current.scale.setScalar(Math.min(1, k * 2)) }
  })
  return <group position={sima ? [0, 1.05, 0] : [1.25, 0.95, 0]} scale={sima ? 0.42 : 0.84} rotation={[0.24, 0, 0]}>
    <group ref={v}><mesh geometry={g.a_v} material={e.av} raycast={() => null} /><Skurdur g={g.a_v_flotur} litur="#aecbf0" /><mesh geometry={g.b_v} material={e.b} raycast={() => null} /><mesh geometry={g.dna_v} material={e.d} raycast={() => null} /></group>
    <group ref={h}><mesh geometry={g.a_h} material={e.ah} raycast={() => null} /><Skurdur g={g.a_h_flotur} litur="#a6dccd" /><mesh geometry={g.dna_h} material={e.d} raycast={() => null} /></group>
    <group ref={t}><mesh geometry={g.dna_t} material={e.t} raycast={() => null} /></group>
    <group ref={l}>{G.lyf.map((m, i) => <Lyfjasameind key={i} m={m} r={0.15} kol={LYF} />)}<Agnir n={2} litur="#a8ff9a" ljos={0.5} f={(i, _t, o) => { o.position.set(...G.mg[i]) }}><sphereGeometry args={[0.13, 24, 18]} /></Agnir></group>
    <Merki position={[-2.9, 1.25, 0.6]} hlid={sima ? 14 : -60} texti="DNA bakteríunnar" flokkur="lina" />
    <Merki position={[2.2, -2.2, 0.9]} hlid={sima ? 14 : 70} texti="Gýrasi" flokkur="lina daufur" />
    {lyf ? <Merki position={[G.lyf[0].a[0][1], G.lyf[0].a[0][2] + 0.1, G.lyf[0].a[0][3] + 0.2]} hlid={sima ? 14 : 60} texti="Lyfið situr í skurðinum" flokkur="lina fremst" /> : <Merki position={sima ? [0, 3.3, 0] : [-2.6, 2.9, 0]} texti="Annar hluti DNA fer í gegn" flokkur="" />}
  </group>
}

/* ---------- Litningurinn í bakteríunni ---------- */
const BUTAR = 9, VAF = 21
/** Hringlaga litningur undinn upp í gorm. */
const hringur = (s: number, f: number): THREE.Vector3 => { const a = s * Math.PI * 2, x = 1.35 * Math.cos(a) + 0.18 * Math.cos(3 * a + f), y = 0.62 * Math.sin(a) + 0.12 * Math.sin(2 * a + f), n = new THREE.Vector3(Math.cos(a) * 0.6, Math.sin(a), 0).normalize(), w = s * Math.PI * 2 * VAF, r = 0.17; return new THREE.Vector3(x, y, 0.15 * Math.sin(2 * a)).addScaledVector(n, r * Math.cos(w)).add(new THREE.Vector3(0, 0, r * Math.sin(w))) }
const ENDAR = Array.from({ length: BUTAR }, (_, i) => hringur(i / BUTAR, 0))
export function Litningur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), hylki = useRef<THREE.Mesh>(null), b = useRef<(THREE.Group | null)[]>([])
  const bg = useMemo(() => Array.from({ length: BUTAR }, (_, i) => { const p = Array.from({ length: 70 }, (_, j) => hringur((i + j / 69) / BUTAR, 0)), c = p.reduce((s, q) => s.add(q), new THREE.Vector3()).multiplyScalar(1 / 70); return { c, g: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => q.clone().sub(c))), 150, 0.05, 10) } }), [])
  const kula = useMemo(() => { const g = new THREE.SphereGeometry(1, 110, 60).rotateZ(Math.PI / 2); return { g, p: (g.attributes.position.array as Float32Array).slice() } }, []), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7fd08a', transparent: true, opacity: 0.13, roughness: 0.25, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), []), ef = useVef({ a: DNA, b: '#c2811f', tid: 3, hryf: 0.02, gljai: 0.4 })
  /** s: skipting, l: hálf lengd, f: hve sundraður litningurinn er, d: dauði. */
  const st = () => { const t = T.current; if (lyf) return { s: 0, l: lerp(1.15, 2.5, mjuk(1.5, 7, t)), f: mjuk(1.2, 6, t), d: mjuk(8, 11, t), tv: 0 }; const u = (t % 10) / 10; return { s: mjuk(0.68, 0.95, u), l: lerp(1.15, 2.4, mjuk(0.15, 0.62, u)), f: 0, d: 0, tv: mjuk(0.1, 0.55, u) } }
  const stadur = (i: number, eint: number, S: ReturnType<typeof st>, t: number, o: THREE.Vector3) => { const q = bg[i].c, x = slembi(i, 1391) - 0.5, y = slembi(i, 1392) - 0.5; return o.set(q.x + (eint ? 1 : -1) * 1.62 * S.tv + S.f * (q.x * 0.75 + x * 0.9), q.y * (1 - 0.1 * S.tv) + S.f * y * 0.5 + 0.03 * Math.sin(t * 1.3 + i * S.f * 3), q.z + S.f * 0.3 * Math.sin(i * 2.1)) }
  useFrame(() => {
    const S = st(), t = T.current, P = kula.g.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < P.count; i++) { const x = kula.p[i * 3], X = x * 1.25 + Math.sign(x) * S.l * mjuk(0, 0.12, Math.abs(x)), kl = 1 - 0.93 * S.s * Math.exp(-((X / 0.42) ** 2)), r = 1.25 * kl * (1 + 0.05 * S.d * Math.sin(X * 5 + t)); P.setXYZ(i, X, kula.p[i * 3 + 1] * r, kula.p[i * 3 + 2] * r) }
    P.needsUpdate = true; kula.g.computeVertexNormals(); m.opacity = 0.13 * (1 - 0.65 * S.d); m.color.set('#7fd08a').lerp(GRAR, S.d)
    b.current.forEach((o, j) => { if (!o) return; const i = j % BUTAR, e = j < BUTAR ? 0 : 1; o.visible = !(e && S.tv < 0.02); stadur(i, e, S, t, o.position); o.rotation.set(S.f * 0.7 * Math.sin(i * 1.7), 0, S.f * (slembi(i, 1393) - 0.5) * 1.8); o.scale.setScalar(1 - 0.35 * S.d * slembi(i, 1394)) })
  })
  const V = useMemo(() => new THREE.Vector3(), []), brot = (i: number, t: number, o: THREE.Object3D) => { const S = st(), k = i % BUTAR, e = ENDAR[k]; stadur(k, i < BUTAR ? 0 : 1, S, t, V); o.position.set(V.x + (e.x - bg[k].c.x), V.y + (e.y - bg[k].c.y), V.z + (e.z - bg[k].c.z) + 0.05); return S }
  return <group position={sima ? [0, 1.2, 0] : [1.1, 0.15, 0]} scale={sima ? 0.52 : 1.02}>
    {Array.from({ length: BUTAR * 2 }, (_, j) => <group key={j} ref={(o) => { b.current[j] = o }}><mesh geometry={bg[j % BUTAR].g} material={ef} raycast={() => null} /></group>)}
    <Agnir n={BUTAR * 2} litur="#6f9fd8" ljos={0.2} f={(i, t, o) => { const S = brot(i, t, o); if (i >= BUTAR && S.tv < 0.02) return false; o.rotation.set(0, 0, i); o.scale.set(1.1, 0.85, 0.9) }}><sphereGeometry args={[0.15, 28, 20]} /></Agnir>
    {lyf && <Agnir n={BUTAR * 2} litur={LYF} ljos={0.6} f={(i, t, o) => { brot(i % BUTAR, t, o); const k = mjuk(0.2, 1.4, T.current); o.position.x += (i < BUTAR ? 0.07 : -0.07) + (1 - k) * (slembi(i, 1395) - 0.5) * 6; o.position.y += (1 - k) * 3; o.position.z += 0.16; o.rotation.set(0, 0, i * 1.9); o.scale.setScalar(k) }}>{HYLKI}</Agnir>}
    {/* Innihaldið lekur út þegar bakterían deyr */}
    {lyf && <Agnir n={60} litur="#9fe0a8" ljos={0.3} f={(i, t, o) => { const S = st(); if (S.d < 0.05) return false; const a = slembi(i, 1396) * 6.283, x = (slembi(i, 1397) - 0.5) * 6.4, r = 1.2 + 1.1 * ((slembi(i, 1398) + t * 0.12) % 1); o.position.set(x, r * Math.sin(a), r * Math.cos(a) * 0.6); o.scale.setScalar(S.d * (2.35 - r)) }}><sphereGeometry args={[0.05, 14, 10]} /></Agnir>}
    <mesh ref={hylki} geometry={kula.g} material={m} renderOrder={5} raycast={() => null} frustumCulled={false} />
    <Merki position={[lyf ? -2.2 : -1.9, 0.35, 0.3]} hlid={sima ? 14 : -110} texti="Litningur" flokkur="lina" />
    <Merki position={[1.2, -0.75, 0.4]} hlid={sima ? 14 : 110} texti={lyf ? 'Fastur gýrasi og lyf' : 'Gýrasi'} flokkur="lina daufur" />
    <Merki position={sima ? [0, -2, 0] : [0, 2.05, 0]} texti={lyf ? 'DNA-ið fer í búta' : 'Bakterían skiptir sér'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
const GRAR = new THREE.Color('#8a8f98')

/* ---------- Sinin ---------- */
const TH: { y: number; z: number; r: number; f: number; veik: boolean }[] = Array.from({ length: 15 }, (_, i) => { const rod = i % 5, lag = Math.floor(i / 5); return { y: (rod - 2) * 0.98 + (lag % 2) * 0.46 - 0.2, z: -0.95 * lag, r: 0.3 + 0.05 * slembi(i, 1399), f: slembi(i, 1400) * 6.28, veik: slembi(i, 1401) > 0.35 } }), LX = 12
const SF: P3[] = [[-3.1, 0.3, 0.12], [0.3, 1.27, 0.12], [2.9, -0.7, 0.12], [-0.9, -1.65, 0.12]]
const bylgja = (x: number, f: number) => 0.1 * Math.sin(x * 1.25 + f * 0.25)
export function Sinin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.32), th = useRef<(THREE.Group | null)[]>([]), fr = useRef<(THREE.Group | null)[]>([])
  const ef = useVef({ a: '#b8925e', b: '#6e4c2c', tid: 5, hryf: 0.07, gljai: 0.25 }), sf = useVef({ a: '#e08a78', b: '#8a3f3c', tid: 3, hryf: 0.02, gljai: 0.4 }), kj = useVef({ a: '#8a62b8', b: '#4c2f7a', tid: 3, hryf: 0.02, gljai: 0.4 })
  const tg = useMemo(() => TH.map((q) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 40 }, (_, i) => { const x = (i / 39 - 0.5) * LX; return new THREE.Vector3(x, bylgja(x, q.f), 0) })), 160, q.r, 22)), []), spola = useMemo(() => { const g = new THREE.SphereGeometry(1, 64, 32), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), m = 0.03 + 0.17 * Math.pow(1 - Math.abs(x), 0.9); p.setXYZ(i, x * 1.25, p.getY(i) * m + bylgja(x * 1.25, 0) * 0.6, p.getZ(i) * m) } g.computeVertexNormals(); return g }, [])
  useFrame(() => { const k = K.current; th.current.forEach((o, i) => { const s = 1 - (TH[i].veik ? 0.6 : 0.2) * k; o?.scale.set(1, s, s) }); fr.current.forEach((o, i) => o?.scale.set(1 - 0.22 * k * (0.6 + 0.5 * slembi(i, 1402)), 1 - 0.1 * k, 1)) })
  return <group position={sima ? [0, 0.85, 0] : [1.15, 0.1, 0]} scale={sima ? 0.44 : 0.88} rotation={[0.1, -0.16, 0.05]}>
    {TH.map((q, i) => <group key={i} position={[0, q.y, q.z]} ref={(o) => { th.current[i] = o }}><mesh geometry={tg[i]} material={ef} raycast={() => null} /></group>)}
    {SF.map((p, i) => <group key={i} position={[p[0], p[1] - 0.02, p[2] + 0.12]} ref={(o) => { fr.current[i] = o }}><mesh geometry={spola} material={sf} raycast={() => null} /><mesh material={kj} position={[0, 0.02, 0.1]} scale={[0.26, 0.1, 0.11]} raycast={() => null}><sphereGeometry args={[1, 32, 22]} /></mesh></group>)}
    {/* Nýtt kollagen frá sinafrumunum. Með lyfinu minnkar það. */}
    <Agnir n={56} litur="#fff0c8" ljos={0.45} f={(i, t, o) => { if (slembi(i, 1403) < 0.75 * K.current) return false; const p = SF[i % 4], u = (slembi(i, 1404) + t * 0.13) % 1, s = i % 2 ? 1 : -1; o.position.set(p[0] + (slembi(i, 1405) - 0.5) * 2 + u * 0.5, p[1] + s * lerp(0.08, 0.5, u), 0.36 - 0.1 * u); o.rotation.set(0, 0, Math.PI / 2 + 0.1 * Math.sin(i)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }}><capsuleGeometry args={[0.026, 0.3, 6, 10]} /></Agnir>
    {/* Ensím sem klippa kollagen */}
    <Agnir n={26} litur="#7fd65a" ljos={0.35} f={(i, t, o) => { const k = mjuk(0.1 + 0.5 * slembi(i, 1406), 0.4 + 0.5 * slembi(i, 1406), K.current); if (k < 0.02 && i > 3) return false; const q = TH[i % 5]; o.position.set(((slembi(i, 1407) + t * 0.012) % 1 - 0.5) * 9.5, q.y + 0.2 * Math.sin(t * 0.9 + i), 0.34 + 0.06 * Math.sin(t * 2 + i)); o.rotation.set(t + i, i, 0); o.scale.setScalar(i > 3 ? k : 1) }}><icosahedronGeometry args={[0.1, 1]} /></Agnir>
    <Agnir n={40} litur={LYF} ljos={0.6} f={(i, t, o) => { if (K.current < 0.02) return false; o.position.set(((slembi(i, 1408) + t * 0.02) % 1 - 0.5) * 10, (slembi(i, 1409) - 0.5) * 4.6 + 0.15 * Math.sin(t + i), 0.55 + 0.2 * Math.sin(t * 0.7 + i)); o.rotation.set(0, 0, i + t * 0.3); o.scale.setScalar(Math.min(1, K.current * 4)) }}>{HYLKI}</Agnir>
    <Merki position={[SF[1][0] + 0.4, SF[1][1] + 0.05, 0.4]} hlid={sima ? 14 : 60} texti="Sinafruma" flokkur="lina" />
    <Merki position={sima ? [-1.6, -0.25, 0.4] : [-3.6, 1.75, 0.3]} hlid={sima ? 14 : -60} texti={lyf ? 'Minna kollagen' : 'Kollagenþræðir'} flokkur={lyf ? 'lina fremst' : 'lina daufur'} />
    {lyf && <Merki position={sima ? [0.6, -2.7, 0.5] : [2.6, -2.75, 0.5]} texti="Fleiri ensím klippa þræðina" flokkur="" />}
  </group>
}
