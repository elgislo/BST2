import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { HJH, Hjartahluti } from '../../lyfin/vefir/sameiginlegt/hjarta'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { beinefni } from '../../stodkerfi/sameiginlegt/beinefni'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { klippt } from '../../sjukdomar/vefir/beinthynning'

/** ork: orka í blóðinu. bil: sekúndur milli slaga. oj: ójafn taktur. ho: hormón úr heiladingli. w: þykkt beinbjálka. */
const STIG = [
  { ork: 1, bil: 0.85, oj: 0, ho: 1, w: 0.82, merki: 'Orka handa öllum' },
  { ork: 0.55, bil: 1.05, oj: 0, ho: 0.5, w: 0.76, merki: 'Minna til skiptanna' },
  { ork: 0.16, bil: 1.75, oj: 0.12, ho: 0.03, w: 0.3, merki: 'Líkaminn sparar' },
  { ork: 0.55, bil: 1.35, oj: 0.25, ho: 0.15, w: 0.28, merki: 'Orkan kemur aftur' },
  { ork: 0.95, bil: 0.9, oj: 0, ho: 0.9, w: 0.48, merki: 'Orka handa öllum' },
]
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))
const AED = 0.42, HJ: P3 = [-2.25, -1.05, 0.2], LEG: P3 = [2.95, -0.55, 0], N = 260
/** Blóðið rennur eftir æðinni og greinist í hjarta, bein, eggjastokka og heila. */
const GREINAR: P3[][] = [
  [[-3.6, AED, 0], [-2.7, AED, 0], [-2.3, AED - 0.15, 0.1], [-2.2, -0.35, 0.3]],
  [[-3.6, AED, 0], [-1, AED, 0], [0.05, AED - 0.05, 0], [0.32, -0.3, 0.1]],
  [[-3.6, AED, 0], [0, AED, 0], [2.4, AED, 0], [2.95, -0.05, 0.15]],
  [[-3.6, AED, 0], [-1.2, AED, 0], [-0.15, AED + 0.1, 0], [0.3, 1.55, 0.1]],
]
const HORMON = kurva([[0.42, 1.55, 0.6], [1.7, 1.75, 0.5], [2.9, 1.1, 0.4], [3.3, -0.35, 0.35]])
export function Sparnadur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), h = useNet('heili'), k = useNet('kven'), b = useNet('stod-bein')
  const OR = useMjukt(a.ork, 0.8), HO = useMjukt(a.ho, 0.8), W = useMjukt(a.w, 0.6), T = useRef(0), sl = useRef<number[]>([]), naest = useRef(0), nr = useRef(0), hreyf = useRef({ sl: 0, ga: 0 }), slima = useRef<THREE.Group>(null)
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 }), leg = useVef({ a: '#c85f66', b: '#8f3440', tid: 1.6, hryf: 0.015 }), legF = useVef({ a: '#d98a88', b: '#b05a60', tid: 2, hryf: 0.004, gljai: 0.35, brun: 0 }), slimaE = useVef({ a: '#c02a36', b: '#7a1424', tid: 3, hryf: 0.012, gljai: 0.8, tvihlida: true }), leidF = useVef({ a: '#eda8a0', b: '#cf7f80', tid: 3, hryf: 0.01, gljai: 0.35, brun: 0, tvihlida: true }), stokkF = useVef({ a: '#ecd0b4', b: '#c9927c', tid: 2.4, hryf: 0.005, gljai: 0.35, brun: 0, tvihlida: true })
  const bein = useMemo(() => { const e = klippt(beinefni('nari', { thykkt: [0.058, 0.013, 1.12, 1.72], K: 62, dypt: 0.1, hol: 1.3, pol: [-0.2, 1.42, 0], brjosk: [-0.4, 2.2, 0, 0.262] }), 0.75); e.userData.u.nD.value = 0; e.userData.u.nM.value = 0.75; return e }, [])
  const e = useMemo(() => { const gl = (c: string, o: number) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: 0.3, clearcoat: 0.6, depthWrite: false }); return { gler: gl('#c79ab8', 0.07), aed: gl('#e0606a', 0.2), un: new THREE.MeshPhysicalMaterial({ color: '#8fa8ff', emissive: '#7090ff', emissiveIntensity: 0.2, roughness: 0.4, clearcoat: 0.5 }), egg: new THREE.MeshPhysicalMaterial({ color: '#b48ad8', emissive: '#a070e0', emissiveIntensity: 0.1, roughness: 0.4, side: THREE.DoubleSide }) } }, [])
  const f = useMemo(() => { const c = GREINAR.map(kurva); return { c, g: c.map((x) => new THREE.TubeGeometry(x, 80, 0.13, 16)) } }, [])
  const hlutar = useMemo(() => Object.keys(HJH).filter((n) => g[n] && !/^lungna(slag|blaa)/.test(n)), [g])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const t = T.current, w = W.current
    if (t >= naest.current) { sl.current.push(t); if (sl.current.length > 20) sl.current.shift(); nr.current++; naest.current = t + a.bil * (1 + 2 * a.oj * (slembi(nr.current, 61) - 0.5)) }
    const q = t - (sl.current[sl.current.length - 1] ?? -9); hreyf.current.sl = 0.1 * (mjuk(0.16, 0.28, q) - mjuk(0.4, 0.62, q)); hreyf.current.ga = 0.07 * (mjuk(0, 0.08, q) - mjuk(0.16, 0.3, q))
    const u = bein.userData.u, br = 0.07 + 0.56 * w; u.nW.value.set(br + 0.05, br, br * 0.86 - 0.02); u.nTh.value = 0.36 + 0.86 * w
    e.un.emissiveIntensity = 0.08 + 0.7 * HO.current * (0.7 + 0.3 * Math.sin(t * 2.5)); e.egg.emissiveIntensity = 0.05 + 0.4 * HO.current; slima.current?.scale.set(lerp(0.45, 0.85 + 0.17 * Math.sin(t * 0.6), HO.current), 1, 1)
  })
  const bolur = (x: number, m: number, v: number) => Math.exp(-(((x - m) / v) ** 2))
  const lina = (x: number, t: number) => { const tt = t - (1.35 - x) / 0.75; let y = 0; for (const z of sl.current) { const q = tt - z; if (q < -0.1 || q > 0.8) continue; y += 0.09 * bolur(q, 0.05, 0.035) - 0.06 * bolur(q, 0.15, 0.016) + 0.55 * bolur(q, 0.18, 0.02) - 0.13 * bolur(q, 0.22, 0.018) + 0.12 * bolur(q, 0.4, 0.06) } return y }
  return <group position={sima ? [-0.05, 0.8, 0] : [0.85, 0.35, 0]} scale={sima ? 0.5 : 0.94}>
    {/* Heilinn með undirstúku og heiladingli */}
    <group position={[0.3, 2.05, 0]} rotation={[0.05, -1.15, 0]} scale={1.45}><group position={[0, -7.02, 0.05]}>
      {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((n) => <mesh key={n} geometry={h[n]} material={e.gler} raycast={() => null} renderOrder={3} />)}{['bru', 'midheili', 'maenukylfa'].map((n) => <mesh key={n} geometry={h[n]} material={stofn} raycast={() => null} />)}{['undirstuka', 'heiladingull'].map((n) => <mesh key={n} geometry={h[n]} material={e.un} raycast={() => null} />)}
      {!sima && <Merki position={[0.05, 6.88, 0.2]} hlid={-120} texti="Undirstúka og heiladingull" flokkur="lina daufur" />}
    </group></group>
    {f.g.map((x, i) => <mesh key={i} geometry={x} material={e.aed} raycast={() => null} renderOrder={4} />)}
    <Agnir n={210} litur="#ffc84a" ljos={0.7} r={0.05} f={(i, t, o) => { if (slembi(i, 1) > OR.current) return false; const u = (slembi(i, 2) + t * 0.13) % 1; f.c[i % 4].getPointAt(u, o.position); o.position.x += 0.14 * (slembi(i, 3) - 0.5); o.position.y += 0.14 * (slembi(i, 4) - 0.5); o.position.z += 0.14 * (slembi(i, 5) - 0.5); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 7)) }} />
    <Agnir n={60} litur="#9ab0ff" ljos={0.8} r={0.045} f={(i, t, o) => { if (slembi(i, 6) > HO.current) return false; const u = (slembi(i, 7) + t * 0.12) % 1; HORMON.getPointAt(u, o.position); o.position.x += 0.16 * (slembi(i, 8) - 0.5); o.position.y += 0.16 * (slembi(i, 9) - 0.5); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 6)) }} />
    <group position={HJ} rotation={[0.08, -0.12, 0]} scale={1.75}>{hlutar.map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={hreyf} />)}</group>
    <group position={[0.62, -3.95, -0.3]} scale={1.65} rotation={[0, 0.12, 0]}><mesh geometry={b.laerleggur} material={bein} raycast={() => null} /></group>
    <group position={LEG} scale={0.2}>
      <mesh geometry={k.leg} material={leg} raycast={() => null} /><mesh geometry={k.leg_flotur} material={legF} raycast={() => null} /><group ref={slima}><mesh geometry={k.slima} material={slimaE} raycast={() => null} /><mesh geometry={k.slima_flotur} material={slimaE} position={[0, 0, 0.04]} raycast={() => null} /></group>
      <mesh geometry={k.leidarar} material={leg} raycast={() => null} /><mesh geometry={k.leidarar_flotur} material={leidF} raycast={() => null} /><mesh geometry={k.stokkur} material={stokkF} raycast={() => null} /><mesh geometry={k.stokkur_flotur} material={stokkF} raycast={() => null} /><mesh geometry={k.eggbu} material={e.egg} raycast={() => null} /><mesh geometry={k.eggbu_flotur} material={e.egg} position={[0, 0, 0.03]} raycast={() => null} />
    </group>
    {/* Hjartalínurit eftir slögunum sem hjartað á myndinni sló */}
    <group position={[HJ[0], -2.75, 0.6]}><Agnir n={N} litur="#ffd9a0" ljos={0.6} f={(i, _t, o) => { const br = 2.7 / N, x = -1.35 + i * br, y0 = lina(x, T.current), dy = lina(x + br, T.current) - y0; o.position.set(x + br / 2, y0 + dy / 2, 0); o.rotation.z = Math.atan2(dy, br) - Math.PI / 2; o.scale.y = Math.hypot(br, dy) + 0.012 }}><cylinderGeometry args={[0.02, 0.02, 1, 8]} /></Agnir></group>
    <Merki position={[-1.6, AED + 0.45, 0.2]} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} />
    <Merki position={[HJ[0], -3.1, 0.6]} texti={a.oj > 0.2 ? (sima ? 'Viðkvæmt' : 'Viðkvæmur taktur') : a.bil > 1.2 ? (sima ? 'Hægt' : 'Hægur hjartsláttur') : 'Hjartsláttur'} flokkur={a.bil > 1.2 ? '' : 'daufur'} /><Merki position={[0.35, -3.1, 0.6]} texti={a.w < 0.5 ? 'Þynnra bein' : 'Bein'} flokkur={a.w < 0.5 ? '' : 'daufur'} /><Merki position={[LEG[0], -2.45, 0.6]} texti={a.ho < 0.3 ? 'Tíðir hætta' : 'Tíðahringur'} flokkur={a.ho < 0.3 ? '' : 'daufur'} />
  </group>
}
