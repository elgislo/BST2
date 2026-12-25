import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import BERK from '../../data/mork/berklar.json'
import { gull, useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P3, Skurdur } from './sameiginlegt/grunnur'

const INH = '#4fe0c0', RIF = '#ff7a2a', FITA = '#f0c050', BAKT = '#9be060'
const D = BERK as unknown as { hnutur: Sameind; inhi: number[]; nad: Sameind; fita: Sameind; inh: Sameind; rif: Sameind; rna: P3[]; dna: P3[][] }
/** Hluti sameindar: aðeins atómin sem skil velur. */
const hluti = (m: Sameind, val: (i: number) => boolean): Sameind => { const nr = new Map<number, number>(); m.a.forEach((_, i) => { if (val(i)) nr.set(i, nr.size) }); return { a: m.a.filter((_, i) => nr.has(i)), t: m.t.filter(([i, j]) => nr.has(i) && nr.has(j)).map(([i, j]) => [nr.get(i)!, nr.get(j)!]) } }
const midja = (m: Sameind) => [1, 2, 3].map((k) => m.a.reduce((s, a) => s + (a[k] as number), 0) / m.a.length) as P3
const flytja = (m: Sameind, c: P3): Sameind => ({ a: m.a.map((a) => [a[0], a[1] - c[0], a[2] - c[1], a[3] - c[2]] as Sameind['a'][number]), t: m.t })

