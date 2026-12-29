import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { glerefni, mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { bordi, kula, pipa, saman, V } from '../sameiginlegt/form'
import { rondefni } from '../sameiginlegt/rond'
import { HL, skref } from './hlaup'

export const OLIT = { p: '#ffd24a', g: '#ff8a4a', a: '#6fb6ff', lak: '#7fe0b0', fita: '#ffe9a8' }
/** Inni í vöðvaþræði: þrjár leiðir til að búa til ATP og treflarnir sem eyða því. sjalf: senan reiknar hlaupið sjálf. */
const XP = -3.45, XG = -0.35, XA = 3.05, YV = 1.05, YT = -1.75
/** Hvar nöfnin standa: beint yfir eða undir því sem þau eiga við. */
export const STADIR: Record<'pcr' | 'gly' | 'hvat' | 'fita' | 'haed' | 'tref', [number, number, number]> = { pcr: [XP, YV + 1.35, 0], gly: [XG, YV + 1.3, 0], hvat: [XA - 0.1, YV + 0.98, 0], fita: [XA + 1.85, YV - 0.38, 0.2], haed: [4.6, 3.3, -0.9], tref: [0.3, YT - 1.6, 0] }
const lerp = THREE.MathUtils.lerp

/** children: nöfnin í kynningunni, annars nöfnin sem alltaf sjást. */
export function Vel({ sjalf = true, children }: { sjalf?: boolean; children?: ReactNode }) {
  const F = useMemo(() => {
    const kre = saman([kula([0, 0, 0], [0.105, 0.075, 0.075], 16, 12), kula([-0.1, 0.05, 0], 0.052, 12, 10), kula([-0.09, -0.06, 0.02], 0.045, 12, 10)])
    // Hvatberi opinn að framan: ytri himna, innri himna í fellingum.
    const n = 6, kam: [number, number][] = []
    for (let i = 0; i < n; i++) { const x = -0.98 + (i / (n - 1)) * 1.96, h = 0.62 * Math.sqrt(1 - (x / 1.35) ** 2), s = i % 2 ? 1 : -1; kam.push([x - 0.15, s * h * 0.55], [x - 0.13, -s * h * 0.35], [x - 0.09, -s * h * 0.86], [x + 0.03, -s * h * 0.86], [x + 0.08, -s * h * 0.3], [x + 0.1, s * h * 0.55]) }
    const innri = bordi([[-1.26, 0], ...kam, [1.26, 0]], 0.05, -0.5, 0.18, 8).g
    const syl = (y: number, z: number, r: number) => { const g = new THREE.CylinderGeometry(r, r, 10.6, 34, 1); g.rotateZ(Math.PI / 2); g.translate(0.3, y, z); return g }
    const aed = pipa([V(6.4, 3.2, -1.1), V(5.3, 2.55, -0.9), V(3.4, 2.42, -0.8), V(1.6, 2.6, -0.9), V(0.3, 3.3, -1.2)], 0.36, 70, 26)
    const rbk = new THREE.LatheGeometry([[0, 0.028], [0.07, 0.034], [0.14, 0.062], [0.19, 0.055], [0.21, 0], [0.19, -0.055], [0.14, -0.062], [0.07, -0.034], [0, -0.028]].map(([x, y]) => new THREE.Vector2(x, y)), 26)
    return { kre, innri, tref: saman([syl(0, 0, 0.5), syl(-0.62, -0.75, 0.5), syl(0.55, -0.85, 0.46)]), aed, rbk, leid: new THREE.CatmullRomCurve3([V(6.4, 3.2, -1.1), V(5.3, 2.55, -0.9), V(3.4, 2.42, -0.8), V(1.6, 2.6, -0.9), V(0.3, 3.3, -1.2)]) }
  }, [])
  const tref = useMemo(() => rondefni(0.42), []), mK = useMemo(() => efni('#5a7dff'), []), mI = useMemo(() => efni('#ff8a66', { side: THREE.DoubleSide, emissiveIntensity: 0.1 }), []), gH = useMemo(() => glerefni('#7ab8ff', 1), []), gA = useMemo(() => glerefni('#ff8f9a', 0.9), []), mF = useMemo(() => efni('#ffe08a', { roughness: 0.2, emissiveIntensity: 0.1 }), []), mR = useMemo(() => efni('#c4202c', { roughness: 0.5 }), [])
  const gt = useRef<THREE.Group>(null), fasi = useRef(0), fl = useRef([0, 0, 0]), kap = useRef(0)
  // Glýkógen: glúkósakeðjur sem greinast út frá miðju.
  const gly = useMemo(() => { const P: THREE.Vector3[] = []; for (let i = 0; i < 210; i++) { const r = 0.82 * Math.cbrt((i + 0.5) / 210), y = 1 - (2 * ((i * 0.618) % 1)), w = i * 2.4 + i * i * 0.001, h = Math.sqrt(1 - y * y); P.push(V(r * h * Math.cos(w), r * y, r * h * Math.sin(w))) } return P }, [])
  const pc = useMemo(() => Array.from({ length: 46 }, (_, i) => V((slembi(i) - 0.5) * 2.3, (slembi(i, 1) - 0.5) * 2, (slembi(i, 2) - 0.5) * 1.1)), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05)
    if (sjalf) { const leikt = dt * (HL.gangur ? HL.x : 1), n = Math.ceil(leikt / 0.12); for (let i = 0; i < n; i++) skref(HL, leikt / n); HL.ts += dt; if (HL.ts > 0.03 && (HL.gangur || !HL.buinn)) { HL.ts = 0; [HL.p, HL.g, HL.a].forEach((x, i) => { HL.saga[i].push(x); if (HL.saga[i].length > 520) HL.saga[i].shift() }) } }
    const P = HL.p + HL.g + HL.a; [HL.p, HL.g, HL.a].forEach((x, i) => { fl.current[i] += dt * (0.25 + 0.32 * Math.sqrt(x)) })
    kap.current += dt * (HL.o2 ? 0.05 + 0.13 * HL.a : 0); fasi.current += dt * (2.5 + 3.4 * Math.sqrt(P)); const s = P > 0.08 ? 0.5 + 0.5 * Math.sin(fasi.current) : 0, k = 1 - 0.17 * s * Math.min(1, 0.35 + P * 0.4)
    gt.current!.scale.set(k, 1 / Math.sqrt(k), 1 / Math.sqrt(k)); tref.userData.u.rV.value = s * Math.min(1, P / 2.5); mI.emissiveIntensity = 0.06 + 0.45 * HL.a
  })
  const atp = (i: number, o: THREE.Object3D, j: number, x: number, y: number, afl: number, br: number) => { if (slembi(i, 9) > Math.min(1, 0.08 + afl)) return false; const u = (slembi(i) + fl.current[j]) % 1, x1 = x + (slembi(i, 2) - 0.5) * 5.5; o.position.set(lerp(x + (slembi(i, 1) - 0.5) * br, x1, u * u), lerp(y, YT + 0.55, Math.pow(u, 1.3)) + 0.12 * Math.sin(u * 9 + i), 0.55 + 0.25 * slembi(i, 3)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }
  return (
    <group position={[0.15, 0.05, 0]}>
      {/* Vöðvatreflarnir */}
      <group position={[0, YT, 0]} ref={gt}><mesh geometry={F.tref} material={tref} raycast={() => null} /></group>
      {/* 1. Kreatínfosfat */}
      <Eintok n={46} geo={F.kre} efni={mK} f={(i, o, t) => { const p = pc[i]; o.position.set(XP + p.x + 0.05 * Math.sin(t + i), YV + p.y + 0.05 * Math.cos(t * 0.8 + i * 2), p.z); o.rotation.z = i }} />
      <Agnir n={46} litur={OLIT.p} r={0.085} ljos={0.75} f={(i, t, o) => { const p = pc[i], s = Math.max(0, Math.min(1, HL.pcr * 47 - ((i * 17) % 46))); if (s <= 0.02) return false; o.position.set(XP + p.x + 0.05 * Math.sin(t + i) + 0.15 * Math.cos(i), YV + p.y + 0.05 * Math.cos(t * 0.8 + i * 2) + 0.15 * Math.sin(i), p.z); o.scale.setScalar(s) }} />
      {/* 2. Glýkógen og mjólkursýra */}
      <Agnir n={210} litur={OLIT.g} r={0.082} ljos={0.12} f={(i, t, o) => { const s = Math.max(0, Math.min(1, (HL.gk * 1.02 - i / 210) * 24)); if (s < 0.02) return false; o.position.copy(gly[i]).applyAxisAngle(UPP, t * 0.12); o.position.x += XG; o.position.y += YV + 0.1; o.scale.setScalar(s) }}><icosahedronGeometry args={[0.095, 0]} /></Agnir>
      <Agnir n={90} litur={OLIT.lak} ljos={0.45} f={(i, t, o) => { const s = Math.max(0, Math.min(1, (HL.lac - slembi(i, 6)) * 9)); if (s < 0.02) return false; const w = slembi(i) * 6.283 + t * 0.12, r = 1.1 + slembi(i, 1) * 0.55; o.position.set(XG + r * Math.cos(w) * 1.05, YV + 0.05 + r * Math.sin(w) * 0.92 + 0.06 * Math.sin(t + i), (slembi(i, 2) - 0.4) * 1); o.rotation.set(i, t * 0.6 + i, 0); o.scale.setScalar(s) }}><capsuleGeometry args={[0.042, 0.09, 6, 12]} /></Agnir>
      {/* 3. Hvatberi, fitudropi og háræð */}
      <group position={[XA, YV - 0.12, 0]} rotation={[0.12, -0.12, 0]}><mesh geometry={F.innri} material={mI} raycast={() => null} /><mesh material={gH} scale={[1.42, 0.86, 0.86]} renderOrder={6} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh></group>
      <mesh material={mF} position={[XA + 1.85, YV - 0.95, 0.2]}><sphereGeometry args={[0.36, 36, 26]} /></mesh>
      <mesh geometry={F.aed} material={gA} renderOrder={7} raycast={() => null} />
      <Eintok n={15} geo={F.rbk} efni={mR} f={(i, o) => { const u = (i / 15 + kap.current) % 1; F.leid.getPointAt(u, o.position); o.position.y += 0.08 * Math.sin(i * 3); o.rotation.set(1.2 + i, i * 0.7, 0.4) }} />
      <Agnir n={44} litur="#d8f0ff" r={0.045} ljos={0.9} f={(i, t, o) => { if (!HL.o2 || slembi(i, 4) > 0.12 + HL.a) return false; const u = (slembi(i) + t * 0.45) % 1; o.position.set(lerp(XA - 1.1 + slembi(i, 1) * 2.6, XA + (slembi(i, 2) - 0.5) * 1.4, u), lerp(2.35, YV + 0.1, u), lerp(-0.7, 0.2, u)); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 5)) }} />
      {/* ATP frá hverri leið niður í treflana */}
      <Agnir n={70} litur={OLIT.p} r={0.07} ljos={1.1} f={(i, _t, o) => atp(i, o, 0, XP, YV - 0.9, HL.p / 3.2, 1.8)} />
      <Agnir n={70} litur={OLIT.g} r={0.07} ljos={1.1} f={(i, _t, o) => atp(i, o, 1, XG, YV - 0.85, HL.g / 1.75, 1.2)} />
      <Agnir n={70} litur={OLIT.a} r={0.07} ljos={1.1} f={(i, _t, o) => atp(i, o, 2, XA, YV - 0.9, HL.a * 0.9, 1.6)} />
      {/* Fosfat sem safnast upp við treflana þegar kreatínfosfatið klárast */}
      <Agnir n={70} litur="#ff5a5a" r={0.055} ljos={0.6} f={(i, t, o) => { const s = mjuk(0, 0.1, 1 - HL.pcr - slembi(i, 7)); if (s < 0.02) return false; o.position.set((slembi(i) - 0.5) * 9.5 + 0.06 * Math.sin(t + i), YT + 0.1 + (slembi(i, 1) - 0.5) * 1.1, 0.5 + slembi(i, 2) * 0.25); o.scale.setScalar(s) }} />
      {children ?? <><Merki position={STADIR.pcr} texti="Kreatínfosfat" /><Merki position={STADIR.gly} texti="Glýkógen" /><Merki position={STADIR.hvat} texti="Hvatberi" /><Merki position={STADIR.fita} texti="Fita" /><Merki position={STADIR.haed} texti="Háræð" /></>}
    </group>
  )
}
const UPP = V(0, 1, 0)
