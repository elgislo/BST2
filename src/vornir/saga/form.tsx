import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, type ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../../svid/net'
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js'

/** Teiknimyndaútlit: þrír skuggatónar og svört útlína. */
export const BLEK = '#1c1220'
/** Ljósi liturinn á síðunni, notaður á örvar og jaðra. */
export const LJOS = '#fdeee9'
export const LIT = { raud: '#c1272d', gul: '#ffe51f', graen: '#54695a', treg: '#f0252b', bla: '#2fc3bd', lime: '#5fb52c', vaki: '#ff8a1f', veira: '#8d4bb8', gra: '#c3cdd0', bein: '#e6dfc6', mergur: '#8c2f49', kirtill: '#bfa0cf', bleik: '#dd6f93', eitur: '#3fae3a' }

const stigi = (() => { const t = new THREE.DataTexture(new Uint8Array([120, 195, 255]), 3, 1, THREE.RedFormat); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; return t })()
const efni = new Map<string, THREE.MeshToonMaterial>()
export const toon = (c: string) => { let m = efni.get(c); if (!m) { m = new THREE.MeshToonMaterial({ color: c, gradientMap: stigi, side: THREE.DoubleSide }); efni.set(c, m) } return m }
/** Skuggatónar með máluðum glampa, fyrir fullgerðu persónurnar. */
export const malad = (c: string, glampi: string) => {
  const l = c + glampi; let m = efni.get(l)
  if (!m) {
    m = new THREE.MeshToonMaterial({ color: c, gradientMap: stigi, side: THREE.DoubleSide })
    const g = { value: new THREE.Color(glampi) }
    m.onBeforeCompile = (s) => { s.uniforms.gl = g; s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 gl;').replace('#include <opaque_fragment>', 'outgoingLight=mix(outgoingLight,gl,.85*smoothstep(.945,.955,dot(normal,normalize(vec3(-.38,.8,.46)))));\n#include <opaque_fragment>') }
    m.customProgramCacheKey = () => 'malad'
    efni.set(l, m)
  }
  return m
}
const linur = new Map<number, THREE.MeshBasicMaterial>()
const lina = (w: number) => {
  let m = linur.get(w)
  if (!m) {
    m = new THREE.MeshBasicMaterial({ color: BLEK, side: THREE.BackSide })
    m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normal * ${w.toFixed(4)};`) }
    m.customProgramCacheKey = () => `lina${w}`
    linur.set(w, m)
  }
  return m
}
/** Ljós jaðar utan við svörtu línuna, svo persónurnar sjáist á dökkum bakgrunni síðunnar. Hann er teiknaður fyrst og allt annað fer yfir hann. */
const jadrar = new Map<number, THREE.MeshBasicMaterial>()
const jadar = (w: number) => {
  let m = jadrar.get(w)
  if (!m) {
    m = new THREE.MeshBasicMaterial({ color: LJOS, side: THREE.BackSide, depthTest: false, depthWrite: false })
    m.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position + normal * ${(w * 1.75).toFixed(4)};`) }
    m.customProgramCacheKey = () => `jadar${w}`
    jadrar.set(w, m)
  }
  return m
}
const slett = new WeakMap<THREE.BufferGeometry, THREE.BufferGeometry>()
const utlina = (g: THREE.BufferGeometry) => { let u = slett.get(g); if (!u) { u = g.clone(); u.deleteAttribute('uv'); u.deleteAttribute('normal'); u = mergeVertices(u, 1e-3); u.computeVertexNormals(); slett.set(g, u) } return u }

/** Einn hlutur með útlínu. w er breidd línunnar í hnitum hlutarins. */
export function Hl({ g, c, w = 0.05, gl, children, ...r }: { g: THREE.BufferGeometry; c: string; w?: number; gl?: string; children?: ReactNode } & ThreeElements['group']) {
  return <group {...r}><mesh geometry={g} material={gl ? malad(c, gl) : toon(c)} />{w > 0 && <><mesh geometry={utlina(g)} material={lina(w)} raycast={() => null} /><mesh geometry={utlina(g)} material={jadar(w)} renderOrder={-1} raycast={() => null} /></>}{children}</group>
}
/** Hópur sem hreyfist í hverjum ramma. */
export function Fig({ f, children, ...r }: { f: (g: THREE.Group, s: number) => void; children: ReactNode } & ThreeElements['group']) {
  const g = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (g.current) f(g.current, clock.elapsedTime) })
  return <group ref={g} {...r}>{children}</group>
}

