import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import HERPES from '../../data/mork/herpes.json'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Hudgeiri } from '../../sjukdomar/vefir/ristill'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Lyfjasameind, type Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { Kjarni, lerp, OpinFruma, type P3, Skurdur } from './sameiginlegt/grunnur'

const LYF = '#4fe0ff', FOS = '#ffb02a', ENS = '#6fce7a', VEIRA = '#ff8a4a', NYR = '#ff9a3c'

/* ---------- Heil fruma og sýkt fruma ---------- */
const HF = -2.45, SF = 2.45, KJ: P3 = [SF + 0.55, 0.35, 0.15], KIN: P3[] = [[SF - 1.35, 1.25, 0.45], [SF - 1.3, -0.45, 0.45], [SF - 0.2, -1.7, 0.45], [SF + 1.35, -1.55, 0.45]], NV = 26, NL = 56
export function Kveikjan({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.7), T = useTimi(lyf), kin = useNet('mark-kinasi'), hy = useNet('mark-hylki')
  const ek = useVef({ a: ENS, b: '#2c6e3a', tid: 3, hryf: 0.03 }), k = useRef<(THREE.Group | null)[]>([]), kjarni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8a62b8', transparent: true, opacity: 0.3, roughness: 0.25, clearcoat: 1, depthWrite: false }), [])
  useFrame(() => { k.current.forEach((o, i) => { if (o) { o.rotation.set(0.2 * Math.sin(T.current * 0.5 + i), 0.5 * Math.sin(T.current * 0.4 + i * 2), i * 1.3); o.position.y = KIN[i][1] + 0.05 * Math.sin(T.current + i) } }) })
  /** Lyf i í sýktu frumunni fer að ensímum veirunnar, fær þar fosfat og fer svo í kjarnann. Hin fara gegnum heilu frumuna og út aftur. */
  const lyfid = (i: number, t: number, o: THREE.Object3D): number => {
    const s = slembi(i, 1410), u = (s + t * 0.055) % 1, x0 = (slembi(i, 1411) - 0.5) * 3.2, a = i * 2.4
    if (i % 2) { const y = u < 0.5 ? lerp(3.9, -1.7, u * 2) : lerp(-1.7, 3.9, u * 2 - 1); o.position.set(HF + (u < 0.5 ? x0 : -x0) * 0.95 + 0.2 * Math.sin(t + i), Math.max(-2 + slembi(i, 1412) * 2.4, y), 0.6); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)); return 0 }
    const e = KIN[(i >> 1) % KIN.length], n = mjuk(0.05, 0.36, u), m = mjuk(0.42, 0.62, u), r = 0.75 * Math.sqrt(slembi(i, 1413))
    o.position.set(lerp(lerp(SF + x0, e[0] + 0.25 * Math.cos(a), n), KJ[0] + r * Math.cos(a + t * 0.12), m), lerp(lerp(3.9, e[1] + 0.25 * Math.sin(a), n), KJ[1] + r * Math.sin(a + t * 0.12), m), 0.95); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)); return u < 0.4 ? 0 : u < 0.5 ? 1 : u < 0.58 ? 2 : 3
  }
  return <group position={sima ? [0, 1.05, 0] : [0.95, 0.05, 0]} scale={sima ? 0.42 : 0.84}>
    <OpinFruma x={HF} y={0} w={4.3} h={5} d={2} a="#8a5a56" b="#4c2a30" himna="#d8a490" /><Kjarni p={[HF + 0.5, 0.35, -0.6]} r={0.95} />
    <OpinFruma x={SF} y={0} w={4.3} h={5} d={2} a="#8a4a3c" b="#4c2020" himna="#e08a6c" /><mesh position={KJ} material={kjarni} renderOrder={4} raycast={() => null}><sphereGeometry args={[1.2, 56, 40]} /></mesh>
    {KIN.map((p, i) => <group key={i} position={p} scale={0.125} ref={(o) => { k.current[i] = o }}><mesh geometry={kin.kin_a} material={ek} raycast={() => null} /><mesh geometry={kin.kin_b} material={ek} raycast={() => null} /></group>)}
    {/* Veiruhylki myndast í kjarnanum og fara yfir í næstu frumu. Með lyfinu hætta ný að myndast. */}
    <Agnir n={NV} litur={VEIRA} ljos={0.12} f={(i, t, o) => {
      const a = i * 2.4, r = 0.85 * Math.sqrt((i + 0.5) / NV), x = KJ[0] + r * Math.cos(a), y = KJ[1] + r * Math.sin(a); o.rotation.set(t * 0.3 + i, t * 0.2 + i * 2, 0)
      if (i < 4) { o.position.set(x + 0.04 * Math.sin(t + i), y, KJ[2] + 0.35); o.scale.setScalar(0.155); return }
      const kv = 1 - mjuk(slembi(i, 1414) * 0.7, slembi(i, 1414) * 0.7 + 0.3, K.current); if (kv < 0.02) return false
      const u = (slembi(i, 1415) + t * 0.045) % 1, ut = mjuk(0.35, 0.55, u), yf = mjuk(0.55, 0.95, u), mx = HF + (slembi(i, 1416) - 0.5) * 3
      o.position.set(lerp(lerp(x, SF - 0.4 + (slembi(i, 1417) - 0.5) * 2.4, ut), mx, yf), lerp(lerp(y, 2.35, ut), 1.9 - 1.2 * slembi(i, 1418) * mjuk(0.85, 1, u), yf) + 0.95 * Math.sin(Math.PI * yf), KJ[2] + 0.35 + 0.3 * yf); o.scale.setScalar(0.155 * kv * Math.min(1, u * 6, (1 - u) * 10))
    }}><primitive object={hy.hylki_sma} attach="geometry" /></Agnir>
    <Agnir n={NL} litur={LYF} ljos={0.55} f={(i, t, o) => { if (K.current < 0.03) return false; lyfid(i, t, o); o.rotation.set(0, 0, i + t * 0.6); o.scale.multiplyScalar(K.current) }}><capsuleGeometry args={[0.068, 0.15, 8, 14]} /></Agnir>
    <Agnir n={NL * 3} litur={FOS} ljos={0.45} f={(i, t, o) => { const j = Math.floor(i / 3), h = i % 3; if (K.current < 0.03 || j % 2) return false; if (lyfid(j, t, o) <= h) return false; const a = j + t * 0.6 + Math.PI / 2, d = 0.2 + h * 0.105; o.position.x += Math.cos(a) * d; o.position.y += Math.sin(a) * d; o.scale.multiplyScalar(K.current) }}><sphereGeometry args={[0.062, 18, 12]} /></Agnir>
    <Merki position={[HF, sima ? 3.1 : 2.05, 0.4]} texti="Heil fruma" flokkur="daufur" /><Merki position={[SF, sima ? 3.1 : 2.05, 0.4]} texti="Sýkt fruma" flokkur={sima ? 'daufur' : ''} />
    <Merki position={[KIN[2][0], KIN[2][1], 0.7]} hlid={sima ? 14 : -60} texti="Ensím veirunnar" flokkur="lina" />
    {lyf ? <><Merki position={[KJ[0], KJ[1] + 0.2, 1.3]} hlid={sima ? 14 : 62} texti="Lyfið virkjast hér" flokkur="lina fremst" /><Merki position={[HF, sima ? -3.2 : -2.05, 0.7]} texti="Hér gerist ekkert" flokkur="" /></> : <Merki position={[KJ[0], KJ[1] + 0.2, 1.3]} hlid={sima ? 14 : 80} texti="Nýjar veirur" flokkur="lina fremst" />}
  </group>
}

