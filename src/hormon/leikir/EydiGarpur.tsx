import { useMemo, useRef, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { atburdurNuna, vegur, type Leikstada } from './eydi-heimur'
import { klemma, lokid } from './eydi-likan'

const LIDIR = ['bolur', 'haus', 'laeriV', 'laeriH', 'kalfiV', 'kalfiH', 'armurV', 'armurH', 'olnbogiV', 'olnbogiH'] as const
type Lidur = (typeof LIDIR)[number]
type Stelling = Partial<Record<Lidur, [x: number, z?: number]>> & { nidur?: number }
const HUD = new THREE.Color('#e9a67c'), RAUD = new THREE.Color('#ff5f45'), FOL = new THREE.Color('#e8d6c4'), GRAEN = new THREE.Color('#a9c48e')

/** Göngumaðurinn. Líkaminn sýnir hvernig blóðinu líður: hann skrælnar, svimar, fölnar eða þrútnar. */
export function Garpur({ L }: { L: Leikstada }) {
  const rot = useRef<THREE.Group>(null), kropp = useRef<THREE.Group>(null), augu = useRef<THREE.Group>(null), munnur = useRef<THREE.Mesh>(null), tunga = useRef<THREE.Mesh>(null), flaska = useRef<THREE.Group>(null), skal = useRef<THREE.Group>(null), poki = useRef<THREE.Group>(null), hattur = useRef<THREE.Group>(null), stjornur = useRef<THREE.Group>(null)
  const R = useMemo(() => Object.fromEntries(LIDIR.map((l) => [l, { current: null as THREE.Group | null }])) as Record<Lidur, RefObject<THREE.Group | null>>, [])
  const e = useMemo(() => { const m = (color: string, roughness = 0.8, x: object = {}) => new THREE.MeshStandardMaterial({ color, roughness, envMapIntensity: 0.45, ...x }); return { skyrta: m('#2f9fb0', 0.75), stutt: m('#e9d9b4', 0.85), hud: m('#e9a67c', 0.55), kinn: m('#ff7a5c', 0.7, { transparent: true, opacity: 0.75 }), leir: m('#7a4326', 0.7), stra: m('#f2cf74', 0.9), bord: m('#e8463f', 0.7), poki: m('#c0563a', 0.75), dyna: m('#f6e6c4', 0.85), dokkt: m('#22130f', 0.3), har: m('#4a2a1a', 0.9), tunga: m('#e8606a', 0.5) } }, [])
  const s = useRef({ t: 0, skref: 0, nidur: 0, halli: 0, blikk: 2, thett: 0, magn: 0 }).current
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), F = L.F, g = rot.current; if (!g) return
    s.t += dt; const t = s.t, lt = L.lokT, a = atburdurNuna(F), tap = F.fasi === 'tap'
    s.thett += (F.thett - s.thett) * Math.min(1, dt * 2); s.magn += (F.magn - s.magn) * Math.min(1, dt * 2)
    const thurr = klemma((s.thett - 0.35) / 0.65), svimi = klemma((-s.thett - 0.35) / 0.65), folur = klemma((-s.magn - 0.35) / 0.65), thrutinn = klemma((s.magn - 0.35) / 0.65), slappur = Math.max(thurr, svimi, folur)
    const stodvar = a === 'vin' || a === 'bill' || a === 'supa' || a === 'hnetur', gengur = F.fasi === 'ganga' && !stodvar
    const x = vegur(F.t, F.rod) + (F.fasi === 'sigur' ? Math.min(1.1, lt * 0.8) : 0), st: Stelling = {}; let snua = 1.12, y = 0, halli = 0, mun = 0.2 * slappur, haus2 = 0
    if (gengur) s.skref += dt * (6.4 - 2.2 * slappur) * (a === 'stormur' ? 0.85 : 1)
    const w = s.skref, fr = Math.sin(w)
    if (tap) {
      const d = mjuk(0.2, 1.1, lt), o = F.orsok
      if (o === 'mikid') { Object.assign(st, { bolur: [-0.12], haus: [-0.1], laeriV: [-1.35, 0.45], laeriH: [-1.35, -0.45], kalfiV: [0.15], kalfiH: [0.15], armurV: [-0.5, 0.9], armurH: [-0.5, -0.9], nidur: 0.32 * d }); snua = 0.5; y = 0.02 * Math.sin(t * 5); mun = 0.5 }
      else if (o === 'thunnt') { Object.assign(st, { bolur: [0.25 * Math.sin(t * 2)], haus: [0.3 * Math.sin(t * 2.2), 0.4 * Math.cos(t * 2.2)], laeriV: [-1.4, 0.3], laeriH: [-1.4, -0.3], kalfiV: [0.1], kalfiH: [0.1], armurV: [-2.2, 0.7], armurH: [-2.2, -0.7], olnbogiV: [-1.7], olnbogiH: [-1.7], nidur: 0.33 * d }); snua = 0.45; mun = 0.6 }
      else { Object.assign(st, { bolur: [0.05], haus: [-0.2, 0.5], laeriV: [-0.1, 0.2], laeriH: [-0.25, -0.2], kalfiV: [0.2], kalfiH: [0.4], armurV: [-2.6, 0.5], armurH: [-0.3, -0.9], nidur: -0.14 * d }); halli = 1.5 * d; snua = 0.35; mun = o === 'thett' ? 0.9 : 0.3 }
    } else if (F.fasi === 'sigur') { const h = Math.abs(Math.sin(t * 5)); y = h * 0.2; Object.assign(st, { haus: [-0.2], laeriV: [-0.4 * h, 0.1], laeriH: [0.3 * h, -0.1], kalfiV: [0.8 * h], kalfiH: [0.7 * h], armurV: [-2.7 + 0.25 * Math.sin(t * 10), 0.4], armurH: [-2.7 - 0.25 * Math.sin(t * 10), -0.4] }); snua = 0.35 + 0.3 * Math.sin(t); mun = 1 }
    else if (a === 'vin') { const d = 0.5 + 0.5 * Math.sin(t * 4); Object.assign(st, { bolur: [-0.08], haus: [-0.5 - 0.12 * d], laeriV: [-0.05, 0.06], laeriH: [0.05, -0.06], armurV: [-2.05, -0.25], olnbogiV: [-1.35 + 0.08 * d], armurH: [-1.95, 0.25], olnbogiH: [-1.4 + 0.08 * d] }); snua = 0.75; mun = 0.4 }
    else if (a === 'bill') { Object.assign(st, { bolur: [-0.2], haus: [0.1, 0.12 * Math.sin(t * 1.6)], laeriV: [-1.4, 0.15], laeriH: [-1.4, -0.15], kalfiV: [1.3], kalfiH: [1.3], armurV: [-0.9, 0.75], olnbogiV: [-0.2], armurH: [-0.3, -0.2], olnbogiH: [-0.9], nidur: 0.17 }); snua = 0.3; mun = 0.1 }
    else if (a === 'supa' || a === 'hnetur') { const d = 0.5 + 0.5 * Math.sin(t * (a === 'supa' ? 5 : 9)); Object.assign(st, { bolur: [0.06], haus: [-0.1 + 0.18 * d], armurV: [-1.1, -0.15], olnbogiV: [-1.2], armurH: [-1.1 - 0.35 * d, 0.2], olnbogiH: [-1.1 - 0.7 * d] }); snua = 0.6; mun = 0.3 + 0.7 * (1 - d) }
    else if (F.fasi === 'bid') { Object.assign(st, { bolur: [0.02 + 0.02 * Math.sin(t * 2)], haus: [-0.12 + 0.08 * Math.sin(t * 0.7), 0.05 * Math.sin(t)], laeriV: [-0.05, 0.07], laeriH: [0.04, -0.07], armurV: [-0.1, 0.2], armurH: [-2.3, 0.15], olnbogiH: [-1.35] }); snua = 0.7 }
    else {
      const ak = 0.52 - 0.16 * slappur, sv = svimi * Math.sin(t * 2.3)
      y = 0.024 * Math.abs(Math.cos(w)); halli = 0.22 * sv; haus2 = 0.25 * svimi * Math.sin(t * 3)
      Object.assign(st, { bolur: [0.1 + 0.42 * Math.max(thurr, folur) + (a === 'brekka' ? 0.25 : 0) + (a === 'stormur' ? 0.35 : 0), 0.05 * fr], haus: [-0.05 + 0.3 * Math.max(thurr, folur), -0.05 * fr], laeriV: [-0.14 - ak * fr], laeriH: [-0.14 + ak * fr], kalfiV: [0.14 + 0.85 * Math.max(0, Math.cos(w))], kalfiH: [0.14 + 0.85 * Math.max(0, -Math.cos(w))], armurV: [0.8 * ak * fr, 0.1 + 0.3 * thrutinn], armurH: [-0.8 * ak * fr, -0.1 - 0.3 * thrutinn], olnbogiV: [-0.5], olnbogiH: [-0.5] })
      if (a === 'stormur') { st.armurV = [-2.0, -0.4]; st.olnbogiV = [-1.3] } else if (thurr > 0.4) { st.armurH = [-0.2 + 0.2 * fr, -0.1]; mun = 0.6 }
      if (folur > 0.45) { st.armurV = [-2.0, 0.2]; st.olnbogiV = [-1.9] }
    }
    const m = 1 - Math.exp(-dt * 11)
    for (const l of LIDIR) { const q = st[l] ?? [0], o = R[l].current; if (!o) continue; o.rotation.x += (q[0] - o.rotation.x) * m; o.rotation.z += ((q[1] ?? 0) + (l === 'haus' ? haus2 : 0) - o.rotation.z) * m }
    s.nidur += ((st.nidur ?? 0) - s.nidur) * m; s.halli += (halli - s.halli) * m
    g.position.set(x, L.K.haed(x, 0) + y - s.nidur, 0); g.rotation.set(0, g.rotation.y + (snua - g.rotation.y) * Math.min(1, dt * 7), 0); if (kropp.current) { kropp.current.rotation.z = -s.halli; const b = 1 + 0.3 * thrutinn + (tap && F.orsok === 'mikid' ? 0.35 * mjuk(0.1, 0.8, lt) : 0) - 0.16 * thurr; kropp.current.scale.set(b, 1 - 0.03 * thurr, b) }
    L.garpur.set(x, L.K.haed(x, 0), 0); R.haus.current?.getWorldPosition(L.hofud); L.hofud.y += 0.3
    if (flaska.current) flaska.current.visible = a === 'vin'; if (skal.current) skal.current.visible = a === 'supa'; if (poki.current) poki.current.visible = a === 'hnetur'
    if (hattur.current) { hattur.current.rotation.z = tap && F.orsok !== 'mikid' ? -0.5 * mjuk(0.3, 0.9, lt) : 0; hattur.current.position.y = 0.235 + (F.fasi === 'sigur' ? 0.16 * Math.abs(Math.sin(t * 5)) : 0) }
    if (munnur.current) munnur.current.scale.set(0.9 + 0.4 * mun, 0.22 + 1.2 * mun, 1); if (tunga.current) tunga.current.visible = thurr > 0.45 || (tap && F.orsok === 'thett')
    if (stjornur.current) { stjornur.current.visible = svimi > 0.3 || folur > 0.55 || tap; stjornur.current.rotation.y = t * 3 }
    if ((s.blikk -= dt) < 0) s.blikk = 2 + slembi(Math.floor(t * 9)) * 3; augu.current?.scale.set(1, s.blikk < 0.12 || (tap && (F.orsok === 'litid' || F.orsok === 'thett')) ? 0.12 : 1 - 0.45 * slappur, 1)
    e.hud.color.copy(HUD).lerp(RAUD, 0.4 * thurr).lerp(FOL, 0.85 * folur).lerp(GRAEN, 0.5 * svimi).lerp(RAUD, 0.35 * thrutinn); e.kinn.opacity = 0.75 * (1 - folur)
  })
  const hylki = (r: number, l: number, m: THREE.Material, y = -l / 2) => <mesh position={[0, y, 0]} material={m} castShadow><capsuleGeometry args={[r, l, 8, 18]} /></mesh>, kula = (p: [number, number, number], q: number | [number, number, number], m: THREE.Material) => <mesh position={p} scale={q} material={m} castShadow><sphereGeometry args={[1, 26, 18]} /></mesh>
  const fotur = (h: 'V' | 'H', c: number) => <group ref={R[`laeri${h}`]} position={[c * 0.07, 0.42, 0]}>{hylki(0.064, 0.11, e.stutt, -0.07)}<group ref={R[`kalfi${h}`]} position={[0, -0.19, 0]}>{hylki(0.043, 0.13, e.hud, -0.07)}<mesh position={[0, -0.12, 0]} material={e.dyna}><cylinderGeometry args={[0.05, 0.05, 0.06, 16]} /></mesh>{kula([0, -0.185, 0.03], [0.058, 0.045, 0.095], e.leir)}</group></group>
  const armur = (h: 'V' | 'H', c: number) => <group ref={R[`armur${h}`]} position={[c * 0.15, 0.25, 0]}>{hylki(0.05, 0.08, e.skyrta, -0.045)}<group ref={R[`olnbogi${h}`]} position={[0, -0.135, 0]}>{hylki(0.036, 0.1, e.hud, -0.05)}{kula([0, -0.125, 0], 0.045, e.hud)}
    {h === 'V' ? <><group ref={flaska} position={[-0.04, -0.17, 0.07]} rotation={[1.5, 0, 0]}><mesh><cylinderGeometry args={[0.055, 0.055, 0.17, 20]} /><meshPhysicalMaterial color="#58b9ff" roughness={0.1} clearcoat={1} emissive="#2a7fe0" emissiveIntensity={0.35} /></mesh><mesh position={[0, 0.11, 0]}><cylinderGeometry args={[0.026, 0.026, 0.05, 14]} /><meshStandardMaterial color="#fff" /></mesh></group>
      <group ref={skal} position={[-0.09, -0.14, 0.08]} rotation={[2.2, 0, 0]}><mesh rotation={[Math.PI, 0, 0]}><sphereGeometry args={[0.085, 22, 12, 0, 6.29, 0, 1.57]} /><meshStandardMaterial color="#f4efe2" side={THREE.DoubleSide} roughness={0.4} /></mesh><mesh position={[0, -0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.079, 24]} /><meshStandardMaterial color="#e08a2c" emissive="#a04a08" emissiveIntensity={0.4} /></mesh></group>
      <group ref={poki} position={[-0.08, -0.15, 0.05]} rotation={[1.9, 0, 0]}><mesh><boxGeometry args={[0.12, 0.15, 0.06]} /><meshStandardMaterial color="#e8463f" roughness={0.5} /></mesh><mesh position={[0, 0, 0.032]}><circleGeometry args={[0.042, 20]} /><meshStandardMaterial color="#ffe9b0" /></mesh></group></> : null}</group></group>
  return <group ref={rot}><group ref={kropp}>
    {fotur('V', 1)}{fotur('H', -1)}
    <group ref={R.bolur} position={[0, 0.42, 0]}>
      <mesh position={[0, 0.14, 0]} scale={[1, 1, 0.84]} material={e.skyrta} castShadow><capsuleGeometry args={[0.13, 0.13, 10, 28]} /></mesh><mesh position={[0, 0.015, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.84, 1]} material={e.leir}><torusGeometry args={[0.127, 0.015, 8, 30]} /></mesh>
      <mesh position={[0, 0.285, 0.005]} rotation={[Math.PI / 2, 0, 0]} material={e.bord}><torusGeometry args={[0.076, 0.032, 12, 28]} /></mesh><mesh position={[0, 0.235, 0.115]} rotation={[0.25, 0, Math.PI]} scale={[1, 1, 0.35]} material={e.bord}><coneGeometry args={[0.075, 0.11, 4]} /></mesh>
      <group position={[0, 0.15, -0.165]}><mesh material={e.poki} castShadow><capsuleGeometry args={[0.105, 0.12, 10, 24]} /></mesh><mesh position={[0, 0.17, 0]} rotation={[0, 0, Math.PI / 2]} material={e.dyna} castShadow><capsuleGeometry args={[0.055, 0.2, 8, 20]} /></mesh>{kula([0, -0.05, -0.09], [0.075, 0.06, 0.04], e.poki)}</group>
      {armur('V', 1)}{armur('H', -1)}
      <group ref={R.haus} position={[0, 0.32, 0.01]}>
        {kula([0, 0.14, 0], [0.155, 0.158, 0.15], e.hud)}{kula([0, 0.125, 0.152], [0.03, 0.027, 0.03], e.kinn)}{[-1, 1].map((c) => <group key={c}>{kula([c * 0.085, 0.1, 0.112], [0.032, 0.024, 0.016], e.kinn)}{kula([c * 0.152, 0.13, 0], [0.022, 0.036, 0.028], e.hud)}</group>)}
        <group ref={augu} position={[0, 0.16, 0.13]}>{[-1, 1].map((c) => <group key={c}>{kula([c * 0.052, 0, 0], [0.02, 0.028, 0.014], e.dokkt)}<mesh position={[c * 0.052 + 0.007, 0.01, 0.013]}><sphereGeometry args={[0.006, 8, 6]} /><meshBasicMaterial color="#fff" /></mesh></group>)}</group>
        <mesh ref={munnur} position={[0, 0.065, 0.135]}><sphereGeometry args={[0.026, 16, 12]} /><meshStandardMaterial color="#5a1420" roughness={0.6} /></mesh><mesh ref={tunga} position={[0, 0.036, 0.15]} rotation={[0.3, 0, 0]} scale={[0.018, 0.034, 0.01]} material={e.tunga} visible={false}><sphereGeometry args={[1, 12, 10]} /></mesh>
        <mesh position={[0, 0.15, -0.02]} scale={[0.162, 0.155, 0.152]} material={e.har}><sphereGeometry args={[1, 26, 18, 0, Math.PI * 2, 0, 1.45]} /></mesh>
        <group ref={hattur} position={[0, 0.235, -0.01]} rotation={[-0.12, 0, 0]}><mesh material={e.stra} castShadow><cylinderGeometry args={[0.31, 0.33, 0.018, 40]} /></mesh><mesh position={[0, 0.07, 0]} material={e.stra} castShadow><cylinderGeometry args={[0.115, 0.158, 0.14, 32]} /></mesh><mesh position={[0, 0.03, 0]} material={e.bord}><cylinderGeometry args={[0.153, 0.161, 0.042, 32]} /></mesh><mesh position={[0, 0.14, 0]} scale={[1, 0.3, 1]} material={e.stra}><sphereGeometry args={[0.115, 24, 12]} /></mesh></group>
        <group ref={stjornur} position={[0, 0.44, 0]} visible={false}>{[0, 1, 2, 3].map((i) => <mesh key={i} position={[Math.cos(i * 1.57) * 0.27, 0.03 * Math.sin(i * 2), Math.sin(i * 1.57) * 0.27]}><octahedronGeometry args={[0.035]} /><meshBasicMaterial color={[1.8, 1.3, 0.4]} toneMapped={false} /></mesh>)}</group>
      </group>
    </group>
  </group></group>
}

