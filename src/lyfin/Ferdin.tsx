import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import LEIDIR from '../data/leidir.json'
import BERKJUR from '../data/berkjuleid.json'
import { Leid } from '../hormon/Ferd'
import { Eitt, MZ, useLikan } from '../liffaerin/Senur'
import { LIFFAERI } from '../liffaerin/gogn'
import { LEID as MELTING } from '../melting/MaltidSena'
import { glerefni, mjuk, slembi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useLikanskra } from '../svid/net'
import { AHRIF, LYFLITUR, type Ahrif, type Braut, type Form, type Lyf, type Stod } from './gogn'

type P3 = [number, number, number]
const L = LEIDIR as unknown as Record<'slag' | 'blaa' | 'port' | 'lungut' | 'lunginn', Record<string, P3[]>>
const OVIRKT = '#8b93b5', FORLYF = '#7fa8ff'
export const FORMLITUR = (l: Lyf, f: Form) => (f === 'ovirkt' ? OVIRKT : f === 'forlyf' ? FORLYF : LYFLITUR[l])

/** Glóandi korn í einni teikningu. f skilar false ef kornið á ekki að sjást. */
function Korn({ n, r, litur, f, lita, children }: { n: number; r: number; litur: string; f: (i: number, t: number, o: THREE.Object3D) => boolean | void; lita?: (i: number, c: THREE.Color) => void; children?: ReactNode }) {
  const ref = useRef<THREE.InstancedMesh>(null), t = useRef(0), w = useMemo(() => ({ o: new THREE.Object3D(), c: new THREE.Color() }), []), fall = useRef(f), lit = useRef(lita)
  fall.current = f; lit.current = lita
  useFrame((_, dt) => {
    const m = ref.current; if (!m) return
    t.current += Math.min(dt, 0.05)
    for (let i = 0; i < n; i++) {
      w.o.position.set(0, 0, 0); w.o.rotation.set(0, 0, 0); w.o.scale.setScalar(1)
      if (fall.current(i, t.current, w.o) === false) w.o.scale.setScalar(0)
      w.o.updateMatrix(); m.setMatrixAt(i, w.o.matrix)
      if (lit.current) { lit.current(i, w.c); m.setColorAt(i, w.c) }
    }
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[undefined, undefined, n]} frustumCulled={false} renderOrder={7} raycast={() => null}>{children ?? <sphereGeometry args={[r, 10, 8]} />}<meshBasicMaterial color={lita ? '#fff' : litur} toneMapped={false} /></instancedMesh>
}
const useMot = (skra: string) => { const { scene } = useLikanskra(`./models/${skra}.glb`); return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene]) }
/** Gler sem breytir styrk mjúklega. */
function Gler({ g, litur, s, slag = false, rod = 5, kona = false }: { g: THREE.BufferGeometry; litur: string; s: number; slag?: boolean; rod?: number; kona?: boolean }) {
  const m = useMemo(() => { const e = glerefni(litur, 0); if (kona) { e.vertexShader = e.vertexShader.replace('varying vec3 n,v;', 'varying vec3 n,v,w;').replace('main(){', 'main(){w=position;'); const f = e.fragmentShader.replace('varying vec3 n,v;', 'varying vec3 n,v,w;'), k = f.lastIndexOf('}'); e.fragmentShader = f.slice(0, k) + ';gl_FragColor.a*=1.-smoothstep(.62,.3,abs(w.x))*smoothstep(-.35,-.75,w.y)*smoothstep(-2.7,-1.9,w.y)*smoothstep(-.35,-.05,w.z);}' } return e }, [litur, kona]), t = useRef(0)
  useFrame((_, dt) => { t.current += dt; m.uniforms.s.value += (s * (slag ? 0.85 + 0.25 * Math.sin(t.current * 7.8) : 1) - m.uniforms.s.value) * Math.min(1, dt * 5) })
  return <mesh geometry={g} material={m} renderOrder={rod} raycast={() => null} />
}
/** Lyf og sjúkdómar sem eru sýnd í kvenlíkama. */
const KONA = new Set<string>(['pillan', 'legslimuflakk', 'brjostakrabbamein', 'pcos'])
/** Glerlíkami með völdum líffærum. lif segir birtu hvers líffæris. */
function Grunnur({ lif, valid = [], hud = 0.55, aed = 0.35, slag, kona, onVelja }: { kona?: boolean; lif: Record<string, number>; valid?: string[]; hud?: number; aed?: number; slag?: boolean; onVelja?: (id: string) => void }) {
  const { g } = useLikan()
  return <><Gler g={g['likami/hud']} litur="#a98ac8" s={hud} rod={6} kona={kona} /><Gler g={g['aedar/slagaedar']} litur="#ff4a42" s={aed} slag={slag} rod={4} />
    {LIFFAERI.filter((l) => lif[l.id] !== undefined).map((l) => <Eitt key={l.id} l={l} g={g} birta={lif[l.id]} valid={valid.includes(l.id)} onVelja={onVelja} />)}</>
}
const DAUF = ['heili', 'hjarta', 'lungu', 'magi', 'lifur', 'skeifugorn', 'asgorn', 'dausgorn', 'nyru', 'thvagbladra']
const birta = (kveikt: string[], a: number, dauf = 0.07) => ({ ...Object.fromEntries(DAUF.map((d) => [d, dauf])), ...Object.fromEntries(kveikt.map((d) => [d, a])) })

