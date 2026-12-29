import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { glerefni, mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, pipa, saman, V } from '../sameiginlegt/form'
import { svampefni } from '../sameiginlegt/svampefni'

/** Vaxtarplatan í nærmynd. gh vaxtarhormón 0–1 (0,5 eðlilegt), kyn kynhormón, fgfr galli í viðtaka. H er þykkt plötunnar og L hve mikið hefur bæst við beinið. */
export const PL = { gh: 0.5, kyn: 0, fgfr: 0, H: 1, L: 0, v: 0, merki: [] as number[] }
export const nyPlata = () => Object.assign(PL, { H: 1, L: 0, merki: [] })
const DX = 0.62, NX = 7, NZ = 3, NC = 15, YT = 1.55, HH = 2.75, N = NX * NZ * NC
export function Plata() {
  const F = useMemo(() => {
    const ae: THREE.BufferGeometry[] = []; for (let i = 0; i < NX - 1; i++) { const x = (i - (NX - 2) / 2) * DX, z = 0.985, t = 0.25 * slembi(i); ae.push(pipa([V(x - 0.1, -2.55, z), V(x - 0.1, -2.1, z), V(x - 0.08, -1.62 + t, z), V(x, -1.42 + t, z), V(x + 0.08, -1.62 + t, z), V(x + 0.1, -2.1, z), V(x + 0.1, -2.55, z)], 0.042, 60, 10)) }
    return { fruma: kula([0, 0, 0], 1, 20, 14), kjarni: kula([0, 0, 0], 1, 12, 8), ae: saman(ae), efri: new THREE.BoxGeometry(DX * NX + 0.1, 1.1, DX * NZ + 0.1), nedri: new THREE.BoxGeometry(DX * NX + 0.1, YT + 2.6, DX * NZ + 0.1).translate(0, (YT - 2.6) / 2, 0), hyl: new THREE.BoxGeometry(DX * NX + 0.08, 1, DX * NZ + 0.08), osteo: new THREE.CapsuleGeometry(0.05, 0.06, 6, 12), pinni: new THREE.CylinderGeometry(0.035, 0.035, 0.7, 14).rotateX(Math.PI / 2) }
  }, [])
  const mE = useMemo(() => svampefni(6.6, 0.5), []), mN = useMemo(() => svampefni(6.6, 0.6, DX), []), mG = useMemo(() => glerefni('#8fd0e8', 0.75), []), mF = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.35, transparent: true, opacity: 0.82, depthWrite: true }), []), mK = useMemo(() => efni('#4a2768'), []), mA = useMemo(() => efni('#d02a36'), []), mO = useMemo(() => efni('#f0a03c', { emissiveIntensity: 0.18 }), []), mP = useMemo(() => efni('#dfe6ee', { metalness: 0.8, roughness: 0.25 }), [])
  const s = useRef(0), H = useRef(1), nedri = useRef<THREE.Mesh>(null), hyl = useRef<THREE.Mesh>(null), L0 = useMemo(() => new THREE.Color('#c58fd0'), []), L1 = useMemo(() => new THREE.Color('#e9dff0'), []), L2 = useMemo(() => new THREE.Color('#8f8a94'), [])
  const nd = () => YT - HH * H.current
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); if (PL.kyn) PL.H = Math.max(0, PL.H - dt * 0.075)
    const op = mjuk(0.02, 0.12, PL.H); PL.v = op * (0.12 + 1.76 * PL.gh) * (PL.fgfr ? 0.16 : 1) * (PL.kyn ? 0.6 + 1.1 * mjuk(0.35, 0.8, PL.H) : 1)
    PL.L += PL.v * dt * 0.3; s.current += PL.v * dt * 0.3; const mH = PL.H * (PL.fgfr ? 0.52 : 0.72 + 0.56 * PL.gh); H.current += (mH - H.current) * (1 - Math.exp(-dt * 3))
    mN.userData.u.sS.value = s.current; mN.userData.u.sF.value = nd() - 0.1 + 0.25 * (1 - mjuk(0, 0.15, H.current)); mN.userData.u.sL.value.set(YT - 0.12, 0.9 * (1 - mjuk(0, 0.06, H.current))); hyl.current!.scale.y = Math.max(0.001, HH * H.current); hyl.current!.position.y = YT - (HH * H.current) / 2; hyl.current!.visible = H.current > 0.02
  })
  // Hver fruma færist niður eftir súlunni: flöt og þétt efst, bólgin neðst, svo kalkar hún og deyr.
  const stada = (i: number) => { const c = i % (NX * NZ), k = Math.floor(i / (NX * NZ)), x = c % NX, z = Math.floor(c / NX); return { x: (x - (NX - 1) / 2) * DX, z: (z - (NZ - 1) / 2) * DX, u: ((k + slembi(c) + (s.current * 1.15) / Math.max(0.3, H.current) * 1.9) / NC) % 1, c } }
  const yy = (u: number) => YT - 0.06 - HH * H.current * (0.52 * u + 0.48 * u * u)
  const rod = (u: number): [number, number] => { const b = mjuk(0.42, 0.78, u), d = 1 - mjuk(0.9, 0.99, u); return [(0.17 + 0.075 * b) * d, (0.052 + 0.125 * b) * d] }
  return <group position={[0.75, 0.05, 0]} rotation={[0.1, -0.42, 0]} scale={0.86}>
    <mesh geometry={F.efri} material={mE} position={[0, YT + 0.55, 0]} raycast={() => null} />
    <mesh ref={nedri} geometry={F.nedri} material={mN} position={[0, 0, 0]} raycast={() => null} />
    <Eintok n={N} geo={F.fruma} efni={mF} rod={1} f={(i, o) => { if (H.current < 0.05) return false; const q = stada(i), [a, b] = rod(q.u), h = Math.min(1, H.current * 1.4); if (a < 0.01) return false; o.position.set(q.x + 0.05 * (slembi(i, 2) - 0.5), yy(q.u), q.z); o.rotation.z = 0.25 * (slembi(i, 3) - 0.5) * (1 - q.u); o.scale.set(a, b * h, a) }} lita={(i, c) => { const u = stada(i).u; c.copy(L0).lerp(L1, mjuk(0.4, 0.75, u)).lerp(L2, mjuk(0.82, 0.95, u)) }} />
    <Eintok n={N} geo={F.kjarni} efni={mK} f={(i, o) => { if (H.current < 0.05) return false; const q = stada(i), [a, b] = rod(q.u), h = Math.min(1, H.current * 1.4); if (a < 0.03 || q.u > 0.88) return false; o.position.set(q.x + 0.05 * (slembi(i, 2) - 0.5), yy(q.u), q.z); o.scale.set(a * 0.42, b * 0.62 * h, a * 0.42) }} />
    <mesh ref={hyl} geometry={F.hyl} material={mG} renderOrder={2} raycast={() => null} />
    <group><Aedar geo={F.ae} m={mA} y={() => nd() + 1.2} /></group>
    <Eintok n={54} geo={F.osteo} efni={mO} f={(i, o) => { if (H.current < 0.06) return false; const u = (slembi(i) + s.current * 0.55) % 1, x = (Math.floor(slembi(i, 1) * (NX + 1)) - NX / 2) * DX * 0.999, y = nd() + 0.12 - u * 1.15; o.position.set(Math.max(-2.2, Math.min(2.2, x + (slembi(i, 4) > 0.5 ? 0.1 : -0.1))), y, 0.99); o.rotation.z = slembi(i, 5) * 0.6; o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    <Eintok n={8} geo={F.pinni} efni={mP} f={(i, o) => { const l = PL.merki[i]; if (l === undefined) return false; const y = YT - HH * 1 - 0.35 - (PL.L - l); if (y < -3.1) return false; o.position.set(-1.55 + (i % 4) * 1.03, y, 0.95) }} />
    <Merki position={[-2.25, YT + 0.6, 0.9]} texti="Beinendi" hlid={-44} flokkur="lina" /><Merki position={[2.25, 1.15, 0.9]} texti="Frumur skipta sér" hlid={44} flokkur="lina" breyta={(e) => { e.style.opacity = H.current > 0.35 ? '1' : '0' }} /><Merki position={[2.25, -0.35, 0.9]} texti="Bólgna og kalka" hlid={44} flokkur="lina" breyta={(e) => { e.style.opacity = H.current > 0.6 ? '1' : '0' }} /><Merki position={[2.25, -2.0, 0.9]} texti="Nýtt bein" hlid={44} flokkur="lina" /><Merki position={[2.25, YT - 0.1, 0.9]} texti="Vaxtarlína" hlid={44} flokkur="lina" breyta={(e) => { e.style.opacity = H.current < 0.05 ? '1' : '0' }} />
  </group>
}
function Aedar({ geo, m, y }: { geo: THREE.BufferGeometry; m: THREE.Material; y: () => number }) { const r = useRef<THREE.Mesh>(null); useFrame(() => { r.current!.position.y = Math.min(1.2, y()); r.current!.visible = PL.H > 0.05 }); return <mesh ref={r} geometry={geo} material={m} raycast={() => null} /> }
