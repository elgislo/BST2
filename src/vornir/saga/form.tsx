import { useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useFrame, type ThreeElements } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../../svid/net'
import { LAG, numeraefni } from './penni'

/** Teiknimyndaútlit: þrír skuggatónar og svört útlína. */
export const BLEK = '#1c1220'
/** Ljósi liturinn á síðunni, notaður á örvar og jaðra. */
export const LJOS = '#fdeee9'
export const LIT = { raud: '#c1272d', gul: '#ffe51f', graen: '#54695a', treg: '#f0252b', bla: '#2fc3bd', lime: '#5fb52c', vaki: '#ff8a1f', veira: '#8d4bb8', gra: '#c3cdd0', bein: '#e6dfc6', mergur: '#8c2f49', kirtill: '#bfa0cf', bleik: '#dd6f93', eitur: '#3fae3a', at: '#4f86e8' }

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
/** Einn hlutur. Seinna netið er á lagi pennans, sem dregur línuna í kringum hann. */
export function Hl({ g, c, gl, skuggi = g, penni, children, ...r }: { g: THREE.BufferGeometry; penni?: THREE.Material; skuggi?: THREE.BufferGeometry; c: string; gl?: string; children?: ReactNode } & ThreeElements['group']) {
  const nr = useMemo(() => penni ?? numeraefni(), [penni])
  return <group {...r}><mesh geometry={skuggi} material={gl ? malad(c, gl) : toon(c)} /><mesh geometry={g} material={nr} layers={LAG} raycast={() => null} />{children}</group>
}
/** Hópur sem hreyfist í hverjum ramma. */
export function Fig({ f, children, ...r }: { f: (g: THREE.Group, s: number) => void; children: ReactNode } & ThreeElements['group']) {
  const g = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (g.current) f(g.current, clock.elapsedTime) })
  return <group ref={g} {...r}>{children}</group>
}

const ut = (s: THREE.Shape, d = 0.3, b = 0.05) => { const g = new THREE.ExtrudeGeometry(s, { depth: d, bevelEnabled: b > 0, bevelSize: b, bevelThickness: b, bevelSegments: 3, curveSegments: 14 }); g.translate(0, 0, -d / 2); return g }
const marg = (p: number[][]) => new THREE.Shape(p.map(([x, y]) => new THREE.Vector2(x, y)))
export const KULA = new THREE.SphereGeometry(1, 56, 36)
export const PILLA = new THREE.CapsuleGeometry(0.5, 1, 6, 16)
export const STAUR = new THREE.CylinderGeometry(0.5, 0.5, 1, 18)
export const KEILA = new THREE.ConeGeometry(0.5, 1, 18)
export const KUBBUR = new THREE.BoxGeometry(1, 1, 1)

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
    const letur = (n: number) => { x.font = `900 ${n}px "Schibsted Grotesk Variable", sans-serif` }; letur(px); letur(px * Math.min(1, 496 / Math.max(...l.map((s) => x.measureText(s).width)))); l.forEach((s, i) => x.fillText(s, 256, 138 + (i - (l.length - 1) / 2) * px))
    const k = new THREE.CanvasTexture(c); k.colorSpace = THREE.SRGBColorSpace; k.anisotropy = 8
    return new THREE.MeshBasicMaterial({ map: k, transparent: true, depthWrite: false })
  }, [t, litur])
  return <group {...r}><mesh material={m} scale={[2 * st, st, 1]} raycast={() => null}><planeGeometry /></mesh></group>
}

