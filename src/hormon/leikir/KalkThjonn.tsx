import { useMemo, useRef, type ReactNode, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import type { Bord } from './kalk-leid'
import { GLOS, klemma, lokid, skjalfti, slappleiki } from './kalk-likan'

/** Þjónninn með bakkann. Hann er byggður úr einföldum formum og hreyfingin kemur frá hermuninni: skjálfti við lágt kalk, slappleiki við hátt og fall þegar eitthvað gefur sig.
 *  Hendin krepptist í krampa eins og á mynd Gu 956: úlnliðurinn beygist, fingurnir þéttast saman og þumallinn leggst að lófa. */
export const THJ_X = -0.7
const GP: [number, number][] = [[-0.11, -0.13], [-0.11, 0], [-0.11, 0.13], [0.11, -0.13], [0.11, 0], [0.11, 0.13]]
const mt = (c: string, r = 0.7, e: object = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: r, ...e })
type G = RefObject<THREE.Group | null>
const gref = () => ({ current: null as THREE.Group | null })

function Glas({ g, gler, vin }: { g?: G; gler: THREE.Material; vin: THREE.Material }) {
  return <group ref={g}>
    <mesh position={[0, 0.005, 0]} material={gler}><cylinderGeometry args={[0.03, 0.032, 0.008, 18]} /></mesh>
    <mesh position={[0, 0.045, 0]} material={gler}><cylinderGeometry args={[0.005, 0.005, 0.08, 8]} /></mesh>
    <mesh position={[0, 0.13, 0]} material={gler}><cylinderGeometry args={[0.03, 0.012, 0.1, 18, 1, true]} /></mesh>
    <mesh position={[0, 0.115, 0]} material={vin}><cylinderGeometry args={[0.024, 0.012, 0.066, 16]} /></mesh>
  </group>
}

