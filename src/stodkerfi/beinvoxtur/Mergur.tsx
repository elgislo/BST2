import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js'
import { glerefni, mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { Eintok, efni } from '../sameiginlegt/Eintok'

/** Rauður mergur eftir aldri. ar er aldur í árum. */
export const ME = { ar: 25 }
const SV = ['hofudkupa', 'hryggur', 'brjostkassi', 'mjadmagrind', 'axlargrind', 'armleggir', 'hendur', 'laerleggir', 'fotleggir', 'faetur'] as const
/** Hve rauður mergurinn er á hverjum stað. h er hæð í líkaninu. Upphandleggur, lærleggur og sköflungur halda rauða mergnum efst. */
function rautt(n: (typeof SV)[number], h: number, ar: number) {
  const g = (a: number, b: number) => 1 - mjuk(a, b, ar), elli = 1 - 0.32 * mjuk(25, 90, ar)
  if (n === 'hendur' || n === 'faetur') return g(5, 13)
  if (n === 'armleggir') { const efst = mjuk(3.75, 4.35, h); return Math.max(g(5 + 9 * mjuk(0, 4.4, h), 13 + 8 * mjuk(0, 4.4, h)), efst * 0.85 * elli) }
  if (n === 'laerleggir') { const efst = mjuk(-1.35, -0.55, h); return Math.max(g(8, 20), efst * 0.85 * elli) }
  if (n === 'fotleggir') { const efst = mjuk(-5.15, -4.75, h); return Math.max(g(6, 18), efst * 0.55 * elli) }
  return elli
}
export function Mergur() {
  const { scene } = useLikanskra('./models/stod-heim.glb')
  const G = useMemo(() => { const o: Record<string, THREE.BufferGeometry> = {}; scene.traverse((x) => { if ((x as THREE.Mesh).isMesh) o[x.name] = (x as THREE.Mesh).geometry }); return o }, [scene])
  const gler = useMemo(() => glerefni('#cfe0f2', 0.3), []), ar = useRef(ME.ar), skali = useRef<THREE.Group>(null)
  // Mergurinn er sama form dregið aðeins inn. Liturinn er reiknaður á hverjum hnúti þegar aldurinn breytist.
  const M = useMemo(() => SV.map((n) => { const g = G[n].clone(), p = g.attributes.position; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(p.count * 3), 3)); return { n, g } }), [G])
  const mM = useMemo(() => { const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.55, clearcoat: 0.3, envMapIntensity: 0.25 }); m.customProgramCacheKey = () => 'mergur'; m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed-=objectNormal*.026;'); s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.3;') }; return m }, [])
  const pk = useMemo(() => { const L: { p: THREE.Vector3; n: (typeof SV)[number] }[] = [], v = new THREE.Vector3(); for (const { n, g } of M) { const s = new MeshSurfaceSampler(new THREE.Mesh(g)); let j = SV.indexOf(n) * 97; (s as unknown as { randomFunction: () => number }).randomFunction = () => slembi(j++, 7); s.build(); const m = { hryggur: 90, brjostkassi: 90, mjadmagrind: 60, hofudkupa: 40, axlargrind: 26, laerleggir: 40, armleggir: 34, fotleggir: 34, hendur: 14, faetur: 14 }[n]; for (let i = 0; i < m; i++) { s.sample(v); L.push({ p: v.clone(), n }) } } return L }, [M])
  const synt = useRef(-1), korn = useMemo(() => { const P: THREE.Vector2[] = [[0, -0.12], [0.45, -0.2], [0.85, -0.26], [1, 0], [0.85, 0.26], [0.45, 0.2], [0, 0.12]].map(([x, y]) => new THREE.Vector2(x, y)); return new THREE.LatheGeometry(new THREE.SplineCurve(P).getPoints(18), 18) }, []), mK = useMemo(() => efni('#e0222c', { emissiveIntensity: 0.5 }), [])
  useFrame((_, dt) => {
    ar.current += (ME.ar - ar.current) * (1 - Math.exp(-Math.min(dt, 0.05) * 5)); const a = ar.current
    if (Math.abs(a - synt.current) > 0.03) { synt.current = a; for (const { n, g } of M) { const p = g.attributes.position, c = g.attributes.color as THREE.BufferAttribute; for (let i = 0; i < p.count; i++) { const r = rautt(n, p.getY(i), a), k = 0.05 * Math.sin(p.getX(i) * 23 + p.getY(i) * 17), q = Math.min(1, Math.max(0, r + k)); c.setXYZ(i, 0.62 - 0.18 * q, 0.31 * (1 - q) + 0.008, 0.02 * (1 - q) + 0.012) } c.needsUpdate = true } }
    skali.current!.scale.setScalar(0.42 * (0.52 + 0.48 * mjuk(0, 18, a)))
  })
  return <group ref={skali} position={[0.75, 0.25, 0]} rotation={[0, -0.32, 0]}>
    {M.map(({ n, g }) => <group key={n}><mesh geometry={g} material={mM} raycast={() => null} /><mesh geometry={G[n]} material={gler} raycast={() => null} renderOrder={2} /></group>)}
    <Eintok n={pk.length} geo={korn} efni={mK} f={(i, o, t) => { const q = pk[i], r = rautt(q.n, q.p.y, ar.current); if (slembi(i, 9) > r * r) return false; const u = (t * 0.22 + slembi(i)) % 1, w = slembi(i, 2) * 6.28; o.position.set(q.p.x + Math.cos(w) * u * 0.55, q.p.y + u * 0.75, q.p.z + 0.1 + Math.sin(w) * u * 0.4 + u * 0.5); o.rotation.set(t * 1.5 + i, i, t + i); o.scale.setScalar(0.085 * Math.sin(u * Math.PI)) }} />
    <Merki position={[1.1, 0.95, 0]} texti="Mjaðmakambur" hlid={60} flokkur="lina" breyta={(e) => { e.style.opacity = ar.current > 21 ? '1' : '0' }} /><Merki position={[-1.2, -2.6, 0]} hlid={-40} flokkur="lina" texti="Gulur mergur" breyta={(e) => { e.style.opacity = ar.current > 19 ? '1' : '0' }} /><Merki position={[1.35, 3.0, 0.4]} hlid={40} flokkur="lina" texti="Rauður mergur" />
  </group>
}
