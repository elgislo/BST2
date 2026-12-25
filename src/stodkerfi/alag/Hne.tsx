import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { HNE, um } from '../lidir/beinasafn'
import { efni } from '../sameiginlegt/Eintok'
import type { P3 } from '../sameiginlegt/form'
import { brjoskbein, merkjaBrjosk } from '../sameiginlegt/grindefni'
import { Knippi } from '../sameiginlegt/Knippi'

export type Band = 'fremra' | 'aftara' | 'innra' | 'ytra'
/** Vinstra hné. beygja 0–1 (0–110°), ytt: tog fram (+) eða aftur (-), hlid: hnéð inn (+) eða út (-). spenna er mæld í hverju bandi. */
export const KN = { beygja: 0, ytt: 0, hlid: 0, slit: { fremra: 0, aftara: 0, innra: 0, ytra: 0 } as Record<Band, number>, thofi: 0, spenna: { fremra: 0, aftara: 0, innra: 0, ytra: 0 } as Record<Band, number>, skrid: 0, gapir: 0 }
const BIL = 0.075, G = Math.PI / 180, Zz = new THREE.Vector3(0, 0, 1), Xx = new THREE.Vector3(1, 0, 0)
/** Festur: miðja á lærlegg, miðja á sköflungi eða dálki, dreifing á hvorum enda, fjöldi þráða og gildleiki. */
const BOND: Record<Band, { a: P3; b: P3; da: P3; db: P3; n: number; r: number; mid?: P3; m: string; hl: number }> = {
  fremra: { a: [0.86, -6.1, 0.61], b: [0.72, -6.3, 0.93], da: [0.015, 0.045, 0.02], db: [0.04, 0, 0.03], n: 9, r: 0.017, m: 'Fremra krossband', hl: 110 },
  aftara: { a: [0.65, -6.13, 0.8], b: [0.75, -6.36, 0.53], da: [0.01, 0.03, 0.05], db: [0.05, 0.02, 0.01], n: 9, r: 0.018, m: 'Aftara krossband', hl: -110 },
  innra: { a: [0.315, -5.99, 0.72], b: [0.4, -6.86, 0.84], da: [0, 0.02, 0.05], db: [0, 0.03, 0.07], n: 10, r: 0.015, mid: [-0.055, 0, 0.0], m: 'Innra hliðarband', hl: -60 },
  ytra: { a: [1.135, -6.03, 0.74], b: [1.12, -6.45, 0.62], da: [0, 0.012, 0.015], db: [0, 0.01, 0.015], n: 5, r: 0.017, mid: [0.03, 0, 0], m: 'Ytra hliðarband', hl: 60 },
}
/** Hálfmánalaga liðþófi, þykkur yst og þunnur innst. */
function halfmani(t: THREE.BufferGeometry, cx: number, cz: number, rx: number, rz: number, f0: number, f1: number) {
  const N = 40, p: number[] = [], ix: number[] = [], P = t.attributes.position, h = (x: number, z: number) => { let m = -9, d = 9; for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y < -6.6) continue; const e = Math.hypot(P.getX(i) - x, P.getZ(i) - z); if (e < 0.05) m = Math.max(m, y); else if (m < -8 && e < d) d = e } return m < -8 ? -6.4 : m }
  // Hæðin undir þófanum er jöfnuð svo yfirborðið verði slétt.
  const jafna = (f: (c: number, s: number) => number) => { let L = Array.from({ length: N + 1 }, (_, i) => { const a = f0 + ((f1 - f0) * i) / N; return f(Math.cos(a), Math.sin(a)) }); for (let k = 0; k < 8; k++) L = L.map((v, i) => (L[Math.max(0, i - 1)] + 2 * v + L[Math.min(N, i + 1)]) / 4); return L }
  const y = (k: number) => (c: number, s: number) => Math.max(-6.36, h(cx + c * rx * k, cz + s * rz * k)), Yu = jafna((c, s) => Math.min(y(0.95)(c, s), y(0.7)(c, s) + 0.02)), Yi = jafna(y(0.45))
  for (let i = 0; i <= N; i++) {
    const a = f0 + ((f1 - f0) * i) / N, c = Math.cos(a), s = Math.sin(a), e = Math.min(1, Math.min(i, N - i) / 6 + 0.35), yo = Yu[i], yi = Yi[i]
    for (const [k, dy, y0] of [[1.02, 0.005, yo], [1.05, 0.05 * e, yo], [1.0, 0.105 * e, yo], [0.72, 0.055 * e, yo], [0.42, 0.014, yi], [0.42, 0.003, yi]]) p.push(cx + c * rx * k, y0 + dy, cz + s * rz * k)
    if (i < N) for (let k = 0; k < 6; k++) { const u = i * 6 + k, w = i * 6 + ((k + 1) % 6); ix.push(u, w, u + 6, w, w + 6, u + 6) }
  }
  for (let k = 1; k < 5; k++) { ix.push(0, k + 1, k); const o = N * 6; ix.push(o, o + k, o + k + 1) }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g
}
const dreifa = (c: P3, d: P3, n: number, s: number): P3[] => Array.from({ length: n }, (_, i) => c.map((v, k) => v + d[k] * (slembi(i, s + k) * 2 - 1)) as P3)
function Lidband({ b, fem, tib }: { b: Band; fem: (v: THREE.Vector3) => void; tib: (v: THREE.Vector3) => void }) {
  const B = BOND[b], P = useMemo(() => {
    const a = dreifa(B.a, B.da, B.n, 3), t = dreifa(B.b, B.db, B.n, 7), st = (x: P3[], y: P3[], s: number) => x.map((p, i) => p.map((v, k) => v + (y[i][k] - v) * (0.3 + 0.2 * slembi(i, s)) + (slembi(i, s + k + 1) - 0.5) * 0.09 + (k === 1 ? -0.02 : 0)) as P3)
    return { a, t, sa: st(a, t, 11), st: st(t, a, 17) }
  }, [B])
  const heil = useRef<THREE.Group>(null), slit = useRef<THREE.Group>(null)
  useFrame(() => { heil.current!.visible = !KN.slit[b]; slit.current!.visible = !!KN.slit[b] })
  const x = { r: B.r, litur: '#cbbd9c', virkur: '#ff5230', bunga: 0.2, sin: 0 }
  return <><group ref={heil}><Knippi fra={P.a} til={P.t} mid={B.mid} fA={fem} fB={tib} virkni={() => Math.max(0, KN.spenna[b] - 0.25) * 1.3} {...x} /></group>
    <group ref={slit}><Knippi fra={P.a} til={P.sa} fA={fem} fB={fem} {...x} litur="#c98a78" r={B.r * 0.85} /><Knippi fra={P.t} til={P.st} fA={tib} fB={tib} {...x} litur="#c98a78" r={B.r * 0.85} /></group></>
}
export function Hne() {
  const { nodes: L } = useLikanskra('./models/stod-leggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const geo = useMemo(() => {
    const f = merkjaBrjosk(L.laerleggur.geometry, [L.skoflungur.geometry], 0.17), t = merkjaBrjosk(L.skoflungur.geometry, [L.laerleggur.geometry], 0.09)
    // Hve mikið lærleggurinn þarf að lyftast og færast svo hnúarnir hvíli alltaf á sköflungnum.
    const P = L.laerleggur.geometry.attributes.position, pt: [number, number][] = []; for (let i = 0; i < P.count; i++) { const x = P.getX(i); if (P.getY(i) < -5.75 && ((x > 0.42 && x < 0.62) || (x > 0.88 && x < 1.08))) pt.push([P.getY(i) - HNE[1], P.getZ(i) - HNE[2]]) }
    const tafla = Array.from({ length: 23 }, (_, k) => { const a = -k * 5 * G, c = Math.cos(a), s = Math.sin(a); let m = 9; for (const [y, z] of pt) m = Math.min(m, y * c - z * s); let zz = 0, n = 0; for (const [y, z] of pt) if (y * c - z * s < m + 0.012) { zz += y * s + z * c; n++ } return [-6.295 - (HNE[1] + m), 0.7 - (HNE[2] + zz / n) - 0.0012 * k * 5 * 0.6] })
    return { f, t, d: L.dalkur.geometry, tafla, im1: halfmani(L.skoflungur.geometry, 0.55, 0.74, 0.215, 0.235, 0.95, 3.35), im2: halfmani(L.skoflungur.geometry, 0.55, 0.74, 0.215, 0.235, 3.35, 5.35), ym: halfmani(L.skoflungur.geometry, 0.965, 0.74, 0.185, 0.195, -2.55, 2.55) }
  }, [L])
  const E = useMemo(() => ({ f: brjoskbein('#c4ad82', { gegn: 0.5, lykill: 'g' }), t: brjoskbein('#c4ad82'), thofi: efni('#4f8f88', { roughness: 0.3, side: THREE.DoubleSide }), or: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb14a').multiplyScalar(1.2) }) }), [])
  const fe = useRef<THREE.Group>(null), ti = useRef<THREE.Group>(null), im = useRef<THREE.Mesh>(null), iA = useRef<THREE.Mesh>(null), ym = useRef<THREE.Mesh>(null), or = useRef<THREE.Group>(null), oh = useRef<THREE.Group>(null), s = useRef({ b: 0, y: 0, h: 0, th: 0 }), q = useMemo(() => new THREE.Quaternion(), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * 8), c = s.current, S = KN.slit; c.b += (KN.beygja - c.b) * k; c.th += (KN.thofi - c.th) * k
    // Hve langt sköflungurinn skríður og liðurinn gapir ræðst af böndunum sem eru heil.
    const y = KN.ytt > 0 ? KN.ytt * (S.fremra ? 0.13 + 0.05 * S.innra : 0.018) : KN.ytt * (S.aftara ? 0.15 : 0.018), h = KN.hlid > 0 ? KN.hlid * (S.innra ? 11 + 7 * S.fremra : 1.4) : KN.hlid * (S.ytra ? 11 : 1.4)
    c.y += (y - c.y) * k; c.h += (h - c.h) * k; KN.skrid = c.y * 100; KN.gapir = c.h
    const i = Math.min(21.99, c.b * 22), j = Math.floor(i), u = i - j, [y0, z0] = geo.tafla[j], [y1, z1] = geo.tafla[j + 1]
    um(fe.current!, HNE, q.setFromAxisAngle(Xx, -c.b * 110 * G)); fe.current!.position.y += y0 + (y1 - y0) * u; fe.current!.position.z += z0 + (z1 - z0) * u; fe.current!.updateMatrix()
    um(ti.current!, c.h > 0 ? [0.98, -6.3, 0.74] : [0.5, -6.3, 0.74], q.setFromAxisAngle(Zz, c.h * G)); ti.current!.position.y -= BIL; ti.current!.position.z += c.y; ti.current!.updateMatrix()
    const r = 1 - Math.min(1, c.b * 1.2), T = KN.spenna, cl = (x: number) => Math.min(1, Math.max(0, x)), fr = Math.max(0, KN.ytt), af = Math.max(0, -KN.ytt), inn = Math.max(0, KN.hlid), ut = Math.max(0, -KN.hlid)
    T.fremra = S.fremra ? 0 : cl(0.12 + 0.28 * r + fr * (0.6 + 0.2 * r) + inn * (S.innra ? 0.6 : 0.1)); T.aftara = S.aftara ? 0 : cl(0.1 + 0.34 * Math.sin(Math.PI * Math.min(1, c.b * 0.62)) + af * 0.75); T.innra = S.innra ? 0 : cl(0.1 + 0.28 * r + inn * 0.75 + fr * (S.fremra ? 0.4 : 0.05)); T.ytra = S.ytra ? 0 : cl(0.1 + 0.28 * r + ut * 0.75)
    // Liðþófarnir elta hnúana aftur á bak. Sá ytri er laus frá liðpokanum og fer lengra.
    iA.current!.position.z = -0.018 * c.b; im.current!.position.set(0.05 * c.th, 0.012 * c.th, -0.018 * c.b - 0.075 * c.th); im.current!.rotation.y = 0.12 * c.th; ym.current!.position.z = -0.055 * c.b
    const o = or.current!; o.visible = Math.abs(KN.ytt) > 0.04; o.position.set(0.75, -6.75, KN.ytt > 0 ? 1.2 + c.y : 0.3 + c.y); o.rotation.x = KN.ytt > 0 ? Math.PI / 2 : -Math.PI / 2; o.scale.set(1, 0.3 + 0.7 * Math.abs(KN.ytt), 1)
    const p = oh.current!; p.visible = Math.abs(KN.hlid) > 0.04; p.position.set(KN.hlid > 0 ? 1.62 : -0.18, -6.15, 0.74); p.rotation.z = KN.hlid > 0 ? Math.PI / 2 : -Math.PI / 2; p.scale.set(1, 0.3 + 0.55 * Math.abs(KN.hlid), 1)
  })
  const fem = (v: THREE.Vector3) => { v.applyMatrix4(fe.current!.matrix) }, tib = (v: THREE.Vector3) => { v.applyMatrix4(ti.current!.matrix) }
  const Or = () => <><mesh material={E.or} position={[0, 0.16, 0]} raycast={() => null}><cylinderGeometry args={[0.014, 0.014, 0.32, 10]} /></mesh><mesh material={E.or} position={[0, 0.37, 0]} raycast={() => null}><coneGeometry args={[0.04, 0.1, 16]} /></mesh></>
  return <group position={[0.95, 0.25, 0]} rotation={[0.2, -0.32, 0]} scale={3.3}><group position={[-0.74, 6.32, -0.74]}>
    <group ref={fe}><mesh geometry={geo.f} material={E.f} raycast={() => null} renderOrder={3} /></group>
    <group ref={ti}><mesh geometry={geo.t} material={E.t} raycast={() => null} /><mesh geometry={geo.d} material={E.t} raycast={() => null} /><mesh ref={iA} geometry={geo.im2} material={E.thofi} raycast={() => null} /><mesh ref={im} geometry={geo.im1} material={E.thofi} raycast={() => null} /><mesh ref={ym} geometry={geo.ym} material={E.thofi} raycast={() => null} /></group>
    {(Object.keys(BOND) as Band[]).map((b) => <Lidband key={b} b={b} fem={fem} tib={tib} />)}<group ref={or}>{Or()}</group><group ref={oh}>{Or()}</group>
    <Merki position={[0.8, -6.14, 0.78]} texti="Fremra krossband" flokkur="lina" hlid={210} breyta={(e) => { e.style.opacity = KN.beygja > 0.3 && innerWidth > 760 ? '1' : '0' }} /><Merki position={[0.36, -6.6, 0.85]} texti="Innra hliðarband" flokkur="lina" hlid={-60} /><Merki position={[1.13, -6.34, 0.68]} texti="Ytra hliðarband" flokkur="lina" hlid={60} /><Merki position={[0.36, -6.36, 0.8]} texti="Liðþófi" flokkur="lina" hlid={-110} breyta={(e) => { e.style.opacity = innerWidth > 760 ? '1' : '0' }} />
  </group></group>
}
