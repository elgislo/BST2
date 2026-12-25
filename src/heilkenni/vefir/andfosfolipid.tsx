import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Rammi, S, UPP, slanga, type P3 } from '../Rammi'

const MOT = '#8a7ae0', B2 = '#e0a050', HIMNA = '#6a90b0', RAUTT = '#b03440', FIBRIN = '#d8c090', FLAGA = '#d8c49a'

/** Ypsilonlaga mótefni í einu neti. Armarnir snúa niður. */
export const YNET = (() => { const hl: THREE.BufferGeometry[] = []; const armur = (x: number, y: number, h: number, l: number, r: number) => { const g = new THREE.CapsuleGeometry(r, l, 8, 14); g.rotateZ(h); g.translate(x, y, 0); hl.push(g) }; armur(0, 0.3, 0, 0.42, 0.095); armur(-0.2, -0.17, -0.72, 0.36, 0.085); armur(0.2, -0.17, 0.72, 0.36, 0.085)
  const p: number[] = [], n: number[] = [], ix: number[] = []; for (const g of hl) { const o = p.length / 3; p.push(...(g.attributes.position.array as Float32Array)); n.push(...(g.attributes.normal.array as Float32Array)); ix.push(...Array.from(g.index!.array, (i) => i + o)) } const u = new THREE.BufferGeometry(); u.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); u.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); u.setIndex(ix); return u })()

