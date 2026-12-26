import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { MJO } from '../lifur/efni'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import hudfita from './hudfita.json'

export const LIT = { fita: '#f6cf62', fitusyra: '#ff9a3c', glyserol: '#9fe0ff', kylo: '#ffe9a8', insulin: '#7fb8ff', adrenalin: '#ff5a7a', leptin: '#5fd0ff', albumin: '#b9a4ff', kjarni: '#8a5a9a', brun: '#a8602c', hvatberi: '#c8502e', glukosi: '#ffd84a', ketonar: '#7df0c0' }
export const lerp = THREE.MathUtils.lerp
export const Efni = ({ c, g = 0.45, l = 0.06, gegn = 1, tvi }: { c: string; g?: number; l?: number; gegn?: number; tvi?: boolean }) => <meshPhysicalMaterial color={c} emissive={c} emissiveIntensity={l} roughness={g} clearcoat={0.5} envMapIntensity={0.35} transparent={gegn < 1} opacity={gegn} depthWrite={gegn >= 1} side={tvi ? THREE.DoubleSide : THREE.FrontSide} />
/** Lárétt stika með gildi frá 0 til 1. Græna svæðið sést ef fra og til eru gefin. */
export function Maelir({ n, v, texti, c, fra = 0, til = 0, illa }: { n: string; v: number; texti: string; c: string; fra?: number; til?: number; illa?: boolean }) {
  return <div className={illa ? 'illa' : ''}><span>{n}<b>{texti}</b></span><i>{til > 0 && <em style={{ left: `${fra * 100}%`, width: `${(til - fra) * 100}%` }} />}<u style={{ left: `calc(${Math.min(1, Math.max(0, v)) * 100}% - 5px)`, background: c }} /></i></div>
}
export const magnord = (v: number) => (v < 0.2 ? 'mjög lítið' : v < 0.42 ? 'lítið' : v < 0.62 ? 'í meðallagi' : v < 0.82 ? 'mikið' : 'mjög mikið')

/* ---------- Fitubleðlar á föstum stað ---------- */
export interface Bledill { p: P3; r: number; /** Hvert flata hliðin snýr. */ n?: P3; flatt?: number }
const Z = new THREE.Vector3(0, 0, 1)
/** Kyrrir fitubleðlar í einni teikningu. Þeir hverfa mjúklega þegar syna er ósatt. */
export function Bledlar({ b, syna = true, litur = LIT.fita, ljos = 0.05, fin }: { b: Bledill[]; syna?: boolean; litur?: string; ljos?: number; fin?: boolean }) {
  const ref = useRef<THREE.InstancedMesh>(null), k = useRef(syna ? 1 : 0), geo = useMemo(() => new THREE.IcosahedronGeometry(1, fin ? 3 : 2), [fin]), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: litur, emissive: litur, emissiveIntensity: ljos, roughness: 0.42, clearcoat: 0.5, envMapIntensity: 0.35 }), [litur])
  const M = useMemo(() => { const v = new THREE.Vector3(); return b.map((x, i) => { const q = new THREE.Quaternion(); if (x.n) q.setFromUnitVectors(Z, v.set(...x.n).normalize()); return { p: new THREE.Vector3(...x.p), q, s: new THREE.Vector3(x.r * (0.9 + 0.25 * slembi(i, 91)), x.r * (0.9 + 0.25 * slembi(i, 92)), x.r * (x.flatt ?? 0.75)) } }) }, [b])
  const setja = (h: number) => { const e = ref.current; if (!e) return; const o = new THREE.Matrix4(), s = new THREE.Vector3(); M.forEach((x, i) => { const u = mjuk(0, 1, h * 1.4 - 0.4 * slembi(i, 93)); e.setMatrixAt(i, o.compose(x.p, x.q, s.copy(x.s).multiplyScalar(Math.max(0.0001, u)))) }); e.instanceMatrix.needsUpdate = true; e.visible = h > 0.01 }
  useLayoutEffect(() => setja(k.current), [M])
  useFrame((_, dt) => { const q = Math.min(dt, 0.05); m.emissiveIntensity += (ljos - m.emissiveIntensity) * q * 2; const mark = syna ? 1 : 0; if (k.current === mark) return; k.current += Math.sign(mark - k.current) * Math.min(Math.abs(mark - k.current), q * 1.8); setja(k.current) })
  return <instancedMesh ref={ref} args={[geo, m, b.length]} frustumCulled={false} raycast={() => null} />
}

const FJOLDI = MJO ? 2400 : 4200

/* ---------- Líkaminn úr gleri ---------- */
/** Fitubleðlar rétt undir húðinni, reiknaðir með scripts/build-fita.mjs. fram eru þeir sem eru teknir burt svo sjáist inn í kviðinn. */
export const HUDFITA = (() => {
  const bak: Bledill[] = [], fram: Bledill[] = [], n = Math.min(FJOLDI, hudfita.length / 7)
  for (let i = 0; i < n; i++) { const [x, y, z, a, b, c, r] = hudfita.slice(i * 7, i * 7 + 7).map((q) => q / 100); (x > -0.62 && x < 1.5 && Math.abs(c) > 0.45 && y > -5 && y < 5 ? fram : bak).push({ p: [x, y, z], n: [a, b, c], r, flatt: 0.7 }) }
  return { bak, fram }
})()
export function Glerlikami({ styrkur = 0.55 }: { styrkur?: number }) {
  const g = useNet('likami').hud, m = useMemo(() => glerefni('#ffb3a4', styrkur), [styrkur])
  return <mesh geometry={g} material={m} raycast={() => null} renderOrder={6} />
}

/* ---------- Pakkaðar fitufrumur ---------- */
/** Kúlur sem liggja þétt saman í sporöskjulaga reit. Þær stærstu eru settar fyrst. */
export function pakka(n: number, [bx, by, bz]: P3, r0: number, r1: number, k = 0, thett = 0.86) {
  const ut: { p: THREE.Vector3; r: number }[] = [], p = new THREE.Vector3()
  for (let i = 0; ut.length < n && i < n * 260; i++) {
    const r = lerp(r1, r0, Math.min(1, ut.length / n + 0.2 * slembi(i, k + 4)))
    p.set((slembi(i, k + 1) * 2 - 1) * (bx - r), (slembi(i, k + 2) * 2 - 1) * (by - r), (slembi(i, k + 3) * 2 - 1) * Math.max(0, bz - r))
    if ((p.x / bx) ** 2 + (p.y / by) ** 2 > 0.95) continue
    if (ut.every((q) => q.p.distanceTo(p) > (q.r + r) * thett)) ut.push({ p: p.clone(), r })
  }
  return ut
}
