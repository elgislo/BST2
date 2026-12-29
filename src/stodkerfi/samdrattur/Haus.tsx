import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, pipa, saman, stong, V } from '../sameiginlegt/form'
import { LIT } from './Sarkomer'

/** Bil milli bindistaða, y-hæð aktíns og staðir hausanna. Allt fylgir s: hve langt aktínið hefur færst. */
const P = 1.24, Q = P / 2, YA = 0.95, HX = [-2, -1, 0, 1, 2].map((i) => i * 2.5 * P)
export const HS = { s: 0.86 * 2 * P, u: 0.86, ca: 0, atp: 1, mCa: true, mAtp: true, spila: true, mark: -1, skref: 4 }
/** Mörk skrefanna í hringnum hjá hausnum í miðjunni. */
export const MORK = [0.02, 0.3, 0.47, 0.66, 0.9]
export const hsSkref = (u: number) => (u < 0.06 || u >= 0.985 ? 0 : u < 0.44 ? 1 : u < 0.54 ? 2 : u < 0.8 ? 3 : 4)
export const nullHaus = () => Object.assign(HS, { s: 0.86 * 2 * P, u: 0.86, ca: 0, atp: 1, mCa: true, mAtp: true, spila: true, mark: -1 })
/** Færir hringinn að næsta skrefi og stoppar þar. */
export function naestaSkref() { const u = HS.u, i = MORK.findIndex((m) => m > u + 0.015); HS.spila = false; HS.mark = Math.floor(HS.s / (2 * P)) + (i < 0 ? 1 + MORK[0] : MORK[i]) }
/** Leikur skref j í hringnum: byrjar þar sem það næsta á undan endaði. */
export function hausSkref(j: number) { const k = Math.floor(HS.s / (2 * P)) + 1; HS.spila = false; HS.s = (j ? k + MORK[j - 1] : k - 1 + MORK[4]) * 2 * P; HS.mark = k + MORK[j] }
const urS = (s: number, x: number) => { const u = ((s + x) / (2 * P)) % 1; return u < 0 ? u + 1 : u }