const ut = (s: THREE.Shape, d = 0.3, b = 0.05) => { const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 14 }); g.translate(0, 0, -d / 2); return g }
const marg = (p: number[][]) => new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x, y)))
export const KULA = new THREE.SphereGeometry(1, 32, 22)
export const HALF = new THREE.SphereGeometry(1, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2)
export const PILLA = new THREE.CapsuleGeometry(0.5, 1, 6, 16)
export const STAUR = new THREE.CylinderGeometry(0.5, 0.5, 1, 18)
export const KEILA = new THREE.ConeGeometry(0.5, 1, 18)
export const KUBBUR = new THREE.BoxGeometry(1, 1, 1)
export const BLOM = (() => { const s = new THREE.Shape(), n = 132; for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, r = 0.92 + 0.13 * Math.abs(Math.cos(a * 6)) ** 0.7; if (i) s.lineTo(Math.cos(a) * r, Math.sin(a) * r); else s.moveTo(r, 0) } return ut(s, 0.35, 0.16) })()

/** Kórónan er viðtakinn og hakið passar aðeins við einn lykil. */
export type Teg = 'V' | 'U' | 'O'
export const KRONA: Record<Teg, THREE.BufferGeometry> = {
  V: ut(marg([[-0.46, -0.42], [0.46, -0.42], [0.6, 0.5], [0, 0], [-0.6, 0.5]])),
  U: ut(marg([[-0.55, -0.42], [0.55, -0.42], [0.55, 0.5], [0.25, 0.5], [0.25, -0.02], [-0.25, -0.02], [-0.25, 0.5], [-0.55, 0.5]])),
  O: ut((() => { const s = marg([[-0.55, 0.45], [-0.55, -0.42], [0.55, -0.42], [0.55, 0.45], [0.42, 0.45]]); s.absarc(0, 0.45, 0.42, 0, Math.PI, true); return s })()),
}
/** Lykillinn á sýklinum. Oddurinn vísar niður í y = 0. */
export const LYKILL = ut(marg([[0, 0.06], [0.5, 0.48], [0.5, 0.68], [-0.5, 0.68], [-0.5, 0.48]]), 0.26, 0.03)
/** Mótefni: Y með sömu kórónu á báðum örmum. */
export const MOTEFNI = ut(marg([[-0.13, -0.9], [0.13, -0.9], [0.13, -0.05], [0.52, 0.3], [0.72, 0.16], [1.12, 0.62], [0.72, 0.58], [0.68, 0.98], [0.28, 0.52], [0.36, 0.42], [0, 0.12], [-0.36, 0.42], [-0.28, 0.52], [-0.68, 0.98], [-0.72, 0.58], [-1.12, 0.62], [-0.72, 0.16], [-0.52, 0.3], [-0.13, -0.05]]), 0.2, 0.04)
const BLAD = ut(marg([[-0.12, 0], [0.14, 0], [0.16, 0.95], [-0.12, 1.3]]), 0.05, 0.02)
const SLETTA = ut(marg([[-0.12, 0.72], [0.02, 0.62], [0.08, 0.8], [0.16, 0.7], [0.165, 0.96], [-0.12, 1.31]]), 0.1, 0.02)

/** Texti prentaður á hlut. */
export function Letur({ t, litur = '#fff', st = 1, ...r }: { t: string; litur?: string; st?: number } & ThreeElements['group']) {
  const m = useMemo(() => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 256
    const x = c.getContext('2d')!; x.fillStyle = litur; x.textAlign = 'center'; x.textBaseline = 'middle'
    const l = t.split('\n'), px = t.length < 3 ? 230 : l.length > 1 ? 88 : 104
    x.font = `900 ${px}px "Schibsted Grotesk Variable", sans-serif`; l.forEach((s, i) => x.fillText(s, 256, 138 + (i - (l.length - 1) / 2) * px))
    const k = new THREE.CanvasTexture(c); k.colorSpace = THREE.SRGBColorSpace; k.anisotropy = 8
    return new THREE.MeshBasicMaterial({ map: k, transparent: true, depthWrite: false })
  }, [t, litur])
  return <group {...r}><mesh material={m} scale={[2 * st, st, 1]} raycast={() => null}><planeGeometry /></mesh></group>
}

