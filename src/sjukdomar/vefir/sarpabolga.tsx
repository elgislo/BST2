import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { BOGI, Lag } from './sameiginlegt/pipa'

/** sa: sarpar. kr: samdráttur og hár þrýstingur. bo: bólga í einum sarpi. ro: rof og ígerð. tr: trefjar í hægðum. am: sýklalyf. sk: bútur tekinn og endar saumaðir saman. */
const STIG = [
  { sa: 0, kr: 0, bo: 0, ro: 0, tr: 0.5, am: 0, sk: 0, merki: 'Hægðir renna hjá' },
  { sa: 0.12, kr: 1, bo: 0, ro: 0, tr: 0, am: 0, sk: 0, merki: 'Þrýstingurinn hækkar' },
  { sa: 1, kr: 0.5, bo: 0, ro: 0, tr: 0, am: 0, sk: 0, merki: 'Slímhúðin bungar út' },
  { sa: 1, kr: 0.4, bo: 1, ro: 0, tr: 0, am: 0, sk: 0, merki: 'Hálsinn er stíflaður' },
  { sa: 1, kr: 0.4, bo: 1, ro: 1, tr: 0, am: 0, sk: 0, merki: 'Sarpurinn rofnar' },
  { sa: 1, kr: 0, bo: 0, ro: 0, tr: 1, am: 0, sk: 0, merki: 'Mjúkar hægðir, minni þrýstingur' },
  { sa: 1, kr: 0.2, bo: 0.3, ro: 0, tr: 0.3, am: 1, sk: 0, merki: 'Bakteríum fækkar' },
  { sa: 0, kr: 0, bo: 0, ro: 0, tr: 0.5, am: 0, sk: 1, merki: 'Heilir endar saumaðir saman' },
]
const N = 160, MP = new THREE.CatmullRomCurve3([[-3.9, -0.95], [-2.2, -0.72], [-0.4, -0.42], [1.5, -0.52], [3.1, -0.9]].map(([x, y]) => new THREE.Vector3(x, y, 0))).getSpacedPoints(N)
const leid = (u: number): [number, number, number, number] => { const q = Math.min(0.99999, Math.max(0, u)) * N, i = Math.floor(q), k = q - i, a = MP[i], b = MP[i + 1], l = Math.hypot(b.x - a.x, b.y - a.y); return [lerp(a.x, b.x, k), lerp(a.y, b.y, k), -(b.y - a.y) / l, (b.x - a.x) / l] }
/** Sarparnir: staður á ristlinum og hvort þeir snúa upp eða niður. Sá í miðjunni bólgnar. */
const SARPAR: [number, 1 | -1][] = [[0.2, 1], [0.5, 1], [0.8, 1], [0.35, -1], [0.66, -1]], VEIKI = 1, C = 0.78, R = 0.27, HALS = 0.11, LENGD = C + 0.5
const VEGGUR = 0.62, TAU = Math.PI * 2
const kula = (y: number, c: number, r: number) => Math.sqrt(Math.max(0, r * r - (y - c) ** 2))

