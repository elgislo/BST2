import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { BOGI, iPipu, Lag } from './sameiginlegt/pipa'

/** kj: radíus dauða svæðisins. ha: radíus svæðisins í hættu. tap: staða tappans, 0 enginn, 1 fastur. fl: blóðflæði handan stíflu. hola: gömul hola. */
const STIG = [
  { kj: 0, ha: 0, tap: 0, fl: 1, hola: 0, merki: 'Jafnt blóðflæði' },
  { kj: 0, ha: 0.24, tap: 0.55, fl: 0.45, hola: 0, merki: 'Lítill tappi sem leysist upp' },
  { kj: 0.13, ha: 0.42, tap: 1, fl: 0, hola: 0, merki: 'Kjarninn deyr fyrst' },
  { kj: 0.32, ha: 0.42, tap: 1, fl: 0, hola: 0, merki: 'Skaðinn breiðist út' },
  { kj: 0.3, ha: 0, tap: 0.3, fl: 0.7, hola: 1, merki: 'Hola með örvef í kring' },
]
const MIDJA = new THREE.Vector3(0.6, 7.16, -0.02)
const GLSL = `float d=distance(vO,fM)+.05*(vs(vO*7.)-.5)+.02*sin(vO.z*31.)*sin(vO.y*27.),kj=1.-smoothstep(kK-.03,kK+.03,d),ha=(1.-smoothstep(kH-.09,kH+.02,d))*(1.-kj),br=smoothstep(.055,.0,abs(d-kK))*kO;
kj*=step(.001,kK);ha*=step(.01,kH);
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.36,.29,.6),ha*.72);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.09,.04,.06),vec3(.05,.045,.07),kO),kj*.92);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.8,.74),br*.75);
totalEmissiveRadiance+=vec3(.16,.12,.5)*ha*(.32+.12*sin(kT*1.6));`
const XS = 0.6, RA = 0.62
export function Heiladrep({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), h = useNet('heili'), bl = useNet('blodfrumur'), K = useMjukt(a.kj, 0.6), H = useMjukt(a.ha, 0.8), O = useMjukt(a.hola, 0.6), P = useMjukt(a.tap, 0.8), Z = useMjukt(a.tap > 0 ? 1 : 0, 0.8), F = useMjukt(a.fl, 0.9), T = useRef(0), ferd = useRef(0)
  const { e, u } = useBodefni({ a: '#d49aa8', b: '#8a4a66', tid: 7, hryf: 0.006, gljai: 0.4 }, 'drep', GLSL, { fM: MIDJA, kK: 0, kH: 0, kO: 0, kT: 0 }), stofn = useVef({ a: '#b88a9a', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 })
  const aed = useVef({ a: '#d8584e', b: '#8a1e24', tid: 3, hryf: 0.02, gljai: 0.6, tvihlida: true }), hud = useVef({ a: '#f0a494', b: '#b85c54', tid: 4, hryf: 0.01, gljai: 0.8, tvihlida: true }), skella = useVef({ a: '#ecc76a', b: '#a67c2e', tid: 4, hryf: 0.05, gljai: 0.4, tvihlida: true }), tappi = useVef({ a: '#8a1c28', b: '#3a0810', tid: 5, hryf: 0.08, gljai: 0.5 }), raud = useVef({ a: '#e0463e', b: '#94181e', tid: 6, hryf: 0.01, gljai: 0.7 })
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); T.current += d; ferd.current += d * lerp(0, 0.16, F.current); u.kK.value = K.current; u.kH.value = H.current; u.kO.value = O.current; u.kT.value = T.current })
  /** Miðhjarnaslagæð og greinar hennar liggja upp með yfirborðinu. */
  const tre = useMemo(() => ([[[0.34, 6.78, 0.22], [0.6, 6.92, 0.2], [0.72, 7.04, 0.06], [0.72, 7.16, -0.1], [0.69, 7.26, -0.32], [0.62, 7.36, -0.55]], [[0.72, 7.04, 0.06], [0.7, 7.22, 0.1], [0.65, 7.4, 0.08], [0.54, 7.58, 0.04]], [[0.72, 7.1, -0.02], [0.72, 7.26, -0.12], [0.67, 7.42, -0.2], [0.56, 7.58, -0.26]], [[0.6, 6.92, 0.2], [0.64, 7.08, 0.3], [0.6, 7.24, 0.4], [0.5, 7.4, 0.46]], [[0.72, 7.13, -0.08], [0.73, 7.04, -0.24], [0.7, 6.96, -0.42]]] as [number, number, number][][]).map((k, i) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))), 60, i ? 0.013 : 0.02, 10)), [])
  const thr = (x: number) => 0.34 * Z.current * Math.exp(-(((x - XS) / 0.75) ** 2)), inn = (v: number, k: number) => RA - thr(lerp(-5.2, 5.2, v)) * mjuk(0.42, 0.62, k)
  const klumpur = useMemo(() => { const q = new THREE.IcosahedronGeometry(1, 14), p = q.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const f = 1 + 0.09 * Math.sin(v.x * 5 + v.y * 3) + 0.07 * Math.sin(v.y * 7 - v.z * 4); p.setXYZ(i, v.x * f, v.y * f, v.z * f) } q.computeVertexNormals(); return q }, []), kref = useRef<THREE.Mesh>(null)
  useFrame(() => { const m = kref.current; if (!m) return; const k = P.current; m.visible = k > 0.04; const flot = stig === 1 && s !== 1; m.position.set(lerp(-4.6, XS - 0.42, mjuk(0, 0.5, k)) + (flot ? 0.05 * Math.sin(T.current * 2) : 0), 0.08, -0.05); m.scale.set(0.62 * Math.min(1, k + 0.15), 0.45 * Math.min(1, k + 0.12), 0.4 * Math.min(1, k + 0.12)); m.rotation.z = 0.1 * Math.sin(T.current * 0.6) })
  return <group position={sima ? [0, 1.02, 0] : [0.75, 0.78, 0]} scale={sima ? 0.52 : 1}>
    <group rotation={[0.1, -1.15, 0]} scale={3.1}><group position={[0, -7.08, 0.08]}>
      {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad'].map((x) => <mesh key={x} geometry={h[x]} material={e} raycast={() => null} />)}
      {['litliheili', 'bru', 'maenukylfa', 'midheili'].map((x) => <mesh key={x} geometry={h[x]} material={stofn} raycast={() => null} />)}
      {tre.map((x, i) => <mesh key={i} geometry={x} material={raud} raycast={() => null} />)}
      <Merki position={[0.68, 7.3, -0.05]} hlid={sima ? -80 : 80} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} />
    </group></group>
    {/* Æðin sjálf í stækkun */}
    <group position={[0, -2.75, 0.5]} rotation={[0.12, 0, 0]}>
      <Lag x0={-5.2} x1={5.2} n={90} inn={() => RA + 0.05} ut={() => RA + 0.2} efni={aed} lykill={() => 1} /><Lag x0={-5.2} x1={5.2} n={90} inn={inn} ut={() => RA + 0.05} efni={hud} lykill={() => Z.current} /><Lag x0={XS - 1.2} x1={XS + 1.2} n={50} inn={(v, k) => RA - thr(lerp(XS - 1.2, XS + 1.2, v)) * 0.86 * mjuk(0.44, 0.62, k)} ut={() => RA + 0.03} efni={skella} lykill={() => Z.current} />
      <mesh ref={kref} geometry={klumpur} material={tappi} raycast={() => null} />
      <Agnir n={150} litur="#d02a32" ljos={0.16} f={(i, t, o) => { const v = (slembi(i, 1) + ferd.current * (0.8 + 0.4 * slembi(i, 2))) % 1, x = lerp(-5, 5, v), handan = x > XS - 0.7; if (handan && slembi(i, 3) > F.current * 1.05) return false; const k = BOGI(0.1 + 0.8 * slembi(i, 4)), r = Math.sqrt(slembi(i, 5)) * (RA - thr(x) - 0.13), p = iPipu(x, k, r); if (P.current > 0.5 && Math.abs(x - XS + 0.42) < 0.55) return false; o.position.set(p[0], p[1] + 0.02 * Math.sin(t * 2 + i), p[2] + 0.1); o.rotation.set(t * 0.8 + i, i, i * 2); o.scale.setScalar(0.13 * Math.min(1, v * 20, (1 - v) * 20)) }}><primitive object={bl.raudkorn_ein} attach="geometry" /></Agnir>
      <Merki position={[XS - 0.4, 0.95, 0.3]} texti={a.tap >= 1 ? 'Blóðtappi' : a.tap > 0.4 ? 'Blóð kemst fram hjá' : a.tap ? 'Skella í æðavegg' : 'Opin æð'} flokkur={a.tap >= 1 ? 'fremst' : 'daufur'} />{!sima && <Merki position={[-3.6, 0.98, 0.3]} texti="Slagæð til heilans" flokkur="daufur" />}
    </group>
  </group>
}