/* ---------- Ensímin tvö: annað vekur lyfið, hitt lamast ---------- */
const INHI = new Set(D.inhi), LYFH = hluti(D.hnutur, (i) => INHI.has(i)), NADH = hluti(D.hnutur, (i) => !INHI.has(i)), LM = midja(LYFH), LYFH0 = flytja(LYFH, LM), FM = midja(D.fita), FITA0 = flytja(D.fita, FM), TENGI: P3 = [(D.fita.a[9][1] + D.fita.a[10][1]) / 2, (D.fita.a[9][2] + D.fita.a[10][2]) / 2, (D.fita.a[9][3] + D.fita.a[10][3]) / 2]
const HE = 7
export function Ensimin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-berklar'), T = useTimi(lyf), en = useVef({ a: '#6f86d8', b: '#2f3f86', tid: 1.8, hryf: 0.04 }), ka = useVef({ a: '#c07ad0', b: '#5e2f78', tid: 1.8, hryf: 0.04 }), fi = useRef<THREE.Group>(null), ly = useRef<THREE.Group>(null), bl = useRef<THREE.Mesh>(null), kg = useRef<THREE.Group>(null)
  const KP: P3 = sima ? [-1.75, 1.85, 0] : [-2.55, 1.75, 0], EP: P3 = sima ? [0.75, -0.55, 0] : [1.05, -0.35, 0], ES = sima ? 1.15 : 1.35
  const leid = useMemo(() => new THREE.CatmullRomCurve3([[3.3, -2.4, 2], [2.3, -1.7, 1.3], [1.35, -1.05, 0.95], [FM[0], FM[1], FM[2] + 0.03]].map((p) => new THREE.Vector3(...(p as P3)))), []), v = useMemo(() => new THREE.Vector3(), [])
  useFrame(() => {
    const t = T.current, u = (t % HE) / HE
    if (fi.current) { const inn = lyf ? 0.62 * mjuk(0.05, 0.36, u) * (1 - mjuk(0.5, 0.86, u)) : mjuk(0.05, 0.36, u) * (1 - mjuk(0.62, 0.94, u)); leid.getPoint(inn, fi.current.position); fi.current.rotation.set(0.7 * (1 - inn), -0.4 * (1 - inn), 0.6 * (1 - inn) + (lyf ? 0.12 * Math.sin(t * 5) * mjuk(0.34, 0.4, u) * (1 - mjuk(0.5, 0.56, u)) : 0)); fi.current.scale.setScalar(Math.max(0.001, Math.min(1, u * 14, (1 - u) * 14))) }
    if (bl.current) { const b = lyf ? 0 : mjuk(0.4, 0.45, u) * (1 - mjuk(0.47, 0.58, u)); bl.current.visible = b > 0.02; bl.current.scale.setScalar(0.08 + 0.2 * b); (bl.current.material as THREE.MeshBasicMaterial).opacity = 0.75 * b }
    if (ly.current) {
      // Ein sameind fer í gegnum KatG, losnar virk og festist á NAD í hinu ensíminu
      const a = mjuk(0.1, 1.6, t), b = mjuk(2.3, 4.2, t), k = ly.current; k.visible = lyf; v.set(lerp(KP[0] - 2.2, KP[0], a), lerp(KP[1] + 1.4, KP[1], a), lerp(2.4, 1.35, a)); k.position.set(lerp(v.x, EP[0] + LM[0] * ES, b), lerp(v.y, EP[1] + LM[1] * ES, b), lerp(v.z, EP[2] + LM[2] * ES, b)); k.rotation.set(2 * (1 - b), 1.4 * (1 - b), 1.8 * (1 - b)); k.scale.setScalar(ES * lerp(1.35, 1, b) * Math.min(1, t * 2 + 0.01))
    }
    if (kg.current) kg.current.scale.setScalar((sima ? 0.62 : 0.8) * (1 + (lyf ? 0.03 * Math.sin(t * 6) * mjuk(1.4, 1.8, t) * (1 - mjuk(2.4, 2.8, t)) : 0)))
  })
  return <group position={sima ? [0, 1.1, 0] : [0.95, 0.1, 0]} scale={sima ? 0.62 : 1}>
    <group ref={kg} position={KP} rotation={[0.1, 0.25, 0]}><mesh geometry={g.katg} material={ka} raycast={() => null} /></group>
    <group position={EP} scale={ES}>
      <mesh geometry={g.inha} material={en} raycast={() => null} /><Skurdur g={g.inha_flotur} litur="#bcc6ee" />
      <Lyfjasameind m={NADH} r={0.036} kol="#8f9ab8" />
      <group ref={fi}><Lyfjasameind m={FITA0} r={0.045} kol={FITA} /></group>
      <mesh ref={bl} position={TENGI} visible={false} raycast={() => null}><sphereGeometry args={[1, 24, 18]} /><meshBasicMaterial color="#fff2c0" transparent depthWrite={false} /></mesh>
    </group>
    <group ref={ly} visible={false}><Lyfjasameind m={LYFH0} r={0.05} kol={INH} /></group>
    {/* Fleiri lyfjasameindir á leið að KatG */}
    {lyf && [0, 1, 2, 3].map((i) => <Laus key={i} i={i} T={T} til={KP} />)}
    <Merki position={[KP[0], KP[1] + (sima ? 1.15 : 1.3), 0.4]} texti="KatG" flokkur="" />
    <Merki position={[EP[0] + (sima ? 0.6 : 0.5), EP[1] + (sima ? 2.65 : 2.45), 0.4]} texti="InhA" flokkur="" />
    {lyf ? <><Merki position={[EP[0] + LM[0] * ES, EP[1] + LM[1] * ES, 0.6]} hlid={sima ? 14 : 80} texti="Lyfið fast á NAD" flokkur="lina fremst" /><Merki position={[EP[0] + (sima ? 0.6 : 1.6), EP[1] - 2.55, 1.2]} texti="Fitusýran kemst ekki inn" flokkur="" /></>
      : <Merki position={[EP[0] + TENGI[0] * ES, EP[1] + TENGI[1] * ES, 0.6]} hlid={sima ? 14 : 80} texti="Fitusýran lengist" flokkur="lina fremst" />}
  </group>
}
function Laus({ i, T, til }: { i: number; T: React.RefObject<number>; til: P3 }) {
  const r = useRef<THREE.Group>(null)
  useFrame(() => { const o = r.current; if (!o) return; const u = (T.current / 6 + i * 0.25 + 0.4) % 1, a = mjuk(0, 0.8, u), h = i * 1.7 + 1.9; o.position.set(til[0] + Math.cos(h) * lerp(2.6, 0.25, a), til[1] + Math.sin(h) * lerp(1.7, 0.2, a), lerp(1.8, 0.9, a)); o.rotation.set(T.current * 0.7 + i, i * 2, T.current * 0.5); o.scale.setScalar(1.5 * Math.min(1, u * 8, (1 - u) * 7)) })
  return <group ref={r}><Lyfjasameind m={D.inh} r={0.045} kol={INH} /></group>
}

