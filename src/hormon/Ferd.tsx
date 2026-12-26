import { lazy, useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree, type ThreeEvent } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import LEIDIR from '../data/leidir.json'
import { KIRTLAR, MARK, type Hormon, type Kirtill, type Mark } from './gogn'

type P3 = [number, number, number]
const Hudfita = lazy(() => import('../fitan/Hudfita'))
const L = LEIDIR as unknown as Record<'slag' | 'blaa' | 'port' | 'lungut' | 'lunginn', Record<string, P3[]>>
export const FERD = { t: 0, hradi: 1 }
/** Fasar ferðarinnar: 0 losun, 1 til hjartans, 2 um lungun, 3 með slagæðum, 4 komið á markstað. */
export type Fasi = 0 | 1 | 2 | 3 | 4
const LOSUN = 1.5, BLAA = 2.6, LUNGU = 2.2, HRADI = 3
const STADIR = ['heili', 'hals', 'halsh', 'hjarta', 'lifur', 'bris', 'nyrav', 'nyrah', 'tharmar', 'laeriv', 'laerih', 'kalfiv', 'kalfih', 'handv', 'handh', 'fotv', 'foth']

export class Leid {
  p: Float32Array; l: number
  constructor(pt: P3[], n = 160) {
    const q = pt.filter((a, i) => !i || Math.hypot(a[0] - pt[i - 1][0], a[1] - pt[i - 1][1], a[2] - pt[i - 1][2]) > 0.005)
    const k = new THREE.CatmullRomCurve3((q.length > 1 ? q : [q[0], q[0]]).map((a) => new THREE.Vector3(...a)), false, 'centripetal')
    k.arcLengthDivisions = 600
    this.p = new Float32Array(n * 3); this.l = k.getLength()
    k.getSpacedPoints(n - 1).forEach((a, i) => a.toArray(this.p, i * 3))
  }
  a(u: number, o: THREE.Vector3) {
    const n = this.p.length / 3 - 1, x = Math.min(0.9999, Math.max(0, u)) * n, i = Math.floor(x) * 3, f = x - Math.floor(x), p = this.p
    return o.set(p[i] + (p[i + 3] - p[i]) * f, p[i + 1] + (p[i + 4] - p[i + 1]) * f, p[i + 2] + (p[i + 5] - p[i + 2]) * f)
  }
}
interface Ut { r: string; m?: Mark; l: Leid }
function endi(r: string, e: P3): P3 {
  const s = L.slag[r].at(-1)!, x: P3 = e[0] * s[0] < 0 && Math.abs(e[0]) > 0.1 ? [-e[0], e[1], e[2]] : e
  return Math.hypot(s[0] - x[0], s[1] - x[1], s[2] - x[2]) < 2.4 ? x : s
}
function leidirFyrir(k: Kirtill, h: Hormon) {
  if (h.stadbundid) {
    const e = MARK[h.mark[0]].stad[0]
    const bein: P3[] = k.id === 'undirstuka' ? [k.stad, [0.02, 6.88, 0.14], [0.015, 6.84, 0.15], [0.01, 6.8, 0.18], [0, 6.77, 0.21]] : [k.stad, [0.12, 4.6, 0.55], [0.08, 4.3, 0.55], e]
    return { stad: true, inn: new Leid(bein), lungu: [] as Leid[], ut: [] as Ut[] }
  }
  const port = k.id === 'bris' ? [...L.port.bris, ...L.blaa.lifur] : k.id === 'melting' ? [...L.port.magi, ...L.blaa.lifur] : null
  const HG: P3 = [-0.13, 3.85, 0.33]
  const inn = new Leid([k.stad, ...(port ?? (k.leid ? L.blaa[k.leid] : [])), HG], 260)
  const lungu = ['v', 'vo', 'ho'].map((n) => new Leid([HG, [0.17, 3.65, 0.54], ...L.lungut[n], ...L.lunginn[n], [0.14, 3.87, 0.09], [0.38, 3.68, 0.32], L.slag.hals[0]]))
  const nota = new Map<string, Ut>()
  for (const m of h.mark) MARK[m].leid.forEach((r, i) => {
    if (!nota.has(r)) nota.set(r, { r, m, l: new Leid([...L.slag[r], ...(['allt', 'hud', 'aedar'].includes(m) ? [] : [endi(r, MARK[m].stad[i % MARK[m].stad.length])])], 260) })
  })
  for (const r of STADIR) if (!nota.has(r)) nota.set(r, { r, l: new Leid(r === 'heili' ? [...L.slag.heili, [0.35, 6.4, 0.1], [0.3, 7, 0.1]] : L.slag[r], 260) })
  return { stad: false, inn, lungu, ut: [...nota.values()] }
}