const LADEN = '#8fd0ff', LFOS = '#ffd24a'
function Hausinn({ x, midja }: { x: number; midja: boolean }) {
  const g = useRef<THREE.Group>(null), motor = useRef<THREE.Group>(null), armur = useRef<THREE.Mesh>(null), ade = useRef<THREE.Group>(null), pi = useRef<THREE.Mesh>(null)
  const m = useMemo(() => efni(LIT.haus, { emissiveIntensity: midja ? 0.2 : 0.05 }), [midja]), arm = useMemo(() => efni('#c8405a'), []), lett = useMemo(() => efni('#f7c9b6'), [])
  const lita = useMemo(() => new THREE.Color(), [])
  const form = useMemo(() => ({
    motor: saman([kula([0, 0, 0], [0.42, 0.27, 0.32], 28, 20), kula([0.2, 0.14, 0.02], [0.22, 0.2, 0.26], 20, 14), kula([-0.18, 0.13, -0.02], [0.2, 0.19, 0.24], 20, 14), kula([0.02, -0.2, 0], [0.2, 0.16, 0.2], 18, 12)]),
    armur: saman([stong(V(0, 0, 0), V(0, 1, 0), 0.085, 12, 0.11)]), lett: saman([kula([0.03, 0.36, 0], [0.16, 0.17, 0.17], 16, 12), kula([-0.02, 0.66, 0], [0.17, 0.16, 0.17], 16, 12)]),
    s2: pipa([V(0, 0, 0), V(-0.35, -0.12, 0.02), V(-0.9, -0.26, 0), V(-1.5, -0.33, 0)], 0.065, 24, 10),
  }), [])
  useFrame(() => {
    const u = urS(HS.s, x), ca = HS.ca, rig = 1 - HS.atp
    // Bundinn haus fylgir bindistaðnum. Laus haus fer til baka og spennist.
    const nat = u < 0.5 ? P / 2 - 2 * P * u : THREE.MathUtils.lerp(-P / 2, P / 2, mjuk(0.56, 0.78, u)), los0 = u < 0.5 ? 1 - mjuk(0, 0.03, u) : mjuk(0.5, 0.56, u), nal = u > 0.93 ? mjuk(0.93, 1, u) : 0
    const rs = (((P - 2 * P * u) % P) + P) % P - P / 2
    let off = THREE.MathUtils.lerp(P / 2, nat, ca), los = THREE.MathUtils.lerp(1, los0 * (1 - nal), ca)
    if (rig > 0.01 && ca > 0.5) { off = THREE.MathUtils.lerp(off, u < 0.5 ? nat : rs, rig); los *= 1 - rig }
    const yb = YA - 0.87 - 0.36 * los, liður = -1.12
    motor.current!.position.set(x + off, yb, 0); motor.current!.rotation.z = -0.25 * los
    const dx = off, dy = yb - 0.2 - liður, a = armur.current!.parent as THREE.Group
    a.position.set(x, liður, 0); a.rotation.z = -Math.atan2(dx, dy); a.scale.set(1, Math.hypot(dx, dy), 1)
    m.color.set(LIT.haus).lerp(lita.set(LIT.gripid), (1 - los) * 0.85); m.emissive.copy(m.color)
    // Kirnin: ATP kemur inn, klofnar í ADP og fosfat, fosfatið fer fyrst og svo ADP.
    const A = ade.current!, F = pi.current!, B = motor.current!.position, z = 0.36
    const inn = mjuk(0.45, 0.51, u), ut = mjuk(0.36, 0.44, u), klofid = u < 0.45 ? 1 : mjuk(0.58, 0.66, u), piut = u < 0.45 ? mjuk(0.07, 0.2, u) : 0
    if (u >= 0.45) { A.position.set(B.x - 0.1 + (1 - inn) * 0.9, B.y - 0.02 - (1 - inn) * 1.5, z + (1 - inn) * 0.6); A.scale.setScalar(HS.atp) } else { A.position.set(B.x - 0.1 + ut * 1.3, B.y - 0.02 - ut * 1.5, z + ut * 0.8); A.scale.setScalar(Math.max(0, 1 - mjuk(0.41, 0.445, u))) }
    F.position.set(A.position.x + 0.36 + klofid * 0.1, A.position.y + klofid * 0.05, A.position.z)
    if (u < 0.45) { F.position.set(B.x + 0.36 + piut * 1.4, B.y + 0.03 - piut * 1.3, z + piut * 0.7); F.scale.setScalar(1 - mjuk(0.75, 1, piut)) } else F.scale.setScalar(HS.atp)
    if (ca < 0.95) { const k = 1 - ca; { A.position.lerp(new THREE.Vector3(B.x - 0.1, B.y - 0.02, z), k); F.position.lerp(new THREE.Vector3(B.x + 0.36, B.y + 0.03, z), k); const e = HS.atp; A.scale.setScalar(THREE.MathUtils.lerp(A.scale.x, e, k)); F.scale.setScalar(THREE.MathUtils.lerp(F.scale.x, e, k)) } }
  })
  return (
    <group ref={g}>
      <group ref={motor}><mesh geometry={form.motor} material={m} />{midja && <><Merki position={[0.35, -0.05, 0.3]} hlid={70} flokkur="lina" texti="Mýósínhaus" /></>}</group>
      <group><mesh ref={armur} geometry={form.armur} material={arm} /><mesh geometry={form.lett} material={lett} /></group>
      <mesh geometry={form.s2} material={arm} position={[x, -1.12, 0]} />
      <group ref={ade}>
        <mesh><icosahedronGeometry args={[0.13, 1]} /><meshPhysicalMaterial color={LADEN} emissive={LADEN} emissiveIntensity={0.55} roughness={0.4} /></mesh>
        {[0.17, 0.27].map((d) => <mesh key={d} position={[d, 0, 0]}><sphereGeometry args={[0.065, 16, 12]} /><meshPhysicalMaterial color={LFOS} emissive={LFOS} emissiveIntensity={0.6} roughness={0.4} /></mesh>)}
      </group>
      <mesh ref={pi}><sphereGeometry args={[0.065, 16, 12]} /><meshPhysicalMaterial color="#ff8a3a" emissive="#ff8a3a" emissiveIntensity={0.8} roughness={0.4} /></mesh>
    </group>
  )
}