/** Bugðuristillinn opinn að framan með sörpum sem bunga út á milli vöðvaþráðanna. */
export function Sarpar({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur')
  const SA = useMjukt(a.sa, 0.55), KR = useMjukt(a.kr, 0.6), BO = useMjukt(a.bo, 0.6), RO = useMjukt(a.ro, 0.7), TR = useMjukt(a.tr, 0.6), AM = useMjukt(a.am, 0.7), SK = useMjukt(a.sk, 0.6)
  const haegd = useVef({ a: '#7c5630', b: '#4a3018', tid: 4, hryf: 0.02, gljai: 0.2 }), neu = useVef({ a: '#c0b0d8', b: '#7c6aa0', tid: 4, hryf: 0.02, gljai: 0.4 })
  const e = useMemo(() => {
    /** Göt í vegg ristilsins þar sem hálsar sarpanna fara í gegn. */
    const got = { value: SARPAR.map(([u, m]) => { const L = leid(u); return new THREE.Vector4(L[0], L[1], L[2] * m, L[3] * m) }) }, gr = { value: 0 }
    const f = (c: string, r = 0.4) => { const m = new THREE.MeshPhysicalMaterial({ color: c, roughness: r, clearcoat: 0.5, side: THREE.DoubleSide }); m.onBeforeCompile = (h) => { h.uniforms.uGot = got; h.uniforms.uGr = gr; h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS = position;'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vS; uniform vec4 uGot[5]; uniform float uGr;').replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfor (int i = 0; i < 5; i++) { vec2 d = vS.xy - uGot[i].xy; float l = dot(d, uGot[i].zw); vec2 q = d - uGot[i].zw * l; if (l > 0. && dot(q, q) + vS.z * vS.z < uGr * uGr) discard; }') }; return m }
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.4, clearcoat: 0.5, side: THREE.DoubleSide, ...x })
    return { gr, slim: f('#b87068', 0.32), vodvi: f('#963f3a'), hud: f('#b89480', 0.3), sslim: m('#b87068', { roughness: 0.32 }), shud: m('#b89480'), veik: m('#b87068', { roughness: 0.32 }), veikh: m('#b89480'), slagaed: m('#b0343a'), blaaed: m('#4c5ca0'), bakt: m('#4cb088', { emissive: '#135a40', emissiveIntensity: 0.45 }), igerd: m('#b0a048', { transparent: true, opacity: 0, roughness: 0.3, depthWrite: false }), saumur: m('#5a7ab8') }
  }, [])
  const K = useMemo(() => { const c = (x: string) => new THREE.Color(x); return { slim: c('#b87068'), hud: c('#b89480'), bolga: c('#c02c28'), drep: c('#4c2a30') } }, [])
  const form = useMemo(() => {
    const st = new THREE.SphereGeometry(1, 40, 28), p = st.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.12 * Math.sin(v.x * 4 + 1) * Math.sin(v.y * 5) + 0.06 * Math.sin(v.z * 8 + v.x * 5)); p.setXYZ(i, v.x, v.y, v.z) } st.computeVertexNormals()
    /** Æðar fara í gegnum vöðvann einmitt þar sem sarparnir myndast. */
    const aedar = SARPAR.map(([u, m]) => { const L = leid(u), q = (t: number, n: number, z: number) => new THREE.Vector3(L[0] + L[3] * t + L[2] * n * m, L[1] - L[2] * t + L[3] * n * m, z); return [0, 0.09].map((d) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([q(0.72 + d, 1.55, -0.55), q(0.56 + d, 1.25, -0.42), q(0.28 + d, 1.02, -0.3), q(0.2 + d, 0.8, -0.22), q(0.17 + d, 0.6, -0.18)]), 40, d ? 0.026 : 0.034, 10)) })
    return { st, aedar, stafur: new THREE.CapsuleGeometry(0.026, 0.07, 5, 12), kula: new THREE.SphereGeometry(1, 40, 28), spor: new THREE.CapsuleGeometry(0.02, 0.2, 5, 10).rotateZ(Math.PI / 2) }
  }, [])
  /** Holið í ristlinum. Samdráttur þrengir það á milli hólfa. */
  const op = (u: number, k: number) => VEGGUR + 0.05 * Math.sin(u * 44) + 0.02 * Math.sin(k * 26 + u * 60) - KR.current * 0.26 * (Math.exp(-(((u - 0.31) / 0.045) ** 2)) + Math.exp(-(((u - 0.72) / 0.045) ** 2)))
  const r1 = (u: number, k: number) => op(u, k) + 0.08, r2 = (u: number, k: number) => r1(u, k) + 0.15 + 0.09 * KR.current, r3 = (u: number, k: number) => r2(u, k) + 0.045
  const lyk = () => KR.current * 3
  /** Sarpur númer i: leið út eftir veggnum og geislar innri og ytri marka. */
  const sL = SARPAR.map(([u, m]) => { const L = leid(u); return (v: number): [number, number, number, number] => { const h = VEGGUR - 0.03 + v * LENGD * Math.max(0.02, SA.current); return [L[0] + L[2] * h * m, L[1] + L[3] * h * m, L[3], -L[2]] } })
  const b = (i: number) => (i === VEIKI ? BO.current : 0)
  const inni = (i: number, v: number) => { const y = v * LENGD, r = R + 0.08 * b(i); return SA.current * (y < C ? Math.max(HALS, kula(y, C, r)) : kula(y, C, r)) }
  const uti = (i: number, v: number, t: number) => { const y = v * LENGD, r = R + 0.08 * b(i) + t * (1 + 0.5 * b(i)); return SA.current * (y < C ? Math.max(HALS + t, kula(y, C, r)) : kula(y, C, r)) }
  const slyk = (i: number) => () => SA.current * 5 + b(i) * 2.3 + KR.current
  useFrame(() => { const w = BO.current, d = RO.current; e.gr.value = (HALS + 0.055) * SA.current; e.veik.color.copy(K.slim).lerp(K.bolga, w * 0.85).lerp(K.drep, d * 0.4); e.veikh.color.copy(K.hud).lerp(K.bolga, w * 0.65); e.igerd.opacity = 0.62 * d })
  /** Staður inni í sarpi i. */
  const iSarpi = (i: number, n: number, t: number, o: THREE.Vector3) => { const L = sL[i](C / LENGD), r = (R + 0.08 * b(i) - 0.05) * Math.sqrt(slembi(n, 1)), w = slembi(n, 2) * TAU + 0.2 * Math.sin(t * 0.6 + n); o.set(L[0] + Math.cos(w) * r, L[1] + Math.sin(w) * r, 0.02 - 0.1 * slembi(n, 3)) }
  const T = sL[VEIKI], topp = T(1), sjukt = stig > 0 || s > 0, V = leid(0.5), IG = [V[0] + 0.12, V[1] + VEGGUR + LENGD + 0.36]
  return <group position={sima ? [0.28, 0.72, 0] : [0.75, 0.05, 0]} scale={sima ? 0.6 : 1.02} rotation={[0.1, -0.1, 0]}>
    <Lag n={220} leid={leid} inn={op} ut={r1} efni={e.slim} lykill={lyk} />
    <Lag n={220} leid={leid} inn={r1} ut={r2} efni={e.vodvi} lykill={lyk} />
    <Lag n={220} leid={leid} inn={r2} ut={r3} efni={e.hud} lykill={lyk} />
    {SARPAR.map((_, i) => <group key={i} visible={a.sk < 0.5}>
      <Lag n={72} m={36} leid={sL[i]} inn={(v) => inni(i, v)} ut={(v) => uti(i, v, 0.05)} efni={i === VEIKI ? e.veik : e.sslim} lykill={slyk(i)} />
      <Lag n={72} m={36} leid={sL[i]} inn={(v) => uti(i, v, 0.05)} ut={(v) => uti(i, v, 0.075)} efni={i === VEIKI ? e.veikh : e.shud} lykill={slyk(i)} />
      {form.aedar[i].map((g, j) => <mesh key={j} geometry={g} material={j ? e.blaaed : e.slagaed} raycast={() => null} />)}
    </group>)}
    {/* Hægðirnar: harðir kögglar án trefja, mjúkar og samfelldar með þeim */}
    <Eintok n={13} geo={form.st} efni={haegd} f={(i, o, t) => { const v = (i / 13 + t * lerp(0.006, 0.02, TR.current)) % 1, L = leid(v), g = lerp(0.2, 0.33, TR.current) * Math.min(1, v * 14, (1 - v) * 14), r = Math.min(g, op(v, 0.5) - 0.06); o.position.set(L[0], L[1] + 0.05 * Math.sin(i * 3), -0.05); o.rotation.set(i, i * 2 + t * 0.05, i); o.scale.set(r * lerp(1, 1.15, TR.current), r, r) }} />
    {/* Köggull í sörpunum og stíflan í hálsi þess veika */}
    <Eintok n={5} geo={form.st} efni={haegd} f={(i, o) => { const k = mjuk(0.6, 1, SA.current) * (1 - SK.current); if (k < 0.05) return false; const v = i === VEIKI ? lerp(0.52, 0.3, BO.current) : 0.58, L = sL[i](v); o.position.set(L[0], L[1], 0); o.rotation.set(i, i, i); const r = i === VEIKI ? 0.13 : 0.09 + 0.03 * slembi(i, 9); o.scale.setScalar(r * k) }} />
    {/* Þrýstingurinn ýtir út á vegginn */}
    <Agnir n={70} litur="#f0c060" ljos={0.35} f={(i, t, o) => { if (slembi(i, 4) > KR.current) return false; const v = lerp(0.36, 0.67, slembi(i, 5)), q = (slembi(i, 6) + t * 0.4) % 1, m = i % 2 ? 1 : -1, L = leid(v), h = m * lerp(0.3, op(v, 0.5) - 0.05, q); o.position.set(L[0] + L[2] * h, L[1] + L[3] * h, 0.12); o.scale.setScalar(0.028 * Math.min(1, q * 6, (1 - q) * 6)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
    <Eintok n={110} geo={form.stafur} efni={e.bakt} f={(i, o, t) => { if (i < 34) { const v = slembi(i, 7), L = leid(v), h = (op(v, 0.5) - 0.07) * (i % 2 ? 1 : -1); o.position.set(L[0] + L[2] * h, L[1] + L[3] * h, 0.03); o.rotation.z = i + 0.4 * Math.sin(t + i); return } if (slembi(i, 8) > BO.current * (1 - 0.75 * AM.current) || SA.current < 0.7) return false; iSarpi(VEIKI, i, t, o.position); o.position.z += 0.08; o.rotation.z = i + 0.5 * Math.sin(t + i) }} />
    {/* Daufkyrningar í vegg sarpsins og umhverfis hann */}
    <Eintok n={26} geo={bf.neutrofill} efni={neu} f={(i, o, t) => { const k = mjuk((i / 26) * 0.7, (i / 26) * 0.7 + 0.3, BO.current); if (k < 0.05 || SA.current < 0.7) return false; const L = T(C / LENGD), w = lerp(-0.7, Math.PI + 0.7, i / 25), r = R + 0.13 + 0.16 * slembi(i, 10) + 0.02 * Math.sin(t * 0.8 + i) + (1 - k) * 0.5; o.position.set(L[0] + Math.cos(w) * r, L[1] + Math.sin(w) * r, 0.08); o.rotation.set(t * 0.2 + i, i, 0); o.scale.setScalar(0.085 * k) }} />
    {/* Ígerðin utan við rofið */}
    <Eintok n={1} geo={form.st} efni={e.igerd} f={(_, o, t) => { if (RO.current < 0.03) return false; o.position.set(IG[0], IG[1], -0.1); o.scale.set(0.95 * RO.current, (0.47 + 0.01 * Math.sin(t * 2)) * RO.current, 0.4 * RO.current) }} />
    <Agnir n={90} litur="#b8a848" ljos={0.12} f={(i, t, o) => { if (slembi(i, 11) > RO.current * 1.1 - 0.1) return false; const q = (slembi(i, 12) + t * 0.09) % 1, w = slembi(i, 13) * TAU, r = Math.sqrt(slembi(i, 14)), f = mjuk(0.15, 0.8, q); o.position.set(lerp(topp[0] + 0.05 * Math.cos(w), IG[0] + 0.8 * r * Math.cos(w), f), lerp(V[1] + VEGGUR + C, IG[1] + 0.36 * r * Math.sin(w), f), 0.3); o.scale.setScalar(0.04 * Math.min(1, q * 8, (1 - q) * 6)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
    <Agnir n={50} litur="#4ae08a" ljos={0.6} f={(i, t, o) => { if (slembi(i, 15) > AM.current) return false; const q = (slembi(i, 16) + t * 0.13) % 1, w = lerp(0.1, Math.PI - 0.1, slembi(i, 17)), L = T(C / LENGD), r = lerp(1.1, 0.12, q); o.position.set(L[0] + Math.cos(w) * r, L[1] + Math.sin(w) * r, 0.26); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.042 * Math.min(1, q * 7, (1 - q) * 7)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
    {/* Saumurinn þar sem veiki búturinn var */}
    <Eintok n={13} geo={form.spor} efni={e.saumur} f={(i, o) => { const k = mjuk(0.4, 1, SK.current); if (k < 0.05) return false; const L = leid(0.5), w = BOGI(i / 12), kant = i === 0 || i === 12, r = kant ? r2(0.5, i / 12) - 0.1 : op(0.5, i / 12) - 0.01; o.position.set(L[0] + L[2] * Math.sin(w) * r, L[1] + L[3] * Math.sin(w) * r, kant ? 0.03 : Math.cos(w) * r); o.scale.setScalar(k * 1.2) }} />
    <Merki position={a.sk ? [V[0], V[1] + 0.95, 0.4] : a.ro ? [IG[0], IG[1] + 0.05, 0.6] : a.sa > 0.5 ? [V[0], V[1] + VEGGUR + LENGD + 0.18, 0.4] : [V[0], V[1] + 1.05, 0.4]} hlid={0} texti={a.merki} flokkur={sjukt ? 'fremst' : ''} />
    {!sima && <><Merki position={[leid(0.1)[0], leid(0.1)[1] - 0.76, 0.3]} hlid={0} texti="Vöðvalag" flokkur="daufur" /><Merki position={[leid(0.93)[0], leid(0.93)[1] - 0.05, 0.75]} hlid={0} texti="Bugðuristill" flokkur="daufur" />{a.sa > 0.5 && <Merki position={[leid(0.35)[0], leid(0.35)[1] - 2.0, 0.3]} hlid={0} texti="Sarpur" flokkur="daufur" />}</>}
  </group>
}
