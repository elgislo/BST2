import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { glerefni, mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { V, pipa } from '../sameiginlegt/form'
import { grindefni, sameina } from '../sameiginlegt/grindefni'

/** Öndun. inn: 0–1 ef notandinn heldur sjálfur, annars -1. hlutur: hvaða hreyfing er á. dypt og breidd eru aukning í hlutfalli við fulla innöndun. */
export const OND = { inn: -1, hlutur: 'allt' as 'allt' | 'pumpa' | 'fata', b: 0, dypt: 0, breidd: 0 }
const KARF = 'attribute float aW;uniform mat4 uA;uniform mat4 uB;', KARH = 'transformed=mix((uA*vec4(position,1.)).xyz,(uB*vec4(position,1.)).xyz,aW);'
const LITIR = { sonn: '#c79a4c', oekta: '#b8643f', laus: '#8f4f6c' }
// Snúningur hvers rifs í radíönum: um liðina við hrygginn (dæluskaft) og um línuna milli endanna (fötuhald). Í útöndun hanga rifin neðar en í líkaninu.
const PU = (n: number) => (n === 1 ? 0.15 : n < 7 ? 0.25 : n < 11 ? 0.13 : 0.05), FA = (n: number) => [0.06, 0.1, 0.3, 0.42, 0.5, 0.5, 0.5, 0.5, 0.45, 0.3, 0.1, 0.05][n - 1]
interface Bein { n: number; haus: THREE.Vector3; as: THREE.Vector3; ax2: THREE.Vector3 }
const q1 = new THREE.Quaternion(), q2 = new THREE.Quaternion(), v1 = new THREE.Vector3(), ein = new THREE.Vector3(1, 1, 1)
const stada = (r: Bein, pu: number, fa: number, M: THREE.Matrix4) => { q1.setFromAxisAngle(r.as, PU(r.n) * pu).multiply(q2.setFromAxisAngle(r.ax2, FA(r.n) * (fa - 0.6))); v1.copy(r.haus).negate().applyQuaternion(q1).add(r.haus); return M.compose(v1, q1, ein) }
export function Rif() {
  const { nodes: R } = useLikanskra('./models/stod-rif.glb') as unknown as { nodes: Record<string, THREE.Mesh> }, { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const D = useMemo(() => {
    const medal = (g: THREE.BufferGeometry, f: (x: number, y: number, z: number) => number, hlf = 0.02) => { const p = g.attributes.position, L = Array.from({ length: p.count }, (_, i) => ({ i, s: f(p.getX(i), p.getY(i), p.getZ(i)) })).sort((a, b) => b.s - a.s).slice(0, Math.max(6, Math.floor(p.count * hlf))), o = V(0, 0, 0); L.forEach(({ i }) => o.add(V(p.getX(i), p.getY(i), p.getZ(i)))); return o.multiplyScalar(1 / L.length) }
    const rif = ([1, -1] as const).flatMap((s) => Array.from({ length: 12 }, (_, i) => {
      const n = i + 1, g = R[`r${n}${s > 0 ? 'V' : 'H'}`].geometry, haus = medal(g, (x) => -x * s, 0.012), aft = medal(g, (_x, _y, z) => -z, 0.012), tip = medal(g, n < 11 ? (x, y, z) => z - 0.75 * y - (n < 7 ? 0.35 : 0) * x * s : (x, y) => x * s - y, 0.02)
      const as = aft.clone().sub(haus).normalize(), prof = tip.clone().sub(haus).applyAxisAngle(as, 0.05).add(haus); if (prof.y < tip.y) as.negate()
      const ax2 = tip.clone().sub(haus).normalize(), m = medal(g, (x) => x * s, 0.02), pr2 = m.clone().sub(haus).applyAxisAngle(ax2, 0.05).add(haus); if (pr2.y < m.y) ax2.negate()
      return { n, s, g, haus, tip, as, ax2, m, M: new THREE.Matrix4() }
    }))
    const k17 = rif.filter((r) => r.n <= 7).map((r) => {
      const g = R[`k${r.n}${r.s > 0 ? 'V' : 'H'}`].geometry.clone(), p = g.attributes.position, inni = medal(g, (x) => -x * r.s, 0.02), d = inni.clone().sub(r.tip), W = new Float32Array(p.count)
      for (let i = 0; i < p.count; i++) { const u = V(p.getX(i), p.getY(i), p.getZ(i)).sub(r.tip).dot(d) / d.lengthSq(), ux = (Math.abs(r.tip.x) - Math.abs(p.getX(i))) / (Math.abs(r.tip.x) - Math.abs(inni.x)); W[i] = Math.min(1, Math.max(0, 0.35 * u + 0.65 * ux)) }
      g.setAttribute('aW', new THREE.BufferAttribute(W, 1)); return { r, g, a: { value: r.M }, b: { value: new THREE.Matrix4() } }
    })
    // Brjósk 8.–10. rifs festist við brjóskið fyrir ofan. Það vantar í líkanið og er mótað hér.
    const k810 = ([1, -1] as const).flatMap((s) => { let fyrri = V(0.62 * s, 1.16, 1.98), hl = 0.45; return [8, 9, 10].map((n) => { const r = rif.find((x) => x.n === n && x.s === s)!, a = r.tip, b = fyrri.clone(), mid = a.clone().lerp(b, 0.45).add(V(0.02 * s, -0.09, 0.06)), g = pipa([a.clone(), mid, b], 0.058, 26, 10), p = g.attributes.position, W = new Float32Array(p.count), d = b.clone().sub(a); for (let i = 0; i < p.count; i++) W[i] = Math.min(1, Math.max(0, V(p.getX(i), p.getY(i), p.getZ(i)).sub(a).dot(d) / d.lengthSq())); g.setAttribute('aW', new THREE.BufferAttribute(W, 1)); const x = { r, g, a: { value: r.M }, b: { value: new THREE.Matrix4() }, fest: b, hl }; fyrri = mid.clone().lerp(a, 0.25); hl = 1; return x }) })
    return { rif, k17, k810, hryggur: sameina(Array.from({ length: 12 }, (_, i) => H[`t${i + 1}`].geometry)), draugur: sameina([...rif.map((r) => r.g.clone().applyMatrix4(stada(r, 0, 0, new THREE.Matrix4()))), R.bringa.geometry]), x0: V(0, 0, 0).copy(rif[5].m).applyMatrix4(stada(rif[5], 0, 0, new THREE.Matrix4())).x }
  }, [R, H])
  const E = useMemo(() => ({ rif: D.rif.map((r) => { const m = grindefni({ litur: r.n < 8 ? LITIR.sonn : r.n < 11 ? LITIR.oekta : LITIR.laus }); m.userData.u.gL.value.set('#ffd27a'); return m }), brj: [...D.k17, ...D.k810].map((k) => grindefni({ litur: '#6d9db3', haus: KARF, hnutar: KARH, u: { uA: k.a, uB: k.b }, lykill: 'brj' })), bringa: grindefni({ litur: '#c4ad82' }), hr: grindefni({ litur: '#8f8474' }), draugur: glerefni('#9fd0ff', 0.32) }), [D])
  const rR = useRef<(THREE.Mesh | null)[]>([]), br = useRef<THREE.Mesh>(null), s = useRef({ t: 0, b: 0, pu: 1, fa: 1 }), w = useMemo(() => ({ q: new THREE.Quaternion(), v: V(0, 0, 0), u: V(0, 0, 0), m: new THREE.Matrix4(), B: new THREE.Matrix4(), x: V(1, 0, 0) }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), c = s.current, k = 1 - Math.exp(-dt * 6)
    c.t = (c.t + dt / 4.4) % 1; const f = OND.inn >= 0 ? OND.inn : c.t < 0.42 ? mjuk(0, 0.42, c.t) : 1 - mjuk(0.46, 0.92, c.t)
    c.b += (f - c.b) * (1 - Math.exp(-dt * 12)); OND.b = c.b
    c.pu += ((OND.hlutur === 'fata' ? 0 : 1) - c.pu) * k; c.fa += ((OND.hlutur === 'pumpa' ? 0 : 1) - c.fa) * k
    let uy = 0, uz = 0, ny = 0, nz = 0, br2 = 0
    D.rif.forEach((r, i) => {
      const n = r.n; stada(r, c.pu * c.b, c.fa * c.b, r.M)
      rR.current[i]!.matrix.copy(r.M)
      w.u.copy(r.tip).applyMatrix4(r.M).sub(r.tip); if (n === 1 || n === 2) { uy += w.u.y / 4; uz += w.u.z / 4 } if (n === 5 || n === 6) { ny += w.u.y / 4; nz += w.u.z / 4 }
      if (n === 6 && r.s > 0) br2 = w.u.copy(r.m).applyMatrix4(r.M).x - D.x0
      E.rif[i].userData.u.gM.value = OND.hlutur === 'allt' ? 0 : (OND.hlutur === 'pumpa' ? n < 7 : n > 6 && n < 11) ? 0.35 : 0
    })
    // Bringubeinið fylgir endum rifjanna: efri endinn þeim efstu, neðri endinn þeim neðri.
    const fi = -Math.atan2(nz - uz, 1.35); w.q.setFromAxisAngle(w.x, fi); w.v.set(0, -3.05, -1.35).applyQuaternion(w.q); w.v.y += 3.05 + (uy + ny) / 2; w.v.z += 1.35 + uz; w.B.compose(w.v, w.q, w.u.set(1, 1, 1)); br.current!.matrix.copy(w.B)
    D.k17.forEach((x) => x.b.value.copy(w.B))
    D.k810.forEach((x, i) => { const upp = i % 3 ? D.rif[(x.r.s > 0 ? 0 : 12) + x.r.n - 2].M : D.rif[(x.r.s > 0 ? 0 : 12) + 6].M; w.v.copy(x.fest).applyMatrix4(upp).lerp(w.u.copy(x.fest).applyMatrix4(w.B), i % 3 ? 0 : 0.4).sub(x.fest); x.b.value.makeTranslation(w.v.x, w.v.y, w.v.z) })
    OND.dypt = nz / 0.2; OND.breidd = br2 / 0.26
  })
  const syna = (h: string[]) => (e: HTMLElement) => { e.style.opacity = h.includes(OND.hlutur) ? '1' : '0' }
  return <group position={[0.8, -2.35, 0]} rotation={[0.05, -0.55, 0]} scale={1.26}>
    {D.rif.map((r, i) => <mesh key={i} ref={(e) => { rR.current[i] = e }} geometry={r.g} material={E.rif[i]} matrixAutoUpdate={false} frustumCulled={false} raycast={() => null} />)}
    {[...D.k17, ...D.k810].map((k, i) => <mesh key={i} geometry={k.g} material={E.brj[i]} frustumCulled={false} raycast={() => null} />)}
    <mesh ref={br} geometry={R.bringa.geometry} material={E.bringa} matrixAutoUpdate={false} frustumCulled={false} raycast={() => null} /><mesh geometry={D.hryggur} material={E.hr} raycast={() => null} /><mesh geometry={D.draugur} material={E.draugur} raycast={() => null} renderOrder={4} />
    <Merki position={[0, 2.5, 1.95]} texti="Bringubein" hlid={-120} flokkur="lina" breyta={syna(['allt', 'pumpa'])} /><Merki position={[1.33, 1.6, 0.9]} texti="Rif lyftast út" hlid={50} flokkur="lina" breyta={syna(['fata'])} /><Merki position={[0.3, 2.15, 2.0]} texti="Rifbrjósk" hlid={150} flokkur="lina" breyta={syna(['allt'])} /><Merki position={[1.0, 0.1, 0.9]} texti="Lausarif" hlid={60} flokkur="lina" breyta={syna(['allt'])} />
  </group>
}
