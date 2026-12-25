import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Aedabutur } from '../../hormon/Ahrif'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, Kjarni, lerp } from './sameiginlegt/grunnur'
import { SELLA, veggur } from './sameiginlegt/saltsyrufruma'

const HIST = '#ff7a4d', LYFL = '#8fd6ff', SYRA = '#e6ff4a'

/* ---------- Sýrufruma þar sem dælurnar ferðast í blöðrum ---------- */
/** Blaðra með dælu: a er sætið við rásina, h snúningurinn þar og b hvíldarstaðurinn. */
const BLODRUR: { a: P3; h: number; b: P3 }[] = [
  { a: [-0.76, 1.5, 0], h: -Math.PI / 2, b: [-1.75, 1.45, 0.1] }, { a: [-0.76, 0.75, 0], h: -Math.PI / 2, b: [-2.05, 0.7, 0.2] }, { a: [-0.72, 0, 0], h: -Math.PI / 2, b: [-1.45, 0.3, 0.1] }, { a: [-0.45, -0.9, 0], h: -0.6, b: [-1.2, -0.75, 0.2] },
  { a: [0.45, -0.9, 0], h: 0.6, b: [0.75, -1.65, 0.2] }, { a: [0.72, 0, 0], h: Math.PI / 2, b: [1.55, -0.35, 0.1] }, { a: [0.76, 0.75, 0], h: Math.PI / 2, b: [2.05, 0.55, 0.2] }, { a: [0.76, 1.5, 0], h: Math.PI / 2, b: [1.6, 1.4, 0.1] },
]
const VIDT = [0.75, -0.25, -1.25], GRANNI: P3 = [-4.75, -0.1, 0]
export function Dvali({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.55), daela = useNet('mark-omeprazol'), vidt = useNet('mark-famotidin')
  const hm = useVef({ a: '#d58ea6', b: '#96496c', tid: 3, hryf: 0.012, gljai: 0.6 }), um = useVef({ a: '#6f3350', b: '#421a37', tid: 1.4, hryf: 0.03, gljai: 0.2 }), da = useVef({ a: '#e0b04e', b: '#8a5c18', tid: 2.4, hryf: 0.03 }), vt = useVef({ a: '#c0607a', b: '#5e2238', tid: 2.4, hryf: 0.03 }), gr = useVef({ a: '#a8683a', b: '#5e3214', tid: 2, hryf: 0.04, gljai: 0.35 })
  const bl = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e8a8c0', transparent: true, opacity: 0.42, roughness: 0.3, clearcoat: 0.7, depthWrite: false }), [])
  const g = useMemo(() => {
    const flotur = new THREE.ShapeGeometry(new THREE.Shape(new THREE.CatmullRomCurve3(SELLA.map((p) => new THREE.Vector3(...p)), false, 'centripetal').getSpacedPoints(160).map((p) => new THREE.Vector2(p.x, p.y))))
    const e = new THREE.IcosahedronGeometry(1.05, 24), p = e.attributes.position, v = new THREE.Vector3()
    for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.05 * Math.sin(v.x * 2.6 + 1) * Math.cos(v.y * 2.2); p.setXYZ(i, v.x * k * 0.92, v.y * k * 1.3, v.z * k * 0.8) } e.computeVertexNormals()
    return { flotur, vegg: veggur(SELLA, 1.5), e }
  }, [])
  const hopar = useRef<(THREE.Group | null)[]>([]), kulur = useRef<(THREE.Mesh | null)[]>([])
  /** 1 þegar dælan er við rásina, 0 þegar hún hvílist. Ein dæla helst alltaf í gangi. */
  const uti = (i: number) => i === 5 ? 1 : 1 - mjuk(0.08 + i * 0.07, 0.42 + i * 0.07, L.current)
  useFrame(({ clock }) => { const t = clock.elapsedTime; BLODRUR.forEach((b, i) => { const h = hopar.current[i], k = kulur.current[i], u = uti(i); if (!h || !k) return; h.position.set(lerp(b.b[0], b.a[0], u) + (1 - u) * 0.05 * Math.sin(t * 0.9 + i * 2), lerp(b.b[1], b.a[1], u) + (1 - u) * 0.05 * Math.cos(t * 0.8 + i), lerp(b.b[2], b.a[2], u)); h.rotation.z = b.h; const s = 1 - mjuk(0.72, 1, u); k.scale.setScalar(Math.max(0.001, s)); k.visible = s > 0.01 }) })
  return <group position={sima ? [0.35, 1.3, 0] : [1.35, 0.15, 0]} scale={sima ? 0.5 : 0.84}>
    <mesh geometry={g.flotur} material={um} position={[0, 0, -1.45]} raycast={() => null} /><mesh geometry={g.vegg} material={hm} position={[0, 0, -1.5]} raycast={() => null} />
    <Kjarni p={[-0.1, -2, -0.75]} r={0.5} />
    {BLODRUR.map((b, i) => <group key={i} ref={(q) => { hopar.current[i] = q }} rotation={[0, 0, b.h]}><mesh geometry={daela.mark} material={da} scale={0.105} raycast={() => null} /><mesh ref={(q) => { kulur.current[i] = q }} material={bl} raycast={() => null} renderOrder={3}><sphereGeometry args={[0.4, 36, 26]} /></mesh></group>)}
    {/* Nágrannafruman með histamíni */}
    <mesh geometry={g.e} material={gr} position={GRANNI} raycast={() => null} /><Kjarni p={[GRANNI[0] - 0.25, GRANNI[1] + 0.65, 0.62]} r={0.32} />
    <Agnir n={34} litur={HIST} ljos={0.35} f={(i, t, o) => { const a = slembi(i, 700) * 6.283, r = 0.62 * Math.sqrt(slembi(i, 701)), x = Math.cos(a) * r, y = Math.sin(a) * r * 1.1 - 0.4; o.position.set(GRANNI[0] + x, GRANNI[1] + y, 0.84 * Math.sqrt(Math.max(0.1, 1 - (x * x) / 0.95 - (y * y) / 1.9)) + 0.02 * Math.sin(t * 2 + i)); o.scale.setScalar(1) }}><sphereGeometry args={[0.075, 18, 14]} /></Agnir>
    {VIDT.map((y, i) => <mesh key={i} geometry={vidt.mark} material={vt} position={[-3.12, y, 0.15]} rotation={[0, 0, Math.PI / 2]} scale={0.2} raycast={() => null} />)}
    {/* Histamín fer á milli frumnanna */}
    <Agnir n={33} litur={HIST} ljos={0.8} r={0.06} f={(i, t, o) => { const u = (slembi(i, 702) + t * 0.16) % 1, y0 = GRANNI[1] + (slembi(i, 703) - 0.5) * 1.5, k = mjuk(0, 0.7, u), hv = L.current > 0.5, yv = VIDT[i % 3]; o.position.set(lerp(-3.9, hv ? -3.62 : -3.4, k) + (hv ? -0.15 * Math.sin(u * 9 + i) * k : 0), lerp(y0, yv + (hv ? (slembi(i, 704) - 0.5) * 1.3 : 0), k), 0.35); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* cAMP inni í frumunni */}
    <Agnir n={48} litur="#ffe27a" ljos={0.8} f={(i, t, o) => { if (slembi(i, 705) < L.current * 0.93) return false; const u = (slembi(i, 706) + t * 0.17) % 1, b = BLODRUR[i % 4].b, y = VIDT[i % 3]; o.position.set(lerp(-2.7, b[0] + 0.3, u) , lerp(y, b[1], mjuk(0.1, 1, u)) + 0.12 * Math.sin(u * 8 + i), 0.35 + 0.2 * slembi(i, 707)); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><octahedronGeometry args={[0.07, 0]} /></Agnir>
    {/* Sýran, aðeins frá dælum sem eru við rásina */}
    <Agnir n={144} litur={SYRA} ljos={0.75} r={0.062} f={(i, t, o) => { const d = i % 8, b = BLODRUR[d]; if (uti(d) < 0.97) return false; const u = (slembi(i, 708) + t * 0.11) % 1, s = Math.sign(b.a[0]), q = mjuk(0, 0.25, u)
      if (u < 0.55) o.position.set(lerp(b.a[0] - s * 0.35, (slembi(i, 709) - 0.5) * 0.7, q), lerp(b.a[1], 2.4, mjuk(0.08, 0.55, u)), 0.05 + slembi(i, 710) * 0.3)
      else { const w = (u - 0.55) / 0.45; o.position.set((slembi(i, 709) - 0.5) * (0.7 + w * 9), 2.4 + w * 1.5 * (0.4 + slembi(i, 711)), (slembi(i, 710) - 0.6) * 2 * w) }
      o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 6)) }} />
    {lyf && <Agnir n={3 + 26} litur={LYFL} ljos={0.6} f={(i, t, o) => { if (i < 3) { const k = mjuk(0, 1, (L.current - 0.04 * i) / 0.45); o.position.set(lerp(-3.7, -3.33, k), lerp(-3.2, VIDT[i], k), lerp(0.9, 0.42, k)); o.rotation.set(0.3, i, 0.4); o.scale.setScalar(1.25 * mjuk(0, 0.2, k)); return } const u = (slembi(i, 712) + t * 0.08) % 1; o.position.set(lerp((slembi(i, 713) - 0.5) * 9 - 1, -3.75 + 0.3 * slembi(i, 714), mjuk(0.1, 0.8, u)), lerp(-3.3, 0.9, u), 0.6); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5) * L.current) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>}
    <group position={[-0.8, -3.4, -0.4]}><Aedabutur y={0} r={0.42} l={13} korn={24} /></group>
    <Merki position={[-4.75, 1.65, 0.3]} texti="Nágrannafruma" flokkur="daufur" />
    <Merki position={[-3.3, 0.8, 0.4]} hlid={65} texti={lyf ? 'Lyfið situr í viðtakanum' : 'H2-viðtaki'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={lyf ? [2.05, 0.6, 0.4] : [0.8, 0.75, 0.3]} hlid={70} texti={lyf ? 'Dælur bíða í blöðrum' : 'Dælurnar vinna við rásina'} flokkur="lina fremst" />
    <Merki position={[1.8, -1.85, 0.2]} texti="Sýrufruma" flokkur="daufur" />
    <Merki position={[-1.5, 3.05, 0]} texti={lyf ? 'Lítil sýra' : 'Sýra út í magann'} flokkur="" />
  </group>
}

/* ---------- Magi og vélinda, skorin í tvennt ---------- */
type Q = [number, number]
const UTAN: Q[] = [[-0.42, 4], [-0.42, 2.9], [-0.36, 2.25], [-0.42, 1.8], [-0.75, 0.9], [-1.05, -0.1], [-1.5, -0.85], [-2.3, -1.05], [-3.1, -0.85], [-3.6, -1.05]], INNAN: Q[] = [[-3.5, -1.85], [-3, -1.75], [-2.2, -2.1], [-1.1, -2.3], [0.2, -2.05], [1.3, -1.2], [1.95, 0], [2.1, 1.2], [1.75, 2.15], [1.15, 2.5], [0.65, 2.42], [0.42, 2.5], [0.36, 2.8], [0.36, 3.2], [0.36, 4]], YTRI: Q[] = [[-3.5, -2.15], [-3, -2.05], [-2.2, -2.4], [-1.1, -2.6], [0.3, -2.35], [1.5, -1.42], [2.24, -0.1], [2.4, 1.2], [2, 2.36], [1.2, 2.82], [0.8, 2.86], [0.64, 3.05], [0.62, 3.4], [0.62, 4]]
const ferill = (p: Q[], n: number) => new THREE.CatmullRomCurve3(p.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'centripetal').getSpacedPoints(n).map((v) => new THREE.Vector2(v.x, v.y))
/** Veggir, vökvi og skaddaða slímhúðin í skornum maga. Gaviscon notar sömu lögun. */
export function magalogun() {
  const u = ferill(UTAN, 90), i = ferill(INNAN, 160), th = 0.26, haegt = (c: THREE.Vector2[]) => c.map((p, k) => { const a = c[Math.max(0, k - 1)], b = c[Math.min(c.length - 1, k + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1; return new THREE.Vector2(p.x + ((b.y - a.y) / l) * th, p.y - ((b.x - a.x) / l) * th) })
  // Báðar línurnar eru raktar þannig að holið er vinstra megin við stefnuna. Hliðrun til hægri fer því út í vegginn.
  const st = (c: THREE.Vector2[], y = haegt(c)) => new THREE.ExtrudeGeometry(new THREE.Shape([...c, ...y.reverse()]), { depth: 1.5, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, bevelSegments: 4 })
  const hol = [...u, ...i], bak = new THREE.ShapeGeometry(new THREE.Shape(hol)), Y = 0.35
  const botn = hol.filter((p) => p.y < 1.9 && p.x > -2.6).map((p) => new THREE.Vector2(p.x * 0.985, Math.min(p.y, Y + 0.05)))
  const vokvi = new THREE.ExtrudeGeometry(new THREE.Shape(botn), { depth: 1.15, bevelEnabled: false })
  const svidi = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0.4, 2.6, 0], [0.36, 2.9, 0], [0.36, 3.9, 0]].map((q) => new THREE.Vector3(...q as P3))), 40, 0.1, 14), svidi2 = new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-0.37, 2.35, 0], [-0.42, 2.9, 0], [-0.42, 3.9, 0]].map((q) => new THREE.Vector3(...q as P3))), 40, 0.1, 14)
  return { a: st(u), b: st(i, ferill(YTRI, 160)), bak, vokvi, svidi, svidi2, y0: vokvi.attributes.position.array.slice() as Float32Array, Y }
}
export function Bakflaedi({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), T = useTimi(0), LOTA = 4.2
  const vegg = useVef({ a: '#d08078', b: '#7c343a', tid: 2, hryf: 0.05, gljai: 0.5 }), slim = useVef({ a: '#8f464c', b: '#54222c', tid: 1.6, hryf: 0.09, gljai: 0.35 }), hring = useVef({ a: '#a85048', b: '#5c2028', tid: 3, hryf: 0.05, gljai: 0.4 })
  const syra = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8f9a1c', roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.88 }), []), sar = useMemo(() => new THREE.MeshStandardMaterial({ color: '#c0281c', emissive: '#ff3a1e', emissiveIntensity: 0.5, transparent: true, opacity: 0, depthWrite: false }), []), litir = useMemo(() => [new THREE.Color('#8f9a1c'), new THREE.Color('#5a6a6e')], [])
  const g = useMemo(magalogun, [])
  const v = useRef<THREE.Mesh>(null), s1 = useRef<THREE.Mesh>(null), s2 = useRef<THREE.Mesh>(null)
  const upp = (t: number) => mjuk(0.3, 1.1, t) * (1 - mjuk(1.7, 3, t))
  useFrame(() => {
    const t = T.current, l = t % LOTA, p = g.vokvi.attributes.position as THREE.BufferAttribute; syra.color.copy(litir[0]).lerp(litir[1], L.current); sar.opacity = lerp(0.62, 0.1, L.current) * (0.45 + 0.55 * mjuk(0.6, 1.4, l) * (1 - mjuk(2.8, 4.1, l)))
    for (let i = 0; i < p.count; i++) { const y = g.y0[i * 3 + 1], x = g.y0[i * 3]; p.setY(i, Math.min(y, g.Y - 0.55 * L.current + 0.05 * Math.sin(x * 3 + t * 2.4))) } p.needsUpdate = true
    ;[s1, s2].forEach((r, i) => { if (r.current) r.current.position.x = (i ? 0.47 : -0.5) * (1 + 0.14 * upp(l)) })
  })
  return <group position={sima ? [0.15, 1.05, 0] : [1.35, -0.45, 0]} scale={sima ? 0.6 : 0.88}>
    <mesh geometry={g.bak} material={slim} position={[0, 0, -1.35]} raycast={() => null} /><mesh geometry={g.a} material={vegg} position={[0, 0, -1.4]} raycast={() => null} /><mesh geometry={g.b} material={vegg} position={[0, 0, -1.4]} raycast={() => null} />
    <mesh ref={v} geometry={g.vokvi} material={syra} position={[0, 0, -1.3]} raycast={() => null} />
    <mesh geometry={g.svidi} material={sar} position={[0, 0, 0.05]} raycast={() => null} renderOrder={4} /><mesh geometry={g.svidi2} material={sar} position={[0, 0, 0.05]} raycast={() => null} renderOrder={4} />
    {[s1, s2].map((r, i) => <mesh key={i} ref={r} material={hring} position={[i ? 0.55 : -0.55, 2.98, -0.02]} raycast={() => null}><capsuleGeometry args={[0.15, 0.42, 12, 24]} /></mesh>)}
    {/* Sýruagnir í maganum */}
    <Agnir n={90} litur={SYRA} ljos={0.5} r={0.05} f={(i, t, o) => { if (slembi(i, 715) < L.current * 0.8) return false; const a = slembi(i, 716) * 6.283 + t * 0.15, r = Math.sqrt(slembi(i, 717)); o.position.set(0.35 + Math.cos(a) * r * 1.05, -0.95 + Math.sin(a) * r * 0.85, -0.05 + 0.15 * slembi(i, 718)); o.scale.setScalar(1) }} />
    {/* Skvettan upp í vélinda. Jafn mikið fer upp en minna af því er sýra. */}
    {['#a9b030', '#6f8288'].map((c, h2) => <Agnir key={c} n={70} litur={c} ljos={0.1} f={(i, _t, o) => { if ((slembi(i, 728) < L.current * 0.85 ? 1 : 0) !== h2) return false; const l = T.current % LOTA, h = 0.55 + 0.45 * slembi(i, 719), y = upp(l - slembi(i, 720) * 0.35); if (y < 0.02) return false; o.position.set(lerp(0.4, -0.03, mjuk(0, 0.5, y)) + (slembi(i, 721) - 0.5) * lerp(1.9, 0.5, mjuk(0, 0.55, y)), lerp(0.2, 0.6 + 3.1 * h, y), -0.3 + 0.4 * slembi(i, 722)); o.scale.setScalar(0.6 + 0.7 * slembi(i, 723)) }}><sphereGeometry args={[0.095, 20, 16]} /></Agnir>)}
    <Agnir n={50} litur={SYRA} ljos={0.8} r={0.05} f={(i, _t, o) => { if (slembi(i, 724) < L.current * 0.8) return false; const l = T.current % LOTA, y = upp(l - slembi(i, 725) * 0.35); if (y < 0.02) return false; o.position.set(lerp(0.4, -0.03, mjuk(0, 0.5, y)) + (slembi(i, 726) - 0.5) * lerp(1.9, 0.5, mjuk(0, 0.55, y)), lerp(0.2, 0.6 + 3.1 * (0.5 + 0.5 * slembi(i, 727)), y), 0.2); o.scale.setScalar(1) }} />
    <Merki position={[0.4, 3.3, 0.2]} hlid={70} texti={lyf ? 'Slímhúðin ertist minna' : 'Sýran brennir'} flokkur="lina fremst" />
    <Merki position={[-0.6, 2.98, 0.1]} hlid={-60} texti="Hringvöðvi" flokkur="lina" />
    <Merki position={[-0.45, 3.75, 0.1]} hlid={-60} texti="Vélinda" flokkur="lina daufur" />
    <Merki position={[1.95, -0.6, 0.2]} hlid={60} texti={lyf ? 'Minni sýra' : 'Mikil sýra'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[-3, -2.35, 0.1]} texti="Til skeifugarnar" flokkur="daufur" />
  </group>
}

