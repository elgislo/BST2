import { Suspense, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Slanga, mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { KU, Kupa } from '../beinvoxtur/Kupa'
import { efni } from '../sameiginlegt/Eintok'
import { V, type P3 } from '../sameiginlegt/form'
import { grindefni, hlid } from '../sameiginlegt/grindefni'
import { Perlur } from '../sameiginlegt/Perlur'

/** Mjaðmagrindin. kyn 0 karl – 1 kona. sitja, brot: rofar. faeding 0–1 er staða höfuðsins, -1 ef það er ekki sýnt. horn er skambogahornið í gráðum. */
export const MJ = { kyn: 0, sitja: 0, brot: 0, faeding: -1, horn: 0, bil: 0 }
// Formbreytingin er sama fallið í GLSL og JS svo mælingar og bein fylgist að.
export const FALL = 'uniform float uK;vec3 mFo(vec3 p){float s=sign(p.x),a=min(abs(p.x)/.45,1.),h=smoothstep(1.3,.85,p.z),n=smoothstep(1.12,.55,p.z)*smoothstep(-1.95,-2.3,p.y);p.x+=s*uK*(.065*a*h+.165*n*smoothstep(.02,.12,abs(p.x)));if(p.y>-1.2)p.y=-1.2+(p.y+1.2)*(1.-.07*uK);if(abs(p.x)<.7)p.z-=uK*.06*smoothstep(-1.5,-.8,p.y)*(1.-smoothstep(.45,.7,abs(p.x)));p.z-=uK*.05*smoothstep(-1.7,-2.2,p.y)*(1.-smoothstep(.2,.45,p.z));return p;}'
const st = THREE.MathUtils.smoothstep
export function fo(p: THREE.Vector3, k: number) {
  const s = Math.sign(p.x), a = Math.min(Math.abs(p.x) / 0.45, 1), h = 1 - st(p.z, 0.85, 1.3), n = (1 - st(p.z, 0.55, 1.12)) * (1 - st(p.y, -2.3, -1.95))
  p.x += s * k * (0.065 * a * h + 0.165 * n * st(Math.abs(p.x), 0.02, 0.12)); if (p.y > -1.2) p.y = -1.2 + (p.y + 1.2) * (1 - 0.07 * k)
  if (Math.abs(p.x) < 0.7) p.z -= k * 0.06 * st(p.y, -1.5, -0.8) * (1 - st(Math.abs(p.x), 0.45, 0.7)); p.z -= k * 0.05 * (1 - st(p.y, -2.2, -1.7)) * (1 - st(p.z, 0.2, 0.45)); return p
}
const LK: P3 = [0.87, -1.72, 0.78], SI: P3 = [0.5, -1.12, 0.36]
/** Efra opið: geislar frá miðju í fleti sem fer um spjaldbrún og efri brún lífbeinssambryskju. */
export function efraOp(H: Record<string, THREE.Mesh>) {
  const A = V(0, -0.98, 0.72), B = V(0, -1.96, 1.24), c = A.clone().lerp(B, 0.5), u = A.clone().sub(B).normalize(), x = V(1, 0, 0), L = ['mjodmV', 'mjodmH', 'spjald'].map((n) => H[n].geometry), P: THREE.Vector3[] = []
  // Barmurinn er þrengsti staðurinn í hverja átt, lítið eitt ofan eða neðan við flötinn.
  const nm = u.clone().cross(x).normalize(), o = V(0, 0, 0)
  // Geislarnir í hverri hæð liggja allir í sama fleti. Beinin eru því skorin með fletinum einu sinni og aðeins leitað í skurðinum.
  const skurdir: { o: THREE.Vector3; s: number[] }[] = [], D = [0, 0, 0], q = [V(0, 0, 0), V(0, 0, 0), V(0, 0, 0)]
  for (let h = -0.42; h <= 0.18; h += 0.05) skurdir.push({ o: o.copy(c).addScaledVector(nm, nm.y > 0 ? h : -h).clone(), s: [] })
  for (const g of L) {
    const p = g.attributes.position as THREE.BufferAttribute, ix = g.index, n = ix ? ix.count : p.count
    for (let t = 0; t + 2 < n; t += 3) {
      for (let j = 0; j < 3; j++) q[j].fromBufferAttribute(p, ix ? ix.getX(t + j) : t + j)
      for (const k of skurdir) {
        for (let j = 0; j < 3; j++) D[j] = (q[j].x - k.o.x) * nm.x + (q[j].y - k.o.y) * nm.y + (q[j].z - k.o.z) * nm.z
        if ((D[0] > 0 && D[1] > 0 && D[2] > 0) || (D[0] < 0 && D[1] < 0 && D[2] < 0)) continue
        const S: number[] = []
        for (let j = 0; j < 3 && S.length < 4; j++) { const e = (j + 1) % 3; if (D[j] > 0 === D[e] > 0) continue; o.lerpVectors(q[j], q[e], D[j] / (D[j] - D[e])).sub(k.o); S.push(o.dot(u), o.dot(x)) }
        if (S.length === 4) k.s.push(...S)
      }
    }
  }
  for (let i = 0; i < 72; i++) {
    const f = (i / 72) * Math.PI * 2, d = u.clone().multiplyScalar(Math.cos(f)).addScaledVector(x, Math.sin(f)); let b: THREE.Vector3 | null = null, br = 9
    const du = Math.cos(f), dx = Math.sin(f)
    for (const k of skurdir) for (let j = 0; j < k.s.length; j += 4) {
      const pu = k.s[j], px = k.s[j + 1], eu = k.s[j + 2] - pu, ex = k.s[j + 3] - px, n = du * ex - dx * eu; if (!n) continue
      const t = (pu * ex - px * eu) / n, s = (pu * dx - px * du) / n
      if (t >= 0 && s >= 0 && s <= 1 && t < br) { br = t; b = k.o.clone().addScaledVector(d, t - 0.015) }
    }
    P.push(b ?? c.clone().addScaledVector(d, 0.55))
  }
  for (let k = 0; k < 6; k++) { const Q = P.map((p) => p.clone()); P.forEach((p, i) => p.multiplyScalar(2).add(Q[(i + 71) % 72]).add(Q[(i + 1) % 72]).multiplyScalar(0.25)) }
  return { P, c }
}
export function Mjodm() {
  const { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { scene } = useLikanskra('./models/stod-heim.glb')
  const laeri = useMemo(() => { let g!: THREE.BufferGeometry; scene.traverse((x) => { if (x.name === 'laerleggir') g = (x as THREE.Mesh).geometry }); return [hlid(g, 1), hlid(g, -1)] }, [scene])
  const uK = useMemo(() => ({ value: 0 }), [])
  const E = useMemo(() => { const m = (litur: string) => grindefni({ litur, haus: FALL, hnutar: 'transformed=mFo(transformed);', u: { uK }, lykill: 'mjodm' }); return { mj: m('#c6a873'), sp: m('#b58a62'), li: grindefni({ litur: '#a08f78' }), th: efni('#4f86a0'), lae: grindefni({ litur: '#8f8474' }), hring: new THREE.MeshBasicMaterial({ color: new THREE.Color('#7fe0ff'), depthTest: false, transparent: true, opacity: 0.9 }), bogi: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffd15a').multiplyScalar(1.1), depthTest: false, transparent: true, opacity: 0.95 }), brot: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff4a2a').multiplyScalar(1.6), depthTest: false, transparent: true, opacity: 0 }) } }, [uK])
  const hringur = useMemo(() => efraOp(H), [H])
  const S = useMemo(() => ({ h: new Slanga(75, 7), b: new Slanga(41, 7) }), []), gV = useRef<THREE.Group>(null), lG = useRef<(THREE.Group | null)[]>([]), bl = useRef<(THREE.Mesh | null)[]>([]), hof = useRef<THREE.Group>(null), hop = useRef<THREE.Group>(null), brj = useRef<THREE.Mesh>(null), v = useMemo(() => V(0, 0, 0), []), w = useMemo(() => V(0, 0, 0), [])
  const c = useRef({ k: 0, si: 0, br: 0, f: 0, fs: 0, t: 0 })
  const leidir = useMemo(() => [1, -1].map((s) => Array.from({ length: 7 }, () => V(0, 0, 0)).map((p) => { p.x = s; return p })), [])
  const leidF = useMemo(() => new THREE.CatmullRomCurve3([V(0, -0.05, 1.35), V(0, -0.95, 1.02), V(0, -1.55, 0.92), V(0, -2.05, 0.8), V(0, -2.62, 0.98), V(0, -3.2, 1.6)]), [])
  const bogaP = useMemo(() => [V(0.31, -2.44, 0.6), V(0, -2.17, 1.12), V(-0.31, -2.44, 0.6)], [])
  useMemo(() => { KU.a = 0.3; KU.mot = 0 }, [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), q = 1 - Math.exp(-dt * 5), o = c.current; o.t += dt
    o.k += (MJ.kyn - o.k) * q; o.si += (MJ.sitja - o.si) * q; o.br += (MJ.brot - o.br) * q; o.f += (Math.max(0, MJ.faeding) - o.f) * q; o.fs += ((MJ.faeding >= 0 ? 1 : 0) - o.fs) * q; uK.value = o.k
    // Hringurinn opnast um spjaldliðinn aftast: brot á einum stað kallar á annað.
    gV.current!.position.set(SI[0], 0, SI[2] - 0.1); gV.current!.rotation.y = 0.24 * o.br; gV.current!.position.x += 0.05 * o.br
    lG.current.forEach((g, i) => { const s = i ? -1 : 1; v.set(LK[0] * s, LK[1], LK[2]); fo(v, o.k); g!.position.copy(v); g!.rotation.x = -1.45 * o.si; if (!i) { g!.position.x += 0.17 * o.br; g!.position.z -= 0.1 * o.br } g!.visible = o.fs < 0.5 })
    ;[0, 1, 2].forEach((i) => { const m = bl.current[i]!; if (i === 0) m.position.set(0.09 * o.br, -2.07, 1.2); else if (i === 1) m.position.set(SI[0], SI[1], SI[2] + 0.1); m.visible = o.br > 0.1 && i < 2; m.scale.setScalar(0.085 + 0.025 * Math.sin(o.t * 7)) }); E.brot.opacity = 0.6 * o.br
    brj.current!.position.set(0.04 * o.br, -2.05, 1.17); brj.current!.scale.set(0.035 + 0.05 * o.br, 0.19, 0.075)
    for (let i = 0; i < 75; i++) { v.copy(hringur.P[i % 72]); fo(v, o.k); v.toArray(S.h.p, i * 3) } S.h.uppfaera(0.016)
    // Skambogahornið er mælt á þremur kennileitum.
    const [a, b, d] = bogaP.map((p) => fo(p.clone(), o.k)); MJ.horn = Math.round(a.clone().sub(b).angleTo(d.clone().sub(b)) * 57.3)
    for (let i = 0; i < 41; i++) { const u = i / 40; (u < 0.5 ? v.copy(a).lerp(b, u * 2) : v.copy(b).lerp(d, u * 2 - 1)).toArray(S.b.p, i * 3) } S.b.uppfaera(0.02); E.bogi.opacity = 0.95 * (1 - o.fs) * (1 - o.si) * (1 - o.br); E.hring.opacity = 0.35 + 0.6 * Math.max(o.fs, 0.4)
    leidir.forEach((L, i) => {
      const s = i ? -1 : 1, hj: P3[] = [[0.02, -0.3, 0.78], [0.04, -0.92, 0.62], [0.24, -1.06, 0.48], [0.52, -1.14, 0.42], [0.74, -1.36, 0.62], [LK[0], LK[1] - 0.02, LK[2]], [0.95, -2.5, 0.75]], sj: P3[] = [[0.02, -0.3, 0.78], [0.04, -0.92, 0.62], [0.24, -1.06, 0.48], [0.52, -1.14, 0.42], [0.62, -1.45, 0.55], [0.58, -1.95, 0.6], [0.5, -2.44, 0.55]]
      L.forEach((p, j) => { p.set(s * (hj[j][0] + (sj[j][0] - hj[j][0]) * o.si), hj[j][1] + (sj[j][1] - hj[j][1]) * o.si, hj[j][2] + (sj[j][2] - hj[j][2]) * o.si); fo(p, o.k); if (!i && j > 3) p.x += 0.15 * o.br })
    })
    const g = hof.current!; g.visible = o.fs > 0.05; leidF.getPoint(o.f, v); leidF.getTangent(o.f, w); g.position.copy(v); g.scale.setScalar(0.94 * o.fs)
    // Höfuðið fer niður með hvirfilinn á undan, snýr til hliðar efst og að spjaldbeini neðst.
    const sn = Math.PI / 2 * (1 - mjuk(0.3, 0.62, o.f)); g.rotation.set(0, 0, 0); g.quaternion.setFromUnitVectors(v.set(0, 1, 0), w.normalize()); g.rotateY(sn)
    KU.a = 0.3; KU.mot = 0.75 * mjuk(0.15, 0.45, o.f) * (1 - mjuk(0.85, 1, o.f))
    let mn = 9; leidF.getPoint(o.f, v); if (Math.abs(o.f - 0.3) < 0.16) for (const i of [0, 9, 18, 27, 36, 45, 54, 63]) { w.copy(hringur.P[i]); fo(w, o.k); mn = Math.min(mn, w.distanceTo(hringur.c)) } MJ.bil = mn
    hop.current!.rotation.x += ((o.fs > 0.5 ? 0.62 : 0.08) - hop.current!.rotation.x) * q
  })
  const syna = (f: () => boolean) => (e: HTMLElement) => { e.style.opacity = f() ? '1' : '0' }
  return <group ref={hop} position={[0.8, 2.3, 0]} rotation={[0.08, 0, 0]} scale={1.5}>
    <group ref={gV}><group position={[-SI[0], 0, -(SI[2] - 0.1)]}><mesh geometry={H.mjodmV.geometry} material={E.mj} frustumCulled={false} raycast={() => null} /></group></group>
    <mesh geometry={H.mjodmH.geometry} material={E.mj} frustumCulled={false} raycast={() => null} /><mesh geometry={H.spjald.geometry} material={E.sp} frustumCulled={false} raycast={() => null} />
    {['l4', 'l5'].map((n) => <mesh key={n} geometry={H[n].geometry} material={E.li} raycast={() => null} />)}{['d_l4', 'd_l5'].map((n) => <mesh key={n} geometry={H[n].geometry} material={E.th} raycast={() => null} />)}
    <mesh ref={brj} material={E.th}><sphereGeometry args={[1, 20, 14]} /></mesh>
    {laeri.map((g, i) => <group key={i} ref={(e) => { lG.current[i] = e }}><mesh geometry={g} material={E.lae} position={[-(i ? -1 : 1) * LK[0], -1.5 - LK[1], 0.9 - LK[2]]} raycast={() => null} /></group>)}
    <mesh geometry={S.h.geo} material={E.hring} frustumCulled={false} renderOrder={6} raycast={() => null} /><mesh geometry={S.b.geo} material={E.bogi} frustumCulled={false} renderOrder={6} raycast={() => null} />
    {leidir.map((L, i) => <Perlur key={i} leid={L} n={26} r={0.032} hradi={0.2} fasi={i * 0.02} litur="#ff9a3a" magn={() => (1 - c.current.fs) * (i ? 1 : 1 - 0.8 * c.current.br)} />)}
    {[0, 1, 2].map((i) => <mesh key={i} ref={(e) => { bl.current[i] = e }} material={E.brot} renderOrder={7} raycast={() => null}><sphereGeometry args={[1, 20, 14]} /></mesh>)}
    <group ref={hof} visible={false}><group scale={1 / 1.42} rotation={[0, 0.62, 0]}><group rotation={[-0.42, 0, 0]}><Suspense fallback={null}><group position={[-0.75, 0.2, 0]}><Kupa merki={false} /></group></Suspense></group></group></group>
    <Merki position={[0.52, -1.0, 0.45]} texti="Spjaldliður" hlid={150} flokkur="lina" breyta={syna(() => c.current.fs < 0.3)} /><Merki position={[0, -2.05, 1.25]} texti="Klyftasambryskja" hlid={-190} flokkur="lina" breyta={syna(() => c.current.fs < 0.3 && c.current.br < 0.3)} /><Merki position={[0.9, -1.72, 1.05]} texti="Mjaðmarskál" hlid={100} flokkur="lina" breyta={syna(() => c.current.si < 0.3 && c.current.fs < 0.3)} /><Merki position={[0.52, -2.45, 0.6]} texti="Setbeinshnjóskur" hlid={90} flokkur="lina" breyta={syna(() => c.current.si > 0.6 && c.current.fs < 0.3)} /><Merki position={[-0.75, -1.35, 0.8]} texti="Efra grindarop" hlid={-150} flokkur="lina" breyta={syna(() => c.current.fs > 0.5)} />
  </group>
}