/** Augu. reid hallar brúnunum: 1 reiður, -1 hræddur. */
export function Augu({ reid = 1, st = 1, bil = 0.3, brun = true, lit = '#fff', ...r }: { reid?: number; st?: number; bil?: number; brun?: boolean; lit?: string } & ThreeElements['group']) {
  return <group {...r}>{[-1, 1].map((h) => <group key={h} position={[h * bil * st, 0, 0]} scale={st}>
    <Hl g={KULA} c={lit} scale={[0.2, reid > 0 ? 0.15 : 0.23, 0.08]} />
    <mesh geometry={KULA} material={toon(BLEK)} position={[-h * 0.05, 0, 0.09]} scale={[0.065, 0.075, 0.03]} />
    {brun && <mesh geometry={KUBBUR} material={toon(BLEK)} position={[0, reid > 0 ? 0.15 : 0.3, 0.1]} rotation-z={h * 0.42 * reid} scale={[0.44, 0.07, 0.06]} />}
  </group>)}</group>
}
const BROS = new THREE.TorusGeometry(0.4, 0.035, 8, 20, 2.1)
export const Bros = ({ fyl = false, ...r }: { fyl?: boolean } & ThreeElements['group']) => <group {...r}><mesh geometry={BROS} material={toon(BLEK)} rotation-z={fyl ? 0.52 : Math.PI + 0.52} /></group>
/** Hnífurinn. Miðja skaftsins er í núlli og blaðið vísar upp. */
export function Hnifur(p: ThreeElements['group']) {
  const n = useNet(FOLK)
  return <group {...p}><Hl g={n.hnif_blad} c="#dfe5ea" /><Hl g={n.hnif_slim} c="#2f9b4c" gl="#7fd18a" /><Hl g={n.hnif_hlif} c="#c9ccd3" /><Hl g={n.hnif_skaft} c="#b9bdc6" /></group>
}
/** Handleggur drápsfrumunnar með hníf. Öxlin er í núlli og hnefinn til hægri. */
export function Hnifarmur({ hnifur = true, ...r }: { hnifur?: boolean } & ThreeElements['group']) {
  const n = useNet(FOLK)
  return <group {...r}><Hl g={n.drap_armur} skuggi={einfalt(n.drap_armur)} c={LIT.gul} />{hnifur && <Hnifur position={[0.8, 0.36, 0.02]} rotation-z={-0.12} />}</group>
}
export const Krona = ({ teg = 'V', c = LIT.raud, ...r }: { teg?: Teg; c?: string } & ThreeElements['group']) => <Hl g={KRONA[teg]} c={c} {...r} />
export const Lykill = (p: ThreeElements['group']) => <Hl g={LYKILL} c={LIT.vaki} {...p} />
export const Motefni = ({ c = LIT.raud, ...r }: { c?: string } & ThreeElements['group']) => <Hl g={MOTEFNI} c={c} {...r} />

