import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { Blodrur, type P3, Kjarni, OpinFruma, Skurdur, lerp } from './sameiginlegt/grunnur'

const LYFL = '#7fe0d0', MORF = '#c9a0ff', kurva = (p: P3[]) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)))

/* ---------- Taugaendi í þarmavegg yfir sléttum vöðva ---------- */
const LOTA = 3, VID: { p: P3; a: number }[] = [{ p: [-1.28, 0.62, 0.55], a: 2.2 }, { p: [0, 0.02, 0.95], a: Math.PI }, { p: [1.28, 0.62, 0.55], a: -2.2 }], BLN = 26
export function Garnataug({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), T = useTimi(0), g = useNet('mark-morfin'), vodvar = useRef<(THREE.Mesh | null)[]>([])
  const vid = useVef({ a: '#5f8fd0', b: '#27406f', tid: 2.4, hryf: 0.03 }), vd = useVef({ a: '#c8685e', b: '#6e2a30', tid: 3, hryf: 0.035, gljai: 0.4 }), eb = useVef({ a: '#e0a53a', b: '#94601a', tid: 3, hryf: 0.02, gljai: 0.5 }), bak = useVef({ a: '#6d4a72', b: '#3a2546', tid: 1.8, hryf: 0.02 })
  const himna = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d0a070', transparent: true, opacity: 0.34, roughness: 0.3, clearcoat: 0.8, depthWrite: false, side: THREE.DoubleSide }), [])
  const m = useMemo(() => {
    const endi = new THREE.LatheGeometry(kurva([[0, -1.1, 0], [0.7, -1.05, 0], [1.35, -0.75, 0], [1.72, -0.15, 0], [1.62, 0.5, 0], [1.05, 1.15, 0], [0.6, 1.75, 0], [0.46, 2.6, 0], [0.42, 5, 0]]).getPoints(80).map((q) => new THREE.Vector2(Math.max(0, q.x), q.y)), 72)
    const sp = new THREE.CapsuleGeometry(0.36, 4.6, 16, 36, 24), p = sp.attributes.position; for (let i = 0; i < p.count; i++) { const k = 1 - 0.72 * Math.pow(Math.min(1, Math.abs(p.getY(i)) / 2.66), 2); p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k) } sp.computeVertexNormals(); sp.rotateZ(Math.PI / 2)
    return { endi, sp }
  }, [])
  const u = (t: number) => (t % LOTA) / LOTA, losar = (i: number) => i < 12 && (i > 10 || slembi(i, 730) > L.current * 0.92)
  const heim = (i: number): P3 => { const a = slembi(i, 731) * 6.283, r = Math.sqrt(slembi(i, 732)); return i < 12 ? [-0.95 + (i % 6) * 0.38, 0.35 + Math.floor(i / 6) * 0.34, 0.1 + 0.4 * slembi(i, 733)] : [Math.cos(a) * r * 1.1, 1.25 + Math.sin(a) * r * 0.45, 0.35 * slembi(i, 734)] }
  const VODVAR: P3[] = [[-1.7, -1.75, 0.35], [2.4, -1.7, 0.2], [0.3, -2.35, 0.55], [-3.4, -2.45, 0.1], [4, -2.4, 0.1], [-1.4, -2.95, 0.4], [2.6, -3, 0.3]]
  useFrame(() => { const k = mjuk(0.42, 0.56, u(T.current)) * (1 - mjuk(0.74, 0.98, u(T.current))) * lerp(1, 0.16, L.current); vodvar.current.forEach((q, i) => { if (q) { const s = k * (0.85 + 0.15 * Math.sin(i * 2)); q.scale.set(1 - 0.3 * s, 1 + 0.42 * s, 1 + 0.42 * s) } }) })
  return <group position={sima ? [0.1, 1.5, 0] : [1.2, 0.55, 0]} scale={sima ? 0.55 : 0.9}>
    {VODVAR.map((p, i) => <mesh key={i} ref={(q) => { vodvar.current[i] = q }} geometry={m.sp} material={vd} position={p} raycast={() => null} />)}
    <Agnir n={7} litur="#5a2f7a" ljos={0.05} f={(i, _t, o) => { const p = VODVAR[i]; const w = u(T.current), k = mjuk(0.42, 0.56, w) * (1 - mjuk(0.74, 0.98, w)) * lerp(1, 0.16, L.current); o.position.set(p[0] + 0.1, p[1] + 0.02, p[2] + 0.27 + 0.16 * k); o.rotation.set(0, 0, Math.PI / 2); o.scale.setScalar(1) }}><capsuleGeometry args={[0.13, 0.34, 10, 18]} /></Agnir>
    <group position={[0, 0.95, 0]}><mesh geometry={m.endi} material={himna} raycast={() => null} renderOrder={3} /></group>
    <mesh position={[0.35, 2.2, -0.1]} rotation={[0, 0, 0.4]} material={bak} raycast={() => null}><capsuleGeometry args={[0.15, 0.4, 12, 22]} /></mesh>
    {/* Boð niður símann */}
    <Agnir n={26} litur="#fff3b0" ljos={1.3} r={0.07} f={(i, _t, o) => { const k = u(T.current) / 0.3; if (k > 1.1) return false; const y = 5.2 - k * 3.9 + (slembi(i, 735) - 0.5) * 0.7; if (y < 1.4) return false; const a = slembi(i, 736) * 6.283, r = 0.24 * Math.sqrt(slembi(i, 737)); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); o.scale.setScalar(0.85) }} />
    <Blodrur n={BLN} e={eb} f={(i, t, o) => { const h = heim(i), w = u(T.current), k = losar(i) ? mjuk(0.27, 0.36, w) : 0; o.position.set(h[0] + 0.03 * Math.sin(t * 1.4 + i), lerp(h[1], -0.02 + 0.2 * Math.abs(h[0]), k) + 0.03 * Math.cos(t * 1.1 + i), h[2] + 0.12 * k); o.scale.setScalar(0.6 * (losar(i) ? Math.max(0.001, 1 - mjuk(0.36, 0.41, w) + mjuk(0.8, 0.98, w)) : 1)) }} />
    <Agnir n={12 * 9} litur="#ffd24a" ljos={0.8} r={0.055} f={(i, t, o) => { const b = Math.floor(i / 9), w = u(T.current); if (!losar(b) || w < 0.36) return false; const k = (w - 0.36) / 0.42; if (k > 1) return false; const h = heim(b); o.position.set(h[0] * 1.1 + (slembi(i, 738) - 0.5) * (0.2 + 2 * k), lerp(-0.25, -1.45, mjuk(0, 0.5, k)) + 0.04 * Math.sin(t * 5 + i), 0.45 + 0.4 * slembi(i, 739)); o.scale.setScalar(Math.min(1, k * 9, (1 - k) * 4)) }} />
    {VID.map((v, i) => <group key={i} position={v.p} rotation={[0, 0, v.a]}><mesh geometry={g.mark} material={vid} scale={0.22} raycast={() => null} /><Skurdur g={g.mark_flotur} scale={0.22} /></group>)}
    {lyf && <Agnir n={3 + 22} litur={LYFL} ljos={0.55} f={(i, t, o) => { if (i < 3) { const v = VID[i], k = mjuk(0, 1, (L.current - 0.04 * i) / 0.6), dx = -Math.sin(v.a), dy = Math.cos(v.a); o.position.set(v.p[0] + dx * lerp(2, 0.24, k), v.p[1] + dy * lerp(2, 0.24, k), v.p[2] + 0.2); o.rotation.set(0.3, i, 0.4); o.scale.setScalar(1.2 * mjuk(0, 0.2, k)); return } const w = (slembi(i, 740) + t * 0.06) % 1, s = i % 2 ? 1 : -1; o.position.set(s * lerp(5.2, 1.9, w), -0.4 + (slembi(i, 741) - 0.4) * 2 * (1 - w * 0.6), 0.7); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, w * 7, (1 - w) * 5) * L.current) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>}
    <Merki position={[1.5, 1.6, 0.2]} hlid={60} texti="Taugaendi í þarmavegg" flokkur="lina daufur" />
    <Merki position={[1.45, 0.45, 0.7]} hlid={75} texti={lyf ? 'Lyfið situr á viðtakanum' : 'Ópíóíðviðtaki'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-1.1, -0.75, 0.6]} hlid={-60} texti={lyf ? 'Lítið asetýlkólín' : 'Asetýlkólín losnar'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[3.1, -2.05, 0.6]} texti={lyf ? 'Vöðvinn er slakur' : 'Vöðvinn dregst saman'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Þarmur með bylgju sem ýtir innihaldinu ---------- */
const NX = 150, NT = 34, NKED = 22, R0 = 1.32, LENGD = 13.4, BIL = 4.6
/** Þrengingin á stað x þegar bylgjan er komin í fasa s. */
const threnging = (x: number, s: number) => { const d = ((((x - s) % BIL) + BIL * 1.5) % BIL) - BIL / 2; return Math.exp(-d * d * 1.9) }
/**
 * peg: makrógól fær senuna. Þá er tregðan án lyfs og keðjur lyfsins halda vatninu í þarminum.
 * orv: örvandi hægðalyf fá hana. Tregðan er án lyfs, en með því seytir slímhúðin vatni inn og taugarnar herða bylgjurnar.
 */
export function Thrystibylgja({ lyf, peg, orv }: Senueigindi & { peg?: boolean; orv?: boolean }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt((peg || orv ? !lyf : lyf) ? 1 : 0, 0.7), P = useMjukt((peg || orv) && lyf ? 1 : 0, 0.7), fasi = useRef(0), taug = useRef(0)
  const innan = useVef({ a: '#c9786f', b: '#7a343c', tid: 1.8, hryf: 0.05, gljai: 0.55 }), utan = useVef({ a: '#b86058', b: '#64262e', tid: 3, hryf: 0.05, gljai: 0.3 })
  const net = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a8842e', emissive: '#ffcf4a', emissiveIntensity: 0.12, roughness: 0.5 }), []), maukefni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8a6a34', roughness: 0.55, clearcoat: 0.4 }), [])
  const g = useMemo(() => {
    const plata = () => { const q = new THREE.PlaneGeometry(1, 1, NX, NT); return q }
    return { inn: plata(), ut: plata(), brun: [0, 1].map(() => new THREE.PlaneGeometry(1, 1, NX, 1)) }
  }, [])
  useMemo(() => { innan.side = THREE.DoubleSide; utan.side = THREE.DoubleSide }, [innan, utan])
  const dypt = () => lerp(0.6, 0.3, L.current), radi = (x: number) => R0 * (1 - dypt() * threnging(x, fasi.current)) + 0.05 * Math.cos(x * 5.2)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); fasi.current += d * lerp(1.7, 0.38, L.current); taug.current += d; net.emissiveIntensity = lerp(0.12 + 0.6 * Math.max(0, Math.sin(taug.current * 5)), 0.05, L.current)
    // Opið snýr fram og upp: veggurinn nær frá brún að ofan, aftur fyrir og fram að neðan
    const A0 = 0.62, A1 = Math.PI * 1.78, setja = (q: THREE.BufferGeometry, th: number) => { const p = q.attributes.position; for (let i = 0; i < p.count; i++) { const ix = i % (NX + 1), it = Math.floor(i / (NX + 1)), x = (ix / NX - 0.5) * LENGD, a = lerp(A0, A1, it / NT), r = radi(x) + th; p.setXYZ(i, x, Math.sin(a + 0.5) * r, Math.cos(a + 0.5) * r) } p.needsUpdate = true; q.computeVertexNormals() }
    setja(g.inn, 0); setja(g.ut, 0.3)
    g.brun.forEach((q, b) => { const p = q.attributes.position; for (let i = 0; i < p.count; i++) { const ix = i % (NX + 1), it = Math.floor(i / (NX + 1)), x = (ix / NX - 0.5) * LENGD, a = (b ? A1 : A0) + 0.5, r = radi(x) + it * 0.3; p.setXYZ(i, x, Math.sin(a) * r, Math.cos(a) * r) } p.needsUpdate = true; q.computeVertexNormals() })
  })
  /** Innihaldið situr milli þrenginga og berst með þeim. */
  const poki = (k: number, f: number) => { const n = Math.round(LENGD / BIL) + 1, w = (((k + f / BIL) % n) + n) % n; return (w - n / 2) * BIL }
  return <group position={sima ? [0, 1.35, 0] : [1.1, 0.45, 0]} scale={sima ? 0.56 : 0.84}>
    <mesh geometry={g.inn} material={innan} frustumCulled={false} raycast={() => null} /><mesh geometry={g.ut} material={utan} frustumCulled={false} raycast={() => null} />{g.brun.map((q, i) => <mesh key={i} geometry={q} material={utan} frustumCulled={false} raycast={() => null} />)}
    {/* Taugaflækjan í veggnum, sést á skurðbrúninni */}
    <Agnir n={34} litur="#ffcf4a" ljos={0.25} f={(i, _t, o) => { const x = (i / 33 - 0.5) * (LENGD - 0.6), r = radi(x) + 0.16, a = Math.PI * 1.78 + 0.5; o.position.set(x, Math.sin(a) * r + 0.02, Math.cos(a) * r + 0.03); const p = Math.max(0, Math.sin(taug.current * 4 - i * 0.7)); o.scale.setScalar(0.75 + 0.65 * p * (1 - L.current * 0.9)) }}><sphereGeometry args={[0.075, 16, 12]} /></Agnir>
    {/* Innihaldið: dreift og þunnt án lyfs, þéttir klumpar með því */}
    <Agnir n={4 * 46} litur="#a87a3c" ljos={0.04} f={(i, _t, o) => { const k = i % 4, x0 = poki(k, fasi.current) + BIL / 2, a = slembi(i, 742) * 6.283, b = Math.acos(2 * slembi(i, 743) - 1), q = Math.cbrt(slembi(i, 744)), th = lerp(1.75, 0.82, L.current); const x = x0 + Math.cos(b) * q * th * 1.05, r = radi(Math.max(-6.6, Math.min(6.6, x))) * 0.72; if (Math.abs(x) > 6.5) return false; if (slembi(i, 745) > lerp(0.5, 1, L.current)) return false; o.position.set(x, Math.sin(a) * Math.sin(b) * q * Math.min(r, th) - 0.18, Math.cos(a) * Math.sin(b) * q * Math.min(r, th)); o.rotation.set(i, i * 2, 0); o.scale.setScalar(lerp(0.75, 1.15, L.current) * (0.75 + 0.5 * slembi(i, 746))) }}><icosahedronGeometry args={[0.21, 2]} /></Agnir>
    {/* Vatn í holinu */}
    <Agnir n={4 * 60} litur="#5fb8ff" ljos={0.3} r={0.075} f={(i, t, o) => { if (slembi(i, 747) < L.current * 0.72) return false; const k = i % 4, x = poki(k, fasi.current) + BIL / 2 + (slembi(i, 748) - 0.5) * 3.9, a = slembi(i, 749) * 6.283, q = Math.sqrt(slembi(i, 750)); if (Math.abs(x) > 6.5) return false; const r = radi(x) * 0.8; o.position.set(x + 0.08 * Math.sin(t * 2 + i), Math.sin(a) * q * r, Math.cos(a) * q * r + 0.1); o.scale.setScalar(0.8 + 0.5 * slembi(i, 751)) }} />
    {/* Vatn sem fer í gegnum vegginn og út í blóðið */}
    <Agnir n={70} litur="#8fd0ff" ljos={0.7} r={0.065} f={(i, t, o) => { if (slembi(i, 752) > lerp(0.16, 1, orv ? Math.max(L.current, P.current) : L.current)) return false; const w0 = (slembi(i, 753) + t * 0.2) % 1, w = orv && P.current > 0.5 ? 1 - w0 : w0, x = (slembi(i, 754) - 0.5) * 11.6; o.position.set(x + 0.4 * w, lerp(-0.55, -2.75, w), lerp(0.7, 0.5, w) + 0.35); o.scale.setScalar(Math.min(1, w * 7, (1 - w) * 6)) }} />
    {/* Makrógól: langar keðjur í holinu sem binda vatn */}
    {peg && !orv && <Agnir n={NKED * 16} litur="#f2f0e6" ljos={0.35} r={0.05} f={(i, t, o) => { if (P.current < 0.03) return false; const c = Math.floor(i / 16), j = i % 16, x0 = poki(c % 4, fasi.current) + BIL / 2 + (slembi(c, 760) - 0.5) * 3, a = slembi(c, 761) * 6.283, q = 0.75 * Math.sqrt(slembi(c, 762)), x = x0 + (j - 7.5) * 0.11 * Math.cos(a); if (Math.abs(x) > 6.4) return false; const r = radi(x) * 0.7; o.position.set(x, Math.sin(a) * q * r + 0.14 * Math.sin(j * 1.3 + t * 1.5 + c), Math.cos(a) * q * r + 0.14 * Math.cos(j * 1.1 + t + c)); o.scale.setScalar(P.current) }} />}
    <group position={[0, -2.75, 0]}><Aedabutur y={0} r={0.42} l={15} korn={26} /></group>
    {orv ? <>
      <Merki position={[-3.2, 2.15, 0.2]} texti={lyf ? 'Taugarnar herða bylgjurnar' : 'Hægðirnar mjakast hægt'} flokkur={lyf ? 'fremst' : ''} />
      <Merki position={[2.3, 0.25, 1.1]} texti={lyf ? 'Hægðirnar mýkjast' : 'Harðar hægðir'} flokkur={lyf ? 'fremst' : ''} />
      <Merki position={[-1.2, -2.05, 1.1]} texti={lyf ? 'Vatn og sölt streyma inn' : 'Vatnið fer í blóðið'} flokkur="" />
    </> : peg ? <>
      <Merki position={[-3.2, 2.15, 0.2]} texti={lyf ? 'Bylgjurnar ýta hægðunum áfram' : 'Hægðirnar mjakast hægt'} flokkur={lyf ? 'fremst' : ''} />
      <Merki position={[2.3, 0.25, 1.1]} texti={lyf ? 'Lyfið heldur vatninu' : 'Harðar hægðir'} flokkur={lyf ? 'fremst' : ''} />
      <Merki position={[-1.2, -2.05, 1.1]} texti={lyf ? 'Minna vatn fer í blóðið' : 'Vatnið fer í blóðið'} flokkur="" />
    </> : <>
      <Merki position={[-3.2, 2.15, 0.2]} texti={lyf ? 'Hægar bylgjur' : 'Hraðar bylgjur'} flokkur={lyf ? 'fremst' : ''} />
      <Merki position={[2.3, 0.25, 1.1]} texti={lyf ? 'Innihaldið þéttist' : 'Þunnt innihald'} flokkur={lyf ? 'fremst' : ''} />
      <Merki position={[-1.2, -2.05, 1.1]} texti={lyf ? 'Vatnið fer í blóðið' : 'Lítið vatn næst upp'} flokkur="" />
    </>}
    <Merki position={[3.2, -2.8, 0.5]} texti="Háræð" flokkur="daufur" />
  </group>
}