/** Augu. reid hallar brúnunum: 1 reiður, -1 hræddur. */
export function Augu({ reid = 1, st = 1, bil = 0.3, brun = true, lit = '#fff', ...r }: { reid?: number; st?: number; bil?: number; brun?: boolean; lit?: string } & ThreeElements['group']) {
  return <group {...r}>{[-1, 1].map((h) => <group key={h} position={[h * bil * st, 0, 0]} scale={st}>
    <Hl g={KULA} c={lit} w={0.14} scale={[0.2, reid > 0 ? 0.15 : 0.23, 0.08]} />
    <mesh geometry={KULA} material={toon(BLEK)} position={[-h * 0.05, 0, 0.09]} scale={[0.065, 0.075, 0.03]} />
    {brun && <mesh geometry={KUBBUR} material={toon(BLEK)} position={[0, reid > 0 ? 0.15 : 0.3, 0.1]} rotation-z={h * 0.42 * reid} scale={[0.44, 0.07, 0.06]} />}
  </group>)}</group>
}
const BROS = new THREE.TorusGeometry(0.4, 0.035, 8, 20, 2.1)
export const Bros = ({ fyl = false, ...r }: { fyl?: boolean } & ThreeElements['group']) => <group {...r}><mesh geometry={BROS} material={toon(BLEK)} rotation-z={fyl ? 0.52 : Math.PI + 0.52} /></group>
export function Hnifur(p: ThreeElements['group']) {
  return <group {...p}><Hl g={BLAD} c="#dfe5ea" w={0.035} /><mesh geometry={SLETTA} material={toon(LIT.eitur)} /><Hl g={KUBBUR} c="#8a8f98" w={0.07} scale={[0.42, 0.1, 0.16]} /><Hl g={STAUR} c="#6b5048" w={0.12} position={[0, -0.25, 0]} scale={[0.18, 0.45, 0.18]} /></group>
}
export const Krona = ({ teg = 'V', c = LIT.raud, ...r }: { teg?: Teg; c?: string } & ThreeElements['group']) => <Hl g={KRONA[teg]} c={c} {...r} />
export const Lykill = (p: ThreeElements['group']) => <Hl g={LYKILL} c={LIT.vaki} {...p} />
export const Motefni = ({ c = LIT.raud, ...r }: { c?: string } & ThreeElements['group']) => <Hl g={MOTEFNI} c={c} w={0.055} {...r} />