/* ---------- Vaxhjúpurinn utan um bakteríuna ---------- */
const BL = 1.75, BR = 1.02, NHAR = 1500, OPNUN = Math.PI * 0.29, THEKJA = Math.PI * 1.42
/** Staður á yfirborði staflaga frumu: s langs, h hringinn. n er stefnan út. */
function yfirb(s: number, h: number, r: number, L: number, p: THREE.Vector3, n: THREE.Vector3) {
  const boga = (Math.PI / 2) * r, heild = 2 * L + 2 * boga, q = s * heild; let x = 0, rr = r, nx = 0
  if (q < boga) { const a = q / r; x = -L - r * Math.cos(a); rr = r * Math.sin(a); nx = -Math.cos(a) } else if (q > heild - boga) { const a = (heild - q) / r; x = L + r * Math.cos(a); rr = r * Math.sin(a); nx = Math.cos(a) } else x = q - boga - L
  const y = Math.cos(h), z = Math.sin(h), k = Math.sqrt(1 - nx * nx); p.set(x, y * rr, z * rr); n.set(nx, y * k, z * k)
}
const stafnet = (r: number) => { const p: THREE.Vector2[] = [], n = 24; for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 2); p.push(new THREE.Vector2(Math.max(0.0001, r * Math.sin(a)), -BL - r * Math.cos(a))) } for (let i = 1; i < 16; i++) p.push(new THREE.Vector2(r, lerp(-BL, BL, i / 16))); for (let i = 0; i <= n; i++) { const a = (i / n) * (Math.PI / 2); p.push(new THREE.Vector2(Math.max(0.0001, r * Math.cos(a)), BL + r * Math.sin(a))) } return new THREE.LatheGeometry(p, 72, OPNUN, THEKJA).rotateZ(-Math.PI / 2) }
export function Hjupurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), him = useVef({ a: '#c89a78', b: '#6a452e', tid: 3, hryf: 0.015, gljai: 0.4, tvihlida: true }), veg = useVef({ a: '#7f9ac8', b: '#384c78', tid: 5, hryf: 0.05, gljai: 0.25, tvihlida: true }), har = useMemo(() => new THREE.MeshStandardMaterial({ color: FITA, roughness: 0.5 }), []), dn = useVef({ a: '#9a7ad8', b: '#4a3488', tid: 5, hryf: 0.02, gljai: 0.35 }), skel = useRef<THREE.Group>(null)
  const g = useMemo(() => { const k = (i: number) => new THREE.Vector3((slembi(i, 1489) - 0.5) * 3.2, (slembi(i, 1490) - 0.5) * 0.95, (slembi(i, 1491) - 0.5) * 0.8); return { him: stafnet(BR), veg: stafnet(BR + 0.1), har: new THREE.CapsuleGeometry(0.026, 0.34, 4, 8).translate(0, 0.18, 0), dna: new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 34 }, (_, i) => k(i))), 420, 0.045, 10) } }, [])
  const S = useMemo(() => Array.from({ length: NHAR }, (_, i) => ({ s: slembi(i, 1492), u: slembi(i, 1493), f: slembi(i, 1494) })), []), p = useMemo(() => new THREE.Vector3(), []), n = useMemo(() => new THREE.Vector3(), []), Y = useMemo(() => new THREE.Vector3(0, 1, 0), [])
  const stada = () => { const t = T.current; return lyf ? { teygja: 0, eyd: mjuk(2, 9.5, t), leki: mjuk(8.2, 11, t) } : { teygja: 0.5 - 0.5 * Math.cos(Math.min(1, (t % 14) / 10) * Math.PI), eyd: 0, leki: 0 } }
  /** Lykkjan teygist þegar bakterían vex í endana. x langs frumunnar færist út. */
  const teyg = (x: number, k: number) => x * (1 + 0.24 * k)
  useFrame(() => { const s = stada(); if (skel.current) skel.current.scale.set(1 + 0.24 * s.teygja, 1 + 0.05 * s.leki * Math.sin(T.current * 2), 1) })
  return <group position={sima ? [0, 1.1, 0] : [1.15, 0.2, 0]} scale={sima ? 0.6 : 1.12} rotation={[0.12, -0.2, 0.06]}>
    <group ref={skel}>
      <mesh geometry={g.him} material={him} raycast={() => null} />
      <mesh geometry={g.veg} material={veg} raycast={() => null} />
      <mesh geometry={g.dna} material={dn} position={[0, -0.05, -0.05]} raycast={() => null} />
    </group>
    {/* Mýkólsýrur: standa út úr veggnum eins og hár. Ný koma í endana. Með lyfinu detta þær af og engar nýjar koma. */}
    <Eintok n={NHAR} geo={g.har} efni={har} f={(i, o, t) => {
      const q = S[i], st = stada(), a = Math.PI / 2 + OPNUN + q.u * THEKJA; yfirb(q.s, a, BR + 0.1, BL, p, n); if (lyf && q.f < st.eyd * 0.94) { const v = mjuk(q.f / 0.94, q.f / 0.94 + 0.09, st.eyd); if (v >= 1) return false; p.addScaledVector(n, v * 0.9); o.scale.setScalar(1 - v) }
      const endi = Math.abs(p.x) > BL * 0.94; o.position.set(teyg(p.x, st.teygja), p.y, p.z); n.x += 0.1 * Math.sin(t * 1.5 + i); n.normalize(); o.quaternion.setFromUnitVectors(Y, n); if (!lyf && endi) o.scale.y = 0.75 + 0.25 * Math.sin(t * 2 + i)
    }} />
    {/* Nýjar fitusýrur á leið í vegginn */}
    <Agnir n={26} litur={FITA} ljos={0.2} f={(i, t, o) => { const s = stada(), u = (slembi(i, 1495) + t * 0.14) % 1; if (lyf && slembi(i, 1496) < mjuk(0, 3, T.current)) return false; const h = i % 2 ? 1 : -1, a = slembi(i, 1497) * 6.28; o.position.set(teyg(h * lerp(0.4, 2.5, u), s.teygja), Math.sin(a) * lerp(0.2, 0.8, u), Math.cos(a) * lerp(0.1, 0.45, u)); o.rotation.set(t + i, i, 1.2); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }}><capsuleGeometry args={[0.03, 0.26, 4, 8]} /></Agnir>
    {/* Innihald frumunnar. Þegar hjúpurinn gefur sig lekur það út. */}
    <Agnir n={120} litur="#d8a07a" ljos={0.06} f={(i, t, o) => { const s = stada(), x = (slembi(i, 1498) - 0.5) * 4.6, a = slembi(i, 1499) * 6.28, r = 0.85 * Math.sqrt(slembi(i, 1500)), k = slembi(i, 1501), ut = k < 0.75 ? mjuk(k * 0.8, 1, s.leki) : 0; const h = x > 0 ? 1 : -1; o.position.set(teyg(x, s.teygja) + h * 2.1 * ut + 0.04 * Math.sin(t + i), Math.cos(a) * r * (1 + 1.1 * ut) + 0.5 * ut * Math.sin(i), Math.sin(a) * r * 0.75 + ut * 0.8); o.scale.setScalar(1 - 0.75 * ut * mjuk(11, 15, T.current)) }}><sphereGeometry args={[0.06, 14, 10]} /></Agnir>
    {lyf && <Agnir n={70} litur={INH} ljos={0.4} f={(i, t, o) => { const u = (slembi(i, 1502) + t * 0.08) % 1, a = slembi(i, 1503) * 6.28, x = (slembi(i, 1504) - 0.5) * 4.4, r = lerp(3, 0.25, mjuk(0, 0.7, u)); o.position.set(x, Math.cos(a) * r, Math.abs(Math.sin(a)) * r * 0.7 + 0.2); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.075, 0]} /></Agnir>}
    <Merki position={[-1.1, BR + 0.62, 0]} hlid={sima ? 0 : -50} texti={lyf ? 'Hjúpurinn eyðist' : 'Vaxhjúpur'} flokkur={sima ? (lyf ? 'fremst' : '') : `lina${lyf ? ' fremst' : ''}`} />
    <Merki position={[lyf ? 2.6 : 2.75, -1.45, 0.5]} texti={lyf ? 'Innihaldið lekur út' : 'Vex í endana'} flokkur={lyf ? 'fremst' : 'daufur'} />
    {!sima && <Merki position={[0.2, -1.75, 0.4]} texti="Berklabaktería" flokkur="daufur" />}
  </group>
}