/* ---------- Æðaveggur í heila með dælu ---------- */
const DX = [-2.7, 0, 2.7], YH = -0.95
export function Heilaveggur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), d = useNet('mark-loperamid'), v = useNet('mark-morfin')
  const da = useVef({ a: '#d8923e', b: '#7e4614', tid: 2.4, hryf: 0.03 }), vid = useVef({ a: '#5f8fd0', b: '#27406f', tid: 2.4, hryf: 0.03 }), ta = useVef({ a: '#9a7ab8', b: '#4a3468', tid: 2.2, hryf: 0.03, gljai: 0.4 })
  const tauga = useMemo(() => { const a: P3[][] = [[[-1.1, 2.55, -0.2], [-2.6, 2.9, -0.4], [-4.2, 2.5, -0.6], [-6.5, 3, -0.8]], [[1.1, 2.6, -0.2], [2.7, 2.35, -0.4], [4.3, 2.8, -0.6], [6.8, 2.5, -0.8]], [[0.4, 3.1, -0.3], [0.9, 3.8, -0.4], [0.7, 5, -0.6]]]; return a.map((k) => new THREE.TubeGeometry(kurva(k), 60, 0.2, 18)) }, [])
  const V: P3[] = [[-0.75, 1.9, 0.5], [0.75, 1.9, 0.5]]
  return <group position={sima ? [0, 1.3, 0] : [1.1, 0.15, 0]} scale={sima ? 0.55 : 0.86}>
    {/* Taugafruma í heila */}
    <mesh position={[0, 2.6, -0.1]} scale={[1.35, 0.8, 0.8]} material={ta} raycast={() => null}><sphereGeometry args={[1, 56, 40]} /></mesh>{tauga.map((q, i) => <mesh key={i} geometry={q} material={ta} raycast={() => null} />)}
    {V.map((p, i) => <group key={i} position={p} rotation={[0, 0, Math.PI]}><mesh geometry={v.mark} material={vid} scale={0.2} raycast={() => null} /><Skurdur g={v.mark_flotur} scale={0.2} /></group>)}
    {/* Æðaþelsfrumur, opnaðar að framan */}
    {[-5.25, 0, 5.25].map((x) => <OpinFruma key={x} x={x} y={-0.25} w={5.15} h={1.9} d={1.4} a="#7a3a4c" b="#481f33" himna="#c98a96" />)}<Kjarni p={[1.35, -0.15, -0.85]} r={0.42} /><Kjarni p={[-4.4, -0.15, -0.85]} r={0.42} />
    {DX.map((x) => <mesh key={x} geometry={d.mark} material={da} position={[x + (x === 0 ? -0.75 : 0), YH - 0.02, 0.2]} rotation={[0, 0, Math.PI]} scale={0.34} raycast={() => null} />)}
    <group position={[0, -2.75, -0.4]}><Aedabutur y={0} r={0.95} l={15} korn={44} /></group>
    {/* Morfín fer í gegn, fáeinar sameindir snúa við */}
    <Agnir n={46} litur={MORF} ljos={0.6} f={(i, t, o) => { if (L.current > 0.97) return false; const w = (slembi(i, 760) + t * 0.09) % 1, x0 = (slembi(i, 761) - 0.5) * 8.5, snyr = i % 7 === 0, p = V[i % 2]; let x: number, y: number; if (snyr) { const h = 1 - Math.abs(w * 2 - 1); x = x0; y = lerp(-2.6, -0.4, mjuk(0, 1, h)) } else { x = lerp(x0, p[0] + (slembi(i, 762) - 0.5) * 1.6, mjuk(0.5, 0.95, w)); y = lerp(-2.7, 1.75, w) } o.position.set(x, y, 0.55); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, w * 8, (1 - w) * 6) * (1 - L.current)) }}><octahedronGeometry args={[0.11, 0]} /></Agnir>
    <Agnir n={2} litur={MORF} ljos={0.6} f={(i, _t, o) => { const p = V[i]; o.position.set(p[0], p[1] - 0.24, p[2] + 0.22); o.rotation.set(0.4, i, 0.4); o.scale.setScalar(1.15 * (1 - L.current)) }}><octahedronGeometry args={[0.11, 0]} /></Agnir>
    {/* Lóperamíð er gripið og hent til baka */}
    <Agnir n={48} litur={LYFL} ljos={0.6} f={(i, t, o) => { if (L.current < 0.03) return false; const w = (slembi(i, 763) + t * 0.11) % 1, dx = DX[i % 3] + (i % 3 === 1 ? -0.75 : 0), s = i % 2 ? 1 : -1, x0 = dx + s * (0.75 + slembi(i, 764) * 0.5); let x: number, y: number; if (w < 0.42) { const k = w / 0.42; x = x0; y = lerp(-2.6, -0.05 + 0.25 * slembi(i, 765), k) } else if (w < 0.58) { const k = mjuk(0, 1, (w - 0.42) / 0.16); x = lerp(x0, dx, k); y = lerp(-0.05 + 0.25 * slembi(i, 765), -0.6, k) } else { const k = (w - 0.58) / 0.42; x = dx + (slembi(i, 766) - 0.5) * 1.5 * k; y = lerp(-0.6, -3.1, 1 - (1 - k) ** 2) } o.position.set(x, y, 0.62); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, w * 8, (1 - w) * 6) * L.current) }}><octahedronGeometry args={[0.11, 0]} /></Agnir>
    <Merki position={[1.3, 2.75, 0.4]} hlid={75} texti="Taugafruma í heila" flokkur="lina daufur" />
    <Merki position={[0.95, 1.8, 0.7]} hlid={95} texti={lyf ? 'Viðtakarnir eru auðir' : 'Morfín sest á viðtaka'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[2.95, -0.75, 0.6]} hlid={60} texti={lyf ? 'Dælan hendir lyfinu út' : 'P-glýkóprótein'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-3.6, 0.95, 0.2]} texti="Æðaveggur" flokkur="daufur" />
    <Merki position={[-3, -2.9, 0.7]} texti="Blóð" flokkur="daufur" />
  </group>
}
