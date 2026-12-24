import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { OpinSlagaed, TR } from './sameiginlegt/aedar'
import { grein, lerp, type P3 } from './sameiginlegt/grunnur'
import { Endi, type Taug, Tveir } from './sameiginlegt/upptaka'

const SER = '#ffc24a', NOR = '#7fd4ff', LYF = '#ff6f91'
const taugar = (s: number, n: number, ms: string, mn: string): [Taug, Taug] => [{ litur: SER, a: '#b88a4a', b: '#6a4520', f: s, n: 'Serótóníntaug', m: ms }, { litur: NOR, a: '#5f8fb4', b: '#294a6c', f: n, n: 'Noradrenalíntaug', m: mn }]
export const Tvoendar = ({ lyf }: Senueigindi) => <Tveir lyfl={LYF} mark="mark-venlafaxin" t={lyf ? taugar(0.8, 0.6, 'Fjórar af fimm lokaðar', 'Þrjár af fimm lokaðar') : taugar(0, 0, 'Ferjurnar opnar', 'Ferjurnar opnar')} />
export const Skammtar = ({ lyf }: Senueigindi) => <Tveir lyfl={LYF} mark="mark-venlafaxin" t={lyf ? taugar(0.8, 0.6, 'Flestar lokaðar', 'Um helmingur lokaður') : taugar(0.8, 0.2, 'Flestar lokaðar', 'Flestar opnar')} />

const lina = (f: (u: number) => number, X: (u: number) => number, Y: (y: number) => number, n = 80) => Array.from({ length: n + 1 }, (_, i) => `${i ? 'L' : 'M'}${X(i / n).toFixed(1)},${Y(f(i / n)).toFixed(1)}`).join('')
/** Hlutfall lokaðra ferja eftir skammti. Mettunarferlar með þeim stuðlum sem mældust í heilamyndatöku. */
export function Binding() {
  const X = (u: number) => 14 + u * 312, Y = (y: number) => 112 - y * 96
  return <svg viewBox="0 0 340 140" className="ferilgraf" role="img" aria-label="Serótónínferjan lokast að mestu strax við lítinn skammt en noradrenalínferjan smám saman með stærri skammti">
    <path className="as" d="M14 14V112H330" /><path d={lina((u) => 0.85 * u * 300 / (u * 300 + 5.8), X, Y, 160)} fill="none" stroke={SER} strokeWidth="3.5" /><path d={lina((u) => 0.71 * u * 300 / (u * 300 + 130), X, Y)} fill="none" stroke={NOR} strokeWidth="3.5" />
    <text x="196" y="22" style={{ fill: SER }}>Serótónínferjan</text><text x="196" y="100" style={{ fill: NOR }}>Noradrenalínferjan</text><text x="14" y="132">Lítill skammtur</text><text x="326" y="132" textAnchor="end">Stór skammtur</text>
  </svg>
}

/* ---------- Tafla gleymist: ferjurnar opnast ---------- */
export function Gleymd({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), f = useMjukt(lyf ? 0.2 : 0.8, 0.35)
  return <group position={sima ? [0, 1.35, 0] : [0.6, 0.15, 0]} scale={sima ? 0.56 : 0.9}>
    <Endi x={0} litur={SER} a="#b88a4a" b="#6a4520" k={40} f={f} lyfl={LYF} mark="mark-venlafaxin" />
    <Merki position={[-0.55, 3.4, 0.2]} hlid={-60} texti="Serótóníntaug" flokkur="lina daufur" />
    <Merki position={[1.98, 0.98, 1]} hlid={sima ? 26 : 60} texti={lyf ? 'Lyfið er farið úr ferjunni' : 'Lyf í ferjunni'} flokkur="lina fremst" />
    <Merki position={[1.6, -2.4, 0.4]} hlid={50} texti={lyf ? 'Boðin dofna snögglega' : 'Jöfn boð'} flokkur="lina" />
  </group>
}
/** Hve mikið er eftir af virka efninu, reiknað út frá helmingunartíma. */
export function Eftir() {
  const X = (u: number) => 14 + u * 312, Y = (y: number) => 112 - y * 92, v = (T: number) => (u: number) => Math.pow(0.5, (u * 72) / T)
  return <svg viewBox="0 0 340 140" className="ferilgraf" role="img" aria-label="Eftir þrjá sólarhringa er nær ekkert eftir af venlafaxíni en mest af flúoxetíni">
    <path className="as" d="M14 14V112H330" />{[24, 48].map((h) => <path key={h} d={`M${X(h / 72)} 20V112`} stroke="#fff" strokeOpacity=".14" />)}
    <path d={lina(v(240), X, Y)} fill="none" stroke="#7fc8b8" strokeWidth="2.5" strokeDasharray="6 5" /><path d={lina(v(11), X, Y)} fill="none" stroke={LYF} strokeWidth="3.5" />
    <text x="226" y="22" style={{ fill: '#8fd8c8' }}>Flúoxetín</text><text x="92" y="76" style={{ fill: '#ff9ab2' }}>Venlafaxín</text>
    <text x="14" y="132">Síðasta tafla</text>{[24, 48].map((h) => <text key={h} x={X(h / 72)} y="132" textAnchor="middle">{h} klst</text>)}<text x="326" y="132" textAnchor="end">72 klst</text>
  </svg>
}

