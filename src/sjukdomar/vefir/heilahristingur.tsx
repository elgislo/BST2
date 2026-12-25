import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** ho: högg á höfuðið. st: tog í símanum. ku: kalíum komið út. ca: kalsíum komið inn. gl: glútamat. th: orkuþörf. or: orka sem er til. fl: blóðflæði. vi: virkni heilans. */
const STIG = [
  { ho: 0, st: 0, ku: 0, ca: 0, gl: 0.08, th: 0.5, or: 0.52, fl: 1, vi: 1, merki: 'Heilinn flýtur í vökva', simi: 'Jafnvægi í símanum' },
  { ho: 1, st: 1, ku: 0.3, ca: 0.15, gl: 0.5, th: 0.7, or: 0.52, fl: 0.85, vi: 0.7, merki: 'Heilinn slæst til', simi: 'Síminn teygist' },
  { ho: 0, st: 0.35, ku: 1, ca: 0.8, gl: 1, th: 1, or: 0.55, fl: 0.6, vi: 0.5, merki: 'Boðin ruglast', simi: 'Kalíum út, kalsíum inn' },
  { ho: 0, st: 0.15, ku: 0.35, ca: 1, gl: 0.2, th: 0.85, or: 0.2, fl: 0.42, vi: 0.25, merki: 'Heilinn sparar orku', simi: 'Dælurnar vantar orku' },
  { ho: 0, st: 0, ku: 0, ca: 0.08, gl: 0.08, th: 0.5, or: 0.5, fl: 0.96, vi: 0.95, merki: 'Virknin kemur aftur', simi: 'Jafnvægið kemst á' },
  { ho: 0, st: 0.05, ku: 0.1, ca: 0.3, gl: 0.1, th: 0.45, or: 0.42, fl: 0.85, vi: 0.7, merki: 'Róleg virkni', simi: 'Dælurnar ná að vinna' },
  { ho: 1, st: 1, ku: 1, ca: 1, gl: 1, th: 1, or: 0.08, fl: 0.25, vi: 0.08, merki: 'Annað högg of snemma', simi: 'Engin orka eftir' },
]
const BLOD = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'bru', 'maenukylfa']
const X0 = 1.05, X1 = 5, YC = 1.55, R = 0.6, GX = [0.13, 0.31, 0.5, 0.69, 0.87], NK = 44, NC = 34, TAU = Math.PI * 2
/** Höfuðið frá hlið og stækkaður taugasími. */
export function Hristingur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), be = useNet('stod-heim'), bf = useNet('blodfrumur'), HO = useMjukt(a.ho, 1.4), ST = useMjukt(a.st, 0.9), KU = useMjukt(a.ku, 0.6), CA = useMjukt(a.ca, 0.6), GL = useMjukt(a.gl, 0.8), TH = useMjukt(a.th, 0.7), OR = useMjukt(a.or, 0.5), FL = useMjukt(a.fl, 0.6), VI = useMjukt(a.vi, 0.6), T = useRef(0), blod = useRef(0), hofud = useRef<THREE.Group>(null), heilinn = useRef<THREE.Group>(null), sula = useRef<THREE.Mesh>(null), sulb = useRef<THREE.Mesh>(null), aed = useRef<THREE.Mesh>(null), kipp = useRef(0)
  const himna = useVef({ a: '#c8a060', b: '#8a6430', tid: 6, hryf: 0.02, gljai: 0.5, tvihlida: true }), innra = useVef({ a: '#6a5238', b: '#3c2c20', tid: 4, hryf: 0.01, gljai: 0.3, tvihlida: true }), gongK = useVef({ a: '#8a6ad8', b: '#523a9a', tid: 5, hryf: 0.01, gljai: 0.6 }), gongC = useVef({ a: '#3aa890', b: '#1c6a5c', tid: 5, hryf: 0.01, gljai: 0.6 }), daela = useVef({ a: '#d8884a', b: '#96521e', tid: 5, hryf: 0.01, gljai: 0.6 }), pipa = useVef({ a: '#c0b0a0', b: '#887868', tid: 8, hryf: 0.01, gljai: 0.4 })
  const e = useMemo(() => {
    const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.45, clearcoat: 0.5, ...x }), g = { transparent: true, depthWrite: false }
    return { heili: m('#b27478', { clearcoat: 0.25, envMapIntensity: 0.4 }), kupa: m('#b8a27c', { ...g, opacity: 0.2, roughness: 0.4, clearcoat: 0.2 }), vokvi: m('#4a8ac8', { ...g, opacity: 0.12 }), aed: m('#c8343c', { ...g, opacity: 0.4 }), rk: m('#c0282e'), gler: m('#a8c0d8', { ...g, opacity: 0.18, roughness: 0.08, clearcoat: 1 }), th: m('#e0603a', { emissive: '#a03010', emissiveIntensity: 0.35 }), or: m('#d8c040', { emissive: '#a08a10', emissiveIntensity: 0.4 }) }
  }, [])
  const G = useMemo(() => {
    const k = (x: number) => new THREE.CapsuleGeometry(0.062, 0.2, 8, 16).translate(x, 0, 0.02), g = (x: number) => new THREE.CapsuleGeometry(0.05, 0.18, 8, 16).translate(x, 0, -0.08)
    return { gong: mergeGeometries([k(-0.085), k(0.085), g(0)]), daela: mergeGeometries([new THREE.SphereGeometry(0.17, 24, 18).scale(1, 1.05, 0.8), new THREE.SphereGeometry(0.1, 18, 14).translate(0.09, -0.16, 0.02)]), butur: new THREE.CapsuleGeometry(0.032, 0.17, 6, 12).rotateZ(Math.PI / 2), aed: new THREE.CylinderGeometry(1, 1, X1 - X0, 32, 1, true).rotateZ(Math.PI / 2), gler: new THREE.CylinderGeometry(0.3, 0.3, 1.5, 40, 1, true).translate(0, 0.75, 0), sula: new THREE.CylinderGeometry(0.24, 0.24, 1.44, 40).translate(0, 0.72, 0), kula: new THREE.SphereGeometry(1, 40, 28) }
  }, [])
  const c1 = useMemo(() => new THREE.Color(), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; blod.current += d * 0.13 * FL.current; const t = T.current, q = t % 3.4, H = HO.current
    kipp.current = H * Math.exp(-q * 2.6) * Math.sin(q * 13)
    if (hofud.current) { hofud.current.position.z = 0.2 * H * Math.exp(-q * 4) * Math.sin(q * 15 + 0.7) * (sima ? 0.5 : 1); hofud.current.rotation.x = 0.1 * H * Math.exp(-q * 3) * Math.sin(q * 9) }
    if (heilinn.current) { heilinn.current.position.z = -0.1 * kipp.current; heilinn.current.rotation.x = -0.16 * H * Math.exp(-q * 2.2) * Math.sin(q * 11) }
    e.heili.color.set('#3a3258').lerp(c1.set('#b27478'), mjuk(0, 1, VI.current)); if (sula.current) sula.current.scale.y = Math.max(0.01, TH.current * (1 + 0.02 * Math.sin(t * 3))); if (sulb.current) sulb.current.scale.y = Math.max(0.01, OR.current)
    if (aed.current) { const r = lerp(0.1, 0.25, FL.current); aed.current.scale.set(1, r, r) }
  })
  /** Símínn sveiflast þegar togað er í hann. */
  const bog = (u: number) => ST.current * (0.09 * Math.sin(u * TAU * 1.5 + 0.4) + 0.16 * Math.abs(HO.current) * Math.sin(u * TAU + T.current * 5) * Math.exp(-(T.current % 3.4) * 1.2)), xa = (u: number) => lerp(X0, X1, u)
  const l = () => ST.current * 3 + (HO.current > 0.02 ? T.current * 3 : 0)
  const op = (k: number) => 1 + 0.35 * k
  /** Jón sem fer um göng milli innra og ytra borðs. k = 0 inni og k = 1 úti. */
  const jon = (i: number, k: number, t: number, o: THREE.Object3D, m: number, f: number) => {
    const upp = i % 2 ? 1 : -1, g = GX[(i * 2 + m) % 5], u0 = 0.04 + 0.92 * slembi(i, 30 + f), u = lerp(u0, g, Math.sin(Math.PI * k) ** 0.6), yi = (slembi(i, 31 + f) - 0.5) * 0.85, yu = upp * (0.95 + 0.4 * slembi(i, 32 + f)), y = lerp(yi, yu, k)
    o.position.set(xa(u) + 0.03 * Math.sin(t * 1.3 + i), YC + bog(u) + y + 0.03 * Math.cos(t * 1.1 + i), 0.12 + 0.1 * slembi(i, 33 + f))
  }
  const virk = stig || s
  return <group position={sima ? [-0.55, 0.62, 0] : [0, 0.1, 0]} scale={sima ? 0.6 : 0.98}>
    {/* Höfuðkúpan, heila- og mænuvökvinn og heilinn */}
    <group position={sima ? [-1.55, 0.85, 0] : [-1.15, 0.3, 0]} rotation={[0, Math.PI / 2 - 0.3, 0]} scale={sima ? 1.12 : 1.62}><group ref={hofud}>
      <group position={[0, -6.85, 0]}>
        <mesh geometry={be.hofudkupa} material={e.kupa} renderOrder={5} raycast={() => null} />
        <mesh geometry={G.kula} material={e.vokvi} position={[0, 7.17, -0.08]} scale={[0.73, 0.68, 0.98]} renderOrder={3} raycast={() => null} />
        <group position={[0, 7.1, -0.08]}><group ref={heilinn}><group position={[0, -7.1, 0.08]} scale={1}>{BLOD.map((n) => h[n] && <mesh key={n} geometry={h[n]} material={e.heili} raycast={() => null} />)}
          <Agnir n={60} litur="#ffe06a" ljos={1} f={(i, t, o) => { if (slembi(i, 1) > VI.current) return false; const u = (slembi(i, 2) + t * 0.32) % 1, w = slembi(i, 3) * Math.PI, r = 0.35 + 0.65 * slembi(i, 4); o.position.set(-0.62 + 0.15 * r, 7.15 + Math.sin(w) * 0.55 * r, -0.08 + Math.cos(w) * 0.82 * r); o.scale.setScalar(0.026 * Math.sin(Math.PI * u)) }}><sphereGeometry args={[1, 10, 8]} /></Agnir></group></group></group>
        {/* Rautt þar sem heilinn slæst í beinið, fyrst að framan og svo að aftan */}
        <Agnir n={2} litur="#ff3a2a" ljos={0.9} gegn={0.55} f={(i, _t, o) => { const k = Math.max(0, i ? kipp.current : -kipp.current) * 1.6; if (k < 0.04) return false; o.position.set(-0.25, 7.2, i ? -1.0 : 0.8); o.scale.set(0.34, 0.4, 0.09).multiplyScalar(Math.min(1, k)) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
      </group>
    </group></group>
    {/* Taugasími skorinn eftir endilöngu */}
    <group position={sima ? [-0.55, 0.25, 0] : [0, 0, 0]}>
      <group position={[0, 0, -0.62]}><Bordi n={60} m={10} dypt={0} bunga={-0.3} f={(u) => [xa(u), YC + bog(u) - R, xa(u), YC + bog(u) + R]} efni={innra} lykill={l} /></group>
      {[1, -1].map((m) => <Bordi key={m} n={70} m={6} dypt={0.62} bunga={0.07} f={(u) => { const y = YC + bog(u) + m * R; return m > 0 ? [xa(u), y, xa(u), y + 0.15] : [xa(u), y - 0.15, xa(u), y] }} efni={himna} lykill={l} />)}
      {/* Örpíplur sem bera efni eftir símanum. Þær slitna við tog. */}
      <Eintok n={51} geo={G.butur} efni={pipa} f={(i, o) => { const r = i % 3, u = (Math.floor(i / 3) + 0.5) / 17, d = Math.exp(-(((u - 0.52) / 0.13) ** 2)) * Math.min(1, ST.current * 1.15); o.position.set(xa(u), YC + bog(u) + (r - 1) * 0.26 + d * 0.16 * (slembi(i, 5) - 0.5), -0.2); o.rotation.z = d * 2.2 * (slembi(i, 6) - 0.5); o.scale.setScalar(1 - 0.45 * d) }} />
      <Eintok n={10} geo={G.gong} efni={gongK} f={(i, o) => { if (i % 2) return false; const u = GX[i % 5], m = i < 5 ? 1 : -1; o.position.set(xa(u), YC + bog(u) + m * (R + 0.075), 0.08); o.scale.set(op(KU.current), 1, 1) }} />
      <Eintok n={10} geo={G.gong} efni={gongC} f={(i, o) => { if (i % 2 === 0) return false; const u = GX[i % 5], m = i < 5 ? 1 : -1; o.position.set(xa(u), YC + bog(u) + m * (R + 0.075), 0.08); o.scale.set(op(CA.current), 1, 1) }} />
      <Eintok n={2} geo={G.daela} efni={daela} f={(i, o, t) => { const u = i ? 0.4 : 0.6; o.position.set(xa(u), YC + bog(u) + (i ? -1 : 1) * (R + 0.075), 0.1); o.rotation.z = (i ? 0 : Math.PI) + 0.22 * Math.sin(t * 5 * Math.min(1, OR.current * 2)) }} />
      <Agnir n={NK} litur="#a884ff" ljos={0.45} f={(i, t, o) => { const m = slembi(i, 7) * 0.7; jon(i, mjuk(m, m + 0.3, KU.current * 0.92), t, o, 0, 0); o.scale.setScalar(0.055) }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
      <Agnir n={NC} litur="#3ae0b8" ljos={0.45} f={(i, t, o) => { const m = slembi(i, 8) * 0.7; jon(i, 1 - mjuk(m, m + 0.3, CA.current * 0.95), t, o, 1, 10); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.06) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Agnir n={46} litur="#ff6a9a" ljos={0.6} f={(i, t, o) => { if (slembi(i, 9) > GL.current) return false; const u = (slembi(i, 10) + t * 0.16) % 1, g = GX[[1, 3][i % 2]], x = lerp(xa(slembi(i, 11)), xa(g), mjuk(0.2, 0.9, u)); o.position.set(x, YC + lerp(1.55, R + 0.28, u), 0.14); o.scale.setScalar(0.042 * Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      {/* ATP knýr dælurnar */}
      <Agnir n={24} litur="#ffe04a" ljos={0.9} f={(i, t, o) => { if (slembi(i, 12) > OR.current * 1.5) return false; const u = (slembi(i, 13) + t * 0.3) % 1, m = i % 2; o.position.set(xa(lerp(slembi(i, 14), m ? 0.4 : 0.6, u)), YC + lerp(0, (m ? -1 : 1) * (R - 0.08), u), 0.16); o.scale.setScalar(0.035 * Math.min(1, u * 6, (1 - u) * 6)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      {/* Blóðflæðið */}
      {!sima && <><mesh ref={aed} geometry={G.aed} material={e.aed} position={[(X0 + X1) / 2, -0.12, 0]} renderOrder={4} raycast={() => null} />
        <Eintok n={30} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => { const u = (slembi(i, 15) + blod.current) % 1, r = lerp(0.1, 0.25, FL.current) - 0.07; if (slembi(i, 16) > 0.35 + 0.65 * FL.current) return false; o.position.set(xa(u), -0.12 + (slembi(i, 17) - 0.5) * 2 * r, 0.05 * (slembi(i, 18) - 0.5)); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(0.08 * Math.min(1, u * 14, (1 - u) * 14)) }} />
        <Merki position={[1.5, -0.62, 0.2]} texti={a.fl < 0.65 ? 'Minna blóðflæði' : 'Blóðflæði'} flokkur={a.fl < 0.65 ? '' : 'daufur'} /></>}
    </group>
    {/* Orkuþörfin borin saman við orkuna sem er til */}
    <group position={sima ? [1.75, -1.35, 0.2] : [2.9, -2.55, 0]} scale={sima ? 0.8 : 1}>
      {[-0.72, 0.72].map((x) => <mesh key={x} geometry={G.gler} material={e.gler} position={[x, 0, 0]} renderOrder={5} raycast={() => null} />)}
      <mesh ref={sula} geometry={G.sula} material={e.th} position={[-0.72, 0, 0]} raycast={() => null} /><mesh ref={sulb} geometry={G.sula} material={e.or} position={[0.72, 0, 0]} raycast={() => null} />
      <Merki position={[-0.72, -0.24, 0.3]} texti={sima ? 'Þörf' : 'Orkuþörf'} flokkur="" /><Merki position={[0.72, -0.24, 0.3]} texti={sima ? 'Orka' : 'Orka til'} flokkur="" />
    </group>
    <Merki position={sima ? [-1.5, -0.75, 0.6] : [-1.15, 2.45, 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {!sima && <Merki position={[3.05, 0.55, 0.4]} texti={a.simi} flokkur={virk ? 'fremst' : ''} />}
  </group>
}
