import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { sexnet } from '../sameiginlegt/form'
import { rondefni } from '../sameiginlegt/rond'

/** Úthald tveggja þráða. Tíminn er tífaldur: hraði þráðurinn endist í um mínútu en hinn heldur áfram. */
export const TH = { t: 0, vinna: false, h: 0, k: 0, sH: [] as number[], sK: [] as number[], ts: 0, hv: 1 }
export const nullTH = () => Object.assign(TH, { t: 0, vinna: false, h: 0, k: 0, sH: [], sK: [], hv: 1 })
const RH = 1.02, RK = 1.98, LD = 3.6
/** Stökk stakra þráða í þverskurði: treflar, hvatberar, háræðar og glýkógen. */
export function Thradur({ x, r, dokkt, ljost, treflar, hvat, har, glyk, rauður, nafn, afl }: { x: number; r: number; dokkt: string; ljost: string; treflar: number; hvat: number; har: number; glyk: number; rauður: string; nafn?: string; afl: () => number }) {
  const g = useRef<THREE.Group>(null), hlid = useMemo(() => rondefni(0.24, dokkt, ljost), [dokkt, ljost]), end = useMemo(() => efni(rauður, { roughness: 0.6, emissiveIntensity: 0.05 }), [rauður]), mT = useMemo(() => efni(dokkt, { emissiveIntensity: 0.12 }), [dokkt]), mH = useMemo(() => efni('#7a5cd6', { emissiveIntensity: 0.18 }), []), mG = useMemo(() => efni('#ffb46a', { emissiveIntensity: 0.25 }), []), mK = useMemo(() => efni('#4b2f7d'), []), mA = useMemo(() => efni('#e2707a', { side: THREE.DoubleSide, transparent: true, opacity: 0.55 }), []), mR = useMemo(() => efni('#c4202c'), [])
  const F = useMemo(() => { const h = new THREE.CylinderGeometry(r, r, LD, 64, 30, true); h.rotateZ(Math.PI / 2); h.rotateY(-Math.PI / 2); return { h, t: new THREE.CylinderGeometry(1, 1, 0.12, 14).rotateX(Math.PI / 2), k: new THREE.SphereGeometry(1, 16, 12), a: new THREE.CylinderGeometry(0.15, 0.15, LD + 0.5, 24, 1, true).rotateX(Math.PI / 2), rb: new THREE.LatheGeometry([[0, 0.02], [0.05, 0.025], [0.1, 0.045], [0.125, 0], [0.1, -0.045], [0.05, -0.025], [0, -0.02]].map(([a, b]) => new THREE.Vector2(a, b)), 20) } }, [r])
  const bil = 0.33, S = useMemo(() => sexnet(bil, 14).filter(([a, b]) => Math.hypot(a, b) < r - 0.14).slice(0, treflar), [r, treflar])
  // Rákaða hliðin notar x-ás formsins svo hópnum er snúið.
  const Hv = useMemo(() => Array.from({ length: hvat }, (_, i) => { if (i % 3 === 0) { const w = (i / hvat) * 6.283 * 1.03; return [(r - 0.05) * Math.cos(w), (r - 0.05) * Math.sin(w), w + 1.57] } const q = S[Math.floor(slembi(i, 3) * S.length)], k = Math.floor(slembi(i, 4) * 6) * 1.047 + 0.52; return [q[0] + 0.19 * Math.cos(k), q[1] + 0.19 * Math.sin(k), k + 1.57] }), [hvat, r, S])
  useFrame(() => { const a = afl(), s = Math.min(1, a); if (g.current) { g.current.scale.set(1 + 0.05 * s, 1 + 0.05 * s, 1 - 0.13 * s) } hlid.userData.u.rV.value = s; mT.emissiveIntensity = 0.1 + 0.7 * s; end.emissiveIntensity = 0.04 + 0.12 * s })
  return (
    <group position={[x, 0, 0]}>
      <group ref={g}>
        <group rotation={[0, 0, 0]} position={[0, 0, -LD / 2]}><mesh geometry={F.h} rotation={[0, 0, 0]} material={hlid} raycast={() => null} /></group>
        <mesh material={end} raycast={() => null}><circleGeometry args={[r, 64]} /></mesh>
        <Eintok n={S.length} geo={F.t} efni={mT} kyrr f={(i, o) => { o.position.set(S[i][0], S[i][1], 0.02); o.scale.set(0.125 + 0.015 * slembi(i), 0.125 + 0.015 * slembi(i, 1), 1) }} />
        <Eintok n={hvat} geo={F.k} efni={mH} kyrr f={(i, o) => { o.position.set(Hv[i][0], Hv[i][1], 0.09); o.rotation.z = Hv[i][2]; o.scale.set(0.085, 0.045, 0.05) }} />
        <Eintok n={glyk} geo={F.k} efni={mG} kyrr f={(i, o) => { const q = S[Math.floor(slembi(i, 7) * S.length)], k = Math.floor(slembi(i, 8) * 6) * 1.047 + 0.52; o.position.set(q[0] + 0.19 * Math.cos(k), q[1] + 0.19 * Math.sin(k), 0.1); o.scale.setScalar(0.028) }} />
        <Eintok n={5} geo={F.k} efni={mK} kyrr f={(i, o) => { const w = i * 1.257 + 0.4; o.position.set((r - 0.02) * Math.cos(w), (r - 0.02) * Math.sin(w), 0.03); o.rotation.z = w + 1.57; o.scale.set(0.17, 0.06, 0.08) }} />
      </group>
      <Eintok n={har} geo={F.a} efni={mA} kyrr f={(i, o) => { const w = (i / har) * 6.283 + 0.9; o.position.set((r + 0.24) * Math.cos(w), (r + 0.24) * Math.sin(w), -LD / 2 + 0.2) }} />
      <Eintok n={har * 5} geo={F.rb} efni={mR} f={(i, o, t) => { const j = i % har, w = (j / har) * 6.283 + 0.9, u = (Math.floor(i / har) / 5 + t * 0.09 + j * 0.13) % 1; o.position.set((r + 0.24) * Math.cos(w), (r + 0.24) * Math.sin(w), 0.4 - u * LD); o.rotation.set(1.2 + i, i, 0.3) }} />
      {nafn && <Merki position={[0, r + 0.75, 0]} texti={nafn} />}
    </group>
  )
}
export function Tveir() {
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); if (TH.vinna) TH.t += dt * 10
    // Fyrri hluta kippsins ræður hraðinn, svo dregur úr kraftinum eftir því sem forðinn tæmist.
    const uH = TH.vinna ? 0.86 + 0.14 * Math.exp(-TH.t / 900) : 0, uK = TH.vinna ? 1 / (1 + Math.exp((TH.t - 48) / 11)) : 0, s = 0.5 + 0.5 * Math.sin(performance.now() / 260)
    TH.h += ((TH.vinna ? 0.5 * uH : 0) - TH.h) * (1 - Math.exp(-dt * 5)); TH.k = TH.k + ((TH.vinna ? uK * 0.98 + 0.02 : 0) - TH.k) * (1 - Math.exp(-dt * 9)); TH.hv = s
    TH.ts += dt; if (TH.ts > 0.02) { TH.ts = 0; TH.sH.push(TH.h); TH.sK.push(TH.k); if (TH.sH.length > 520) { TH.sH.shift(); TH.sK.shift() } }
  })
  return <group rotation={[-0.18, -0.42, 0]} position={[0.3, 0, 0]}>
    <Thradur x={-2.35} r={RH} dokkt="#7a0f1c" ljost="#c9605f" rauður="#a02a30" treflar={60} hvat={74} har={5} glyk={14} nafn="Hægur þráður (gerð I)" afl={() => TH.h * 1.6 * TH.hv} />
    <Thradur x={1.75} r={RK} dokkt="#b5555a" ljost="#efc3b6" rauður="#d99a90" treflar={150} hvat={34} har={4} glyk={120} nafn="Hraður þráður (gerð II)" afl={() => TH.k * TH.hv} />
  </group>
}