/* ---------- DNA-pólýmerasinn ---------- */
const D = HERPES as unknown as { lyf: Sameind; kirni: Sameind; oh: P3; oe: P3; mg: P3[]; as: P3; mid: P3; snun: number; ris: number }
const AS = new THREE.Vector3(...D.as), SK = 1.9, ADUR = 2, STAERD = 1.35
const BASAR = ['#5fc46a', '#4a8fe0', '#e0b83a', '#d86ab0']
export function Fjollidari({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-herpes'), T = useTimi(lyf), rot = useRef<THREE.Group>(null), ki = useRef<THREE.Group>(null), l = useRef<THREE.Group>(null), hopp = useRef<THREE.Group>(null), [fast, setFast] = useState(false)
  const ep = useVef({ a: '#8f78c8', b: '#43326e', tid: 1.6, hryf: 0.04 }), eu = useVef({ a: '#5f86c8', b: '#28406e', tid: 1.6, hryf: 0.04 }), em = useVef({ a: '#d85464', b: '#7c1c2a', tid: 3, hryf: 0.02 }), en = useVef({ a: NYR, b: '#9a4c10', tid: 3, hryf: 0.02 })
  const leid = useMemo(() => new THREE.CatmullRomCurve3(([[1.1, -2.9, 2.6], [0.6, -1.5, 1.9], [0, 0, 0]] as P3[]).map((p) => new THREE.Vector3(...p))), [])
  const inn = (o: THREE.Group | null, u: number) => { if (!o) return; leid.getPoint(u, o.position); o.rotation.set(1.4 * (1 - u), 0.8 * (1 - u), 2 * (1 - u)); o.scale.setScalar(Math.max(0.001, Math.min(1, u * 5)) * STAERD) }
  useFrame(() => {
    const t = T.current, stopp = lyf && t > ADUR * SK, u = stopp ? 0 : (t % SK) / SK, e = mjuk(0.56, 0.86, u)
    if (rot.current) { rot.current.position.copy(AS).multiplyScalar(D.ris * e); rot.current.quaternion.setFromAxisAngle(AS, D.snun * e) }
    inn(ki.current, stopp ? 0 : mjuk(0.04, 0.5, u)); if (ki.current) ki.current.visible = !stopp
    const s = t - ADUR * SK; if (l.current) { l.current.visible = lyf && s > 0; inn(l.current, mjuk(0.2, 1.7, s)) }
    if (hopp.current) { const c = ((s - 2.4) % 2.6) / 2.6, v = 0.74 * mjuk(0, 0.4, c) * (1 - mjuk(0.5, 0.95, c)); hopp.current.visible = lyf && s > 2.4; inn(hopp.current, v); hopp.current.position.x += 0.35 }
    if (fast !== (lyf && s > 1.7)) setFast(lyf && s > 1.7)
  })
  const m = D.mid
  return <group position={sima ? [0.6, 1.05, 0] : [2.1, 0.35, 0]} scale={sima ? 0.5 : 1.02} rotation={[0.1, -0.16, 0]}>
    <mesh geometry={g.pol} material={ep} raycast={() => null} /><Skurdur g={g.pol_flotur} litur="#c9bce8" /><mesh geometry={g.ul42} material={eu} raycast={() => null} /><mesh geometry={g.laust} material={em} raycast={() => null} />
    <group position={m}><group ref={rot}><group position={[-m[0], -m[1], -m[2]]}>
      <mesh geometry={g.mal} material={em} raycast={() => null} /><mesh geometry={g.vor} material={en} raycast={() => null} />
      <group ref={ki}><Lyfjasameind m={D.kirni} r={0.085} kol={NYR} /><mesh position={D.oh} raycast={() => null}><sphereGeometry args={[0.1, 24, 18]} /><meshStandardMaterial color="#fff" emissive="#fff" emissiveIntensity={0.35} /></mesh></group>
    </group></group></group>
    <group ref={l}><Lyfjasameind m={D.lyf} r={0.085} kol={LYF} /></group>
    <group ref={hopp}><Lyfjasameind m={D.kirni} r={0.085} kol={NYR} /></group>
    {/* Laus kirni í kring */}
    <Agnir n={40} litur="#fff" ljos={0.08} lita={(i, c) => { c.set(BASAR[(i >> 1) % 4]) }} f={(i, t, o) => { const j = i >> 1, a = i % 2, u = (slembi(j, 1419) + t * 0.03) % 1, r = j * 2.4 + t * 0.5; o.position.set(lerp(-5, 3.4, slembi(j, 1420)) + 0.6 * Math.sin(t * 0.3 + j) + (a ? 0.13 * Math.cos(r) : 0), lerp(-3.9, -1.9, slembi(j, 1421)) + 0.4 * Math.sin(u * 6.28) + (a ? 0.13 * Math.sin(r) : 0), 1.2 * slembi(j, 1422)); o.rotation.set(0, 0, r - Math.PI / 2); o.scale.set(a ? 1 : 1.25, a ? 1.5 : 0.7, 1).multiplyScalar(0.8 * Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.055, 0.06, 6, 12]} /></Agnir>
    <Merki position={[1.5, 0.9, 0.6]} hlid={sima ? 0 : 36} texti="DNA-pólýmerasi veirunnar" flokkur={sima ? '' : 'lina'} />
    {!(sima && lyf) && <Merki position={[-3.9, -0.35, 0.4]} hlid={sima ? -14 : -60} texti="Nýi strengurinn" flokkur="lina daufur" />}
    {!sima && <Merki position={[-3.7, 1.6, 1]} texti="Heldur utan um DNA" flokkur="daufur" />}
    {lyf ? fast && <><Merki position={[0.1, -0.15, 0.5]} hlid={sima ? -24 : 90} texti="Lyfið endar strenginn" flokkur="lina fremst" /><Merki position={sima ? [0, -2.4, 1] : [1.7, -2.5, 1]} texti="Næsta kirni festist ekki" flokkur="" /></> : <Merki position={[0.1, -0.15, 0.5]} hlid={sima ? -24 : 90} texti="Hér bætist við" flokkur="lina fremst" />}
  </group>
}

/* ---------- Taugin og húðin ---------- */
/** Sama mynd og í kaflanum um ristil. Lyfið stöðvar fjölgunina en veiran verður eftir í hnoðinu. */
export function Taugin({ lyf }: Senueigindi) {
  const T = useTimi(lyf), [stig, setStig] = useState(lyf ? 3 : 2)
  useFrame(() => { const t = T.current, n = lyf ? (t < 2 ? 3 : t < 9 ? 5 : 0) : t < 3 ? 2 : 3; if (n !== stig) setStig(n) })
  const sima = useThree((q) => q.size.width < q.size.height)
  return <group position={sima ? [0, 0.1, 0] : [0.75, 0, 0]} scale={sima ? 0.9 : 0.86}><Hudgeiri s={1} stig={stig} /></group>
}
