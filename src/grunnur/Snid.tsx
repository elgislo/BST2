import { useEffect, useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { MZ } from '../liffaerin/Senur'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { glerefni } from '../svid/Leiksvid'
import { Nofn } from '../svid/Nofn'

export type Plan = 'sag' | 'fro' | 'tra' | 'obl'
/** Stefna hvers sniðs og bilið sem hægt er að draga það um. Punktar með n·p > c hverfa. */
export const PLON: Record<Plan, { n: P3; a: number; b: number; u: number }> = { sag: { n: [1, 0, 0], a: -1.2, b: 1.2, u: 0 }, fro: { n: [0, 0, 1], a: -0.75, b: 1.05, u: 0.12 }, tra: { n: [0, 1, 0], a: -8.8, b: 7.6, u: 3.75 }, obl: { n: [0.45, 0.8, 0.4], a: 0.5, b: 6, u: 3.2 } }
const vigur = (p: Plan) => new THREE.Vector3(...PLON[p].n).normalize()
interface Lag { id: string; n: string; net: [string, string][]; c: string; hol?: boolean; par?: boolean; th?: boolean }
/** Röðin er teikniröðin: það sem er innar kemur síðar og leggst ofan á. */
export const LAG: Lag[] = [
  { id: 'fita', n: 'Annar vefur: fita, húð og vöðvar', net: [['snid', 'bolur']], c: '#c2904e', th: true }, { id: 'vodvar', n: 'Beinagrindarvöðvar', net: [['vefir', 'vodvar']], c: '#a8322e', th: true },
  { id: 'lungaH', n: 'Hægra lunga', net: [['snid', 'lungaH']], c: '#dd8f8c', hol: true }, { id: 'lungaV', n: 'Vinstra lunga', net: [['snid', 'lungaV']], c: '#dd8f8c', hol: true },
  { id: 'thind', n: 'Þind', net: [['ondun', 'thind']], c: '#8e2b30', hol: true }, { id: 'lifur', n: 'Lifur', net: [['likami', 'lifur']], c: '#7a2a24' }, { id: 'milta', n: 'Milta', net: [['likami', 'milta']], c: '#7c3560' }, { id: 'magi', n: 'Magi', net: [['likami', 'magi']], c: '#dc7a68' },
  { id: 'nyru', n: 'Nýra', net: [['likami', 'nyru']], c: '#a2453a', par: true }, { id: 'nyrnahettur', n: 'Nýrnahetta', net: [['likami', 'nyrnahettur']], c: '#e0a83c', par: true }, { id: 'bris', n: 'Bris', net: [['likami', 'bris']], c: '#e2b45e', hol: true },
  { id: 'risristill', n: 'Risristill', net: [['atlas', 'risristill'], ['atlas', 'botnristill']], c: '#b4684e', hol: true }, { id: 'thverristill', n: 'Þverristill', net: [['atlas', 'thverristill']], c: '#bd7052', hol: true }, { id: 'fallristill', n: 'Fallristill og bugaristill', net: [['atlas', 'fallristill']], c: '#b4684e', hol: true }, { id: 'endatharmur', n: 'Endaþarmur', net: [['atlas', 'endatharmur']], c: '#96503c' },
  { id: 'smatharmar', n: 'Smáþarmar', net: [['liffaeri', 'smatharmar']], c: '#e39a80', hol: true }, { id: 'skeifugorn', n: 'Skeifugörn', net: [['atlas', 'skeifugorn']], c: '#d98a5a', hol: true }, { id: 'gallbladra', n: 'Gallblaðra', net: [['atlas', 'gallbladra']], c: '#8aa040' }, { id: 'thvagbladra', n: 'Þvagblaðra', net: [['karl', 'thvagbladra']], c: '#e0bc5a' }, { id: 'blodruhals', n: 'Blöðruhálskirtill', net: [['karl', 'blodruhals']], c: '#c8956a' }, { id: 'eistu', n: 'Eista', net: [['karl', 'eistu']], c: '#e6c8a0', par: true },
  { id: 'hostarkirtill', n: 'Hóstarkirtill', net: [['likami', 'hostarkirtill']], c: '#e2b88a', hol: true }, { id: 'blod', n: 'Hjartahólf með blóði', net: [['holin', 'gollurshus']], c: '#5c1620', th: true }, { id: 'hjarta', n: 'Hjarta', net: [['liffaeri', 'hjarta']], c: '#c42c36', hol: true }, { id: 'osaed', n: 'Ósæð', net: [['atlas', 'osaed']], c: '#f0464a', hol: true }, { id: 'holaedar', n: 'Holæð', net: [['atlas', 'holaedar']], c: '#4a6ae0', hol: true },
  { id: 'bein', n: 'Bein', net: [['vefir', 'bein']], c: '#d6c8a8', th: true }, { id: 'hryggur', n: 'Hryggsúla', net: [['ondun', 'hryggur']], c: '#d6c8a8', hol: true }, { id: 'velinda', n: 'Vélinda', net: [['atlas', 'velinda']], c: '#d07a86' }, { id: 'barki', n: 'Barki', net: [['ondun', 'barki']], c: '#cfe4ee', hol: true }, { id: 'barkakyli', n: 'Barkakýli', net: [['atlas', 'barkakyli']], c: '#cfe4ee', hol: true }, { id: 'skjaldkirtill', n: 'Skjaldkirtill', net: [['kirtlar', 'skjaldkirtill']], c: '#d8604a', hol: true },
  { id: 'kupa', n: 'Heila- og mænuvökvi', net: [['holin', 'kupuhol']], c: '#4a5a86', th: true }, { id: 'maena', n: 'Mæna', net: [['holin', 'maena']], c: '#f0d890', hol: true }, { id: 'heili', n: 'Heili', net: [['liffaeri', 'heili']], c: '#e8b4a8', hol: true }, { id: 'litliheili', n: 'Litli heili', net: [['heili', 'litliheili']], c: '#d89a90', hol: true }, { id: 'hvelatengsl', n: 'Hvelatengsl', net: [['heili', 'hvelatengsl']], c: '#fbeee0', hol: true }, { id: 'stuka', n: 'Stúka', net: [['heili', 'stuka']], c: '#c88aa8', par: true }, { id: 'bru', n: 'Brú', net: [['heili', 'bru']], c: '#e8c8a0' }, { id: 'maenukylfa', n: 'Mænukylfa', net: [['heili', 'maenukylfa']], c: '#e8d0a8' },
  { id: 'augu', n: 'Auga', net: [['atlas', 'augu']], c: '#f4f6ff', par: true }, { id: 'tunga', n: 'Tunga', net: [['atlas', 'tunga']], c: '#d2606a' },
]
const SKRAR = ['snid', 'vefir', 'ondun', 'likami', 'atlas', 'liffaeri', 'karl', 'kirtlar', 'heili', 'holin']
export function useSnidnet() { const s = SKRAR.map((k) => useNet(k)); return useMemo(() => { const u = Object.fromEntries(SKRAR.map((k, i) => [k, s[i]])) as Record<string, Record<string, THREE.BufferGeometry>>; u.holin = { ...u.holin, maena: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(MZ.map(([y, z]) => new THREE.Vector3(0, y, z)), false, 'centripetal'), 120, 0.06, 16) }; return u }, s) }

