import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Augu, BOGAR, EYRAX, Hofud, Kupa, VM, Voelundur } from '../../eyra/Hofud'
import type { P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi } from './sameiginlegt/gluggi'

/** Hreyfingin sem höfuðið gerir: kyrrt, lagst út af og upp aftur, eða öll Epley-æfingin.
 * gong: hlutfall kristalla í aftari göngunum. los: hve lausir þeir eru í skjóðunni. k: stærð þeirra. */
const STIG = [
  { h: 'leggst', gong: 0, los: 0, k: 1, merki: 'Kristallarnir sitja fastir' },
  { h: 'kyrrt', gong: 0.12, los: 1, k: 1, merki: 'Kristallar losna' },
  { h: 'kyrrt', gong: 1, los: 0, k: 1, merki: 'Kristallar í aftari göngunum' },
  { h: 'leggst', gong: 1, los: 0, k: 1, merki: 'Kristallarnir falla' },
  { h: 'leggst', gong: 0.18, los: 0, k: 0.55, merki: 'Kristallarnir eyðast' },
  { h: 'epley', gong: 1, los: 0, k: 1, merki: 'Kristallarnir renna út' },
] as const
const D2R = Math.PI / 180, snu = (x: number, y: number, z: number, d: number) => new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(x, y, z), d * D2R)
const X = (d: number) => snu(1, 0, 0, d), Y = (d: number) => snu(0, 1, 0, d)
const SITJA = Y(-45), LIGGJA = X(-115).multiply(Y(-45))
/** Stöðurnar sex í Epley-æfingu fyrir hægra eyra, sömu og í kaflanum um eyrað. */
const EPLEY = [[Y(0), 'Upprétt'], [SITJA, 'Höfuð til hægri'], [LIGGJA, 'Lagst aftur'], [X(-115).multiply(Y(45)), 'Höfuð til vinstri'], [X(-90).multiply(Y(135)), 'Velt á hliðina'], [Y(0), 'Sest upp']] as const
const SK = 5.2, N = 30, AFT = BOGAR[2], MESTA = (i: number) => 0.855 - 0.05 * slembi(i, 1)
/** Horft er á höfuðið frá hægri hlið þess. */
const SYN = X(14).multiply(Y(66))
const kristall = () => mergeGeometries([new THREE.CylinderGeometry(1, 1, 1.5, 6, 1, true), new THREE.ConeGeometry(1, 0.9, 6, 1, true).translate(0, 1.2, 0), new THREE.ConeGeometry(1, 0.9, 6, 1, true).rotateX(Math.PI).translate(0, -1.2, 0)].map((g) => g.toNonIndexed()))