/* ---------- Driftaug á slagæð ---------- */
const TAUG: P3[][] = [[[-7.2, 4.1, 0.2], [-5, 3.2, 0.5], [-2.6, 2.75, 0.8], [0, 2.62, 0.9], [2.6, 2.7, 0.85], [5.2, 2.6, 0.7]], [[-3.6, 2.9, 0.7], [-2.7, 2.3, 1.45], [-1.6, 1.75, 2], [-0.4, 1.5, 2.2]], [[0.6, 2.64, 0.9], [1.5, 2.2, 1.5], [2.5, 1.8, 1.95], [3.6, 1.6, 2.1]]]
const HNUTAR = [[0, 0.45], [0, 0.6], [0, 0.75], [0, 0.9], [1, 0.45], [1, 0.72], [1, 0.97], [2, 0.45], [2, 0.72], [2, 0.97]] as const
export function Aedin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), L = useMjukt(lyf ? 1 : 0, 0.6), aed = useRef<THREE.Group>(null), T = useRef(0)
  const tm = useVef({ a: '#5f9ac4', b: '#274a6e', tid: 3, hryf: 0.015, gljai: 0.5 }), hn = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#6fb0dc', transparent: true, opacity: 0.42, roughness: 0.35, clearcoat: 0.7, depthWrite: false }), [])
  const { gr, hp } = useMemo(() => { const kv = TAUG.map((k) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)))); return { gr: TAUG.map((k, i) => grein(k, i ? 0.08 : 0.14, i ? 0.045 : 0.08)), hp: HNUTAR.map(([k, u]) => kv[k].getPointAt(u)) } }, [])
  const kr = () => lerp(1, 0.8, L.current)
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); const p = kr() * (1 + 0.012 * Math.max(0, Math.sin(T.current * 6.2))); aed.current?.scale.set(1, p, p) })
  return <group position={sima ? [0.2, 0.9, 0] : [0.7, -0.35, 0]} rotation={[0.2, -0.16, 0]} scale={sima ? 0.52 : 0.8}>
    <group ref={aed}><OpinSlagaed />
      <Agnir n={120} litur="#b81a26" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 980) + t * 0.075 * (0.8 + 0.4 * slembi(i, 981))) % 1, a = slembi(i, 982) * 6.283, q = Math.sqrt(slembi(i, 983)) * (TR - 0.26); o.position.set(-6.2 + u * 12.4, Math.sin(a) * q, Math.min(0.9, Math.cos(a) * q)); o.rotation.set(t * 0.5 + i, i, i * 2); o.scale.setScalar(0.24 * Math.min(1, u * 14, (1 - u) * 14)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir></group>
    {gr.map((x, i) => <mesh key={i} geometry={x} material={tm} raycast={() => null} />)}{hp.map((p, i) => <mesh key={i} position={p} material={hn} raycast={() => null} renderOrder={3}><sphereGeometry args={[0.25, 28, 20]} /></mesh>)}
    <Agnir n={HNUTAR.length * 7} litur={NOR} ljos={0.4} r={0.05} f={(i, t, o) => { const p = hp[i % hp.length], a = slembi(i, 984) * 6.283 + t * 0.3, b = Math.acos(2 * slembi(i, 985) - 1), q = 0.16 * Math.cbrt(slembi(i, 986)); o.position.set(p.x + Math.cos(a) * Math.sin(b) * q, p.y + Math.cos(b) * q, p.z + Math.sin(a) * Math.sin(b) * q) }} />
    {/* Án lyfs snýr mest við og fer aftur inn í hnútinn, með lyfi berst meira niður á vöðvann */}
    <Agnir n={170} litur={NOR} ljos={0.7} r={0.06} f={(i, t, o) => { const p = hp[i % hp.length], u = (slembi(i, 987) + t * 0.12) % 1, ut = slembi(i, 988) < lerp(0.22, 0.85, L.current), q = ut ? mjuk(0, 1, u) : Math.sin(Math.PI * u) * 0.55; o.position.set(p.x + (slembi(i, 989) - 0.5) * 1.9 * q, p.y - (0.3 + 0.75 * slembi(i, 990)) * q, p.z + (0.1 + 0.35 * slembi(i, 991)) * q); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6)) }} />
    <Agnir n={HNUTAR.length} litur={LYF} ljos={0.6} f={(i, t, o) => { if (L.current < 0.05) return false; const p = hp[i]; o.position.set(p.x + 0.14, p.y - 0.2, p.z + 0.16); o.rotation.set(0.4, t * 0.5 + i, 0); o.scale.setScalar(L.current) }}><octahedronGeometry args={[0.12, 0]} /></Agnir>
    <Merki position={[-4, 3, 0.6]} hlid={60} texti="Driftaug" flokkur="lina" /><Merki position={[hp[2].x, hp[2].y + 0.2, hp[2].z]} hlid={60} texti={lyf ? 'Noradrenalínið hleðst upp' : 'Mest fer aftur inn'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={[1.8, -2.3, 0.8]} texti={lyf ? 'Æðin þrengist' : 'Venjuleg vídd'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