/* ---------- Mótefnin setjast á himnuna ---------- */
const PX = [-2.5, -1.9, -0.3, 0.3, 1.9, 2.5]
export function Binding({ v }: Senueigindi) {
  const k = useMjukt(v, 0.9), a = useMemo(() => new THREE.Color(HIMNA), []), b = useMemo(() => new THREE.Color('#d8705a'), []), bylgja = (x: number, z: number, t: number) => -1 + 0.05 * Math.sin(x * 1.6 + t * 0.8) + 0.04 * Math.sin(z * 2 + t)
  return <Rammi y={0.3} snu={[0.28, -0.25, 0]}>
    {/* Tvöfalt lag fosfólípíða */}
    <Agnir n={2 * 34 * 7} litur="#fff" ljos={0} r={0.095} lita={(i, c) => { const x = -3.3 + (Math.floor(i / 2) % 34) * 0.2; c.copy(a).lerp(b, 0.75 * k.current * Math.max(...[-2.2, 0, 2.2].map((q) => Math.exp(-((x - q) ** 2) * 2.2)))) }} f={(i, t, o) => { const x = -3.3 + (Math.floor(i / 2) % 34) * 0.2, z = (Math.floor(i / 68) - 3) * 0.24; o.position.set(x, bylgja(x, z, t) - (i % 2 ? 0.52 : 0), z) }} />
    <Agnir n={34 * 7} litur="#a89878" ljos={0.02} f={(i, t, o) => { const x = -3.3 + (i % 34) * 0.2, z = (Math.floor(i / 34) - 3) * 0.24; o.position.set(x, bylgja(x, z, t) - 0.26, z) }}><capsuleGeometry args={[0.028, 0.3, 4, 8]} /></Agnir>
    {/* β2-glýkóprótein I úr fimm hlutum. Eitt og sér flýtur það laust, með mótefni situr það á himnunni. */}
    <Agnir n={30} litur={B2} ljos={0.1} r={0.135} f={(i, t, o) => { const j = Math.floor(i / 5), d = i % 5, q = S(k.current, 0.1 + 0.08 * j, 0.6 + 0.06 * j), hr = d * 1.1 + t * 0.4 + j, lx = PX[j] * 0.95 + 0.35 * Math.cos(hr) + 0.25 * Math.sin(t * 0.5 + j), ly = 0.85 + 0.75 * Math.sin(j * 2.3 + t * 0.35) + 0.35 * Math.sin(hr), s = PX[j] < 0 && j % 2 === 0 ? 1 : j % 2 ? -1 : 1; o.position.set(lx * (1 - q) + q * (PX[j] + s * 0.05 * d * d * 0.35), ly * (1 - q) + q * (bylgja(PX[j], 0, t) + 0.16 + d * 0.21), 0.25 * (1 - q)) }} />
    <Agnir n={3} litur={MOT} ljos={0.12} f={(i, t, o) => { const q = S(k.current, 0.45 + 0.1 * i, 0.95); if (k.current < 0.05) return false; o.position.set([-2.2, 0, 2.2][i], 0.62 + 2.4 * (1 - q) + bylgja(0, 0, t) + 1, 0.02); o.rotation.y = (1 - q) * t; o.scale.setScalar(1.15 * S(k.current, 0.05, 0.4)) }}><primitive object={YNET} attach="geometry" /></Agnir>
    <Merki position={[-3.2, -2, 0]} texti="Frumuhimna" flokkur="daufur" />{v === 1 && <Merki position={[0.2, 2.15, 0]} texti="Mótefni" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.75, 0]} texti={v ? 'Mótefnin virkja frumuna' : 'Próteinið flýtur í blóðinu'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Æðin og blóðtappinn ---------- */
const LEID: P3[] = [[-3.7, 0.15, 0], [-1.6, -0.1, 0], [0.4, 0.12, 0], [2, -0.05, 0], [3.7, 0.15, 0]]
function Blodrasin({ ert, mot = 1, merki, lykill }: { ert: number; mot?: number; merki: string; lykill: number }) {
  const g = useNet('blodfrumur'), k = useMjukt(ert, 0.55), m = useMjukt(mot, 1), fas = useRef(0), c = useMemo(() => new THREE.CatmullRomCurve3(LEID.map((q) => new THREE.Vector3(...q))), []), ror = useMemo(() => slanga(LEID, 1.12, 120), []), w = useMemo(() => new THREE.Vector3(), []), sar = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame((_, dt) => { fas.current += Math.min(dt, 0.05) * (0.1 - 0.075 * S(k.current, 0.4, 1)); if (sar.current) sar.current.opacity = 0.75 * S(k.current, 0, 0.2) })
  return <Rammi y={0.35} snu={[0.1, -0.22, 0]}>
    <mesh geometry={ror} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#b8505a" transparent opacity={0.28} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <mesh position={[0.5, -0.92, 0.3]} rotation={[0.4, 0, 0]} scale={[0.75, 0.13, 0.5]} raycast={() => null}><sphereGeometry args={[1, 32, 20]} /><meshPhysicalMaterial ref={sar} color="#e05a48" emissive="#e05a48" emissiveIntensity={0.2} transparent opacity={0} depthWrite={false} roughness={0.7} /></mesh>
    <Agnir n={64} litur={RAUTT} ljos={0.08} f={(i, _t, o) => { const st = S(k.current, 0.45, 1), u = (slembi(i, 361) + fas.current) % 1, bid = u > 0.44 && st > 0.05 ? Math.max(0, 1 - st * 1.15) : 1; if (bid < 0.05) return false; c.getPointAt(u, w); const a = i * 2.4, r = 0.8 * Math.sqrt(slembi(i, 362)); o.position.set(w.x, w.y + Math.cos(a) * r, Math.sin(a) * r); o.rotation.set(i, fas.current * 6 + i, 0); o.scale.setScalar(0.24 * bid * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Mótefnin sitja á æðaþelinu */}
    <Agnir n={22} litur={MOT} ljos={0.15} f={(i, t, o) => { const q = S(m.current * 22 - i, 0, 1); if (q < 0.03) return false; const u = (i + 0.5) / 22, a = i * 2.4; c.getPointAt(u, w); o.position.set(w.x, w.y + Math.cos(a) * 0.98, Math.sin(a) * 0.98); o.rotation.set(Math.sin(a) * -1.57, 0, Math.PI + (Math.cos(a) > 0 ? Math.PI : 0) + 0.08 * Math.sin(t * 2 + i)); o.scale.setScalar(0.3 * q) }}><primitive object={YNET} attach="geometry" /></Agnir>
    <Agnir n={90} litur={FIBRIN} ljos={0.05} f={(i, _t, o) => { const q = S(k.current, 0.25 + 0.55 * (i / 90), 0.35 + 0.6 * (i / 90)); if (q < 0.03) return false; const a = slembi(i, 363) * 6.28, r = 0.95 * Math.sqrt(slembi(i, 364)), y = -0.95 + (1 + Math.sin(a) * r) * 0.95; o.position.set(0.5 + Math.cos(a) * r * 1.05, y * 0.98, (slembi(i, 365) - 0.5) * 1.5 * Math.sqrt(Math.max(0.1, 1 - y * y))); o.rotation.set(i * 1.1, i * 0.7, i * 2.1); o.scale.set(1, q, 1) }}><capsuleGeometry args={[0.022, 0.85, 4, 7]} /></Agnir>
    <Agnir n={46} litur="#fff" ljos={0} lita={(i, q) => { q.set(i % 3 ? FLAGA : RAUTT) }} f={(i, _t, o) => { const q = S(k.current, 0.15 + 0.7 * (i / 46), 0.3 + 0.7 * (i / 46)); if (q < 0.03) return false; const y = -0.9 + 1.75 * (i / 46), b = Math.sqrt(Math.max(0.05, 1 - y * y)); o.position.set(0.5 + (slembi(i, 366) - 0.5) * 1.7 * (1.05 - 0.45 * i / 46) - (1 - q) * 2, y, (slembi(i, 367) - 0.5) * 1.6 * b); o.rotation.set(i, i * 2, 0); o.scale.setScalar(q * (i % 3 ? 0.26 : 0.24)) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    <Merki position={[-3.2, 1.55, 0]} texti="Æð" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.5, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Tappinn = ({ v }: Senueigindi) => <Blodrasin ert={v} lykill={v} merki={v ? 'Áreiti hleypir storknun af stað' : 'Blóðið er tilbúið að storkna'} />

/* ---------- Tilraunaglös ---------- */
/** storkið: 0 til 1. mot: mótefni á floti. */
function Glas({ x, storkid, mot = 0, n = 0, litur = '#a83440' }: { x: number; storkid: () => number; mot?: number; n?: number; litur?: string }) {
  return <group position={[x, 0, 0]}>
    <mesh renderOrder={5} raycast={() => null}><capsuleGeometry args={[0.68, 2.2, 24, 48]} /><meshPhysicalMaterial color="#b8d0e8" transparent opacity={0.16} depthWrite={false} roughness={0.15} envMapIntensity={0.5} /></mesh>
    <Agnir n={150} litur={litur} ljos={0.06} r={0.115} f={(i, t, o) => { const s = storkid(), a = i * 2.4, r = 0.43 * Math.sqrt(slembi(i, 371 + n)), h = i / 150, laus = 0.09 * (1 - s); const y = -1.35 + 1.95 * h, br = y < -1.05 ? 0.8 : 1; o.position.set(Math.cos(a) * r * br + laus * Math.sin(t * 1.6 + i * 1.3), y * (1 - 0.18 * s) - 0.1 * s + laus * Math.cos(t * 1.3 + i), Math.sin(a) * r * br + laus * Math.sin(t * 1.1 + i * 2)) }} />
    <Agnir n={70} litur={FIBRIN} ljos={0.06} f={(i, _t, o) => { const s = S(storkid() * 70 - i, 0, 5); if (s < 0.03) return false; const a = i * 2.4, r = 0.32 * Math.sqrt(slembi(i, 372 + n)); o.position.set(Math.cos(a) * r, -1.25 + 1.65 * slembi(i, 373 + n), Math.sin(a) * r + 0.1); o.rotation.set(i, i * 2.3, i * 0.7); o.scale.set(1, s, 1) }}><capsuleGeometry args={[0.02, 0.6, 4, 7]} /></Agnir>
    {mot > 0 && <Agnir n={mot} litur={MOT} ljos={0.15} f={(i, t, o) => { const a = i * 2.4 + t * 0.15; o.position.set(Math.cos(a) * 0.36, -1.1 + (1.7 * i) / mot + 0.08 * Math.sin(t + i), 0.3 + Math.abs(Math.sin(a)) * 0.2); o.rotation.set(0.3 * Math.sin(t + i), i, i); o.scale.setScalar(0.36) }}><primitive object={YNET} attach="geometry" /></Agnir>}
  </group>
}
function Tvoglos() {
  const t = useRef(0); useFrame((_, dt) => { t.current += Math.min(dt, 0.05) })
  return <Rammi y={0.45} snu={[0.06, -0.12, 0]}>
    <Glas x={-1.35} storkid={() => S(t.current % 11, 1, 3)} /><Glas x={1.35} n={9} mot={9} storkid={() => S(t.current % 11, 6.5, 9)} />
    <Merki position={[-1.35, 2.2, 0]} texti="Án mótefna" flokkur="daufur" /><Merki position={[1.35, 2.2, 0]} texti="Með mótefnum" flokkur="daufur" />
    <Merki position={[0, -2.6, 0]} texti="Storknar seinna í glasi" flokkur="fremst" />
  </Rammi>
}
export const Ofugmaelid = ({ v }: Senueigindi) => v ? <Blodrasin ert={1} lykill={v} merki="Storknar frekar í líkamanum" /> : <Tvoglos />
/** v: 0 eitt próf, 1 tvö próf með 12 vikna bili. */
export function Profin({ v }: Senueigindi) {
  const k = useMjukt(v, 1.2), sek = useRef<THREE.Group>(null)
  useFrame(() => { if (sek.current) { sek.current.scale.setScalar(Math.max(0.001, k.current)); sek.current.visible = k.current > 0.03 } })
  return <Rammi y={0.45} snu={[0.06, -0.12, 0]}>
    <group position={[-2, 0.15, 0]} scale={0.9}><Glas x={0} mot={9} storkid={() => 0} litur="#c8a868" /></group>
    <group ref={sek} position={[2, 0.15, 0]}><group scale={0.9}><Glas x={0} n={9} mot={9} storkid={() => 0} litur="#c8a868" /></group></group>
    <Agnir n={12} litur="#a898c8" ljos={0.12} f={(i, t, o) => { const s = S(k.current * 12 - i, 0, 1); o.position.set(-1.05 + i * 0.19, -0.1, 0.2); o.scale.setScalar(s * (0.9 + 0.1 * Math.sin(t * 3 - i * 0.5))); if (s < 0.03) return false }}><boxGeometry args={[0.12, 0.34, 0.12]} /></Agnir>
    {v === 1 && <Merki position={[0, 0.55, 0.2]} texti="12 vikur" flokkur="daufur" />}
    <Merki key={v} position={[0, -2.55, 0]} texti={v ? 'Mótefnin eru þar enn' : 'Eitt próf dugar ekki'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Fylgjan ---------- */
/** Greinar fylgjunnar sem hanga niður í blóð móðurinnar. */
const GREINAR = (() => {
  const ut: { a: THREE.Vector3; d: THREE.Vector3; l: number; r: number; stig: number; nr: number }[] = []; let n = 0
  const vaxa = (a: THREE.Vector3, h: number, stig: number) => { const l = [0.85, 0.72, 0.55][stig] * (0.85 + 0.3 * slembi(n, 381)), d = new THREE.Vector3(Math.sin(h), -Math.cos(h), 0.5 * (slembi(n, 382) - 0.5)).normalize(); ut.push({ a, d, l, r: [0.2, 0.15, 0.12][stig], stig, nr: n }); n++; if (stig > 1) return; const e = a.clone().addScaledVector(d, l); for (const s of [-1, 0.05, 1]) vaxa(e, h * 0.6 + s * (0.62 + 0.2 * slembi(n, 383)), stig + 1) }
  for (const x of [-2.1, 0, 2.1]) vaxa(new THREE.Vector3(x, 1.35, 0), 0.1 * x * 0.5, 0); return ut
})()
export function Fylgjan({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), k = useMjukt(v, 0.8), w = useMemo(() => new THREE.Vector3(), []), N = GREINAR.length, vid = (i: number) => (GREINAR[i].stig === 2 && slembi(i, 384) < 0.45 ? 1 - 0.95 * k.current : 1 - 0.12 * k.current)
  const grein = (j: number) => (i: number, _t: number, o: THREE.Object3D) => { const q = GREINAR[i], s = vid(i); if (s < 0.08) return false; o.position.copy(q.a).addScaledVector(q.d, (q.l * s) / 2); o.quaternion.setFromUnitVectors(UPP, q.d); const r = j ? q.r * 0.42 : q.r; o.scale.set(r * (0.5 + 0.5 * s), q.l * s * (j ? 0.92 : 1), r * (0.5 + 0.5 * s)) }
  return <Rammi y={0.3} snu={[0.1, -0.2, 0]}>
    <mesh position={[0, 1.65, 0]} raycast={() => null}><boxGeometry args={[6.4, 0.4, 1.5]} /><meshStandardMaterial color="#6e3a48" roughness={0.95} envMapIntensity={0.2} /></mesh>
    <Agnir n={N} litur="#c88090" ljos={0.05} gegn={0.45} f={grein(0)}><capsuleGeometry args={[1, 0.6, 10, 20]} /></Agnir>
    <Agnir n={N} litur="#a03448" ljos={0.12} f={grein(1)}><capsuleGeometry args={[1, 0.8, 8, 14]} /></Agnir>
    {/* Blóð móðurinnar */}
    <Agnir n={56} litur={RAUTT} ljos={0.08} f={(i, t, o) => { if (slembi(i, 385) < 0.45 * k.current) return false; const u = (slembi(i, 386) + t * (0.06 - 0.03 * k.current)) % 1; o.position.set(-3.4 + 6.8 * u, 0.9 - 2.7 * slembi(i, 387) + 0.15 * Math.sin(u * 9 + i), 0.45 + 0.45 * slembi(i, 388)); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(0.19 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Súrefni á leið inn í greinarnar */}
    <Agnir n={46} litur="#7ac0e8" ljos={0.25} r={0.05} f={(i, t, o) => { if (slembi(i, 389) < 0.7 * k.current) return false; const q = GREINAR[(i * 5) % N], u = (slembi(i, 390) + t * 0.22) % 1; w.copy(q.a).addScaledVector(q.d, q.l * slembi(i, 391)); o.position.set(w.x + (1 - u) * 0.6 * (i % 2 ? 1 : -1), w.y + (1 - u) * 0.15, w.z + 0.7 * (1 - u) + 0.1); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6)) }} />
    <Agnir n={24} litur={MOT} ljos={0.15} f={(i, t, o) => { const s = S(k.current * 24 - i, 0, 2); if (s < 0.03) return false; const q = GREINAR[(i * 7) % N]; o.position.copy(q.a).addScaledVector(q.d, q.l * 0.6); o.position.z += 0.32 + 0.02 * Math.sin(t * 2 + i); o.rotation.set(-1.1, 0, i); o.scale.setScalar(0.36 * s) }}><primitive object={YNET} attach="geometry" /></Agnir>
    <Agnir n={60} litur={FIBRIN} ljos={0.05} f={(i, _t, o) => { const s = S(k.current, 0.4 + 0.4 * slembi(i, 392), 0.7 + 0.3 * slembi(i, 392)); if (s < 0.03) return false; const x = [-1.15, 1.2][i % 2]; o.position.set(x + (slembi(i, 393) - 0.5) * 0.9, -0.35 + (slembi(i, 394) - 0.5) * 0.9, 0.5 + 0.3 * slembi(i, 395)); o.rotation.set(i, i * 2, i * 0.7); o.scale.set(1, s, 1) }}><capsuleGeometry args={[0.02, 0.5, 4, 7]} /></Agnir>
    <Merki position={[-2.9, 2.2, 0]} texti="Fylgja" flokkur="daufur" /><Merki position={[3, -1.75, 0]} texti="Blóð móður" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Fylgjan vex verr og fær minna blóð' : 'Fylgjan sækir súrefni í blóðið'} flokkur="fremst" />
  </Rammi>
}

export const Rannsoknin = ({ v }: Senueigindi) => <Punktar key={v} n={v ? 59 : 61} b={10} lit={v ? 7 : 0} c="#e07a68" merki={v ? 'Rivaroxaban: 7 af 59' : 'Warfarín: enginn af 61'} />
export const Fjoldinn = () => <Punktar n={2000} b={58} lit={1} c={MOT} merki="Um 1 af 2000" />
