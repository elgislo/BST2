import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** b: bólga í slímhúðinni. sl: slím. ko: veirur berast að. v: sýktar frumur. bo: boðefni. he: hvít blóðkorn. mo: mótefni. */
const STIG = [
  { b: 0, sl: 0.12, ko: 0, v: 0, bo: 0, he: 0, mo: 0, merki: 'Greið leið fyrir loft', inni: 'Heilar frumur' },
  { b: 0.12, sl: 0.18, ko: 1, v: 0.1, bo: 0.05, he: 0, mo: 0, merki: 'Greið leið fyrir loft', inni: 'Veiran festist' },
  { b: 0.55, sl: 0.5, ko: 0.3, v: 0.8, bo: 1, he: 0.3, mo: 0, merki: 'Slímhúðin bólgnar', inni: 'Fruman kallar á hjálp' },
  { b: 1, sl: 1, ko: 0.2, v: 0.8, bo: 1, he: 1, mo: 0.1, merki: 'Nefið er stíflað', inni: 'Hvít blóðkorn mæta' },
  { b: 0.3, sl: 0.4, ko: 0.4, v: 0, bo: 0.15, he: 0.4, mo: 1, merki: 'Bólgan hjaðnar', inni: 'Mótefni stöðva veiruna' },
]
type P2 = [number, number]
const kr = (p: P2[], lokad = false) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(q[0], q[1], 0)), lokad, 'centripetal')
/** Miðlínur nefskeljanna frá hliðarveggnum og fram á brún, með þykkt og bólgu. */
const SKELJAR = [
  { c: kr([[1.9, -0.5], [1.05, -0.28], [0.25, -0.48], [-0.12, -1.05], [0.12, -1.6], [0.55, -1.72]]), w: 0.17, b: 0.42 },
  { c: kr([[1.9, 1.02], [1.1, 1.28], [0.35, 1.12], [0.02, 0.62], [0.22, 0.2]]), w: 0.14, b: 0.3 },
  { c: kr([[1.8, 2.05], [1.1, 2.3], [0.55, 2.15], [0.36, 1.85]]), w: 0.09, b: 0.13 },
]
const HOLA = kr([[-1.1, -2], [-1.1, 0], [-1.06, 2], [-0.8, 2.7], [0, 2.92], [1.1, 2.75], [1.66, 2.1], [1.76, 1], [1.76, -0.6], [1.7, -1.8], [1.3, -2.42], [0.3, -2.56], [-0.7, -2.46]], true)
const HP = HOLA.getSpacedPoints(240), KP = SKELJAR.map((q) => q.c.getSpacedPoints(60))
const breidd = (u: number) => Math.sqrt(Math.min(1, (1 - u) / 0.16 + 0.0001)) * (0.75 + 0.45 * u)
/** Loftagnir sem fara inn eftir nefinu. Þær komast aðeins þar sem slímhúðin er ekki fyrir. */
const LOFT = (() => {
  const u: { x: number; y: number; h: number; d: number; s: number; w: number }[] = []
  for (let i = 0; u.length < 230 && i < 4000; i++) {
    const x = lerp(-1.1, 1.76, slembi(i, 1)), y = lerp(-2.5, 2.9, slembi(i, 2)); let inni = false, h = 9
    for (let a = 0, b = HP.length - 2; a < HP.length - 1; b = a++) { const p = HP[a], q = HP[b]; if (p.y > y !== q.y > y && x < ((q.x - p.x) * (y - p.y)) / (q.y - p.y) + p.x) inni = !inni; h = Math.min(h, Math.hypot(p.x - x, p.y - y)) }
    if (!inni) continue; let d = 9, s = 0, w = 0; KP.forEach((P, k) => P.forEach((p, j) => { const l = Math.hypot(p.x - x, p.y - y), b = breidd(j / 60); if (l - SKELJAR[k].w * b < d - w) { d = l; w = SKELJAR[k].w * b; s = SKELJAR[k].b * b } })); u.push({ x, y, h, d, s, w })
  } return u
})()
const NA = 90, NFR = 3
/** Nefholið í þversniði séð að framan, og frumurnar í slímhúðinni stækkaðar. */
export function Nefholid({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bl = useNet('blodfrumur'), B = useMjukt(a.b, 0.6), SL = useMjukt(a.sl, 0.5), KO = useMjukt(a.ko, 0.8), V = useMjukt(a.v, 0.6), BO = useMjukt(a.bo, 0.8), HE = useMjukt(a.he, 0.6), MO = useMjukt(a.mo, 0.7), T = useRef(0)
  const vefur = useVef({ a: '#a8685c', b: '#6e3c38', tid: 2.4, hryf: 0.03, gljai: 0.35 }), bein = useVef({ a: '#cdbb98', b: '#9a8460', tid: 7, hryf: 0.04, gljai: 0.3, tvihlida: true }), slimh = useVef({ a: '#cc6a6c', b: '#94383e', tid: 5, hryf: 0.02, gljai: 0.8, tvihlida: true }), aedar = useVef({ a: '#8a1c2c', b: '#50101c', tid: 4, hryf: 0.01, gljai: 0.7 }), fruma = useVef({ a: '#d08a7a', b: '#9a5248', tid: 5, hryf: 0.01, gljai: 0.5 })
  const e = useMemo(() => ({ slim: new THREE.MeshPhysicalMaterial({ color: '#b8d48a', transparent: true, opacity: 0.55, roughness: 0.12, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }) }), [])
  const G = useMemo(() => {
    const ut = new THREE.Shape(kr([[-1.75, -2.7], [-1.72, 0], [-1.6, 2.7], [-0.9, 3.25], [0.6, 3.3], [1.9, 2.95], [2.5, 1.9], [2.65, 0], [2.5, -1.9], [2, -2.9], [0.3, -3.1], [-1.2, -3.05]], true).getPoints(200).map((p) => new THREE.Vector2(p.x, p.y))); ut.holes.push(new THREE.Path(HP.map((p) => new THREE.Vector2(p.x, p.y))))
    const y = (x: number, h: number, w: number) => new THREE.CapsuleGeometry(0.03, 0.16, 6, 10).rotateZ(w).translate(x, h, 0), kula = new THREE.SphereGeometry(0.88, 24, 18)
    return { sneid: new THREE.ExtrudeGeometry(ut, { depth: 1.2, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 3 }).translate(0, 0, -1.24), kula: new THREE.SphereGeometry(1, 20, 14), fruma: new RoundedBoxGeometry(0.56, 0.72, 0.5, 5, 0.14), y: mergeGeometries([y(0, -0.08, 0), y(-0.06, 0.09, 0.6), y(0.06, 0.09, -0.6)]), veira: mergeGeometries([kula, ...gull(32).map((v) => new THREE.SphereGeometry(0.26, 10, 8).translate(v.x * 0.86, v.y * 0.86, v.z * 0.86))]), icam: mergeGeometries([new THREE.CapsuleGeometry(0.018, 0.1, 4, 8).translate(0, 0.06, 0), new THREE.CapsuleGeometry(0.018, 0.08, 4, 8).rotateZ(-0.7).translate(0.03, 0.16, 0)]) }
  }, []), v = useMemo(() => new THREE.Vector3(), []), w = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05) })
  const hud = (q: number) => 0.09 + 0.3 * B.current * (0.8 + 0.2 * Math.sin(q * 25)), l = () => B.current * 3
  const skel = (k: number, x: number) => (u: number): [number, number, number, number] => { const S = SKELJAR[k]; S.c.getPointAt(u, v); S.c.getTangentAt(u, w); const r = (x > 0 ? x : S.w + S.b * B.current * (1 + 0.1 * Math.sin(u * 19 + k))) * breidd(u); return [v.x - w.y * r, v.y + w.x * r, v.x + w.y * r, v.y - w.x * r] }
  const botn = (x: number) => -2.52 + 0.34 * Math.abs((x - 0.32) / 1.4) ** 4 + hud(0.3) * 0.9
  const fr = (i: number) => (i - 1) * 0.6
  /** Veirur sem berast að, festast við ICAM-1 og fara inn í frumurnar. Nýjar losna aftur út. */
  const veira = (i: number, t: number, o: THREE.Object3D) => {
    const q = (slembi(i, 20) + t * 0.09) % 1, x = fr(i % NFR) + (slembi(i, 21) - 0.5) * 0.34; o.rotation.set(t * 0.4 + i, i, 0)
    if (i < 14) { if (slembi(i, 22) > KO.current) return false; const stopp = MO.current > 0.5; o.position.set(lerp(x + (slembi(i, 23) - 0.5) * 0.35, x, mjuk(0, 0.6, q)), lerp(0.82, stopp ? 0.35 + 0.3 * slembi(i, 24) : 0.24, mjuk(0, 0.7, q)), 0.32) }
    else { if (slembi(i, 25) > V.current) return false; o.position.set(x, lerp(-0.5, 0.75, mjuk(0.35, 1, q)), q < 0.62 ? 0.31 : 0.36) }
    o.scale.setScalar(0.085 * Math.min(1, q * 8, (1 - q) * 6))
  }
  return <>
    <group position={sima ? [-0.75, 1.42, 0] : [-0.3, 0.32, 0]} rotation={[0.1, sima ? 0.22 : 0.3, 0]} scale={sima ? 0.62 : 0.94}>
      <mesh geometry={G.sneid} material={vefur} raycast={() => null} />
      <Bordi n={240} f={(u) => { const i = Math.round(u * 240) % 240, p = HP[i], n = HP[(i + 1) % 240], q = HP[(i + 239) % 240], dx = n.x - q.x, dy = n.y - q.y, L = Math.hypot(dx, dy) || 1, r = hud(u); return [p.x, p.y, p.x + (dy / L) * r, p.y - (dx / L) * r] }} efni={slimh} lykill={l} />
      {SKELJAR.map((_, k) => <group key={k}><Bordi n={70} m={14} f={skel(k, 0)} dypt={1.15} bunga={0.12} efni={slimh} lykill={l} /><group position={[0, 0, 0.085]}><Bordi n={50} f={skel(k, 0.045)} dypt={0.12} bunga={0.03} efni={bein} lykill={() => 1} /></group></group>)}
      {/* Æðarnar í slímhúðinni þenjast út */}
      <Eintok n={NA} geo={G.kula} efni={aedar} f={(i, o, t) => { const k = i % 9 < 5 ? 0 : i % 9 < 8 ? 1 : 2, S = SKELJAR[k], u = 0.06 + 0.8 * slembi(i, 3), m = i % 2 ? 1 : -1; S.c.getPointAt(u, v); S.c.getTangentAt(u, w); const r = (S.w + S.b * B.current) * breidd(u), q = 0.045 + m * 0 + (r - 0.045) * 0.52, st = 0.028 + 0.23 * S.b * B.current * (0.6 + 0.5 * slembi(i, 4)); o.position.set(v.x - w.y * q * m, v.y + w.x * q * m, 0.1); o.rotation.z = Math.atan2(w.y, w.x); o.scale.set(st * 1.35, st * (1 + 0.05 * Math.sin(t * 5 + i)), 0.05) }} />
      <Agnir n={LOFT.length} litur="#a9dcff" ljos={0.5} f={(i, t, o) => { const q = LOFT[i], c = 0.06; if (q.d < q.w + q.s * B.current + c || q.h < 0.12 + 0.3 * B.current + c || q.y < botn(q.x) + 0.5 * SL.current) return false; const u = (slembi(i, 5) + t * 0.3) % 1; o.position.set(q.x, q.y, lerp(1.5, -1.2, u)); o.rotation.x = Math.PI / 2; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><capsuleGeometry args={[0.017, 0.16, 4, 8]} /></Agnir>
      {/* Slímið safnast í botninn og drýpur af nefskeljunum */}
      <Bordi n={50} f={(u) => { const x = lerp(-1.02, 1.62, u), y = botn(x); return [x, y - 0.03, x, Math.max(y - 0.02, -2.42 + 0.72 * SL.current + 0.02 * Math.sin(T.current * 1.5 + x * 4))] }} dypt={1.1} efni={e.slim} lykill={() => SL.current * 5 + T.current * 0.5} rod={4} />
      <Agnir n={26} litur="#c4dc98" ljos={0.15} gegn={0.75} f={(i, t, o) => { if (slembi(i, 6) > SL.current * 1.1) return false; const q = (slembi(i, 7) + t * 0.13) % 1, x = lerp(-0.95, 1.4, slembi(i, 8)), y0 = x < -0.5 ? 1.6 : -1.75; o.position.set(x < -0.5 ? -0.98 + hud(0.1) + 0.02 : x, lerp(y0 - SKELJAR[0].b * B.current * 0.6, -2.1, q * q), 0.16); o.scale.set(0.05, 0.05 + 0.09 * q, 0.05).multiplyScalar(Math.min(1, q * 6, (1 - q) * 12)) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
      <Merki position={sima ? [-0.4, 0.45, 0.4] : [-0.45, -0.75, 0.4]} hlid={sima ? 0 : -110} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : stig || s ? 'lina fremst' : 'lina'} />
      {!sima && <><Merki position={[0.9, 1.25, 0.2]} hlid={90} texti="Nefskel" flokkur="lina daufur" /><Merki position={[-1.4, 1.9, 0.1]} hlid={-46} texti="Miðsnesi" flokkur="lina daufur" /></>}{a.sl > 0.4 && <Merki position={[0.5, -2.75, 0.4]} texti="Slím" flokkur="" />}
    </group>
    {/* Þekjan stækkuð */}
    <group position={sima ? [1.85, 1.2, 0.6] : [3.72, 0.45, 0.5]} rotation={[0.04, -0.14, 0]} scale={sima ? 0.78 : 1.02}>
      <mesh raycast={() => null}><circleGeometry args={[1.08, 72]} /><meshBasicMaterial color="#160f1c" /></mesh><mesh raycast={() => null}><torusGeometry args={[1.1, 0.045, 14, 80]} /><meshPhysicalMaterial color="#8f8578" roughness={0.3} clearcoat={1} /></mesh>
      <Eintok n={NFR} geo={G.fruma} efni={fruma} f={(i, o, t) => { o.position.set(fr(i), -0.34 + 0.008 * Math.sin(t + i * 2), 0.08) }} />
      <Agnir n={NFR} litur="#6a3c7e" ljos={0.05} f={(i, _t, o) => { o.position.set(fr(i), -0.46, 0.31); o.scale.set(0.15, 0.17, 0.05) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
      <Agnir n={18} litur="#5ab0d8" ljos={0.25} f={(i, t, o) => { o.position.set(fr(i % NFR) + (Math.floor(i / NFR) - 2.5) * 0.085, 0.01, 0.2 + 0.08 * (i % 2)); o.rotation.z = 0.08 * Math.sin(t * 1.2 + i) }}><primitive object={G.icam} attach="geometry" /></Agnir>
      <Agnir n={40} litur="#ffa23a" ljos={0.25} f={veira}><primitive object={G.veira} attach="geometry" /></Agnir>
      <Agnir n={44} litur="#ffe04a" ljos={0.8} r={0.024} f={(i, t, o) => { if (slembi(i, 9) > BO.current) return false; const u = (slembi(i, 10) + t * 0.12) % 1, x = fr(i % NFR) + (slembi(i, 11) - 0.5) * 0.4; o.position.set(x * (1 - 0.3 * u), lerp(-0.4, -0.98, u), 0.36); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
      <Agnir n={3} litur="#c8b8ea" ljos={0.12} f={(i, t, o) => { const k = mjuk(i * 0.25, i * 0.25 + 0.5, HE.current); if (k < 0.03) return false; o.position.set([-0.32, 0.36, 0][i] + 0.03 * Math.sin(t * 0.7 + i), lerp(-0.95, [0.32, 0.36, 0.72][i], k) + 0.03 * Math.sin(t + i), 0.42); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.34 * k) }}><primitive object={bl.neutrofill} attach="geometry" /></Agnir>
      <Agnir n={22} litur="#a8f0b8" ljos={0.2} f={(i, t, o) => { if (slembi(i, 12) > MO.current) return false; const r = Math.sqrt(slembi(i, 13)) * 0.75, h = slembi(i, 14) * 3.1; o.position.set(Math.cos(h) * r, 0.24 + Math.sin(h) * r * 0.85 + 0.03 * Math.sin(t + i), 0.4); o.rotation.set(0, 0.5 * Math.sin(t * 0.7 + i), slembi(i, 15) * 6.283 + 0.3 * Math.sin(t * 0.5 + i)); o.scale.setScalar(0.8) }}><primitive object={G.y} attach="geometry" /></Agnir>
      <Merki position={[0, sima ? -1.55 : -1.38, 0]} texti={a.inni} flokkur={stig || s ? '' : 'daufur'} />
    </group>
  </>
}