/** Hnútarnir eru þjappaðir í skránni, svo þeir eru lesnir einu sinni út í venjulegar tölur. */
const GEYMSLA = new WeakMap<THREE.BufferGeometry, Float32Array>()
const hnutar = (g: THREE.BufferGeometry) => { let u = GEYMSLA.get(g); if (!u) { const p = g.attributes.position; u = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { u[i * 3] = p.getX(i); u[i * 3 + 1] = p.getY(i); u[i * 3 + 2] = p.getZ(i) } GEYMSLA.set(g, u) } return u }
type Str = number[]
/** Sker líkan með plani og skilar strikum í hnitum plansins. */
function skera(g: THREE.BufferGeometry, n: THREE.Vector3, u: THREE.Vector3, v: THREE.Vector3, c: number, ut: Str) {
  const p = hnutar(g), i = g.index!.array, m = p.length / 3, d = new Float32Array(m)
  for (let a = 0; a < m; a++) d[a] = p[a * 3] * n.x + p[a * 3 + 1] * n.y + p[a * 3 + 2] * n.z - c
  const q = [0, 0, 0, 0]
  for (let a = 0; a < i.length; a += 3) {
    const t = [i[a], i[a + 1], i[a + 2]], s = (d[t[0]] > 0 ? 1 : 0) + (d[t[1]] > 0 ? 1 : 0) + (d[t[2]] > 0 ? 1 : 0); if (s === 0 || s === 3) continue
    let k = 0
    for (let e = 0; e < 3; e++) { const A = t[e], B = t[(e + 1) % 3]; if (d[A] > 0 === d[B] > 0) continue; const f = d[A] / (d[A] - d[B]), x = p[A * 3] + (p[B * 3] - p[A * 3]) * f, y = p[A * 3 + 1] + (p[B * 3 + 1] - p[A * 3 + 1]) * f, z = p[A * 3 + 2] + (p[B * 3 + 2] - p[A * 3 + 2]) * f; q[k++] = x * u.x + y * u.y + z * u.z; q[k++] = x * v.x + y * v.y + z * v.z }
    ut.push(q[0], q[1], q[2], q[3])
  }
}
const inni = (s: Str, x: number, y: number) => { let r = false; for (let i = 0; i < s.length; i += 4) if (s[i + 1] > y !== s[i + 3] > y && x < ((s[i + 2] - s[i]) * (y - s[i + 1])) / (s[i + 3] - s[i + 1]) + s[i]) r = !r; return r }

