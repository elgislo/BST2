import { useMemo } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { grein, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** st: stærð fitufrumna. n: hlutfall frumna sem sjást. le: leptín. he: hve vel heilinn heyrir. ork: orka umfram þörf. bo: boðefni frá fituvef. */
const STIG = [
  { st: 0.3, n: 0.55, le: 0.3, he: 1, ork: 0.12, bo: 0, merki: 'Forðinn helst jafn' },
  { st: 0.55, n: 0.58, le: 0.5, he: 0.85, ork: 1, bo: 0, merki: 'Umframorka verður að fitu' },
  { st: 0.95, n: 0.7, le: 0.8, he: 0.55, ork: 0.8, bo: 0.1, merki: 'Frumurnar stækka' },
  { st: 1, n: 1, le: 1, he: 0.2, ork: 0.6, bo: 0.4, merki: 'Frumunum fjölgar líka' },
  { st: 1, n: 1, le: 1, he: 0.15, ork: 0.5, bo: 1, merki: 'Boðefni frá fituvefnum' },
]
const FITA = (() => { const u: { p: THREE.Vector3; r: number }[] = []; for (let i = 0; i < 9000 && u.length < 92; i++) { const p = new THREE.Vector3(lerp(-5.4, 5, slembi(i, 1)), lerp(-3.3, -0.75, slembi(i, 2)), -2 * slembi(i, 3)), r = 0.52 + 0.16 * slembi(i, 4); if (u.every((q) => q.p.distanceTo(p) > (q.r + r) * 0.83)) u.push({ p, r }) } return u.map((q, i) => ({ ...q, m: slembi(i, 5) })) })()
const UPP: P3[] = [[0.9, -2.3, 0.75], [1.5, -1.2, 0.85], [1.75, -0.2, 0.7], [1.5, 0.55, 0.5], [0.72, 1.12, 0.45], [0.36, 1.62, 0.3]], KRANS = [3, 11, 17, 24, 31, 38], GRAR = new THREE.Color('#6a5a70'), GRAENN = new THREE.Color('#7fe0a0')
/** Fituvefur sendir leptín til undirstúkunnar, sem stillir svengd og orkunotkun. */
export function Orkujafnvaegi({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), sj = useNet('sjuk'), S = useMjukt(a.st, 0.5), N = useMjukt(a.n, 0.5), L = useMjukt(a.le, 0.7), H = useMjukt(a.he, 0.6), O = useMjukt(a.ork, 0.7), B = useMjukt(a.bo, 0.6)
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 }), aed = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d83a3e', transparent: true, opacity: 0.32, roughness: 0.2, clearcoat: 0.9, depthWrite: false }), []), bandv = useVef({ a: '#c86a5c', b: '#843834', tid: 3, hryf: 0.03, gljai: 0.4 })
  const e = useMemo(() => ({ gler: new THREE.MeshPhysicalMaterial({ color: '#c79ab8', transparent: true, opacity: 0.055, roughness: 0.4, clearcoat: 0.5, depthWrite: false }), st: new THREE.MeshPhysicalMaterial({ color: '#7fe0a0', emissive: '#4adf80', emissiveIntensity: 1, roughness: 0.4 }) }), []), leid = useMemo(() => new THREE.CatmullRomCurve3(UPP.map((p) => new THREE.Vector3(...p))), []), ror = useMemo(() => grein(UPP, 0.24, 0.1), []), n = useMemo(() => new THREE.Vector3(), [])
  useFrame(({ clock }) => { const k = Math.min(1, (0.35 + 0.65 * L.current) * H.current * 1.4); e.st.emissiveIntensity = k * (0.8 + 0.35 * Math.sin(clock.elapsedTime * 3)); e.st.color.copy(GRAR).lerp(GRAENN, k) })
  const rad = (i: number) => { const f = FITA[i]; return mjuk(f.m - 0.05, f.m + 0.05, N.current * 1.06) * f.r * lerp(0.62, 1.02, S.current) }
  return <group position={sima ? [0.1, 0.95, 0] : [0.85, 0.2, 0]} scale={sima ? 0.5 : 0.93}>
    <group position={[0.3, 1.95, 0]} rotation={[0.05, -1.2, 0]} scale={2.05}><group position={[0, -7, 0.05]}>
      {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={3} />)}{['bru', 'midheili', 'maenukylfa', 'heiladingull'].map((k) => <mesh key={k} geometry={h[k]} material={stofn} raycast={() => null} />)}<mesh geometry={h.undirstuka} material={e.st} raycast={() => null} />
    </group></group>
    <mesh position={[-0.2, -2.1, -2.3]} scale={[6.6, 2, 0.7]} material={bandv} raycast={() => null}><sphereGeometry args={[1, 48, 30]} /></mesh>
    {/* Fitufrumur: einn stór dropi með kjarnann klemmdan úti við himnuna */}
    <Agnir n={FITA.length} litur="#f6cf62" ljos={0.06} f={(i, t, o) => { const r = rad(i); if (r < 0.02) return false; o.position.copy(FITA[i].p); o.scale.setScalar(r * (1 + 0.012 * Math.sin(t * 1.2 + i))) }}><sphereGeometry args={[1, 36, 26]} /></Agnir>
    <Agnir n={FITA.length} litur="#8a5a9a" ljos={0.05} f={(i, _t, o) => { const r = rad(i); if (r < 0.02) return false; const w = slembi(i, 6) * 6.283, c = 0.55 + 0.25 * slembi(i, 7), q = Math.sqrt(1 - c * c); n.set(Math.cos(w) * q, Math.sin(w) * q, c); o.position.copy(FITA[i].p).addScaledVector(n, r * 0.98); o.lookAt(o.position.x + n.x, o.position.y + n.y, o.position.z + n.z); o.scale.set(0.13, 0.09, 0.04) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    <mesh geometry={ror} material={aed} renderOrder={4} raycast={() => null} />
    {/* Orka úr mat sem ekki er notuð fer í frumurnar */}
    <Agnir n={110} litur="#ff9a3c" ljos={0.7} r={0.06} f={(i, t, o) => { if (slembi(i, 8) > O.current) return false; const j = Math.floor(slembi(i, 9) * FITA.length), r = rad(j); if (r < 0.05) return false; const u = (slembi(i, 10) + t * 0.11) % 1, p = FITA[j].p, k = mjuk(0, 0.85, u); o.position.set(lerp(-6.4, p.x, k), lerp(0.4 - 1.2 * slembi(i, 11), p.y, k * k), lerp(1.1, p.z + r, k)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 7)) }} />
    {/* Leptín fer upp með blóðinu. Þegar heilinn heyrir illa sest minna í undirstúkuna. */}
    <Agnir n={130} litur="#5fd0ff" ljos={0.9} f={(i, t, o) => { if (slembi(i, 12) > L.current) return false; const u = (slembi(i, 13) + t * 0.09) % 1, p = FITA[Math.floor(slembi(i, 14) * FITA.length)].p; if (u < 0.3) { const k = u / 0.3; o.position.set(lerp(p.x, UPP[0][0], k), lerp(p.y, UPP[0][1], k), lerp(p.z + 0.7, UPP[0][2], k)) } else { const inn = slembi(i, 15) < H.current, q = (u - 0.3) / 0.7; leid.getPointAt(Math.min(inn ? 1 : 0.86, q), o.position); o.position.x += (slembi(i, 16) - 0.5) * 0.24; o.position.y += (slembi(i, 17) - 0.5) * 0.2; if (!inn && q > 0.86) o.position.x += (q - 0.86) * 5 } o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }}><icosahedronGeometry args={[0.075, 0]} /></Agnir>
    {/* Mettunarboð frá undirstúkunni */}
    <Agnir n={60} litur="#7df0a0" ljos={1} r={0.05} f={(i, t, o) => { if (slembi(i, 18) > H.current * (0.4 + 0.6 * L.current) * 1.3) return false; const u = (slembi(i, 19) + t * 0.16) % 1, w = 0.6 + 1.9 * slembi(i, 20); o.position.set(0.3 + Math.cos(w) * u * 1.5, 1.72 + Math.sin(w) * u * 1.1, 0.5); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    {/* Átfrumur setjast í kransa um stærstu frumurnar */}
    <Agnir n={48} litur="#d0508a" ljos={0.15} f={(i, t, o) => { const k = mjuk(slembi(i, 21) * 0.7, slembi(i, 21) * 0.7 + 0.3, B.current), j = KRANS[i % 6], r = rad(j); if (k < 0.03 || r < 0.05) return false; const w = Math.floor(i / 6) * 0.785 + j; o.position.copy(FITA[j].p); o.position.x += Math.cos(w) * r * 0.98; o.position.y += Math.sin(w) * r * 0.98; o.position.z += r * 0.35; o.rotation.set(0.2 * t + i, i, 0); o.scale.setScalar(0.19 * k) }}><primitive object={sj.tfruma_sma} attach="geometry" /></Agnir>
    <Agnir n={90} litur="#ff5a5a" ljos={0.9} r={0.04} f={(i, t, o) => { if (slembi(i, 22) > B.current) return false; const u = (slembi(i, 23) + t * 0.14) % 1, w = slembi(i, 24) * 6.283; o.position.copy(FITA[KRANS[i % 6]].p); o.position.x += Math.cos(w) * (0.6 + u); o.position.y += Math.sin(w) * (0.6 + u) * 0.8; o.position.z += 0.7; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    <Merki position={[-2.1, -1.6, 0.8]} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} /><Merki position={[0.32, 1.72, 0.5]} hlid={sima ? -60 : -120} texti={a.he < 0.5 ? 'Undirstúkan svarar illa' : 'Undirstúka'} flokkur={a.he < 0.5 ? 'lina fremst' : 'lina'} /><Merki position={[1.8, -0.1, 0.8]} hlid={sima ? 0 : 50} texti="Leptín" flokkur={sima ? '' : 'lina'} />
  </group>
}