const N = 420
/** Sameindirnar fara um raunverulegar æðaleiðir líkansins: bláæð, hjarta, lungu, slagæð. */
export function Straumur({ k, h, onFasi, onKomid }: { k: Kirtill; h: Hormon; onFasi: (f: Fasi) => void; onKomid: (m: Mark[]) => void }) {
  const le = useMemo(() => leidirFyrir(k, h), [k, h])
  const ref = useRef<THREE.InstancedMesh>(null), fremst = useRef<THREE.Group>(null)
  const { camera } = useThree()
  const w = useMemo(() => ({ o: new THREE.Object3D(), fasi: -1, komid: 0 }), [])
  const litur = useMemo(() => new THREE.Color(k.litur).multiplyScalar(1.15), [k])
  const agnir = useMemo(() => {
    const mork = le.ut.filter((x) => x.m), hin = le.ut.filter((x) => !x.m)
    return Array.from({ length: N }, (_, i) => {
      const tilMarks = i === 0 || !hin.length || slembi(i, 7) < 0.62
      return { u: (tilMarks ? mork[i % Math.max(1, mork.length)] : hin[i % Math.max(1, hin.length)]) as Ut | undefined, lunga: le.lungu[i % 3] as Leid | undefined, tof: i ? 0.15 + slembi(i, 1) * 5 : 0, d: new THREE.Vector3(slembi(i, 2) - 0.5, slembi(i, 3) - 0.5, slembi(i, 4) - 0.5), hr: 0.9 + slembi(i, 5) * 0.2 }
    })
  }, [le])
  useEffect(() => { FERD.t = 0; w.fasi = -1; w.komid = 0 }, [le, w])
  useFrame((_, dt) => {
    FERD.t += Math.min(dt, 0.05) * FERD.hradi
    const m = ref.current, o = w.o
    if (!m) return
    const inni = le.stad ? 3 : BLAA, lungu = le.stad ? 0 : LUNGU
    for (let i = 0; i < N; i++) {
      const a = agnir[i], ut = a.u?.l, lota = LOSUN + inni + lungu + (le.stad ? 1.4 : (ut ? ut.l / HRADI : 0) / 0.9 + 1.7)
      let t = FERD.t - a.tof, s = 1, dreif = 0.05
      if (i && t > lota) t %= lota
      if (t < 0 || (!i && t > lota)) { m.setMatrixAt(i, o.matrix.makeScale(0, 0, 0)); continue }
      if (t < LOSUN) { const x = t / LOSUN; o.position.fromArray(k.stad).addScaledVector(a.d, (le.stad ? 0.07 : 0.32) * Math.sin(x * Math.PI)); s = Math.min(1, x * 4); dreif = 0 }
      else if ((t -= LOSUN) < inni) { const x = t / inni; le.inn.a(x * a.hr + (1 - a.hr) * x * x, o.position); dreif = le.stad ? 0.02 : 0.06 }
      else if (!ut) { t -= inni; le.inn.a(1, o.position); dreif = 0.09; s = 1.2 * (1 - mjuk(0.9, 1.4, t)) }
      else if ((t -= inni) < lungu) { a.lunga!.a(t / lungu, o.position); dreif = 0.12 }
      else {
        t -= lungu
        const T = ut.l / HRADI / a.hr, x = Math.min(1, t / T), eftir = Math.max(0, t - T), min = !!a.u!.m
        ut.a(x, o.position)
        dreif = min ? 0.08 + 0.3 * mjuk(0, 1, eftir) : 0.07
        s = min ? 1 + 0.6 * mjuk(0, 0.3, eftir) - 1.6 * mjuk(1.1, 1.6, eftir) : (1 - 0.35 * mjuk(0.2, 1, x)) * (1 - mjuk(0, 0.6, eftir))
      }
      o.position.addScaledVector(a.d, dreif)
      o.scale.setScalar(Math.min(0.09, 0.0015 * camera.position.distanceTo(o.position) + 0.0008) * (i ? 0.75 + slembi(i, 9) * 0.6 : 2.1) * Math.max(0, s))
      o.updateMatrix(); m.setMatrixAt(i, o.matrix)
      if (!i) fremst.current?.position.copy(o.position)
    }
    m.instanceMatrix.needsUpdate = true
    const t = FERD.t, T0 = LOSUN + inni, T1 = T0 + lungu, fyrsta = le.stad ? T0 : T1 + Math.min(...le.ut.filter((y) => y.m).map((y) => y.l.l)) / HRADI + 0.3
    const f: Fasi = t < LOSUN ? 0 : t < T0 ? 1 : t < T1 ? 2 : t < fyrsta ? 3 : 4
    if (f !== w.fasi) { w.fasi = f; onFasi(f) }
    const nu = le.stad ? (f === 4 ? h.mark : []) : h.mark.filter((x) => t > T1 + 0.35 + Math.min(...le.ut.filter((y) => MARK[x].leid.includes(y.r)).map((y) => y.l.l)) / HRADI)
    if (nu.length !== w.komid) { w.komid = nu.length; onKomid(nu) }
  })
  return (
    <>
      <instancedMesh ref={ref} args={[undefined, undefined, N]} frustumCulled={false} renderOrder={6} raycast={() => null}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color={litur} toneMapped={false} /></instancedMesh>
      <group ref={fremst}><Merki position={[0, 0, 0]} hlid={16} texti={h.n} flokkur="fremst" breyta={(e) => { e.style.opacity = w.fasi === 4 ? '0' : '1' }} /></group>
    </>
  )
}

