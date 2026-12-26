import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { glow, LITIR, type Bord } from './kalk-leid'
import { DAGUR, klemma, ORBAR } from './kalk-likan'
import { Fingur, ferill, Kort, Perlur, PerluHopur, Ror } from './KalkSam'

/** D-vítamínið og þarmarnir: forveri D-vítamíns úr lifrinni er dreginn í nýrað þar sem PTH virkjar hann. Þá leggur kalsítríólið af stað í blóðinu og kemur í þarmana 2 dögum seinna (12 sekúndum í leiknum).
 *  Þar myndast kalbindín í þarmaveggnum og kalk úr matnum kemst yfir í blóðið (Gu 961, 962). */
export const HOLF = { x: -0.12, y: 0.12 }
const LEID: [number, number, number][] = [[-0.0, 0.04, 0], [0.12, -0.0, 0], [0.3, -0.06, 0], [0.4, -0.2, 0], [0.38, -0.34, 0], [0.32, -0.46, 0]]
const FERILL = ferill(LEID)
const POR = [-0.34, -0.2, -0.06, 0.08, 0.22, 0.36], GY = -0.5, GR = 0.13, X0 = -0.46, X1 = 0.46
interface Mol { a: boolean; x: number; y: number; p: number; s: number; k: number; kt: number; ost: boolean; z: number }