/** Miðgildi sýrustigs í maga yfir sólarhring á fyrsta og síðasta degi. */
export function Tholferill() {
  const X = (d: number) => 40 + ((d - 1) / 27) * 250, Y = (p: number) => 96 - ((p - 1) / 3) * 80
  return <svg viewBox="0 0 340 122" className="ferilgraf" role="img" aria-label="Sýrustig í maga lækkar úr 3,2 á fyrsta degi í 1,9 á degi 28 þótt lyfið sé tekið á hverju kvöldi">
    <path className="as" d="M22 10V98H328" /><path d={`M${X(1)} ${Y(3.2)}L${X(28)} ${Y(1.9)}`} fill="none" stroke={LYFL} strokeWidth="2.5" strokeDasharray="5 5" />
    {[[1, 3.2, '3,2'], [28, 1.9, '1,9']].map(([d, p, t]) => <g key={d}><circle cx={X(d as number)} cy={Y(p as number)} r="5.5" fill={LYFL} /><text x={X(d as number) + 11} y={Y(p as number) - 6} style={{ fill: LYFL }}>{t}</text></g>)}
    <text x={X(1)} y={116} textAnchor="middle">Dagur 1</text><text x={X(28)} y={116} textAnchor="middle">Dagur 28</text>
  </svg>
}
