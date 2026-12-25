import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, slanga, type P3 } from '../Rammi'

const SERO = '#e0a040', TRYP = '#6aa8d0', NIAS = '#6ab890', AEXLI = '#8a5a9a', NIDUR = '#8a8298', LYF = '#d04a4c'
const FRUMA = (() => { const k = new THREE.IcosahedronGeometry(1, 12), p = k.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.035 * Math.sin(v.x * 5 + v.y * 3) * Math.sin(v.y * 4 + v.z * 6)); p.setXYZ(i, v.x, v.y, v.z) } k.computeVertexNormals(); return k })()
const Himna = ({ c, o = 0.32 }: { c: string; o?: number }) => <meshPhysicalMaterial color={c} transparent opacity={o} depthWrite={false} roughness={0.6} envMapIntensity={0.3} />

/* ---------- Þarmaveggurinn ---------- */
/** Röð af þarmafrumum. Ein og ein myndar serótónín. v = 1: hnútur af slíkum frumum undir slímhúðinni. */
const ROD = Array.from({ length: 13 }, (_, i) => -3.3 + i * 0.55), EC = [3, 9]
const HNUTUR: P3[] = Array.from({ length: 34 }, (_, i) => { const y = 1 - (i + 0.5) / 17, r = Math.sqrt(1 - y * y), a = i * 2.4, k = 0.55 + 0.45 * slembi(i, 401); return [Math.cos(a) * r * 1.25 * k, -0.78 + y * 0.62 * k, 0.1 + Math.sin(a) * r * 0.7 * k] })
export function Veggurinn({ v }: Senueigindi) {
  const k = useMjukt(v, 0.8), aed = useMemo(() => slanga([[-3.7, -1.95, 0], [-1.2, -1.85, 0.1], [1.2, -1.95, 0.1], [3.7, -1.85, 0]], 0.33), [])
  return <Rammi y={0.35} snu={[0.12, -0.2, 0]}>
    {ROD.map((x, i) => { const e = EC.includes(i); return <group key={i} position={[x, 0.95 + 0.05 * Math.sin(i * 2), 0]}>
      <mesh renderOrder={4} raycast={() => null}><capsuleGeometry args={[0.25, 0.85, 14, 26]} />{e ? <Himna c={AEXLI} o={0.6} /> : <Himna c="#c88a80" o={0.5} />}</mesh>
      <mesh position={[0, -0.25, 0]} raycast={() => null}><sphereGeometry args={[0.14, 24, 18]} /><Mott c={e ? '#4a2a5a' : '#7a4048'} /></mesh></group> })}
    <Agnir n={HNUTUR.length} litur={AEXLI} ljos={0.08} f={(i, t, o) => { const s = S(k.current * 34 - i, 0, 5); if (s < 0.03) return false; const p = HNUTUR[i]; o.position.set(...p); o.rotation.set(i, i * 2, 0); o.scale.setScalar(0.27 * s * (1 + 0.03 * Math.sin(t * 1.6 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    <mesh geometry={aed} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#a84850" transparent opacity={0.35} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} /></mesh>
    {/* Serótónín úr stökum frumum og úr hnútnum niður í æðina */}
    <Agnir n={26} litur={SERO} ljos={0.2} r={0.06} f={(i, t, o) => { const u = (slembi(i, 402) + t * 0.12) % 1, x = ROD[EC[i % 2]]; const n = S(u, 0.45, 0.6); o.position.set(x + 0.2 * Math.sin(i * 3) + n * (u - 0.45) * 4, 0.45 - 2.35 * S(u, 0, 0.55), 0.35 + 0.1 * Math.sin(i)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Agnir n={170} litur={SERO} ljos={0.2} r={0.065} f={(i, t, o) => { if (slembi(i, 403) > k.current) return false; const u = (slembi(i, 404) + t * 0.13) % 1, p = HNUTUR[i % 34], n = S(u, 0.1, 0.45); o.position.set(p[0] + S(u, 0.35, 1) * 3.2, p[1] + (-1.9 + 0.35 * (slembi(i, 405) - 0.5) - p[1]) * n, p[2] + 0.3 + 0.12 * Math.sin(i * 5)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Merki position={[-2.7, 2.15, 0]} texti="Innra borð þarmsins" flokkur="daufur" /><Merki position={[-3.1, -2.45, 0]} texti="Æð" flokkur="daufur" />
    <Merki key={v} position={[0, -2.95, 0]} texti={v ? 'Hnútur sem losar serótónín í sífellu' : 'Ein og ein fruma losar serótónín'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Lifrin sem sía ---------- */
/** Miðjar líkan og stillir lengstu hliðina á 1. */
const stilla = (g: THREE.BufferGeometry[]) => { const b = new THREE.Box3(); g.forEach((q) => { q.computeBoundingBox(); b.union(q.boundingBox!) }); const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()); return { c, k: 1 / Math.max(s.x, s.y, s.z) } }
const HJARTA: [string, string][] = [['hgatt', '#6a78b8'], ['hslegill', '#5a68a8'], ['vgatt', '#b05058'], ['vslegill', '#a04850'], ['osaed', '#b85a5a'], ['lungnastofn', '#6a78b8']]
const LEID = new THREE.CatmullRomCurve3([[-2.75, -1.35, 0.4], [-1.9, -1.55, 0.7], [-1, -0.9, 0.95], [-0.5, -0.1, 1.05], [0.35, 0.45, 0.95], [1.2, 0.35, 0.8], [2.1, 0.75, 0.75]].map((q) => new THREE.Vector3(...q)))
const MEIN: P3[] = [[-1.15, 0.2, 0.62], [-0.55, -0.35, 0.78], [-0.1, 0.35, 0.66], [-0.75, 0.62, 0.5], [0.35, 0.05, 0.55]]
export function Lifrarsian({ v }: Senueigindi) {
  const l = useNet('lifur'), h = useNet('hjarta'), k = useMjukt(v, 0.8), ls = useMemo(() => stilla([l.heil]), [l]), hs = useMemo(() => stilla(HJARTA.map(([n]) => h[n])), [h]), sl = useRef<THREE.Group>(null)
  const gorn = useMemo(() => slanga([[-3.5, -0.75, 0], [-2.5, -0.7, 0.15], [-2.35, -1.15, 0], [-3.4, -1.25, 0.1], [-3.5, -1.7, 0], [-2.5, -1.7, 0.1], [-2.3, -2.1, 0]], 0.23, 140), []), aed = useMemo(() => new THREE.TubeGeometry(LEID, 90, 0.15, 18), [])
  const bla = useMemo(() => new THREE.Color(SERO), []), gra = useMemo(() => new THREE.Color(NIDUR), [])
  useFrame(({ clock }) => { if (sl.current) sl.current.scale.setScalar(1.75 * hs.k * (1 + 0.035 * Math.max(0, Math.sin(clock.elapsedTime * 5)))) })
  return <Rammi y={0.4} snu={[0.08, -0.12, 0]}>
    <mesh geometry={gorn} raycast={() => null}><Mott c="#b07068" /></mesh>
    <mesh position={[-2.95, -1.2, 0.35]} geometry={FRUMA} scale={0.24} raycast={() => null}><Mott c={AEXLI} /></mesh>
    <group position={[-0.35, 0.15, 0]} scale={2.9 * ls.k}><mesh geometry={l.heil} position={ls.c.clone().negate()} renderOrder={3} raycast={() => null}><meshPhysicalMaterial color="#7a3a34" transparent opacity={0.62} depthWrite={false} roughness={0.7} envMapIntensity={0.25} /></mesh></group>
    <group ref={sl} position={[2.55, 0.85, 0.1]} scale={1.75 * hs.k}>{HJARTA.map(([n, c]) => <mesh key={n} geometry={h[n]} position={hs.c.clone().negate()} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={c} transparent opacity={0.6} depthWrite={false} roughness={0.6} envMapIntensity={0.25} /></mesh>)}</group>
    <mesh geometry={aed} renderOrder={5} raycast={() => null}><meshPhysicalMaterial color="#6a78c0" transparent opacity={0.22} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} /></mesh>
    <Agnir n={5} litur={AEXLI} ljos={0.12} f={(i, t, o) => { const s = S(k.current * 5 - i, 0, 1); if (s < 0.03) return false; o.position.set(...MEIN[i]); o.scale.setScalar((0.2 + 0.05 * (i % 3)) * s * (1 + 0.03 * Math.sin(t * 2 + i))) }}><primitive object={FRUMA} attach="geometry" /></Agnir>
    {/* Serótónín úr þarminum. Lifrin breytir því í óvirkt efni. */}
    <Agnir n={90} litur="#fff" ljos={0} r={0.07} lita={(i, c) => { c.copy(bla); if (i % 90 > 44) c.copy(gra) }} f={(i, t, o) => { const j = i % 45, u = (slembi(j, 411) + t * 0.09) % 1, inn = u < 0.5; if (i < 45 ? !inn : inn) return false; LEID.getPoint(u, o.position); o.position.y += 0.18 * (slembi(j, 412) - 0.5); o.position.z += 0.12 * (slembi(j, 413) - 0.5); o.scale.setScalar((inn ? 1 : 0.62) * Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={130} litur={SERO} ljos={0.22} r={0.07} f={(i, t, o) => { if (slembi(i, 414) > k.current) return false; const m = MEIN[i % 5], u = (slembi(i, 415) + t * 0.14) % 1, s = S(u, 0, 0.35); LEID.getPoint(0.55 + 0.45 * u, o.position); o.position.set(m[0] + (o.position.x - m[0]) * s, m[1] + (o.position.y - m[1]) * s + 0.2 * (slembi(i, 416) - 0.5), 0.35 + m[2] + (o.position.z - m[2] - 0.35) * s); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
    <Merki position={[-2.9, -0.2, 0]} texti="Þarmur" flokkur="daufur" /><Merki position={[-0.6, 1.6, 0]} texti="Lifur" flokkur="daufur" /><Merki position={[2.6, 2.15, 0]} texti="Hjarta" flokkur="daufur" />
    <Merki key={v} position={[0.2, -2.85, 0]} texti={v ? 'Serótónín kemst fram hjá lifrinni' : 'Lifrin brýtur serótónínið niður'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Þríblöðkulokan ---------- */
/** Eitt blað lokunnar, þynna sem sveigist inn að miðju. Lyklarnir eru opnun (0 til 1) og þykkt. */
const BLAD = (() => { const g = new THREE.BoxGeometry(1, 1, 1, 34, 34, 2); return g })()
function motaBlad(g: THREE.BufferGeometry, op: number, th: number, t: number) {
  const p = g.attributes.position as THREE.BufferAttribute, q = BLAD.attributes.position
  for (let i = 0; i < p.count; i++) {
    const a = (q.getX(i)) * 2.05, u = q.getY(i) + 0.5, h = q.getZ(i)
    /* u = 0 við hringinn, 1 við fríu brúnina */
    const stytt = 1 - 0.3 * th, ra = 1.62 * (1 - u * stytt * (1 - 0.62 * op)), dypt = -u * (0.35 + 1.05 * op) * stytt - 0.22 * Math.sin(u * Math.PI) * (1 - op) + 0.02 * Math.sin(t * 7 + a * 3) * op * u
    const hnod = th * 0.1 * (Math.sin(a * 5 + u * 7) * Math.sin(u * 9 + a * 2) + 0.6) * u, thykkt = 0.06 + 0.2 * th * u + hnod
    p.setXYZ(i, Math.sin(a * (1 - 0.12 * u)) * ra, dypt + h * thykkt, Math.cos(a * (1 - 0.12 * u)) * ra)
  }
  p.needsUpdate = true; g.computeVertexNormals()
}
export function Lokan({ v }: Senueigindi) {
  const k = useMjukt(v, 0.7), T = useRef(0), op = useRef(0), blod = useMemo(() => [0, 1, 2].map(() => BLAD.clone()), []), hvitt = useMemo(() => new THREE.Color('#c8b8a8'), []), ljost = useMemo(() => new THREE.Color('#a86a68'), []), efni = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.8, side: THREE.DoubleSide, envMapIntensity: 0.25 }), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const f = (T.current / 2.6) % 1, opin = S(f, 0.02, 0.14) * (1 - S(f, 0.5, 0.6)); op.current = opin; const x = opin * (1 - 0.5 * k.current) + 0.3 * k.current * (1 - opin); blod.forEach((g) => motaBlad(g, x, k.current, T.current)); efni.color.copy(ljost).lerp(hvitt, k.current) })
  return <Rammi y={0.45} snu={[0.62, -0.25, 0]}>
    <mesh rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><torusGeometry args={[1.68, 0.17, 24, 110]} /><Mott c="#7a3a44" /></mesh>
    {blod.map((g, i) => <group key={i} rotation={[0, (i * Math.PI * 2) / 3, 0]}><mesh geometry={g} material={efni} raycast={() => null} /></group>)}
    <Agnir n={48} litur="#5a6ab8" ljos={0.15} r={0.1} f={(i, _t, o) => { const u = (slembi(i, 421) + T.current / 2.6) % 1, f = (T.current / 2.6) % 1; if (f > 0.58) { if (slembi(i, 422) > 0.55) return false; const a = i * 2.4, r = 1.3 * Math.sqrt(slembi(i, 423)); o.position.set(Math.cos(a) * r, 0.5 + 1.1 * slembi(i, 424) , Math.sin(a) * r); return } const a = i * 2.4, r = 0.62 * Math.sqrt(slembi(i, 423)) * (1 - 0.35 * k.current), y = 1.6 - 3.7 * ((u + 0.4) % 1); o.position.set(Math.cos(a) * r, y, Math.sin(a) * r); o.scale.setScalar(S(f, 0.02, 0.1)) }} />
    {/* Lekinn til baka upp um miðjuna */}
    <Agnir n={36} litur="#d86a50" ljos={0.28} r={0.085} f={(i, _t, o) => { const f = (T.current / 2.6) % 1; if (f < 0.58 || slembi(i, 425) > k.current) return false; const u = (f - 0.58) / 0.42, w = u * 1.5 - slembi(i, 426) * 0.5; if (w < 0 || w > 1) return false; const a = i * 2.4, r = 0.18 + 0.55 * w; o.position.set(Math.cos(a) * r * slembi(i, 427), -1.1 + 2.9 * w, Math.sin(a) * r * slembi(i, 427)); o.scale.setScalar(Math.min(1, w * 8, (1 - w) * 5)) }} />
    <Merki position={[-2.4, 1.35, 0]} texti="Hægri gátt" flokkur="daufur" /><Merki position={[-2.4, -1.5, 0]} texti="Hægra hvolf" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0.4]} texti={v ? 'Stíf blöð sem leka' : 'Blöðin lokast þétt'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Trýptófanið ---------- */
const TIL_S = new THREE.CatmullRomCurve3([[-3.4, 0, 0], [-1.4, 0, 0], [0.2, 0.75, 0], [2.4, 1.05, 0]].map((q) => new THREE.Vector3(...q))), TIL_N = new THREE.CatmullRomCurve3([[-3.4, 0, 0], [-1.4, 0, 0], [0.2, -0.75, 0], [2.4, -1.05, 0]].map((q) => new THREE.Vector3(...q)))
export function Tryptofanid({ v }: Senueigindi) {
  const k = useMjukt(v ? 0.7 : 0.01, 0.9), N = 200, ror = useMemo(() => [new THREE.TubeGeometry(TIL_S, 90, 0.36, 22), new THREE.TubeGeometry(TIL_N, 90, 0.36, 22)], []), tr = useMemo(() => new THREE.Color(TRYP), []), se = useMemo(() => new THREE.Color(SERO), []), ni = useMemo(() => new THREE.Color(NIAS), []), U = useMemo(() => new Float32Array(N), [])
  return <Rammi y={0.35} snu={[0.1, -0.15, 0]}>
    {ror.map((g, i) => <mesh key={i} geometry={g} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={i ? NIAS : SERO} transparent opacity={0.13} depthWrite={false} side={THREE.DoubleSide} roughness={0.5} /></mesh>)}
    <Agnir n={N} litur="#fff" ljos={0} lita={(i, c) => { const s = S(U[i], 0.42, 0.62); c.copy(tr).lerp((i * 0.618) % 1 < k.current ? se : ni, s) }} f={(i, t, o) => { const u = (slembi(i, 431) + t * 0.08) % 1; U[i] = u; ((i * 0.618) % 1 < k.current ? TIL_S : TIL_N).getPoint(u, o.position); const a = i * 2.4, r = 0.25 * Math.sqrt(slembi(i, 432)); o.position.y += Math.cos(a) * r; o.position.z += Math.sin(a) * r; o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><icosahedronGeometry args={[0.095, 1]} /></Agnir>
    <Merki position={[-3, 0.75, 0]} texti="Trýptófan" flokkur="daufur" /><Merki position={[2.4, 1.8, 0]} texti="Serótónín" flokkur="daufur" /><Merki position={[2.4, -1.8, 0]} texti="Níasín og fleira" flokkur="daufur" />
    <Merki key={v} position={[0, -2.7, 0]} texti={v ? 'Allt að 70% verða að serótóníni' : 'Um 1% verður að serótóníni'} flokkur="fremst" />
  </Rammi>
}

export const Hlutfollin = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[74, 69, 41, 37][v]} lit={['#c85a5a', '#c8904a', '#5a98b8', '#9a6ab8'][v]} />

/* ---------- Lyfin á æxlisfrumunni ---------- */
const VIDT = [0.35, 1.0, 1.6, 2.2, 2.85]
/** v: 0 án lyfs, 1 lyf sem líkist sómatóstatíni situr á viðtökum, 2 telótristat situr í ensíminu. */
export function Lyfin({ v }: Senueigindi) {
  const los = useMjukt([1, 0.28, 0.4][v], 0.9), smid = useMjukt(v === 2 ? 0.25 : 1, 1), ssa = useMjukt(v === 1 ? 1 : 0, 1.1), telo = useMjukt(v === 2 ? 1 : 0, 1.1), t0 = useTimi(v)
  return <Rammi y={0.35} snu={[0.1, -0.15, 0]}>
    <mesh geometry={FRUMA} scale={[1.95, 1.85, 1.6]} renderOrder={4} raycast={() => null}><Himna c={AEXLI} o={0.32} /></mesh>
    <mesh geometry={FRUMA} position={[-0.35, -0.95, -0.35]} scale={0.55} raycast={() => null}><Mott c="#4a2a5a" /></mesh>
    {/* Ensímið sem breytir trýptófani */}
    <group position={[-0.75, 0.35, 0.55]}><mesh rotation={[0, 0, 0.3]} raycast={() => null}><torusGeometry args={[0.36, 0.17, 20, 48, 5.1]} /><Mott c="#5a8a7a" /></mesh></group>
    <Agnir n={1} litur={LYF} ljos={0.12} f={(_i, t, o) => { const s = telo.current; if (s < 0.03) return false; const e = S(t0.current, 0.2, 1.6); o.position.set(-0.75 - 2 * (1 - e), 0.35 + 1.6 * (1 - e), 0.62); o.rotation.set(0, t * 0.4, 0); o.scale.setScalar(s) }}><icosahedronGeometry args={[0.25, 1]} /></Agnir>
    <Agnir n={36} litur={TRYP} ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 441) + t * 0.12) % 1; o.position.set(-3.5 + 2.7 * u, 0.35 + 1 * (slembi(i, 442) - 0.5) * (1 - u), 0.55 + 0.5 * (slembi(i, 443) - 0.5) * (1 - u)); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><icosahedronGeometry args={[0.09, 1]} /></Agnir>
    {/* Serótónín í blöðrum og út úr frumunni */}
    <Agnir n={16} litur="#c89060" ljos={0.08} f={(i, t, o) => { if (slembi(i, 444) > 0.25 + 0.75 * smid.current) return false; const a = i * 2.4, r = 0.75 * Math.sqrt(slembi(i, 445)); o.position.set(0.6 + Math.cos(a) * r, 0.1 + Math.sin(a) * r * 1.2 + 0.03 * Math.sin(t + i), 0.45 + 0.4 * (slembi(i, 446) - 0.5)); o.scale.setScalar(1) }}><sphereGeometry args={[0.17, 22, 16]} /></Agnir>
    <Agnir n={120} litur={SERO} ljos={0.22} r={0.065} f={(i, t, o) => { if (slembi(i, 447) > los.current) return false; const u = (slembi(i, 448) + t * 0.15) % 1, a = (slembi(i, 449) - 0.5) * 1.7; o.position.set(1.05 + 2.6 * u, Math.sin(a) * (0.6 + 1.9 * u), 0.45 + (slembi(i, 450) - 0.5) * 0.8); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {VIDT.map((a, i) => <group key={i} position={[Math.cos(a) * 1.96, Math.sin(a) * 1.86, 0.25]} rotation={[0, 0, a - Math.PI / 2]}><mesh raycast={() => null}><cylinderGeometry args={[0.15, 0.1, 0.32, 24]} /><Mott c="#5a80b0" /></mesh></group>)}
    <Agnir n={5} litur={LYF} ljos={0.12} f={(i, t, o) => { const s = ssa.current; if (s < 0.03) return false; const e = S(t0.current, 0.1 + i * 0.2, 1.3 + i * 0.2), a = VIDT[i], r = 1 + 0.55 * (1 - e); o.position.set(Math.cos(a) * 2.24 * r, Math.sin(a) * 2.13 * r, 0.28); o.rotation.set(t * 0.3, i, 0); o.scale.setScalar(s * Math.min(1, e * 4)) }}><icosahedronGeometry args={[0.17, 1]} /></Agnir>
    <Merki position={[-3, 1.35, 0]} texti="Trýptófan" flokkur="daufur" /><Merki position={[3, 1.75, 0]} texti="Serótónín" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={['Fruman losar serótónín í sífellu', 'Lyf á viðtökunum hemja losunina', 'Ensímið er stíflað og minna verður til'][v]} flokkur="fremst" />
  </Rammi>
}

export const Fjoldinn = () => <Punktar n={1000} b={40} lit={3} c={SERO} merki="Um 3 á hverja milljón á ári" />
