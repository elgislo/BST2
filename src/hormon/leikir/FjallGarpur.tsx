import { useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { blettur, Hufuform, thyrlustadur } from './FjallLand'
import { stadur, stefna, type Leikstada } from './fjall-leid'
import { BUDIR, burdur, dagur, kraftur, SIROP } from './fjall-likan'

/** Liðirnir sem hreyfast. x beygir fram og aftur, z út til hliðar. */
const LIDIR = ['bolur', 'haus', 'laeriV', 'laeriH', 'kalfiV', 'kalfiH', 'armurV', 'armurH', 'olnbogiV', 'olnbogiH'] as const
type Lidur = (typeof LIDIR)[number]
type Stelling = Partial<Record<Lidur, [x: number, z?: number, y?: number]>> & { nidur?: number }
const RAUTT = new THREE.Color('#ff8f7d'), BLATT = new THREE.Color('#8f7fc4'), DOKKT = new THREE.Color('#d8303a'), HUD = new THREE.Color('#f3bd9b')

export function Garpur({ L }: { L: Leikstada }) {
  const rot = useRef<THREE.Group>(null), hufa = useRef<THREE.Group>(null), trefill = useRef<THREE.Mesh>(null), bolli = useRef<THREE.Group>(null), stafur = useRef<THREE.Group>(null), augu = useRef<THREE.Group>(null), munnur = useRef<THREE.Mesh>(null)
  const R = useMemo(() => Object.fromEntries(LIDIR.map((l) => [l, { current: null as THREE.Group | null }])) as Record<Lidur, RefObject<THREE.Group | null>>, [])
  const e = useMemo(() => { const m = (color: string, roughness = 0.8, x: object = {}) => new THREE.MeshStandardMaterial({ color, roughness, envMapIntensity: 0.4, ...x }); return { ulpa: m('#ff5a3c', 0.6, { emissive: '#ff3a1c', emissiveIntensity: 0.12 }), buxur: m('#2f3d63'), skor: m('#5a3a28', 0.7), hud: m('#f3bd9b', 0.6), kinn: m('#ff8f7d', 0.7, { transparent: true, opacity: 0.8 }), poki: m('#2c8f9a', 0.7), dyna: m('#ffc94a', 0.8), vett: m('#fff2dc', 0.95), dokkt: m('#1a1014', 0.3), har: m('#6b3a22', 0.9) } }, [])
  const v = useRef({ skref: 0, t: 0, h: L.F.haed, snua: 0.9, hvild: 0, blikk: 0, stada: {} as Record<string, number>, k: 0, nidur: 0 }), T = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), F = L.F, s = v.current, g = rot.current; if (!g) return
    s.t += dt; const t = s.t, f = F.fasi, lt = L.lokT, sir = Math.min(1, Math.max(0, (F.hct - SIROP + 2) / 5))
    const k0 = kraftur(F.hct, F.haed); s.k += (k0 - s.k) * Math.min(1, dt * 3)
    const gengur = f === 'ganga' && k0 > 0.03, vantar = 1 - s.k
    // Hæðin sem er teiknuð. Í lokin rennur hann alla leið niður, annars eltir hún hermunina.
    const nidri = f === 'thunnt' || f === 'timi'
    if (nidri) s.h = F.fra + (BUDIR[0] - F.fra) * mjuk(0.7, 1.4 + (F.fra - BUDIR[0]) / 1100, lt); else s.h = F.haed
    const rennur = f === 'rennur' || (nidri && s.h > BUDIR[0] + 8 && lt > 0.7), lent = nidri && !rennur && lt > 0.7
    if (gengur) s.skref += dt * (3.2 + 6.4 * s.k)
    const w = s.skref, st: Stelling = {}
    let snua = stefna(s.h + 30) * 1.12, y = 0, halli = 0, mun = 0
    if (rennur) {
      Object.assign(st, { bolur: [-0.35], laeriV: [-1.45, 0.16], laeriH: [-1.45, -0.16], kalfiV: [0.12], kalfiH: [0.12], armurV: [-2.7 + 0.35 * Math.sin(t * 17), 0.5], armurH: [-2.7 + 0.35 * Math.cos(t * 15), -0.5], haus: [-0.1 + 0.1 * Math.sin(t * 13)], nidur: 0.33 }); snua = 0.25 * Math.sin(t * 3) - stefna(s.h) * 0.5; y = 0.02 * Math.abs(Math.sin(t * 21)); halli = 0.2 * Math.sin(t * 7); mun = 1
    } else if (lent) {
      Object.assign(st, { bolur: [-0.08], laeriV: [-1.4, 0.3], laeriH: [-1.4, -0.3], kalfiV: [0.05], kalfiH: [0.05], armurV: [-0.4, 0.4], armurH: [-0.4, -0.4], haus: [0.1, 0.12 * Math.sin(t * 1.3)], nidur: 0.34 }); snua = 0.15; mun = 0.4
    } else if (f === 'sirop') {
      const hang = mjuk(2.6, 3.4, lt)
      if (hang > 0) { Object.assign(st, { bolur: [0.05], haus: [-0.15, 0.1 * Math.sin(t * 2)], laeriV: [-0.35 + 0.35 * Math.sin(t * 5), 0.12], laeriH: [-0.35 - 0.35 * Math.sin(t * 5), -0.12], kalfiV: [0.7], kalfiH: [0.5], armurV: [-3, 0.12], armurH: [-2.2 + 0.5 * Math.sin(t * 8), -0.7] }); snua = 0.3 * Math.sin(t * 1.4) }
      else { Object.assign(st, { bolur: [0.3 + 0.1 * Math.sin(t * 5)], haus: [0.25], laeriV: [-1.3, 0.25], laeriH: [-1.3, -0.25], kalfiV: [1.2], kalfiH: [1.2], armurV: [-0.7, 0.2], armurH: [-0.4, -0.2], olnbogiH: [-1.6], nidur: 0.3 }); snua = 0.3 }
      mun = 0.5
    } else if (f === 'sigur') {
      const hopp = Math.abs(Math.sin(t * 5.2)) * (0.6 + 0.4 * Math.sin(t * 0.8)); y = hopp * 0.24
      Object.assign(st, { bolur: [-0.08], haus: [-0.2], laeriV: [-0.5 * hopp, 0.1], laeriH: [0.3 * hopp, -0.1], kalfiV: [0.9 * hopp], kalfiH: [0.8 * hopp], armurV: [-2.75 + 0.2 * Math.sin(t * 9), 0.35], armurH: [-2.75 - 0.2 * Math.sin(t * 9), -0.35] }); snua = 0.1 + 0.3 * Math.sin(t * 0.7); mun = 1
    } else if (gengur) {
      const a = 0.32 + 0.4 * s.k, fr = Math.sin(w), hv = 0.5 + 0.5 * Math.sin(t * 5)
      y = 0.022 * Math.abs(Math.cos(w)) * (0.4 + s.k)
      Object.assign(st, { bolur: [0.16 + 0.42 * vantar + 0.05 * hv * vantar, 0.05 * Math.sin(w)], haus: [-0.1 + 0.35 * vantar, -0.05 * Math.sin(w)], laeriV: [-0.2 - a * fr], laeriH: [-0.2 + a * fr], kalfiV: [0.2 + 0.85 * Math.max(0, Math.cos(w))], kalfiH: [0.2 + 0.85 * Math.max(0, -Math.cos(w))], armurV: [-0.25 + 0.65 * a * 1.6 * fr, 0.12], armurH: [-0.55 - 0.65 * a * 1.2 * fr, -0.12], olnbogiV: [-0.7], olnbogiH: [-0.75] }); mun = 0.35 * vantar
    } else if (f === 'ganga') {
      // Stendur á öndinni, með hendur á hnjám.
      const hv = Math.sin(t * 7.5); Object.assign(st, { bolur: [0.95 + 0.07 * hv], haus: [-0.35 + 0.12 * hv], laeriV: [-0.45, 0.12], laeriH: [-0.45, -0.12], kalfiV: [0.62], kalfiH: [0.62], armurV: [-1.05], armurH: [-1.05], olnbogiV: [-0.15], olnbogiH: [-0.15], nidur: 0.035 }); snua *= 0.75; mun = 0.6 + 0.4 * hv
    } else {
      // Í búðum: situr og drekkur kakó, eða heldur um brjóstið ef blóðið er orðið of þykkt.
      const sop = Math.max(0, Math.sin(t * 0.9)) ** 6
      Object.assign(st, { bolur: [0.12 + 0.03 * Math.sin(t * 2) + 0.25 * sir], haus: [0.05 - 0.25 * sop + 0.2 * sir, 0.06 * Math.sin(t * 0.7)], laeriV: [-1.42, 0.14], laeriH: [-1.42, -0.14], kalfiV: [1.35], kalfiH: [1.25], armurV: [-0.75 - 0.5 * sop], olnbogiV: [-1 - 0.75 * sop], armurH: sir > 0.3 ? [-0.6, 0.35] : [-0.45 + (f === 'bid' ? 0.0 : 0)], olnbogiH: sir > 0.3 ? [-1.9] : [-0.75], nidur: 0.21 }); snua = 0.35 - 0.25 * stefna(s.h); mun = 0.4 * sir
    }
    const m = 1 - Math.exp(-dt * (rennur || f === 'sigur' ? 16 : 11))
    for (const l of LIDIR) { const q = st[l] ?? [0], o = R[l].current; if (!o) continue; for (const [j, x] of [[0, 'x'], [1, 'z'], [2, 'y']] as const) o.rotation[x] += ((q[j] ?? 0) - o.rotation[x]) * m }
    s.nidur += ((st.nidur ?? 0) - s.nidur) * m; s.snua += Math.atan2(Math.sin(snua - s.snua), Math.cos(snua - s.snua)) * (1 - Math.exp(-dt * 6))
    stadur(s.h, T); if (f === 'budir' || f === 'bid') { T.x -= Math.sign(T.x) * 0.02; T.z += 0.14 }
    if (f === 'sirop') { const hang = mjuk(2.5, 3.5, lt); if (hang > 0) { thyrlustadur(L, g.position); g.position.y -= 1.62; T.lerp(g.position, hang) } g.rotation.z = 0.14 * Math.sin(t * 2.2) * hang } else g.rotation.z += (halli - g.rotation.z) * m
    g.position.set(T.x, T.y + y - s.nidur, T.z + 0.02); g.rotation.y = s.snua; g.visible = !(f === 'sirop' && lt > 9)
    L.garpur.set(T.x, T.y, T.z); if (f === 'sirop') stadur(F.haed, L.garpur)
    R.haus.current?.getWorldPosition(L.hofud); L.hofud.y += 0.2; R.bolur.current?.getWorldPosition(L.mjodm)
    if (hufa.current) hufa.current.visible = L.hufuT < 0
    if (bolli.current) bolli.current.visible = (f === 'budir' || f === 'bid') && sir < 0.3
    if (stafur.current) stafur.current.visible = f === 'ganga'
    if (munnur.current) munnur.current.scale.set(0.8 + 0.5 * mun, 0.25 + 1.3 * mun, 1)
    if ((s.blikk -= dt) < 0) s.blikk = 2 + slembi(Math.floor(t * 9)) * 3; augu.current?.scale.set(1, s.blikk < 0.12 ? 0.1 : 1, 1)
    // Vindur í treflinum.
    if (trefill.current) { const p = trefill.current.geometry.attributes.position, vi = 0.4 + 0.6 * L.stormur + (rennur ? 1.4 : 0); for (let i = 0; i < p.count; i++) { const u = (Math.floor(i / 5) / 14); p.setY(i, -u * 0.26 * (1 - 0.6 * Math.min(1, vi)) + Math.sin(u * 7 - t * 6) * 0.03 * u * 2 + ((i % 5) / 4 - 0.5) * 0.055); p.setZ(i, -u * 0.36 * Math.min(1, 0.35 + vi) + Math.cos(u * 6 - t * 5) * 0.02 * u) } p.needsUpdate = true }
    // Kinnarnar segja til um súrefnið: bláleitar þegar það vantar, eldrauðar þegar blóðið er orðið of þykkt.
    const bl = mjuk(0.92, 0.76, burdur(F.hct, F.haed)); e.kinn.color.copy(RAUTT).lerp(BLATT, bl).lerp(DOKKT, sir); e.hud.color.copy(HUD).lerp(BLATT, bl * 0.28).lerp(DOKKT, sir * 0.35)
  })
  const treflaform = useMemo(() => new THREE.PlaneGeometry(0.3, 0.055, 4, 14), [])
  const hylki = (r: number, l: number, m: THREE.Material, y = -l / 2) => <mesh position={[0, y, 0]} material={m} castShadow><capsuleGeometry args={[r, l, 8, 18]} /></mesh>
  const fotur = (h: 'V' | 'H', s: number) => <group ref={R[`laeri${h}`]} position={[s * 0.062, 0.42, 0]}>{hylki(0.056, 0.15, e.buxur, -0.09)}<group ref={R[`kalfi${h}`]} position={[0, -0.19, 0]}>{hylki(0.047, 0.13, e.buxur, -0.07)}<mesh position={[0, -0.185, 0.026]} scale={[0.055, 0.045, 0.088]} material={e.skor} castShadow><sphereGeometry args={[1, 18, 14]} /></mesh></group></group>
  const armur = (h: 'V' | 'H', s: number) => <group ref={R[`armur${h}`]} position={[s * 0.142, 0.245, 0]}>{hylki(0.043, 0.12, e.ulpa, -0.07)}<group ref={R[`olnbogi${h}`]} position={[0, -0.145, 0]}>{hylki(0.038, 0.1, e.ulpa, -0.055)}<mesh position={[0, -0.135, 0]} scale={[0.044, 0.05, 0.044]} material={e.vett} castShadow><sphereGeometry args={[1, 16, 12]} /></mesh>
    {h === 'V' ? <group ref={bolli} position={[0, -0.15, 0.05]} rotation={[1.6, 0, 0]}><mesh><cylinderGeometry args={[0.036, 0.03, 0.065, 20]} /><meshStandardMaterial color="#e9f2ff" roughness={0.4} /></mesh><mesh position={[0, 0.034, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.031, 20]} /><meshStandardMaterial color="#4a2413" /></mesh></group>
      : <group ref={stafur} position={[0, -0.14, 0.02]} rotation={[1.25, 0, 0]}><mesh position={[0, -0.16, 0]}><cylinderGeometry args={[0.008, 0.007, 0.52, 8]} /><meshStandardMaterial color="#cdd6e6" metalness={0.6} roughness={0.35} /></mesh></group>}</group></group>
  return <><group ref={rot}>
    {fotur('V', 1)}{fotur('H', -1)}
    <group ref={R.bolur} position={[0, 0.41, 0]}>
      <mesh position={[0, 0.145, 0]} scale={[1, 1, 0.82]} material={e.ulpa} castShadow><capsuleGeometry args={[0.122, 0.15, 10, 28]} /></mesh><mesh position={[0, 0.03, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.82, 1]} material={e.dokkt}><torusGeometry args={[0.121, 0.012, 8, 30]} /></mesh>
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.062, 0.16, 0.088]} rotation={[0.05, 0, 0]} material={e.dokkt}><capsuleGeometry args={[0.01, 0.17, 4, 8]} /></mesh>)}
      <group position={[0, 0.17, -0.155]}><mesh material={e.poki} castShadow><capsuleGeometry args={[0.105, 0.14, 10, 24]} /></mesh><mesh position={[0, -0.03, -0.09]} scale={[0.075, 0.07, 0.045]} material={e.poki}><sphereGeometry args={[1, 18, 14]} /></mesh><mesh position={[0, 0.2, 0.01]} rotation={[0, 0, Math.PI / 2]} material={e.dyna} castShadow><capsuleGeometry args={[0.055, 0.2, 8, 20]} /></mesh></group>
      <mesh position={[0, 0.305, 0.005]} rotation={[Math.PI / 2, 0, 0]} material={e.dyna}><torusGeometry args={[0.078, 0.034, 12, 28]} /></mesh><mesh ref={trefill} geometry={treflaform} position={[0.06, 0.31, -0.06]} material={useMemo(() => new THREE.MeshStandardMaterial({ color: '#ffc94a', side: THREE.DoubleSide, roughness: 0.9 }), [])} castShadow />
      {armur('V', 1)}{armur('H', -1)}
      <group ref={R.haus} position={[0, 0.34, 0.01]}>
        <mesh position={[0, 0.105, 0]} scale={[0.122, 0.128, 0.12]} material={e.hud} castShadow><sphereGeometry args={[1, 34, 26]} /></mesh><mesh position={[0, 0.09, 0.122]} scale={[0.024, 0.022, 0.024]} material={e.kinn}><sphereGeometry args={[1, 16, 12]} /></mesh>
        {[-1, 1].map((s) => <mesh key={s} position={[s * 0.066, 0.075, 0.094]} scale={[0.026, 0.02, 0.014]} material={e.kinn}><sphereGeometry args={[1, 16, 12]} /></mesh>)}
        <group ref={augu} position={[0, 0.118, 0.105]}>{[-1, 1].map((s) => <mesh key={s} position={[s * 0.041, 0, 0]} scale={[0.0135, 0.018, 0.01]} material={e.dokkt}><sphereGeometry args={[1, 14, 10]} /></mesh>)}</group>
        <mesh ref={munnur} position={[0, 0.045, 0.111]}><sphereGeometry args={[0.018, 16, 12]} /><meshStandardMaterial color="#5a1420" roughness={0.6} /></mesh>
        <mesh position={[0, 0.125, -0.018]} scale={[0.126, 0.122, 0.12]} material={e.har}><sphereGeometry args={[1, 26, 18, 0, Math.PI * 2, 0, 1.25]} /></mesh>
        <group ref={hufa} position={[0, 0.148, -0.005]} rotation={[-0.13, 0, 0]} scale={1.06}><Hufuform /></group>
      </group>
    </group>
  </group><Ondunin L={L} /></>
}
/** Gufa úr munninum, örari eftir því sem súrefnið vantar meira, og snjórinn sem þyrlast upp þegar hann rennur. */
function Ondunin({ L }: { L: Leikstada }) {
  const N = 34, im = useRef<THREE.InstancedMesh>(null), t = useMemo(blettur, []), o = useMemo(() => new THREE.Object3D(), []), A = useMemo(() => Array.from({ length: N }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), a: 9, l: 1, s: 0.1 })), []), T = useRef({ naest: 0, i: 0, h: 0 })
  useFrame(({ camera }, dt0) => {
    const dt = Math.min(dt0, 0.05), F = L.F, q = T.current, lt = L.lokT, vantar = 1 - kraftur(F.hct, F.haed), rennur = F.fasi === 'rennur' || ((F.fasi === 'thunnt' || F.fasi === 'timi') && lt > 0.7 && L.garpur.y > 0.56)
    if ((q.naest -= dt) < 0 && dt > 0) {
      const a = A[q.i++ % N]; a.a = 0
      if (rennur) { q.naest = 0.022; a.l = 0.6; a.s = 0.2; a.p.copy(L.garpur); a.p.y += 0.05; a.p.z += 0.12; a.v.set((Math.random() - 0.5) * 2.2, 0.8 + Math.random() * 1.2, 0.4) }
      else { q.naest = 1.5 - 1.05 * vantar - (dagur(F) > 0 && F.fasi === 'ganga' ? 0.15 : 0); a.l = 1.1; a.s = 0.055 + 0.05 * vantar; a.p.copy(L.hofud); a.p.y -= 0.16; a.p.z += 0.16; a.p.x += stefna(F.haed) * 0.1; a.v.set(0.1 + stefna(F.haed) * 0.42, 0.06, 0.3) }
    }
    A.forEach((a, i) => { a.a += dt; const u = a.a / a.l; a.p.addScaledVector(a.v, dt); a.v.multiplyScalar(Math.exp(-dt * 1.6)); o.position.copy(a.p); o.quaternion.copy(camera.quaternion); o.scale.setScalar(u < 1 ? a.s * (0.6 + 1.7 * u) * Math.sin(Math.PI * Math.min(1, u * 1.02 + 0.02)) ** 0.6 : 0); o.updateMatrix(); im.current!.setMatrixAt(i, o.matrix) })
    im.current!.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={im} args={[undefined, undefined, N]} frustumCulled={false} renderOrder={8}><planeGeometry args={[2, 2]} /><meshBasicMaterial map={t} color="#ffffff" transparent opacity={0.6} depthWrite={false} fog={false} /></instancedMesh>
}
