import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** pu: þensla innri púðanna. si: hve langt þeir hafa sigið. yt: ytri púðar. bl: blæðing. ha: hversu harðar hægðirnar eru. se: blóðsegi. te: teygja. */
const STIG = [
  { pu: 0.62, si: 0, yt: 0.3, bl: 0, ha: 0.25, se: 0, te: 0, merki: 'Æðapúði á sínum stað' },
  { pu: 0.8, si: 0.06, yt: 0.45, bl: 0, ha: 1, se: 0, te: 0, merki: 'Púðinn þenst' },
  { pu: 1, si: 0.32, yt: 0.5, bl: 1, ha: 1, se: 0, te: 0, merki: 'Slímhúðin rifnar' },
  { pu: 1.05, si: 1, yt: 0.55, bl: 0.6, ha: 1, se: 0, te: 0, merki: 'Púðinn er kominn út' },
  { pu: 0.9, si: 0.75, yt: 0.7, bl: 0, ha: 0.8, se: 1, te: 0, merki: 'Þaninn púði' },
  { pu: 0.65, si: 0.12, yt: 0.4, bl: 0, ha: 0, se: 0, te: 0, merki: 'Púðinn hjaðnar' },
  { pu: 0.5, si: 0.12, yt: 0.4, bl: 0, ha: 0.1, se: 0, te: 1, merki: 'Teygja um hálsinn' },
]
const NQ = 220, TAU = Math.PI * 2, HR = 7.5
/** Yfirborðið hægra megin: niður endaþarminn, um ganginn og út á húðina. */
const LEID = (() => {
  const k = new THREE.CatmullRomCurve3(([[1.3, 3.1], [1.22, 2.5], [0.92, 1.75], [0.42, 1.15], [0.2, 0.7], [0.15, 0.1], [0.15, -0.5], [0.2, -0.95], [0.42, -1.32], [0.95, -1.56], [1.75, -1.68], [2.7, -1.66]] as [number, number][]).map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal')
  return Array.from({ length: NQ + 1 }, (_, i) => { const u = i / NQ, p = k.getPointAt(u), t = k.getTangentAt(u); return { x: p.x, y: p.y, nx: -t.y, ny: t.x } })
})()
/** Staður á leiðinni þar sem hæðin er y. */
const vidHaed = (y: number) => { let b = 0; for (let i = 0; i <= NQ; i++) if (LEID[i].x < 1.35 && Math.abs(LEID[i].y - y) < Math.abs(LEID[b].y - y)) b = i; return b / NQ }
const QT = vidHaed(0.05), QI = vidHaed(-0.78), QY1 = vidHaed(-1.3)
export function Endatharmur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), PU = useMjukt(a.pu, 0.7), SI = useMjukt(a.si, 0.6), YT = useMjukt(a.yt, 0.7), BL = useMjukt(a.bl, 0.8), HA = useMjukt(a.ha, 0.7), SE = useMjukt(a.se, 0.8), TE = useMjukt(a.te, 0.5), T = useRef(1.5), pudar = [useRef<THREE.Group>(null), useRef<THREE.Group>(null)], ytri = [useRef<THREE.Mesh>(null), useRef<THREE.Mesh>(null)], teygjur = [useRef<THREE.Mesh>(null), useRef<THREE.Mesh>(null)]
  const slimh = useVef({ a: '#d06a72', b: '#9a3a48', tid: 5, hryf: 0.015, gljai: 0.8, tvihlida: true }), hud = useVef({ a: '#d09a80', b: '#a06a54', tid: 6, hryf: 0.015, gljai: 0.35, tvihlida: true }), undir = useVef({ a: '#dca090', b: '#b07068', tid: 4, hryf: 0.02, gljai: 0.4, tvihlida: true }), slettur = useVef({ a: '#c86a58', b: '#8c3c34', tid: 7, hryf: 0.02, gljai: 0.4, tvihlida: true }), rakott = useVef({ a: '#9c343a', b: '#5e181e', tid: 9, hryf: 0.02, gljai: 0.4, tvihlida: true }), fita = useVef({ a: '#b48c4a', b: '#7e5a28', tid: 3, hryf: 0.03, gljai: 0.35, tvihlida: true }), haegdir = useVef({ a: '#8a6238', b: '#54361a', tid: 4, hryf: 0.05, gljai: 0.35 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.25, envMapIntensity: 0.45, ...x }); return { pudi: [m('#a83a58'), m('#a83a58')], aed: m('#6e2450', { roughness: 0.25 }), ytri: [m('#b8806e'), m('#b8806e')], teygja: m('#4aa0e0', { roughness: 0.4 }), bak: m('#3c1218', { roughness: 0.9, clearcoat: 0.1 }) } }, [])
  const LIT = useMemo(() => ({ p: new THREE.Color('#a83a58'), g: new THREE.Color('#4a3440'), h: new THREE.Color('#c08a74'), b: new THREE.Color('#2c1c40') }), [])
  const G = useMemo(() => {
    const V = THREE.Vector3, kula = new THREE.SphereGeometry(1, 56, 44), p = kula.attributes.position, v = new V()
    const form = (u: THREE.Vector3) => u.multiplyScalar(1 + 0.07 * Math.sin(u.x * 5 + u.y * 4) + 0.06 * Math.sin(u.y * 6 - u.z * 5) + 0.04 * Math.sin(u.z * 9 + u.x * 6))
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); form(v); p.setXYZ(i, v.x, v.y, v.z) } kula.computeVertexNormals()
    /** Hlykkjóttar bláæðar sem sjást í gegnum þunna slímhúðina á púðanum. */
    const aedar = Array.from({ length: 5 }, (_, j) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 16 }, (_, i) => { const u = i / 15, w = lerp(-1.15, 1.15, (j + 0.5) / 5) + 0.22 * Math.sin(u * 11 + j * 2.1), h = lerp(1.25, -1.2, u); return form(new V(Math.sin(w) * Math.cos(h), Math.sin(h), Math.cos(w) * Math.cos(h))).multiplyScalar(1.005) })), 60, 0.045 + 0.02 * slembi(j, 1), 10))
    return { kula, aedar, slett: new THREE.SphereGeometry(1, 40, 30) }
  }, [])
  const kl = () => (T.current / HR) % 1, YS = () => lerp(4.2, -5.4, kl())
  /** Hægðirnar eru fimm kögglar. Harðir standa í sundur en mjúkir renna saman. */
  const RH = () => lerp(0.36, 0.56, HA.current), BIL = () => lerp(0.34, 0.72, HA.current)
  const ytt = (y: number, x: number) => { let m = 0; const r = RH() * 0.94, b = BIL(); for (let j = 0; j < 5; j++) { const d = y - YS() - j * b, q = r * r * 1.35 - d * d; if (q > 0) m = Math.max(m, Math.sqrt(q) / 1.16) } return Math.max(0, m - x) }
  /** Punktur á yfirborðinu (q) færður inn í vefinn um d. */
  const punktur = (q: number, d: number): [number, number] => { const i = Math.min(NQ, Math.max(0, q * NQ)), k = Math.min(NQ - 1, Math.floor(i)), w = i - k, A = LEID[k], B = LEID[k + 1], x = lerp(A.x, B.x, w), y = lerp(A.y, B.y, w), nx = lerp(A.nx, B.nx, w), ny = lerp(A.ny, B.ny, w), h = y > -1.5 ? ytt(y, x) * mjuk(1.1, 0.4, x) : 0; return [x + nx * d + h, y + ny * d] }
  const lag = (m: number, q0: number, q1: number, d0: (v: number) => number, d1: (v: number) => number) => (u: number): [number, number, number, number] => { const v = m > 0 ? u : 1 - u, q = lerp(q0, q1, v), A = punktur(q, d0(v)), B = punktur(q, d1(v)); return [A[0] * m, A[1], B[0] * m, B[1]] }
  const l = () => ytt(0, 0) + ytt(1.2, 0) * 2 + ytt(-1, 0) * 3 + ytt(0.6, 0) * 1.5 + YS() * 0.01
  /** Miðja innri púðans. Hann sígur þegar vefurinn slaknar og ýtist aðeins niður með hægðunum. */
  const pudi = (m: number): [number, number, number] => { const si = SI.current * (m < 0 ? 1 : 0.72), y0 = lerp(0.62, -1.78, si) - 0.16 * mjuk(0.1, 0.5, ytt(0.6, 0)) * (1 - si), h = ytt(y0, 0.15); return [m * (lerp(0.3, 0.42, si) + h * 0.9), y0 + 0.02 * Math.sin(T.current * 1.4 + m), m < 0 ? 0.16 : -0.02] }
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current
    pudar.forEach((r, i) => { const g = r.current, m = i ? 1 : -1; if (!g) return; const [x, y, z] = pudi(m), p = PU.current * (1 - 0.5 * TE.current * (i ? 0 : 1)) * (i ? 0.9 : 1) * (1 + 0.02 * Math.sin(t * 2.4)); g.position.set(x, y, z); g.rotation.z = m * lerp(0.05, -0.2, SI.current); g.scale.set(0.34 * p, 0.52 * p, 0.42 * p); e.pudi[i].color.copy(LIT.p).lerp(LIT.g, i ? 0 : TE.current * 0.75) })
    teygjur.forEach((r, i) => { const g = r.current; if (!g) return; const [x, y, z] = pudi(-1); g.visible = i === 0 && TE.current > 0.04; g.position.set(x - 0.02, y + 0.3 * PU.current, z); g.scale.setScalar(lerp(2.2, 1, TE.current)) })
    ytri.forEach((r, i) => { const g = r.current, m = i ? 1 : -1; if (!g) return; const [x, y] = punktur(vidHaed(-1.36), 0.05), se = i ? SE.current : 0, k = YT.current * lerp(1, 1.5, se); g.position.set(x * m + m * 0.12, y + 0.02, -0.02); g.scale.set(0.36 * k, 0.27 * k, 0.34 * k); e.ytri[i].color.copy(LIT.h).lerp(LIT.b, se * 0.9) })
  })
  const sjukt = stig > 0 || s > 0, hal = (m: number) => (u: number): [number, number, number, number] => { const v = m > 0 ? u : 1 - u, [x, y] = pudi(m), y0 = 0.95, yy = lerp(y0, y, v), b = Math.abs(punktur(vidHaed(Math.max(yy, -1.2)), 0)[0]), xx = lerp(b, Math.abs(x), v * v) * m, w = lerp(0.06, 0.15, v) * PU.current; return [xx - w, yy, xx + w, yy] }
  return <group position={sima ? [-0.05, 0.75, 0] : [0.85, 0.25, 0]} scale={sima ? 0.62 : 1.02} rotation={[0.03, sima ? 0 : -0.1, 0]}>
    {[-1, 1].map((m) => <group key={m}>
      <group position={[0, 0, -0.06]}><Bordi n={90} m={14} dypt={1} bunga={0.02} f={(u) => { const y = lerp(3, -1.56, u), x = punktur(vidHaed(y), 0.1)[0], ut = 2.72 + 0.05 * Math.sin(y * 2.3 + m) + 0.03 * Math.sin(y * 6); return m > 0 ? [x, y, ut, y] : [-ut, y, -x, y] }} efni={fita} lykill={l} /></group>
      <Bordi n={150} dypt={1} f={lag(m, 0, QT, () => 0, () => 0.12)} efni={slimh} lykill={l} /><Bordi n={130} dypt={1} f={lag(m, QT, 1, () => 0, () => 0.12)} efni={hud} lykill={l} />
      <Bordi n={150} dypt={1} bunga={0.02} f={lag(m, 0, QY1, () => 0.12, (v) => lerp(0.3, 0.44, mjuk(0.3, 0.55, v)) - 0.3 * mjuk(0.93, 1, v))} efni={undir} lykill={l} />
      {/* Slétti hringvöðvinn er framhald af vöðvalagi endaþarmsins */}
      <Bordi n={150} dypt={1} bunga={0.07} f={lag(m, 0, QI, (v) => lerp(0.3, 0.44, mjuk(0.3, 0.6, v)), (v) => lerp(0.3, 0.44, mjuk(0.3, 0.6, v)) + (0.2 + 0.2 * mjuk(0.45, 0.7, v)) * Math.sqrt(1 - mjuk(0.93, 1, v) ** 2 * 0.97))} efni={slettur} lykill={l} />
      {/* Ytri hringvöðvinn er þverrákóttur og í þremur hlutum */}
      {[[0.84, 0.24, 0.94, 0.64], [0.17, -0.5, 0.94, 0.6], [-0.57, -1, 0.62, 0.62]].map(([y0, y1, x0, w], j) => <Bordi key={j} n={36} dypt={1} bunga={0.12} f={(u) => { const y = lerp(y0, y1, u), x = punktur(vidHaed(y), 0)[0] + x0, b = w * Math.max(0.05, Math.sin(Math.PI * lerp(0.03, 0.97, u))) ** 0.3; return m > 0 ? [x, y, x + b, y] : [-x - b, y, -x, y] }} efni={rakott} lykill={l} />)}
      <group position={[0, 0, 0.05]}><Bordi n={30} dypt={0.5} f={hal(m)} efni={slimh} lykill={() => T.current} /></group>
    </group>)}
    <mesh position={[0, 1.4, -0.95]} material={e.bak} raycast={() => null}><planeGeometry args={[2.7, 3.3]} /></mesh>
    {pudar.map((r, i) => <group key={i} ref={r}><mesh geometry={G.kula} material={e.pudi[i]} raycast={() => null} />{G.aedar.map((g, j) => <mesh key={j} geometry={g} material={e.aed} raycast={() => null} />)}</group>)}
    {ytri.map((r, i) => <mesh key={i} ref={r} geometry={G.kula} material={e.ytri[i]} raycast={() => null} />)}
    {teygjur.map((r, i) => <mesh key={i} ref={r} rotation={[Math.PI / 2, 0, 0]} material={e.teygja} raycast={() => null}><torusGeometry args={[0.15, 0.05, 16, 40]} /></mesh>)}
    {/* Hægðir á leið niður */}
    <Eintok n={5} geo={G.kula} efni={haegdir} f={(j, o) => { const y = YS() + j * BIL(); if (HA.current < 0.4 || y > 3.6 || y < -4.2) return false; const r = RH() * (1 - 0.12 * slembi(j, 3)) * mjuk(3.6, 3, y) * mjuk(-4.2, -3.4, y); o.position.set(0.04 * Math.sin(j * 3), y, -0.3); o.rotation.set(j * 1.7, j, j * 0.8); o.scale.set(r, r * lerp(1.3, 0.92, HA.current), r) }} />
    <Eintok n={22} geo={G.slett} efni={haegdir} f={(j, o) => { const y = YS() + j * 0.085; if (HA.current >= 0.4 || y > 3.6 || y < -4.2) return false; const e = Math.sqrt(Math.max(0.02, 1 - (Math.max(0, Math.abs(j - 10.5) - 6.5) / 4.6) ** 2)), r = RH() * 0.94 * e * mjuk(3.6, 3, y) * mjuk(-4.2, -3.4, y); o.position.set(0.05 * Math.sin(j * 0.32), y, -0.3); o.scale.setScalar(r) }} />
    {/* Blóð drýpur úr rifinni slímhúð */}
    <Agnir n={26} litur="#e0202a" ljos={0.3} f={(i, t, o) => { if (slembi(i, 4) > BL.current) return false; const [x, y, z] = pudi(-1), u = (slembi(i, 5) + t * 0.3) % 1, f = mjuk(0.25, 1, u); o.position.set(x + (slembi(i, 6) - 0.5) * 0.3, y - 0.4 * PU.current - 2.4 * f * f, z + 0.28); const r = 0.055 * mjuk(0, 0.25, u) * mjuk(1, 0.9, u); o.scale.set(r, r * (1 + f * 0.9), r) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    {!(sima && a.se > 0.5) && <Merki position={a.te ? [-0.3, 0.6, 0.5] : a.si > 0.6 ? [-0.62, -1.85, 0.4] : [-0.45, lerp(0.62, -1.78, a.si), 0.5]} hlid={sima ? 0 : a.si > 0.6 ? -70 : -210} texti={a.merki} flokkur={`${sima ? '' : 'lina '}${sjukt ? 'fremst' : ''}`} />}
    {a.se > 0.5 && <Merki position={[0.85, -1.62, 0.4]} hlid={sima ? 0 : 80} texti="Blóðsegi" flokkur={sima ? 'fremst' : 'lina fremst'} />}
    {!sima && <><Merki position={[0.2, 0.05, 0.1]} hlid={250} texti="Tannlína" flokkur="lina daufur" /><Merki position={[0.72, 0.62, 0.15]} hlid={200} texti="Slétti hringvöðvinn" flokkur="lina daufur" /><Merki position={[1.45, -0.55, 0.15]} hlid={122} texti="Ytri hringvöðvinn" flokkur="lina daufur" /><Merki position={[1.25, 2.4, 0.1]} hlid={90} texti="Endaþarmur" flokkur="lina daufur" /></>}
    {a.ha === 1 && !sima && <Merki position={[0.02, 3.2, 0.3]} hlid={0} texti="Harðar hægðir" flokkur="daufur" />}{a.ha === 0 && <Merki position={[0.02, sima ? 2.2 : 3.2, 0.3]} hlid={0} texti="Mjúkar hægðir" flokkur="" />}
  </group>
}
