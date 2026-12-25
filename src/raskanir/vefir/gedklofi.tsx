import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp, type P2, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Skel } from '../../lyfin/vefir/sameiginlegt/taugaendi'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'

/** dj: dópamín djúpt í heilanum. fr: dópamín í framheila. sia: hve mikið áreiti sleppur í gegnum stúkuna. bl: hlutfall D2-viðtaka sem lyf situr á. */
const STIG = [
  { dj: 0.38, fr: 0.6, sia: 0.12, bl: 0, merki: 'Stúkan síar áreitið' },
  { dj: 0.62, fr: 0.42, sia: 0.45, bl: 0, merki: 'Meira sleppur í gegn' },
  { dj: 1, fr: 0.28, sia: 1, bl: 0, merki: 'Sían heldur ekki' },
  { dj: 0.5, fr: 0.14, sia: 0.4, bl: 0, merki: 'Framheilinn er daufur' },
  { dj: 0.85, fr: 0.42, sia: 0.2, bl: 0.8, merki: 'Dregur úr áreitinu' },
]
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
const VTA: P3 = [0.04, 6.84, -0.06], STUKA: P3 = [0.1, 7.02, 0]
const DJ: P3[] = [VTA, [0.07, 6.86, 0.14], [0.12, 6.94, 0.34]], FR: P3[][] = [[VTA, [0.08, 6.92, 0.22], [0.18, 7.04, 0.6], [0.24, 7.32, 0.66]], [VTA, [0.1, 6.98, 0.28], [0.24, 7.24, 0.48], [0.32, 7.52, 0.42]]]
/** Áreiti kemur neðan frá í stúkuna og fer þaðan upp í börk. */
const INN: P3[][] = [[[0.02, 6.3, -0.24], [0.04, 6.7, -0.14], STUKA], [[0.5, 6.7, 0.1], [0.3, 6.86, 0.02], STUKA]], UT: P3[][] = [[STUKA, [0.18, 7.3, -0.1], [0.3, 7.6, -0.2]], [STUKA, [0.2, 7.2, -0.35], [0.24, 7.25, -0.62]], [STUKA, [0.35, 7.1, -0.05], [0.56, 7.06, -0.05]]]
const TENDI: P2[] = [[0, 0.28], [1.1, 0.3], [1.85, 0.5], [2.3, 1.05], [2.15, 1.75], [1.35, 2.4], [0.72, 2.95], [0.55, 3.6]], VID: P2[] = [[0.6, -4], [0.85, -3.5], [1.7, -2.75], [2.5, -2.05], [2.75, -1.35], [2.35, -0.78], [1.3, -0.62], [0, -0.6]]
const NEMAR = [-1.6, -0.96, -0.32, 0.32, 0.96, 1.6], FJ = 54
/** Ein taugamót. m er magn dópamíns og b hlutfall viðtaka sem lyfið lokar. */
function Mot({ x, m, b, k, a, c }: { x: number; m: { current: number }; b: { current: number }; k: number; a: string; c: string }) {
  const nemi = useVef({ a: '#8fb6e8', b: '#3a5488', tid: 3, hryf: 0.02, gljai: 0.5 }), bl = useVef({ a: '#e88ad0', b: '#7a3468', tid: 3, hryf: 0.02, gljai: 0.5 })
  const w = (i: number, t: number) => (t * 0.16 + slembi(i, k)) % 1, laust = (i: number) => slembi(i, k + 1) < m.current
  return <group position={[x, 0, 0]}>
    <Skel pk={TENDI} a={a} b={c} /><Skel pk={VID} a="#8d86a8" b="#3f3a5e" />
    {NEMAR.map((q) => <group key={q} position={[q, -0.55 - 0.05 * Math.abs(q), 0.45]}>{[-0.1, 0.1].map((d) => <mesh key={d} position={[d, 0, 0]} rotation={[0, 0, d * 2.4]} material={nemi} raycast={() => null}><capsuleGeometry args={[0.085, 0.3, 10, 18]} /></mesh>)}</group>)}
    <Blodrur n={11} e={bl} f={(i, t, o) => { o.position.set(-1.4 + (i % 6) * 0.55 + 0.04 * Math.sin(t + i), 0.9 + Math.floor(i / 6) * 0.65 + 0.04 * Math.cos(t * 1.2 + i), 0.25); o.scale.setScalar(0.85 * (slembi(i, k + 2) < 0.35 + 0.65 * m.current ? 1 : 0.001)) }} />
    {/* Dópamín losnar, svífur um bilið og sest á lausan viðtaka */}
    <Agnir n={FJ} litur="#ff7ad0" ljos={0.7} r={0.095} f={(i, t, o) => { if (!laust(i)) return false; const u = w(i, t), h = (slembi(i, k + 3) - 0.5) * 3.2, n = i % 6, opinn = slembi(n, 77) >= b.current, s = opinn ? mjuk(0.4, 0.62, u) : 0; o.position.set(lerp(h + 0.12 * Math.sin(t * 2 + i), NEMAR[n], s), lerp(0.24 - 0.4 * mjuk(0, 0.4, u), -0.36 - 0.05 * Math.abs(NEMAR[n]), s) + 0.04 * Math.sin(t * 3 + i), 0.55 + 0.3 * slembi(i, k + 4) * (1 - s)); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 6)) }} />
    {/* Lyfið situr á viðtakanum og ekkert boð fer áfram */}
    <Agnir n={6} litur="#35d08a" ljos={0.6} f={(i, t, o) => { const s = mjuk(0, 0.25, b.current - slembi(i, 77)); if (s < 0.02) return false; o.position.set(NEMAR[i], -0.26 + 0.9 * (1 - s), 0.72); o.rotation.set(0.4, t * 0.4 + i, 0); o.scale.setScalar(s) }}><octahedronGeometry args={[0.27, 0]} /></Agnir>
    <Agnir n={30} litur="#fff3b0" ljos={1.1} r={0.09} f={(i, t, o) => { if (slembi(i, k + 5) > m.current * (1 - b.current)) return false; const u = (slembi(i, k + 6) + t * 0.45) % 1; o.position.set((slembi(i, k + 7) - 0.5) * lerp(3, 0.5, u), -1 - u * 2.8, 0.3); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
  </group>
}
/** Heilinn með síu og tveimur dópamínbrautum. Undir honum eru taugamót úr hvorri braut: of mikið á öðrum staðnum og of lítið á hinum. */
export function Gattin({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), DJU = useMjukt(a.dj, 0.8), FRA = useMjukt(a.fr, 0.8), SI = useMjukt(a.sia, 0.8), BL = useMjukt(a.bl, 0.8), blF = useMemo(() => ({ current: 0 }), [])
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 })
  const e = useMemo(() => { const gl = (c: string, o: number) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0, transparent: true, opacity: o, roughness: 0.4, clearcoat: 0.5, depthWrite: false }); return { gler: gl('#c79ab8', 0.045), ennis: gl('#8fc8f0', 0.12), st: new THREE.MeshPhysicalMaterial({ color: '#e8b25a', emissive: '#ffb040', emissiveIntensity: 0.1, roughness: 0.4, clearcoat: 0.5 }), d: new THREE.MeshStandardMaterial({ color: '#a8447e', roughness: 0.6 }), f: new THREE.MeshStandardMaterial({ color: '#4a6a9a', roughness: 0.6 }) } }, [])
  const f = useMemo(() => { const d = kurva(DJ), fr = FR.map(kurva); return { d, fr, inn: INN.map(kurva), ut: UT.map(kurva), dg: new THREE.TubeGeometry(d, 40, 0.018, 10), fg: fr.map((c) => new THREE.TubeGeometry(c, 50, 0.014, 10)) } }, [])
  useFrame(({ clock }) => { e.ennis.emissiveIntensity = 0.55 * FRA.current; e.st.emissiveIntensity = 0.1 + 0.5 * SI.current * (0.7 + 0.3 * Math.sin(clock.elapsedTime * 5)); blF.current = BL.current * 0.15 })
  return <group position={sima ? [0.05, 0.95, 0] : [0.9, 0.2, 0]} scale={sima ? 0.52 : 0.94}>
    <group position={[0, 1.65, 0]} rotation={[0.05, -1.15, 0]} scale={2.5}><group position={[0, -7.02, 0.05]}>
      {['hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={3} />)}<mesh geometry={h.ennisblad} material={e.ennis} raycast={() => null} renderOrder={3} />
      {['bru', 'midheili', 'maenukylfa'].map((k) => <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}<mesh geometry={h.stuka} material={e.st} raycast={() => null} /><mesh geometry={f.dg} material={e.d} raycast={() => null} />{f.fg.map((g, i) => <mesh key={i} geometry={g} material={e.f} raycast={() => null} />)}
      <Agnir n={60} litur="#ff7ad0" ljos={1} r={0.024} f={(i, t, o) => { if (slembi(i, 1) > DJU.current) return false; const u = (slembi(i, 2) + t * 0.22) % 1; f.d.getPointAt(u, o.position); o.position.x += 0.03 * (slembi(i, 3) - 0.5); o.position.y += 0.03 * (slembi(i, 4) - 0.5); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
      <Agnir n={60} litur="#ff7ad0" ljos={1} r={0.021} f={(i, t, o) => { if (slembi(i, 5) > FRA.current) return false; const u = (slembi(i, 6) + t * 0.14) % 1; f.fr[i % 2].getPointAt(u, o.position); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
      {/* Áreiti: flest stöðvast í stúkunni þegar sían virkar */}
      <Agnir n={130} litur="#e4ecf8" ljos={0.6} f={(i, t, o) => { const u = (slembi(i, 7) + t * 0.13) % 1; if (u < 0.5) f.inn[i % 2].getPointAt(u * 2, o.position); else { if (slembi(i, 8) > SI.current) return false; f.ut[i % 3].getPointAt(u * 2 - 1, o.position) } o.position.x += 0.05 * (slembi(i, 9) - 0.5); o.position.y += 0.05 * (slembi(i, 10) - 0.5); o.rotation.set(t * 2 + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }}><tetrahedronGeometry args={[0.028, 0]} /></Agnir>
      <Merki position={[0.16, 7.1, -0.02]} hlid={sima ? 0 : 130} texti={a.merki} flokkur={sima ? 'fremst' : stig || s ? 'lina fremst' : 'lina'} />{!sima && <Merki position={[0.26, 7.4, 0.68]} hlid={-60} texti="Framheili" flokkur="lina daufur" />}
    </group></group>
    <group position={[0, -1.5, 0.3]} scale={0.42}>
      <Mot x={-3.2} m={FRA} b={blF} k={20} a="#7fa6d8" c="#34507c" /><Mot x={3.2} m={DJU} b={BL} k={40} a="#d88ab8" c="#7a3560" />
      <Merki position={[-3.2, 0.1, 1.2]} hlid={sima ? 0 : -100} texti={a.fr < 0.45 ? 'Framheili: of lítið dópamín' : 'Framheili'} flokkur={sima ? 'daufur' : a.fr < 0.3 ? 'lina' : 'lina daufur'} /><Merki position={[3.2, sima ? 4 : 0.1, 1.2]} hlid={sima ? 0 : 100} texti={a.bl ? 'Lyfið lokar viðtökum' : a.dj > 0.7 ? 'Djúpt: of mikið dópamín' : 'Djúpt í heilanum'} flokkur={sima ? '' : a.dj > 0.7 ? 'lina fremst' : 'lina daufur'} />
    </group>
  </group>
}