export function Dvit({ B }: { B: Bord }) {
  const stok = useMemo(() => new Perlur(ORBAR), []), mat = useMemo(() => new Perlur(120), []), mat2 = useMemo(() => new Perlur(24), []), rb = useMemo(() => new Perlur(14), []), kur = useMemo(() => new Perlur(8), [])
  const mol = useMemo(() => Array.from({ length: 130 }, (): Mol => ({ a: false, x: 0, y: 0, p: 0, s: 0, k: 0, kt: 0, ost: false, z: 0 })), []), st = useRef({ naest: 0, t: 0, hv: 0, ostT: -9, flass: 0, sidast: '' })
  const geo = useMemo(() => { const g = new THREE.CylinderGeometry(GR, GR, X1 - X0, 28, 1, true, Math.PI / 2, Math.PI); g.rotateZ(Math.PI / 2); return g }, [])
  const hring = useRef<THREE.Mesh>(null), ostur = useRef<THREE.Group>(null), pdyn = useRef<THREE.Sprite[]>([]), blossi = useRef<THREE.Sprite>(null), fyll = useRef<THREE.MeshStandardMaterial>(null), V = useMemo(() => new THREE.Vector3(), []), pil = useRef<THREE.Group>(null)
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), S = B.S, q = st.current, t = clock.elapsedTime, D = klemma(S.D / 0.9, 0, 1.3), F = S.F, f = B.fingur[2]
    q.t = t; const hratt = S.sek > 1 ? 3.2 : 1
    // Matur og kalk sem streyma í gegnum þarmana.
    q.naest -= dt * (0.5 + 3 * F) * (F > 0 ? 1 : 0.0)
    const nytt = (ost: boolean, kalk: boolean, x = X0 + 0.02, y = GY + (slembi(t * 30, 1) - 0.5) * 0.14) => { const m = mol.find((b) => !b.a); if (m) Object.assign(m, { a: true, x, y, p: kalk ? 1 : 0, s: 0, k: 0, kt: 0, ost, z: (slembi(t * 17, 2) - 0.5) * 0.04 }) }
    if (q.naest < 0 && F > 0) { q.naest = 1; nytt(false, slembi(t * 7, 3) < 0.62); if (slembi(t * 3, 4) < 0.25) nytt(true, false) }
    // Kalk sem seytlar úr veggnum í niðurgangi eða gegnum meltingarvökva (Gu 956).
    q.hv -= dt * (0.8 * S.sek); if (q.hv < 0) { q.hv = 1; nytt(false, true, X0 + 0.1 + 0.6 * slembi(t * 11, 6), GY - 0.1) }
    // Osturinn dettur ofan í þarmana.
    const nu = S.nu === 'ostur'; if (nu && q.sidast !== 'ostur') q.ostT = t; q.sidast = S.nu ?? ''
    if (ostur.current) { const u = t - q.ostT; ostur.current.visible = u < 7; ostur.current.position.set(-0.3 + 0.08 * u, 0.2 - Math.min(0.62, u * 0.9) + 0.02 * Math.sin(u * 4), 0.05); ostur.current.scale.setScalar(Math.max(0, 1 - Math.max(0, u - 3) / 4)); ostur.current.rotation.z = -0.5 + u * 0.8 }
    let n = 0, n2 = 0, nu2 = 0
    for (const b of mol) {
      if (!b.a) continue
      if (b.k === 0) {
        b.x += dt * 0.16 * hratt; if (b.x > X1) { b.a = false; if (nu2 < 30 && b.p) { /* út með hægðum */ } continue }
        b.y += Math.sin(t * 3 + b.x * 20) * dt * 0.01
        const por = POR.findIndex((px) => b.x >= px && b.x - dt * 0.16 * hratt < px)
        if (b.p && por >= 0 && slembi(t * 99 + b.x * 50, 8) < 0.8 * Math.min(1, D) * Math.min(1, 0.4 + 0.3 * F)) { b.k = 1; b.kt = 0; b.s = por }
        if (b.ost) { if (n2 < 24) mat2.setja(n2++, b.x, b.y, b.z, 0.032, '#c98a4a') } else if (n < 120) mat.setja(n++, b.x, b.y, b.z, 0.019, b.p ? LITIR.kalk : '#c4b080')
        if (b.p && b.x > X1 - 0.05) { /* sást sem tap */ }
      } else { // Kalk sem fer yfir í æðina.
        b.kt += dt; const e = Math.min(1, b.kt / 0.7); const y = b.y + ((-0.73) - b.y) * e * e, x = b.x + 0.04 * Math.sin(e * 3.14)
        if (b.kt > 0.7) { b.x += dt * 0.28; if (b.x > 0.52) { b.a = false; continue } if (n < 120) mat.setja(n++, b.x, -0.73, 0.03, 0.019, LITIR.kalk) } else if (n < 120) mat.setja(n++, x, y, b.z, 0.019, LITIR.kalk)
      }
    }
    for (let i = n; i < 120; i++) mat.fela(i); for (let i = n2; i < 24; i++) mat2.fela(i); mat.lok(); mat2.lok()
    for (let i = 0; i < 14; i++) rb.setja(i, ((i / 14 + t * 0.1) % 1) * 1.05 - 0.52, -0.73 + 0.012 * Math.sin(i * 3), 0.035, 0.022, '#c8283a'); rb.lok()
    // Forveri D-vítamíns í lifrinni: sameindirnar bíða á hillu og ein er dregin í einu.
    for (let i = 0; i < ORBAR; i++) {
      const eftir = i < S.orbar, drag = B.dreg && i === S.orbar - 1
      if (!eftir) { stok.fela(i); continue }
      const x = drag ? B.dreg!.x : -0.34 + 0.085 * i, y = drag ? B.dreg!.y : 0.46 + 0.01 * Math.sin(t * 2 + i), s = 0.036 + (drag ? 0.01 : 0) + 0.003 * Math.sin(t * 3 + i * 2)
      stok.setja(i, x, y, drag ? 0.3 : 0.1, s, '#ffe58a')
    }
    stok.lok()
    // Sameindir á leið í þarmana.
    let ki = 0, nu3 = false
    for (const o of B.orbar) {
      const u = (S.t - o.t) / (2 * DAGUR); if (u >= 1 || ki > 6) { if (u >= 1 && u < 1.2) nu3 = true; continue }
      FERILL.getPointAt(klemma(u), V); kur.setja(ki++, V.x, V.y, 0.12, 0.034 + 0.005 * Math.sin(t * 8 + u * 30), '#ffd24a')
      if (ki <= 6) { for (let k = 1; k <= 1; k++) { const w = FERILL.getPointAt(klemma(u - 0.03 * k)); kur.setja(ki++, w.x, w.y, 0.11, 0.022 - 0.006 * k, '#ffc030') } }
    }
    for (let i = ki; i < 8; i++) kur.fela(i); kur.lok(); void nu3
    if (S.atvik.some((a) => a.t === 'dvit')) q.flass = 1
    if (S.atvik.some((a) => a.t === 'orb')) q.hv = Math.min(q.hv, 0.4)
    q.flass = Math.max(0, q.flass - dt * 1.4)
    if (blossi.current) { blossi.current.position.set(0.32, -0.46, 0.12); blossi.current.scale.setScalar(0.1 + 0.8 * q.flass); (blossi.current.material as THREE.SpriteMaterial).opacity = q.flass }
    if (hring.current) { const nær = B.dreg ? mjuk(0.5, 0.12, Math.hypot(B.dreg.x - HOLF.x, B.dreg.y - HOLF.y)) : 0, rn = Math.max(0, (S.t - (B.orbar[B.orbar.length - 1]?.t ?? -9))); const bj = rn < 0.8 ? 1 - rn / 0.8 : 0; hring.current.scale.setScalar(1 + 0.25 * nær + 0.6 * bj + 0.04 * Math.sin(t * 4)); (hring.current.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.7 + 2.2 * nær + 3 * bj }
    pdyn.current.forEach((sp, i) => { if (!sp) return; const g = 0.03 + 0.08 * Math.min(1.2, D); sp.scale.set(g * 2.4, g * 2.4, 1); (sp.material as THREE.SpriteMaterial).opacity = 0.15 + 0.85 * Math.min(1, D) * (0.85 + 0.15 * Math.sin(t * 5 + i)) })
    if (fyll.current) { fyll.current.color.set(S.sek > 1 ? '#8a5a2e' : '#d9b27a'); fyll.current.opacity = S.sek > 1 ? 0.5 : 0.22; fyll.current.emissiveIntensity = 0.1 }
    if (pil.current) { const vis = !B.dreg && S.orbar > 0 && S.t - (B.orbar[B.orbar.length - 1]?.t ?? -9) > 2.5 && B.orbar.length < 1; pil.current.visible = vis; pil.current.children.forEach((c, i) => { const u = ((t * 0.9 + i * 0.33) % 1); c.position.y = 0.4 - u * 0.2; (c as THREE.Mesh).scale.setScalar(0.7 + 0.3 * (1 - u)); ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.7 * Math.sin(u * 3.14) }) }
    void f
  })
  return <group>
    <Kort litur="#ffd24a" a="#4a3a1a" b="#14100a" virkt={B.dreg ? 1 : 0} />
    <mesh position={[-0.12, 0.64, 0]} scale={[0.27, 0.1, 0.1]}><sphereGeometry args={[1, 22, 16]} /><meshStandardMaterial color="#8a2c22" roughness={0.45} emissive="#4a1008" emissiveIntensity={0.3} /></mesh>
    <mesh position={[0.14, 0.62, 0.0]} scale={[0.16, 0.08, 0.09]} rotation={[0, 0, -0.3]}><sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial color="#7a2420" roughness={0.45} /></mesh>
    <mesh position={[-0.12, 0.52, 0.04]}><boxGeometry args={[0.5, 0.012, 0.08]} /><meshStandardMaterial color="#d9b46a" metalness={0.6} roughness={0.35} /></mesh>
    <group position={[HOLF.x, HOLF.y, 0]}>
      <mesh scale={[0.2, 0.15, 0.09]} rotation={[0, 0, 0.3]}><sphereGeometry args={[1, 24, 18]} /><meshStandardMaterial color="#a8483a" roughness={0.4} emissive="#3a0e08" emissiveIntensity={0.3} /></mesh>
      <mesh position={[0.1, -0.03, 0.05]} scale={[0.06, 0.06, 0.05]}><sphereGeometry args={[1, 14, 10]} /><meshStandardMaterial color="#5a1a14" roughness={0.6} /></mesh>
      <mesh ref={hring} position={[0, 0, 0.09]}><torusGeometry args={[0.07, 0.012, 10, 28]} /><meshStandardMaterial color="#ffd24a" emissive="#ffc030" emissiveIntensity={0.8} /></mesh>
    </group>
    <Ror punktar={LEID} r={0.018} litur="#ffd24a" opacity={0.28} emissive={0.4} />
    <group ref={pil} position={[HOLF.x, 0, 0.2]}>{[0, 1, 2].map((i) => <mesh key={i} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.04, 0.05, 3]} /><meshBasicMaterial color="#ffe58a" transparent opacity={0} /></mesh>)}</group>
    <group position={[0, GY, 0]}>
      <mesh geometry={geo}><meshStandardMaterial color="#e6a1ac" roughness={0.55} side={THREE.DoubleSide} emissive="#6a2a38" emissiveIntensity={0.25} /></mesh>
      <mesh position={[0, -0.0, -GR * 0.5]}><planeGeometry args={[X1 - X0, GR * 1.8]} /><meshStandardMaterial ref={fyll} color="#d9b27a" transparent opacity={0.22} depthWrite={false} /></mesh>
      {Array.from({ length: 18 }, (_, i) => <mesh key={i} position={[X0 + 0.04 + i * 0.05, -GR + 0.03, -0.01]}><coneGeometry args={[0.014, 0.065, 8]} /><meshStandardMaterial color="#f2b6bd" roughness={0.5} emissive="#8a3a48" emissiveIntensity={0.25} /></mesh>)}
    </group>
    {POR.map((x, i) => <sprite key={i} ref={(m) => { if (m) pdyn.current[i] = m }} position={[x, GY - GR + 0.01, 0.02]}><spriteMaterial map={glow()} color="#6dff9a" transparent depthWrite={false} blending={THREE.AdditiveBlending} /></sprite>)}
    <Ror punktar={[[-0.5, -0.73, 0.02], [0, -0.73, 0.02], [0.5, -0.73, 0.02]]} r={0.04} litur="#d03048" opacity={0.5} emissive={0.4} />
    <group ref={ostur}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.11, 0.11, 0.07, 3]} /><meshStandardMaterial color="#ffcf3a" roughness={0.4} emissive="#ffa818" emissiveIntensity={0.35} /></mesh>{[[-0.03, 0.03], [0.04, -0.02], [0.0, -0.05]].map(([x, y], i) => <mesh key={i} position={[x, y, 0.036]}><sphereGeometry args={[0.012, 8, 8]} /><meshStandardMaterial color="#d8a020" /></mesh>)}</group>
    <sprite ref={blossi} visible><spriteMaterial map={glow()} color="#9bff9a" transparent depthWrite={false} blending={THREE.AdditiveBlending} opacity={0} /></sprite>
    <PerluHopur P={mat} litur={LITIR.kalk} emissive={2.4} /><PerluHopur P={mat2} litur="#c98a4a" emissive={0.6} /><PerluHopur P={rb} litur="#c8283a" emissive={0.5} geo="diskur" radius={0.5} /><PerluHopur P={stok} litur="#ffe58a" emissive={2.4} /><PerluHopur P={kur} litur="#ffd24a" emissive={3} />
    <Fingur B={B} i={2} litur="#fff0a8" />
  </group>
}