/* ---------- RNA-pólýmerasinn ---------- */
const NR = 30, ND = 48
export function Rnaid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-berklar'), T = useTimi(lyf), en = useVef({ a: '#5fa0c4', b: '#23506e', tid: 1.8, hryf: 0.04 }), ri = useRef<THREE.Group>(null), RM = useMemo(() => midja(D.rif), []), RIF0 = useMemo(() => flytja(D.rif, RM), [RM]), klukka = useRef(0), lengd = useRef(lyf ? 3 : 26), stutt = useRef(0)
  const L = useMemo(() => {
    const V = (p: P3) => new THREE.Vector3(...p), rna = [...D.rna.slice(20, 32).reverse().map(V), new THREE.Vector3(1.5, 0.75, 1.15), new THREE.Vector3(1.85, 1.05, 1.35), new THREE.Vector3(2.15, 1.5, 1.4), new THREE.Vector3(2.35, 2.05, 1.3), new THREE.Vector3(2.7, 2.55, 1.2)]
    // DNA framan við ensímið er lengt með sama skrúfgangi
    const a = D.dna[0].map(V).reverse(), b = D.dna[1].map(V), n = a.length, mid = (i: number) => a[n - 1 - i].clone().add(b[n - 1 - i]).multiplyScalar(0.5), as = mid(0).sub(mid(9)).normalize(), c0 = mid(0), ut = (e: THREE.Vector3[]) => { const r = e[n - 1].clone().sub(c0); r.addScaledVector(as, -r.dot(as)); r.setLength(0.24); const h = e[n - 1].clone().sub(c0).dot(as); return Array.from({ length: 16 }, (_, i) => r.clone().applyAxisAngle(as, (i + 1) * 0.6).add(c0).addScaledVector(as, h + (i + 1) * 0.13)) }
    return { rna: new THREE.CatmullRomCurve3(rna), a: new THREE.CatmullRomCurve3([...a, ...ut(a)]), b: new THREE.CatmullRomCurve3([...b, ...ut(b)]) }
  }, [])
  const rr = useMemo(() => ({ a: new THREE.TubeGeometry(L.a, 260, 0.034, 10), b: new THREE.TubeGeometry(L.b, 260, 0.034, 10) }), [L]), da = useMemo(() => new THREE.MeshStandardMaterial({ color: '#e0a050', roughness: 0.5 }), []), db = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c8c0a8', roughness: 0.5 }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), t = T.current, laest = lyf && t > 2.6; klukka.current += laest ? 0 : d
    // Með lyfi kemst keðjan aðeins þrjú kirni, dettur af og ensímið byrjar aftur
    if (laest) { stutt.current = (stutt.current + d / 3.2) % 1; lengd.current = Math.min(3, 3.4 * mjuk(0.05, 0.6, stutt.current)) } else if (lyf) lengd.current = Math.max(3, 26 * (1 - mjuk(1.4, 2.6, t))); else lengd.current = Math.min(NR, lengd.current + d * 3)
    if (ri.current) { const e = mjuk(0.2, 2.4, t); ri.current.visible = lyf; ri.current.position.set(lerp(-1.6, RM[0], e), lerp(-3, RM[1], e), lerp(2.2, RM[2], e)); ri.current.rotation.set(2 * (1 - e), 0, 2.5 * (1 - e)); ri.current.scale.setScalar(Math.min(1, t * 2 + 0.01)) }
  })
  return <group position={sima ? [-0.25, 1.05, 0] : [0.75, 0.1, 0]} scale={sima ? 0.62 : 1.12}>
    <mesh geometry={g.rnap} material={en} raycast={() => null} /><Skurdur g={g.rnap_flotur} litur="#b4d4e6" />
    <mesh geometry={rr.a} material={da} raycast={() => null} /><mesh geometry={rr.b} material={db} raycast={() => null} />
    {[L.a, L.b].map((c, k) => <Agnir key={k} n={ND} litur={k ? '#d8d0b8' : '#f0b060'} ljos={0.1} r={0.062} f={(i, _t, o) => { const u = (((i + 0.5) / ND - klukka.current * 0.034) % 1 + 1) % 1; c.getPointAt(u, o.position); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />)}
    {/* RNA-keðjan: nýjasta kirnið er í miðju ensíminu */}
    <Agnir n={NR} litur="#ff5a78" ljos={0.35} r={0.085} f={(i, _t, o) => { const f = lyf && T.current > 2.6 ? 0 : (klukka.current * 1.632) % 1, s = (i + f) / NR; if (i + 0.2 > lengd.current || s >= 1) return false; L.rna.getPointAt(s, o.position); o.scale.setScalar(Math.min(1, (i + f) * 1.5 + 0.2, (1 - s) * 12)) }} />
    {/* Stuttir bútar sem losna */}
    {lyf && <Agnir n={9} litur="#ff5a78" ljos={0.3} r={0.075} f={(i, _t, o) => { const t = T.current; if (t < 4.6) return false; const b = Math.floor(i / 3), u = ((t - 4.6) / 9.6 + b / 3) % 1; if (t - 4.6 < (1 - b / 3) * 9.6 && b > 0) return false; o.position.set(lerp(0.1, -2.1, u) + (i % 3) * 0.16, lerp(0.1, 2.4, u) + 0.05 * (i % 3), lerp(0.6, 1.8, mjuk(0, 0.4, u))); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />}
    <group ref={ri} visible={false}><Lyfjasameind m={RIF0} r={0.05} kol={RIF} /></group>
    <Merki position={[-1.7, 2.1, 0.5]} texti="RNA-pólýmerasi" flokkur="" />
    <Merki position={sima ? [1.7, -1.6, 1.4] : [2.6, -1.95, 1.5]} texti="DNA" flokkur="daufur" />
    {lyf ? <Merki position={[RM[0] - 0.1, RM[1] - 0.1, 0.7]} hlid={sima ? -14 : -90} texti="Lyfið lokar leiðinni" flokkur="lina fremst" /> : <Merki position={sima ? [1.6, 1.8, 1.4] : [2.35, 2.05, 1.3]} hlid={sima ? 0 : 40} texti="RNA lengist" flokkur={sima ? 'fremst' : 'lina fremst'} />}
  </group>
}

/* ---------- Berklahnútur í lunganu ---------- */
const NVX = 34, NDV = 24, HRINGIR = [{ n: 40, r: 1.55, s: 0.4 }, { n: 92, r: 2.2, s: 0.22 }]
const G1 = gull(HRINGIR[0].n), G2 = gull(HRINGIR[1].n), GB = gull(60)
const TIMAR = ['Fyrstu dagarnir', 'Vikur líða', 'Eftir sex mánuði']
export function Hnuturinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), T = useTimi(lyf), K = useMjukt(lyf ? 1 : 0, 0.2), [st, setSt] = useState(0), sr = useRef(0), ost = useVef({ a: '#d8c8a0', b: '#8c7448', tid: 4, hryf: 0.08, gljai: 0.15 }), st0 = useVef({ a: '#e0965a', b: '#8a4a22', tid: 3, hryf: 0.04, gljai: 0.35 }), blad = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e08a94', transparent: true, opacity: 0.28, roughness: 0.3, clearcoat: 0.7, depthWrite: false, side: THREE.DoubleSide }), []), kj = useRef<THREE.Mesh>(null), or = useRef<THREE.Mesh>(null)
  const orv = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8d0c8', transparent: true, opacity: 0, roughness: 0.6 }), []), minnk = () => (lyf ? mjuk(6, 15, T.current) : 0), osthnu = useMemo(() => { const q = new THREE.IcosahedronGeometry(1, 24), p = q.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.05 * Math.sin(v.x * 7 + 1) * Math.cos(v.y * 8) + 0.035 * Math.sin(v.z * 13 + v.y * 9); p.setXYZ(i, v.x * k, v.y * k, v.z * k) } q.computeVertexNormals(); return q }, [])
  useFrame(() => { const m = minnk(), t = T.current; if (kj.current) kj.current.scale.set(1.12 * (1 - 0.5 * m), 1.05 * (1 - 0.5 * m), 0.6 * (1 - 0.5 * m)); orv.opacity = 0.42 * m; const n = !lyf ? 0 : t < 5 ? 0 : t < 13 ? 1 : 2; if (n !== sr.current) { sr.current = n; setSt(n) } })
  const s = () => 1 - 0.42 * minnk()
  return <group position={sima ? [0.1, 1.1, 0] : [1.05, 0.1, 0]} scale={sima ? 0.55 : 0.98}>
    {/* Lungnablöðrur í kring */}
    <Eintok n={26} geo={useMemo(() => new THREE.SphereGeometry(1, 30, 22), [])} efni={blad} f={(i, o, t) => { const a = i * 2.39996, r = 3.15 + 1.5 * slembi(i, 1505), b = 1 + 0.03 * Math.sin(t * 1.1 + i * 0.2); o.position.set(Math.cos(a) * r * 1.25, Math.sin(a) * r * 0.86, -0.9 - 0.7 * slembi(i, 1506)); o.scale.setScalar((0.52 + 0.3 * slembi(i, 1507)) * b) }} />
    <mesh ref={kj} geometry={osthnu} material={ost} raycast={() => null} position={[0, 0, -0.1]} />
    <mesh ref={or} material={orv} position={[0, 0, -0.2]} raycast={() => null}><torusGeometry args={[1.45, 0.16, 18, 70]} /></mesh>
    <Eintok n={HRINGIR[0].n} geo={useMemo(() => new THREE.SphereGeometry(1, 28, 20), [])} efni={st0} f={(i, o, t) => { const p = G1[i]; if (p.z > 0.38) return false; const h = HRINGIR[0], k = s(), op = !lyf && Math.abs(Math.atan2(p.y, p.x) - 0.75) < 0.42 ? mjuk(3, 7, t) : 0; o.position.set(p.x * h.r * k * (1 + 0.45 * op), p.y * h.r * k * (1 + 0.45 * op), p.z * h.r * k * 0.8); const q = h.s * (1 + 0.04 * Math.sin(t * 1.6 + i)) * lerp(1, 0.75, minnk()) * (1 - 0.35 * op); o.scale.set(q, q * 0.93, q) }} />
    <Agnir n={HRINGIR[1].n} litur="#8f7ae8" ljos={0.12} f={(i, t, o) => { const p = G2[i]; if (p.z > 0.4) return false; if (slembi(i, 1508) < 0.6 * minnk()) return false; const h = HRINGIR[1], k = s(), op = !lyf && Math.abs(Math.atan2(p.y, p.x) - 0.75) < 0.4 ? mjuk(3, 7, T.current) : 0; o.position.set(p.x * h.r * k * (1 + 0.35 * op) + 0.03 * Math.sin(t + i), p.y * h.r * k * (1 + 0.35 * op), p.z * h.r * k * 0.8); o.scale.setScalar(h.s * (1 - 0.5 * op)) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    {/* Bakteríur sem skipta sér: ísóníasíð drepur þær fyrst */}
    <Agnir n={NVX} litur={BAKT} ljos={0.3} f={(i, t, o) => {
      const p = GB[i], T0 = T.current, d = lyf ? mjuk(0.8 + 3.4 * slembi(i, 1509), 1.6 + 3.4 * slembi(i, 1509), T0) : 0, til = lyf ? 1 : mjuk((i / NVX) * 7 - 2.5, (i / NVX) * 7 - 1.5, T0); if (d >= 1 || til <= 0) return false
      const ut = !lyf && i % 3 === 0, u = ut ? (slembi(i, 1510) + t * 0.06) % 1 : 0, r = 0.75 + 0.35 * slembi(i, 1511); if (ut) { const a = 0.75 + (slembi(i, 1512) - 0.5) * 0.4, l = lerp(0.5, 4.2, u); o.position.set(Math.cos(a) * l, Math.sin(a) * l, 0.75); o.rotation.set(0, 0, a + 1.5 + 0.4 * Math.sin(t * 2 + i)); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5) * mjuk(4, 7, T0)); return }
      o.position.set(p.x * r * 1.15, p.y * r * 1.1, 0.6 + 0.15 * slembi(i, 1513)); o.rotation.set(0, 0, i * 1.3 + 0.2 * Math.sin(t + i)); o.scale.setScalar(til * (1 - d))
    }}><capsuleGeometry args={[0.06, 0.26, 8, 14]} /></Agnir>
    {/* Bakteríur í dvala í ostkenndu miðjunni: rífampisín nær þeim á löngum tíma */}
    <Agnir n={NDV} litur="#7a9a8a" ljos={0.1} f={(i, _t, o) => { const T0 = T.current, d = lyf ? mjuk(5.5 + 7 * slembi(i, 1514), 6.5 + 7 * slembi(i, 1514), T0) : 0; if (d >= 1) return false; const a = i * 2.39996, r = 0.72 * Math.sqrt((i + 0.5) / NDV) * (1 - 0.35 * minnk()); o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.62 - 0.18 * minnk()); o.rotation.set(0, 0, i * 2.2); o.scale.setScalar(1 - d) }}><capsuleGeometry args={[0.052, 0.18, 8, 14]} /></Agnir>
    {lyf && [[INH, 60, 0], [RIF, 80, 1]].map(([c, n, k]) => <Agnir key={k} n={n as number} litur={c as string} ljos={0.4} f={(i, t, o) => { const q = 1520 + (k as number) * 4, u = (slembi(i, q) + t * 0.07) % 1, a = slembi(i, q + 1) * 6.28, l = lerp(4.2, k ? 0.15 + 0.7 * slembi(i, q + 2) : 0.8 + 0.6 * slembi(i, q + 2), mjuk(0, 0.7, u)); o.position.set(Math.cos(a) * l, Math.sin(a) * l * 0.85, 0.95); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * K.current ** 0.3) }}><octahedronGeometry args={[0.085, 0]} /></Agnir>)}
    <Merki position={[-1.45, 0.95, 0.7]} hlid={sima ? 0 : -70} texti="Stórfrumur" flokkur={sima ? 'daufur' : 'lina daufur'} />
    {!sima && <Merki position={[-1.95, -1.05, 0.5]} hlid={-50} texti="T-frumur" flokkur="lina daufur" />}
    {lyf ? <Merki position={[0.3, -2.75, 0.8]} texti={TIMAR[st]} flokkur="fremst" /> : <><Merki position={[2.55, 2.15, 0.8]} texti="Hnúturinn opnast" flokkur="fremst" /><Merki position={[0.1, -0.05, 0.9]} hlid={sima ? 0 : 110} texti={sima ? 'Í dvala' : 'Bakteríur í dvala'} flokkur={sima ? '' : 'lina'} /></>}
  </group>
}