/** Úlfaldinn með sólgleraugun. Honum er slétt sama. */
export function Ulfaldi({ L }: { L: Leikstada }) {
  const rot = useRef<THREE.Group>(null), haus = useRef<THREE.Group>(null), hals = useRef<THREE.Group>(null), kjalki = useRef<THREE.Mesh>(null), hali = useRef<THREE.Group>(null), bolur = useRef<THREE.Group>(null), faetur = useRef<(THREE.Group | null)[]>([]), hne = useRef<(THREE.Group | null)[]>([])
  const e = useMemo(() => { const m = (color: string, roughness = 0.9, x: object = {}) => new THREE.MeshStandardMaterial({ color, roughness, envMapIntensity: 0.4, ...x }); return { feld: m('#d9a45c'), dokk: m('#a8733a'), teppi: m('#c4302e', 0.85, { side: THREE.DoubleSide }), gull: m('#ffc94a', 0.6), gler: new THREE.MeshPhysicalMaterial({ color: '#120d16', roughness: 0.08, clearcoat: 1, envMapIntensity: 1.6 }), nos: m('#6b4322') } }, [])
  const s = useRef({ t: 0, x: -1.55, skref: 0, y: 1.12, lita: 0 }).current
  const halsform = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0, 0], [0, -0.1, 0.16], [0, 0.02, 0.33], [0, 0.26, 0.38], [0, 0.46, 0.4]].map((p) => new THREE.Vector3(...p as [number, number, number]))), 30, 0.092, 18), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), F = L.F, g = rot.current; if (!g) return; s.t += dt; const t = s.t, lok = lokid(F)
    const mark = L.garpur.x - (lok ? 0.95 : 1.55), v = (mark - s.x) * Math.min(1, dt * 2.6); s.x += v; const hr = v / Math.max(dt, 0.001); s.skref += v * 7.2
    const w = s.skref, hreyf = klemma(Math.abs(hr) / 0.5)
    g.position.set(s.x, L.K.haed(s.x, -0.28) + 0.015 * Math.abs(Math.sin(w)) * hreyf, -0.28); s.y += ((lok ? 0.75 : F.fasi === 'bid' ? 0.72 : 1.18) - s.y) * Math.min(1, dt * 3); g.rotation.y = s.y
    // Skeiðgangur: báðir fætur sömu megin fara saman.
    faetur.current.forEach((o, i) => { if (!o) return; const f = Math.sin(w + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.5 : 0)); o.rotation.x = 0.42 * f * hreyf; const k = hne.current[i]; if (k) k.rotation.x = 0.55 * Math.max(0, Math.cos(w + (i % 2 ? Math.PI : 0) + (i > 1 ? 0.5 : 0))) * hreyf })
    if (bolur.current) bolur.current.rotation.z = 0.035 * Math.sin(w) * hreyf
    const nidri = F.fasi === 'tap' ? mjuk(1.2, 2.2, L.lokT) : 0; s.lita += ((!hreyf || t % 9 < 2.4 ? 1 : 0) - s.lita) * Math.min(1, dt * 2.5)
    if (hals.current) hals.current.rotation.x = 0.06 * Math.sin(w * 2) * hreyf + 0.62 * nidri
    if (haus.current) haus.current.rotation.set(0.1 + 0.05 * Math.sin(t * 1.1) - 0.3 * nidri, -0.55 * s.lita, 0.06 * Math.sin(t * 0.8))
    if (kjalki.current) kjalki.current.position.set(0.02 * Math.sin(t * 5), -0.062 + 0.012 * Math.cos(t * 5), 0.2); if (hali.current) hali.current.rotation.z = 0.35 * Math.sin(t * 2.6)
  })
  const k = (p: [number, number, number], q: number | [number, number, number], m: THREE.Material) => <mesh position={p} scale={q} material={m} castShadow><sphereGeometry args={[1, 28, 20]} /></mesh>
  return <group ref={rot}><group ref={bolur}>
    {k([0, 0.92, 0], [0.25, 0.26, 0.45], e.feld)}{k([0, 1.15, -0.03], [0.15, 0.24, 0.2], e.feld)}{k([0, 0.9, 0.3], [0.2, 0.22, 0.2], e.feld)}
    <mesh position={[0, 0.94, -0.03]} scale={[0.268, 0.3, 0.3]} material={e.teppi} castShadow><sphereGeometry args={[1, 32, 20, 0, 6.29, 0, 1.45]} /></mesh>{Array.from({ length: 18 }, (_, i) => { const a = (i / 18) * 6.283; return <mesh key={i} position={[Math.cos(a) * 0.27, 0.955, -0.03 + Math.sin(a) * 0.302]} material={e.gull}><sphereGeometry args={[0.018, 8, 6]} /></mesh> })}
    <mesh position={[0, 1.3, -0.24]} rotation={[0, 0, Math.PI / 2]} castShadow><capsuleGeometry args={[0.075, 0.34, 8, 20]} /><meshStandardMaterial color="#2f9fb0" roughness={0.8} /></mesh>{[-0.12, 0.12].map((x) => <mesh key={x} position={[x, 1.3, -0.24]} rotation={[0, Math.PI / 2, 0]} material={e.gull}><torusGeometry args={[0.077, 0.012, 8, 22]} /></mesh>)}
    {[-1, 1].map((c) => <mesh key={c} position={[c * 0.29, 0.86, -0.12]} castShadow><capsuleGeometry args={[0.085, 0.1, 8, 18]} /><meshStandardMaterial color="#8a5a34" roughness={0.8} /></mesh>)}
    <group ref={hali} position={[0, 0.98, -0.44]}><mesh position={[0, -0.14, -0.02]} material={e.feld}><capsuleGeometry args={[0.02, 0.25, 6, 10]} /></mesh>{k([0, -0.3, -0.02], [0.035, 0.06, 0.035], e.dokk)}</group>
    <group ref={hals} position={[0, 0.94, 0.4]}><mesh geometry={halsform} material={e.feld} castShadow /><mesh position={[0, 0.13, 0.37]} rotation={[1.4, 0, 0]} material={e.teppi}><torusGeometry args={[0.094, 0.02, 10, 26]} /></mesh><mesh position={[0, 0.07, 0.46]} material={e.gull}><sphereGeometry args={[0.032, 14, 10]} /></mesh>
      <group ref={haus} position={[0, 0.49, 0.4]}>{k([0, 0.02, 0.02], [0.1, 0.105, 0.12], e.feld)}{k([0, -0.01, 0.15], [0.078, 0.072, 0.12], e.feld)}{k([0, 0.0, 0.225], [0.066, 0.05, 0.055], e.feld)}<mesh ref={kjalki} position={[0, -0.06, 0.2]} scale={[0.056, 0.028, 0.07]} material={e.dokk}><sphereGeometry args={[1, 18, 12]} /></mesh>
        {[-1, 1].map((c) => <group key={c}>{k([c * 0.028, 0.02, 0.272], [0.011, 0.008, 0.008], e.nos)}{k([c * 0.1, 0.1, -0.03], [0.022, 0.05, 0.03], e.feld)}<mesh position={[c * 0.062, 0.055, 0.112]} rotation={[0, c * 0.42, 0]} scale={[0.05, 0.036, 0.016]} material={e.gler}><sphereGeometry args={[1, 22, 16]} /></mesh><mesh position={[c * 0.1, 0.062, 0.04]} rotation={[0, c * 0.12, 0]} material={e.dokk}><boxGeometry args={[0.008, 0.01, 0.13]} /></mesh></group>)}
        <mesh position={[0, 0.066, 0.138]} rotation={[0, 0, Math.PI / 2]} material={e.gler}><cylinderGeometry args={[0.007, 0.007, 0.05, 8]} /></mesh>{k([0, 0.125, -0.01], [0.055, 0.04, 0.06], e.dokk)}</group></group>
  </group>
    {([[-0.13, 0.27], [0.13, 0.27], [-0.13, -0.27], [0.13, -0.27]] as const).map(([x, z], i) => <group key={i} ref={(o) => { faetur.current[i] = o }} position={[x, 0.78, z]}><mesh position={[0, -0.17, 0]} material={e.feld} castShadow><capsuleGeometry args={[0.062, 0.24, 8, 16]} /></mesh><group ref={(o) => { hne.current[i] = o }} position={[0, -0.36, 0]}>{k([0, 0, 0], 0.056, e.dokk)}<mesh position={[0, -0.18, 0]} material={e.feld} castShadow><capsuleGeometry args={[0.038, 0.28, 8, 14]} /></mesh>{k([0, -0.38, 0.02], [0.07, 0.035, 0.085], e.dokk)}</group></group>)}
  </group>
}
