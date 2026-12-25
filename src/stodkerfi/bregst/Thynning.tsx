import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import GR from '../beinagrind/grind.json'
import type { P3 } from '../sameiginlegt/form'
import { grindefni, sameina } from '../sameiginlegt/grindefni'
import { svampefni } from '../sameiginlegt/svampefni'

/** Beinþynning. massi er það sem er eftir af frauðbeini, lyfta telur lyftur, brot er fjöldi samfallinna liða og cm er hæðartapið sem senan mælir. */
export const BT = { massi: 1, lyfta: 0, brot: 0, alag: 0, cm: 0, i: false }
export const heillHryggur = () => Object.assign(BT, { brot: 0, alag: 0, cm: 0, i: false })
/** Hvað eitt átak reynir mikið á liðbolinn miðað við styrk hans. Yfir 1 gefur hann sig. */
export const reynir = () => 0.52 / Math.pow(BT.massi, 1.7)
const HEITI = ['c1', 'c2', 'c3', 'c4', 'c5', 'c6', 'c7', ...Array.from({ length: 12 }, (_, i) => `t${i + 1}`), 'l1', 'l2', 'l3', 'l4', 'l5'], N = 24
const J: P3[] = [...[...GR.thofar].reverse().map((p) => [0, p[1], p[2]] as P3), [0, 4.62, 0.72], [0, 4.8, 0.72]]
/** Liðir sem falla saman, í röð, og hve mikið þeir fleygast í radíönum. 0 er L5, 5 er T12. */
const FALL: [number, number][] = [[5, 0.24], [10, 0.27], [9, 0.2], [4, 0.2], [11, 0.2]]
export const FLEST = FALL.length
const HNUTAR = '{float h=clamp((transformed.y-uJ.y)/uH,-.1,1.15),f=max(0.,transformed.z-uJ.z+.17);transformed.y-=h*uW*f;transformed.z+=uW*.5*h*max(0.,1.-h)*smoothstep(.05,.3,f)*.6;}'
const simi = matchMedia('(max-width: 760px)').matches
export function Thynning() {
  const { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: K } = useLikanskra('./models/stod-kupa.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => ({ l: Array.from({ length: N }, (_, k) => H[HEITI[N - 1 - k]].geometry), d: Array.from({ length: 23 }, (_, k) => H['d_' + HEITI[N - 1 - k]].geometry), kupa: sameina(Object.values(K).filter((m) => m.isMesh).map((m) => m.geometry)), mj: sameina([H.mjodmV.geometry, H.mjodmH.geometry]) }), [H, K])
  const E = useMemo(() => ({
    l: Array.from({ length: N }, (_, k) => { const m = grindefni({ litur: k > 16 ? '#b7a78c' : k > 4 ? '#c8ae7e' : '#c49a68', haus: 'uniform vec3 uJ;uniform float uH,uW;', hnutar: HNUTAR, u: { uJ: { value: new THREE.Vector3(...J[k]) }, uH: { value: J[k + 1][1] - J[k][1] }, uW: { value: 0 } }, lykill: 'fleygur' }); m.userData.u.gL.value.set('#ff4a2a'); return m }),
    d: grindefni({ litur: '#5f8fa8' }), sp: grindefni({ litur: '#a88a76' }), kupa: grindefni({ litur: '#bda985' }), mj: grindefni({ litur: '#a08f78', gegn: 0.35, lykill: 'g' }),
  }), [])
  const sv = useMemo(() => { const m = svampefni(7.6, 1.15); m.userData.u.sM.value = 0.55; return m }, []), kjarni = useMemo(() => new THREE.CylinderGeometry(1, 1, 2.1, 64, 1), [])
  const ref = useRef<(THREE.Group | null)[]>([]), rD = useRef<(THREE.Mesh | null)[]>([]), kup = useRef<THREE.Group>(null), bl = useRef<THREE.Group>(null), P = useMemo(() => Array.from({ length: N + 1 }, () => new THREE.Vector3()), []), q = useMemo(() => new THREE.Quaternion(), []), v = useMemo(() => new THREE.Vector3(), []), X = useMemo(() => new THREE.Vector3(1, 0, 0), [])
  const s = useRef({ m: BT.massi, n: BT.lyfta, t: 9, w: new Float32Array(N), gl: 0, sidast: -1, h: 0 })
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), c = s.current, k = 1 - Math.exp(-dt * 4)
    c.m += (BT.massi - c.m) * k
    if (BT.lyfta !== c.n) { c.n = BT.lyfta; c.t = 0; BT.i = true }
    const fyrr = c.t; c.t += dt; const beygja = c.t < 1.9 ? Math.sin((c.t / 1.9) * Math.PI) : 0; BT.alag = beygja; if (c.t >= 1.9) BT.i = false
    // Liðbolurinn gefur sig neðst í beygjunni ef álagið er meira en frauðbeinið þolir.
    if (fyrr < 0.95 && c.t >= 0.95 && reynir() > 1 && BT.brot < FLEST) { c.sidast = FALL[BT.brot][0]; BT.brot++; c.gl = 1 }
    c.gl *= Math.exp(-dt * 0.9)
    const lydur = Math.min(1.2, reynir())
    let a = 0; P[0].set(0, J[0][1], J[0][2])
    for (let i = 0; i < N; i++) {
      const j = FALL.findIndex(([x]) => x === i), mw = j >= 0 && j < BT.brot ? FALL[j][1] : 0; c.w[i] += (mw - c.w[i]) * (1 - Math.exp(-dt * 9)); const w = c.w[i]
      a += (beygja * 0.62 * (i < 7 ? 1 : 0.35)) / 13 - (i < 4 ? c.w[5] + c.w[4] + c.w[9] + c.w[10] + c.w[11] : 0) * 0.055
      const g = ref.current[i]!, u = E.l[i].userData.u; q.setFromAxisAngle(X, a); g.quaternion.copy(q); g.position.set(-J[i][0], -J[i][1], -J[i][2]).applyQuaternion(q).add(P[i]); u.uW.value = w
      u.gM.value = Math.max(i > 2 && i < 13 ? beygja * lydur * 0.55 * (1 - Math.abs(i - 6.5) / 9) : 0, i === c.sidast ? c.gl : 0, Math.min(0.75, w * 3))
      if (i < 23) { const d = rD.current[i]!; d.quaternion.copy(q); d.position.copy(g.position) }
      const f = Math.max(0, J[i + 1][2] - J[i][2] + 0.17); v.set(0, J[i + 1][1] - J[i][1] - w * f, J[i + 1][2] - J[i][2]).applyQuaternion(q); P[i + 1].copy(P[i]).add(v)
      // Bakið reynir að rétta sig við fyrir ofan og neðan samfallna liðinn.
      a += w * 0.82
    }
    const kh = kup.current!; q.setFromAxisAngle(X, a * 0.35); kh.quaternion.copy(q); kh.position.set(0, -J[24][1] + 5.4, -J[24][2] + 0.8).applyQuaternion(q).add(P[24])
    if (!c.h && beygja === 0 && !BT.brot) c.h = P[24].y
    if (beygja < 0.02 && c.h) BT.cm = Math.max(0, (c.h - P[24].y) * 10)
    const u = sv.userData.u, m = 1 - c.m; u.sW.value = 0.48 - 0.3 * m; u.sA.value = 0.8 * m; u.sG.value = 1; bl.current!.rotation.y += dt * 0.12
  })
  return <>
    <group position={simi ? [-0.9, -1, 0] : [-1.0, -1.15, 0]} rotation={[0, 1.2, 0]} scale={0.66}>
      {G.l.map((g, k) => <group key={k} ref={(e) => { ref.current[k] = e }}><mesh geometry={g} material={E.l[k]} raycast={() => null} frustumCulled={false} /></group>)}
      {G.d.map((g, k) => <mesh key={k} ref={(e) => { rD.current[k] = e }} geometry={g} material={E.d} raycast={() => null} frustumCulled={false} />)}
      <mesh geometry={H.spjald.geometry} material={E.sp} raycast={() => null} /><mesh geometry={G.mj} material={E.mj} raycast={() => null} renderOrder={2} />
      <group ref={kup}><mesh geometry={G.kupa} material={E.kupa} raycast={() => null} /></group>
    </group>
    <group position={simi ? [1.8, -0.65, 0.4] : [2.6, -0.95, 0.4]} rotation={[0.2, 0, 0.06]} scale={simi ? 0.72 : 0.92}><group ref={bl}><mesh geometry={kjarni} material={sv} raycast={() => null} /></group><Merki position={[0, -1.42, 0]} texti="Frauðbein úr hrygglið" /></group>
    <Merki position={[-0.85, -0.42, 0.4]} hlid={70} flokkur="lina" texti="Samfallinn liður" breyta={(e) => { e.style.opacity = BT.brot > 0 && !BT.i && mjuk(0, 1, BT.brot) > 0.5 ? '1' : '0' }} />
  </>
}