/** Ljósari litur í glampann á hverri frumu. */
const LJOSARI: Record<string, string> = { [LIT.raud]: '#d65a55', [LIT.bla]: '#7fe3de', [LIT.lime]: '#93cf66', [LIT.gul]: '#fff89c', [LIT.treg]: '#ff7a74', [LIT.bleik]: '#f0a3b9', [LIT.gra]: '#e4eadb', [LIT.at]: '#a3c4ff' }
const FOLK = 'saga-folk'
/** Handteiknaða B-ið, lagt að kúlu með radíus 1. */
export const Stafur = () => <Hl g={useNet(FOLK).stafur_b} c="#fff" />
/** Svipbrigði. Andlitið er ekki fast: svip er spurt í hverjum ramma. Situr á kúlu með radíus 1. */
export type Svip = 'glott' | 'reid' | 'hissa' | 'hraedd' | 'glad' | 'slapp' | 'daud'
const SVIPIR: Svip[] = ['glott', 'reid', 'hissa', 'hraedd', 'glad', 'slapp', 'daud']
export const Andlit = ({ svip }: { svip: () => Svip }) => <Svipir svip={svip} allir={SVIPIR} />
const LOKUD = ['glad', 'daud']
function Svipir<K extends string>({ svip, allir, for: f = '' }: { svip: () => K; allir: K[]; for?: string }) {
  const n = useNet(FOLK), r = useRef<Record<string, THREE.Group | null>>({}), augu = useRef<Record<string, THREE.Group | null>>({}), fas = useMemo(() => Math.random() * 9, []), sidast = useRef<{ v?: K; t: number }>({ t: -9 })
  useFrame(({ clock }) => { const v = svip(), e = clock.elapsedTime; if (sidast.current.v !== v) sidast.current = { v, t: e }
    for (const k of allir) { const g = r.current[k]; if (g) g.visible = k === v } if (!LOKUD.includes(v)) blikk(augu.current[v], e - sidast.current.t < 0.09 ? 0 : (e + fas) % 3.9) })
  return <>{allir.map((k) => { const q = f + k; return <group key={k} ref={(g) => { r.current[k] = g }} visible={false}><group ref={(g) => { augu.current[k] = g }}>{n[q + '_hvitt'] && <Hl g={n[q + '_hvitt']} c="#fff" />}<mesh geometry={n[q + '_svart']} material={blek} /></group>
    {n[q + '_munnur'] && <Hl g={n[q + '_munnur']} c={k === 'daud' ? '#d6607f' : '#3c0f1e'} />}{n[q + '_tennur'] && <mesh geometry={n[q + '_tennur']} material={toon('#fffdf6')} />}{n[q + '_lina'] && <mesh geometry={n[q + '_lina']} material={blek} />}</group> })}</>
}
/** Augun hverfa í línu í örstutta stund, líka þegar skipt er um svip. */
const blikk = (g: THREE.Group | null | undefined, s: number, y = 0.1) => { if (!g) return; const k = s < 0.13 ? 0.12 : 1; g.scale.y = k; g.position.y = y * (1 - k) }
const blek = toon(BLEK)
/** B-fruma með kórónu. Miðjan er í núlli og radíusinn 1. */
export function Bfruma({ c = LIT.raud, teg = 'V', krona = true, ...r }: { c?: string; teg?: Teg; krona?: boolean } & ThreeElements['group']) {
  return <group {...r}><Hl g={KULA} c={c} gl={LJOSARI[c]} /><Stafur />{krona && <Krona teg={teg} c={c} position={[0, 1.42, 0]} scale={0.95} />}</group>
}
/** Net úr líkani sem scripts/build-saga.py smíðar, eftir nafni. */
const useNet = (likan: string) => { const s = useLikanskra(`./models/${likan}.glb`).scene; return useMemo(() => { const n: Record<string, THREE.BufferGeometry> = {}; s.traverse((o) => { const m = o as THREE.Mesh; if (m.isMesh) n[m.name || m.parent!.name] = m.geometry }); return n }, [s]) }
/** Reykhnoðrar sem stíga upp frá öskunni og út á við, frá andlitinu. */
const Reykur = ({ g, p }: { g: THREE.BufferGeometry; p: [number, number, number] }) => <>{[0, 1, 2].map((i) => <Fig key={i} f={(o, s) => { const u = (s * 0.28 + i / 3) % 1; o.position.set(p[0] + u * 0.1 + Math.sin(s * 1.3 + i * 2) * 0.05 * u, p[1] + 0.1 + u * 0.8, p[2]); o.rotation.z = u * 1.2 + i; o.scale.setScalar(0.17 * Math.min(1, u * 3) * (1 - Math.max(0, u - 0.7) / 0.3) + 0.001); o.visible = o.scale.x > 0.05 }}><Hl g={g} c="#f4efec" /></Fig>)}</>
const HG = '#64806f', HGL = '#93a283', VINDILL: [number, number, number] = [0.96, -0.37, 1.2]
/** Net með einföldum skugga: skyggt að hluta (k) eins og ein kúla, svo smáatriði eins og fingur fái ekki hvert sinn skugga. Penninn notar áfram rétta netið. */
const einfold = new Map<string, THREE.BufferGeometry>()
const einfalt = (g: THREE.BufferGeometry, k = 1) => {
  const l = g.uuid + k; let u = einfold.get(l)
  if (!u) {
    u = g.clone(); const p = u.attributes.position, r = g.attributes.normal, n = new Float32Array(p.count * 3), v = new THREE.Vector3(), w = new THREE.Vector3(); g.computeBoundingBox(); const m = g.boundingBox!.getCenter(new THREE.Vector3()), st = g.boundingBox!.getSize(new THREE.Vector3())
    for (let i = 0; i < p.count; i++) v.fromBufferAttribute(p, i).sub(m).divide(st).normalize().multiplyScalar(k).add(w.fromBufferAttribute(r, i).normalize().multiplyScalar(1 - k)).normalize().toArray(n, i * 3)
    u.setAttribute('normal', new THREE.BufferAttribute(n, 3)); einfold.set(l, u)
  }
  return u
}
/** Hönd hjálparfrumunnar. Flýtur laus og bendir eftir +X, miðjan er í núlli. */
export function Hjalparhond(p: ThreeElements['group']) {
  const { hond } = useNet('saga-hjalp')
  return <group {...p}><Hl g={hond} skuggi={einfalt(hond)} c={HG} /></group>
}
/** T-hjálparfruman, fullgerð eftir teikningunni. */
export function Hjalparfruma({ hond = true, ...r }: { hond?: boolean } & ThreeElements['group']) {
  const n = useNet('saga-hjalp')
  return <group {...r}><Hl g={n.bolur} c={HG} gl={HGL} />
    <Fig f={(g, s) => { g.rotation.z = Math.sin(s * 2.1) * 0.015; g.position.y = Math.max(0, Math.sin(s * 2.1)) * 0.02 }}><Hl g={n.hjalmur} c="#5c7565" gl={HGL} /><mesh geometry={n.merki} material={toon(BLEK)} /></Fig>
    <Hl g={n.gleraugu} c="#2f4b39" /><mesh geometry={n.glampi} material={toon('#7f9670')} />
    <Hl g={n.munnur} c="#24101c" /><mesh geometry={n.efri} material={toon('#fffdf6')} /><mesh geometry={n.nedri} material={toon('#fffdf6')} /><mesh geometry={n.bil} material={toon(BLEK)} />
    <Hl g={n.vindill} c="#8a5a34" /><Hl g={n.bordi} c="#d9a93c" /><Hl g={n.aska} c="#b9b0ad" /><mesh geometry={n.glod} material={toon('#ff6a1f')} /><Reykur g={n.reykur} p={VINDILL} />
    {hond && <Fig f={(g, s) => { const h = 0.4 + Math.sin(s * 1.3) * 0.05, u = Math.max(0, Math.sin(s * 2.6)) ** 3 * 0.12; g.rotation.z = h; g.position.set(1.85 + Math.cos(h) * u, -0.02 + Math.sin(h) * u + Math.sin(s * 1.7) * 0.03, 0.25) }}><Hjalparhond /></Fig>}</group>
}
/** T-frumurnar þrjár og óþroskuð T-fruma. */
export function Tfruma({ g, krona = true, hnifur = true, svip, ...r }: { g: 'drap' | 'hjalp' | 'baeli' | 'ung'; krona?: boolean; hnifur?: boolean; svip?: () => Dsvip } & ThreeElements['group']) {
  if (g === 'hjalp') return <group {...r}><group position={[0, 0.02, 0]} scale={0.92}><Hjalparfruma hond={hnifur} /></group>{krona && <Krona position={[-0.28, 1.68, 0]} rotation-z={0.2} scale={0.8} />}</group>
  return <group {...r}>{g === 'drap' ? <Drapsfruma hnifur={hnifur} svip={svip} /> : g === 'baeli' ? <Baelifruma /> : <Ungfruma />}{krona && <Krona position={[0.3, 1.66, 0]} rotation-z={-0.2} scale={0.72} />}</group>
}
export type Dsvip = 'venju' | 'glott' | 'leitar' | 'oskur' | 'sigur' | 'fyla'
const DSVIPIR: Dsvip[] = ['venju', 'glott', 'leitar', 'oskur', 'sigur', 'fyla'], venju = (): Dsvip => 'venju'
function Drapsfruma({ hnifur, svip = venju }: { hnifur: boolean; svip?: () => Dsvip }) {
  const n = useNet(FOLK)
  return <><Hl g={n.drap} skuggi={einfalt(n.drap)} c={LIT.gul} gl={LJOSARI[LIT.gul]} /><Svipir svip={svip} allir={DSVIPIR} for="drap_" />
    {hnifur && <Fig f={(g, s) => { g.rotation.z = Math.sin(s * 2.7) * 0.07 }} position={[-0.86, -0.2, -0.22]}><Hnifarmur scale={[-1, 1, 1]} /></Fig>}</>
}
/** Bælifruman. Höndin flýtur laus og róar mannskapinn. */
function Baelifruma() {
  const n = useNet(FOLK)
  return <><Hl g={n.baeli} skuggi={einfalt(n.baeli, 0.8)} c={LIT.treg} gl={LJOSARI[LIT.treg]} /><Hl g={n.baeli_gler} c="#17131b" /><mesh geometry={n.baeli_glampi} material={toon('#6d6577')} /><mesh geometry={n.baeli_munnur} material={blek} />
    <Fig f={(g, s) => { g.rotation.z = -0.12 + Math.sin(s * 1.6) * 0.1; g.position.set(0.72, -0.42 + Math.sin(s * 1.6) * 0.05, 0.82) }}><Hl g={n.baeli_hond} skuggi={einfalt(n.baeli_hond)} c={LIT.treg} /></Fig></>
}
function Ungfruma() {
  const n = useNet(FOLK)
  return <><Hl g={n.drap} skuggi={einfalt(n.drap, 0.8)} c="#efe6b4" /><Augu position={[0, 0.1, 0.6]} reid={-0.4} st={0.95} brun={false} /><Bros position={[0, 0, 0.58]} scale={0.7} /></>
}
const SEX = Array.from({ length: 6 }, (_, i) => (i / 6) * Math.PI * 2)
/** Sýkillinn, hér veira, með lyklana út í allar áttir. Svipurinn fylgir því sem er að gerast. */
export function Veira({ svip = () => 'glott', ...r }: { svip?: () => Svip } & ThreeElements['group']) {
  const n = useNet(FOLK)
  return <group {...r}><Hl g={n.veira} skuggi={einfalt(n.veira, 0.7)} c={LIT.veira} gl="#b985da" />{SEX.map((a) => <group key={a} rotation-z={a}><Lykill position={[0, -1.58, 0]} scale={0.95} /><group rotation-z={Math.PI / 6} rotation-x={0.85}><Lykill position={[0, -1.5, 0]} scale={0.8} /></group></group>)}<Andlit svip={svip} /></group>
}
/** Sýnifruma: ský með tenntan kjaft til hægri. */
export function Synifruma(p: ThreeElements['group']) {
  const n = useNet(FOLK)
  return <group {...p}><Hl g={n.syni} skuggi={einfalt(n.syni, 0.92)} c={LIT.gra} gl={LJOSARI[LIT.gra]} /><mesh geometry={n.syni_blettir} material={toon('#98a3a8')} /><Hl g={n.syni_gomur} c="#6b1f38" /><Hl g={n.syni_tunga} c="#d6607f" /><Hl g={n.syni_efri} c="#fffdf6" /><Hl g={n.syni_nedri} c="#fffdf6" /><Hl g={n.syni_auga} c="#fff" /><mesh geometry={n.syni_strik} material={blek} /></group>
}
/** Venjuleg líkamsfruma, sýkt eða heilbrigð. Radíusinn er 1. */
export function Likfruma({ c = LIT.bleik, svip, ...r }: { c?: string; svip: () => Svip } & ThreeElements['group']) {
  return <group {...r}><Hl g={KULA} c={c} gl={LJOSARI[c] ?? '#ffdccb'} /><Andlit svip={svip} /></group>
}
/** Búkur átfrumunnar: kúla sem er slétt að framan, þar sem andlitið er, en bylgjast á jaðrinum. */
const ATBUKUR = (() => {
  const g = new THREE.SphereGeometry(1, 72, 48), p = g.attributes.position, v = new THREE.Vector3()
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const w = 1 - THREE.MathUtils.smoothstep(v.z, 0.2, 0.7), h = Math.hypot(v.x, v.y); v.multiplyScalar(1 + 0.1 * w * Math.min(1, h * 1.6) * Math.sin(Math.atan2(v.y, v.x) * 7 + 0.6)); p.setXYZ(i, v.x, v.y, v.z) }
  g.computeVertexNormals(); return g
})()
/** Reitur á kúlufleti sem er endurreiknaður í hverjum ramma. f gefur horn (til hliðar, upp) fyrir u og v frá 0 til 1. */
function reitur(nu: number, nv: number) {
  const g = new THREE.BufferGeometry(), l = (nu + 1) * (nv + 1), ix: number[] = []
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j; ix.push(a, a + nv + 1, a + nv + 2, a, a + nv + 2, a + 1) }
  g.setIndex(ix); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(l * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(l * 3), 3)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1.2)
  return { g, setja(r: number, f: (u: number, v: number) => [number, number], jafnt = false) {
    const p = g.attributes.position, n = g.attributes.normal
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const [a, b] = f(i / nu, j / nv), k = i * (nv + 1) + j, x = Math.sin(a) * Math.cos(b), y = Math.sin(b), z = Math.cos(a) * Math.cos(b); p.setXYZ(k, x * r, y * r, z * r); if (jafnt) n.setXYZ(k, -0.2, 0.6, 0.77); else n.setXYZ(k, x, y, z) }
    p.needsUpdate = n.needsUpdate = true
  } }
}
/** Tannbilin, breiðust fremst eins og framtennur í fólki. */
const TENNUR = (() => { const b = [0.7, 0.85, 0.95, 1.25, 1.25, 0.95, 0.85, 0.7], h = b.reduce((x, y) => x + y); let s = 0; return [0, ...b.map((x) => (s += x / h))] })()
const MUNNB = 0.66
/** Átfruma með mannstennur. opna gefur 0 fyrir glott og 1 fyrir galopinn munn, annars tyggur hún. Með snua horfir hún til vinstri. */
export function Atfruma({ snua = false, opna, ...r }: { snua?: boolean; opna?: () => number } & ThreeElements['group']) {
  const m = useMemo(() => ({ munnur: reitur(48, 12), tunga: reitur(24, 6), gomar: [reitur(48, 2), reitur(48, 2)], tennur: [reitur(96, 3), reitur(96, 3)], bil: [1, -1].flatMap(() => TENNUR.slice(1, -1).map(() => reitur(1, 4))) }), [])
  useEffect(() => () => { [m.munnur, m.tunga, ...m.gomar, ...m.tennur, ...m.bil].forEach((x) => x.g.dispose()) }, [m])
  const augu = useRef<THREE.Group>(null), bukur = useRef<THREE.Group>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, o = opna ? opna() : Math.max(0, Math.sin(t * 5)) ** 0.8 * 0.55
    // Munnurinn er bogi sem opnast niður. Tennurnar fylgja vörunum og geta því aldrei rekist saman.
    const s = (u: number) => Math.max(0, 1 - (2 * u - 1) ** 2) ** 0.42, x = (u: number) => (2 * u - 1) * MUNNB, mid = (u: number) => -0.1 + 0.15 * (2 * u - 1) ** 2
    const vor = [(u: number) => mid(u) + 0.175 * s(u), (u: number) => mid(u) - (0.175 + 0.42 * o) * s(u)]
    m.munnur.setja(1.004, (u, v) => [x(u), vor[1](u) + (vor[0](u) - vor[1](u)) * v])
    m.tunga.setja(1.01, (u, v) => { const q = 0.27 + 0.46 * u, h = Math.sin(u * Math.PI) ** 0.5 * 0.34 * o; return [x(q), vor[1](q) + 0.1 * o + h * v] })
    vor.forEach((f, i) => {
      const h = i ? 1 : -1, tonn = (u: number) => { let k = 0; while (k < 7 && TENNUR[k + 1] < u) k++; const q = (u - TENNUR[k]) / (TENNUR[k + 1] - TENNUR[k]); return s(u) * (0.171 - 0.03 * Math.abs(2 * q - 1) ** 4) }
      m.gomar[i].setja(1.014, (u, v) => [x(u), f(u) + h * 0.05 * s(u) * (i ? v : 1 - v)], true)
      m.tennur[i].setja(1.02, (u, w) => { const v = i ? w : 1 - w; const g = 0.03 * s(u) * (1 + 0.5 * Math.abs(Math.sin(u * 25))); return [x(u), f(u) + h * (g + (tonn(u) - g) * v)] }, true)
      TENNUR.slice(1, -1).forEach((u, k) => m.bil[i * 7 + k].setja(1.026, (a, v) => [x(u) + (a - 0.5) * 0.017, f(u) + h * s(u) * (0.04 + 0.13 * v)]))
    })
    if (augu.current) { const b = (t * 0.31) % 1; augu.current.scale.y = b > 0.965 ? 0.12 : 1 }
    if (bukur.current) bukur.current.scale.set(1 - o * 0.05, 1 + o * 0.07, 1)
  })
  return <group {...r}><group ref={bukur} rotation-y={snua ? -0.4 : 0}><Hl g={ATBUKUR} c={LIT.at} gl={LJOSARI[LIT.at]} />
    <group ref={augu} position={[0, 0.43, 0]}>{[-1, 1].map((h) => <group key={h} position={[h * 0.25, 0, 0.84]} rotation={[-0.42, h * 0.27, 0]}><Hl g={KULA} c="#fff" scale={[0.17, 0.2, 0.06]} /><mesh geometry={KULA} material={blek} position={[-0.02, -0.03, 0.045]} scale={[0.075, 0.09, 0.03]} /></group>)}</group>
    <Hl g={m.munnur.g} c="#4a1022" /><mesh geometry={m.tunga.g} material={toon('#d65a6e')} />{m.gomar.map((x, i) => <mesh key={i} geometry={x.g} material={toon('#ef9aa4')} />)}{m.tennur.map((x, i) => <mesh key={i} geometry={x.g} material={toon('#fffbee')} />)}{m.bil.map((x, i) => <mesh key={i} geometry={x.g} material={blek} />)}</group></group>
}
/** Frumur sem eru að verða til í mergnum: ungar T-frumur ljósar og B-frumur í sínum lit. */
const SPROTAR: [number, number, string, number][] = [[-1.32, 0.85, '#efe6b4', 0.15], [-0.62, 0.62, LIT.raud, 0.17], [-0.05, 0.75, LIT.bla, 0.14], [0.98, 1.62, LIT.lime, 0.15], [1.5, 1.78, '#efe6b4', 0.15], [-0.3, -0.35, LIT.raud, 0.14], [-0.12, -1.15, '#efe6b4', 0.11], [0.42, 1.12, LIT.gul, 0.12]]
/** Efri endi lærleggs, opnaður að framan svo rauði mergurinn sjáist. */
export function Bein(p: ThreeElements['group']) {
  const n = useNet(FOLK)
  return <group {...p}><Hl g={n.bein} c={LIT.bein} gl="#f6f1df" /><mesh geometry={n.bein_strik} material={blek} /><Hl g={n.mergur} skuggi={einfalt(n.mergur, 0.5)} c={LIT.mergur} /><Hl g={n.mergur_aed} skuggi={einfalt(n.mergur_aed, 0.4)} c="#d23a4c" gl="#f08a8f" /><Hl g={n.mergur_net} skuggi={einfalt(n.mergur_net, 0.35)} c="#ead9b8" gl="#fff6de" /><Hl g={n.mergur_raud} c="#e0525c" gl="#ff9d9d" />{SPROTAR.map(([x, y, c, r], i) => <Fig key={i} position={[x, y, 0.3]} f={(g, s) => { const u = (s * 0.22 + i * 0.37) % 1; g.scale.setScalar(r * (0.35 + 0.65 * Math.sin(u * Math.PI))) }}><Hl g={KULA} c={c} gl="#fff3e2" /></Fig>)}</group>
}
export function Hostarkirtill(p: ThreeElements['group']) {
  const n = useNet(FOLK)
  return <group {...p}>{[n.kirtill_a, n.kirtill_b].map((g, i) => <Hl key={i} g={g} skuggi={einfalt(g, 0.6)} c={LIT.kirtill} gl="#ddc9e6" />)}<mesh geometry={n.kirtill_strik} material={toon('#8a62a0')} /></group>
}
/** Vöðvastæltur handleggur plasmafrumunnar, öxlin er í núlli. hlid -1 er til vinstri. */
export function Handleggur({ hlid, beygja }: { hlid: number; beygja: (s: number) => number }) {
  const n = useNet(FOLK)
  return <group scale={[hlid, 1, 1]}><Fig f={(g, s) => { const b = beygja(s); g.rotation.z = -0.12 + 0.2 * b; g.scale.set(1 - 0.03 * b, 1 + 0.05 * b, 1 + 0.08 * b) }}><Hl g={n.plasma_armur} skuggi={einfalt(n.plasma_armur)} c={LIT.raud} /></Fig></group>
}
/** Plasmafruman öll. */
export function Plasmafruma({ beygja, krona = true, ...r }: { beygja: (s: number) => number; krona?: boolean } & ThreeElements['group']) {
  const n = useNet(FOLK)
  return <group {...r}><Hl g={KULA} c={LIT.raud} gl={LJOSARI[LIT.raud]} /><Hl g={n.stafur_p} c="#fff" /><mesh geometry={n.plasma_nafn} material={blek} />{krona && <Krona position={[0, 1.42, 0]} />}{[-1, 1].map((h) => <group key={h} position={[h * 0.88, -0.02, 0.1]}><Handleggur hlid={h} beygja={beygja} /></group>)}</group>
}
/** Mótefnið í yfirstærð, skimar eftir sýklum. */
export function Motefnahetja(p: ThreeElements['group']) {
  const n = useNet(FOLK), R = LIT.raud, RL = LJOSARI[R]
  return <group {...p}><Hl g={n.hetja} skuggi={einfalt(n.hetja, 0.5)} c={R} gl={RL} /><Hl g={n.hetja_augu} c="#fff" /><mesh geometry={n.hetja_strik} material={blek} /><mesh geometry={n.hetja_skuggi} material={toon('#8c1a21')} />
    <Fig f={(g, s) => { g.rotation.z = Math.sin(s * 1.4) * 0.025 }}><Hl g={n.hetja_skima} skuggi={einfalt(n.hetja_skima)} c={R} /></Fig>
    <Fig f={(g, s) => { g.rotation.z = 0.05 + Math.sin(s * 1.9) * 0.05 }}><Hl g={n.hetja_armur} skuggi={einfalt(n.hetja_armur)} c={R} /><Hl g={n.byssa} c="#9a9fa7" gl="#c5c9cf" /><Hl g={n.byssa_skefti} c="#5d626b" /></Fig></group>
}
/** Frumuhimna: bakhliðin er heil, framhliðin gegnsæ, svo það sem er inni í henni sést. Penninn teiknar aðeins ytri línuna. */
const HIMNA = (() => { const g = new THREE.SphereGeometry(1, 72, 48), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.035 * Math.sin(3 * Math.atan2(y, x) + 0.6) * Math.hypot(x, y) + 0.02 * Math.sin(5 * Math.atan2(y, x)) * Math.hypot(x, y); p.setXYZ(i, x * k, y * k, z) } g.computeVertexNormals(); return g })()
const himnubak = new THREE.MeshToonMaterial({ color: '#8f7aa9', gradientMap: stigi, side: THREE.BackSide })
const himnufram = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color('#d9c6ec') } }, vertexShader: 'varying vec3 n,v;void main(){vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;v=-p.xyz;gl_Position=projectionMatrix*p;}', fragmentShader: 'uniform vec3 c;varying vec3 n,v;void main(){vec3 m=normalize(n);float f=1.-abs(dot(m,normalize(v)));float a=.1+.28*step(.62,f)+.45*step(.94,dot(m,normalize(vec3(-.5,.72,.5))));gl_FragColor=vec4(c,a);\n#include <colorspace_fragment>\n}' })
export function Himna({ children, ...r }: ThreeElements['group']) {
  const nr = useMemo(() => { const m = numeraefni(); m.side = THREE.BackSide; return m }, [])
  return <group {...r}><mesh geometry={HIMNA} material={himnubak} /><mesh geometry={HIMNA} material={nr} layers={LAG} raycast={() => null} />{children}<mesh geometry={HIMNA} material={himnufram} renderOrder={5} raycast={() => null} /></group>
}
/** Minnisfruman: bók inni í frumuhimnu. opin er 0 til 1. */
export function Minnisfruma({ opin, ...r }: { opin: () => number } & ThreeElements['group']) {
  const kap = useRef<THREE.Group>(null)
  useFrame(() => { if (kap.current) kap.current.rotation.y = -1.75 * opin() })
  return <group {...r}><Himna scale={2.15} /><group rotation={[0.12, 0.3, -0.2]} scale={0.8}><Hl g={KUBBUR} c="#f7f3e6" position={[0.02, 0, 0]} scale={[1.75, 2.4, 0.4]} /><Hl g={KUBBUR} c="#75614f" position={[0, 0, -0.26]} scale={[1.95, 2.6, 0.1]} /><Hl g={KUBBUR} c="#75614f" position={[-0.95, 0, 0]} scale={[0.1, 2.6, 0.6]} />
    <group ref={kap} position={[-0.97, 0, 0.27]}><Hl g={KUBBUR} c="#8a735e" position={[0.97, 0, 0]} scale={[1.95, 2.6, 0.1]} /><Letur t={'Minnis-\nfrumur'} litur="#241529" st={0.88} position={[0.97, 0.3, 0.09]} /></group></group></group>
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