type Teikning = { l: string; kirtill?: string; h: { n: string; e: Vefjagerd }[]; skra?: string; f?: (o: THREE.Group) => void }
const AEDALITUR: Vefjagerd = { a: '#b3262c', b: '#7c141c', tid: 40, hryf: 0.002, gljai: 0.7 }
const legstada = (o: THREE.Group) => { o.position.set(0, 0.12, -0.12); o.rotation.set(0, 0, 0); o.scale.setScalar(0.082) }
/** Líffæri sem vantar í BodyParts3D eru mótuð í Blender (scripts/build-kirtlar.py): skjaldkirtill, kalkkirtlar, heiladingull, leg og eggjastokkar. */
const TEIKNAD: Record<string, Teikning> = {
  skjaldkirtill: { l: '#c4523c', kirtill: 'skjaldkirtill', h: [{ n: 'skjaldkirtill', e: { a: '#a8402f', b: '#741f1f', tid: 14, hryf: 0.005, blodrur: 0.6, btid: 46, gljai: 0.35 } }, { n: 'skjaldaedar', e: AEDALITUR }] },
  kalkkirtlar: { l: '#dba03c', kirtill: 'kalkkirtlar', h: [{ n: 'kalkkirtlar', e: { a: '#dba03c', b: '#a9641f', tid: 50, hryf: 0.003, blodrur: 0.6, btid: 160 } }, { n: 'kalkaedar', e: AEDALITUR }] },
  framhluti: { l: '#c9536e', kirtill: 'framhluti', h: [{ n: 'framhluti', e: { a: '#cf5f76', b: '#96324c', tid: 45, hryf: 0.003, blodrur: 0.8, btid: 170 } }, { n: 'framaedar', e: { ...AEDALITUR, a: '#7d4fd0', b: '#4c2c98' } }] },
  afturhluti: { l: '#d9b48c', kirtill: 'afturhluti', h: [{ n: 'afturhluti', e: { a: '#dcb893', b: '#b98662', tid: 40, hryf: 0.003 } }, { n: 'afturaedar', e: AEDALITUR }] },
  stilkur: { l: '#d8ab88', h: [{ n: 'stilkur', e: { a: '#d8ab88', b: '#b57f60', tid: 60, hryf: 0.002 } }, { n: 'hylki', e: { a: '#cf5f76', b: '#96324c', tid: 60, hryf: 0.002 } }, { n: 'portnet', e: { ...AEDALITUR, a: '#7d4fd0', b: '#4c2c98' } }] },
  eggjastokkar: { l: '#e6a9a4', kirtill: 'eggjastokkar', skra: 'kona', f: legstada, h: [{ n: 'eggjastokkar', e: { a: '#e29a88', b: '#b86058', tid: 1.5, hryf: 0.008 } }, { n: 'stokkaedar', e: { ...AEDALITUR, tid: 4 } }, { n: 'stokkbond', e: { a: '#d9a08e', tid: 3, hryf: 0.008 } }] },
  leg: { l: '#c8606a', skra: 'kona', f: legstada, h: [{ n: 'leg', e: { a: '#cf6a70', b: '#a03c4a', tid: 1.4, hryf: 0.006 } }, { n: 'legaedar', e: { ...AEDALITUR, tid: 4 } }, { n: 'eggjaleidarar', e: { a: '#d97f7c', b: '#b14d58', tid: 2.4, hryf: 0.006 } }, { n: 'kogur', e: { a: '#e58d92', b: '#b8505f', tid: 3, hryf: 0.008 } }, { n: 'leggong', e: { a: '#c4666c', b: '#94404c', tid: 2, hryf: 0.008 } }] },
}
const mot = (o: THREE.Object3D) => { const u: Record<string, THREE.BufferGeometry> = {}; o.traverse((x) => { if ((x as THREE.Mesh).isMesh) u[x.name] = (x as THREE.Mesh).geometry }); return u }
export function Teikn({ n, birta, valid, onVelja }: { n: string; birta: number; valid: boolean; onVelja?: () => void }) {
  const t = TEIKNAD[n], { scene } = useLikanskra(`./models/${t.skra ?? 'kirtlar'}.glb`), g = useMemo(() => mot(scene), [scene])
  const m = useMemo(() => t.h.map((x) => { const m = vefjaefni({ ...x.e, gegn: 0.99 }); m.opacity = 0; return m }), [t])
  const ref = useRef<THREE.Group>(null), smell = !!onVelja && birta > 0.1
  useEffect(() => { if (ref.current) t.f?.(ref.current) }, [t])
  useFrame((_, dt) => { const a = 1 - Math.exp(-dt * 7); for (const x of m) { x.opacity += (birta - x.opacity) * a; x.depthWrite = x.opacity > 0.6; x.emissiveIntensity += ((valid ? 0.1 : 0.03) - x.emissiveIntensity) * a } if (ref.current) ref.current.visible = m[0].opacity > 0.01 })
  return <group ref={ref} key={smell ? 's' : 'o'}>{t.h.map((x, i) => <mesh key={x.n} geometry={g[x.n]} material={m[i]} renderOrder={1} {...(smell ? { onClick: (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); onVelja!() } }, onPointerOver: () => { document.body.style.cursor = 'pointer' }, onPointerOut: () => { document.body.style.cursor = '' } } : { raycast: () => null })} />)}</group>
}
/** Vefir sem teygja sig um allan líkamann og lýsast upp þegar hormónið nær þeim. */
function Vefir({ synd }: { synd: string[] }) {
  const { scene } = useLikanskra('./models/vefir.glb'), hud = useLikanskra('./models/likami.glb').scene
  const g = useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); hud.traverse((o) => { if (o.name === 'hud') u.hud = (o as THREE.Mesh).geometry }); return u }, [scene, hud])
  const m = useMemo<Record<string, THREE.ShaderMaterial>>(() => ({ vodvar: glerefni('#ff6a5a', 0), bein: glerefni('#ffe9c4', 0), hud: glerefni('#ffb08a', 0) }), [])
  const t = useRef(0)
  useFrame((_, dt) => { t.current += dt; for (const n in m) { const s = m[n].uniforms.s; s.value += ((synd.includes(n) ? 0.62 + 0.16 * Math.sin(t.current * 3) : 0) - s.value) * (1 - Math.exp(-dt * 4)); m[n].visible = s.value > 0.01 } })
  return <>{Object.keys(m).map((n) => g[n] && <mesh key={n} geometry={g[n]} material={m[n]} renderOrder={3} raycast={() => null} />)}</>
}
export const KIRTILL_LIFFAERIS: Record<string, string> = { undirstuka: 'undirstuka', heiladingull: 'framhluti', heilakongull: 'heilakongull', hostarkirtill: 'hostarkirtill', bris: 'bris', nyrnahettur: 'borkur', eistu: 'eistu', nyru: 'nyru', hjarta: 'hjarta', magi: 'melting' }
const LIF: Record<string, string[]> = { skjaldkirtill: ['berkjur'], undirstuka: ['undirstuka'], heilakongull: ['heilakongull'], hostarkirtill: ['hostarkirtill'], bris: ['bris'], borkur: ['nyrnahettur', 'nyru'], mergur: ['nyrnahettur', 'nyru'], eistu: ['eistu'], nyru: ['nyru'], hjarta: ['hjarta'], melting: ['magi'] }
const nafnKirtils = (id: string) => (id === 'borkur' ? 'Nýrnahettur' : KIRTLAR.find((x) => x.id === id)!.n)
/** Merkimiðar í yfirlitinu, til skiptis hægra og vinstra megin svo þeir skarist ekki. */
const YFIRLIT: [string, 1 | -1, P3][] = [['heilakongull', -1, [0, 7.15, -0.25]], ['undirstuka', 1, [0, 7.15, 0.1]], ['framhluti', 1, [0, 6.6, 0.2]], ['skjaldkirtill', 1, [0.2, 5.4, 0.1]], ['kalkkirtlar', -1, [-0.17, 5.2, 0]], ['hostarkirtill', 1, [0.15, 4.6, 0.5]], ['hjarta', -1, [0, 3.8, 0.4]], ['melting', 1, [0.7, 2.85, 0.5]], ['borkur', -1, [-0.45, 2.4, 0]], ['bris', 1, [0.6, 2, 0.3]], ['nyru', -1, [-0.7, 1.55, 0]], ['eggjastokkar', 1, [0.5, 0.05, 0.1]], ['eistu', -1, [-0.15, -1.46, 0.6]], ['fita', 1, [1.1, -1.75, 0.4]]]
const DINGLAR = [['undirstuka', 1, [0.09, 6.96, 0.12]], ['framhluti', -1, [0.03, 6.75, 0.25]], ['afturhluti', 1, [0.03, 6.75, 0.09]]] as [string, 1 | -1, P3][]

