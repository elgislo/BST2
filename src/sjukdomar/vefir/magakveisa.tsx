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

/** ve: magn veiru. de: hlutfall frumna sem losna. le: hve þéttu tengin eru lek. h: hæð totunnar. ut: vatn sem fer öfuga leið. ka: magakrampi. sy: sykur og salt úr drykk. */
const STIG = [
  { ve: 0, de: 0, le: 0, h: 1, ut: 0, ka: 0, sy: 0, merki: 'Vatn fer inn í blóðið', magi: 'Maginn er rólegur' },
  { ve: 0.14, de: 0, le: 0, h: 1, ut: 0.04, ka: 0, sy: 0, merki: 'Fáeinar veirur', magi: 'Maginn er rólegur' },
  { ve: 0.65, de: 0.12, le: 0.3, h: 0.93, ut: 0.3, ka: 0.15, sy: 0, merki: 'Veiran fjölgar sér', magi: 'Ógleði' },
  { ve: 1, de: 0.4, le: 1, h: 0.74, ut: 0.85, ka: 1, sy: 0, merki: 'Vatn lekur út í þarminn', magi: 'Uppköst' },
  { ve: 0.16, de: 0.03, le: 0.08, h: 0.95, ut: 0.08, ka: 0, sy: 0, merki: 'Nýjar frumur loka gatinu', magi: 'Maginn er rólegur' },
  { ve: 0.8, de: 0.32, le: 0.85, h: 0.78, ut: 0.45, ka: 0.3, sy: 1, merki: 'Sykur og salt draga vatn inn', magi: 'Minni krampi' },
]
const B = 0.98, NED = -2.75, TOP = 1.05, NC = 34
/** Miðlína þekjunnar: upp vinstra megin, yfir toppinn og niður hægra megin. u er 0 til 1. Skilar stað og stefnu út. */
const LIN = { x: 0, y: 0, w: 0 }
const lina = (u: number, h: number) => {
  const bein = (TOP - NED) * h, bogi = Math.PI * B, d = u * (2 * bein + bogi)
  if (d < bein) { LIN.x = -B; LIN.y = NED + d; LIN.w = Math.PI } else if (d < bein + bogi) { const w = Math.PI - (d - bein) / B; LIN.x = Math.cos(w) * B; LIN.y = NED + bein + Math.sin(w) * B; LIN.w = w } else { LIN.x = B; LIN.y = NED + bein - (d - bein - bogi); LIN.w = 0 }
  return LIN
}
export function Totan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), VE = useMjukt(a.ve, 0.7), DE = useMjukt(a.de, a.de < 0.1 ? 2.5 : 0.6), LE = useMjukt(a.le, 0.7), H = useMjukt(a.h, 0.6), UT = useMjukt(a.ut, 0.8), KA = useMjukt(a.ka, 1), SY = useMjukt(a.sy, 0.8), kjot = useRef<THREE.Mesh>(null), lykkja = useRef<THREE.Mesh>(null), magi = useRef<THREE.Mesh>(null)
  const fr = useVef({ a: '#eaa08e', b: '#c06a5c', tid: 4, hryf: 0.01, gljai: 0.6 }), vefur = useVef({ a: '#b8605e', b: '#7a343c', tid: 2.4, hryf: 0.015, gljai: 0.3 }), aed = useVef({ a: '#c83038', b: '#8a1620', tid: 4, hryf: 0.008, gljai: 0.7 }), korn = useVef({ a: '#ff5a50', b: '#c0282c', tid: 3, hryf: 0.01, gljai: 0.6 }), mv = useVef({ a: '#d98a7c', b: '#a04e4c', tid: 2, hryf: 0.012, gljai: 0.6 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { kj: m('#6a3f9a'), har: m('#f0c0a4'), tengi: m('#ffd24a', { emissive: '#a07010', emissiveIntensity: 0.4 }), veira: m('#6fd06a', { emissive: '#1c6a24', emissiveIntensity: 0.4 }), innih: m('#a8b04a', { roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0.85 }) } }, [])
  const G = useMemo(() => {
    const k = new THREE.Shape(); k.moveTo(-B + 0.3, NED - 0.35); k.lineTo(-B + 0.3, TOP); k.absarc(0, TOP, B - 0.3, Math.PI, 0, true); k.lineTo(B - 0.3, NED - 0.35); k.closePath()
    const m = new THREE.Shape(); m.moveTo(-0.32, 1.35); m.bezierCurveTo(-0.3, 0.9, -0.42, 0.75, -0.55, 0.45); m.bezierCurveTo(-0.72, -0.1, -0.5, -0.55, 0.05, -0.75); m.bezierCurveTo(0.45, -0.88, 0.8, -0.8, 1.05, -0.62); m.lineTo(1.12, -0.95); m.bezierCurveTo(0.75, -1.25, 0.2, -1.3, -0.3, -1.12); m.bezierCurveTo(-1.05, -0.85, -1.3, -0.1, -1.12, 0.65)
    m.bezierCurveTo(-1.02, 1.15, -0.8, 1.25, -0.62, 0.95); m.bezierCurveTo(-0.58, 1.05, -0.58, 1.2, -0.58, 1.35); m.closePath()
    return { kubb: new RoundedBoxGeometry(0.29, 0.62, 0.5, 5, 0.11), kula: new THREE.SphereGeometry(1, 24, 18), har: new THREE.CapsuleGeometry(0.014, 0.1, 3, 6), tengi: new THREE.SphereGeometry(0.048, 14, 10), kjot: new THREE.ExtrudeGeometry(k, { depth: 0.9, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.05, bevelSegments: 4, curveSegments: 40 }).translate(0, 0, -1.1), lykkja: new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.33, NED - 0.4], [-0.36, -1], [-0.33, 0.6], [0, 1.4], [0.33, 0.6], [0.36, -1], [0.33, NED - 0.4]].map(([x, y]) => new THREE.Vector3(x, y, -0.13))), 120, 0.13, 18), magi: new THREE.ExtrudeGeometry(m, { depth: 0.55, bevelEnabled: true, bevelSize: 0.12, bevelThickness: 0.18, bevelSegments: 8, curveSegments: 40 }).translate(0, 0, -0.3), veira: mergeGeometries([new THREE.IcosahedronGeometry(0.85, 2).toNonIndexed(), ...gull(18).map((v) => new THREE.SphereGeometry(0.26, 8, 6).translate(v.x * 0.85, v.y * 0.85, v.z * 0.85).toNonIndexed())]) }
  }, [])
  useFrame(({ clock }) => { const h = H.current, t = clock.elapsedTime; for (const m of [kjot.current, lykkja.current]) if (m) { m.scale.y = h; m.position.y = NED * (1 - h) } if (magi.current) { const k = KA.current * Math.max(0, Math.sin(t * 2.6)) ** 3; magi.current.scale.set(1 - 0.16 * k, 1 - 0.1 * k, 1 - 0.1 * k); magi.current.position.y = 0.06 * k } })
  const u_ = (i: number) => (i + 0.5) / NC, dauf = (i: number) => slembi(i, 1) < DE.current
  /** Setur hlut í fjarlægð d út frá þekjunni. */
  const vid = (u: number, d: number, z: number, o: THREE.Object3D) => { const l = lina(u, H.current); o.position.set(l.x + Math.cos(l.w) * d, l.y + Math.sin(l.w) * d, z); o.rotation.z = l.w - Math.PI / 2 }
  /** Vatnsdropi. Inn um frumurnar þegar allt er heilt en út á milli þeirra í veikindum. */
  const vatn = (i: number, t: number, o: THREE.Object3D) => { const ut = slembi(i, 2) < UT.current, u = (slembi(i, 3) + t * (ut ? 0.13 : 0.09)) % 1, j = Math.floor(slembi(i, 4) * (NC - 2)) + 1; vid(ut ? j / NC : u_(j), ut ? lerp(-0.75, 1.25, u) : lerp(1.2, -0.72, u), 0.34, o); if (ut) o.position.y -= 0.35 * u * u; o.scale.setScalar(0.062 * Math.min(1, u * 8, (1 - u) * 6)) }
  const staerd = sima ? 0.66 : 1.05
  return <group position={sima ? [-0.6, 0.95, 0] : [0.55, 0.35, 0]} scale={staerd} rotation={[0.04, 0.1, 0]}>
    <mesh ref={kjot} geometry={G.kjot} material={vefur} raycast={() => null} /><mesh ref={lykkja} geometry={G.lykkja} material={aed} raycast={() => null} />
    <Eintok n={16} geo={bf.raudkorn_ein} efni={korn} f={(i, o, t) => { const u = (i / 16 + t * 0.06) % 1, x = lerp(-0.35, 0.35, mjuk(0.38, 0.62, u)), y = u < 0.5 ? lerp(NED, 1.2, mjuk(0, 1, u * 2)) : lerp(1.2, NED, mjuk(0, 1, u * 2 - 1)); o.position.set(x, NED + (y - NED) * H.current, 0.02); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.085) }} />
    {/* Þekjan. Sumar frumur losna og fljóta burt. */}
    <Eintok n={NC * 2} geo={G.kubb} efni={fr} f={(i, o, t) => { const j = i % NC, bak = i >= NC; if (bak) { vid(u_(j), 0, -0.62, o); return } if (DE.current > 0.01 && dauf(j)) { const u = (slembi(j, 5) + t * 0.05) % 1; vid(u_(j), 0.3 + 1.1 * u, 0.2, o); o.position.y -= 0.7 * u * u; o.rotation.z += u * 3; o.scale.setScalar(0.72 * Math.min(1, (1 - u) * 5)); return } vid(u_(j), 0, 0, o); o.scale.set(H.current * 0.25 + 0.75, 1 - 0.12 * LE.current * slembi(j, 6), 1) }} />
    <Eintok n={NC} geo={G.kula} efni={e.kj} f={(j, o) => { if (dauf(j)) return false; vid(u_(j), -0.12, 0.2, o); o.scale.set(0.075, 0.11, 0.09) }} />
    <Eintok n={NC * 6} geo={G.har} efni={e.har} f={(i, o) => { const j = Math.floor(i / 6); if (dauf(j) || slembi(i, 7) < 0.4 * LE.current) return false; vid((j + (0.6 + (i % 6)) / 6.2) / NC, 0.36, 0.12, o) }} />
    {/* Þéttu tengin á milli frumna */}
    <Eintok n={NC - 1} geo={G.tengi} efni={e.tengi} f={(j, o, t) => { if (slembi(j, 8) < LE.current * 0.85 || dauf(j) || dauf(j + 1)) return false; vid((j + 1) / NC, 0.2, 0.24, o); o.scale.setScalar(1 + 0.06 * Math.sin(t * 2 + j)) }} />
    <Agnir n={150} litur="#5ac8ff" ljos={0.6} f={(i, t, o) => vatn(i, t, o)}><sphereGeometry args={[1, 14, 10]} /></Agnir>
    <Agnir n={50} litur="#ffffff" ljos={0.35} f={(i, t, o) => { if (slembi(i, 9) > SY.current) return false; const u = (slembi(i, 10) + t * 0.1) % 1; vid(u_(Math.floor(slembi(i, 11) * NC)), lerp(1.3, -0.72, u), 0.36, o); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.07 * Math.min(1, u * 8, (1 - u) * 6)) }}><boxGeometry args={[1, 1, 1]} /></Agnir>
    <Eintok n={70} geo={G.veira} efni={e.veira} f={(i, o, t) => { if (slembi(i, 12) > VE.current) return false; const inni = i % 3 === 0 && VE.current > 0.3, u = (slembi(i, 13) + t * 0.05) % 1, j = Math.floor(slembi(i, 14) * NC); if (inni) { vid(u_(j), 0.12 + 0.12 * slembi(i, 15), 0.27, o); o.scale.setScalar(0.05) } else { vid(slembi(i, 14), 0.48 + 0.75 * slembi(i, 15) + 0.12 * Math.sin(t * 0.7 + i), 0.1 + 0.3 * slembi(i, 16), o); o.scale.setScalar(0.068) } o.rotation.set(t * 0.4 + i, u * 6, 0) }} />
    <Merki position={sima ? [0, 2.75, 0.3] : [-B - 0.35, TOP * a.h + 0.2, 0.3]} hlid={sima ? 0 : -110} texti={a.merki} flokkur={sima ? (stig || s ? 'fremst' : '') : `lina ${stig || s ? 'fremst' : ''}`} />
    {!sima && <><Merki position={[0, -2.2, 0.3]} texti="Æð í totunni" flokkur="daufur" /><Merki position={[B + 0.15, -1.5, 0.3]} hlid={70} texti={a.le > 0.5 ? 'Lek tengi' : 'Þétt tengi'} flokkur="lina" /></>}
    {/* Maginn */}
    <group position={sima ? [2.75, 0.3, 0] : [3.35, 0.15, 0]} scale={sima ? 0.78 : 0.95}>
      <mesh ref={magi} geometry={G.magi} material={mv} raycast={() => null} />
      <Agnir n={36} litur="#b8c050" ljos={0.2} f={(i, t, o) => { if (slembi(i, 17) > KA.current * 1.05 || KA.current < 0.4) return false; const u = (slembi(i, 18) * 0.4 + t * 0.41) % 1; o.position.set(-0.45 + (slembi(i, 19) - 0.5) * 0.2, lerp(0.4, 2.1, u), 0.42); o.scale.setScalar(0.07 * Math.min(1, u * 6, (1 - u) * 5)) }}><sphereGeometry args={[1, 12, 9]} /></Agnir>
      <Merki position={[0, sima ? -1.65 : -1.6, 0.3]} texti={a.magi} flokkur={a.ka > 0.1 ? 'fremst' : 'daufur'} />
    </group>
  </group>
}
