import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { Slagaed } from './sameiginlegt/aedar'
import { type P3, lerp } from './sameiginlegt/grunnur'
import { HJH, HK, HNU, Hjartahluti } from './sameiginlegt/hjarta'

const LYF = '#b088ff', KALK = '#7fd4ff', BOD = '#ffe27a'

export { Thrystibylgja as Garnirnar } from './loperamid'

/** Æðin sem víkkar þegar kalsíum kemst ekki inn í sléttan vöðva. */
export const Aedin = ({ lyf }: Senueigindi) => <Slagaed lyf={lyf} agnir={KALK} n={['Kalsíum fer inn í vöðvann', 'Minna kalsíum kemst inn']} vidd={['Æðin er þröng', 'Æðin víkkar']} lyfl={LYF} />

/* ---------- Hringurinn: rafboð sem fer í hring um AV-hnútinn ---------- */
const AV: P3 = [-0.52, 0.45, 1.78], RITN = 260
/** Hringurinn sjálfur: upp um gáttina og aftur niður í hnútinn. */
const HRINGUR = new THREE.CatmullRomCurve3(([AV, [0.28, 1.05, 1.72], [0.12, 2.05, 1.3], [-0.95, 2.15, 1.25], [-1.42, 1.3, 1.52]] as P3[]).map((p) => new THREE.Vector3(...p)), true, 'catmullrom', 0.5)
/** Leiðir boðanna niður í sleglana tvo. */
const NID: P3[][] = [[AV, [-0.2, -0.1, 2.05], [0.05, -0.7, 2.25], [-0.45, -1.3, 2.1], [-0.95, -0.9, 1.95]], [AV, [-0.2, -0.1, 2.05], [0.25, -0.8, 2.3], [0.85, -1.6, 2.1], [1.45, -1.1, 1.85]]]
const bol = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))

