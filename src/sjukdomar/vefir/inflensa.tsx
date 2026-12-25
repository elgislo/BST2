import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Aedabutur } from '../../hormon/Ahrif'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Jardlag } from './sameiginlegt/jardlag'

/** ko: veirur sem berast að. v: hlutfall sýktra frumna. d: dauðar frumur. o: ónæmisfrumur. b: bólguboð í blóði. mo: mótefni. */
const STIG = [
  { ko: 0, v: 0, d: 0, o: 0.05, b: 0, mo: 0, merki: 'Bifhár sópa slími burt' },
  { ko: 1, v: 0.12, d: 0, o: 0.1, b: 0.1, mo: 0, merki: 'Veiran festist við frumu' },
  { ko: 0, v: 0.72, d: 0.1, o: 0.35, b: 0.55, mo: 0, merki: 'Sýkt fruma smíðar veirur' },
  { ko: 0, v: 0.8, d: 0.5, o: 1, b: 1, mo: 0.15, merki: 'Frumur deyja og losna' },
  { ko: 0, v: 0, d: 0.1, o: 0.7, b: 0.15, mo: 1, merki: 'Mótefni stöðva veiruna' },
]
const NX = 13, NZ = 4, NF = NX * NZ, BX = 0.86, TOPP = 0.35, HAED = 2, BIF = 13, UPP = new THREE.Vector3(0, 1, 0)
const fx = (i: number) => ((i % NX) - (NX - 1) / 2) * BX + (Math.floor(i / NX) % 2) * 0.3, fz = (i: number) => -Math.floor(i / NX) * 0.84
/** Röðin sem frumurnar sýkjast í, frá þeirri fyrstu og út. */
const ROD = (() => { const d = Array.from({ length: NF }, (_, i) => Math.hypot(fx(i) + 0.9, fz(i) * 1.4) + slembi(i, 1) * 2), r = [...d.keys()].sort((a, b) => d[a] - d[b]), u: number[] = []; r.forEach((i, n) => { u[i] = (n + 0.5) / NF }); return u })()
const LITIR = [new THREE.Color('#d88878'), new THREE.Color('#8a4af0'), new THREE.Color('#5c4048')]
/** Þekjan í öndunarveginum. Veiran sýkir frumurnar, þær deyja og ónæmiskerfið svarar. */
export function Thekjan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('sjuk'), bl = useNet('blodfrumur'), KO = useMjukt(a.ko, 1), V = useMjukt(a.v, 0.5), D = useMjukt(a.d, 0.5), O = useMjukt(a.o, 0.6), B = useMjukt(a.b, 0.7), M = useMjukt(a.mo, 0.6)
  const fruma = useMemo(() => new RoundedBoxGeometry(0.82, HAED, 0.8, 5, 0.2), []), bif = useMemo(() => new THREE.CapsuleGeometry(0.022, 0.4, 4, 8).translate(0, 0.2, 0), []), undir = useVef({ a: '#c87a70', b: '#8a4040', tid: 3, hryf: 0.03, gljai: 0.4 }), slim = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c8e4c0', transparent: true, opacity: 0.2, roughness: 0.1, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide }), [])
  const broddar = useMemo(() => mergeGeometries(gull(30).map((v, i) => { const q = new THREE.CapsuleGeometry(i % 4 ? 0.055 : 0.1, 0.2, 4, 8); q.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UPP, v)); return q.translate(v.x * 1.1, v.y * 1.1, v.z * 1.1) })), [])
  const y = useMemo(() => { const c = (x: number, h: number, w: number) => new THREE.CapsuleGeometry(0.028, 0.16, 6, 10).rotateZ(w).translate(x, h, 0); return mergeGeometries([c(0, -0.08, 0), c(-0.06, 0.09, 0.6), c(0.06, 0.09, -0.6)]) }, [])
  const daud = (i: number) => mjuk(ROD[i], ROD[i] + 0.08, D.current * 1.08), sykt = (i: number) => mjuk(ROD[i], ROD[i] + 0.08, V.current * 1.08)
  /** Veira sem berst að, eða ný veira sem losnar úr sýktri frumu og leitar á þá næstu. */
  const veira = (i: number, t: number, o: THREE.Object3D) => {
    const u = (slembi(i, 2) + t * 0.075) % 1; o.rotation.set(t * 0.5 + i, t * 0.4 + i * 2, 0)
    if (i < 16) { if (slembi(i, 3) > KO.current) return false; o.position.set(lerp(-6, -0.9 + (slembi(i, 4) - 0.5) * 2.2, mjuk(0, 0.8, u)), lerp(3.2 - slembi(i, 5), TOPP + 0.25, mjuk(0.1, 0.85, u)), lerp(0.6, -0.3 - slembi(i, 6), u)) }
    else { const j = Math.floor(slembi(i, 7) * NF), k = sykt(j) * (1 - 0.7 * daud(j)); if (k < 0.3 || slembi(i, 8) > k) return false; const x = fx(j) + (slembi(i, 9) - 0.5) * 0.5, m = (slembi(i, 10) - 0.5) * 3.4; o.position.set(x + m * mjuk(0.3, 1, u), TOPP - 0.1 + 1.9 * Math.sin(Math.PI * Math.min(1, u * 0.93 + 0.04)) * (0.5 + 0.5 * slembi(i, 11)), fz(j) + 0.35 * mjuk(0, 0.4, u) + 0.1) }
    o.scale.setScalar(0.15 * Math.min(1, u * 9, (1 - u) * 7))
  }
  return <group position={sima ? [0.1, 1.05, 0] : [0.8, 0.35, 0]} scale={sima ? 0.52 : 0.94} rotation={[0.16, 0, 0]}>
    <Jardlag x0={-6.4} x1={6.4} dypt={3.6} topp={(x, z) => TOPP - HAED + 0.12 + 0.05 * Math.sin(x * 2 + z)} botn={() => -2.25} efni={undir} lykill={() => 1} />
    <Agnir n={NF} litur="#fff" lita={(i, c) => { c.copy(LITIR[0]).lerp(LITIR[1], sykt(i) * 0.85).lerp(LITIR[2], daud(i)) }} f={(i, t, o) => { const d = daud(i), n = (t * 0.05 + slembi(i, 12)) % 1; o.position.set(fx(i), TOPP - HAED / 2 + 0.02 * Math.sin(t + i) + d * lerp(0, 2.4, mjuk(0.2, 1, n)), fz(i)); o.rotation.z = d * (slembi(i, 13) - 0.5) * 2 * n; o.scale.setScalar(lerp(1, 0.75 * mjuk(1, 0.7, n), d)) }}><primitive object={fruma} attach="geometry" /></Agnir>
    <Agnir n={NX} litur="#5a2f6e" ljos={0.05} f={(i, _t, o) => { if (daud(i) > 0.4) return false; o.position.set(fx(i), TOPP - HAED * 0.66, 0.4); o.scale.set(0.22, 0.3, 0.07) }}><sphereGeometry args={[1, 24, 18]} /></Agnir>
    <Agnir n={NF * BIF} litur="#f0c8b8" ljos={0.1} f={(i, t, o) => { const j = Math.floor(i / BIF), k = i % BIF, h = (1 - 0.75 * sykt(j)) * (1 - daud(j)); if (h < 0.08) return false; const x = fx(j) + ((k % 5) - 2) * 0.155, z = fz(j) + (Math.floor(k / 5) - 1) * 0.24, f = t * 5 - x * 1.6; o.position.set(x, TOPP - 0.02, z); o.rotation.set(0.1 * Math.sin(k), 0, -0.5 * (1 - 0.8 * sykt(j)) * Math.sin(f + 0.5 * Math.sin(f))); o.scale.set(1, h, 1) }}><primitive object={bif} attach="geometry" /></Agnir>
    <Jardlag x0={-6.4} x1={6.4} dypt={3.4} topp={(x, z) => TOPP + 0.66 + 0.05 * Math.sin(x * 1.7 + z * 2)} botn={() => TOPP + 0.44} efni={slim} lykill={() => 1} rod={4} />
    <Agnir n={26} litur="#9a8c7a" ljos={0.1} r={0.06} f={(i, t, o) => { const u = (slembi(i, 14) + t * 0.03) % 1; o.position.set(lerp(-6.2, 6.2, u), TOPP + 0.6, -slembi(i, 15) * 2.6); o.scale.setScalar(0.6 + slembi(i, 16)) }} />
    <Agnir n={136} litur="#ffb84a" ljos={0.25} f={veira}><sphereGeometry args={[1, 24, 18]} /></Agnir><Agnir n={136} litur="#ff5a3c" ljos={0.35} f={veira}><primitive object={broddar} attach="geometry" /></Agnir>
    {/* Ónæmisfrumur skríða úr æðinni upp á milli frumnanna */}
    <Agnir n={26} litur="#7f9cf5" ljos={0.12} f={(i, t, o) => { const k = mjuk(slembi(i, 17) * 0.7, slembi(i, 17) * 0.7 + 0.3, O.current); if (k < 0.03) return false; o.position.set(lerp(-5.2, 5, slembi(i, 18)) + 0.12 * Math.sin(t * 0.6 + i), lerp(-2.75, TOPP - 0.4 + 0.5 * slembi(i, 19), k * slembi(i, 20)) + 0.08 * Math.sin(t * 0.9 + i), 0.55 + 0.25 * slembi(i, 21)); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(0.27 * k) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir>
    <Agnir n={120} litur="#ffd23a" ljos={0.95} r={0.045} f={(i, t, o) => { if (slembi(i, 22) > B.current) return false; const u = (slembi(i, 23) + t * 0.09) % 1, x = lerp(-4.6, 4, slembi(i, 24)); if (u < 0.5) o.position.set(x, lerp(-0.9, -2.75, u * 2), 0.6); else o.position.set(x + (u - 0.5) * 9, -2.75 + (slembi(i, 25) - 0.5) * 0.6, 0.55); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }} />
    <Agnir n={90} litur="#a8f0b8" ljos={0.4} f={(i, t, o) => { if (slembi(i, 26) > M.current) return false; o.position.set(lerp(-5.6, 5.6, (slembi(i, 27) + t * 0.008) % 1), TOPP + 0.5 + 1.9 * slembi(i, 28) + 0.1 * Math.sin(t + i), 0.4 - slembi(i, 29) * 2); o.rotation.set(0, 0.6 * Math.sin(t * 0.7 + i), slembi(i, 30) * 6.283 + 0.4 * Math.sin(t * 0.5 + i)) }}><primitive object={y} attach="geometry" /></Agnir>
    <group position={[0, -2.75, 0.2]}><Aedabutur y={0} r={0.45} l={15} korn={20} /></group>
    <Agnir n={8} litur="#e8dcf4" ljos={0.1} f={(i, t, o) => { if (i / 8 > O.current) return false; const u = (i / 8 + t * 0.03) % 1; o.position.set(lerp(-6.5, 6.5, u), -2.75, 0.25); o.rotation.set(t * 0.4, i, 0); o.scale.setScalar(0.34) }}><primitive object={bl.einkirningur} attach="geometry" /></Agnir>
    <Merki position={[-0.9, TOPP + 0.75, 0.3]} hlid={sima ? -60 : 80} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />{!sima && <Merki position={[4.3, -0.7, 0.5]} texti={a.v > 0.6 ? 'Sýkt fruma' : 'Þekjufruma'} flokkur="daufur" />}<Merki position={[-4.3, -2.75, 0.7]} texti={a.b > 0.5 ? 'Boðefni í blóði' : 'Háræð'} flokkur={a.b > 0.5 ? '' : 'daufur'} />
  </group>
}