export function Thjonn({ B, children }: { B: Bord; children?: ReactNode }) {
  const R = useMemo(() => ({ rot: gref(), bolur: gref(), haus: gref(), lerV: gref(), lerH: gref(), skinV: gref(), skinH: gref(), armH: gref(), olnH: gref(), armV: gref(), olnV: gref(), hond: gref(), bakki: gref(), augu: gref(), braV: gref(), braH: gref(), gips: gref(), ibogi: gref(), fingur: [gref(), gref(), gref(), gref()], munn: { current: null as THREE.Mesh | null } }), [])
  const glos = useMemo(() => Array.from({ length: GLOS }, gref), []), fallRef = useMemo(() => Array.from({ length: GLOS }, gref), [])
  const fall = useMemo(() => Array.from({ length: GLOS }, () => ({ x: 0, y: 0, z: 0, vx: 0, vy: 0, vz: 0, r: 0, virkt: false })), [])
  const e = useMemo(() => ({
    skyrta: mt('#f6f2ea', 0.9), vesti: mt('#17141c', 0.6, { side: THREE.DoubleSide }), buxur: mt('#1a1822', 0.75), skor: mt('#0c0a10', 0.3), hud: mt('#f0c2a0', 0.6), har: mt('#2a1a12', 0.9), augn: mt('#ffffff', 0.4), brun: mt('#2a1c14', 0.4), slaufa: mt('#d62a40', 0.5), tinn: mt('#cdd3de', 0.25, { metalness: 0.85 }), munnur: mt('#6a1c24', 0.6), gifs: mt('#f4efe6', 0.8),
    kinn: mt('#ff8f7d', 0.7, { transparent: true, opacity: 0.55 }), sviti: mt('#cfeaff', 0.1, { transparent: true, opacity: 0.85 }), skard: new THREE.MeshBasicMaterial({ color: '#dff3ff', transparent: true, opacity: 0.85, side: THREE.DoubleSide, depthWrite: false }),
    gler: mt('#dfefff', 0.06, { transparent: true, opacity: 0.38, envMapIntensity: 2.2, depthWrite: false }), vin: mt('#f6c85a', 0.3, { emissive: '#ff9d2e', emissiveIntensity: 0.6 }),
  }), [])
  const v = useRef({ w: 0, y: 0, laus: false, bp: new THREE.Vector3(), bv: new THREE.Vector3(), br: 0, bw: 0, haetta: 0, sprakk: 0, lokTi: 0, blikk: 2, skellt: false, spennt: 0, aur: false })
  const shards = useRef<THREE.InstancedMesh>(null), svitar = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), V3 = useMemo(() => new THREE.Vector3(), []), root = useRef<THREE.Group>(null)
  const SK = 90, skerf = useMemo(() => Array.from({ length: SK }, () => ({ p: new THREE.Vector3(), v: new THREE.Vector3(), a: 9 })), [])
  const nesti = useRef(0)
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), S = B.S, s = v.current, t = clock.elapsedTime, rot = R.rot.current, hall = root.current; if (!rot || !hall) return
    const fasi = S.fasi, lok = lokid(S), C = S.C, sk = skjalfti(C), sl = slappleiki(C), kr = klemma(S.krampi / 0.9)
    s.lokTi = lok ? s.lokTi + dt : 0
    const lt = s.lokTi, fer = lok ? 0 : klemma(1 - 0.25 * sk - 0.8 * sl, 0.12, 1)
    s.w += dt * 5.4 * fer
    const w = s.w, sw = Math.sin(w), cw = Math.cos(w), a = 0.5 * (0.6 + 0.4 * fer), slapp = Math.min(1, sl)
    const titr = (f: number, k = 0) => Math.sin(t * f + k) * 0.6 + Math.sin(t * f * 1.73 + 1.3 + k) * 0.4
    // Skjálftinn er stöðugur en við lágt kalk koma líka stakir kippir.
    const skjal = lok && fasi !== 'krampi' ? 0 : sk
    if (sk > 0.45 && !lok) { s.haetta -= dt; if (s.haetta < 0) { s.haetta = 0.4 + slembi(Math.floor(t * 5), 3) * (1.9 - sk) * 1.4; s.sprakk = 0.3 + 0.2 * sk } }
    s.sprakk = Math.max(0, s.sprakk - dt)
    const kipp = s.sprakk > 0 ? Math.sin(s.sprakk * 34) * Math.min(1, s.sprakk * 4) : 0
    const sp = klemma((sk - 0.5) / 0.7 + kr * 0.6 + (fasi === 'krampi' ? 1 : 0))
    const set = (q: THREE.Object3D | null, x: number, y: number, z: number, k = 1) => { if (!q) return; const f = 1 - Math.exp(-dt * 12 * k); q.rotation.x += (x - q.rotation.x) * f; q.rotation.y += (y - q.rotation.y) * f; q.rotation.z += (z - q.rotation.z) * f }
    const hnest = fasi === 'slaki' ? mjuk(0, 1.4, lt) : 0, fell = fasi === 'bein' ? mjuk(0.05, 0.9, lt) : 0, sigur = fasi === 'sigur' || fasi === 'gisid' ? mjuk(0.15, 0.7, lt) : 0
    const hopp = fasi === 'sigur' ? Math.abs(Math.sin(lt * 5)) * 0.07 * sigur : 0, bob = Math.abs(cw) * 0.022 * fer * (1 - 0.6 * slapp)
    s.y += ((-0.3 * hnest - 0.03 * slapp + bob + hopp) - s.y) * Math.min(1, dt * 14)
    rot.position.y = s.y; rot.rotation.y = -0.5 + (fasi === 'slaki' ? 0.15 * hnest : 0)
    rot.rotation.x += (fell * 1.4 - rot.rotation.x) * Math.min(1, dt * 7); rot.position.z = fell * 0.1
    const lean = -0.05 - 0.2 * slapp - 0.5 * hnest + (fasi === 'krampi' ? 0.15 * Math.min(1, lt * 4) : 0) - (fasi === 'sigur' ? 0.1 * sigur : 0) - (fasi === 'glos' ? 0.18 * mjuk(0, 1, lt) : 0)
    set(R.bolur.current, 0, 0, lean + 0.015 * Math.sin(t * 1.2) + 0.02 * skjal * titr(23), 1)
    // Fætur: skrefin hægjast þegar hann er slappur, hnén bogna í slappleika og skinnbeinið brotnar þegar beinið gefur sig.
    const bog = (fasi === 'slaki' ? 1.0 * hnest : 0) + 0.15 * slapp, brot = fasi === 'bein' && lt > 0.05 ? 1 : 0
    set(R.lerV.current, a * sw - bog * 0.9, 0, 0, 1.4); set(R.lerH.current, -a * sw - bog * 0.9, 0, 0, 1.4)
    set(R.skinV.current, 0, 0, Math.max(0, -cw) * 0.8 * fer + bog * 1.4, 1.4); set(R.skinH.current, 0, 0, Math.max(0, cw) * 0.8 * fer + bog * 1.4 + brot * 1.1, 1.4)
    if (R.gips.current) R.gips.current.visible = fasi === 'bein' || fasi === 'gisid'
    // Höfuð og andlit.
    const stress = klemma(sk + (fasi === 'krampi' ? 1 : 0))
    set(R.haus.current, 0.05 * Math.sin(t * 0.9), 0.1 * Math.sin(t * 0.4), -0.25 * slapp - 0.5 * hnest - (fasi === 'glos' ? 0.3 * mjuk(0, 1, lt) : 0) + 0.04 * skjal * titr(31) + (fasi === 'sigur' ? 0.15 * sigur : 0), 0.8)
    if ((s.blikk -= dt) < -0.12) s.blikk = 1.6 + slembi(Math.floor(t), 2) * 3
    const augnLok = klemma((s.blikk < 0 ? 1 : 0) + slapp * 0.75 + (fasi === 'sigur' ? 0.55 * sigur : 0))
    const au = R.augu.current; if (au) au.scale.y += ((fasi === 'krampi' ? 1.5 : 1 - augnLok * 0.92) - au.scale.y) * Math.min(1, dt * 20)
    const br = 0.5 * stress - 0.55 * slapp
    set(R.braV.current, 0, 0, br, 1); set(R.braH.current, 0, 0, -br, 1)
    const mu = R.munn.current; if (mu) { const gap = fasi === 'sigur' ? 1.6 : fasi === 'krampi' ? 1.5 : sl > 0.5 ? 0.6 + 1.6 * Math.max(0, Math.sin(t * 0.9)) ** 6 : 0.35 + 0.8 * stress; mu.scale.set(1.6 - 0.6 * stress, 0.35 + gap * 0.5, 1) }
    // Hægri höndin ber bakkann, sú vinstri er aftan við bak.
    const kast = -0.35 * sigur, ax = 0.9 + 0.1 * slapp - 0.08 * sp + kast + kipp * 0.12 + 0.03 * skjal * titr(37), ox = 1.8 - 0.4 * slapp - 0.25 * sp + 0.05 * skjal * titr(41) + 0.9 * sigur * 0 + kast
    set(R.armH.current, -0.4 - 0.1 * slapp + 0.06 * kipp, 0, ax, 1.6); set(R.olnH.current, 0, 0, ox, 1.6)
    set(R.armV.current, 0.3, 0.2, -0.45 - 0.2 * sw * fer, 1); set(R.olnV.current, 0, 0, -1.2, 1)
    const hond = R.hond.current
    if (hond) {
      set(hond, 0, 0, -(R.armH.current!.rotation.z + R.olnH.current!.rotation.z) + 0.15 - 0.85 * sp + 0.3 * slapp, 3)
      R.fingur.forEach((f, i) => { const g = f.current; if (!g) return; g.position.z += ((i - 1.5) * 0.021 * (1 - 0.85 * sp) - g.position.z) * Math.min(1, dt * 20); set(g, 0, 0, -0.15 * sp - 0.25 * slapp, 3) })
      set(R.ibogi.current, 0.2, -0.6 + 0.5 * sp, -0.3 - 0.7 * sp, 3)
    }
    // Bakkinn sit á hendinni og skelfur með henni. Þegar eitthvað gefur sig losnar hann og fellur.
    const bk = R.bakki.current
    if (bk && !s.laus) {
      bk.rotation.x = 0.05 * skjal * titr(29) + 0.05 * kipp + 0.1 * slapp * Math.sin(t * 0.6); bk.rotation.z = 0.05 * skjal * titr(43) + kipp * 0.07 + 0.5 * sp * 0.4 + (fasi === 'slaki' ? -0.3 * mjuk(0.4, 1.2, lt) : 0)
      bk.position.set(0.03, 0.02 + 0.006 * skjal * titr(51), 0)
      if ((fasi === 'krampi' && lt > 0.35) || (fasi === 'bein' && lt > 0.25) || (fasi === 'slaki' && lt > 1.3)) {
        s.laus = true; bk.updateWorldMatrix(true, false); bk.getWorldPosition(s.bp); hall.worldToLocal(s.bp); hall.attach(bk)
        s.bv.set(fasi === 'bein' ? 0.9 : 0.45, fasi === 'slaki' ? 0.2 : 1.6, fasi === 'krampi' ? 0.35 : 0.25); s.bw = fasi === 'slaki' ? 1.2 : 3.5; s.aur = false
      }
    }
    if (bk && s.laus) {
      s.bv.y -= 9 * dt; s.bp.addScaledVector(s.bv, dt); bk.position.copy(s.bp); bk.rotation.z -= s.bw * dt
      if (s.bp.y < 0.03 && s.bv.y < 0) {
        s.bp.y = 0.03; s.bv.set(s.bv.x * 0.2, 0, s.bv.z * 0.2); s.bw *= 0.3
        if (!s.aur) { s.aur = true; for (let i = 0; i < GLOS; i++) { const g = glos[i].current; if (g && g.visible) { g.getWorldPosition(V3); hall.worldToLocal(V3); brjota(V3.x, 0.05, V3.z, 12); g.visible = false } } }
      }
    }
    // Stök glös sem detta af bakkanum vegna skjálftans.
    for (const x of S.atvik) if (x.t === 'glas') { const g = glos[x.i].current, f = fall[x.i]; if (g) { g.getWorldPosition(V3); hall.worldToLocal(V3); Object.assign(f, { x: V3.x, y: V3.y, z: V3.z, vx: 0.15 + Math.random() * 0.4, vy: 0.9 + Math.random() * 0.6, vz: 0.25 + Math.random() * 0.4, r: 0, virkt: true }); g.visible = false } }
    for (let i = 0; i < GLOS; i++) {
      const g = glos[i].current, f = fall[i], fg = fallRef[i].current
      if (g && !f.virkt && !s.aur) g.visible = i < S.glos
      if (g && g.visible) { const slid = fasi === 'slaki' ? Math.max(0, lt - 0.7 - i * 0.12) : 0; g.rotation.set(0.12 * skjal * titr(61 + i * 7) + slid * 1.4, 0, 0.12 * skjal * titr(53 + i * 5) + 0.08 * kipp) }
      if (fg) { fg.visible = f.virkt; if (f.virkt) { f.vy -= 9 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt; f.r += dt * 6; fg.position.set(f.x, f.y, f.z); fg.rotation.set(f.r, 0, f.r * 0.7); if (f.y < 0.03) { f.virkt = false; fg.visible = false; brjota(f.x, 0.05, f.z, 12) } } }
    }
    const im = shards.current; if (im) {
      skerf.forEach((q, i) => { q.a += dt; q.v.y -= 7 * dt; q.p.addScaledVector(q.v, dt); if (q.p.y < 0.01) { q.p.y = 0.01; q.v.multiplyScalar(0.3) } const u = q.a / 2; o.position.copy(q.p); o.rotation.set(q.a * 6 + i, q.a * 4, i); o.scale.setScalar(u < 1 ? 0.02 * (1 - u * u) + 0.002 : 0); o.updateMatrix(); im.setMatrixAt(i, o.matrix) })
      im.instanceMatrix.needsUpdate = true
    }
    // Sviti rennur af enninu þegar kalkið er lágt eða hann er í vanda.
    const sv = svitar.current; if (sv) { const af = klemma((sk - 0.3) / 0.5 + (fasi === 'krampi' ? 1 : 0)); for (let i = 0; i < 4; i++) { const u = (t * 0.7 + i * 0.25) % 1; o.position.set(0.1, 0.12 - u * 0.2, 0.0 + (i - 1.5) * 0.045); o.rotation.set(0, 0, 0); o.scale.set(0.011, 0.018, 0.011).multiplyScalar(af * (1 - u * u)); o.updateMatrix(); sv.setMatrixAt(i, o.matrix) } sv.instanceMatrix.needsUpdate = true }
    function brjota(x: number, y: number, z: number, n: number) { for (let i = 0; i < n; i++) { const q = skerf[nesti.current++ % SK]; q.a = 0; q.p.set(x, y, z); q.v.set((Math.random() - 0.5) * 1.6, 0.8 + Math.random() * 1.4, (Math.random() - 0.5) * 1.2) } }
  })
  const arm = (r: G, o2: G, z: number, haegri: boolean) => <group ref={r} position={[0, 0.5, z]}>
    <mesh position={[0, -0.14, 0]} material={e.skyrta} castShadow><capsuleGeometry args={[0.04, 0.2, 6, 12]} /></mesh>
    <group ref={o2} position={[0, -0.29, 0]}>
      <mesh position={[0, -0.12, 0]} material={e.skyrta} castShadow><capsuleGeometry args={[0.034, 0.17, 6, 12]} /></mesh>
      <mesh position={[0, -0.25, 0]} material={e.vesti}><cylinderGeometry args={[0.036, 0.036, 0.03, 12]} /></mesh>
      {haegri ? <group ref={R.hond} position={[0, -0.29, 0]}>
        <mesh position={[0.03, 0, 0]} scale={[1, 0.28, 1]} material={e.hud} castShadow><boxGeometry args={[0.07, 0.05, 0.08]} /></mesh>
        {[0, 1, 2, 3].map((i) => <group key={i} ref={R.fingur[i]} position={[0.065, 0, (i - 1.5) * 0.021]}>
          <mesh position={[0.025, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={e.hud}><capsuleGeometry args={[0.0075, 0.04, 4, 8]} /></mesh>
          <mesh position={[0.065, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={e.hud}><capsuleGeometry args={[0.0065, 0.026, 4, 8]} /></mesh></group>)}
        <group ref={R.ibogi} position={[0.01, 0, 0.045]} rotation={[0.2, -0.6, -0.3]}><mesh position={[0.025, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={e.hud}><capsuleGeometry args={[0.009, 0.04, 4, 8]} /></mesh></group>
        <group ref={R.bakki} position={[0.03, 0.02, 0]}>
          <mesh position={[0, 0.015, 0]} material={e.tinn} castShadow><cylinderGeometry args={[0.27, 0.27, 0.014, 36]} /></mesh>
          <mesh position={[0, 0.018, 0]} rotation={[Math.PI / 2, 0, 0]} material={e.tinn}><torusGeometry args={[0.27, 0.008, 8, 40]} /></mesh>
          <group position={[0, 0.022, 0]}>{GP.map(([x, zz], i) => <group key={i} position={[x * 1.25, 0, zz * 1.3]}><Glas g={glos[i]} gler={e.gler} vin={e.vin} /></group>)}</group>
        </group></group>
        : <mesh position={[0, -0.3, 0]} material={e.hud}><sphereGeometry args={[0.04, 12, 10]} /></mesh>}
    </group></group>
  const fot = (r: G, k: G, z: number, gips: boolean) => <group ref={r} position={[0, 0.92, z]}>
    <mesh position={[0, -0.22, 0]} material={e.buxur} castShadow><capsuleGeometry args={[0.062, 0.34, 6, 14]} /></mesh>
    <group ref={k} position={[0, -0.45, 0]}>
      <mesh position={[0, -0.21, 0]} material={e.buxur} castShadow><capsuleGeometry args={[0.052, 0.34, 6, 14]} /></mesh>
      <mesh position={[0.045, -0.435, 0]} scale={[1.7, 0.7, 1]} material={e.skor} castShadow><sphereGeometry args={[0.058, 14, 10]} /></mesh>
      {gips && <group visible={false} ref={R.gips}><mesh position={[0, -0.2, 0]} material={e.gifs}><cylinderGeometry args={[0.07, 0.065, 0.3, 14]} /></mesh></group>}
    </group></group>
  const auga = (z: number) => <group position={[0.093, 0.02, z]}><mesh scale={[0.012, 0.016, 0.016]} material={e.augn}><sphereGeometry args={[1, 12, 10]} /></mesh><mesh position={[0.006, 0, 0]} scale={[0.008, 0.01, 0.01]} material={e.brun}><sphereGeometry args={[1, 10, 8]} /></mesh></group>
  return <group ref={root} position={[THJ_X, -1.45, 0]}>
    <group ref={R.rot}>
      {fot(R.lerV, R.skinV, -0.09, false)}{fot(R.lerH, R.skinH, 0.09, true)}
      <group ref={R.bolur} position={[0, 0.92, 0]}>
        <mesh position={[0, 0.27, 0]} scale={[0.9, 1, 1.25]} material={e.skyrta} castShadow><capsuleGeometry args={[0.1, 0.34, 8, 18]} /></mesh>
        <mesh position={[0, 0.25, 0]} scale={[0.9, 1, 1.25]} material={e.vesti} castShadow><cylinderGeometry args={[0.108, 0.1, 0.4, 24, 1, true, Math.PI * 0.05, Math.PI * 0.9]} /></mesh>
        <mesh position={[0, 0.02, 0]} scale={[0.9, 1, 1.25]} material={e.vesti}><cylinderGeometry args={[0.105, 0.108, 0.05, 20]} /></mesh>
        <mesh position={[0.09, 0.505, 0]} material={e.slaufa}><sphereGeometry args={[0.016, 10, 8]} /></mesh>
        {[-1, 1].map((q) => <mesh key={q} position={[0.09, 0.505, q * 0.028]} rotation={[0, 0, q * 0.3]} scale={[0.5, 1, 1.4]} material={e.slaufa}><coneGeometry args={[0.03, 0.05, 8]} /></mesh>)}
        <mesh position={[0, 0.54, 0]} material={e.hud}><cylinderGeometry args={[0.04, 0.045, 0.07, 12]} /></mesh>
        {arm(R.armH, R.olnH, 0.15, true)}{arm(R.armV, R.olnV, -0.15, false)}
        <group ref={R.haus} position={[0, 0.66, 0]}>
          <mesh position={[0, 0.04, 0]} scale={[0.92, 1.1, 0.95]} material={e.hud} castShadow><sphereGeometry args={[0.105, 28, 22]} /></mesh>
          <mesh position={[-0.012, 0.075, 0]} scale={[0.98, 1.1, 1]} material={e.har}><sphereGeometry args={[0.108, 24, 16, 0, Math.PI * 2, 0, 1.25]} /></mesh>
          <mesh position={[-0.07, 0.01, 0]} scale={[0.5, 1, 1]} material={e.har}><sphereGeometry args={[0.1, 14, 10]} /></mesh>
          <mesh position={[0.103, 0.0, 0]} scale={[0.7, 0.9, 0.8]} material={e.hud}><sphereGeometry args={[0.022, 12, 10]} /></mesh>
          <group ref={R.augu} position={[0, 0.04, 0]}>{auga(-0.042)}{auga(0.042)}</group>
          {[-1, 1].map((q) => <mesh key={q} position={[0.085, 0.01, q * 0.065]} scale={[0.4, 0.8, 1]} material={e.kinn}><sphereGeometry args={[0.022, 10, 8]} /></mesh>)}
          <group ref={R.braV} position={[0.1, 0.085, -0.042]}><mesh rotation={[Math.PI / 2, 0, 0]} material={e.har}><capsuleGeometry args={[0.005, 0.03, 4, 6]} /></mesh></group>
          <group ref={R.braH} position={[0.1, 0.085, 0.042]}><mesh rotation={[Math.PI / 2, 0, 0]} material={e.har}><capsuleGeometry args={[0.005, 0.03, 4, 6]} /></mesh></group>
          {[-1, 1].map((q) => <mesh key={q} position={[0.106, -0.016, q * 0.022]} rotation={[0.3, 0, q * -0.4]} scale={[0.5, 0.5, 1]} material={e.har}><capsuleGeometry args={[0.008, 0.04, 4, 6]} /></mesh>)}
          <mesh ref={R.munn} position={[0.098, -0.045, 0]} scale={[1, 0.5, 1.6]} material={e.munnur}><sphereGeometry args={[0.014, 12, 10]} /></mesh>
          <instancedMesh ref={svitar} args={[undefined, undefined, 4]} frustumCulled={false} material={e.sviti}><sphereGeometry args={[1, 8, 6]} /></instancedMesh>
        </group>
      </group>
    </group>
    {fallRef.map((r, i) => <group key={i} ref={r} visible={false}><Glas gler={e.gler} vin={e.vin} /></group>)}
    <instancedMesh ref={shards} args={[undefined, undefined, SK]} frustumCulled={false} material={e.skard}><tetrahedronGeometry args={[1]} /></instancedMesh>
    {children}
  </group>
}
