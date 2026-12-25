import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Blodrur, lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** h: hæð totanna. k: dýpt kirtlanna. gl: glúten sem fer í gegnum þekjuna. t: T-frumur. ie: eitilfrumur inni í þekjunni. ma: glúten í matnum. */
const STIG = [
  { h: 2.35, k: 0.45, gl: 0.02, t: 0.08, ie: 0.05, ma: 0.7, merki: 'Háar þarmatotur' },
  { h: 2.35, k: 0.45, gl: 0.7, t: 0.2, ie: 0.15, ma: 1, merki: 'Glíadín kemst inn' },
  { h: 1.95, k: 0.65, gl: 0.9, t: 0.75, ie: 0.55, ma: 1, merki: 'T-frumur svara' },
  { h: 1, k: 1, gl: 1, t: 1, ie: 0.9, ma: 1, merki: 'Toturnar styttast' },
  { h: 0.12, k: 1.3, gl: 1, t: 1, ie: 1, ma: 1, merki: 'Slétt slímhúð' },
  { h: 2.1, k: 0.55, gl: 0, t: 0.15, ie: 0.1, ma: 0, merki: 'Toturnar vaxa aftur' },
]
const P = 2.5, NV = 5, NT = 34, NK = 14, NU = NV * (NT + NK) + 1, NZ = 26, DYPT = 3, BOTN = -2.95, NC = 250, BR = 0.19
const midja = (v: number) => (v - (NV - 1) / 2) * P
const pw = (x: number, e: number) => Math.sign(x) * Math.abs(x) ** e
/** Yfirborð slímhúðarinnar séð frá hlið. x vex alltaf svo flöturinn verður heill. */
const linan = (H: number, K: number, px: Float32Array, py: Float32Array) => {
  /* Þegar toturnar hverfa verður yfirborðið slétt með þröngum kirtilopum */
  const RV = lerp(1.07, 0.86, Math.min(1, H / 2.35)); let q = 0
  for (let v = 0; v < NV; v++) {
    const c = midja(v)
    for (let i = 0; i < NT; i++) { const w = Math.PI * (1 - i / NT); px[q] = c + RV * pw(Math.cos(w), 0.42); py[q++] = H * Math.sin(w) ** 0.55 }
    for (let i = 0; i < NK; i++) { const w = Math.PI * (1 - i / NK); px[q] = c + P / 2 + (P / 2 - RV) * pw(Math.cos(w), 0.6); py[q++] = -K * Math.sin(w) ** 0.6 }
  }
  px[q] = midja(NV - 1) + P - RV; py[q] = 0
}
/** Skurður í gegnum slímhúð smáþarmanna. Totur taka upp næringu en styttast þegar ónæmiskerfið svarar glúteni. */
export function Totur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 4 : stig], sima = useThree((q) => q.size.width < q.size.height), H = useMjukt(a.h, 0.7), K = useMjukt(a.k, 0.7), GL = useMjukt(a.gl, 0.8), TF = useMjukt(a.t, 0.6), IE = useMjukt(a.ie, 0.6), MA = useMjukt(a.ma, 1), sidast = useRef(NaN), aedar = useRef<THREE.Group>(null)
  const flotur = useVef({ a: '#eaa392', b: '#b8604f', tid: 3, hryf: 0.03, gljai: 0.7, tvihlida: true }), vefur = useVef({ a: '#c9716a', b: '#7e3440', tid: 2.2, hryf: 0.04, gljai: 0.25, tvihlida: true }), fruma = useVef({ a: '#f6bfa8', b: '#d08a78', tid: 4, hryf: 0.02, gljai: 0.5 }), tfr = useVef({ a: '#8f7cf0', b: '#4a349c', tid: 6, hryf: 0.05, gljai: 0.5 }), ied = useVef({ a: '#c05ae0', b: '#6a2490', tid: 6, hryf: 0.05, gljai: 0.5 }), aed = useVef({ a: '#e03a40', b: '#96141e', tid: 5, hryf: 0.01, gljai: 0.6 })
  const G = useMemo(() => {
    const net = (w: number, h: number) => { const g = new THREE.BufferGeometry(), ix: number[] = []; for (let j = 0; j < h - 1; j++) for (let i = 0; i < w - 1; i++) { const q = j * w + i; ix.push(q, q + 1, q + w, q + 1, q + w + 1, q + w) } g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(w * h * 3), 3)); g.setIndex(ix); return g }
    return { ofan: net(NU, NZ + 1), framan: net(NU, 2), kubb: new RoundedBoxGeometry(BR * 0.93, 0.44, 0.34, 4, 0.07), bursti: new RoundedBoxGeometry(BR * 0.95, 0.075, 0.32, 3, 0.03), lykkja: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.24, -0.9], [-0.27, 0.2], [-0.26, 1.35], [0, 1.72], [0.26, 1.35], [0.27, 0.2], [0.24, -0.9]].map(([x, y]) => new THREE.Vector3(x, y, 0))), 80, 0.055, 12) }
  }, [])
  const L = useMemo(() => ({ x: new Float32Array(NU), y: new Float32Array(NU), s: new Float32Array(NU) }), []), st = useMemo(() => ({ x: 0, y: 0, w: 0 }), [])
  useFrame(() => {
    if (aedar.current) for (const c of aedar.current.children) c.scale.y = Math.max(0.12, H.current / 2.35)
    const l = H.current + K.current * 3; if (!(Math.abs(l - sidast.current) <= 0.002)) {
      sidast.current = l; linan(H.current, K.current, L.x, L.y); for (let i = 1; i < NU; i++) L.s[i] = L.s[i - 1] + Math.hypot(L.x[i] - L.x[i - 1], L.y[i] - L.y[i - 1])
      const A = G.ofan.attributes.position, B = G.framan.attributes.position
      for (let j = 0; j <= NZ; j++) { const z = (-DYPT * j) / NZ, f = 0.3 + 0.7 * Math.abs(Math.cos((Math.PI * z) / 1.5)) ** 0.45; for (let i = 0; i < NU; i++) A.setXYZ(j * NU + i, L.x[i], L.y[i] > 0 ? L.y[i] * f : L.y[i], z) }
      for (let i = 0; i < NU; i++) { B.setXYZ(i, L.x[i], L.y[i], 0); B.setXYZ(NU + i, L.x[i], BOTN, 0) }
      A.needsUpdate = B.needsUpdate = true; G.ofan.computeVertexNormals(); G.framan.computeVertexNormals()
    }
  })
  /** Staður eftir línunni, talið frá miðju. w er hallinn. Skilar false þegar línan er búin. */
  const a_linu = (d: number) => {
    const m = L.s[NU - 1], q = m / 2 + d; if (!(q > 0.02 && q < m - 0.02)) return false
    let lo = 0, hi = NU - 1; while (hi - lo > 1) { const k = (lo + hi) >> 1; if (L.s[k] > q) hi = k; else lo = k }
    const u = (q - L.s[lo]) / Math.max(1e-5, L.s[hi] - L.s[lo]); st.x = lerp(L.x[lo], L.x[hi], u); st.y = lerp(L.y[lo], L.y[hi], u); st.w = Math.atan2(L.y[hi] - L.y[lo], L.x[hi] - L.x[lo]); return true
  }
  const inn = (d: number, dj: number, z: number, o: THREE.Object3D) => { if (!a_linu(d)) return false; o.position.set(st.x + Math.sin(st.w) * dj, st.y - Math.cos(st.w) * dj, z); o.rotation.z = st.w; return true }
  const cd = (i: number) => (i - NC / 2) * BR
  /** Glíadínbrot á leið inn. Skilar 0 utan þekjunnar og 1 þegar vefjatransglútamínasi hefur breytt því. */
  const brot = (i: number, t: number, o: THREE.Object3D) => {
    if (slembi(i, 1) > MA.current) return -1
    const u = (slembi(i, 2) + t * 0.06) % 1
    if (slembi(i, 3) > GL.current) { o.position.set(-6 + ((slembi(i, 4) * 12 + t * 0.5) % 12), Math.max(H.current + 0.5, 1) + 1.3 * slembi(i, 5) + 0.1 * Math.sin(t + i), 0.3); o.scale.setScalar(Math.min(1, (6 - Math.abs(o.position.x)) * 2)); return 0 }
    if (!a_linu((slembi(i, 6) - 0.5) * L.s[NU - 1] * 0.8)) return -1
    const d = lerp(-1.5, 0.95, u), ur = d < 0 ? -d : 0; o.position.set(st.x + Math.sin(st.w) * d * (d < 0 ? 0.35 : 0.5), st.y - Math.cos(st.w) * d * 0.55 + ur * 0.9, 0.34); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)); return d > 0.45 ? 1 : 0
  }
  return <group position={sima ? [0.1, 0.95, 0] : [0.85, 0, 0]} rotation={[0.1, -0.05, 0]} scale={sima ? 0.48 : 0.9}>
    <mesh geometry={G.ofan} material={flotur} frustumCulled={false} raycast={() => null} /><mesh geometry={G.framan} material={vefur} frustumCulled={false} raycast={() => null} />
    {/* Þekjufrumur með burstafaldi */}
    <Eintok n={NC} geo={G.kubb} efni={fruma} f={(i, o) => { if (!inn(cd(i), 0.2, 0.02, o)) return false; const k = 1 - 0.35 * mjuk(1.6, 0.3, H.current) * slembi(i, 7); o.scale.set(1, k, 1) }} />
    <Agnir n={NC} litur="#6a3f9a" ljos={0.05} f={(i, _t, o) => inn(cd(i), 0.29, 0.17, o)}><sphereGeometry args={[0.062, 14, 10]} /></Agnir>
    <Eintok n={NC} geo={G.bursti} efni={useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff0c8', emissive: '#c8a050', emissiveIntensity: 0.3, roughness: 0.4, clearcoat: 0.6 }), [])} f={(i, o) => { if (slembi(i, 8) < 0.7 * mjuk(1.8, 0.2, H.current)) return false; return inn(cd(i), -0.045, 0.02, o) }} />
    {/* Háræðar í hverri totu */}
    <group ref={aedar}>{Array.from({ length: NV }, (_, v) => <mesh key={v} geometry={G.lykkja} material={aed} position={[midja(v), 0, 0.06]} raycast={() => null} />)}</group>
    {/* Eitilfrumur á milli þekjufrumna og T-frumur undir þeim */}
    <Blodrur n={64} e={ied} f={(i, t, o) => { const k = mjuk(slembi(i, 9) * 0.8, slembi(i, 9) * 0.8 + 0.2, IE.current); o.rotation.set(0, 0, 0); if (!inn((slembi(i, 10) - 0.5) * L.s[NU - 1] * 0.96, 0.24 + 0.03 * Math.sin(t + i), 0.24, o)) { o.scale.setScalar(0.001); return } o.scale.setScalar(Math.max(0.001, 0.46 * k)) }} />
    <Blodrur n={58} e={tfr} f={(i, t, o) => { const k = mjuk(slembi(i, 11) * 0.8, slembi(i, 11) * 0.8 + 0.2, TF.current), v = i % NV, y = lerp(-1.9, Math.max(-0.6, H.current - 0.75), slembi(i, 12)), b = y > -0.5 ? 0.55 : 2; o.position.set(midja(v) + (slembi(i, 13) - 0.5) * b + 0.03 * Math.sin(t + i), y + 0.03 * Math.cos(t * 0.8 + i), 0.14); o.scale.setScalar(Math.max(0.001, 0.72 * k)) }} />
    <Agnir n={130} litur="#ffc23a" ljos={0.9} r={0.035} f={(i, t, o) => { if (slembi(i, 14) > (TF.current - 0.15) * 1.1) return false; const v = i % NV, u = (slembi(i, 15) + t * 0.22) % 1, y = lerp(-1.6, Math.max(-0.5, H.current - 0.7), slembi(i, 16)), w = slembi(i, 17) * 6.283; o.position.set(midja(v) + Math.cos(w) * u * 0.8, y + Math.sin(w) * u * 0.8, 0.28); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Glútenbrot: appelsínugul utan við vefinn, rauð eftir að ensímið breytir þeim */}
    <Agnir n={80} litur="#ff9a2a" ljos={0.6} f={(i, t, o) => brot(i, t, o) === 0}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    <Agnir n={80} litur="#ff3a6a" ljos={0.8} f={(i, t, o) => brot(i, t, o) === 1}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    {/* Næring: fer inn í toturnar eða fram hjá */}
    <Agnir n={110} litur="#6fe0a0" ljos={0.6} f={(i, t, o) => {
      const u = (slembi(i, 18) + t * 0.07) % 1
      if (slembi(i, 19) < mjuk(0.05, 2.2, H.current)) { if (!a_linu((slembi(i, 20) - 0.5) * L.s[NU - 1] * 0.92) || st.y < 0.2) return false; const d = lerp(-1.1, 0.62, u); o.position.set(st.x + Math.sin(st.w) * d * 0.7, st.y - Math.cos(st.w) * d * 0.6 + (d < 0 ? -d * 0.5 : 0), 0.3) } else o.position.set(lerp(-6, 6, u), Math.max(H.current + 0.45, 0.6) + 1.5 * slembi(i, 21) + 0.08 * Math.sin(t * 1.5 + i), 0.3)
      o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6))
    }}><sphereGeometry args={[0.075, 14, 10]} /></Agnir>
    <Merki position={[midja(3), Math.max(0.5, a.h) + 0.45, 0.4]} hlid={0} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />
    {!sima && a.t > 0.5 && <Merki position={[midja(1) + 0.3, -1.4, 0.4]} hlid={-60} texti="T-frumur" flokkur="lina" />}
    <Merki position={[midja(2) + P / 2, -a.k - 0.55, 0.4]} texti={a.k > 0.9 ? 'Dýpri kirtlar' : 'Kirtill'} flokkur="daufur" />
    {a.h < 1.1 && <Merki position={[midja(1), 2.35, 0.4]} texti="Næringin fer fram hjá" flokkur="" />}{!sima && a.h > 2 && <Merki position={[midja(4) - 0.2, 0.7, 0.4]} hlid={50} texti="Háræð" flokkur="lina daufur" />}
  </group>
}