const NP = 34
export function Haushringur() {
  const perla = useMemo(() => new THREE.SphereGeometry(0.33, 22, 16), []), mA = useMemo(() => efni(LIT.aktin), []), mS = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff3c8', emissive: '#ffd77a', emissiveIntensity: 0, roughness: 0.4 }), []), mT = useMemo(() => efni(LIT.trop), [])
  const trop = useRef<THREE.Group>(null), hali = useRef<THREE.Mesh>(null)
  const stadur = useMemo(() => kula([0, 0, 0], [0.2, 0.07, 0.17], 16, 10), [])
  const form = useMemo(() => {
    const L = 60, t: THREE.Vector3[] = []; for (let i = 0; i <= 80; i++) { const x = -L / 4 + (i / 80) * (L / 2), w = -Math.PI / 2 + 0.16 * Math.sin((x * 2 * Math.PI) / (7 * Q)); t.push(V(x, Math.sin(w) * 0.6, Math.cos(w) * 0.6)) }
    const M: THREE.BufferGeometry[] = []; for (let k = 0; k < 7; k++) { const p: THREE.Vector3[] = []; for (let i = 0; i <= 40; i++) { const x = -9 + (i / 40) * 18, w = (k / 7) * Math.PI * 2 + x * 0.35; p.push(V(x, Math.cos(w) * 0.27, Math.sin(w) * 0.27)) } M.push(pipa(p, 0.15, 90, 10)) }
    return { trop: pipa(t, 0.085, 240, 10), mysin: saman(M), tnt: saman([kula([0, 0, 0], [0.3, 0.13, 0.14], 18, 12)]), tni: kula([0.3, 0.05, 0.05], [0.16, 0.17, 0.16], 18, 12), tnc: kula([0.12, -0.12, 0.2], [0.19, 0.16, 0.17], 20, 14) }
  }, [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = 1 - Math.exp(-dt * 3.2)
    HS.ca += ((HS.mCa ? 1 : 0) - HS.ca) * k; HS.u = urS(HS.s, 0)
    const u = HS.u, opid = HS.ca > 0.9 && HS.mCa
    const h = u < 0.06 ? 0.16 : u < 0.44 ? 0.62 : u < 0.54 ? 0.16 : u < 0.8 ? 0.4 : 0.5
    if (!HS.mAtp) { // Án ATP stoppar hringurinn með hausinn fastan eftir kraftslagið.
      if (u > 0.46 && u < 0.49) HS.atp += (0 - HS.atp) * k; else if (opid) HS.s += dt * h * 2 * P * 0.75; else HS.atp += (0 - HS.atp) * k
    } else {
      HS.atp += (1 - HS.atp) * k
      if (opid && HS.atp > 0.9) { if (HS.mark >= 0) { const m = HS.mark * 2 * P; HS.s = Math.min(m, HS.s + dt * h * 2 * P * 0.8); if (HS.s >= m - 1e-4) HS.mark = -1 } else if (HS.spila) HS.s += dt * h * 2 * P * 0.45 }
    }
    HS.skref = hsSkref(HS.u)
    if (trop.current) { trop.current.position.x = -(HS.s % (7 * Q)); trop.current.rotation.x = -1.3 * mjuk(0.15, 1, HS.ca) }
    mS.emissiveIntensity = 0.75 * HS.ca
    if (hali.current) hali.current.rotation.x = 0
  })
  return (
    <group position={[0, 0.35, 0]}>
      <group position={[0, YA, 0]}>
        <Eintok n={NP * 2} geo={perla} efni={mA} f={(i, o) => { const s = i % 2, j = i >> 1, x = (j - NP / 2 + s * 0.5) * Q - (HS.s % (Q * 13)) + Q * 6.5, w = Math.PI * s + 0.28 * Math.sin(j * 0.483 + s); o.position.set(x, Math.sin(w) * 0.27, Math.cos(w) * 0.27) }} />
        <Eintok n={16} geo={stadur} efni={mS} f={(i, o) => { const x = (i - 8 + 0.5) * P - (HS.s % P) + P; o.position.set(x, -0.33, 0.1) }} />
        <group ref={trop}>
          <mesh geometry={form.trop} material={mT} raycast={() => null} />
          {[-3, -2, -1, 0, 1, 2, 3].map((i) => <group key={i} position={[(i + 0.25) * 7 * Q, -0.66, 0.12]}><mesh geometry={form.tnt} material={mT} /><mesh geometry={form.tni}><meshPhysicalMaterial color="#c98cff" roughness={0.4} clearcoat={0.5} /></mesh><mesh geometry={form.tnc}><meshPhysicalMaterial color="#4fb58c" roughness={0.4} clearcoat={0.5} /></mesh><Katjon /></group>)}
          <Merki position={[0.25 * 7 * Q + 2.9, -0.5, 0.35]} hlid={0} flokkur="daufur" texti="Trópómýósín" />
        </group>
        <Merki position={[-3.4, 0.62, 0]} texti="Aktínþráður" />
      </group>
      {HX.map((x) => <Hausinn key={x} x={x} midja={x === 0} />)}
      <mesh ref={hali} geometry={form.mysin} position={[0, -1.85, 0]} raycast={() => null}><meshPhysicalMaterial color={LIT.mysin} roughness={0.42} clearcoat={0.5} envMapIntensity={0.35} emissive={LIT.mysin} emissiveIntensity={0.06} /></mesh>
      <Merki position={[-3.4, -2.35, 0.3]} texti="Mýósínþráður" />
      {/* ATP og kalsíum á sveimi */}
      <Agnir n={36} litur={LIT.ca} r={0.055} ljos={0.45} f={(i, t, o) => { if (slembi(i, 4) > HS.ca) return false; o.position.set((slembi(i) - 0.5) * 13 + 0.3 * Math.sin(t * 0.7 + i), 1.9 + slembi(i, 1) * 1.1 + 0.15 * Math.cos(t + i), (slembi(i, 2) - 0.4) * 2) }} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <Laust key={i} i={i} />)}
      <Merki position={[4.3, 1.75, 0]} texti="Z-lína þessa megin" flokkur="efni" /><Merki position={[-2.9, 2.3, 0]} texti="M-lína þessa megin" flokkur="efni" />
    </group>
  )
}
function Katjon() { return <Agnir n={2} litur={LIT.ca} r={0.075} ljos={0.9} f={(i, _t, o) => { if (HS.ca < 0.15) return false; const k = 1 - mjuk(0.1, 0.8, HS.ca); o.position.set(0.06 + i * 0.14, -0.2 + k * 1.5, 0.36 + k * 0.7) }} /> }
/** ATP á sveimi í frymi vöðvafrumunnar. */
function Laust({ i }: { i: number }) {
  const g = useRef<THREE.Group>(null), t = useRef(i * 3)
  useFrame((_, dt) => { t.current += dt; const x = ((slembi(i) * 12 + t.current * 0.12) % 12) - 6; g.current!.position.set(x, -0.2 - slembi(i, 1) * 0.7 + 0.12 * Math.sin(t.current * 0.8 + i), 1.1 + slembi(i, 2) * 0.7); g.current!.rotation.set(t.current * 0.4, 0, t.current * 0.5 + i); g.current!.scale.setScalar(HS.atp * Math.min(1, (6 - Math.abs(x)) * 2)) })
  return <group ref={g}><mesh><icosahedronGeometry args={[0.12, 1]} /><meshPhysicalMaterial color={LADEN} emissive={LADEN} emissiveIntensity={0.4} /></mesh>{[0.16, 0.26, 0.36].map((d) => <mesh key={d} position={[d, 0, 0]}><sphereGeometry args={[0.058, 14, 10]} /><meshPhysicalMaterial color={d > 0.3 ? '#ff8a3a' : LFOS} emissive={d > 0.3 ? '#ff8a3a' : LFOS} emissiveIntensity={0.5} /></mesh>)}{i === 2 && <Merki position={[0.2, 0.2, 0]} texti="ATP" flokkur="efni" />}</group>
}
