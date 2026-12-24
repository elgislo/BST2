import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { Kjarni, OpinFruma, type P3, lerp, Skurdur } from './sameiginlegt/grunnur'

const LI = '#ff7ab8', NA = '#6fb7ff', IP = '#ffc24a', INO = '#8fe08a', VATN = '#6fc8ff', kurva = (p: P3[], lokud = false) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), lokud, 'centripetal')

/* ---------- Hringrás inósítóls innan við himnuna ---------- */
const HY = 2.05, VID: P3 = [-2.4, HY, 0], ENS: P3 = [1.9, -1.75, 0], NET: P3 = [-3.1, -1.55, 0]
const HRINGUR = kurva([[3.4, 1.72, 0.25], [1.4, 1.7, 0.3], [-0.7, 1.68, 0.3], [-1.5, 1.2, 0.35], [-1.95, 0.1, 0.4], [-2, -0.85, 0.5], [-1.1, -1.7, 0.5], [0.4, -1.85, 0.5], [1.9, -1.75, 0.6], [3.3, -1.2, 0.5], [4, 0.1, 0.4], [3.95, 1.2, 0.3]], true)
export function Bodhringur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.5), g = useNet('mark-litium'), en = useVef({ a: '#b0885a', b: '#5e4222', tid: 2.4, hryf: 0.03 }), vi = useVef({ a: '#b07ad0', b: '#5a2f7a', tid: 3, hryf: 0.02, gljai: 0.4 }), pl = useVef({ a: '#4fa0a8', b: '#1f5560', tid: 2, hryf: 0.06, gljai: 0.3 }), ne = useVef({ a: '#c87a9a', b: '#6e3050', tid: 2.4, hryf: 0.03, gljai: 0.4, tvihlida: true })
  const st = useMemo(() => { const u: P3[] = []; for (let x = -7; x <= 7; x += 0.3) for (let z = -2.1; z <= 0.01; z += 0.3) if (Math.abs(x - VID[0]) > 0.62 || z < -0.75) u.push([x + (slembi(u.length) - 0.5) * 0.07, 0.12 * Math.sin(x * 0.5), z]); return u }, []), n = st.length
  // Kalsíumgeymslan: flatur poki, opinn að framan
  const poki = useMemo(() => { const q = new THREE.SphereGeometry(1, 60, 40, Math.PI, Math.PI); q.scale(1.45, 0.72, 0.8); return q }, []), rond = useMemo(() => { const q = new THREE.TorusGeometry(1, 0.06, 14, 90); q.scale(1.45, 0.72, 1); return q }, [])
  const u0 = HRINGUR.getUtoTmapping(0, 0) // hringurinn byrjar í himnunni
  /** Sum mólikúl festast framan við ensímið þegar litíum er í því. */
  const fast = (i: number) => slembi(i, 860) < L.current * 0.72
  const stad = (i: number, t: number, o: THREE.Object3D): number | false => { const u = (i / 44 + t * lerp(0.075, 0.042, L.current) + u0) % 1; if (fast(i)) { const a = slembi(i, 861) * 6.283, r = 0.35 + 0.75 * Math.sqrt(slembi(i, 862)); o.position.set(0.45 + Math.cos(a) * r + 0.05 * Math.sin(t * 2 + i), -1.85 + Math.sin(a) * r * 0.75 + 0.05 * Math.cos(t * 1.7 + i), 0.45); return 0.55 } HRINGUR.getPointAt(u, o.position); o.position.x += (slembi(i, 863) - 0.5) * 0.35; o.position.y += (slembi(i, 864) - 0.5) * (u < 0.3 ? 0.04 : 0.35); return u }
  return <group position={sima ? [-0.1, 1.45, 0] : [0.8, 0.25, 0]} scale={sima ? 0.6 : 0.92}>
    <Agnir n={n * 2} litur="#a87f58" ljos={0.03} f={(i, t, o) => { const p = st[i % n]; o.position.set(p[0], HY + p[1] + (i < n ? 0.4 : -0.4) + 0.02 * Math.sin(t + i), p[2]) }}><sphereGeometry args={[0.16, 14, 10]} /></Agnir>
    <Agnir n={n * 2} litur="#7d5c40" ljos={0.02} f={(i, _t, o) => { const p = st[i % n]; o.position.set(p[0], HY + p[1] + (i < n ? 0.18 : -0.18), p[2]) }}><cylinderGeometry args={[0.032, 0.032, 0.34, 6]} /></Agnir>
    {/* Viðtaki með sjö hryggi gegnum himnuna og ensímið sem klýfur fituefnið */}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => { const a = (i / 7) * 6.283; return <mesh key={i} position={[VID[0] + Math.cos(a) * 0.36, HY - 0.1, VID[2] + Math.sin(a) * 0.32 - 0.1]} rotation={[0.12 * Math.sin(a * 2), 0, 0.14 * Math.cos(a * 3)]} material={vi} raycast={() => null}><capsuleGeometry args={[0.15, 1.05, 10, 18]} /></mesh> })}
    <mesh position={[-1.05, 1.25, -0.25]} scale={[1.05, 0.62, 0.7]} material={pl} raycast={() => null}><sphereGeometry args={[0.62, 48, 36]} /></mesh>
    <Agnir n={5} litur="#e6a0ff" ljos={0.8} f={(i, t, o) => { const u = (i / 5 + t * 0.13) % 1; o.position.set(VID[0] + (slembi(i, 865) - 0.5) * 1.8 * (1 - mjuk(0, 0.6, u)), lerp(4, HY + 0.62, mjuk(0, 0.6, u)), 0.1); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }}><icosahedronGeometry args={[0.13, 1]} /></Agnir>
    {/* Kalsíumgeymsla */}
    <group position={NET}><mesh geometry={poki} material={ne} raycast={() => null} /><mesh geometry={rond} material={ne} raycast={() => null} /></group>
    <Agnir n={54} litur={NA} ljos={0.55} r={0.06} f={(i, t, o) => { if (i < 22) { const a = slembi(i, 866) * 6.283, r = Math.sqrt(slembi(i, 867)) * 0.8; o.position.set(NET[0] + Math.cos(a) * r * 1.35 + 0.04 * Math.sin(t + i), NET[1] + Math.sin(a) * r * 0.6, 0.1); return } if (slembi(i, 868) > lerp(1, 0.28, L.current)) return false; const u = (slembi(i, 869) + t * 0.16) % 1, a = -0.4 + slembi(i, 870) * 3.6, r = mjuk(0, 1, u) * (1.2 + slembi(i, 871) * 1.3); o.position.set(NET[0] + 0.5 + Math.cos(a) * r, NET[1] + 0.6 + Math.sin(a) * r * 0.75, 0.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {/* Hringrásin: gult ber fosföt, grænt er tilbúið aftur */}
    <Agnir n={44} litur={IP} ljos={0.5} r={0.1} f={(i, t, o) => { const u = stad(i, t, o); if (u === false || u > 0.655) return false; o.scale.setScalar(u < 0.28 ? 0.85 : 1) }} />
    <Agnir n={88} litur="#ff8a4a" ljos={0.4} r={0.045} f={(i, t, o) => { const k = Math.floor(i / 2), u = stad(k, t, o); if (u === false || u > 0.655) return false; const a = t * 0.8 + k + (i % 2) * 2.6; o.position.x += Math.cos(a) * 0.13; o.position.y += Math.sin(a) * 0.13; o.position.z += 0.03 }} />
    <Agnir n={44} litur={INO} ljos={0.45} r={0.1} f={(i, t, o) => { const u = stad(i, t, o); if (u === false || u <= 0.655) return false; o.scale.setScalar(Math.min(1, (u - 0.655) * 30)) }} />
    <group position={ENS}><mesh geometry={g.mark} material={en} scale={0.46} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#d8bc90" scale={0.46} /></group>
    {lyf && <Agnir n={18} litur={LI} ljos={0.8} r={0.09} f={(i, t, o) => { if (i === 0) { o.position.set(ENS[0], ENS[1] + 0.08, 0.56); o.scale.setScalar(1.5 * L.current) } else { o.position.set(-0.5 + slembi(i, 872) * 5 + 0.2 * Math.sin(t * 0.7 + i), -3.1 + slembi(i, 873) * 3.6 + 0.15 * Math.cos(t * 0.9 + i), 0.55); o.scale.setScalar(0.7 * L.current) } }} />}
    <Merki position={[VID[0] - 0.4, HY + 0.7, 0.2]} hlid={-40} texti="Viðtaki" flokkur="lina" />
    <Merki position={[3.4, 1.3, 0.4]} texti={lyf ? 'Lítið efni í ný boð' : 'Efni í ný boð'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[NET[0], NET[1] - 1, 0.3]} texti={lyf ? 'Minna kalsíum losnar' : 'Kalsíum losnar'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[ENS[0] + 0.5, ENS[1] - 0.5, 0.6]} hlid={sima ? 26 : 50} texti={lyf ? 'Hægt á ensíminu' : 'Endurvinnslan'} flokkur={lyf ? 'lina fremst' : 'lina'} />
  </group>
}

/* ---------- Safnrás nýrans ---------- */
const XF = [-3.7, 0, 3.7], FB = 3.35, TOPP = 1.05, GONG = 5
export function Safnras({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.45), aqp = useMemo(() => new THREE.CylinderGeometry(0.075, 0.075, 0.42, 16), [])
  /** Vatnsgöng i: í himnunni eða á leið inn í frumuna með lyfi. */
  const inni = (i: number) => mjuk(0, 1, (L.current * 1.4 - slembi(i, 880) * 0.7) / 0.6) * (i % 7 === 0 ? 0 : 1), xg = (i: number) => XF[Math.floor(i / GONG)] - 1.2 + (i % GONG) * 0.6
  return <group position={sima ? [0, 1.35, 0] : [0.85, 0.2, 0]} scale={sima ? 0.58 : 0.86}>
    {XF.map((x, i) => <group key={x}><OpinFruma x={x} y={-0.45} w={FB} h={3} d={1.6} a="#c89a5a" b="#7a4f28" himna="#e0b878" /><Kjarni p={[x + 0.5 - i * 0.4, -1.05, -0.7]} r={0.5} /></group>)}
    <Aedabutur y={-3.25} r={0.6} l={14} korn={24} />
    {/* Þvagið rennur eftir rásinni */}
    <Agnir n={130} litur={VATN} ljos={0.35} r={0.07} f={(i, t, o) => { if (slembi(i, 881) > lerp(0.42, 1, L.current)) return false; const x = ((slembi(i, 882) * 14 + t * lerp(0.7, 1.5, L.current)) % 14) - 7; o.position.set(x, 1.55 + slembi(i, 883) * 1.6 + 0.06 * Math.sin(t * 2 + i), -1.3 + slembi(i, 884) * 1.6); o.scale.setScalar(Math.min(1, (7 - Math.abs(x)) * 2)) }} />
    <Agnir n={26} litur="#e8c84a" ljos={0.3} r={0.075} f={(i, t, o) => { const x = ((slembi(i, 885) * 14 + t * lerp(0.7, 1.5, L.current)) % 14) - 7; o.position.set(x, 1.6 + slembi(i, 886) * 1.5, -1.2 + slembi(i, 887) * 1.5); o.scale.setScalar(Math.min(1, (7 - Math.abs(x)) * 2)) }} />
    {/* Vatnsgöng, fjögur saman */}
    <Agnir n={XF.length * GONG * 4} litur="#4fd0b0" ljos={0.12} f={(i, t, o) => { const k = Math.floor(i / 4), v = inni(k), j = i % 4; o.position.set(xg(k) + (j % 2 ? 0.08 : -0.08), lerp(TOPP, -0.1 - slembi(k, 888) * 0.7, v) + 0.03 * v * Math.sin(t + k), 0.02 + (j < 2 ? 0.08 : -0.08)); o.rotation.z = v * (slembi(k, 889) - 0.5) * 1.6; o.scale.setScalar(1 - 0.45 * v) }}><primitive object={aqp} attach="geometry" /></Agnir>
    {/* Vatn fer gegnum göngin og niður í æðina */}
    <Agnir n={100} litur={VATN} ljos={0.6} r={0.065} f={(i, t, o) => { const k = i % (XF.length * GONG); if (inni(k) > 0.3) return false; const u = (slembi(i, 890) + t * 0.13) % 1, x = xg(k); o.position.set(x + 0.45 * Math.sin(u * 6 + i) * mjuk(0.2, 0.6, u) * 0.6, lerp(2, -3.1, u), lerp(0.1, 0.3, u)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }} />
    {/* Litíum smýgur inn og safnast í frumurnar */}
    {lyf && <Agnir n={54} litur={LI} ljos={0.7} r={0.08} f={(i, t, o) => { const c = XF[i % 3]; if (i < 30) { o.position.set(c + (slembi(i, 891) - 0.5) * 2.7 + 0.08 * Math.sin(t + i), -1.65 + slembi(i, 892) * 2.2 + 0.08 * Math.cos(t * 1.2 + i), 0.05); o.scale.setScalar(L.current) } else { const u = (slembi(i, 893) + t * 0.12) % 1; o.position.set(c + 1.42 - 0.3 * u, lerp(2.4, -0.4, u), 0.1); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current) } }} />}
    <Merki position={[-3.6, 2.95, 0.3]} texti={lyf ? 'Mikið og þunnt þvag' : 'Þvag í safnrás'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={[xg(9) + 0.1, TOPP, 0.3]} hlid={sima ? 46 : 60} texti={lyf ? 'Fá vatnsgöng eftir' : 'Vatnsgöng'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[0, -3.3, 0.7]} texti={lyf ? 'Lítið vatn fer í blóðið' : 'Vatn fer í blóðið'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Nýrnapípla sem dregur natríum og litíum til baka ---------- */
const PIPA = kurva([[-7.4, 2.35, 0], [-5.2, 2.05, 0], [-3, 1.65, 0], [-0.8, 1.7, 0], [1.4, 1.5, 0], [3, 0.95, 0], [4.2, -0.2, 0], [4.7, -1.9, 0], [4.8, -5.5, 0]]), AED = kurva([[-7.6, -2.1, 0.1], [-5, -1.5, 0.1], [-2.5, -1.75, 0.1], [0, -1.4, 0.1], [2, -1.75, 0.1], [3.4, -2.6, 0.1], [3.6, -5.5, 0.1]])
export function Saltskortur({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.5), v = useMemo(() => new THREE.Vector3(), []), g = useMemo(() => ({ pipa: new THREE.TubeGeometry(PIPA, 180, 0.72, 40), aed: new THREE.TubeGeometry(AED, 160, 0.56, 36), fruma: new RoundedBoxGeometry(0.43, 0.52, 0.5, 6, 0.13) }), [])
  const pm = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8a860', transparent: true, opacity: 0.3, roughness: 0.25, clearcoat: 0.7, depthWrite: false }), []), am = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c8404a', transparent: true, opacity: 0.32, roughness: 0.25, clearcoat: 0.6, depthWrite: false }), []), kj = useVef({ a: '#c89a5a', b: '#7a4f28', tid: 2.4, hryf: 0.03, gljai: 0.3 })
  const frumur = useMemo(() => Array.from({ length: 17 }, (_, i) => { const u = 0.15 + i * 0.0315, p = PIPA.getPointAt(u), t = PIPA.getTangentAt(u); return { p, h: Math.atan2(t.y, t.x) } }), [])
  /** Jón i fer eftir pípunni. Þær sem snúa við fara um vegginn yfir í æðina. */
  const ferd = (i: number, t: number, o: THREE.Object3D, k: number, ut: () => number, hradi: number) => {
    const u = (slembi(i, k) + t * hradi) % 1, snyr = slembi(i, k + 1) > ut(), s = 0.24 + 0.42 * slembi(i, k + 2), a = slembi(i, k + 3) * 6.283, r = Math.sqrt(slembi(i, k + 4)) * 0.42
    if (!snyr || u < s) { PIPA.getPointAt(Math.min(1, u), o.position); o.position.x += Math.cos(a) * r * 0.5; o.position.y += Math.sin(a) * r } else {
      const w = mjuk(0, 0.12, u - s); PIPA.getPointAt(s, v); const x0 = v.x, y0 = v.y; AED.getPointAt(Math.min(1, s + 0.02 + (u - s) * 0.95), v); o.position.set(lerp(x0, v.x, w), lerp(y0 + Math.sin(a) * r, v.y + Math.sin(a) * r * 0.8, w), lerp(0, 0.2, w) + 0.1) }
    o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 10))
  }
  return <group position={sima ? [0, 1.45, 0] : [0.8, 0.35, 0]} scale={sima ? 0.56 : 0.9}>
    <mesh geometry={g.aed} material={am} renderOrder={3} raycast={() => null} /><mesh geometry={g.pipa} material={pm} renderOrder={4} raycast={() => null} />
    {frumur.map(({ p, h }, i) => <group key={i} position={p} rotation={[0, 0, h]}><mesh position={[0, -0.96, -0.12]} material={kj} raycast={() => null}><primitive object={g.fruma} attach="geometry" /></mesh><mesh position={[0, -0.98, 0.12]} raycast={() => null}><sphereGeometry args={[0.1, 20, 14]} /><meshStandardMaterial color="#6a4a9a" roughness={0.6} /></mesh></group>)}
    <Agnir n={96} litur={NA} ljos={0.4} r={0.075} f={(i, t, o) => { if (slembi(i, 899) < 0.5 * L.current) return false; ferd(i, t, o, 900, () => lerp(0.3, 0.06, L.current), 0.05) }} />
    <Agnir n={46} litur={LI} ljos={0.75} r={0.095} f={(i, t, o) => ferd(i, t, o, 910, () => lerp(0.36, 0.07, L.current), 0.05)} />
    {/* Litíum sem hleðst upp í blóðinu */}
    <Agnir n={34} litur={LI} ljos={0.75} r={0.095} f={(i, t, o) => { if (slembi(i, 920) > L.current * 1.05) return false; const u = (slembi(i, 921) + t * 0.045) % 1, a = slembi(i, 922) * 6.283, r = Math.sqrt(slembi(i, 923)) * 0.38; AED.getPointAt(u, o.position); o.position.x += Math.cos(a) * r * 0.5; o.position.y += Math.sin(a) * r; o.position.z += 0.2; o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 10)) }} />
    <Merki position={[-3.4, 2.5, 0.3]} texti="Nýrnapípla" flokkur="daufur" />
    <Merki position={[-1.6, -2.65, 0.4]} texti={lyf ? 'Litíum hleðst upp í blóðinu' : 'Blóð'} flokkur={lyf ? 'fremst' : 'daufur'} />
    <Merki position={[4.95, sima ? -1.4 : -2.2, 0.5]} hlid={sima ? -36 : -56} texti={lyf ? 'Lítið fer út' : 'Út með þvagi'} flokkur={lyf ? 'lina fremst' : 'lina'} />
  </group>
}

/** Kvarði fyrir styrk litíums í blóði: hvar það verkar og hvar það eitrar. */
export function Bilid() {
  const X = (v: number) => 12 + (v / 3.4) * 316, bil: [number, number, string][] = [[0, 0.5, '#5a4a52'], [0.5, 1, '#5fc07a'], [1, 1.5, '#c8a040'], [1.5, 3.4, '#d0404a']]
  return <svg viewBox="0 0 340 92" className="ferilgraf" role="img" aria-label="Litíum verkar við 0,5 til 1 millimól í lítra. Yfir 1,5 koma eitrunareinkenni.">
    {bil.map(([a, b, c]) => <rect key={a} x={X(a)} y={34} width={X(b) - X(a) - 2} height={22} rx={5} fill={c} />)}
    <text x={X(0.75)} y={24} textAnchor="middle" style={{ fill: '#8fe0a4' }}>Verkar</text><text x={X(2.45)} y={24} textAnchor="middle" style={{ fill: '#ff8a90' }}>Eitrun</text>
    {[0.5, 1, 1.5, 3].map((v) => <text key={v} x={X(v)} y={76} textAnchor="middle">{String(v).replace('.', ',')}</text>)}
  </svg>
}