/* ---------- Ferðin um líkamann ---------- */
const HG: P3 = [-0.13, 3.85, 0.33], UPP = [...MELTING.munnur.p, ...MELTING.velinda.p.slice(1)], GORN = [...MELTING.skeifa.p, ...MELTING.tharmar.p.slice(1)], PORT = L.port.tharmar.slice(6)
const lunga = (n: string): P3[] => [HG, [0.17, 3.65, 0.54], ...L.lungut[n], ...L.lunginn[n], [0.14, 3.87, 0.09], [0.38, 3.68, 0.32], L.slag.hals[0]]
const nyra = (h: boolean): P3[] => { const s = h ? -1 : 1, y = h ? -0.12 : 0; return [...L.slag[h ? 'nyrah' : 'nyrav'].slice(17), [s * 0.72, 1.9 + y, -0.02], [s * 0.62, 1.68 + y, -0.02], [s * 0.42, 1.55 + y, 0], [s * 0.4, 0.9, 0], [s * 0.4, 0.3, -0.12], [s * 0.26, -0.25, -0.12], [s * 0.05, -0.4, 0.05]] }
const lifrin = (m: P3): P3[] => [m, [-0.3, 2.72, 0.32], ...L.blaa.lifur.slice(0, 12)]
interface Vegur { l: P3[][]; horn: Horn; p: P3; hl: number; dreif?: number; hr?: number; uc?: number; pilla?: P3[]; auka?: { p: P3; t: string; hl: number }[] }
const VEGIR: Record<string, Vegur> = {
  munnur: { l: [], pilla: UPP, horn: { fra: [3, 5.9, 8.6], a: [0, 4.75, 0.2] }, p: [0.15, 6.1, 0.95], hl: 90, auka: [{ p: [0.06, 4.4, -0.1], t: 'Vélinda', hl: 80 }] },
  tunga: { l: [-1, 1].flatMap((s) => [0, 1].map((k) => [[s * (0.03 + 0.05 * k), 6.02, 0.72 - 0.12 * k], [s * 0.14, 5.86, 0.5], [s * 0.24, 5.6, 0.32], ...L.blaa[s < 0 ? 'halsh' : 'hals'], HG] as P3[])), horn: { fra: [2.4, 5.7, 8.2], a: [0, 5.1, 0.2] }, p: [0.1, 6.02, 0.85], hl: 90, dreif: 0.035, hr: 0.5, auka: [{ p: [0.27, 5.2, 0.27], t: 'Hálsbláæð', hl: 80 }] },
  magi: { l: [MELTING.magi.p], pilla: MELTING.magi.p, horn: { fra: [1.5, 3.2, 6.4], a: [0.45, 2.5, 0.35] }, p: [0.95, 2.6, 0.5], hl: 80, dreif: 0.16, hr: 0.22, uc: 0 },
  tharmar: { l: [GORN.slice(0, 7), GORN.slice(0, 10), GORN.slice(0, 13), GORN].map((x) => [...x, ...PORT]), horn: { fra: [1.4, 2.1, 8], a: [0.05, 1.5, 0.4] }, p: [0.85, 1.05, 0.85], hl: 80, dreif: 0.07, auka: [{ p: [-0.12, 2.15, 0.45], t: 'Portæð', hl: -80 }] },
  lifur: { l: ([[-0.85, 2.55, 0.35], [-0.6, 2.95, 0.3], [-0.3, 2.95, 0.65], [0.35, 2.95, 0.6]] as P3[]).map((m) => [...L.port.tharmar.slice(8), ...lifrin(m)]), horn: { fra: [-1.4, 3.2, 7.4], a: [-0.2, 2.65, 0.3] }, p: [-1, 2.7, 0.6], hl: -70, dreif: 0.1, uc: 0.5, auka: [{ p: [-0.1, 1.75, 0.5], t: 'Portæð', hl: 90 }] },
  lifurslag: { l: ([[-0.85, 2.55, 0.35], [-0.6, 2.95, 0.3], [-0.3, 2.95, 0.65], [0.35, 2.95, 0.6]] as P3[]).map((m) => [...L.slag.lifur.slice(12), ...lifrin(m)]), horn: { fra: [-1.4, 3.2, 7.4], a: [-0.2, 2.75, 0.3] }, p: [-1, 2.7, 0.6], hl: -70, dreif: 0.1, uc: 0.6 },
  hjarta: { l: ['heili', 'halsh', 'tharmar', 'nyrav', 'handh', 'laerih'].map((u, i) => [...L.blaa.lifur.slice(4), ...lunga(['v', 'vo', 'ho'][i % 3]), ...L.slag[u].slice(0, 30)]), horn: { fra: [1.6, 4.6, 10], a: [0.05, 3.85, 0.2] }, p: [0.3, 3.65, 0.75], hl: 110, dreif: 0.07, hr: 1.4, auka: [{ p: [-0.9, 3.9, 0.4], t: 'Lungu', hl: -70 }, { p: [0.2, 2.5, 0], t: 'Ósæð', hl: 110 }] },
  heili: { l: ([['heili', [0.35, 6.4, 0.05], [0.35, 7.1, 0.3]], ['heili', [0.33, 6.5, -0.1], [0.3, 7.3, -0.4]], ['heiladingull', [-0.35, 6.4, 0.05], [-0.35, 7.1, 0.25]], ['heiladingull', [-0.33, 6.5, -0.1], [-0.2, 7.45, -0.1]]] as [string, P3, P3][]).map(([s, a, b]) => [...L.slag[s].slice(6), a, b]), horn: { fra: [2.4, 7, 7.6], a: [0, 6.45, 0] }, p: [0.5, 7.3, 0.3], hl: 80, dreif: 0.14, auka: [{ p: [0.33, 5.7, -0.4], t: 'Slagæð til heilans', hl: 80 }] },
  loft: { l: (Object.values(BERKJUR) as P3[][]).map((p) => [[0, 6.12, 1.5], [0, 6.12, 0.8], [0, 6.05, 0.35], [0.01, 5.6, 0.12], [0.03, 5.1, 0.05], [0.05, 4.7, 0], ...p] as P3[]), horn: { fra: [2.4, 5.2, 10.5], a: [0, 4.6, 0.2] }, p: [-0.95, 3.9, 0.4], hl: -70, dreif: 0.05, hr: 1.6, auka: [{ p: [0.06, 5.2, 0.15], t: 'Barki', hl: 80 }] },
  lungu: { l: ['h', 'v', 'ho', 'vo'].flatMap((n) => { const e = L.lungut[n][L.lungut[n].length - 1], s = n[0] === 'h' ? -1 : 1; return [-1, 0, 1].map((k) => [...L.blaa.lifur.slice(4), HG, [0.17, 3.65, 0.54], ...L.lungut[n], [e[0] + s * (0.12 + 0.08 * k), e[1] + 0.32 * k, e[2] + 0.12], [e[0] + s * 0.22, e[1] + 0.6 * k - 0.1, e[2] + 0.2 - 0.1 * k]] as P3[]) }), horn: { fra: [2, 4.6, 9.2], a: [0, 4, 0.2] }, p: [-0.95, 3.9, 0.4], hl: -70, dreif: 0.1, hr: 1.2, auka: [{ p: [0.3, 3.65, 0.75], t: 'Hjarta', hl: 110 }] },
  nef: { l: [-1, 1].flatMap((s) => [0, 1, 2].map((k) => [[s * 0.05, 6.02, 1.75], [s * 0.07, 6.28, 1.12], [s * 0.09, 6.45 + k * 0.06, 0.82], [s * 0.1, 6.5 + k * 0.08, 0.5], [s * 0.08, 6.48 + k * 0.05, 0.22]] as P3[])), horn: { fra: [2.8, 6.7, 6.8], a: [0, 6.45, 0.3] }, p: [0.1, 6.5, 0.6], hl: 80, dreif: 0.07, hr: 0.9 },
  kok: { l: [-1, 1].map((s) => [[s * 0.09, 6.5, 0.5], [s * 0.05, 6.45, 0.2], [0, 6.15, 0.1], ...MELTING.velinda.p.slice(1)] as P3[]), horn: { fra: [2.8, 6.1, 8], a: [0, 5.6, 0.1] }, p: [0.03, 6.1, 0.12], hl: 80, dreif: 0.05, hr: 0.5, auka: [{ p: [0.06, 4.9, 0], t: 'Vélinda', hl: 80 }] },
  magaaed: { l: [[0.75, 2.9, 0.35], [0.95, 2.6, 0.4], [0.7, 2.45, 0.6], [0.4, 2.35, 0.6]].map((m) => [...L.slag.magi, m as P3]), horn: { fra: [1.5, 3.2, 7], a: [0.45, 2.7, 0.35] }, p: [0.95, 2.6, 0.5], hl: 80, dreif: 0.13 },
  ristill: { l: [6, 8, 10, 13].map((n) => [...MELTING.ristill.p.slice(0, n), ...PORT]), horn: { fra: [1.4, 2.1, 8], a: [0.05, 1.5, 0.4] }, p: [-0.98, 1.1, 0.5], hl: -70, dreif: 0.07, auka: [{ p: [-0.12, 2.15, 0.45], t: 'Portæð', hl: 90 }] },
  gall: { l: ([[-0.85, 2.55, 0.35], [-0.6, 2.95, 0.3], [-0.3, 2.95, 0.65], [0.35, 2.95, 0.6]] as P3[]).map((m) => [m, [-0.38, 2.5, 0.4], [-0.25, 2.1, 0.32], ...MELTING.skeifa.p.slice(3), ...MELTING.tharmar.p.slice(1)]), horn: { fra: [1.2, 2.6, 8], a: [-0.05, 2, 0.35] }, p: [-1, 2.7, 0.6], hl: -70, dreif: 0.07, uc: 0, auka: [{ p: [-0.3, 2.25, 0.4], t: 'Gallrás', hl: -80 }, { p: [-0.52, 1.75, 0.5], t: 'Skeifugörn', hl: -80 }] },
  nyru: { l: [nyra(false), nyra(true)], horn: { fra: [1.4, 1.6, 8.4], a: [0, 1, 0] }, p: [-0.82, 1.75, 0], hl: -70, dreif: 0.07, uc: 0, auka: [{ p: [0.2, -0.35, 0.3], t: 'Þvagblaðra', hl: 80 }, { p: [0.42, 0.75, 0], t: 'Þvagleiðari', hl: 80 }] },
  hne: { l: [[...L.slag.kalfiv.filter((p) => p[1] < 0.6 && p[1] > -4.2), [0.8, -4.45, -0.05]], [...L.slag.kalfiv.filter((p) => p[1] < 0.6 && p[1] > -4.1), [0.95, -4.4, 0.1]], [...L.slag.kalfiv.filter((p) => p[1] < 0.6 && p[1] > -4.3), [0.68, -4.6, 0.05]]], horn: { fra: [3, -2.2, 9], a: [0.5, -3.3, 0] }, p: [0.95, -4.45, 0.25], hl: 80, dreif: 0.1 },
  leg: { l: [L.slag.leg, L.slag.eggjav, L.slag.eggjah, L.slag.leg], horn: { fra: [1.6, 0.9, 7], a: [0.05, 0.25, 0] }, p: [0.1, -0.1, 0.3], hl: 80, dreif: 0.09, auka: [{ p: [-0.36, -0.2, 0.2], t: 'Eggjastokkur', hl: -80 }] },
  laeri: { l: [0, 1, 2].map((k) => [[1.32, -2.35 + (k - 1) * 0.12, 0.35], [1.15, -2.4 + (k - 1) * 0.1, 0.32], [0.95, -2.5 + (k - 1) * 0.08, 0.3], ...L.blaa.laeriv] as P3[]), horn: { fra: [3.2, -0.6, 10], a: [0.4, -0.7, 0.1] }, p: [1.3, -2.35, 0.4], hl: 80, dreif: 0.07 },
  handleggur: { l: [[...L.blaa.handv.slice(10), HG]], horn: { fra: [2.4, 4.6, 10.4], a: [1, 3.8, 0.2] }, p: [2.28, 2.9, 0.1], hl: 50, dreif: 0.05 },
  kvidur: { l: [0, 1, 2, 3].map((k) => [[0.95 + (k - 1.5) * 0.1, 0.78 - (k % 2) * 0.1, 0.98], [0.9, 0.72, 0.86], [0.72, 0.5, 0.55], [0.5, 0.2, 0.25], [0.3, 0.2, 0.05], ...L.blaa.leg.filter((p) => p[1] > 0.5)] as P3[]), horn: { fra: [2.6, 1.9, 9], a: [0.2, 1.7, 0.2] }, p: [0.95, 0.75, 1], hl: 80, dreif: 0.06, auka: [{ p: [-0.12, 1.9, 0], t: 'Neðri holæð', hl: -80 }] },
  frumur: { l: [L.slag.laerih.slice(0, 50), L.slag.laeriv.slice(0, 50), L.slag.handv, L.slag.handh, [...L.slag.heili, [0.4, 6.5, 0.1], [0.35, 7.4, 0.2]], L.slag.lifur, L.slag.tharmar], horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, p: [0.95, -0.9, 0.2], hl: 80, dreif: 0.11, hr: 1.4, auka: [] },
  heiladingull: { l: [0, 1, 2].map((k) => [...L.slag.heiladingull.slice(6), [-0.2, 6.25, -0.15], [0.02 + (k - 1) * 0.04, 6.52, 0.12]] as P3[]), horn: { fra: [2, 6.9, 6.4], a: [0, 6.4, 0] }, p: [0.04, 6.55, 0.15], hl: 80, dreif: 0.05, auka: [{ p: [0.18, 5.26, 0.15], t: 'Skjaldkirtill', hl: 80 }] },
  /** Krem á húð andlitsins: kornin setjast á húðina og smjúga rétt inn, fara ekki í blóðið. */
  hud: { l: Array.from({ length: 75 }, (_, k) => { const x = ((k % 15) - 7) * 0.045 + (slembi(k, 31) - 0.5) * 0.04, y = 6.02 + Math.floor(k / 15) * 0.13 + (slembi(k, 32) - 0.5) * 0.06, z = (d: number) => 0.97 - 0.55 * x * x + d; return [[x * 1.1, y + 0.05, z(0.12)], [x, y, z(0.04)], [x * 0.98, y - 0.02, z(-0.02)]] as P3[] }), horn: { fra: [2.4, 6.4, 9.5], a: [0.1, 6.2, 0.4] }, p: [0.5, 6.45, 0.9], hl: 80, dreif: 0.02, hr: 0.25 },
  vefir: { l: [[...L.slag.laerih.slice(0, 44), [-0.7, 0, 0], [-0.9, 0.45, 0]], [...L.slag.tharmar, [0.4, 1.1, 0.6]], [...L.slag.heili, [0.4, 6.5, 0.1], [0.35, 7.6, 0.2]], [...L.slag.magi, [0.6, 2.6, 0.4]]], horn: { fra: [1.4, 4.6, 16], a: [0, 3.4, 0] }, p: [-0.95, 0.6, 0.1], hl: -60, dreif: 0.09, hr: 1.4, auka: [{ p: [0.75, 1.2, 0.85], t: 'Meltingarvegur', hl: 90 }, { p: [0.4, 7.75, 0], t: 'Hársekkir', hl: 80 }] },
}
export const hornStodvar = (s: Stod) => VEGIR[s.vegur].horn
const HEITI: Record<string, string> = { hud: 'Húð', munnur: 'Munnur', tunga: 'Undir tungu', laeri: 'Lærvöðvi', leg: 'Leg', nef: 'Nef', kok: 'Kok', magi: 'Magi', tharmar: 'Smáþarmar', ristill: 'Ristill', lifur: 'Lifur', lifurslag: 'Lifur', hjarta: 'Hjarta', heili: 'Heili', loft: 'Lungu', lungu: 'Lungu', magaaed: 'Magi', gall: 'Lifur', nyru: 'Nýru', hne: 'Bólga í hné', handleggur: 'Lyfjagjöf í bláæð', kvidur: 'Fitan undir húðinni', vefir: 'Beinmergur', frumur: 'Vöðvar', heiladingull: 'Heiladingull' }
const NK = 150
export function Ferd({ lyf, stodvar, i, onStod }: { lyf: Lyf; stodvar: Stod[]; i: number; onStod: (n: number) => void }) {
  const s = stodvar[i], v = VEGIR[s.vegur], le = useMemo(() => v.l.map((p) => new Leid(p, 220)), [v]), pi = useMemo(() => (v.pilla || (lyf === 'concerta' && s.vegur === 'tharmar') ? new Leid(v.pilla ?? GORN, 200) : null), [v, lyf, s])
  const C = useMemo(() => ({ fra: new THREE.Color(FORMLITUR(lyf, s.fra)).multiplyScalar(1.15), til: new THREE.Color(FORMLITUR(lyf, s.til)).multiplyScalar(s.til === 'ovirkt' ? 1 : 1.15) }), [lyf, s]), buid = useRef(0), pilla = useRef<THREE.Group>(null), t = useRef(0), a = useMemo(() => new THREE.Vector3(), []), pu = useRef(0)
  useEffect(() => { t.current = 0; buid.current = 0 }, [s])
  const U = useMemo(() => new Float32Array(NK), [])
  const hve = s.fra === 'tafla' && s.til === 'virkt' ? 0.5 : 1
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); const g = pilla.current; if (!g || !pi) return
    const T = s.vegur === 'munnur' ? 5.5 : s.vegur === 'magi' ? 9 : 14, u = (t.current / T) % 1; pu.current = u
    pi.a(s.vegur === 'magi' ? 0.25 + u * 0.7 : u, g.position); pi.a(Math.min(1, (s.vegur === 'magi' ? 0.25 + u * 0.7 : u) + 0.02), a)
    g.lookAt(a); const k = 1 - mjuk(0.93, 1, u); g.scale.setScalar(k * mjuk(0, 0.05, u))
  })
  const teg = lyf === 'elvanse' || lyf === 'omeprazol' ? 'hylki' : 'tafla', uc = v.uc ?? 0.5
  return <group>
    <Grunnur kona={KONA.has(lyf)} lif={birta(s.lif, 0.42)} valid={s.lif} hud={0.5} aed={['hjarta', 'heili', 'hne', 'vefir', 'frumur', 'heiladingull', 'lifurslag', 'magaaed'].includes(s.vegur) ? 0.5 : 0.18} />
    {s.vegur === 'tunga' || s.vegur === 'handleggur' || s.vegur === 'kvidur' || s.vegur === 'lifur' || s.vegur === 'tharmar' ? <Blaaedar s={0.45} /> : null}
    {le.length > 0 && <Korn n={NK} r={0.034} litur="#fff" f={(k, tt, o) => {
      const x = le[k % le.length], u = (slembi(k) + (tt * 0.75 * (v.hr ?? 1) * (0.85 + slembi(k, 4) * 0.3)) / x.l) % 1; U[k] = u
      if (k / NK > hve || (pi && s.vegur === 'magi' && u < pu.current * 0.5)) return false
      x.a(u, o.position); const d = (v.dreif ?? 0.06) * (0.4 + 1.2 * mjuk(0.7, 1, u)); o.position.x += (slembi(k, 1) - 0.5) * 2 * d; o.position.y += (slembi(k, 2) - 0.5) * 2 * d; o.position.z += (slembi(k, 3) - 0.5) * 2 * d
      o.scale.setScalar((0.7 + slembi(k, 5) * 0.6) * Math.min(1, u * 14, (1 - u) * 10) * Math.min(1, tt * 0.8))
    }} lita={(k, c) => { const br = slembi(k, 9) < (s.hlut ?? 1) && s.fra !== 'tafla' ? mjuk(uc - 0.04, uc + 0.12 + slembi(k, 8) * 0.1, U[k] + (uc === 0 ? 1 : 0)) : 0; c.copy(s.fra === 'tafla' ? C.til : C.fra).lerp(C.til, br) }} />}
    {pi && <group ref={pilla}><mesh rotation={[Math.PI / 2, 0, 0]} renderOrder={8}><capsuleGeometry args={[0.052, 0.13, 10, 24]} /><meshPhysicalMaterial color={teg === 'hylki' ? '#f4f1ea' : '#e9b3a4'} emissive={teg === 'hylki' ? '#8fa8e8' : '#c8604c'} emissiveIntensity={0.35} roughness={0.3} clearcoat={1} depthTest={false} transparent /></mesh>{teg === 'hylki' && <mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]} renderOrder={9}><capsuleGeometry args={[0.055, 0.05, 10, 24]} /><meshPhysicalMaterial color="#3f7fd8" emissive="#3f7fd8" emissiveIntensity={0.4} depthTest={false} transparent /></mesh>}</group>}
    {s.vegur === 'hne' && <Bolga p={[0.82, -4.5, 0.05]} s={0.6} />}
    <Merki position={v.p} hlid={v.hl} texti={s.merki ?? HEITI[s.vegur]} flokkur="lina fremst" />
    {v.auka?.map((x) => <Merki key={x.t + s.vegur} position={x.p} hlid={x.hl} texti={x.t} flokkur="lina daufur" />)}
    {innerWidth >= 760 && stodvar.map((x, k) => k !== i && x.vegur !== s.vegur && ['magi', 'tharmar', 'lifur', 'lifurslag', 'nyru', 'gall'].includes(s.vegur) && Math.abs(VEGIR[x.vegur].p[1] - v.p[1]) > 0.9 ? <Merki key={x.id + 'k'} position={VEGIR[x.vegur].p} hlid={VEGIR[x.vegur].hl * 0.6} texti={HEITI[x.vegur]} flokkur="lina daufur" onSmell={() => onStod(k)} /> : null)}
  </group>
}
function Blaaedar({ s }: { s: number }) { const { g } = useLikan(); return <Gler g={g['aedar/blaaedar']} litur="#4a80ff" s={s} rod={4} /> }
/** Rauð glóð sem sýnir bólgu. */
function Bolga({ p, s, r = 0.55 }: { p: P3; s: number; r?: number }) {
  const m = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { s: { value: 0 } }, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform float s;varying vec3 n,v;void main(){float f=pow(max(0.,dot(normalize(n),normalize(v))),2.2);gl_FragColor=vec4(vec3(1.,.2,.12)*f*s,1.);}' }), []), t = useRef(0)
  useFrame((_, dt) => { t.current += dt; m.uniforms.s.value += (s * (0.85 + 0.2 * Math.sin(t.current * 3)) - m.uniforms.s.value) * Math.min(1, dt * 3) })
  return <mesh position={p} material={m} renderOrder={8} raycast={() => null}><sphereGeometry args={[r, 32, 24]} /></mesh>
}