export const IDKUN = [['Maraþonhlauparar', 18], ['Sundfólk', 26], ['Meðalmaður', 55], ['Lyftingafólk', 55], ['Spretthlauparar', 63]] as const
/** Þverskurður af lærvöðva þar sem hver þráður er litaður eftir gerð. */
const ofug = (i: number) => { const x = Math.sin(i * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x) }
export const MOS = { hlutf: 55 }
export function Mosaik() {
  const P = useMemo(() => sexnet(0.31, 12).sort((a, b) => Math.hypot(...a) - Math.hypot(...b)).slice(0, 331), []), k = useMemo(() => new Float32Array(331).fill(0.5), []), rod = useMemo(() => { const R = Array.from({ length: 331 }, (_, i) => i).sort((a, b) => ofug(a) - ofug(b)), u = new Float32Array(331); R.forEach((i, r) => { u[i] = ((r + 0.5) / 331) * 100 }); return u }, [])
  const g = useMemo(() => { const c = new THREE.CylinderGeometry(1, 1, 2.6, 7, 1); c.rotateX(Math.PI / 2); c.translate(0, 0, -1.3); return c }, []), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.5, clearcoat: 0.45, envMapIntensity: 0.3 }), []), slida = useMemo(() => new THREE.CylinderGeometry(3.12, 3.12, 2.5, 80, 1, true).rotateX(Math.PI / 2).translate(0, 0, -1.33), []), mS = useMemo(() => efni('#c9a58f', { side: THREE.DoubleSide, roughness: 0.6 }), []), a = useMemo(() => new THREE.Color('#861422'), []), b = useMemo(() => new THREE.Color('#e3a99c'), [])
  useFrame((_, dt) => { for (let i = 0; i < 331; i++) k[i] += ((rod[i] < MOS.hlutf ? 1 : 0) - k[i]) * (1 - Math.exp(-Math.min(dt, 0.05) * 5)) })
  return <group rotation={[-0.42, -0.4, 0]} position={[0.3, 0, 0]}><mesh geometry={slida} material={mS} raycast={() => null} /><Eintok n={331} geo={g} efni={m} f={(i, o) => { o.position.set(P[i][0], P[i][1], 0); const r = 0.152 + 0.012 * k[i] + 0.012 * slembi(i, 2); o.scale.set(r, r, 1); o.rotation.z = i }} lita={(i, c) => c.copy(a).lerp(b, k[i])} /></group>
}
