import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import { useGler } from '../hormon/Ahrif'
import { hallaO, hallaP, useHalla } from './halli'

const lerp = THREE.MathUtils.lerp
const lita = (g: THREE.BufferGeometry, c: string) => { const k = new THREE.Color(c), n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) k.toArray(a, i * 3); g.setAttribute('color', new THREE.BufferAttribute(a, 3)); g.deleteAttribute('uv'); return g }
/** Sáðfruma sem snýr í +x. Höfuðið er við x = 0 og halinn nær niður í x = -5. */
function sadgeo() {
  const h = lita(new THREE.SphereGeometry(1, 20, 14).scale(0.55, 0.36, 0.2), '#dfe9ff'), a = lita(new THREE.SphereGeometry(1, 20, 10, 0, 6.2832, 0, 1.25).rotateZ(-Math.PI / 2).scale(0.59, 0.4, 0.235), '#ffb45a')
  const m = lita(new THREE.CylinderGeometry(0.115, 0.13, 1, 10, 6).rotateZ(Math.PI / 2).translate(-0.98, 0, 0), '#ff7f9a'), t = lita(new THREE.CylinderGeometry(0.085, 0.02, 3.6, 7, 34).rotateZ(-Math.PI / 2).translate(-3.25, 0, 0), '#dfe9ff')
  return mergeGeometries([h, a, m, t].map((g) => (g.index ? g.toNonIndexed() : g)))!
}
let GEO: THREE.BufferGeometry | null = null
/** Hópur sáðfrumna með synd í halanum. Stærð 1 gefur um 5,5 á lengd. */
export function Sadfrumur({ n, f, ljos = 0.3, synd = 1 }: { n: number; f: (i: number, t: number, o: THREE.Object3D) => boolean | void; ljos?: number; synd?: number }) {
  const ref = useRef<THREE.InstancedMesh>(null), fall = useRef(f), t = useRef(0), o = useMemo(() => new THREE.Object3D(), []), u = useMemo(() => ({ uT: { value: 0 }, uS: { value: 1 } }), [])
  fall.current = f; GEO ??= sadgeo()
  const m = useMemo(() => {
    const m = new THREE.MeshPhysicalMaterial({ vertexColors: true, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, emissive: '#8fa8d8', emissiveIntensity: ljos })
    m.customProgramCacheKey = () => 'sad'
    m.onBeforeCompile = (s) => { Object.assign(s.uniforms, u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float uT,uS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat b=max(0.,-transformed.x-.3);float w=uT*13.+float(gl_InstanceID)*2.4;transformed.y+=uS*.13*b*sin(b*1.9-w);transformed.z+=uS*.045*b*cos(b*1.9-w);') }
    return m
  }, [])
  useFrame((_, dt) => {
    const k = ref.current; if (!k) return
    t.current += Math.min(dt, 0.05); u.uT.value = t.current; u.uS.value = synd
    for (let i = 0; i < n; i++) { o.position.set(0, 0, 0); o.rotation.set(0, 0, 0); o.scale.setScalar(1); if (fall.current(i, t.current, o) === false) o.scale.setScalar(0); o.updateMatrix(); k.setMatrixAt(i, o.matrix) }
    k.instanceMatrix.needsUpdate = true
  })
  return <instancedMesh ref={ref} args={[GEO, m, n]} frustumCulled={false} raycast={() => null} />
}

/** Líffærahluti sem lýsist þegar hann er valinn og dofnar annars. */
export function Hluti({ g, v, virkt, daufur = 0.5, ...x }: { g: THREE.BufferGeometry; v: Vefjagerd; virkt?: boolean | null; daufur?: number } & Record<string, unknown>) {
  const m = useMemo(() => vefjaefni(v), []), a = useMemo(() => new THREE.Color(v.a), []), b = useMemo(() => new THREE.Color(v.a).multiplyScalar(daufur), []), k = useRef(virkt === false ? 0 : 1)
  useFrame((_, dt) => { k.current += ((virkt === false ? 0 : 1) - k.current) * Math.min(1, dt * 4); m.color.copy(b).lerp(a, k.current); m.emissiveIntensity += ((virkt ? 0.16 : 0) - m.emissiveIntensity) * Math.min(1, dt * 4) })
  return <mesh geometry={g} material={m} raycast={() => null} {...x} />
}
export function braut(p: P3[], n = 400) { const k = new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal'); k.arcLengthDivisions = 1200; const s = k.getSpacedPoints(n - 1); return { s, naest: (x: number, y: number) => { let b = 0, m = 1e9; s.forEach((q, i) => { const d = Math.hypot(q.x - x, q.y - y); if (d < m) { m = d; b = i } }); return b / (n - 1) }, get: (u: number, o: THREE.Vector3) => { const w = Math.min(0.9999, Math.max(0, u)) * (n - 1), i = Math.floor(w); return o.copy(s[i]).lerp(s[Math.min(n - 1, i + 1)], w - i) } } }
const a0 = new THREE.Vector3(), b0 = new THREE.Vector3()
/** Setur hlut á braut og snýr honum í akstursstefnu í xy. */
export function ferd(B: ReturnType<typeof braut>, u: number, o: THREE.Object3D, hlid = 0, d = 0.004) { B.get(u, a0); B.get(Math.min(1, u + d), b0); const h = Math.atan2(b0.y - a0.y, b0.x - a0.x); o.position.copy(a0); o.position.x += -Math.sin(h) * hlid; o.position.y += Math.cos(h) * hlid; o.rotation.set(0, 0, h) }

const LYPPA: P3[] = [2.0, 2.5, 3.14, 3.7, 4.2].map((a) => [3.05 + Math.cos(a) * 2.1, -6.4 + Math.sin(a) * 2.8, 0.42])
const SADRAS: P3[] = [[2.3, -9.0, 0.3], [1.75, -9.5, 0.5], [0.95, -8.4, 0.75], [0.7, -6.6, 0.9], [0.95, -4.2, 1.05], [1.7, -1.8, 1.3], [3.1, 0.8, 1.8], [4.5, 3.6, 2.4], [4.9, 6.6, 2.9], [3.6, 9.2, 3.1], [1.4, 9.75, 2.9], [-0.7, 8.6, 2.3], [-1.25, 6.9, 1.45], [-1.05, 5.3, 1], [-1.2, 4.35, 0.85]]
const URAS: P3[] = [[-0.6, 3.7, 0.5], [0, 3.1, 0.35], [0.5, 2.4, 0.3], [0.7, 1.2, 0.3], [1, 0.2, 0.3], [1.9, -0.35, 0.3], [3.2, -0.1, 0.3], [4.35, 0.1, 0.3], [5.3, -0.7, 0.3], [5.75, -2.2, 0.3], [5.85, -4.2, 0.3], [5.85, -6.1, 0.3], [5.85, -7.1, 0.3]]
const KB = braut([[4.2, -6.6, 0.4], [2.6, -6, 0.4], ...LYPPA, ...SADRAS, ...URAS])
const KU = [0, KB.naest(1.9, -4), KB.naest(2.3, -9), KB.naest(-1.2, 4.35), KB.naest(0.5, 2.4), KB.naest(0.7, 1.2), 1]
const KARLBIL: [number, number][] = [[0, KU[1]], [KU[1], KU[2]], [KU[2], KU[3]], [KU[3] - 0.03, KU[4]], [KU[3], KU[5]], [KU[4], 1]]
export const KS = 0.38
const Slettur = ({ g, a, virkt, z = 0 }: { g: THREE.BufferGeometry; a: string; virkt?: boolean | null; z?: number }) => <Hluti g={g} v={{ a, tid: 3, hryf: 0.008, gljai: 0.25, brun: 0 }} virkt={virkt} position={[0, 0, z]} />
/** Æxlunarfæri karls í miðlínuskurði. stod 0 til 5 fylgir sáðfrumunum. rofin: sáðrásin er skorin í sundur. */
export function Karl({ stod, rofin, nofn = true }: { stod: number; rofin?: boolean; nofn?: boolean }) {
  const g = useNet('aexlun'), v = (...s: number[]) => (stod < 0 ? null : s.includes(stod)), stopp = 0.62
  const klippt = useMemo(() => rofin ? SADRAS.slice(4, 6) : null, [rofin]), cut = useMemo(() => KB.naest(0.95, -4.2) , [])
  return (
    <group scale={KS} position={[0.1, 0, 0]}>
      <Hluti g={g.thvagbladra} v={{ a: '#d8a06a', b: '#9a5f3a', tid: 1.3, hryf: 0.04, tvihlida: true }} virkt={v()} /><Slettur g={g.thvagbladra_flotur} a="#eab98a" virkt={v()} />
      <Hluti g={g.lifbein} v={{ a: '#e8dcc0', b: '#b9a683', tid: 2, hryf: 0.02 }} virkt={v()} /><Slettur g={g.lifbein_flotur} a="#efe4c8" virkt={v()} />
      <Hluti g={g.blodruhals} v={{ a: '#c98ad0', b: '#7f4a92', tid: 2, hryf: 0.04 }} virkt={v(4)} /><Slettur g={g.blodruhals_flotur} a="#d49ada" virkt={v(4)} />
      <Hluti g={g.sadblodrur} v={{ a: '#efc24a', b: '#a87a1e', tid: 2.4, hryf: 0.05 }} virkt={v(3)} /><Hluti g={g.klumbukirtill} v={{ a: '#7fd0b0', b: '#3d8a6c', tid: 4, hryf: 0.03 }} virkt={v(5)} />
      <Hluti g={g.risvefur} v={{ a: '#b8545c', b: '#7a2c38', tid: 3, hryf: 0.05 }} virkt={v(5)} /><Slettur g={g.risvefur_flotur} a="#c4646a" virkt={v(5)} />
      <Hluti g={g.svampur} v={{ a: '#d88088', b: '#a14d5a', tid: 3, hryf: 0.05 }} virkt={v(5)} /><Slettur g={g.svampur_flotur} a="#e2949a" virkt={v(5)} z={0.01} />
      <Hluti g={g.thvagras} v={{ a: '#f2d29a', b: '#c79a55', tid: 4, hryf: 0.01 }} virkt={v(4, 5)} /><Hluti g={g.sadfallsras} v={{ a: '#9ab8e8', b: '#5a78b0', tid: 4, hryf: 0.01 }} virkt={v(3, 4)} />
      <Hluti g={g.eista} v={{ a: '#efe2da', b: '#c0a49c', tid: 1.6, hryf: 0.02, tvihlida: true }} virkt={v(0)} /><Slettur g={g.eista_flotur} a="#f6ece4" virkt={v(0)} />
      <Hluti g={g.sadpiplur} v={{ a: '#eab49a', b: '#b06a58', tid: 3, hryf: 0.02 }} virkt={v(0)} /><Hluti g={g.eistnalyppa} v={{ a: '#e88a7a', b: '#a8483f', tid: 3, hryf: 0.015 }} virkt={v(1)} />
      <Hluti g={g.sadras} v={{ a: '#8fb0ea', b: '#4a68a8', tid: 3, hryf: 0.015 }} virkt={v(2)} />
      {klippt && <group position={[0.92, -4.2, 0.75]}><mesh rotation={[0, 0, 0.1]}><cylinderGeometry args={[0.42, 0.42, 0.7, 24]} /><meshBasicMaterial color="#160a10" /></mesh>{[-1, 1].map((s) => <mesh key={s} position={[0, s * 0.42, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.27, 0.09, 12, 28]} /><meshPhysicalMaterial color="#e8eef8" metalness={0.5} roughness={0.25} /></mesh>)}</group>}
      <Sadfrumur n={70} f={(i, t, o) => {
        const [a, b] = rofin ? [KU[1], cut - 0.012] : KARLBIL[Math.max(0, stod)], w = slembi(i) + t * (stod === 5 ? 0.16 : 0.07), u = rofin ? Math.min(1, (w % 1.6)) : w % 1
        if (!rofin && stod === 0) { const q = w % 1, r = slembi(i, 1), h = (slembi(i, 2) - 0.5) * 2.3, x = lerp(4.3 - 0.2 * Math.abs(h), 1.7, q); o.position.set(x, -6.4 + h * 1.55 * (0.35 + 0.65 * (1 - q)), 0.35 + r * 0.2); o.rotation.z = Math.PI + h * 0.4; o.scale.setScalar(0.085 * Math.min(1, q * 8, (1 - q) * 8)); return }
        ferd(KB, lerp(a, b, u), o, (slembi(i, 3) - 0.5) * (stod === 1 ? 0.5 : 0.24)); o.position.z += slembi(i, 4) * 0.12; o.rotation.z += 0.25 * Math.sin(t * 3 + i); o.scale.setScalar(0.085 * Math.min(1, u * 10, rofin ? 1 : (1 - u) * 10))
      }} />
      {stod === 3 && <Agnir n={46} litur="#ffd84a" ljos={0.7} r={0.13} f={(i, t, o) => { const u = (slembi(i) + t * 0.22) % 1, a: P3 = [-1.9 - slembi(i, 1) * 0.5, 5.2 + slembi(i, 2) * 2.2, 1.4]; const q = mjuk(0, 0.55, u), k = mjuk(0.5, 1, u); o.position.set(lerp(lerp(a[0], -1.1, q), 0.45, k), lerp(lerp(a[1], 4.1, q), 2.5, k), lerp(1.4, 0.45, k)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />}
      {stod === 4 && <Agnir n={52} litur="#eec2f4" ljos={0.6} r={0.12} f={(i, t, o) => { const u = (slembi(i) + t * 0.3) % 1, a = slembi(i, 1) * 6.283; o.position.set(lerp(0.35 + Math.cos(a) * 1.35, 0.5, u), lerp(2.75 + Math.sin(a) * 1.1, 2.2 + 0.5 * Math.sin(a), u), 0.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />}
      {stod === 5 && <Agnir n={18} litur="#8ff0cc" ljos={0.6} r={0.1} f={(i, t, o) => { const u = (slembi(i) + t * 0.3) % 1; o.position.set(lerp(0.05, 1 + slembi(i, 1), u), lerp(0.55, -0.1 - 0.2 * slembi(i, 1), u), 0.55); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />}
      {nofn && <>
        {stod < 0 && !rofin && <Merki position={[1.7, 6.6, 0.2]} texti="Þvagblaðra" flokkur="daufur" />}
        {(stod === 0 || stod < 0) && <Merki position={[4.7, -6.8, 0.3]} hlid={80} texti="Eista" flokkur="lina" />}{stod === 0 && <Merki position={[3.4, -5.2, 0.3]} hlid={130} texti="Sáðpíplur" flokkur="lina" />}
        {(stod === 1 || rofin) && <Merki position={[1, -6.6, 0.4]} hlid={-60} texti="Eistnalyppa" flokkur="lina" />}{(stod === 2 || rofin) && <Merki position={[4.8, 5.5, 2.6]} hlid={50} texti="Sáðrás" flokkur="lina" />}
        {stod === 3 && <><Merki position={[-2.3, 6.4, 0.9]} hlid={-24} texti="Sáðblaðra" flokkur="lina" /><Merki position={[-0.4, 3.5, 0.3]} hlid={150} texti="Sáðfallsrás" flokkur="lina daufur" /></>}
        {(stod === 4) && <Merki position={[1.7, 2.6, 0.3]} hlid={130} texti="Blöðruhálskirtill" flokkur="lina" />}{stod === 4 && <Merki position={[1.7, 6.6, 0.2]} texti="Þvagblaðra" flokkur="daufur" />}
        {stod === 5 && <><Merki position={[5.85, -4.4, 0.3]} hlid={80} texti="Þvagrás" flokkur="lina" /><Merki position={[0.05, 0.55, 0.4]} hlid={-46} texti="Klumbuþvagrásarkirtill" flokkur="lina" /><Merki position={[6.6, 0.6, 0.2]} hlid={60} texti="Risvefur" flokkur="lina daufur" /></>}
        {rofin && <Merki position={[1.1, -4.2, 0.9]} hlid={-70} texti="Skorið á sáðrásina" flokkur="lina fremst" />}
      </>}
    </group>
  )
}

export const FS = 0.43
const KVB = [1, -1].map((s) => braut(([[0.1, -14.6, 0.12], [0.05, -11, 0.12], [0, -8.2, 0.12], [0, -7.3, 0.08], [0, -6, 0.08], [0, -4.8, 0.08], [0.1, -3.6, 0.1], [0.45, -2.3, 0.1], [1, -1.55, 0.1], [1.42, -1.2, 0.08], [1.85, -1.1, 0.06], [2.35, -1.02, 0.06], [3.2, -1, -0.02], [4.1, -0.85, -0.17], [5, -0.35, -0.28], [5.72, 0.55, -0.3], [5.98, 1.65, -0.2], [5.62, 2.7, 0.03], [4.85, 3.3, 0.25], [3.95, 3.35, 0.45], [3.25, 2.85, 0.55]] as P3[]).map(([x, y, z]): P3 => [x * s, y, z])))
const FU = [0, KVB[0].naest(0, -7.3), KVB[0].naest(1.42, -1.2), KVB[0].naest(5.95, 1.9), 1]
export type Vorn = 'ekkert' | 'smokkur' | 'hetta' | 'pilla' | 'lykkja' | 'bond' | 'saedi'
const VSTOPP: Partial<Record<Vorn, number>> = { hetta: FU[1] - 0.02, pilla: FU[1] + 0.03, lykkja: FU[2] - 0.06, bond: KVB[0].naest(3.2, -1) - 0.012, smokkur: 0.22, saedi: 0.2 }
/** Í skurði að framan er réttara úr leginu, annars sæist holið ekki. */
export const HK = 0.4
/** Setur börnin á réttan stað og stefnu í hallanum. */
function Sett({ p, k, r = 0, children }: { p: P3; k: number; r?: number; children: ReactNode }) { const o = useMemo(() => { const o = new THREE.Object3D(); o.position.set(...p); o.rotation.z = r; hallaO(o, k); return o }, [k]); return <group position={o.position} quaternion={o.quaternion}>{children}</group> }
export type Syn = 'utan' | 'hlid' | 'framan'
/** Æxlunarfæri konu. syn: óskorin að utan í líkamsstöðu, skorin eftir miðju séð frá hlið, eða framhlutinn tekinn af. stod 0 til 2 fylgir sáðfrumunum: leggöng, leg, eggjaleiðari. val lýsir upp einn hluta. */
export function Kona({ stod = -1, vorn, syn = 'framan', val, egg = true, nofn = true, saedi = true, children }: { stod?: number; vorn?: Vorn; syn?: Syn; val?: string | null; egg?: boolean; nofn?: boolean; saedi?: boolean; children?: ReactNode }) {
  const heil = syn !== 'framan', hlid = syn === 'hlid', k = heil ? 1 : HK, g = useHalla(useNet('kven'), k, hlid), P = (x: number, y: number, z: number) => hallaP([x, y, z], k), v = (id: string, s = -1) => (val ? id.split(' ').includes(val) : stod < 0 ? null : s === stod), gler = useGler('#ffe2c8', 1.1), kragi = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (kragi.current) kragi.current.rotation.z = clock.elapsedTime * 0.1 })
  const st = vorn ? VSTOPP[vorn] : undefined, B: [number, number] = vorn ? [0, st ?? FU[3]] : stod === 0 ? [0, FU[1]] : stod === 1 ? [FU[1] - 0.03, FU[2]] : [FU[2], FU[3]], n = vorn ? 110 : [150, 60, 14][Math.max(0, stod)]
  return (
    <group scale={FS} position={heil ? [0.35, 2.9, hlid ? 0 : -0.4] : [0.35, 2.55, -0.3]}>
      {syn !== 'utan' && <><Hluti g={g.blaaedar} v={{ a: '#5068b4', b: '#2c3c78', tid: 3, hryf: 0.005 }} virkt={v('aedar')} daufur={0.6} /><Hluti g={g.slagaedar} v={{ a: '#d8362e', b: '#8f1a18', tid: 3, hryf: 0.005 }} virkt={v('aedar')} daufur={0.6} /></>}
      <Hluti g={syn === 'utan' ? g.stokkbond_ut : g.stokkbond} v={{ a: '#d8b49a', tid: 3 }} virkt={v('bond')} /><Hluti g={syn === 'utan' ? g.kogur_ut : g.kogur} v={syn === 'utan' ? { a: '#d98c6e', b: '#a35540', tid: 2.6, hryf: 0.008, gljai: 0.5 } : { a: '#e07f80', b: '#a8465a', tid: 2.6, hryf: 0.008, gljai: 0.7 }} virkt={v('kogur', 2)} />
      {heil ? <>
        {!hlid && <><Hluti g={g.blaaedar_net} v={{ a: '#6a6a9c', b: '#45456e', tid: 3, hryf: 0.004 }} virkt={v('aedar')} daufur={0.6} /><Hluti g={g.slagaedar_net} v={{ a: '#b5362c', b: '#7c1f1a', tid: 3, hryf: 0.004 }} virkt={v('aedar')} daufur={0.6} /></>}
        {hlid ? <>
          <Hluti g={g.leg_h} v={{ a: '#d9797a', b: '#a8484f', tid: 0.9, hryf: 0.012, gljai: 0.55 }} virkt={v('leg leghals vodvi')} /><Hluti g={g.leg_h_flotur} v={{ a: '#d98a88', b: '#b05a60', tid: 2, hryf: 0.004, gljai: 0.35, brun: 0 }} virkt={v('leg leghals vodvi')} />
          <Hluti g={g.slima_h} v={{ a: '#a8232f', b: '#6a1020', tid: 3, hryf: 0.006, gljai: 0.7 }} virkt={v('leg slima')} /><Hluti g={g.slima_h_flotur} v={{ a: '#c23a40', b: '#8a1c28', tid: 3, hryf: 0.004, gljai: 0.4, brun: 0 }} virkt={v('leg slima')} />
          <Hluti g={g.leggong_h} v={{ a: '#cf7078', b: '#94404c', tid: 2.2, hryf: 0.008, gljai: 0.7 }} virkt={v('leggong')} /><Hluti g={g.leggong_h_flotur} v={{ a: '#e8b0a8', b: '#c88480', tid: 3, hryf: 0.01, gljai: 0.35, brun: 0 }} virkt={v('leggong')} />
          <Hluti g={g.bladra_h} v={{ a: '#d9a45e', b: '#9c6a32', tid: 1.6, hryf: 0.01, gljai: 0.6 }} virkt={v('bladra thvagras')} /><Hluti g={g.bladra_h_flotur} v={{ a: '#efc890', b: '#d09a5c', tid: 2.4, hryf: 0.004, gljai: 0.3, brun: 0 }} virkt={v('bladra thvagras')} />
          <Hluti g={g.endatharmur_h} v={{ a: '#a86a58', b: '#6e3a30', tid: 1.6, hryf: 0.01, gljai: 0.5 }} virkt={v('endatharmur')} /><Hluti g={g.endatharmur_h_flotur} v={{ a: '#cf9a84', b: '#a86c5a', tid: 2.4, hryf: 0.004, gljai: 0.3, brun: 0 }} virkt={v('endatharmur')} />
          <Hluti g={g.sambryskja_h} v={{ a: '#e6dcc4', b: '#b8a888', tid: 2, hryf: 0.01 }} virkt={v('sambryskja')} /><Hluti g={g.sambryskja_h_flotur} v={{ a: '#dfe4e4', b: '#b4c0c4', tid: 3, hryf: 0.004, gljai: 0.3, brun: 0 }} virkt={v('sambryskja')} />
          <Hluti g={g.snipur_h} v={{ a: '#c9707c', b: '#94404e', tid: 1.8, hryf: 0.01, gljai: 0.6 }} virkt={v('snipur')} /><Hluti g={g.snipur_h_flotur} v={{ a: '#d88a90', b: '#a85460', tid: 5, hryf: 0.01, gljai: 0.3, brun: 0 }} virkt={v('snipur')} />
        </> : <><Hluti g={g.leg_heilt} v={{ a: '#d9a184', b: '#ab6a52', tid: 0.9, hryf: 0.012, gljai: 0.3 }} virkt={v('leg leghals')} /><Hluti g={g.leggong_heil} v={{ a: '#c98f7c', b: '#96594c', tid: 1.4, hryf: 0.012, tvihlida: true }} virkt={v('leggong')} />{val === 'snipur' && <Hluti g={g.snipur} v={{ a: '#c9707c', b: '#94404e', tid: 1.8, hryf: 0.01, gljai: 0.6 }} virkt />}</>}
        <Hluti g={hlid ? g.leidarar_hlid : g.leidarar_heilir} v={syn === 'utan' ? { a: '#e0a882', b: '#b4704e', tid: 1.6, hryf: 0.01, gljai: 0.4 } : { a: '#e08c86', b: '#b4545a', tid: 1.6, hryf: 0.01, gljai: 0.6 }} virkt={v('leidari')} /><Hluti g={hlid ? g.stokkur_hlid : g.stokkur_heill} v={hlid ? { a: '#e29a88', b: '#b86058', tid: 1.5, hryf: 0.012, gljai: 0.5 } : { a: '#ecdcc4', b: '#bfa283', tid: 1.5, hryf: 0.012, gljai: 0.45 }} virkt={v('stokkur')} />
        {(hlid || val === 'snipur') && <Hluti g={g.klumbur} v={{ a: '#a8506a', b: '#743048', tid: 1.8, hryf: 0.012, gljai: 0.6 }} virkt={v('snipur')} />}
      </> : <>
        <Hluti g={g.leg} v={{ a: '#c85f66', b: '#8f3440', tid: 1.6, hryf: 0.015 }} virkt={v('leg leghals vodvi', 1)} /><Hluti g={g.leg_flotur} v={{ a: '#d98a88', b: '#b05a60', tid: 2, hryf: 0.004, gljai: 0.35, brun: 0 }} virkt={v('leg leghals vodvi', 1)} />
        <Hluti g={g.slima} v={{ a: '#a8232f', b: '#6a1020', tid: 3, hryf: 0.006, gljai: 0.7 }} virkt={v('leg slima', 1)} /><Hluti g={g.slima_flotur} v={{ a: '#c23a40', b: '#8a1c28', tid: 3, hryf: 0.004, gljai: 0.4, brun: 0 }} virkt={v('leg slima', 1)} />
        <Hluti g={g.leggong} v={{ a: '#cf7078', b: '#94404c', tid: 2.2, hryf: 0.008, gljai: 0.7 }} virkt={v('leggong', 0)} /><Hluti g={g.leggong_flotur} v={{ a: '#e0a09c', b: '#c07a78', tid: 3, hryf: 0.01, gljai: 0.35, brun: 0 }} virkt={v('leggong', 0)} />
        <Hluti g={g.leidarar} v={{ a: '#d9807c', b: '#a84c56', tid: 2, hryf: 0.01, gljai: 0.6 }} virkt={v('leidari', 2)} /><Hluti g={g.leidarar_inn} v={{ a: '#c8505c', b: '#8a2c40', tid: 3, hryf: 0.008, gljai: 0.7, tvihlida: true }} virkt={v('leidari', 2)} /><Hluti g={g.leidarar_flotur} v={{ a: '#eda8a0', b: '#cf7f80', tid: 3, hryf: 0.01, gljai: 0.35, brun: 0, tvihlida: true }} virkt={v('leidari', 2)} />
        <Hluti g={g.stokkur} v={{ a: '#ecd0b4', b: '#c9927c', tid: 2, hryf: 0.012, tvihlida: true }} virkt={v('stokkur', 2)} /><Hluti g={g.stokkur_flotur} v={{ a: '#e6bca0', b: '#c08a74', tid: 2.4, hryf: 0.005, gljai: 0.35, brun: 0 }} virkt={v('stokkur', 2)} />
        <Hluti g={g.eggbu} v={{ a: '#a888c8', b: '#75559a', tid: 5, hryf: 0.008, gljai: 0.8, tvihlida: true }} virkt={v('stokkur eggbu', 2)} /><Hluti g={g.eggbu_flotur} v={{ a: '#cdb0e2', b: '#9a78b8', tid: 8, hryf: 0.01, brun: 0 }} virkt={v('stokkur eggbu', 2)} />{/* pillan kemur í veg fyrir egglos svo ekkert gulbú myndast */}{vorn !== 'pilla' && <><Hluti g={g.gulbu} v={{ a: '#f0bc3a', b: '#b87a1c', tid: 5, hryf: 0.015, tvihlida: true }} virkt={v('stokkur gulbu', 2)} /><Hluti g={g.gulbu_flotur} v={{ a: '#f6cc58', b: '#cf9428', tid: 6, hryf: 0.015, brun: 0 }} virkt={v('stokkur gulbu', 2)} /></>}
      </>}
      {egg && !heil && vorn !== 'pilla' && <group position={P(5.95, 1.9, -0.08)}><mesh><sphereGeometry args={[0.2, 32, 24]} /><meshPhysicalMaterial color="#ffd98a" emissive="#ffb84a" emissiveIntensity={0.5} roughness={0.35} /></mesh><mesh material={gler} renderOrder={5}><sphereGeometry args={[0.27, 32, 24]} /></mesh><group ref={kragi}><Agnir n={22} litur="#ffc9a0" ljos={0.2} f={(i, _t, o) => { const w = (i / 22) * 6.283; o.position.set(Math.cos(w) * 0.32, Math.sin(w) * 0.32, 0) }}><sphereGeometry args={[0.05, 10, 8]} /></Agnir></group></group>}
      {saedi && (stod >= 0 || vorn) && <Sadfrumur n={n} f={(i, t, o) => {
        const e = i % 2, w = slembi(i) + t * (stod === 2 ? 0.05 : 0.06), bid = vorn && st ? 2.2 : 1, z = w % bid, u = Math.min(1, z), k = lerp(B[0], B[1], u), vid = k < FU[1] ? 1.5 * mjuk(0, 0.05, FU[1] - k) + 0.12 : k < FU[2] ? 0.12 + 0.75 * mjuk(FU[1] + 0.09, FU[2] - 0.09, k) * (1 - mjuk(FU[2] - 0.07, FU[2], k)) : 0.07 + 0.36 * mjuk(FU[2] + 0.12, FU[3], k)
        ferd(KVB[e], k, o, (slembi(i, 1) - 0.5) * vid); if (z > 1) { o.position.x += 0.12 * Math.sin(t * 1.3 + i); o.position.y -= slembi(i, 2) * (vorn === 'bond' ? 0.05 : 0.5); o.rotation.z += 0.7 * Math.sin(t * 0.8 + i * 2) }
        o.position.z += slembi(i, 3) * 0.15; o.rotation.z += 0.35 * Math.sin(t * 2.6 + i); hallaO(o, HK); if (vorn === 'saedi' && z > 0.55) { o.scale.setScalar(0.1 * Math.max(0, 1 - (z - 0.55) * 1.2)); return } o.scale.setScalar(0.1 * Math.min(1, u * 14, z > 1 ? (bid - z) * 5 : bid === 1 ? (1 - u) * 14 : 1))
      }} />}
      {vorn === 'smokkur' && <Sett p={[0, -12.6, 0.2]} k={k}><mesh renderOrder={5} scale={[1, 1, 0.5]}><capsuleGeometry args={[0.95, 3.2, 16, 40]} /><meshPhysicalMaterial color="#cfe6ff" transparent opacity={0.28} roughness={0.1} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} /></mesh><mesh material={gler} scale={[1, 1, 0.5]} renderOrder={6}><capsuleGeometry args={[0.97, 3.2, 16, 40]} /></mesh></Sett>}
      {vorn === 'hetta' && <Sett p={[0, -7.75, 0]} k={k}><mesh rotation={[Math.PI, 0, 0]} scale={[1, 0.62, 0.7]}><sphereGeometry args={[1.32, 48, 20, 0, 6.2832, 0, 1.55]} /><meshPhysicalMaterial color="#ffb45a" roughness={0.3} clearcoat={0.8} side={THREE.DoubleSide} /></mesh></Sett>}
      {vorn === 'lykkja' && <Sett p={[0, -1.78, 0.12]} k={k}>{[[0, 0, 1.7, Math.PI / 2], [0, -1.05, 2.1, 0]].map(([x, y, l, r], i) => <mesh key={i} position={[x, y, 0]} rotation={[0, 0, r]}><capsuleGeometry args={[0.075, l, 8, 16]} /><meshPhysicalMaterial color="#f2f0ea" roughness={0.3} /></mesh>)}<Agnir n={16} litur="#d8834a" ljos={0.15} f={(i, _t, o) => { o.position.set(0, -0.45 - i * 0.09, 0); o.rotation.x = Math.PI / 2 }}><torusGeometry args={[0.1, 0.035, 8, 18]} /></Agnir><Agnir n={30} litur="#ffb07a" ljos={0.7} r={0.04} f={(i, t, o) => { const u = (slembi(i) + t * 0.2) % 1, w = slembi(i, 1) * 6.283; o.position.set(Math.cos(w) * u * 0.7, -0.7 + Math.sin(w) * u * 0.6, 0.05); o.scale.setScalar(1 - u) }} /></Sett>}
      {vorn === 'bond' && [1, -1].map((s) => <Sett key={s} p={[s * 3.2, -1, -0.02]} r={s * 0.1} k={k}><mesh><boxGeometry args={[0.42, 0.85, 0.8]} /><meshPhysicalMaterial color="#8fa4c4" metalness={0.15} roughness={0.55} /></mesh></Sett>)}
      {vorn === 'pilla' && <Sett p={[0, -6.55, 0.12]} k={k}><mesh scale={[0.21, 1.1, 0.16]}><sphereGeometry args={[1, 32, 24]} /><meshPhysicalMaterial color="#bfe0b0" roughness={0.15} clearcoat={1} emissive="#6a9a5a" emissiveIntensity={0.3} /></mesh></Sett>}
      {vorn === 'saedi' && <Agnir n={70} litur="#8ff0cc" ljos={0.5} r={0.09} f={(i, t, o) => { o.position.set((slembi(i) - 0.5) * 1.7, -13.6 + slembi(i, 1) * 5.4 + 0.1 * Math.sin(t + i), 0.2 + slembi(i, 2) * 0.2); hallaO(o, HK) }} />}
      {nofn && <>
        {(stod === 0 || stod < 0) && !vorn && <Merki position={P(1.3, -11.5, 0.2)} hlid={60} texti="Leggöng" flokkur="lina" />}{(stod === 0 || stod < 0) && <Merki position={P(0.9, -6.9, 0.1)} hlid={vorn ? 60 : 80} texti="Legháls" flokkur="lina" />}
        {(stod === 1 || (stod < 0 && !vorn)) && <Merki position={P(1.9, -2.4, 0.1)} hlid={70} texti="Leg" flokkur="lina" />}{stod === 1 && <><Merki position={P(-1.1, -1.9, 0.1)} hlid={-120} texti="Legslíma" flokkur="lina" /><Merki position={P(-1.7, -3.1, 0.1)} hlid={-86} texti="Vöðvalag" flokkur="lina daufur" /></>}
        {(stod === 2 || (stod < 0 && !vorn)) && <><Merki position={P(6.35, 1, 0.1)} hlid={30} texti="Eggjaleiðari" flokkur="lina" /><Merki position={P(4.35, 0.1, 0.2)} texti="Eggjastokkur" flokkur="daufur" /></>}{stod === 2 && <><Merki position={P(6.15, 2, 0.2)} hlid={24} texti="Egg" flokkur="lina fremst" /><Merki position={P(2.7, 1.7, 0.7)} hlid={-40} texti="Kögur" flokkur="lina daufur" /></>}
        {vorn === 'smokkur' && <Merki position={P(0.95, -12.4, 0.3)} hlid={60} texti="Sáðfrumurnar komast ekki út" flokkur="lina fremst" />}{vorn === 'hetta' && <Merki position={P(1.2, -8.2, 0.3)} hlid={60} texti="Hettan lokar leghálsinum" flokkur="lina fremst" />}{vorn === 'lykkja' && <Merki position={P(0.9, -1.95, 0.3)} hlid={-190} texti="Koparlykkja" flokkur="lina fremst" />}{vorn === 'bond' && <Merki position={P(3.2, -1.75, 0.3)} hlid={0} texti="Lokað" flokkur="fremst" />}{vorn === 'pilla' && <><Merki position={P(-0.2, -6.3, 0.3)} hlid={-90} texti="Þykkara leghálsslím" flokkur="lina fremst" /><Merki position={P(4.3, 0.2, 0.3)} texti="Ekkert egglos" flokkur="fremst" /></>}{vorn === 'saedi' && <Merki position={P(0.9, -10.5, 0.3)} hlid={60} texti="Efnið drepur sáðfrumur" flokkur="lina fremst" />}
      </>}
      {children}
    </group>
  )
}

/* ---------- Sáðpípla í þversniði ---------- */
const HR: { n: number; R: number; r: number; c: string }[] = [{ n: 30, R: 3.05, r: 0.27, c: '#c98a6a' }, { n: 22, R: 2.48, r: 0.33, c: '#e0a050' }, { n: 24, R: 1.95, r: 0.22, c: '#e8c45a' }, { n: 28, R: 1.52, r: 0.16, c: '#f2e29a' }]
export const PIPLA = { test: 0, sad: 0, inh: 0 }
/** Stýring eistans: LH á Leydig-frumur og FSH á Sertoli-frumur. */
export function Pipla({ lh, fsh, nofn }: { lh: boolean; fsh: boolean; nofn: boolean }) {
  const g = useNet('sjuk'), L = useMjukt(lh ? 1 : 0, 1), F = useMjukt(fsh ? 1 : 0, 1), T = useRef(0.1), S = useRef(0.1), I = useRef(0), sert = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#7fa8d8', transparent: true, opacity: 0.42, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), []), him = useMemo(() => vefjaefni({ a: '#d88a92', b: '#9a4a58', tid: 3, hryf: 0.02 }), [])
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05); T.current += (0.1 + 0.9 * L.current - T.current) * dt * 0.8; S.current += (0.08 + 0.92 * F.current * T.current - S.current) * dt * 0.6; I.current += (S.current * F.current - I.current) * dt * 0.5; Object.assign(PIPLA, { test: T.current, sad: S.current, inh: I.current }) })
  const LEY: P3[] = [[4.1, 2.2, -0.2], [4.5, 1.5, 0], [3.85, 1.6, 0.25], [4.3, -2.1, 0.1], [3.9, -2.7, 0.2], [-3.7, 2.5, 0], [-3.1, 2.95, 0.2], [-3.7, -2.6, 0.1]]
  return (
    <group position={[0.7, 0.05, 0]} scale={0.92}>
      <mesh material={him} position={[0, 0, -1.1]} raycast={() => null}><torusGeometry args={[3.38, 0.13, 16, 100]} /></mesh><mesh material={him} raycast={() => null}><torusGeometry args={[3.38, 0.1, 16, 100]} /></mesh>
      {HR.map((h, k) => <Agnir key={k} n={h.n * 3} litur={h.c} ljos={0.08} f={(i, t, o) => { const r = Math.floor(i / h.n), a = ((i % h.n) / h.n) * 6.283 + r * 0.13 + k * 0.2; const vis = k < 1 ? 1 : 0.35 + 0.65 * Math.min(1, S.current * 1.4 - k * 0.12); if (slembi(i, k) > vis) return false; o.position.set(Math.cos(a) * h.R, Math.sin(a) * h.R, -r * 0.55 + 0.05 * Math.sin(t + i)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(h.r * 1.05) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>)}
      {Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * 6.283 + 0.17; return <mesh key={i} material={sert} position={[Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0.1]} rotation={[0, 0, a]} scale={[0.98, 0.3, 0.42]} renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh> })}
      <Sadfrumur n={54} synd={0.8} f={(i, t, o) => { if (slembi(i, 7) > S.current) return false; const a = (i / 54) * 6.283 + slembi(i) * 0.1, u = (slembi(i, 1) + t * 0.05) % 1; if (i % 3) { o.position.set(Math.cos(a) * 1.22, Math.sin(a) * 1.22, -slembi(i, 2) * 1.2 + 0.2); o.rotation.z = a; o.scale.setScalar(0.16) } else { const w = a + t * 0.2; o.position.set(Math.cos(w) * 0.55 * slembi(i, 3), Math.sin(w) * 0.55 * slembi(i, 3), lerp(-1.6, 2.4, u)); o.rotation.set(0, -1.2, w); o.scale.setScalar(0.16 * Math.min(1, u * 6, (1 - u) * 6)) } }} />
      <Agnir n={LEY.length} litur="#e8743c" ljos={0.12} f={(i, t, o) => { o.position.set(...LEY[i]); o.rotation.set(i, i, t * 0.05); o.scale.setScalar(0.42 + 0.05 * L.current * Math.sin(t * 2 + i)) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
      <Agnir n={60} litur="#ffd84a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 4) > T.current) return false; const p = LEY[i % LEY.length], u = (slembi(i) + t * 0.13) % 1, a = Math.atan2(p[1], p[0]) + (slembi(i, 1) - 0.5) * 1.6; o.position.set(lerp(p[0], Math.cos(a) * 2.3, u), lerp(p[1], Math.sin(a) * 2.3, u), 0.5 + 0.2 * Math.sin(i)); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
      <Agnir n={36} litur="#5ab0ff" ljos={1} r={0.075} f={(i, t, o) => { if (slembi(i, 4) > L.current) return false; const p = LEY[i % 5], u = (slembi(i) + t * 0.17) % 1; o.position.set(lerp(6.2, p[0] + 0.35, u), lerp(3.4 * (p[1] > 0 ? 1 : -1), p[1], u) + 0.3 * Math.sin(u * 5 + i), 0.5); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
      <Agnir n={40} litur="#c48aff" ljos={1} r={0.075} f={(i, t, o) => { if (slembi(i, 4) > F.current) return false; const a = (Math.floor(slembi(i, 2) * 4 - 1.5) / 9) * 6.283 + 0.17, u = (slembi(i) + t * 0.17) % 1; o.position.set(lerp(6.2, Math.cos(a) * 2.6, u), lerp((slembi(i, 1) - 0.5) * 2, Math.sin(a) * 2.6, u), 0.7); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
      <Agnir n={22} litur="#7fe0b0" ljos={0.9} r={0.08} f={(i, t, o) => { if (slembi(i, 4) > I.current * 1.1) return false; const a = 0.17 + ((i % 3) - 1) * 0.698, u = (slembi(i) + t * 0.12) % 1; o.position.set(lerp(Math.cos(a) * 2.6, 6.4, u), lerp(Math.sin(a) * 2.6, -0.9 + slembi(i, 1), u), 0.8); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
      {nofn && <><Merki position={[-2.15, 2.15, 0.4]} hlid={-60} texti="Sáðstofnfruma (2n)" flokkur="lina" /><Merki position={[-2.48, 0.35, 0.4]} hlid={-80} texti="Sáðmóðurfruma (2n)" flokkur="lina" /><Merki position={[-1.85, -0.6, 0.4]} hlid={-122} texti="Eftir meiósu I (n)" flokkur="lina daufur" /><Merki position={[-1.25, -0.95, 0.4]} hlid={-168} texti="Sáðfrumuvísir (n)" flokkur="lina daufur" /><Merki position={[0, 0.1, 0.9]} texti="Sáðfrumur (n)" /></>}
      <Merki position={[1.95, -1.4, 0.6]} hlid={90} texti="Sertoli-fruma" flokkur="lina" /><Merki position={[4.35, 2.3, 0.4]} hlid={16} texti="Leydig-frumur" />
    </group>
  )
}