/** B-fruma með kórónu. Miðjan er í núlli og radíusinn 1. */
export function Bfruma({ c = LIT.raud, teg = 'V', krona = true, ...r }: { c?: string; teg?: Teg; krona?: boolean } & ThreeElements['group']) {
  return <group {...r}><Hl g={KULA} c={c} /><Letur t="B" st={1.15} position={[0, 0, 1.06]} />{krona && <Krona teg={teg} c={c} position={[0, 1.42, 0]} scale={0.95} />}</group>
}
/** Net úr líkani sem scripts/build-saga.py smíðar, eftir nafni. */
const useNet = (likan: string) => { const s = useLikanskra(`./models/${likan}.glb`).scene; return useMemo(() => { const n: Record<string, THREE.BufferGeometry> = {}; s.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) n[m.name || m.parent!.name] = m.geometry }); return n }, [s]) }
/** Reykur úr vindlinum. */
const Reykur = ({ p }: { p: [number, number, number] }) => <>{[0, 1, 2].map((i) => <Fig key={i} f={(g, s) => { const u = (s * 0.35 + i / 3) % 1; g.position.set(p[0] + Math.sin(s * 1.3 + i * 2) * 0.1 * u + u * 0.12, p[1] + 0.08 + u * 0.75, p[2]); g.scale.setScalar(0.13 * Math.sin(Math.min(1, u * 1.6) * 1.57) * (1 - Math.max(0, u - 0.6) / 0.4) + 0.001) }}><Hl g={KULA} c="#cfc6c4" w={0.12} /></Fig>)}</>
const HG = '#64806f', HGL = '#93a283', VINDILL: [number, number, number] = [0.72, -0.24, 1.32]
/** Hönd hjálparfrumunnar. Úlnliðurinn er í núlli og vísifingurinn vísar upp. */
export function Hjalparhond(p: ThreeElements['group']) {
  const n = useNet('saga-hjalp')
  return <group {...p}>{['hond', 'fingur', 'thumall'].map((x) => <Hl key={x} g={n[x]} c={HG} gl={HGL} w={0.035} />)}</group>
}
/** T-hjálparfruman, fullgerð eftir teikningunni. */
export function Hjalparfruma({ hond = true, ...r }: { hond?: boolean } & ThreeElements['group']) {
  const n = useNet('saga-hjalp')
  return <group {...r}><Hl g={n.bolur} c={HG} gl={HGL} w={0.045} />
    <Fig f={(g, s) => { g.rotation.z = Math.sin(s * 2.1) * 0.015; g.position.y = Math.max(0, Math.sin(s * 2.1)) * 0.02 }}><Hl g={n.hjalmur} c="#5c7565" gl={HGL} w={0.04} /><mesh geometry={n.merki} material={toon(BLEK)} /></Fig>
    <Hl g={n.gleraugu} c="#2f4b39" w={0.03} /><mesh geometry={n.glampi} material={toon('#7f9670')} />
    <mesh geometry={n.munnur} material={toon(BLEK)} /><Hl g={n.tennur} c="#fffdf6" w={0.012} />
    <Fig f={(g, s) => { g.rotation.x = Math.sin(s * 1.7) * 0.02 }}><Hl g={n.vindill} c="#4a5a35" w={0.03} /><Hl g={n.bordi} c="#c9a53a" w={0.015} /><Hl g={n.aska} c="#ff7a2a" w={0.025} /></Fig><Reykur p={VINDILL} />
    {hond && <Fig f={(g, s) => { g.rotation.z = -0.15 + Math.sin(s * 2.6) * 0.1; g.position.set(1.3, -0.12 + Math.sin(s * 2.6) * 0.03, 0.25) }}><Hjalparhond /></Fig>}</group>
}
/** T-frumurnar þrjár og óþroskuð T-fruma. */
export function Tfruma({ g, krona = true, hnifur = true, ...r }: { g: 'drap' | 'hjalp' | 'baeli' | 'ung'; krona?: boolean; hnifur?: boolean } & ThreeElements['group']) {
  if (g === 'hjalp') return <group {...r}><group position={[0, 0.02, 0]} scale={0.92}><Hjalparfruma hond={hnifur} /></group>{krona && <Krona position={[-0.28, 1.68, 0]} rotation-z={0.2} scale={0.8} />}</group>
  return <group {...r}>
    <Hl g={BLOM} c={g === 'drap' ? LIT.gul : g === 'baeli' ? LIT.treg : '#efe6b4'} />
    {g === 'drap' && <><Augu position={[0, 0.16, 0.36]} st={1.1} /><Bros position={[0, 0.02, 0.36]} />{hnifur && <group position={[-1.05, -0.2, 0.2]}><Hl g={PILLA} c={LIT.gul} w={0.13} rotation-z={1.15} scale={[0.24, 0.36, 0.24]} /><Hl g={KULA} c={LIT.gul} w={0.2} position={[-0.32, 0.12, 0.05]} scale={0.2} /><Hnifur position={[-0.34, 0.42, 0.12]} rotation-z={0.12} /></group>}</>}
    {g === 'baeli' && <><Hl g={KUBBUR} c="#17131b" w={0.07} position={[0, 0.14, 0.42]} scale={[1.2, 0.3, 0.16]} /><Bros position={[0.05, -0.02, 0.38]} /></>}
    {g === 'ung' && <><Augu position={[0, 0.1, 0.36]} reid={-0.4} st={0.95} brun={false} /><Bros position={[0, 0, 0.36]} scale={0.7} /></>}
    {krona && <Krona position={[0, 1.42, 0]} scale={0.8} />}
  </group>
}
/** Sýkillinn, hér veira, með lyklana út í allar áttir. */
export function Veira({ gra = false, ...r }: { gra?: boolean } & ThreeElements['group']) {
  return <group {...r}><Hl g={KULA} c={gra ? '#a9a2ad' : LIT.veira} />{Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2).map((a) => <group key={a} rotation-z={a}><Lykill position={[0, -1.58, 0]} scale={0.95} /></group>)}<Augu position={[0, 0.12, 0.98]} st={1.35} /><Bros fyl position={[0, -0.72, 0.95]} scale={0.8} /></group>
}
const TENNUR = [0, 1, 2]
/** Sýnifruma: ský með kjaft til hægri. */
export function Synifruma(p: ThreeElements['group']) {
  return <group {...p}>{[[-1, 0, 0.85], [-0.35, 0.45, 0.85], [0.45, 0.42, 0.8], [-0.35, -0.4, 0.8], [0.4, -0.5, 0.65], [0.1, 0, 0.95]].map(([x, y, s], i) => <Hl key={i} g={KULA} c={LIT.gra} w={0.06} position={[x, y, 0]} scale={[s, s * 0.85, s * 0.8]} />)}
    <mesh geometry={KULA} material={toon('#3a1626')} position={[0.95, -0.12, 0.3]} scale={[0.52, 0.36, 0.5]} />
    {TENNUR.map((i) => <group key={i}><Hl g={KEILA} c="#fff" w={0.09} position={[0.78 + i * 0.24, 0.1, 0.74 - i * 0.12]} rotation-x={Math.PI} scale={[0.2, 0.26, 0.12]} /><Hl g={KEILA} c="#fff" w={0.09} position={[0.78 + i * 0.24, -0.34, 0.74 - i * 0.12]} scale={[0.2, 0.26, 0.12]} /></group>)}
    <Augu position={[0.35, 0.55, 0.78]} st={1.1} bil={0.27} /></group>
}
/** Átfruma sem opnar og lokar kjaftinum. */
export function Atfruma({ snua = false, ...r }: { snua?: boolean } & ThreeElements['group']) {
  const a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const o = 0.12 + 0.5 * Math.abs(Math.sin(clock.elapsedTime * 5)); if (a.current) a.current.rotation.z = o; if (b.current) b.current.rotation.z = Math.PI - o })
  return <group {...r}><group rotation-y={snua ? Math.PI : 0}>{[a, b].map((x, i) => <group key={i} ref={x}><Hl g={HALF} c={LIT.gul} /><mesh material={toon('#7a4a12')} rotation-x={-Math.PI / 2} scale={0.97}><circleGeometry args={[1, 28]} /></mesh></group>)}</group></group>
}
const skel = (p: number[][]) => { const c = new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), true, 'catmullrom', 0.5); return new THREE.Shape(c.getPoints(90).map((v) => new THREE.Vector2(v.x, v.y))) }
const BEIN = ut(skel([[-0.75, -3], [-0.8, -1.4], [-2, 0.2], [-2.1, 1.5], [-1.2, 1.9], [-0.1, 1.55], [0.7, 2.5], [1.8, 2.5], [2.3, 1.5], [1.7, 0.6], [0.7, 0], [0.55, -1.4], [0.55, -3]]), 0.9, 0.16)
const MERGUR = ut(skel([[-0.25, -2.75], [-0.35, -1.2], [-1.45, 0.4], [-1.45, 1.2], [-0.9, 1.35], [0.1, 1], [0.95, 1.95], [1.6, 1.95], [1.75, 1.45], [1.3, 1], [0.25, 0.2], [0.05, -1.2], [0.05, -2.75]]), 0.2, 0.04)
export const Bein = (p: ThreeElements['group']) => <group {...p}><Hl g={BEIN} c={LIT.bein} /><Hl g={MERGUR} c={LIT.mergur} position={[0, 0, 0.62]} w={0.04} /></group>
export const Hostarkirtill = (p: ThreeElements['group']) => <group {...p}>{[[-0.62, 0.75, 0.6], [-0.72, 0, 0.8], [-0.66, -0.75, 0.75], [0.6, 1.15, 0.55], [0.66, 0.4, 0.75], [0.74, -0.45, 0.85]].map(([x, y, s], i) => <Hl key={i} g={KULA} c={LIT.kirtill} w={0.06} position={[x, y, 0]} scale={[s, s * 0.8, s * 0.8]} />)}</group>
/** Vöðvastæltur handleggur. hlid -1 er til vinstri. */
export function Handleggur({ hlid, beygja, c = LIT.raud }: { hlid: number; beygja: (s: number) => number; c?: string }) {
  return <group scale={[hlid, 1, 1]}><Hl g={PILLA} c={c} w={0.06} position={[0.45, -0.12, 0]} rotation-z={-1.4} scale={[0.75, 0.65, 0.7]} />
    <Fig f={(g, s) => { const b = beygja(s); g.scale.set(0.42 + 0.08 * b, 0.36 + 0.16 * b, 0.4) }} position={[0.55, 0.14, 0.08]}><Hl g={KULA} c={c} w={0.09} /></Fig>
    <Fig f={(g, s) => { g.rotation.z = -0.35 + 0.5 * beygja(s) }} position={[1.02, -0.12, 0.05]}><Hl g={PILLA} c={c} w={0.07} position={[0, 0.5, 0]} scale={[0.5, 0.55, 0.5]} /><Hl g={KULA} c={c} w={0.12} position={[0, 1.1, 0]} scale={[0.36, 0.33, 0.33]} />{[-1, 0, 1].map((i) => <mesh key={i} geometry={KUBBUR} material={toon(BLEK)} position={[i * 0.13, 1.14, 0.33]} scale={[0.03, 0.26, 0.03]} />)}</Fig></group>
}
/** Mótefnið í yfirstærð, skimar eftir sýklum. */
export function Motefnahetja(p: ThreeElements['group']) {
  return <group {...p}><Krona scale={2.1} /><Augu position={[0, -0.28, 0.48]} st={1.7} /><Bros fyl position={[0, -1, 0.46]} scale={0.8} />
    <group position={[-1, -0.35, 0.2]}><Hl g={PILLA} c={LIT.raud} w={0.1} position={[-0.25, 0.1, 0]} rotation-z={0.5} scale={[0.36, 0.5, 0.36]} /><Hl g={PILLA} c={LIT.raud} w={0.1} position={[0.18, 0.62, 0.45]} rotation-z={-1.35} scale={[0.32, 0.6, 0.3]} /></group>
    <group position={[1.1, -0.4, 0.2]}><Hl g={PILLA} c={LIT.raud} w={0.1} position={[0.2, -0.1, 0]} rotation-z={0.9} scale={[0.36, 0.5, 0.36]} /><Fig f={(g, s) => { g.rotation.z = 0.12 * Math.max(0, Math.sin(s * 6)) }} position={[0.6, 0.1, 0.1]}><Hl g={KUBBUR} c="#8b9098" w={0.06} position={[0.45, 0.18, 0]} scale={[1, 0.24, 0.2]} /><Hl g={KUBBUR} c="#5d626b" w={0.09} position={[0.05, -0.12, 0]} scale={[0.22, 0.5, 0.18]} /><Hl g={KULA} c={LIT.raud} w={0.15} position={[0.05, -0.12, 0.06]} scale={0.24} /></Fig></group></group>
}
const OR = '#c9a9a6'
const ORSOK = new Map<string, THREE.BufferGeometry>()
/** Blekör á milli stöðva. */
export function Blekor({ p }: { p: [number, number][] }) {
  const { g, e, h } = useMemo(() => {
    const k = JSON.stringify(p), c = new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, -0.8)))
    if (!ORSOK.has(k)) ORSOK.set(k, new THREE.TubeGeometry(c, 40, 0.05, 6))
    const t = c.getTangent(1)
    return { g: ORSOK.get(k)!, e: c.getPoint(1), h: Math.atan2(t.y, t.x) - Math.PI / 2 }
  }, [p])
  return <><mesh geometry={g} material={toon(OR)} /><mesh geometry={KEILA} material={toon(OR)} position={e} rotation-z={h} scale={[0.4, 0.55, 0.2]} /></>
}