export function Kroppsvid({ k, h, fasi, komid, onKirtill, onFasi, onKomid, mork, merki = true }: { k: Kirtill | null; h: Hormon | null; fasi: Fasi; komid: Mark[]; onKirtill: (id: string) => void; onFasi: (f: Fasi) => void; onKomid: (m: Mark[]) => void; mork?: Mark[]; merki?: boolean }) {
  const lysa = mork ?? komid
  const s: KroppStada = useMemo(() => {
    const min = k ? LIF[k.id] ?? [] : [], mark = lysa.flatMap((m) => MARK[m].lif ?? [])
    return {
      birta: (n) => (n === 'heiladingull' ? 0 : min.includes(n) || mark.includes(n) ? 1 : k ? (n === 'heili' ? (k.hopur === 'stjorn' && fasi === 0 ? 0.025 : 0.07) : n === 'hjarta' && h && !h.stadbundid ? 0.55 : 0.05) : n === 'heili' ? 0.12 : KIRTILL_LIFFAERIS[n] ? 0.95 : 0.08),
      valid: mark.filter((n) => n !== 'heiladingull'), merki: false, hud: k && (!h || h.stadbundid || fasi === 0) ? 0.3 : 1,
      aed: (n) => { if (h?.stadbundid) return [0.08, 0]; if (!h) return [k ? 0.1 : 0.2, 0]; const l = n.startsWith('lungna'), a = fasi === 2 ? l : fasi === 1 ? n === 'blaaedar' : fasi >= 3 ? n === 'slagaedar' : false; return a ? [0.7, 0.4] : [0.14, 0] },
      portaed: !!h && (k?.id === 'bris' || k?.id === 'melting') && fasi <= 1,
    }
  }, [k, h, fasi, lysa])
  const teikn = (n: string) => {
    const kt = TEIKNAD[n].kirtill, min = !!kt && k?.id === kt, mark = lysa.includes(n as Mark) || ((n === 'framhluti' || n === 'stilkur') && lysa.includes('heiladingull')), dingull = ['framhluti', 'afturhluti', 'stilkur'].includes(n) && (!k || k.hopur === 'stjorn')
    const med = n === 'skjaldkirtill' && k?.id === 'kalkkirtlar' && !h ? 1 : n === 'leg' && k?.id === 'eggjastokkar' && (!h || fasi === 0) ? 1 : 0
    return { b: min || mark || dingull ? 1 : med || (k ? 0.06 : kt ? 0.95 : 0.2), v: min || mark }
  }
  return (
    <>
      <Kroppur s={s} onVelja={!h ? (n) => { if (KIRTILL_LIFFAERIS[n]) onKirtill(KIRTILL_LIFFAERIS[n]) } : undefined} />
      {Object.keys(TEIKNAD).map((n) => { const x = teikn(n), kt = TEIKNAD[n].kirtill; return <Teikn key={n} n={n} birta={x.b} valid={x.v} onVelja={kt && !h ? () => onKirtill(kt) : undefined} /> })}
      <Vefir synd={lysa.flatMap((m) => (m === 'allt' ? ['hud', 'vodvar'] : ['vodvar', 'bein', 'hud'].includes(m) ? [m] : []))} />
      {!k && merki && YFIRLIT.map(([id, hl, p]) => <Merki key={id} position={p} hlid={hl * 34} texti={id === 'framhluti' ? 'Heiladingull' : nafnKirtils(id)} flokkur="daufur" onSmell={() => onKirtill(id)} />)}
      {merki && k && !h && k.hopur === 'stjorn' && DINGLAR.map(([id, hl, p]) => <Merki key={id} position={p} hlid={hl * 20} texti={nafnKirtils(id)} flokkur={k.id === id ? '' : 'daufur'} onSmell={() => onKirtill(id)} />)}
      {merki && k && !h && k.hopur !== 'stjorn' && <Merki position={k.stad} hlid={24} texti={k.n} />}
      {k?.id === 'fita' && (!h || fasi === 0) && <Hudfita />}
      {k && h && <Straumur k={k} h={h} onFasi={onFasi} onKomid={onKomid} />}
      {k && h && !h.stadbundid && fasi < 4 && <Merki position={k.stad} hlid={-18} texti={k.n} flokkur="daufur" />}
      {merki && lysa.map((m) => <Merki key={m} position={MARK[m].stad[0]} hlid={MARK[m].stad[0][0] < 0 ? -22 : 22} texti={MARK[m].n} />)}
    </>
  )
}