/** Aftari bogagöngin með kristöllum sem falla undan þyngdinni, og augun sem tifa þegar biðan svignar. */
export function Steinaflakk({ s, stig }: Senueigindi) {
  const n = s === 1 && stig === 1 ? 3 : stig, a = STIG[n], sima = useThree((q) => q.size.width < q.size.height)
  const S = useRef({ s: Array.from({ length: N }, (_, i) => MESTA(i)), u: Array(N).fill(-1) as number[], k: 1, los: 0, c: 0, t: 0, n: -1, ut: Array(N).fill(false) as boolean[], fasi: 0, tif: 0, skref: -1 })
  const g1 = useRef<THREE.Group>(null), g2 = useRef<THREE.Group>(null), auga = useRef<THREE.Group>(null), q = useMemo(() => new THREE.Quaternion(), []), gv = useMemo(() => new THREE.Vector3(), []), snun = useMemo(() => new THREE.Vector3(), [])
  const p = useMemo(() => AFT.ferill.getSpacedPoints(300), []), sn = useMemo(() => Array.from({ length: 301 }, (_, i) => AFT.ferill.getTangentAt(i / 300)), [])
  const hud = useVef({ a: '#c08e7a', b: '#a87460', tid: 1.2, hryf: 0.004, gljai: 0.3, tvihlida: true })
  const E = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.35, ...x }); return { kr: m('#f0b850', { emissive: '#a06a10', emissiveIntensity: 0.4 }), hvita: m('#cfc6c0'), lita: m('#2c6c86', { roughness: 0.5 }), rak: m('#6fb0c0', { roughness: 0.6 }), sjaaldur: m('#0a060a', { clearcoat: 1 }), blettur: m('#a8606a') } }, [])
  const G = useMemo(() => ({ kr: kristall(), kula: new THREE.SphereGeometry(1, 48, 32), hetta: new THREE.SphereGeometry(1.06, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), rak: new THREE.CapsuleGeometry(0.014, 0.17, 3, 6), hringur: new THREE.TorusGeometry(0.385, 0.02, 10, 60) }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), w = S.current
    if (w.n !== n) { w.n = n; w.t = a.h === 'leggst' ? 1.9 : 0; w.ut.fill(false) }
    w.t += dt; w.k += (a.k - w.k) * dt * 0.8; w.los += (a.los - w.los) * dt
    let mark: THREE.Quaternion = EPLEY[0][0], sk = -1
    if (a.h === 'leggst') { const r = w.t % 16; mark = r < 3.2 ? SITJA : r < 12.5 ? LIGGJA : SITJA; sk = r < 3.2 ? 0 : r < 12.5 ? 1 : 0 }
    if (a.h === 'epley') { const r = w.t % 34; sk = Math.min(5, Math.floor(r / 4.8)); mark = EPLEY[sk][0]; if (r < dt * 1.5) { w.ut.fill(false); for (let i = 0; i < N; i++) w.s[i] = MESTA(i) } }
    w.skref = sk
    if (g1.current) g1.current.quaternion.slerp(mark, 1 - Math.exp(-dt * 2.4)); if (g2.current && g1.current) g2.current.quaternion.copy(g1.current.quaternion)
    gv.set(0, -1, 0).applyQuaternion(q.copy(g1.current!.quaternion).invert())
    let v = 0
    for (let i = 0; i < N; i++) {
      const iG = slembi(i, 9) < a.gong && !w.ut[i] ? 1 : 0; if (w.u[i] < 0) w.u[i] = iG; w.u[i] += (iG - w.u[i]) * Math.min(1, dt * 1.4)
      if (w.u[i] < 0.9) { if (w.u[i] < 0.05) w.s[i] = MESTA(i); continue }
      const x = gv.dot(sn[Math.round(THREE.MathUtils.clamp(w.s[i], 0, 1) * 300)]), m = THREE.MathUtils.clamp(w.s[i] + 0.17 * x * (0.75 + 0.5 * slembi(i, 2)) * dt, 0, MESTA(i))
      v += (m - w.s[i]) / Math.max(dt, 1e-3) / N; w.s[i] = m; if (m < 0.012 && a.h === 'epley' && sk === 5) w.ut[i] = true
    }
    w.c += (-v * 9 * w.k - w.c / (a.gong > 0.5 ? 2 : 0.4)) * dt
    // Augntin: augun reka hægt undan og kippast svo snöggt til baka, upp og í átt að eyranu sem snýr niður.
    const styrk = THREE.MathUtils.clamp(w.c, -1, 1); w.fasi += dt * (Math.abs(styrk) > 0.08 ? 2.6 : 0); const f = w.fasi % 1, tif = f < 0.82 ? f / 0.82 : 1 - (f - 0.82) / 0.18, m2 = Math.abs(styrk) > 0.08 ? (0.5 - tif) * styrk : 0
    w.tif += (m2 - w.tif) * Math.min(1, dt * 30); snun.set(-w.tif * 0.5, 0, w.tif * 0.6)
    auga.current?.rotation.set(-w.tif * 0.42, 0, w.tif * 0.75)
  })
  const virk = stig || s, IP: P3 = sima ? [-1.2, -3.2, 0] : [4.1, 0.15, 0], IK = sima ? 0.95 : 1.05, HP: P3 = sima ? [1.5, -3.15, 0] : [2.25, 1.75, 0]
  const stadur = (x: number, y: number, z: number): P3 => [x - VM[0], y - VM[1], z - VM[2]]
  return <group position={sima ? [-0.1, 2.35, 0] : [0, 0, 0]} scale={sima ? 0.76 : 1}>
    <group position={sima ? [0, 0, 0] : [-0.75, 0.15, 0]} quaternion={SYN}><group ref={g1}>
      <group scale={sima ? 2.55 : 2.9}>
        <group position={[EYRAX - VM[0], -VM[1], -VM[2]]}><Voelundur hlid={-1} k={1} dofna={['hlidlaeg', 'fremri']}>
          <Kupa b={AFT} c={() => S.current.c} />
          <mesh geometry={G.kula} material={E.blettur} position={[0.87, 0.238, -0.3]} scale={[0.115, 0.018, 0.13]} raycast={() => null} />
          <Eintok n={N} geo={G.kr} efni={E.kr} f={(i, o, t) => {
            const w = S.current, j = THREE.MathUtils.clamp(w.s[i], 0, 1) * 299, m = Math.floor(j), u = mjuk(0, 1, w.u[i]), r = 0.095 * Math.sqrt(slembi(i, 6)), b = i * 2.4, l = w.los * (0.5 + 0.5 * Math.sin(t * 0.9 + i * 1.7))
            o.position.copy(p[m]).lerp(p[m + 1], j - m); o.position.x += 0.05 * (slembi(i, 3) - 0.5); o.position.y += 0.05 * (slembi(i, 4) - 0.5); o.position.z += 0.05 * (slembi(i, 5) - 0.5)
            o.position.lerp(gv2.set(0.87 + Math.cos(b) * r + 0.02 * l * Math.sin(t + i), 0.268 + 0.016 * slembi(i, 7) + 0.11 * l * slembi(i, 10), -0.3 + Math.sin(b) * r * 1.1), 1 - u)
            o.rotation.set(i + l, i * 2, w.s[i] * 40 * u); o.scale.setScalar((0.015 + 0.007 * slembi(i, 8)) * (u > 0.5 ? w.k : 1))
          }} />
        </Voelundur></group>
        <Merki position={n === 0 || n === 1 ? stadur(0.87, 0.33, -0.3) : AFT.ferill.getPointAt(0.45).toArray().map((x, i) => x - VM[i]) as P3} hlid={sima ? -90 : -115} texti={n < 2 ? 'Skjóða' : 'Aftari göng'} flokkur="lina daufur" />
      </group>
    </group></group>
    <Merki position={sima ? [0, -1.98, 0.8] : [-0.75, -2.75, 0.8]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {/* Höfuðið í sömu stöðu og völundarhúsið */}
    <group position={HP} quaternion={SYN} scale={sima ? 0.068 : 0.07}><group ref={g2}><Hofud /><Augu f={() => snun} /></group></group>
    {!sima && <Stada p={[HP[0], HP[1] + 1.25, 0.4]} f={() => { const k = S.current.skref; return a.h === 'epley' ? EPLEY[Math.max(0, k)][1] : a.h === 'leggst' ? (k === 1 ? 'Lagst út af' : 'Upprétt') : 'Upprétt' }} />}
    <Gluggi p={IP} k={IK} sima={sima} botn="#8a5c4c">
      <group scale={0.88} position={[0, 0, -0.42]}>
        <group ref={auga}><mesh geometry={G.kula} material={E.hvita} raycast={() => null} />
          <group position={[0, 0, 0.93]}><mesh material={E.lita} scale={[1, 1, 0.3]} raycast={() => null}><sphereGeometry args={[0.4, 40, 20]} /></mesh><mesh geometry={G.hringur} material={E.sjaaldur} raycast={() => null} position={[0, 0, 0.03]} />
            <Eintok n={26} geo={G.rak} efni={E.rak} f={(i, o) => { const w = (i / 26) * Math.PI * 2, r = 0.262; o.position.set(Math.cos(w) * r, Math.sin(w) * r, 0.082); o.rotation.z = w - Math.PI / 2; o.scale.set(i % 13 === 0 ? 2 : 0.9, 1, 0.5) }} />
            <mesh material={E.sjaaldur} position={[0, 0, 0.03]} scale={[1, 1, 0.55]} raycast={() => null}><sphereGeometry args={[0.145, 30, 20]} /></mesh></group></group>
        <mesh geometry={G.hetta} material={hud} rotation={[-0.32, 0, 0]} raycast={() => null} /><mesh geometry={G.hetta} material={hud} rotation={[3.5, 0, 0]} raycast={() => null} />
      </group>
    </Gluggi>
    <Merki position={[IP[0], IP[1] - (sima ? 1.16 : 1.24) * IK, 0.4]} texti="Enginn svimi" flokkur={virk ? 'fremst' : 'daufur'} breyta={(e) => { const c = Math.abs(S.current.c), x = c > 0.5 ? 'Mikill svimi' : c > 0.12 ? 'Svimi' : 'Enginn svimi'; if (e.textContent !== x) e.textContent = x }} />
  </group>
}
const gv2 = new THREE.Vector3()
/** Merki sem skiptir um texta á meðan æfingin gengur. */
function Stada({ p, f }: { p: P3; f: () => string }) { return <Merki position={p} texti="Upprétt" flokkur="daufur" breyta={(e) => { const t = f(); if (e.textContent !== t) e.textContent = t }} /> }