/* ---------- Brautir í heilanum ---------- */
const HEILALITIR: Record<string, string> = { ennisblad: '#ff9a86', hreyfiborkur: '#f2b93e', skynborkur: '#62bfe6', hvirfilblad: '#a98be0', gagnaugablad: '#7fcf95', hnakkablad: '#f07fa6', djupkjarnar: '#8fa4ff', stuka: '#ff944d', dreki: '#3fd8c0', mandla: '#ff6a5a', undirstuka: '#46d6c0', midheili: '#c5e06a', bru: '#f0a94e', maenukylfa: '#eed873', litliheili: '#dd8a58' }
const STOFN = ['midheili', 'bru', 'maenukylfa']
function Glerheili({ hlutar, s = 1 }: { hlutar: string[]; s?: number }) {
  const g = useMot('heili')
  return <>{Object.keys(HEILALITIR).filter((n) => g[n]).map((n) => <Gler key={n} g={g[n]} litur={hlutar.includes(n) ? HEILALITIR[n] : STOFN.includes(n) ? '#d8c0a8' : '#b9a2c8'} s={(hlutar.includes(n) ? 0.62 : STOFN.includes(n) ? 0.34 : 0.13) * s} rod={hlutar.includes(n) ? 4 : 5} />)}</>
}
const rorin = (P: P3[][], r: number) => P.map((p) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal'), 60, r, 8))
function Taugabraut({ b, virk, laus, lyf, onVelja }: { b: Braut; virk: boolean; laus: boolean; lyf: boolean; onVelja: () => void }) {
  const R = useMemo(() => rorin(b.leidir, 0.0085), [b]), le = useMemo(() => b.leidir.map((p) => new Leid(p, 90)), [b]), m = useMemo(() => new THREE.MeshBasicMaterial({ color: b.litur, transparent: true, opacity: 0, depthWrite: false }), [b]), st = useRef(0.35)
  useFrame((_, dt) => { m.opacity += ((virk ? 0.75 : 0.1) - m.opacity) * Math.min(1, dt * 5); st.current += ((lyf ? 1 : 0.34) - st.current) * Math.min(1, dt * 1.6) })
  const nm = b.mark.length, V = useMemo(() => b.mark.reduce((x, y) => x + Math.cbrt(y.r[0] * y.r[1] * y.r[2]), 0), [b])
  const hvar = useMemo(() => Array.from({ length: 150 }, (_, i) => { let x = slembi(i, 3) * V, k = 0; while (k < nm - 1 && x > Math.cbrt(b.mark[k].r[0] * b.mark[k].r[1] * b.mark[k].r[2])) { x -= Math.cbrt(b.mark[k].r[0] * b.mark[k].r[1] * b.mark[k].r[2]); k++ } const h = slembi(i, 5) * 6.283, z = slembi(i, 6) * 2 - 1, q = Math.sqrt(1 - z * z), r = Math.cbrt(slembi(i, 7)), M = b.mark[k]; return [M.p[0] + Math.cos(h) * q * r * M.r[0], M.p[1] + z * r * M.r[1], M.p[2] + Math.sin(h) * q * r * M.r[2]] as P3 }), [b])
  return <group>{R.map((g, i) => <mesh key={i} geometry={g} material={m} renderOrder={6} raycast={() => null} />)}
    {virk && <>
      <Korn n={le.length * 3} r={0.02} litur="#fff6d8" f={(i, t, o) => { const u = (slembi(i % 3, 2) * 0.1 + (i % 3) / 3 + t * 0.32) % 1; le[Math.floor(i / 3)].a(u, o.position); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
      <Korn n={150} r={0.0115} litur={b.litur} f={(i, t, o) => { const s = Math.min(1, Math.max(0, (st.current - slembi(i, 1)) * 7)); if (s <= 0) return false; const p = hvar[i]; o.position.set(p[0] + 0.012 * Math.sin(t * 1.7 + i), p[1] + 0.012 * Math.cos(t * 1.4 + i * 2), p[2] + 0.012 * Math.sin(t * 1.2 + i * 3)); o.scale.setScalar(s) }} />
      <Korn n={1} r={0.045} litur={b.litur} f={(_i, t, o) => { o.position.set(...b.upp.p); o.scale.setScalar(0.9 + 0.15 * Math.sin(t * 4)) }} />
      <Merki position={b.upp.p} hlid={b.upp.hl ?? -60} texti={b.upp.n} flokkur="lina" />
      {b.mark.filter((x) => x.n).map((x) => <Merki key={x.n} position={x.m ?? x.p} hlid={x.hl ?? 40} texti={x.n!} flokkur="lina fremst" />)}
    </>}
    {!virk && laus && b.mark.filter((x) => x.n).slice(0, 1).map((x) => <Merki key={x.n + 'd'} position={x.p} hlid={x.hl ?? 40} texti={b.n} flokkur="lina daufur" onSmell={onVelja} />)}
  </group>
}
export const HORN_BRAUT: Horn = { fra: [4.1, 7.25, 2], a: [0, 6.98, 0] }
/** Merki óvirkrar brautar sést aðeins ef það rekst ekki á merki þeirrar virku. */
const laus = (x: Braut, b: Braut) => { const q = x.mark.find((m) => m.n)!.p; return [b.upp.p, ...b.mark.filter((m) => m.n).map((m) => m.m ?? m.p)].every((p) => Math.abs(p[1] - q[1]) > 0.09) }
export function Heilabrautir({ brautir, valin, lyf, onVelja }: { brautir: Braut[]; valin: string; lyf: boolean; onVelja: (id: string) => void }) {
  const { g } = useLikan(), b = brautir.find((x) => x.id === valin) ?? brautir[0]
  return <group><Gler g={g['likami/hud']} litur="#a98ac8" s={0.22} rod={8} /><Glerheili hlutar={b.hlutar} />{brautir.map((x) => <Taugabraut key={x.id + x.litur} b={x} virk={x === b} laus={laus(x, b)} lyf={lyf} onVelja={() => onVelja(x.id)} />)}</group>
}

/* ---------- Verkjaleiðin ---------- */
const VERK: P3[] = [[0.82, -4.5, 0.05], [0.86, -3.9, -0.3], [0.86, -2.6, -0.52], [0.84, -1.4, -0.66], [0.72, -0.5, -0.75], [0.35, 0.2, -0.72], [0.12, 0.8, -0.4], [0.03, 1.6, -0.24], [0, 2.1, -0.24], ...MZ.slice().reverse().filter(([y]) => y > 2.4).map(([y, z]) => [-0.03, y, z] as P3), [-0.05, 6.7, -0.12], [-0.1, 7.02, -0.1], [-0.1, 7.35, -0.22], [-0.09, 7.68, -0.32]]
export const HORN_VERKUR: Horn = innerWidth < 760 ? { fra: [4, 1, 33.6], a: [0, 0.1, 0] } : { fra: [4.6, 1.2, 27.2], a: [0, 0.3, 0] }
export function Verkjaleid({ lyf }: { lyf: boolean }) {
  const le = useMemo(() => new Leid(VERK, 300), []), g = useMemo(() => rorin([VERK], 0.03)[0], []), st = useRef(1)
  useFrame((_, dt) => { st.current += ((lyf ? 0.28 : 1) - st.current) * Math.min(1, dt * 1.2) })
  return <group><Grunnur lif={{}} hud={0.6} aed={0.1} /><Glerheili hlutar={['stuka', 'skynborkur']} s={0.9} />
    <mesh geometry={g} renderOrder={6} raycast={() => null}><meshBasicMaterial color="#e8c04a" transparent opacity={0.55} depthWrite={false} /></mesh>
    <Korn n={22} r={0.1} litur="#ffe07a" f={(i, t, o) => { if (slembi(i, 2) > st.current) return false; const u = (i / 22 + t * 0.13) % 1; le.a(u, o.position); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 12) * (u > 0.88 ? 0.6 : 1)) }} />
    <Bolga p={[0.82, -4.5, 0.05]} s={lyf ? 0.35 : 1.1} />
    <Merki position={[0.95, -4.5, 0.2]} hlid={70} texti={lyf ? 'Minna prostaglandín' : 'Prostaglandín örvar verkjanema'} flokkur="lina fremst" />
    <Merki position={[0.86, -2, -0.6]} hlid={70} texti="Taug" flokkur="lina daufur" /><Merki position={[0, 4, -0.6]} hlid={80} texti="Mæna" flokkur="lina daufur" /><Merki position={[-0.1, 7.02, -0.1]} hlid={90} texti="Stúka" flokkur="lina daufur" /><Merki position={[-0.1, 7.68, -0.32]} hlid={-70} texti={lyf ? 'Færri verkjaboð' : 'Verkurinn finnst hér'} flokkur="lina" />
  </group>
}

/* ---------- Áhrif á líffærin ---------- */
const VITT: Horn = { fra: [1.2, 4.7, 16.5], a: [0, 3.5, 0] }, ALLT: Horn = innerWidth < 760 ? { fra: [1.8, 1, 33.8], a: [0, 0.1, 0] } : { fra: [1.6, 1.4, 27.4], a: [0, 0.3, 0] }, MITT: Horn = { fra: [1.3, 3.4, 20.4], a: [0, 2.35, 0] }
const HORNIN = new Map<string, Horn>()
export function hornAhrifa(l: Lyf, id: string | null): Horn { const k = l + id; if (!HORNIN.has(k)) HORNIN.set(k, reiknaHorn(l, id)); return HORNIN.get(k)! }
function reiknaHorn(l: Lyf, id: string | null, s?: Ahrif): Horn {
  const a = s ?? AHRIF[l].find((x) => x.id === id); if (!a) { const y = Math.min(...AHRIF[l].map((x) => x.p[1])); return l === 'ibufen' || (y < -1.7 && l !== 'paklitaxel') ? ALLT : y < 0 ? MITT : VITT }
  const d = a.d ?? 8.5, x = a.sv === 'taugar' ? 0 : a.p[0] * 0.5, y = a.sv === 'taugar' ? -4 : a.sv === 'har' ? 7 : a.p[1]
  return { fra: [x + d * 0.16 * (a.hl > 0 ? 1 : -1), y + d * 0.06, d], a: [x, y, 0] }
}
/** Aukaverkun sem á sinn eigin stað á líkamanum, ekki einn af stöðunum í AHRIF. */
const STADIR = new Map<string, Ahrif>()
export function stadur(l: Lyf, a: { id: string; n: string; p?: P3 }): Ahrif | undefined {
  if (!a.p) return undefined
  const k = 'auka' + l + a.id; if (!STADIR.has(k)) { const s: Ahrif = { id: k, n: a.n, p: a.p, hl: a.p[0] < 0 ? -90 : 90, sv: 'blettur', d: 7.5, m: a.n, med: { h: '', x: '' } }; STADIR.set(k, s); HORNIN.set(l + k, reiknaHorn(l, k, s)) } return STADIR.get(k)
}
/** Hjartað slær: um 70 slög án lyfs og 76 með örvandi lyfi. */
function Slog({ virkt, hradar, children }: { virkt: boolean; hradar: boolean; children: ReactNode }) {
  const r = useRef<THREE.Group>(null), f = useRef(0), M: P3 = [0.2, 3.77, 0.33]
  useFrame((_, dt) => { f.current = (f.current + (dt * (hradar ? 76 : 70)) / 60) % 1; const x = f.current, k = 1 + (virkt ? 0.055 : 0.03) * (Math.exp(-((x - 0.15) ** 2) / 0.004) + 0.5 * Math.exp(-((x - 0.4) ** 2) / 0.008)); const g = r.current; if (g) { g.scale.setScalar(k); g.position.set(M[0] * (1 - k), M[1] * (1 - k), M[2] * (1 - k)) } })
  return <group ref={r}>{children}</group>
}
function Hjartad({ b, valid, onVelja }: { b: number; valid: boolean; onVelja: () => void }) { const { g } = useLikan(), l = LIFFAERI.find((x) => x.id === 'hjarta')!; return <Eitt l={l} g={g} birta={b} valid={valid} onVelja={onVelja} /> }
const HAR = Array.from({ length: 1500 }, (_, i) => { const y = 1 - slembi(i, 1) * 0.95, a = slembi(i, 2) * 6.283, q = Math.sqrt(1 - y * y); const n = new THREE.Vector3(Math.cos(a) * q, y, Math.sin(a) * q); return { n, d: new THREE.Vector3(n.x * 0.75 + (slembi(i, 5) - 0.5) * 0.35, n.y * 0.3 - 0.55, n.z * 0.75 - 0.25).normalize() } }).filter((h) => !(h.n.z > 0.45 && h.n.y < 0.62))
function Harid({ lyf }: { lyf: boolean }) {
  const s = useRef(0), q = useMemo(() => new THREE.Quaternion(), []), Y = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  useFrame((_, dt) => { s.current = lyf ? s.current + dt : 0 })
  return <Korn n={HAR.length} r={0.01} litur="#8a5638" f={(i, _t, o) => { const { n, d } = HAR[i], f = lyf ? Math.max(0, s.current - slembi(i, 4) * 5) : 0; if (f > 2.2) return false; o.position.set(n.x * 0.79, 6.98 + n.y * 0.95, -0.12 + n.z * 1.02); o.position.y -= f * f * 0.55; o.position.x += n.x * f * 0.25; q.setFromUnitVectors(Y, d); o.quaternion.copy(q); o.rotation.x += f; o.scale.setScalar(1 - f / 2.2) }}><capsuleGeometry args={[0.0065, 0.3, 3, 5]} /></Korn>
}
const HENDUR: P3[] = [[2.88, -1.35, 0.45], [-2.88, -1.35, 0.45], [1.1, -8.8, 0.5], [-1.1, -8.8, 0.5]]
export function Ahrifakort({ lyf: l, medLyfi, valid, merki, auka, kyrrt, onVelja }: { lyf: Lyf; auka?: Ahrif; /** Engar agnir í blóðinu. */ kyrrt?: boolean; medLyfi: boolean; valid: string | null; merki?: string; onVelja: (id: string | null) => void }) {
  const A = auka ? [...AHRIF[l], auka] : AHRIF[l], v = A.find((x) => x.id === valid), sv = (n: Ahrif['sv']) => A.some((x) => x.sv === n), virkt = (n: Ahrif['sv']) => !!sv(n) && (!v || v.sv === n)
  const kv = [...new Set(A.flatMap((x) => x.lif ?? []))].filter((x) => x !== 'hjarta'), lif = Object.fromEntries([...DAUF.filter((x) => x !== 'hjarta').map((x) => [x, 0.08]), ...kv.map((x) => [x, v ? (v.lif?.includes(x) ? 0.95 : 0.12) : medLyfi ? 0.85 : 0.35])])
  const hj = A.some((x) => x.lif?.includes('hjarta')), flaedi = useMemo(() => new Leid(L.slag.laerih.slice(34), 200), []), litur = LYFLITUR[l]
  const smella = (id: string) => { const x = A.find((y) => y.lif?.includes(id)); if (x) onVelja(valid === x.id ? null : x.id) }
  return <group>
    <Grunnur kona={KONA.has(l)} lif={lif} valid={medLyfi ? (v ? v.lif ?? [] : kv) : []} aed={virkt('aedar') ? (medLyfi ? 1 : 0.55) : sv('flogur') && v?.sv === 'flogur' ? 0.6 : 0.28} slag={virkt('aedar') && medLyfi} onVelja={smella} />
    <Slog virkt={hj && medLyfi} hradar={medLyfi && (l === 'concerta' || l === 'elvanse')}><Hjartad b={v ? (v.lif?.includes('hjarta') ? 1 : 0.14) : hj ? (medLyfi ? 0.95 : 0.6) : 0.12} valid={hj && medLyfi && (!v || !!v.lif?.includes('hjarta'))} onVelja={() => smella('hjarta')} /></Slog>
    {medLyfi && !kyrrt && <Korn n={170} r={0.03} litur={litur} f={(i, t, o) => { const K = STRAUMAR[i % STRAUMAR.length], u = (slembi(i) + (t * 0.8) / K.l) % 1; K.a(u, o.position); o.position.x += (slembi(i, 1) - 0.5) * 0.09; o.position.z += (slembi(i, 2) - 0.5) * 0.09; o.scale.setScalar((0.6 + slembi(i, 3) * 0.6) * Math.min(1, u * 12, (1 - u) * 8)) }} />}
    {sv('heilastofn') && <Korn n={1} r={0.11} litur={medLyfi ? '#7fd4ff' : '#5a7a9a'} f={(_i, t, o) => { if (v && v.sv !== 'heilastofn') return false; o.position.set(0, v?.id === 'ogledi' || (!v && l !== 'concerta' && l !== 'elvanse') ? 6.4 : 6.75, -0.2); o.scale.setScalar(medLyfi ? 0.85 + 0.2 * Math.sin(t * 5) : 0.6) }} />}
    {sv('har') && <Harid lyf={medLyfi && (!v || v.sv === 'har')} />}
    {sv('bolga') && <Bolga p={[0.82, -4.5, 0.05]} s={medLyfi ? 0.3 : 1} />}
    {A.filter((x) => x.sv === 'blettur').map((x) => <Bolga key={x.id + 'b'} p={x.p} s={medLyfi && (!v || v === x) ? 0.7 : 0.08} r={x.blettur} />)}
    {sv('taugar') && <Korn n={120} r={0.035} litur={medLyfi ? '#ffb03a' : '#7a6a4a'} f={(i, t, o) => { const p = HENDUR[i % 4]; const f = 0.5 + 0.5 * Math.sin(t * 6 + slembi(i, 4) * 6.3); o.position.set(p[0] + (slembi(i, 1) - 0.5) * 0.5, p[1] + (slembi(i, 2) - 0.5) * 0.7, p[2] + (slembi(i, 3) - 0.5) * 0.5); o.scale.setScalar(medLyfi ? 0.4 + f : 0.5) }} />}
    {sv('flogur') && <Korn n={90} r={0.04} litur="#f0dca8" f={(i, t, o) => { if (v && v.sv !== 'flogur') return false; const u = (slembi(i) + t * 0.05) % 1; flaedi.a(u, o.position); if (!medLyfi && i % 2) flaedi.a(0.35 + 0.02 * slembi(i, 5), o.position); o.position.x += (slembi(i, 1) - 0.5) * 0.2; o.position.y += (slembi(i, 4) - 0.5) * 0.24; o.position.z += (slembi(i, 2) - 0.5) * 0.2; o.rotation.set(t + i, i, 0); o.scale.set(1, 0.45, 1) }} />}
    {(v ? [v] : A).map((x) => <Merki key={x.id} position={x.my === undefined || v ? x.p : [x.p[0], x.my, x.p[2]]} hlid={x.hl} texti={v && merki ? merki : medLyfi ? x.m : x.n} flokkur={v ? 'lina fremst' : 'lina'} onSmell={() => onVelja(v ? null : x.id)} />)}
  </group>
}
const STRAUMAR = ['heili', 'halsh', 'magi', 'nyrah', 'nyrav', 'tharmar', 'laeriv', 'laerih', 'handv', 'handh', 'lifur'].map((n) => new Leid(L.slag[n], 200))
