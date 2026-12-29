import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Sneid } from '../hudin/Sneid'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { useNet, useVef, type P3 } from '../sjukdomar/Senur'
import { VEFNOFN, type Liffaeri, type Vefur } from './gogn'
import { blanda, Thekja } from './Thekja'

const FL = blanda('flogu1', 'flogu1', 0), ST = blanda('stu1', 'stu1', 0)
const vatn = (c: string, o: number) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.08, clearcoat: 1, depthWrite: false, envMapIntensity: 1 })
function Slim() {
  const m = useMemo(() => vatn('#a8efd8', 0.34), []), g = useMemo(() => { const g = new THREE.BoxGeometry(5.2, 0.34, 2.3, 60, 3, 24); g.translate(0, 0.17, -1.15); return g }, []), g0 = useMemo(() => (g.attributes.position.array as Float32Array).slice(), [g])
  useFrame(({ clock }) => { const a = g.attributes.position.array as Float32Array, t = clock.elapsedTime; for (let i = 0; i < a.length; i += 3) if (g0[i + 1] > 0.3) a[i + 1] = g0[i + 1] + 0.05 * Math.sin(g0[i] * 2.4 - t * 1.4) + 0.03 * Math.sin(g0[i + 2] * 4 + t); g.attributes.position.needsUpdate = true })
  return <group><Thekja mark={ST} /><mesh geometry={g} material={m} position={[0, 1.76, 0]} renderOrder={6} />
    <Agnir n={9} litur="#8a5cc8" f={(i, t, o) => { const u = (i / 9 + t * 0.03) % 1; o.position.set(-2.4 + u * 4.8, 1.95 + slembi(i) * 0.12, -0.1 - slembi(i, 2) * 1.8); o.scale.setScalar(0.07 * Math.min(1, u * 9, (1 - u) * 9)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
    <Merki position={[2.6, 1.95, 0]} hlid={40} flokkur="lina" texti="Slím" /><Merki position={[2.6, 1, 0]} hlid={40} flokkur="lina" texti="Þekja" /><Merki position={[2.6, -1.1, 0]} hlid={40} flokkur="lina" texti="Laus bandvefur" /></group>
}
function Hala() {
  const a = useRef<THREE.Group>(null), m = useMemo(() => vatn('#9fd8ff', 0.3), [])
  useFrame(({ clock }) => { if (a.current) a.current.position.x = Math.sin(clock.elapsedTime * 0.9) * 0.45 })
  return <group scale={0.8} position={[0, -0.1, 0]}><group ref={a} position={[0, -0.75, 0]}><Thekja mark={FL} /></group><group position={[0, 0.75, 0]} rotation={[0, 0, Math.PI]}><Thekja mark={FL} /></group>
    <mesh position={[0, 0, -1.15]} material={m} renderOrder={6}><boxGeometry args={[5.2, 1, 2.26]} /></mesh><Agnir n={40} litur="#bfe8ff" ljos={0.5} f={(i, t, o) => { o.position.set((((slembi(i) + Math.sin(t * 0.9) * 0.04 * slembi(i, 4)) % 1) - 0.5) * 5, (slembi(i, 1) - 0.5) * 0.7, 0.03 - slembi(i, 2) * 2); o.scale.setScalar(0.022 + slembi(i, 3) * 0.025) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
    <Merki position={[2.6, 1.6, 0]} hlid={40} flokkur="lina" texti="Veggblað" /><Merki position={[2.6, 0, 0]} hlid={40} flokkur="lina" texti="Hálvökvi" /><Merki position={[2.6, -1.6, 0]} hlid={40} flokkur="lina" texti="Líffærisblað" /></group>
}
/** Skiptir neti í efri og neðri helming svo liðurinn geti hreyfst. */
const helft = (g: THREE.BufferGeometry, upp: boolean) => { const p = g.attributes.position, i = g.index!, u: number[] = []; for (let a = 0; a < i.count; a += 3) if (p.getY(i.getX(a)) > 0 === upp) u.push(i.getX(a), i.getX(a + 1), i.getX(a + 2)); const n = g.clone(); n.setIndex(u); return n }
function Lidur() {
  const g = useNet('vefjakubbar'), u = useRef<THREE.Group>(null), n = useMemo(() => ['lid_bein', 'lid_mergur', 'lid_brjosk'].map((x) => [helft(g[x], true), helft(g[x], false)]), [g])
  const e = [useVef({ a: '#d8c49c', b: '#a88c60', tid: 3, hryf: 0.02, gljai: 0.4 }), useVef({ a: '#c85a48', b: '#8c2a28', tid: 4, hryf: 0.03 }), useVef({ a: '#8cc0e0', b: '#5a90c0', tid: 2, hryf: 0.01, gljai: 1 })], hy = useVef({ a: '#c89878', b: '#94604a', tid: 5, hryf: 0.03 }), hi = useVef({ a: '#e8608a', b: '#a02c58', tid: 5, hryf: 0.02, gljai: 0.9 }), vo = useMemo(() => vatn('#ffe48a', 0.4), [])
  useFrame(({ clock }) => { if (u.current) u.current.rotation.z = Math.sin(clock.elapsedTime * 0.9) * 0.16 })
  return <group scale={0.82}><group position={[0, 1.18, 0]} ref={u}><group position={[0, -1.18, 0]}>{n.map((x, i) => <mesh key={i} geometry={x[0]} material={e[i]} />)}</group></group>{n.map((x, i) => <mesh key={i} geometry={x[1]} material={e[i]} />)}<mesh geometry={g.lid_hylki} material={hy} /><mesh geometry={g.lid_himna} material={hi} /><mesh geometry={g.lid_vokvi} material={vo} renderOrder={6} />
    <Agnir n={34} litur="#fff0b0" ljos={0.6} f={(i, t, o) => { const s = i % 2 ? 1 : -1, a = slembi(i) * 2 - 1; o.position.set(s * (0.95 + slembi(i, 1) * 0.42) + Math.sin(t * 0.7 + i) * 0.05, a * 0.55 + Math.cos(t * 0.6 + i * 2) * 0.05, 0.02); o.scale.setScalar(0.018 + slembi(i, 3) * 0.016) }}><sphereGeometry args={[1, 8, 6]} /></Agnir>
    <Merki position={[1.42, 0.55, 0]} hlid={50} flokkur="lina" texti="Liðhimna" /><Merki position={[1.8, -0.4, 0]} hlid={30} flokkur="lina" texti="Liðhylki" /><Merki position={[-1.2, 0, 0]} hlid={-54} flokkur="lina" texti="Liðvökvi" /><Merki position={[-0.75, 0.42, 0]} hlid={-90} flokkur="lina" texti="Brjósk" /><Merki position={[-0.7, 2.6, 0]} hlid={-40} flokkur="lina" texti="Bein" /></group>
}
const KYRR = {}
export function Himna({ i }: { i: number }) {
  if (i === 0) return <Slim />
  if (i === 1) return <Hala />
  if (i === 2) return <group scale={0.62} position={[0, 1.6, 0]}><Sneid syn={KYRR} merki={[{ p: [3.4, -0.45, 0], t: 'Yfirhúð' }, { p: [3.4, -2.4, 0], t: 'Leðurhúð' }]} /></group>
  return <Lidur />
}

// ---- Líffæraröntgen: hver vefjagerð í sínum lit
type Hl = [string, Vefur, Vefjagerd?]
const T: Vefjagerd = { a: '#ee88ac', b: '#b84c7c', tid: 3, hryf: 0.015 }, S: Vefjagerd = { a: '#d8b48c', b: '#a4785a', tid: 2.4, hryf: 0.025 }, V: Vefjagerd = { a: '#cc4040', b: '#8a1c28', tid: 2, hryf: 0.03, gljai: 0.7 }, G: Vefjagerd = { a: '#ffe04a', b: '#e0a020', tid: 6, hryf: 0.005, brun: 0.5 }, B: Vefjagerd = { a: '#8cc0e4', b: '#5a8cc0', tid: 2, hryf: 0.01, gljai: 0.9 }
const LAG: Record<Liffaeri, { net: string; s: number; p: P3; r?: P3; h: Hl[] }> = {
  barki: { net: 'vefjakubbar', s: 1.05, p: [0, 0, 0.6], r: [0.12, -0.42, 0], h: [['barki_thekja', 'thekja'], ['barki_slima', 'stod'], ['barki_brjosk', 'stod', B], ['barki_ytra', 'stod'], ['barki_vodvi', 'vodvi'], ['barki_taugar', 'taug']] },
  magi: { net: 'vefjakubbar', s: 0.95, p: [0, 0.1, 0], h: [['magi_thekja', 'thekja'], ['magi_bandvefur1', 'stod'], ['magi_slimhudarvodvi', 'vodvi'], ['magi_bandvefur2', 'stod'], ['magi_vodvi1', 'vodvi'], ['magi_vodvi2', 'vodvi', { ...V, a: '#d85a48' }], ['magi_vodvi3', 'vodvi'], ['magi_hala1', 'stod'], ['magi_hala2', 'thekja'], ['magi_taugar', 'taug']] },
  hjarta: { net: 'hjarta', s: 3.1, p: [-0.1, -0.35, 0], h: [['hgatt', 'thekja'], ['vgatt', 'thekja'], ['hslegill', 'thekja'], ['vslegill', 'thekja'], ['thriblodka', 'stod'], ['miturloka', 'stod'], ['lungnaloka', 'stod'], ['osaedarloka', 'stod'], ['sleglaveggur', 'vodvi'], ['vgattveggur', 'vodvi'], ['hgattveggur', 'vodvi'], ['nabbavodvar', 'vodvi'], ['hjarta_taugar', 'taug']] },
  hud: { net: 'hud', s: 0.66, p: [0, 1.7, 0], h: [['hornlag', 'thekja', { ...T, a: '#e8c090', b: '#b88058' }], ['kornalag', 'thekja'], ['thyrnalag', 'thekja'], ['grunnlag', 'thekja'], ['harsekkur', 'thekja'], ['harrot', 'thekja', { ...T, a: '#7a4a30', b: '#3a2018' }], ['harleggur', 'thekja', { ...T, a: '#7a4a30', b: '#3a2018' }], ['fitukirtill', 'thekja'], ['svitakirtill', 'thekja'], ['apokrin', 'thekja'], ['nabbalag', 'stod'], ['netlag', 'stod'], ['fita', 'stod', { ...S, a: '#dcb050', b: '#a8782c' }], ['harreisir', 'vodvi'], ['vodvi', 'vodvi'], ['taugar', 'taug'], ['snertinemi', 'taug'], ['thrystinemi', 'taug']] },
}
/** Einn staður fyrir hvern vef sem sést utan á líffærinu. Smellur sýnir vefinn einan. */
const NOFN: Record<Liffaeri, [Vefur, P3, number][]> = {
  barki: [['thekja', [-1.15, -0.5, 1.5], -90], ['stod', [1.25, 0.6, 1.3], 80], ['vodvi', [0.1, -1.3, 1.4], -110], ['taug', [2.0, -0.7, 0.5], 40]],
  hjarta: [['vodvi', [-0.6, -0.7, 1.2], -100], ['taug', [1.1, 0.1, 1], 100]],
  magi: [['thekja', [-1, 1.75, 0.3], 130], ['stod', [-1.7, 1.38, 0.9], -40], ['vodvi', [-1.2, -0.7, 1], -90], ['taug', [1.5, -0.6, 0.9], 60]],
  hud: [['thekja', [-1.8, 1.15, 0], -50], ['stod', [1.9, 0.3, 0], 50], ['vodvi', [1.6, -2.1, 0.1], 60], ['taug', [1.6, -1.2, 0.1], 60]],
}
export function Rontgen({ l, v, onVelja }: { l: Liffaeri; v: Vefur | null; onVelja?: (v: Vefur) => void }) {
  const L = LAG[l], a = useNet(L.net), b = useNet('vefjakubbar'), g = { ...a, ...b }
  const e = useMemo(() => L.h.map(([, t, u], i) => { const m = vefjaefni(u ?? { thekja: T, stod: S, vodvi: V, taug: G }[t]); m.transparent = true; m.userData.o = 1; m.side = l === 'hjarta' && t === 'stod' ? THREE.DoubleSide : THREE.FrontSide; void i; return m }), [l])
  useFrame((_, dt) => e.forEach((m, i) => { const mark = v === 'stod' && (L.h[i][0] === 'barki_slima' || L.h[i][0] === 'barki_ytra') ? 0.16 : !v || v === L.h[i][1] ? 1 : 0.07; m.opacity += (mark - m.opacity) * Math.min(1, dt * 5); const heil = m.opacity > 0.95; if (m.depthWrite !== heil) m.depthWrite = heil; m.userData.u.vR.value = v === L.h[i][1] ? 0.5 : 0.22 }))
  return <>{!v && NOFN[l].map(([k, p, h]) => <Merki key={k} position={p} hlid={innerWidth < 760 ? h * 0.5 : h} flokkur="lina" texti={VEFNOFN[k]} onSmell={onVelja && (() => onVelja(k))} />)}<group scale={L.s} position={L.p} rotation={L.r ?? [0, 0, 0]}>{L.h.map(([n], i) => <mesh key={n} geometry={g[n]} material={e[i]} renderOrder={v && L.h[i][1] !== v ? 4 : 0} />)}</group></>
}
