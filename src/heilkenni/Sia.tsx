/** Senur um nýrnasíuna og blóð sem fleiri en eitt heilkenni nota: síuveggurinn, æðahnoðrinn, æð með töppum, líffæri í líkama og blóð sem er hreinsað. */
import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useSima } from './Litningar'
import { Mott, Rammi, S, UPP, slanga, type P3 } from './Rammi'

export const RAUTT = '#b83038', PROT = '#d07898', MOTEFNI = '#8a7ae0', VATN = '#5aa0d8', FLAGA = '#d8c8a0'

/* ---------- Síuveggurinn ---------- */
/** Æðaþel: plata með götum. */
const ThEL = (() => { const s = new THREE.Shape(); s.moveTo(-3.5, -1.1); s.lineTo(3.5, -1.1); s.lineTo(3.5, 1.1); s.lineTo(-3.5, 1.1); s.closePath(); for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { const h = new THREE.Path(); h.absarc(-3.1 + i * 0.775, -0.72 + j * 0.72, 0.17, 0, Math.PI * 2, true); s.holes.push(h) } const g = new THREE.ExtrudeGeometry(s, { depth: 0.16, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 3, curveSegments: 18 }); g.rotateX(-Math.PI / 2); return g })()
const FX = Array.from({ length: 9 }, (_, i) => -3.1 + i * 0.775), ARMAR = FX.map((x) => slanga([[x, -0.62, 0], [x * 0.92, -1, 0], [x * 0.72, -1.4, 0], [x * 0.42, -1.75, 0]], 0.13, 30))
/** flatt: fætur fótfrumna fletjast út. lek: prótein fer í gegn. mot: mótefni á grunnhimnu. hvit: daufkyrningar. rof: gat á himnunni. */
export interface Siu { flatt?: number; lek?: number; mot?: number; hvit?: number; rof?: number }
export function Siuveggur({ a, merki, lykill }: { a: Siu; merki: string; lykill: number }) {
  const fl = useMjukt(a.flatt ?? 0, 1), lek = useMjukt(a.lek ?? 0, 1), mo = useMjukt(a.mot ?? 0, 0.8), hv = useMjukt(a.hvit ?? 0, 1), rof = useMjukt(a.rof ?? 0, 0.9), g = useNet('blodfrumur'), faetur = useRef<(THREE.Group | null)[]>([]), himna = useRef<(THREE.Mesh | null)[]>([]), rif = useRef<THREE.Group>(null), hvitar = useRef<(THREE.Group | null)[]>([])
  useFrame(({ clock }) => {
    faetur.current.forEach((e) => e?.scale.set(1 + 0.62 * fl.current, 1 - 0.42 * fl.current, 1))
    if (rif.current) { rif.current.visible = fl.current < 0.6; rif.current.scale.x = 1 }
    himna.current.forEach((e, i) => { if (!e) return; const w = 3.5 - 0.55 * rof.current; e.scale.x = w / 3.5; e.position.x = (i ? 1 : -1) * (3.5 - w / 2) })
    hvitar.current.forEach((e, i) => { if (!e) return; const s = S(hv.current, i * 0.25, i * 0.25 + 0.5); e.visible = s > 0.02; e.position.set([-1.5, 1.4][i] + 0.08 * Math.sin(clock.elapsedTime * 0.8 + i), 1.25 + (1 - s) * 1.6, 0.3); e.rotation.set(0.2 * Math.sin(clock.elapsedTime * 0.5), i + clock.elapsedTime * 0.12, 0); e.scale.setScalar(0.62 * s) })
  })
  const hola = (x: number) => Math.round((x + 3.1) / 0.775) * 0.775 - 3.1
  return <Rammi y={0.35} snu={[0.26, -0.24, 0]} sy={1.15}>
    <mesh geometry={ThEL} position={[0, 0.42, 0]} raycast={() => null}><Mott c="#b8685c" /></mesh>
    {[0, 1].map((i) => <mesh key={i} ref={(e) => { himna.current[i] = e }} position={[i ? 1.75 : -1.75, 0.02, 0]} raycast={() => null}><boxGeometry args={[3.5, 0.24, 2.2]} /><Mott c="#c09a50" /></mesh>)}
    {FX.map((x, i) => <group key={i} position={[x, -0.38, 0]}><group ref={(e) => { faetur.current[i] = e }}><mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><capsuleGeometry args={[0.235, 1.75, 12, 24]} /><Mott c="#4a8a8a" /></mesh></group></group>)}
    <group ref={rif}>{FX.slice(1).map((x, i) => <mesh key={i} position={[x - 0.3875, -0.3, 0]} raycast={() => null}><boxGeometry args={[0.32, 0.03, 2]} /><Mott c="#8ac0b8" transparent opacity={0.55} depthWrite={false} /></mesh>)}</group>
    {ARMAR.map((q, i) => <mesh key={i} geometry={q} raycast={() => null}><Mott c="#4a8a8a" /></mesh>)}
    <mesh position={[0, -1.95, 0]} scale={[1.75, 0.5, 0.75]} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /><Mott c="#3f7a7c" /></mesh>
    {/* Prótein í blóðinu */}
    <Agnir n={26} litur={PROT} ljos={0.1} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.05) % 1; o.position.set(-3.7 + u * 7.4, 0.95 + slembi(i, 2) * 1.25, (slembi(i, 3) - 0.5) * 1.9); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }}><capsuleGeometry args={[0.1, 0.16, 8, 14]} /></Agnir>
    {/* Prótein sem sleppur */}
    <Agnir n={22} litur={PROT} ljos={0.2} f={(i, t, o) => { if (slembi(i, 4) > lek.current) return false; const u = (slembi(i, 5) + t * 0.13) % 1, x = hola(-3 + slembi(i, 6) * 6); o.position.set(x + 0.39 * S(u, 0.4, 0.6), 1.5 - u * 3.9, 0.72); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.1, 0.16, 8, 14]} /></Agnir>
    {/* Vatn og smá efni */}
    <Agnir n={50} litur={VATN} ljos={0.3} r={0.05} f={(i, t, o) => { const u = (slembi(i, 7) + t * 0.22) % 1, x = hola(-3.2 + slembi(i, 8) * 6.4); o.position.set(x + 0.39 * S(u, 0.4, 0.6), 1.4 - u * 3.6, 0.72 + 0.3 * slembi(i, 9)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    {/* Mótefni í röð á grunnhimnunni */}
    {[0, 1, 2].map((d) => <Agnir key={d} n={15} litur={MOTEFNI} ljos={0.22} f={(i, t, o) => {
      const s = S(mo.current, i * 0.04, i * 0.04 + 0.4), x = -3.25 + i * 0.464; if (s < 0.03 || Math.abs(x) < 0.62 * rof.current) return false
      const y = 0.36 + (1 - s) * 2 + 0.01 * Math.sin(t * 2 + i), z = 1.06; o.scale.setScalar(Math.min(1, s * 2)); if (d === 0) o.position.set(x, y - 0.13, z); else { const v = d === 1 ? 0.6 : -0.6; o.position.set(x - Math.sin(v) * 0.13, y + 0.1, z); o.rotation.z = v }
    }}><capsuleGeometry args={[0.042, d ? 0.17 : 0.2, 6, 10]} /></Agnir>)}
    {[0, 1].map((i) => <group key={i} ref={(e) => { hvitar.current[i] = e }}><mesh renderOrder={4} raycast={() => null}><sphereGeometry args={[1, 40, 30]} /><Mott c="#a8b0d8" transparent opacity={0.42} depthWrite={false} /></mesh>{[[-0.35, 0.2, 0], [0.1, -0.2, 0.2], [0.42, 0.25, 0]].map((p, j) => <mesh key={j} position={p as P3} raycast={() => null}><sphereGeometry args={[0.34, 24, 18]} /><Mott c="#6a4a98" /></mesh>)}</group>)}
    {/* Rauð blóðkorn í gegnum gatið */}
    <Agnir n={9} litur={RAUTT} ljos={0.1} f={(i, t, o) => { if (rof.current < 0.4) return false; const u = (i / 9 + t * 0.09) % 1; o.position.set(0.2 * Math.sin(i * 2) + (1 - u) * (slembi(i, 10) - 0.5) * 3 * S(1 - u, 0.55, 1), 1.9 - u * 4.1, 0.95); o.rotation.set(t + i, i, t * 0.6); o.scale.setScalar(0.27 * rof.current * Math.min(1, u * 8, (1 - u) * 8)) }}><primitive object={g.raudkorn} attach="geometry" /></Agnir>
    <Merki position={[-3.7, 1.7, 0.4]} texti="Blóð" flokkur="daufur" /><Merki position={[3.95, 0.05, 0]} texti="Grunnhimna" flokkur="daufur" /><Merki position={[2.55, -1.75, 0.5]} texti="Fótfruma" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.85, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}

/* ---------- Æðahnoðrinn ---------- */
const HNP: P3[] = Array.from({ length: 74 }, (_, i) => { const u = i / 73, a = u * Math.PI * 13, y = 1.08 * Math.cos(u * Math.PI * 5), r = Math.sqrt(Math.max(0.05, 1.3 - y * y)) * (0.72 + 0.3 * Math.sin(u * 41)); return [Math.cos(a) * r, y, Math.sin(a) * r] })
const HNL: P3[] = [[-3.2, 2.2, 0], [-2, 1.9, 0], [-1, 1.4, 0], ...HNP.slice(3, 71), [-0.9, 0.2, 0.2], [-1.9, 0.2, 0], [-3.2, 0.5, 0]], HNG = slanga(HNL, 0.2, 520), HNF = new THREE.CatmullRomCurve3(HNL.map((p) => new THREE.Vector3(...p)))
const HYLKI = new THREE.SphereGeometry(2, 60, 44), RAS = slanga([[1.7, -0.9, 0], [2.4, -1.25, 0], [3, -1, 0], [3.5, -1.5, 0]], 0.36, 40)
/** lek: prótein í þvagi. raud: blóð í þvagi. mani: frumur fylla hylkið. tappi: háræðar stíflast. */
export function Hnodri({ a, merki, lykill }: { a: { lek?: number; raud?: number; mani?: number; tappi?: number }; merki: string; lykill: number }) {
  const lek = useMjukt(a.lek ?? 0, 1), ra = useMjukt(a.raud ?? 0, 1), ma = useMjukt(a.mani ?? 0, 0.8), ta = useMjukt(a.tappi ?? 0, 0.8), fas = useRef(0), g = useNet('blodfrumur'), n = useRef<THREE.Group>(null)
  useFrame(({ clock }, dt) => { fas.current += Math.min(dt, 0.05) * (1 - 0.85 * Math.max(ta.current, 0.75 * ma.current)); if (n.current) n.current.scale.setScalar(1 - 0.24 * ma.current + 0.008 * Math.sin(clock.elapsedTime * 5) * (1 - ta.current)) })
  const ut = (i: number, t: number, o: THREE.Object3D, h: number) => { const u = (slembi(i, 21) + t * h) % 1, w = slembi(i, 22) * 6.283; if (u < 0.45) { const q = u / 0.45; o.position.set(Math.cos(w) * 1.1 * (1 - q) + 1.7 * q, Math.sin(w) * 1.5 * (1 - q * q) - 0.95 * q, 1.35 * (1 - q)) } else { const q = (u - 0.45) / 0.55; o.position.set(1.7 + 1.8 * q, -0.9 - 0.35 * Math.sin(q * 4), 0.12) } o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]} s={1}>
    <group ref={n}><mesh geometry={HNG} raycast={() => null}><Mott c="#a83c44" /></mesh>
      <Agnir n={60} litur="#5a1c20" ljos={0.05} r={0.24} f={(i, _t, o) => { const s = S(ta.current, slembi(i, 23) * 0.6, slembi(i, 23) * 0.6 + 0.3); if (s < 0.03) return false; HNF.getPoint(0.06 + 0.86 * slembi(i, 24), o.position); o.scale.setScalar(s) }} />
      <Agnir n={34} litur="#e06a68" ljos={0.12} f={(i, _t, o) => { const u = (i / 34 + fas.current * 0.03) % 1; HNF.getPoint(u, o.position); o.position.multiplyScalar(1.1); o.rotation.set(i, u * 30, 0); o.scale.setScalar(0.14 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir></group>
    <mesh geometry={HYLKI} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#c8a878" transparent opacity={0.13} depthWrite={false} roughness={0.5} /></mesh>
    <mesh geometry={RAS} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#c8a878" transparent opacity={0.25} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} /></mesh>
    {/* Hálfmáni af frumum í hylkinu */}
    <Agnir n={150} litur="#c08a58" ljos={0.08} r={0.21} f={(i, t, o) => { const s = S(ma.current, slembi(i, 25) * 0.6, slembi(i, 25) * 0.6 + 0.35); if (s < 0.03) return false; const v = -2.5 + slembi(i, 26) * 2.9, h = (slembi(i, 27) - 0.5) * 2, b = Math.cos((v + 1.05) / 1.45 * 1.4), r = 1.82 - 0.42 * slembi(i, 28) * Math.max(0, b); o.position.set(-Math.cos(v + 1.05) * r * Math.sqrt(1 - h * h * 0.7), Math.sin(v + 1.05) * r * Math.sqrt(1 - h * h * 0.7), h * r * 0.84); o.scale.setScalar(s * (1 + 0.03 * Math.sin(t * 2 + i))) }} />
    <Agnir n={40} litur={VATN} ljos={0.3} r={0.055} f={(i, t, o) => { if (slembi(i, 29) < 0.88 * Math.max(ta.current, ma.current)) return false; ut(i, t, o, 0.12) }} />
    <Agnir n={26} litur={PROT} ljos={0.2} r={0.1} f={(i, t, o) => { if (slembi(i + 50, 29) > lek.current) return false; ut(i + 50, t, o, 0.1) }} />
    <Agnir n={12} litur={RAUTT} ljos={0.1} f={(i, t, o) => { if (slembi(i + 90, 29) > ra.current) return false; ut(i + 90, t, o, 0.09); o.rotation.set(t + i, i, 0); o.scale.multiplyScalar(0.17) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Merki position={[-2.6, 2.55, 0]} texti="Blóð inn" flokkur="daufur" /><Merki position={[3.3, -0.45, 0]} texti="Þvag" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.65, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}

/* ---------- Æðin ---------- */
/** eitur: eiturefni sest á þelið. tappi: flögur og fíbrín. brot: rauð blóðkorn rifna. */
export function Aedin({ a, merki, lykill }: { a: { eitur?: number; tappi?: number; brot?: number }; merki: string; lykill: number }) {
  const ei = useMjukt(a.eitur ?? 0, 0.9), ta = useMjukt(a.tappi ?? 0, 0.8), br = useMjukt(a.brot ?? 0, 0.9), g = useNet('blodfrumur'), R = 1.35, fas = useRef(0)
  const thel = useMemo(() => new THREE.Color('#b8605c'), []), illt = useMemo(() => new THREE.Color('#5a4a58'), [])
  useFrame((_, dt) => { fas.current += Math.min(dt, 0.05) * (1 - 0.55 * ta.current) })
  return <Rammi y={0.35} snu={[0.16, -0.32, 0]}>
    <mesh rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[R + 0.2, R + 0.2, 6.6, 60, 1, true, Math.PI * 0.48, Math.PI * 1.04]} /><Mott c="#7a3038" /></mesh>
    {/* Æðaþelsfrumur, þær sem verða fyrir eitrinu visna */}
    <Agnir n={77} litur="#fff" ljos={0} lita={(i, c) => { c.copy(thel).lerp(illt, S(ei.current, slembi(i, 41) * 0.6, slembi(i, 41) * 0.6 + 0.3)) }} f={(i, _t, o) => { const r = Math.floor(i / 11), w = Math.PI * (0.1 + 0.8 * r / 6), k = S(ei.current, slembi(i, 41) * 0.6, slembi(i, 41) * 0.6 + 0.3); o.position.set(-3 + (i % 11) * 0.6 + (r % 2) * 0.3 - 0.15, Math.cos(w) * R, -Math.sin(w) * R); o.lookAt(o.position.x, 0, 0); o.scale.set(0.32 * (1 - 0.35 * k), 0.32 * (1 - 0.35 * k), 0.09 + 0.08 * k) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    {/* Rauð blóðkorn, heil eða rifin í búta við tappana */}
    <Agnir n={30} litur={RAUTT} ljos={0.1} f={(i, _t, o) => { const u = (slembi(i, 42) + fas.current * 0.09) % 1, rif = br.current > slembi(i, 43) && u > 0.55; o.position.set(-3.6 + u * 7.2, (slembi(i, 44) - 0.5) * 1.5 + 0.35 * ta.current * S(u, 0.2, 0.5), (slembi(i, 45) - 0.5) * 1.3); o.rotation.set(i + u * 9, i * 2, u * 6); const s = 0.3 * Math.min(1, u * 9, (1 - u) * 9); if (rif) o.scale.set(s * 0.45, s * 1.05, s * 0.5); else o.scale.setScalar(s) }}><primitive object={g.raudkorn} attach="geometry" /></Agnir>
    <Agnir n={16} litur={RAUTT} ljos={0.1} f={(i, _t, o) => { const u = (slembi(i, 42) + fas.current * 0.09) % 1; if (br.current < slembi(i, 43) || u < 0.55) return false; o.position.set(-3.55 + u * 7.2, (slembi(i, 44) - 0.5) * 1.5 - 0.3, (slembi(i, 45) - 0.5) * 1.3 + 0.3); o.rotation.set(i, u * 14, i); const s = 0.16 * Math.min(1, (1 - u) * 9); o.scale.set(s, s * 1.5, s) }}><coneGeometry args={[1, 1.4, 3]} /></Agnir>
    {/* Eitrið */}
    <Agnir n={36} litur="#7ab040" ljos={0.3} r={0.09} f={(i, t, o) => { if (ei.current < 0.03) return false; const s = S(ei.current, slembi(i, 46) * 0.5, slembi(i, 46) * 0.5 + 0.4), w = Math.PI * (0.15 + 0.7 * slembi(i, 47)); o.position.set(-3 + slembi(i, 48) * 6 - (1 - s) * 2, Math.cos(w) * 1.16 * s + 0.04 * Math.sin(t * 2 + i), -Math.sin(w) * 1.12 * s); o.scale.setScalar(Math.min(1, ei.current * 2)) }}><dodecahedronGeometry args={[0.1, 0]} /></Agnir>
    {/* Tappi úr blóðflögum og fíbríni */}
    <Agnir n={64} litur={FLAGA} ljos={0.08} f={(i, t, o) => { const s = S(ta.current, slembi(i, 49) * 0.7, slembi(i, 49) * 0.7 + 0.25); if (s < 0.03) return false; const h = slembi(i, 50), w = (slembi(i, 51) - 0.5) * 2.3 * (1 - h * 0.6), c = i % 3 === 0 ? 1.6 : -0.1; o.position.set(c + w, -1.2 + h * (c > 1 ? 0.8 : 1.35), (slembi(i, 52) - 0.45) * 1.5 * (1 - h * 0.5)); o.rotation.set(i, i * 2 + 0.05 * Math.sin(t + i), 0); o.scale.setScalar(0.19 * s) }}><primitive object={g.flaga} attach="geometry" /></Agnir>
    <Agnir n={26} litur="#d8d0b8" ljos={0.12} f={(i, _t, o) => { const s = S(ta.current, 0.3 + slembi(i, 53) * 0.4, 0.6 + slembi(i, 53) * 0.4); if (s < 0.03) return false; o.position.set(-0.1 + (slembi(i, 54) - 0.5) * 2.2, -0.75 + slembi(i, 55) * 0.9, 0.35 + slembi(i, 56) * 0.6); o.rotation.set(slembi(i, 57), 0, slembi(i, 58) * 3.14); o.scale.set(1, s, 1) }}><cylinderGeometry args={[0.018, 0.018, 1.5, 6]} /></Agnir>
    <Merki key={lykill} position={[0, -2.6, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}

/* ---------- Líffæri í líkama ---------- */
export function LungurOgNyru({ lungu, nyru, merki, lykill, my }: { lungu: number; nyru: number; merki: string; lykill: number; my: number }) {
  const sima = useSima(), g = useNet('likami'), o = useNet('ondun'), snu = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (snu.current) snu.current.rotation.y = 0.35 * Math.sin(clock.elapsedTime * 0.4) })
  return <group position={sima ? [0.1, 0.55, 0] : [1.05, -1.75, 0]}><group ref={snu} scale={sima ? 0.3 : 0.62}>
    <mesh geometry={g.hud} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#a090c8" transparent opacity={0.13} depthWrite={false} roughness={0.6} /></mesh>
    {['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => <Glod key={n} g={o[n]} k={lungu} />)}
    <Glod g={g.nyru} k={nyru} />
  </group><Merki key={lykill} position={sima ? [0, -1.35, 0] : [2.3, my, 0]} texti={merki} flokkur="fremst" /></group>
}
function Glod({ g, k }: { g: THREE.BufferGeometry; k: number }) {
  const q = useMjukt(k, 1.6), e = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.6, envMapIntensity: 0.3}), []), a = useMemo(() => new THREE.Color('#6a5470'), []), b = useMemo(() => new THREE.Color('#d8505a'), [])
  useFrame(({ clock }) => { e.color.copy(a).lerp(b, q.current); e.emissive.copy(b); e.emissiveIntensity = 0.2 * q.current * (0.75 + 0.25 * Math.sin(clock.elapsedTime * 2.2)) })
  return <mesh geometry={g} material={e} raycast={() => null} />
}

/* ---------- Blóðið hreinsað ---------- */
const HRING: P3[] = [[-3.3, 1.3, 0], [-2.2, 1.35, 0], [-1.2, 1.3, 0], [0, 1.3, 0], [1.2, 1.3, 0], [2.4, 1.1, 0], [2.9, 0.1, 0], [2.4, -1, 0], [1, -1.35, 0], [-1, -1.35, 0], [-2.2, -1.35, 0], [-3.3, -1.35, 0]], HRG = slanga(HRING, 0.27, 220), HRF = new THREE.CatmullRomCurve3(HRING.map((p) => new THREE.Vector3(...p)))
const TEYGJA = new THREE.Vector3()
/** Blóð fer í gegnum síu utan líkamans. efni er það sem situr eftir í síunni. */
export function Hreinsun({ litur, efni, merki, lykill, children }: { litur: string; efni: string; merki: string; lykill: number; children?: ReactNode }) {
  const g = useNet('blodfrumur')
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]}>
    <mesh geometry={HRG} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#c07078" transparent opacity={0.26} depthWrite={false} side={THREE.DoubleSide} roughness={0.4} /></mesh>
    <mesh position={[0, 1.3, 0]} rotation={[0, 0, Math.PI / 2]} renderOrder={5} raycast={() => null}><cylinderGeometry args={[0.62, 0.62, 2.3, 44, 1, true]} /><meshPhysicalMaterial color="#a8c0e0" transparent opacity={0.2} depthWrite={false} side={THREE.DoubleSide} roughness={0.3} /></mesh>
    {[-1.2, 1.2].map((x) => <mesh key={x} position={[x, 1.3, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.68, 0.68, 0.2, 44]} /><Mott c="#4a6a98" /></mesh>)}
    {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[0, 1.3 + 0.38 * Math.cos(i * 0.9), 0.38 * Math.sin(i * 0.9)]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><cylinderGeometry args={[0.05, 0.05, 2.2, 10]} /><Mott c="#c8d0e0" transparent opacity={0.6} /></mesh>)}
    <Agnir n={46} litur={RAUTT} ljos={0.1} f={(i, t, o) => { const u = (i / 46 + t * 0.045) % 1; HRF.getPoint(u, o.position); o.position.y += (slembi(i, 61) - 0.5) * 0.25; o.position.z += (slembi(i, 62) - 0.5) * 0.25; HRF.getTangent(u, TEYGJA); o.quaternion.setFromUnitVectors(UPP, TEYGJA); o.rotateX(i); o.scale.setScalar(0.15 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.raudkorn} attach="geometry" /></Agnir>
    <Agnir n={40} litur={litur} ljos={0.28} r={0.085} f={(i, t, o) => { const u = (slembi(i, 63) + t * 0.07) % 1; if (u < 0.62) { HRF.getPoint(u / 0.62 * 0.27, o.position); o.position.y += (slembi(i, 64) - 0.5) * 0.36; o.position.z += (slembi(i, 65) - 0.5) * 0.36 } else { const q = (u - 0.62) / 0.38; o.position.set(-0.45 + 1.1 * slembi(i, 66), 1.3 + 1.25 * q, 0.3 * (slembi(i, 65) - 0.5)) } o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 6)) }} />
    <Merki position={[0.1, 2.75, 0]} texti={efni} flokkur="daufur" /><Merki position={[-3.1, 1.95, 0]} texti="Blóð út" flokkur="daufur" /><Merki position={[-3.1, -0.75, 0]} texti="Blóð inn" flokkur="daufur" />{children}
    <Merki key={lykill} position={[0, -2.6, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
