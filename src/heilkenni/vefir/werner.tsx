import { useMemo } from 'react'
import * as THREE from 'three'
import { useMjukt, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Mott, Rammi, S, type P3 } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { FRUMA } from './wiskottaldrich'

const WRN = '#c87ab0', HETTA = '#f0b040', FR = '#7aa8c8', GOMUL = '#8a8490'

/* ---------- Helíkasinn opnar DNA ---------- */
/** Tveir þræðir sem vindast saman hægra megin við gaffalinn og eru aðskildir vinstra megin. DNA rennur til vinstri. */
export function Vinda({ v }: Senueigindi) {
  const heilt = useMjukt(v ? 0 : 1, 0.8), fas = useMemo(() => ({ f: 0 }), []), c = useMemo(() => ['#5aa8ff', '#ffb45a'].map((x) => new THREE.Color(x)), [])
  const stad = (x: number, p: number, o: THREE.Object3D) => { const g = S(-x, 0, 2.6), w = (x + fas.f) * 3.1 + p * Math.PI, a = 1 - S(-x, -0.1, 0.7); o.position.set(x, a * 0.42 * Math.cos(w) + (p ? -1 : 1) * (1 - a) * (0.42 + 0.85 * g), a * 0.42 * Math.sin(w)) }
  return <Rammi y={0.35} snu={[0.1, -0.22, 0]}>
    <Agnir n={220} litur="#fff" lita={(i, q) => { q.copy(c[i % 2]) }} f={(i, t, o, dt) => { if (!i) fas.f += dt * (0.12 + 0.4 * heilt.current) * (heilt.current > 0.5 ? 1 : 0.5 + 0.5 * Math.sin(t * 5)); stad(3.2 - (Math.floor(i / 2) / 109) * 6.4, i % 2, o) }}><sphereGeometry args={[0.095, 14, 10]} /></Agnir>
    <Agnir n={26} litur="#b8aed0" ljos={0.03} f={(i, _t, o) => { const u = ((i * 0.13 - fas.f) % 3.38 + 3.38) % 3.38, x = u - 0.12, w = (x + fas.f) * 3.1; if (x < 0) return false; o.position.set(x, 0, 0); o.rotation.x = w; o.scale.set(1, 0.8, 1) }}><cylinderGeometry args={[0.028, 0.028, 1, 6]} /></Agnir>
    {/* WRN situr eins og hringur um gaffalinn */}
    <Agnir n={6} litur={WRN} ljos={0.08} f={(i, t, o) => { const k = heilt.current; if (k < 0.03) return false; const w = (i / 6) * 6.283 + t * 0.9, r = 0.72 + 1.6 * (1 - k); o.position.set(0.08, Math.cos(w) * r, Math.sin(w) * r); o.rotation.x = w; o.scale.setScalar(k) }}><capsuleGeometry args={[0.24, 0.3, 14, 24]} /></Agnir>
    {/* Skemmdir sem verða þegar gaffallinn stendur fastur */}
    <Agnir n={14} litur="#e0503c" ljos={0.4} r={0.07} f={(i, t, o) => { const k = 1 - heilt.current, u = (slembi(i, 1601) + t * 0.5) % 1; if (k < 0.1) return false; const w = i * 2.4; o.position.set(0.05 + Math.cos(w) * u * 0.9, Math.sin(w) * u * 0.9, 0.5); o.scale.setScalar(k * (1 - u)) }} />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Gaffallinn stöðvast oftar' : 'WRN greiðir úr DNA'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Frumur hætta að skipta sér ---------- */
const NF = 110, DISK: P3[] = Array.from({ length: NF }, (_, i) => { const w = i * 2.39996, r = 2.15 * Math.sqrt((i + 0.3) / NF); return [Math.cos(w) * r * 1.2, Math.sin(w) * r, 0.1 * (slembi(i, 1611) - 0.5)] })
export function Skiptingar({ v }: Senueigindi) {
  const t0 = useTimi(v), l = useMemo(() => [new THREE.Color(FR), new THREE.Color(GOMUL)], []), hamark = v ? 16 : NF
  const fj = () => Math.min(hamark, Math.pow(2, Math.max(0, t0.current - 0.4) * 1.15)), elli = () => (v ? S(t0.current, 4.2, 6.5) : 0)
  return <Rammi y={0.35} snu={[-0.35, -0.15, 0]}>
    <mesh position={[0, 0, -0.35]} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><cylinderGeometry args={[2.95, 2.95, 0.12, 72]} /><Mott c="#5a4a6a" /></mesh>
    <mesh position={[0, 0, -0.18]} raycast={() => null}><torusGeometry args={[2.95, 0.08, 12, 80]} /><Mott c="#8a7a9a" /></mesh>
    <Agnir key={v} n={NF} litur="#fff" lita={(_i, c) => { c.copy(l[0]).lerp(l[1], elli()) }} f={(i, t, o) => {
      const s = S(fj() - i, 0, 1); if (s < 0.02) return false
      const e = elli(), m = Math.floor(i / 2), a = DISK[i], b = DISK[m], dr = 1 + 0.75 * e
      o.position.set((b[0] + (a[0] - b[0]) * s) * dr, (b[1] + (a[1] - b[1]) * s) * dr, a[2]); o.rotation.set(0.1 * Math.sin(t + i), 0, i); o.scale.set(0.155 * s * (1 + 1.1 * e), 0.155 * s * (1 + 0.7 * e), 0.155 * s * (1 - 0.3 * e))
    }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Merki key={'m' + v} position={[0, -2.5, -0.9]} texti={v ? 'Færri en 30 tvöfaldanir' : '40 til 100 tvöfaldanir'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Litningsendar ---------- */
const LITN: P3[] = [[-2, 0.9, 0], [0, 0.95, 0.1], [2, 0.9, 0], [-2, -1.15, 0], [0, -1.1, 0.1], [2, -1.15, 0]]
const HORN = [[1, 1], [-1, 1], [1, -1], [-1, -1]]
const TYNDAR = new Set([1, 10, 19])
export function Endarnir({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7)
  return <Rammi y={0.35} snu={[0.08, -0.2, 0]}>
    {/* Tveir systurþræðir sem mætast í þráðhafti */}
    <Agnir n={24} litur="#7a88c8" ljos={0.04} f={(i, t, o) => { const [x, y] = HORN[i % 4], p = LITN[Math.floor(i / 4)]; o.position.set(p[0] + x * 0.2, p[1] + y * 0.38, p[2]); o.rotation.z = -x * y * 0.38 + 0.03 * Math.sin(t + i) }}><capsuleGeometry args={[0.16, 0.6, 14, 24]} /></Agnir>
    <Agnir n={6} litur="#7a88c8" ljos={0.04} r={0.21} f={(i, _t, o) => { o.position.set(...LITN[i]) }} />
    <Agnir n={24} litur={HETTA} ljos={0.12} r={0.185} f={(i, t, o) => {
      const [x, y] = HORN[i % 4], p = LITN[Math.floor(i / 4)], f = TYNDAR.has(i) ? S(k.current, 0.15, 0.9) : 0; if (f > 0.97) return false
      o.position.set(p[0] + x * (0.36 + 0.6 * f), p[1] + y * (0.8 + 0.5 * f), p[2] + 0.4 * f); o.scale.setScalar((1 - f) * (1 + 0.03 * Math.sin(t * 2 + i)))
    }} />
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Stöku hettur vantar' : 'Hetta á hverjum enda'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Ævin ---------- */
const AR = [12, 25, 35, 54], AEVI = ['Um 12 ára: vöxturinn', 'Upp úr tvítugu: hár og augu', 'Á fertugsaldri: bein og æðar', 'Meðalævi: 54 ár']
export function Aevin({ v }: Senueigindi) {
  const m = useMjukt(AR[v], 1.6), X = (a: number) => (a / 60) * 6 - 3
  return <Rammi y={0.35} snu={[0.04, -0.12, 0]}><group position={[0, -0.7, 0]}>
    <mesh raycast={() => null}><boxGeometry args={[6.1, 0.07, 0.4]} /><Mott c="#6a5a88" /></mesh>
    {/* Súla fyrir hvert ár. Hún fer úr bláu í grátt með aldri. */}
    <Agnir n={60} litur="#fff" lita={(i, c) => { c.set(FR).lerp(new THREE.Color('#d8d2dc'), S(i, 16, 34)); if (i > m.current) c.lerp(new THREE.Color('#3a3248'), 0.8) }} f={(i, t, o) => { const h = 0.3 + 1.9 * S(i, 0, 12) - 0.25 * S(i, 22, 54), lit = i <= m.current ? 1 : 0.45; o.position.set(X(i + 0.5), (h * lit) / 2 + 0.04, 0); o.scale.set(1, h * lit * (1 + 0.015 * Math.sin(t * 2 + i * 0.5)), 1) }}><boxGeometry args={[0.078, 1, 0.24]} /></Agnir>
    <Agnir n={1} litur={HETTA} ljos={0.3} f={(_i, t, o) => { o.position.set(X(m.current), 2.6 + 0.08 * Math.sin(t * 2.5), 0.1); o.rotation.z = Math.PI }}><coneGeometry args={[0.15, 0.32, 24]} /></Agnir>
    {[0, 20, 40, 60].map((a) => <Merki key={a} position={[X(a), -0.4, 0]} texti={String(a)} flokkur="daufur" />)}
    <Merki key={'e' + v} position={[0, -1.6, 0]} texti={AEVI[v]} flokkur="fremst" />
  </group></Rammi>
}

/* ---------- Augasteinninn ---------- */
/** Ljós fer í gegnum hornhimnu og augastein og mætist á sjónhimnunni. */
export function Augasteinn({ v }: Senueigindi) {
  const sky = useMjukt(v === 1 ? 1 : 0, 0.9), nyr = useMjukt(v === 2 ? 1 : 0, 0.9), skel = useVef({ a: '#c8bcb8', b: '#a89490', tid: 5, hryf: 0.004, gljai: 0.3, tvihlida: true }), e = useMemo(() => new THREE.MeshPhysicalMaterial({ transparent: true, roughness: 0.3, clearcoat: 0.6, envMapIntensity: 0.3, depthWrite: false }), []), a = useMemo(() => [new THREE.Color('#a8c8d8'), new THREE.Color('#b8a888')], [])
  return <Rammi y={0.35} snu={[0.1, -0.3, 0]}><group position={[0.7, 0.1, 0]}>
    {/* Hálft auga, opið að áhorfanda */}
    <mesh material={skel} rotation={[0, Math.PI, 0]} raycast={() => null}><sphereGeometry args={[1.9, 72, 48, 0, Math.PI, 0, Math.PI]} /></mesh>
    <mesh position={[0, 0, 0]} rotation={[0, Math.PI, 0]} raycast={() => null}><sphereGeometry args={[1.8, 72, 48, 0, Math.PI, 0, Math.PI]} /><Mott c="#a8504a" /></mesh>
    {[1, -1].map((s) => <mesh key={s} position={[-1.35, s * 1.02, 0.05]} raycast={() => null}><capsuleGeometry args={[0.09, 0.42, 10, 16]} /><Mott c="#5a7a8a" /></mesh>)}
    <mesh position={[-1.12, 0, 0.1]} scale={[0.36, 0.78, 0.6]} material={e} renderOrder={5} raycast={() => null} onBeforeRender={() => { e.color.lerpColors(a[0], a[1], sky.current); e.opacity = 0.35 + 0.6 * sky.current }}><sphereGeometry args={[1, 48, 32]} /></mesh>
    {/* Festingar á nýja augasteininum */}
    <Agnir n={2} litur="#7ac8b0" ljos={0.15} f={(i, _t, o) => { if (nyr.current < 0.03) return false; const h = i ? -1 : 1; o.position.set(-1.12, h * 0.86, 0.15); o.rotation.z = h * 0.5; o.scale.setScalar(nyr.current) }}><torusGeometry args={[0.16, 0.035, 10, 24, 4]} /></Agnir>
    <Agnir n={150} litur="#ffe08a" ljos={0.5} r={0.042} f={(i, t, o) => {
      const h = (i % 5) - 2, u = (slembi(i, 1631) + t * 0.22) % 1, x = -4 + 5.75 * u, y0 = h * 0.27, inni = S(x, -1.12, 1.75), dreif = (slembi(i, 1632) - 0.5) * 2.2 * inni * sky.current
      if (x > -1.1 && slembi(i, 1633) < 0.6 * sky.current) return false
      o.position.set(x, y0 * (1 - inni) + dreif, 0.35 * (1 - inni) + 0.12); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 14))
    }} />
    <Agnir n={1} litur="#ffd060" ljos={0.6} r={0.13} f={(_i, t, o) => { o.position.set(1.72, 0, 0.14); o.scale.setScalar((1 - sky.current) * (1 + 0.12 * Math.sin(t * 4))) }} />
  </group><Merki key={v} position={[0, -2.75, 0]} texti={['Ljósið mætist í einum punkti', 'Skýið dreifir ljósinu', 'Nýr augasteinn hleypir ljósi í gegn'][v]} flokkur="fremst" /></Rammi>
}

/* ---------- Fitufrumur sem þroskast ekki ---------- */
const FITA: P3[] = Array.from({ length: 24 }, (_, i) => { const r = Math.floor(i / 6); return [((i % 6) - 2.5) * 0.98 + (r % 2 ? 0.22 : -0.22), (r - 1.5) * 0.98, 0.25 * (slembi(i, 1641) - 0.5)] })
export function Fitan({ v }: Senueigindi) {
  const t0 = useTimi(v), k = (i: number) => (v && slembi(i, 1642) > 0.2 ? 0 : S(t0.current - 0.6 - 2.2 * slembi(i, 1643), 0, 2.2)), l = useMemo(() => [new THREE.Color('#c88a9a'), new THREE.Color(GOMUL)], [])
  return <Rammi y={0.35} snu={[0.1, -0.18, 0]}>
    <Agnir key={v} n={24} litur="#fff" lita={(i, c) => { c.copy(l[0]).lerp(l[1], v && slembi(i, 1642) > 0.2 ? S(t0.current, 0.8, 3) : 0) }} f={(i, t, o) => { const q = k(i), e = v && slembi(i, 1642) > 0.2 ? S(t0.current, 0.8, 3) : 0, a = FITA[i]; o.position.set(a[0] - 0.3 * q, a[1] - 0.24 * q, a[2] + 0.05); o.rotation.z = i; o.scale.set(0.24 * (1 - 0.45 * q) * (1 + 0.5 * e), 0.24 * (1 - 0.45 * q), 0.2 * (1 - 0.4 * q) * (1 + 0.02 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <Agnir n={24} litur="#e8c060" ljos={0.06} f={(i, t, o) => { const q = k(i); if (q < 0.03) return false; o.position.set(...FITA[i]); o.scale.setScalar(0.46 * q * (1 + 0.012 * Math.sin(t * 2 + i))) }}><sphereGeometry args={[1, 40, 28]} /></Agnir>
    <Merki key={'m' + v} position={[0, -2.75, 0]} texti={v ? 'Fáar verða að fitufrumum' : 'Forverar verða að fitufrumum'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Sár í húð ---------- */
export function Sarid({ v }: Senueigindi) {
  const k = useMjukt(v ? 0.62 : 1, 0.45), hud = useVef({ a: '#c89880', b: '#a87868', tid: 7, hryf: 0.006, gljai: 0.2 })
  const brun = (w: number) => 1 + 0.1 * Math.sin(3 * w + 1) + 0.06 * Math.sin(7 * w)
  return <Rammi y={0.35} snu={[-0.75, -0.2, 0.1]}>
    <mesh material={hud} position={[0, 0, -0.32]} raycast={() => null}><boxGeometry args={[6, 3.7, 0.62, 60, 40, 4]} /></mesh>
    <Agnir n={340} litur="#a83a3a" ljos={0} f={(i, _t, o) => { const w = i * 2.39996, r = Math.sqrt((i + 0.5) / 340) * 1.25 * k.current * brun(w); o.position.set(Math.cos(w) * r * 1.35, Math.sin(w) * r, -0.005); o.scale.set(0.13, 0.13, 0.05 + 0.03 * slembi(i, 1651)) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
    <Agnir n={90} litur="#d8a090" ljos={0} f={(i, _t, o) => { const w = (i / 90) * 6.283, r = 1.3 * k.current * brun(w); o.position.set(Math.cos(w) * r * 1.35, Math.sin(w) * r, 0); o.scale.set(0.13, 0.13, 0.1) }}><sphereGeometry args={[1, 18, 14]} /></Agnir>
    <Merki key={v} position={[0, -2, -1.87]} texti={v ? 'Sárin minnkuðu í rannsókninni' : 'Sár á fæti'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Tölur og erfðir ---------- */
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi v={v} nr={8} haed={0.27} merki={['Tvö heil gen: 25% líkur', 'Eitt breytt gen, arfberi: 50% líkur', 'Tvö breytt gen: 25% líkur']} />
export const Fjoldinn = ({ v }: Senueigindi) => <Punktar key={v} n={1000} b={40} lit={1} c={HETTA} merki={v ? 'Einn í 380 til 1000 svona hópum' : 'Einn í 20 til 40 svona hópum'} />
