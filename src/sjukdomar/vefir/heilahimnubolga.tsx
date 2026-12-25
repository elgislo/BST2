import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Bordi } from './sameiginlegt/bordi'

/** bb: bakteríur í blóði. bs: bakteríur í vökvanum. ne: daufkyrningar. gr: gröftur. th: bólga í heilanum. am: sýklalyf. dx: dexametasón. mo: mótefni eftir bólusetningu. */
const STIG = [
  { bb: 0, bs: 0, ne: 0, gr: 0, th: 0, am: 0, dx: 0, mo: 0, merki: 'Tær vökvi', glas: 'Tær mænuvökvi' },
  { bb: 1, bs: 0, ne: 0, gr: 0, th: 0, am: 0, dx: 0, mo: 0, merki: 'Bakteríur í blóðinu', glas: 'Tær mænuvökvi' },
  { bb: 0.8, bs: 0.6, ne: 0.15, gr: 0.12, th: 0.05, am: 0, dx: 0, mo: 0, merki: 'Þær komast út í vökvann', glas: 'Örlítið gruggugur' },
  { bb: 0.7, bs: 1, ne: 1, gr: 0.75, th: 0.35, am: 0, dx: 0, mo: 0, merki: 'Gröftur á milli himnanna', glas: 'Gruggugur mænuvökvi' },
  { bb: 0.7, bs: 1, ne: 1, gr: 1, th: 1, am: 0, dx: 0, mo: 0, merki: 'Heilinn bólgnar', glas: 'Gruggugur mænuvökvi' },
  { bb: 0, bs: 0.08, ne: 0.6, gr: 0.4, th: 0.35, am: 1, dx: 0, mo: 0, merki: 'Bakteríurnar deyja', glas: 'Verður tærari' },
  { bb: 0, bs: 0.08, ne: 0.25, gr: 0.2, th: 0.08, am: 0.7, dx: 1, mo: 0, merki: 'Minni bólga', glas: 'Verður tærari' },
  { bb: 0.8, bs: 0, ne: 0, gr: 0, th: 0, am: 0, dx: 0, mo: 1, merki: 'Mótefni grípa þær í blóðinu', glas: 'Tær mænuvökvi' },
]
const X0 = -2.75, X1 = 2.35, YS = 1.0, YA = 0.5, TAU = Math.PI * 2, HEILI = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'bru', 'maenukylfa']
/** Himnurnar umhverfis heilann í þversniði, heilinn og sýni af mænuvökva við hliðina. */
export function Himnur({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), bf = useNet('blodfrumur'), h = useNet('heili'), BB = useMjukt(a.bb, 0.7), BS = useMjukt(a.bs, 0.5), NE = useMjukt(a.ne, 0.5), GR = useMjukt(a.gr, 0.45), TH = useMjukt(a.th, 0.5), AM = useMjukt(a.am, 0.7), DX = useMjukt(a.dx, 0.7), MO = useMjukt(a.mo, 0.6), heili = useRef<THREE.Group>(null), T = useRef(0)
  const bein = useVef({ a: '#b8a47e', b: '#7c6848', tid: 5, hryf: 0.012, gljai: 0.25 }), dura = useVef({ a: '#a8845e', b: '#74543a', tid: 6, hryf: 0.02, gljai: 0.4 }), arak = useVef({ a: '#b890a0', b: '#805868', tid: 5, hryf: 0.01, gljai: 0.6 }), pia = useVef({ a: '#c07a80', b: '#8c4a54', tid: 5, hryf: 0.01, gljai: 0.7 }), grar = useVef({ a: '#a87a80', b: '#744c58', tid: 3, hryf: 0.02, gljai: 0.4 }), hvit = useVef({ a: '#c0ac98', b: '#8c7868', tid: 3, hryf: 0.02, gljai: 0.3 }), neu = useVef({ a: '#c0b0d8', b: '#7c6aa0', tid: 4, hryf: 0.02, gljai: 0.4 }), bakt = useVef({ a: '#e08a3a', b: '#9c5216', tid: 5, hryf: 0.01, gljai: 0.5 })
  const e = useMemo(() => {
    const u = { G: { value: 0 } }, m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.42, clearcoat: 0.5, ...x }), g = { transparent: true, depthWrite: false }
    const heili = m('#a87076', { clearcoat: 0.3, envMapIntensity: 0.4 })
    heili.onBeforeCompile = (q) => {
      q.uniforms.uG = u.G; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvS = position;')
      q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vS; uniform float uG;').replace('#include <color_fragment>', '#include <color_fragment>\nfloat n = .5 + .25*sin(vS.x*9. + 2.*sin(vS.z*7.)) + .25*sin(vS.z*11. + vS.y*8. + 1.7*sin(vS.x*6.)); float k = smoothstep(n - .12, n + .12, uG*1.25 - .12 - .25*(vS.y - 6.9)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.62,.58,.24), k*.85);')
    }
    return { u, heili, aed: m('#c0343c', { ...g, opacity: 0.34 }), rk: m('#b8242c'), vokvi: m('#5a9ad0', { ...g, opacity: 0.16 }), groftur: m('#b8b054', { ...g, opacity: 0.6, roughness: 0.25 }), thr: m('#b08c98', { roughness: 0.6 }), gler: m('#a8c0d8', { ...g, opacity: 0.2, roughness: 0.08, clearcoat: 1 }), syni: m('#7ab0d8', { transparent: true, opacity: 0.35 }) }
  }, [])
  const G = useMemo(() => {
    const k = new THREE.SphereGeometry(0.075, 20, 16), y1 = new THREE.CapsuleGeometry(0.013, 0.07, 4, 8).translate(0, 0.045, 0), arm = (m: number) => new THREE.CapsuleGeometry(0.013, 0.06, 4, 8).translate(0, 0.035, 0).rotateZ(m * 0.7).translate(0, 0.09, 0)
    const gl = new THREE.LatheGeometry([[0, -0.95], [0.16, -0.92], [0.27, -0.82], [0.3, -0.66], [0.3, 0.95], [0.34, 0.97]].map(([x, y]) => new THREE.Vector2(x, y)), 40), sy = new THREE.LatheGeometry([[0, -0.91], [0.15, -0.88], [0.245, -0.79], [0.27, -0.65], [0.27, 0.5], [0, 0.5]].map(([x, y]) => new THREE.Vector2(x, y)), 40)
    return { par: mergeGeometries([k.clone().translate(-0.062, 0, 0), k.clone().translate(0.062, 0, 0)]), mot: mergeGeometries([y1, arm(1), arm(-1)]).rotateZ(Math.PI).translate(0, 0.22, 0), thr: new THREE.CylinderGeometry(0.014, 0.02, 1, 8), aed: new THREE.CylinderGeometry(0.21, 0.21, X1 - X0, 32, 1, true).rotateZ(Math.PI / 2), gl, sy }
  }, [])
  /** Yfirborð heilans. Fellingarnar grynnka og mjókka þegar hann bólgnar. */
  const yb = (x: number) => { const t = TH.current, f = (m: number, b: number, d: number) => d * Math.exp(-(((x - m) / (b * (1 - 0.45 * t))) ** 2)); return -0.62 + 0.34 * t + 0.07 * Math.sin(x * 2.4 + 0.6) - f(-1.15, 0.16, 1.0 - 0.35 * t) - f(0.95, 0.17, 0.85 - 0.3 * t) }
  const lyk = () => TH.current * 4, xa = (u: number) => lerp(X0, X1, u)
  /** Staður í vökvanum á milli himnanna. */
  const irymi = (x: number, k: number) => lerp(yb(x) + 0.12, YS - 0.1, k)
  const c1 = useMemo(() => new THREE.Color(), [])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); e.u.G.value = GR.current; e.syni.color.set('#6aa8d8').lerp(c1.set('#a8a060'), mjuk(0, 0.7, GR.current)); e.syni.opacity = lerp(0.3, 0.86, GR.current); e.groftur.opacity = 0.62 * mjuk(0, 0.25, GR.current)
    if (heili.current) { heili.current.rotation.y = -Math.PI / 2 + 0.35 + 0.15 * Math.sin(T.current * 0.35); heili.current.scale.setScalar((sima ? 0.98 : 1.02) * (1 + 0.05 * TH.current)) }
  })
  const virk = stig || s
  return <group position={sima ? [-0.68, 0.72, 0] : [0.05, 0.2, 0]} scale={sima ? 0.55 : 0.97}>
    <group rotation={[0.1, sima ? 0 : 0.08, 0]}>
      <Bordi n={50} m={8} dypt={1.3} bunga={0.03} f={(u) => [xa(u), 1.42, xa(u), 2.15 + 0.02 * Math.sin(u * 20)]} efni={bein} lykill={() => 1} />
      <Bordi n={50} m={6} dypt={1.3} bunga={0.03} f={(u) => [xa(u), 1.16, xa(u), 1.42]} efni={dura} lykill={() => 1} />
      <Bordi n={60} m={4} dypt={1.3} bunga={0.025} f={(u) => [xa(u), YS + 0.02 * Math.sin(u * 30), xa(u), 1.16]} efni={arak} lykill={() => 1} />
      <Bordi n={170} m={4} dypt={1.3} bunga={0.02} f={(u) => { const y = yb(xa(u)); return [xa(u), y - 0.07, xa(u), y] }} efni={pia} lykill={lyk} />
      <Bordi n={170} m={8} dypt={1.3} bunga={0.02} f={(u) => { const y = yb(xa(u)); return [xa(u), Math.max(-1.95, lerp(-1.2, y, 0.45) - 0.35), xa(u), y - 0.07] }} efni={grar} lykill={lyk} />
      <Bordi n={170} m={8} dypt={1.3} bunga={0.02} f={(u) => { const y = yb(xa(u)); return [xa(u), -2.25, xa(u), Math.max(-1.95, lerp(-1.2, y, 0.45) - 0.35)] }} efni={hvit} lykill={lyk} />
      {/* Vökvinn á milli himnanna og gröfturinn sem safnast í hann */}
      <Bordi n={120} m={3} dypt={0.9} bunga={0} f={(u) => [xa(u), yb(xa(u)), xa(u), YS]} efni={e.vokvi} lykill={lyk} rod={2} />
      <Bordi n={170} m={6} dypt={0.8} bunga={0.06} f={(u) => { const x = xa(u), y = yb(x), g = GR.current; return [x, y, x, lerp(y, YS, Math.min(0.96, g * (0.72 + 0.2 * Math.sin(x * 3.1) + 0.08 * Math.sin(x * 8)))) + 0.01] }} efni={e.groftur} lykill={() => TH.current * 4 + GR.current * 9} rod={3} />
      <Eintok n={26} geo={G.thr} efni={e.thr} f={(i, o) => { const x = xa((i + 0.5 + 0.5 * slembi(i, 1)) / 27), y = yb(x), l = YS - y; o.position.set(x, y + l / 2, -0.35 - 0.5 * slembi(i, 2)); o.rotation.z = 0.25 * (slembi(i, 3) - 0.5); o.scale.set(1, l * 1.03, 1) }} />
      {/* Æð í vökvarýminu */}
      <mesh geometry={G.aed} material={e.aed} position={[(X0 + X1) / 2, YA, -0.05]} renderOrder={4} raycast={() => null} />
      <Eintok n={46} geo={bf.raudkorn_ein} efni={e.rk} f={(i, o, t) => { const u = (slembi(i, 4) + t * 0.06) % 1, w = slembi(i, 5) * TAU, r = 0.12 * Math.sqrt(slembi(i, 6)); o.position.set(xa(u), YA + Math.cos(w) * r, -0.05 + Math.sin(w) * r); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(0.075 * Math.min(1, u * 14, (1 - u) * 14)) }} />
      <Eintok n={16} geo={G.par} efni={bakt} f={(i, o, t) => { if (slembi(i, 7) > BB.current) return false; const u = (slembi(i, 8) + t * 0.06 * (1 - 0.6 * MO.current)) % 1; o.position.set(xa(u), YA + 0.1 * Math.sin(i * 5), 0.12); o.rotation.z = t * 0.5 + i; o.scale.setScalar(0.8 * Math.min(1, u * 14, (1 - u) * 14)) }} />
      <Agnir n={48} litur="#5ab8f0" ljos={0.4} f={(i, t, o) => { const b = i % 16, m = mjuk(slembi(i, 9) * 0.5, slembi(i, 9) * 0.5 + 0.5, MO.current); if (m < 0.03 || slembi(b, 7) > BB.current) return false; const u = (slembi(b, 8) + t * 0.06 * (1 - 0.6 * MO.current)) % 1; o.position.set(xa(u), YA + 0.1 * Math.sin(b * 5), 0.2); o.rotation.z = (Math.floor(i / 16) / 3) * TAU + b; o.scale.setScalar(m * 0.85 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={G.mot} attach="geometry" /></Agnir>
      {/* Bakteríur fara út um æðavegginn og fjölga sér í vökvanum */}
      <Eintok n={64} geo={G.par} efni={bakt} f={(i, o, t) => { const m = slembi(i, 10) * 0.9, k = mjuk(m, m + 0.12, BS.current); if (k < 0.03) return false; const x1 = xa(0.03 + 0.94 * slembi(i, 11)), y1 = irymi(x1, slembi(i, 12)), q = i % 9 === 0 ? (t * 0.16 + slembi(i, 13)) % 1 : 1; o.position.set(x1 + 0.05 * Math.sin(t * 0.7 + i), lerp(YA, y1, q) + 0.04 * Math.cos(t * 0.8 + i), 0.16 + 0.1 * slembi(i, 14)); o.rotation.z = i + 0.3 * Math.sin(t + i); o.scale.setScalar(k) }} />
      <Eintok n={26} geo={bf.neutrofill} efni={neu} f={(i, o, t) => { const m = (i / 26) * 0.75, k = mjuk(m, m + 0.2, NE.current); if (k < 0.03) return false; const x1 = xa(((i * 0.618) % 1) * 0.92 + 0.04), y1 = irymi(x1, 0.12 + 0.76 * slembi(i, 15)); o.position.set(x1 + 0.05 * Math.sin(t * 0.5 + i), lerp(YA, y1, k) + 0.03 * Math.sin(t * 0.6 + i * 2), 0.1 + 0.16 * slembi(i, 16)); o.rotation.set(0.3 * Math.sin(t * 0.4 + i), 0.3 * Math.cos(t * 0.3 + i), i); o.scale.setScalar(0.24 * k) }} />
      {/* Lyfin fara úr blóðinu út í vökvann */}
      <Agnir n={44} litur="#4ae08a" ljos={0.6} f={(i, t, o) => { if (slembi(i, 17) > AM.current) return false; const u = (slembi(i, 18) + t * 0.14) % 1, x = xa(0.04 + 0.92 * slembi(i, 19)); o.position.set(x + 0.1 * u, lerp(YA, irymi(x, slembi(i, 20)), mjuk(0.15, 0.8, u)), 0.28); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.05 * Math.min(1, u * 7, (1 - u) * 7)) }}><octahedronGeometry args={[1, 0]} /></Agnir>
      <Agnir n={36} litur="#4a9aff" ljos={0.6} f={(i, t, o) => { if (slembi(i, 21) > DX.current) return false; const u = (slembi(i, 22) + t * 0.12) % 1, x = xa(0.04 + 0.92 * slembi(i, 23)); o.position.set(x, lerp(YA, irymi(x, slembi(i, 24) * 0.4), mjuk(0.15, 0.8, u)), 0.32); o.scale.setScalar(0.045 * Math.min(1, u * 7, (1 - u) * 7)) }}><icosahedronGeometry args={[1, 1]} /></Agnir>
      {!sima && <>{([['Höfuðkúpa', 1.78], ['Hörð heilahimna', 1.29], ['Skúmhimna', 1.07]] as const).map(([n, y], i) => <Merki key={n} position={[i === 1 ? 0.3 : -1.7, y, 0.15]} texti={n} flokkur="daufur" />)}<Merki position={[1.75, -0.72, 0.2]} texti="Heilabörkur" flokkur="daufur" /></>}
      <Merki position={[a.bb > 0.5 && a.bs === 0 ? -0.2 : -0.1, a.th > 0.9 ? -0.95 : a.bb > 0.5 && a.bs === 0 ? 0.08 : -0.12, 0.5]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    </group>
    {/* Heilinn allur og sýni úr mænugöngum */}
    <group position={sima ? [3.85, 1.15, 0] : [3.95, 1.1, 0]}><group ref={heili}><group position={[0, -7.05, 0.05]}>{HEILI.map((n) => h[n] && <mesh key={n} geometry={h[n]} material={e.heili} raycast={() => null} />)}</group></group></group>
    <group position={sima ? [3.85, -1.0, 0] : [3.95, -1.35, 0]}>
      <mesh geometry={G.sy} material={e.syni} renderOrder={3} raycast={() => null} /><mesh geometry={G.gl} material={e.gler} renderOrder={5} raycast={() => null} />
      <Agnir n={70} litur="#e0d8f0" ljos={0.25} f={(i, t, o) => { if (slembi(i, 25) > NE.current) return false; const w = slembi(i, 26) * TAU, r = 0.23 * Math.sqrt(slembi(i, 27)); o.position.set(Math.cos(w) * r, lerp(-0.75, 0.42, slembi(i, 28)) + 0.03 * Math.sin(t * 0.8 + i), Math.sin(w) * r); o.scale.setScalar(0.024) }}><sphereGeometry args={[1, 10, 8]} /></Agnir>
      <Merki position={[0, -1.22, 0.2]} texti={sima ? 'Mænuvökvi' : a.glas} flokkur={!sima && virk ? '' : 'daufur'} />
    </group>
  </group>
}