export function Hringurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), T = useTimi(lyf), L = useMjukt(lyf ? 1 : 0, 0.8)
  const lei = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8b04a', roughness: 0.4, clearcoat: 0.5 }), []), hring = useMemo(() => new THREE.TubeGeometry(HRINGUR, 120, 0.05, 12), [])
  const nid = useMemo(() => NID.map((k) => { const c = new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))); return { c, g: new THREE.TubeGeometry(c, 60, 0.045, 12) } }), [])
  const en = useVef({ a: '#8fe0c4', b: '#2f7a64', tid: 3, hryf: 0.02, gljai: 0.5 })
  const s = useRef({ sl: 0, ga: 0 }), saga = useRef(new Float32Array(RITN)), safn = useRef(0), fasi = useRef(0), hn = useRef<THREE.Mesh>(null), sin = useRef<THREE.Mesh>(null)
  const glo = useMemo(() => new THREE.MeshBasicMaterial({ color: BOD, toneMapped: false }), []), glo2 = useMemo(() => new THREE.MeshBasicMaterial({ color: BOD, toneMapped: false }), [])
  const [stig, setStig] = useState(0), s0 = useRef(0)
  /** 0 hringurinn gengur, 1 lyfið kemur í hnútinn, 2 hringurinn rofnar, 3 sínushnúturinn tekur við. */
  const stada = () => (!lyf ? 0 : T.current < 2.6 ? 1 : T.current < 4.4 ? 2 : 3)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), st = stada(), hratt = st < 2
    // Hringurinn gengur á 0,36 s en sínustakturinn á 0,92 s.
    fasi.current += (dt / (hratt ? 0.36 : 0.92)) * (st === 2 ? Math.max(0, 1 - mjuk(2.6, 4.2, T.current)) : 1)
    if (fasi.current > 1) fasi.current -= 1
    const q = fasi.current, kraftur = hratt ? 0.055 : 0.1
    s.current.sl = kraftur * (mjuk(0.3, 0.42, q) - mjuk(0.56, 0.78, q)); s.current.ga = (hratt ? 0.015 : 0.05) * (mjuk(0.04, 0.14, q) - mjuk(0.18, 0.32, q))
    const bjart = 0.6 + 2.4 * bol(q, 0.02, 0.05)
    glo.color.set(BOD).multiplyScalar(st === 3 ? 0.5 : bjart); hn.current?.scale.setScalar(1 + (st === 3 ? 0 : 0.5) * bol(q, 0.02, 0.05))
    glo2.color.set(BOD).multiplyScalar(st === 3 ? bjart : 0.45); sin.current?.scale.setScalar(1 + (st === 3 ? 0.6 : 0) * bol(q, 0.02, 0.05))
    safn.current += dt
    while (safn.current > 1 / 60) {
      safn.current -= 1 / 60; const S = saga.current; S.copyWithin(0, 1)
      // Hraður taktur: engin sýnileg P-bylgja. Sínustaktur: P, QRS og T.
      S[RITN - 1] = (st === 3 ? 0.1 * bol(q, 0.1, 0.03) : 0) - 0.1 * bol(q, 0.3, 0.012) + 0.85 * bol(q, 0.33, 0.014) - 0.2 * bol(q, 0.37, 0.013) + 0.2 * bol(q, hratt ? 0.56 : 0.62, 0.04)
    }
    const n = stada(); if (n !== s0.current) { s0.current = n; setStig(n) }
  })
  const rofid = () => stig >= 2
  return <group position={sima ? [0.9, 1.5, 0] : [0.9, 0.75, 0]} scale={sima ? 0.52 : 0.85}>
    <group rotation={[0.05, -0.1, 0]}>
      <group scale={HK}>{Object.keys(HJH).filter((n) => g[n]).map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={s} />)}</group>
      <mesh geometry={hring} material={en} raycast={() => null} />
      {nid.map((x, i) => <mesh key={i} geometry={x.g} material={lei} raycast={() => null} />)}
      <mesh ref={hn} position={AV} material={glo} raycast={() => null}><sphereGeometry args={[0.15, 28, 20]} /></mesh>
      <mesh ref={sin} position={[HNU[0], HNU[1], 0.62]} material={glo2} raycast={() => null}><sphereGeometry args={[0.13, 28, 20]} /></mesh>
      {/* Boðið sem hleypur hringinn */}
      <Agnir n={9} litur={BOD} ljos={1.2} r={0.075} f={(i, _t, o) => {
        if (stig === 3) return false
        const u = (fasi.current - i * 0.022 + 1) % 1, d = stig === 2 ? 1 - mjuk(2.7, 4.2, T.current) : 1
        if (stig === 2 && u > 0.1) return false
        HRINGUR.getPoint(u, o.position); o.position.z += 0.06; o.scale.setScalar((1 - i * 0.1) * d)
      }} />
      {/* Boðin sem fara niður í sleglana */}
      <Agnir n={14} litur="#fff0b0" ljos={1.2} r={0.085} f={(i, _t, o) => {
        const u = (fasi.current - 0.3) / 0.24 - (i % 7) * 0.05; if (u < 0 || u > 1) return false
        nid[i < 7 ? 0 : 1].c.getPoint(u, o.position); o.position.z += 0.06; o.scale.setScalar(1 - (i % 7) * 0.11)
      }} />
      {/* Lyfið safnast á hnútinn */}
      <Agnir n={22} litur={LYF} ljos={0.75} f={(i, t, o) => {
        const k = mjuk(0.3 + i * 0.07, 1.8 + i * 0.07, T.current) * L.current; if (k < 0.03) return false
        const a = i * 1.7, r = 0.3 + 0.12 * (i % 3)
        o.position.set(AV[0] + lerp(Math.cos(a) * 2.6, Math.cos(a + t * 0.3) * r, k), AV[1] + lerp(Math.sin(a) * 2.2, Math.sin(a + t * 0.3) * r * 0.8, k), AV[2] + lerp(1.4, 0.12 * Math.cos(a), k))
        o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.9 * k)
      }}><capsuleGeometry args={[0.05, 0.12, 8, 14]} /></Agnir>
      <Merki position={[AV[0] + 0.2, AV[1] - 0.35, AV[2] + 0.1]} hlid={70} texti={rofid() ? 'Boðið kemst ekki í gegn' : 'AV-hnútur'} flokkur={rofid() ? 'lina fremst' : 'lina'} />
      <Merki position={sima ? [-0.6, 3.15, 1.3] : [-2.1, 2.95, 1.3]} hlid={sima ? 0 : -60} texti={rofid() ? 'Hringurinn er rofinn' : 'Boðið fer í hring'} flokkur={rofid() ? 'lina fremst' : 'lina'} />
      {(!sima || stig === 3) && <Merki position={sima ? [HNU[0] - 0.25, HNU[1] + 0.3, 0.7] : [HNU[0] - 0.95, HNU[1] - 0.45, 0.7]} hlid={sima ? 0 : -115} texti="Sínushnútur" flokkur={sima ? 'daufur' : 'lina daufur'} />}
    </group>
    <Agnir n={RITN - 1} litur="#ffd9cf" ljos={1.1} f={(i, _t, o) => { const br = 8.2 / RITN, y0 = saga.current[i] * 0.95, dy = saga.current[i + 1] * 0.95 - y0, k = Math.min(1, i / 90); o.position.set(-4.1 + (i + 0.5) * br, -4.3 + y0 + dy / 2, 1.2); o.rotation.set(0, 0, Math.atan2(dy, br) - Math.PI / 2); o.scale.set(k, Math.hypot(br, dy) + 0.02, k) }}><cylinderGeometry args={[0.026, 0.026, 1, 8]} /></Agnir>
    <Merki key={stig} position={[-2.3, -3.4, 1.2]} texti={['Um 170 slög á mínútu', 'Lyfið kemur að hnútnum', 'Hringurinn rofnar', 'Jafn taktur, um 65 slög'][stig]} flokkur={stig ? 'fremst' : ''} />
  </group>
}