/** Líkaminn skorinn í sundur. Hvert líffæri fær sinn eigin skurðflöt með stensli, svo sniðið er alltaf rétt þar sem planið liggur. */
export function Snidsena({ plan, c, nedan, nofn, leynt, valid, onVelja, brottfall }: { plan: Plan; c: number; nedan: boolean; nofn: boolean; leynt: boolean; valid: string | null; onVelja: (id: string | null) => void; brottfall?: (id: string[]) => void }) {
  const G = useSnidnet(), n = useMemo(() => vigur(plan).multiplyScalar(nedan ? -1 : 1), [plan, nedan]), klipp = useMemo(() => new THREE.Plane(), [])
  const snuin = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n), [n]), uu = useMemo(() => [new THREE.Vector3(1, 0, 0).applyQuaternion(snuin), new THREE.Vector3(0, 1, 0).applyQuaternion(snuin)], [snuin])
  const kn = nedan ? -c : c
  klipp.normal.copy(n).negate(); klipp.constant = kn
  const E = useMemo(() => {
    const st = (side: THREE.Side, op: THREE.StencilOp) => new THREE.MeshBasicMaterial({ side, depthWrite: false, depthTest: false, colorWrite: false, stencilWrite: true, stencilFunc: THREE.AlwaysStencilFunc, stencilFail: op, stencilZFail: op, stencilZPass: op, clippingPlanes: [klipp] })
    const lok = LAG.map((l) => { const m = new THREE.MeshPhysicalMaterial({ color: l.c, emissive: l.c, emissiveIntensity: 0.1, roughness: 0.75, clearcoat: 0, envMapIntensity: 0.25, stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc, stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp, stencilZPass: THREE.ReplaceStencilOp })
      m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;float h3(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}').replace('#include <color_fragment>', '#include <color_fragment>\ndiffuseColor.rgb*=.78+.26*n3(vW*9.)+.2*n3(vW*31.);') }
      m.customProgramCacheKey = () => 'snid'
      return m })
    return { bak: st(THREE.BackSide, THREE.IncrementWrapStencilOp), fram: st(THREE.FrontSide, THREE.DecrementWrapStencilOp), lok, hud: new THREE.MeshPhysicalMaterial({ color: '#c08068', roughness: 0.85, envMapIntensity: 0.3, clippingPlanes: [klipp], side: THREE.DoubleSide }), gler: glerefni('#a98ac8', 0.4) }
  }, [klipp])
  const plan3 = useMemo(() => new THREE.PlaneGeometry(26, 26), [])
  const S = useMemo(() => LAG.map((l) => { const u: Str = []; for (const [f, k] of l.net) skera(G[f][k], n, uu[0], uu[1], kn, u); return u }), [G, n, uu, Math.round(kn * 50)])
  const listi = useMemo(() => {
    const u: { id: string; lag: string; p: P3; texti: string; l: number }[] = [], v = new THREE.Vector3()
    LAG.forEach((l, i) => {
      if (l.th) return
      for (const h of l.par ? [-1, 1] : [0]) {
        let X = 0, Y = 0, L = 0; const s = S[i]
        for (let a = 0; a < s.length; a += 4) { if (h) { const x = s[a] * uu[0].x + s[a + 1] * uu[1].x + kn * n.x; if (x * h < 0) continue } const w = Math.hypot(s[a + 2] - s[a], s[a + 3] - s[a + 1]); X += ((s[a] + s[a + 2]) / 2) * w; Y += ((s[a + 1] + s[a + 3]) / 2) * w; L += w }
        if (L < 0.32) continue; X /= L; Y /= L
        if (l.hol && !inni(s, X, Y)) { let b = 1e9, bx = X, by = Y; for (let a = 0; a < s.length; a += 4) { const x = (s[a] + s[a + 2]) / 2, y = (s[a + 1] + s[a + 3]) / 2, d = (x - X) ** 2 + (y - Y) ** 2; if (d < b) { b = d; bx = x; by = y } } X = bx + (bx - X) * 0.06; Y = by + (by - Y) * 0.06 }
        v.copy(uu[0]).multiplyScalar(X).addScaledVector(uu[1], Y).addScaledVector(n, kn + 0.01); u.push({ id: l.id + h, lag: l.id, p: v.toArray() as P3, texti: l.n, l: L })
      }
    })
    return u.sort((a, b) => b.l - a.l).slice(0, innerWidth < 760 ? 9 : 18)
  }, [S, n, uu, kn])
  useEffect(() => { brottfall?.([...new Set(listi.map((x) => x.lag))]) }, [listi])
  const syn = useRef(leynt ? 0 : 1), hopur = useRef<THREE.Group>(null)
  useFrame((_, dt) => {
    syn.current += ((leynt ? 0 : 1) - syn.current) * Math.min(1, dt * 4); if (hopur.current) hopur.current.visible = syn.current > 0.5; E.gler.uniforms.s.value = 0.4 * syn.current
    LAG.forEach((l, i) => { const m = E.lok[i], v = valid === l.id ? 0.55 : valid ? 0.02 : 0.1; m.emissiveIntensity += (v - m.emissiveIntensity) * Math.min(1, dt * 8) })
  })
  const smella = (e: ThreeEvent<MouseEvent>) => {
    if (e.delta > 5) return; const x = e.point.dot(uu[0]), y = e.point.dot(uu[1]); let hit: string | null = null
    LAG.forEach((l, i) => { if (S[i].length && inni(S[i], x, y)) hit = l.id }); if (hit) { e.stopPropagation(); onVelja(hit) }
  }
  const stad: P3 = [n.x * kn, n.y * kn, n.z * kn]
  return <group>
    {LAG.map((l, i) => S[i].length === 0 ? null : <group key={l.id}>
      {l.net.map(([f, k]) => <group key={k}><mesh geometry={G[f][k]} material={E.bak} renderOrder={i + 1} raycast={() => null} /><mesh geometry={G[f][k]} material={E.fram} renderOrder={i + 1.1} raycast={() => null} /></group>)}
      <mesh geometry={plan3} material={E.lok[i]} position={stad} quaternion={snuin} renderOrder={i + 1.2} onAfterRender={(r) => r.clearStencil()} {...(i === 0 ? { onClick: smella } : { raycast: () => null })} />
    </group>)}
    <group ref={hopur}><mesh geometry={G.snid.bolur} material={E.hud} renderOrder={60} raycast={() => null} /></group>
    <mesh geometry={G.snid.bolur} material={E.gler} renderOrder={70} raycast={() => null} />
    {nofn && !leynt && <Nofn listi={listi.map((x) => ({ ...x, bent: x.lag === valid }))} onSmell={(id) => onVelja(listi.find((x) => x.id === id)?.lag ?? null)} bil={26} jadar={plan === 'tra' ? 60 : undefined} />}
  </group>
}
