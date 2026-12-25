import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useTexture } from '@react-three/drei'
import * as THREE from 'three'
import { Blodrur, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ra, bl, le og ny: bakteríur í þvagrás, blöðru, þvagleiðara og nýra. fe: fastar við þekjuna. da: daufkyrningar. bo: bólga í blöðru. ig: ígerðir. */
const STIG = [
  { ra: 0.5, bl: 0, le: 0, ny: 0, fe: 0, da: 0.04, bo: 0, ig: 0, merki: 'Þvagið skolar þeim út' },
  { ra: 1, bl: 0.2, le: 0, ny: 0, fe: 0.45, da: 0.1, bo: 0.1, ig: 0, merki: 'Bakteríur ná festu' },
  { ra: 1, bl: 1, le: 0, ny: 0, fe: 1, da: 0.8, bo: 1, ig: 0, merki: 'Blöðrubólga' },
  { ra: 1, bl: 1, le: 1, ny: 0.3, fe: 1, da: 0.9, bo: 1, ig: 0.1, merki: 'Upp þvagleiðarann' },
  { ra: 1, bl: 1, le: 1, ny: 1, fe: 1, da: 1, bo: 1, ig: 1, merki: 'Ígerðir í nýranu' },
]
const v3 = (p: P3) => new THREE.Vector3(...p), BLA: P3 = [-0.95, -1.62, 0], KN = 0.54, NP: P3 = [-2.05, 1.95, 0]
const LEID = new THREE.CatmullRomCurve3(([[-1.72, 1.82, 0.02], [-1.42, 1.45, 0], [-1.25, 0.9, 0], [-1.3, 0.1, 0.02], [-1.55, -0.6, 0], [-1.62, -1.02, -0.05], [-1.42, -1.2, 0]] as P3[]).map(v3), false, 'centripetal')
/** Ígerðir í berki og merg nýrans, í hnitum nýrans. */
const IG = Array.from({ length: 17 }, (_, i) => { const w = lerp(1.9, 4.5, (i + 0.5) / 17), r = lerp(0.62, 0.9, slembi(i, 1)); return [-0.65 + Math.cos(w) * 1.95 * r, Math.sin(w) * 2.95 * r, 0.1, 0.12 + 0.13 * slembi(i, 2)] as const })
const X0 = 1, X1 = 5.2, YF = -0.35
/** Þvagfærin vinstra megin og slímhúð blöðrunnar í stækkun hægra megin. */
export function Uppleid({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('nyra'), sj = useNet('sjuk'), [lit, vig] = useTexture(['./myndir/nyra-litur.webp', './myndir/nyra-vigur.webp'])
  const RA = useMjukt(a.ra, 0.9), BL = useMjukt(a.bl, 0.7), LE = useMjukt(a.le, 0.7), NY = useMjukt(a.ny, 0.6), FE = useMjukt(a.fe, 0.7), DA = useMjukt(a.da, 0.6), BO = useMjukt(a.bo, 0.6), IGE = useMjukt(a.ig, 0.5), skol = useRef(0)
  const nyra = useMemo(() => { lit.colorSpace = THREE.SRGBColorSpace; for (const t of [lit, vig]) { t.flipY = false; t.anisotropy = 8; t.needsUpdate = true } return new THREE.MeshPhysicalMaterial({ map: lit, color: '#cdb9b2', normalMap: vig, normalScale: new THREE.Vector2(0.8, -0.8), roughness: 0.55, clearcoat: 0.35, envMapIntensity: 0.3 }) }, [lit, vig])
  const bak = useVef({ a: '#8e3a30', b: '#5a201c', tid: 3, hryf: 0.01, gljai: 0.5 }), veggur = useVef({ a: '#e0a592', b: '#a8604f', tid: 4, hryf: 0.04, gljai: 0.5, tvihlida: true }), rorid = useVef({ a: '#e8b898', b: '#b47a60', tid: 4, hryf: 0.02, gljai: 0.6 }), gulur = useVef({ a: '#f4e08a', b: '#c8a83a', tid: 7, hryf: 0.05, gljai: 0.7 }), thekja = useVef({ a: '#f2b6a2', b: '#c47a68', tid: 4, hryf: 0.03, gljai: 0.6 }), djup = useVef({ a: '#cf8276', b: '#8a4040', tid: 3, hryf: 0.04, gljai: 0.3 }), daufk = useVef({ a: '#f6ecc8', b: '#cbb27a', tid: 6, hryf: 0.05, gljai: 0.5 })
  const thvag = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0cc3a', transparent: true, opacity: 0.5, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), []), aed = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8504a', transparent: true, opacity: 0.45, roughness: 0.3, clearcoat: 0.6, depthWrite: false }), [])
  const M = useMemo(() => {
    const pr = Array.from({ length: 41 }, (_, i) => { const w = lerp(-Math.PI / 2 + 0.17, Math.PI / 2, i / 40); return new THREE.Vector2(Math.cos(w) * 1.08, Math.sin(w) * 0.88) }), ut = pr.map((p) => new THREE.Vector2(p.x * 1.13, p.y * 1.16)), hal = [new THREE.Vector2(0.13, -1.75), new THREE.Vector2(0.13, -1.02)], ytr = [new THREE.Vector2(0.27, -1.1), new THREE.Vector2(0.27, -1.75)], lina = [...hal, ...pr, ...ut.slice().reverse(), ...ytr]
    return { veggur: new THREE.LatheGeometry(lina, 72, Math.PI / 2, Math.PI), flotur: new THREE.ShapeGeometry(new THREE.Shape(lina)), vokvi: new THREE.LatheGeometry(pr.map((p) => new THREE.Vector2(Math.max(0, p.x * 0.985), Math.min(p.y, 0.42))), 60), leid: new THREE.TubeGeometry(LEID, 90, 0.1, 18) }
  }, [])
  const rautt = useMemo(() => [new THREE.Color('#e0a592'), new THREE.Color('#e0483e')], []), taert = useMemo(() => [new THREE.Color('#f0cc3a'), new THREE.Color('#e8dca0')], [])
  useFrame(({ clock }) => { skol.current = clock.elapsedTime; veggur.color.copy(rautt[0]).lerp(rautt[1], BO.current * 0.75); thekja.color.set('#f2b6a2').lerp(rautt[1], BO.current * 0.4); thvag.color.copy(taert[0]).lerp(taert[1], DA.current); thvag.opacity = lerp(0.5, 0.72, DA.current) })
  const bakt = <primitive object={sj.bakt} attach="geometry" />
  return <group position={sima ? [0.05, 0.9, 0] : [0.3, 0.32, 0]} scale={sima ? 0.47 : 0.89}>
    <group position={sima ? [-0.55, 0, 0] : [0, 0, 0]}>
      <group position={NP} scale={KN}>
        <mesh geometry={g.snid} material={nyra} raycast={() => null} /><mesh geometry={g.bak} material={bak} raycast={() => null} />
        {IG.map(([x, y, z, r], i) => <Igerd key={i} p={[x, y, z]} f={() => r * mjuk(slembi(i, 3) * 0.7, slembi(i, 3) * 0.7 + 0.3, IGE.current)} e={gulur} />)}
        <Agnir n={46} litur="#8fe05a" ljos={0.45} f={(i, t, o) => { if (slembi(i, 4) > NY.current) return false; const q = IG[i % IG.length], u = 0.8 * slembi(i, 5); o.position.set(lerp(q[0], 0.3, u) + 0.1 * Math.sin(t + i), lerp(q[1], -0.15, u) + 0.1 * Math.cos(t * 0.8 + i), 0.22); o.rotation.set(0, 0, i + 0.4 * Math.sin(t + i)); o.scale.setScalar(0.13) }}>{bakt}</Agnir>
      </group>
      <mesh geometry={M.leid} material={rorid} raycast={() => null} />
      <group position={BLA}><mesh geometry={M.veggur} material={veggur} raycast={() => null} /><mesh geometry={M.flotur} material={veggur} raycast={() => null} /><mesh geometry={M.flotur} material={veggur} scale={[-1, 1, 1]} raycast={() => null} /><mesh geometry={M.vokvi} material={thvag} scale={[1, 1, 0.75]} renderOrder={3} raycast={() => null} /></group>
      {/* Bakteríur á leið upp. Í heilbrigðum þvagfærum skolast þær niður aftur. */}
      <Agnir n={22} litur="#8fe05a" ljos={0.45} f={(i, t, o) => { if (slembi(i, 6) > RA.current) return false; const u = (slembi(i, 7) + t * 0.1) % 1, tapar = BL.current < 0.1, h = tapar ? (u < 0.6 ? (u / 0.6) * 0.7 : 0.7 - (u - 0.6) * 2.6) : u; o.position.set(BLA[0] + (slembi(i, 8) - 0.5) * 0.16, BLA[1] + lerp(-1.95, -0.75, h), 0.14); o.rotation.set(0, 0, 1.4 + 0.3 * Math.sin(t * 2 + i)); o.scale.setScalar(0.085 * Math.min(1, u * 9, (1 - u) * 9)) }}>{bakt}</Agnir>
      <Agnir n={70} litur="#8fe05a" ljos={0.45} f={(i, t, o) => { if (slembi(i, 9) > BL.current) return false; const w = slembi(i, 10) * 6.283, r = Math.sqrt(slembi(i, 11)); o.position.set(BLA[0] + Math.cos(w) * r * 0.92 + 0.05 * Math.sin(t * 0.7 + i), BLA[1] + Math.max(-0.7, Math.min(0.36, Math.sin(w) * r * 0.75)) + 0.04 * Math.cos(t + i), 0.55 * (1 - r) + 0.15); o.rotation.set(0, 0, i + 0.5 * Math.sin(t * 0.6 + i)); o.scale.setScalar(0.09) }}>{bakt}</Agnir>
      <Agnir n={30} litur="#a8f06a" ljos={0.7} f={(i, t, o) => { if (slembi(i, 12) > LE.current) return false; const u = (slembi(i, 13) + t * 0.05) % 1; LEID.getPointAt(1 - u, o.position); o.position.z += 0.13; o.position.x += (slembi(i, 14) - 0.5) * 0.12; o.rotation.set(0, 0, 1.4 + 0.3 * Math.sin(t * 2 + i)); o.scale.setScalar(0.085 * Math.min(1, u * 9, (1 - u) * 9)) }}>{bakt}</Agnir>
      <Merki position={[NP[0] - 0.75, NP[1] + (sima ? 1.75 : 1.35), 0.2]} hlid={sima ? 0 : 0} texti={a.ig > 0.5 ? a.merki : 'Nýra'} flokkur={a.ig > 0.5 ? 'fremst' : 'daufur'} />
      <Merki position={[-1.28, 0.35, 0.15]} hlid={sima ? 0 : 40} texti={stig === 3 ? a.merki : 'Þvagleiðari'} flokkur={`${sima ? '' : 'lina '}${stig === 3 ? 'fremst' : 'daufur'}`} />
      <Merki position={[BLA[0] - (sima ? 0 : 1.15), BLA[1] + (sima ? -0.1 : -0.35), 0.8]} hlid={sima ? 0 : -30} texti={stig === 2 || (s === 1 && stig === 1) ? a.merki : 'Þvagblaðra'} flokkur={`${sima ? '' : 'lina '}${stig === 2 || (s === 1 && stig === 1) ? 'fremst' : 'daufur'}`} />
    </group>
    {/* Slímhúð blöðrunnar í stækkun */}
    <group position={sima ? [-0.55, 0.2, 0.3] : [0.15, 0.1, 0.3]}>
      <mesh position={[(X0 + X1) / 2, YF - 1.72, -0.6]} material={djup} raycast={() => null}><boxGeometry args={[X1 - X0, 1.5, 1.1, 1, 1, 1]} /></mesh>
      <mesh position={[(X0 + X1) / 2, YF - 1.95, 0]} rotation={[0, 0, Math.PI / 2]} material={aed} raycast={() => null}><cylinderGeometry args={[0.24, 0.24, X1 - X0 + 0.06, 28]} /></mesh>
      <Blodrur n={66} e={thekja} f={(i, t, o) => { const r = i < 18 ? 0 : i < 42 ? 1 : 2, k = i - [0, 18, 42][r], n = [6, 8, 8][r], z = Math.floor(k / n), b = (X1 - X0) / n, laus = r === 0 && z < 2 ? mjuk(0.55, 1, BO.current) * (slembi(i, 15) < 0.4 ? 1 : 0) : 0; o.position.set(X0 + b * ((k % n) + 0.5 + (z % 2 ? 0.12 : -0.12)), YF - [0.22, 0.6, 0.9][r] + laus * (0.5 + 0.1 * Math.sin(t + i)), -0.05 - z * 0.42); o.rotation.set(0, 0, laus * (slembi(i, 16) - 0.5)); o.scale.set((b / 0.48) * (1.04 - 0.3 * laus), [1.05, 0.85, 0.75][r] * (1 + 0.15 * BO.current), 1.1) }} />
      <Agnir n={22} litur="#6a3f9a" ljos={0.05} f={(i, _t, o) => { const r = i < 6 ? 0 : i < 14 ? 1 : 2, k = i - [0, 6, 14][r], n = [6, 8, 8][r], b = (X1 - X0) / n; if (r === 0 && BO.current > 0.7 && slembi(i, 15) < 0.4) return false; o.position.set(X0 + b * (k + 0.38), YF - [0.24, 0.6, 0.9][r], 0.17); o.scale.set(1.3, 0.8, 0.6) }}><sphereGeometry args={[0.1, 16, 12]} /></Agnir>
      {/* Fastar bakteríur með festiþræði */}
      <Agnir n={26} litur="#8fe05a" ljos={0.35} f={(i, t, o) => { if (slembi(i, 17) > FE.current) return false; o.position.set(X0 + 0.15 + (X1 - X0 - 0.3) * slembi(i, 18) + 0.03 * Math.sin(t * 1.5 + i), YF + 0.23 + 0.03 * Math.sin(t * 2 + i) + 0.26 * (i % 3 === 0 ? 1 : 0), 0.05 - 0.6 * slembi(i, 19)); o.rotation.set(0, 0.5 * Math.sin(i), 0.35 * Math.sin(t + i)); o.scale.setScalar(0.2) }}>{bakt}</Agnir>
      <Agnir n={26 * 4} litur="#d8ffb0" ljos={0.4} f={(i, t, o) => { const j = i >> 2; if (slembi(j, 17) > FE.current || j % 3 === 0) return false; o.position.set(X0 + 0.15 + (X1 - X0 - 0.3) * slembi(j, 18) + ((i % 4) - 1.5) * 0.08 + 0.02 * Math.sin(t * 1.5 + j), YF + 0.09, 0.05 - 0.6 * slembi(j, 19)); o.rotation.z = ((i % 4) - 1.5) * 0.25 }}><cylinderGeometry args={[0.012, 0.012, 0.2, 6]} /></Agnir>
      {/* Lausar bakteríur berast með þvaginu */}
      <Agnir n={16} litur="#8fe05a" ljos={0.35} f={(i, t, o) => { const u = (slembi(i, 20) + t * 0.09) % 1; o.position.set(lerp(X0, X1, u), YF + 0.6 + 0.9 * slembi(i, 21) + 0.08 * Math.sin(t + i), 0); o.rotation.set(0, 0, t * 0.5 + i); o.scale.setScalar(0.17 * Math.min(1, u * 8, (1 - u) * 8)) }}>{bakt}</Agnir>
      <Agnir n={60} litur="#ffd93a" ljos={0.5} r={0.035} f={(i, t, o) => { const u = (slembi(i, 22) + t * 0.12) % 1; o.position.set(lerp(X0, X1, u), YF + 0.35 + 1.4 * slembi(i, 23), -0.2 + 0.3 * slembi(i, 24)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
      {/* Daufkyrningar úr æðinni, í gegnum þekjuna og út í þvagið */}
      <Blodrur n={17} e={daufk} f={(i, t, o) => dauf(i, t, o, DA.current)} />
      <Agnir n={17 * 3} litur="#5a2f8a" ljos={0.05} f={(i, t, o) => { dauf(i % 17, t, o, DA.current); const k = o.scale.x, j = Math.floor(i / 17); if (k < 0.1) return false; o.position.x += (j - 1) * 0.085 * k; o.position.y += (j === 1 ? 0.05 : -0.03) * k; o.position.z += 0.19 * k; o.scale.setScalar(k) }}><sphereGeometry args={[0.07, 14, 10]} /></Agnir>
      <Merki position={[(X0 + X1) / 2, YF + (sima ? 1.15 : 2.1), 0.2]} texti={stig < 2 && !(s === 1 && stig === 1) ? a.merki : 'Gröftur í þvagi'} flokkur={stig || s ? 'fremst' : ''} /><Merki position={[(X0 + X1) / 2 + 0.6, YF - 2.4, 0.4]} texti="Slímhúð blöðrunnar" flokkur="daufur" />
      {!sima && a.da > 0.5 && <Merki position={[X1 - 0.5, YF - 1.35, 0.4]} hlid={-40} texti="Daufkyrningar" flokkur="lina" />}
    </group>
  </group>
}
function dauf(i: number, t: number, o: THREE.Object3D, d: number) {
  const k = slembi(i, 25) < d ? 1 : 0, u = (slembi(i, 26) + t * 0.035) % 1, x = X0 + 0.35 + (X1 - X0 - 0.7) * slembi(i, 27)
  o.position.set(x + 0.12 * Math.sin(u * 12 + i), lerp(YF - 1.9, YF + 1.3, u), 0.28); o.scale.setScalar(Math.max(0.001, k * 0.85 * Math.min(1, u * 8, (1 - u) * 8)))
}
function Igerd({ p, f, e }: { p: P3; f: () => number; e: THREE.Material }) {
  const m = useRef<THREE.Mesh>(null)
  useFrame(() => { const k = Math.max(0.001, f()); m.current?.scale.set(k, k, k * 0.6) })
  return <mesh ref={m} position={p} material={e} raycast={() => null}><sphereGeometry args={[1, 28, 20]} /></mesh>
}
