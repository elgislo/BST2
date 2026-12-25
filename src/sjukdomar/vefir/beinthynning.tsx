import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { beinefni } from '../../stodkerfi/sameiginlegt/beinefni'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'

/** w: þykkt bjálka. f: hve stór hluti gryfjunnar fyllist aftur. k: samfallinn hryggjarliður. */
const STIG = [
  { w: 0.82, f: 1, k: 0, merki: 'Gryfjan fyllist alveg' },
  { w: 0.62, f: 0.75, k: 0, merki: 'Aðeins vantar upp á' },
  { w: 0.36, f: 0.45, k: 0, merki: 'Gryfjan fyllist illa' },
  { w: 0.12, f: 0.3, k: 1, merki: 'Beinið er orðið þunnt' },
  { w: 0.26, f: 0.9, k: 1, merki: 'Tapið hægir á sér' },
]
/** Skurðefni úr Stoðkerfinu sem hættir neðan við gefna hæð svo leggurinn sjáist ekki undir beinfletinum. */
export function klippt(m: THREE.MeshPhysicalMaterial, y: number) {
  const f = m.onBeforeCompile
  m.customProgramCacheKey = () => 'beinskurdur-klippt' + y
  m.onBeforeCompile = (s, r) => { f.call(m, s, r); s.fragmentShader = s.fragmentShader.replace('nCap=false;', `if(nO.y<${y.toFixed(2)})discard;nCap=false;`) }
  return m
}
const D = 0.5, HRADI = 15
/** Hve djúp gryfjan er á stað sem er d á eftir beinætunni. f er hlutinn sem fyllist aftur. */
const gryfja = (d: number, f: number) => D * (mjuk(-0.55, 0.35, d) - f * mjuk(1.6, 4.7, d))
const LINUR = /* glsl */ `float l=sin(vO.y*26.+sin(vO.x*1.3)*1.6+vs(vO*2.)*2.);diffuseColor.rgb*=.9+.1*smoothstep(-.6,.6,l);vec2 q=vec2(vO.x*2.6+floor(vO.y*5.)*.5,vO.y*5.);vec2 g=fract(q)-.5;float n=length(g*vec2(1.,.62));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.22,.08,.13),smoothstep(.17,.12,n)*step(-.02,vO.z)*.85);`
/** Lærleggsháls og hryggjarliðir í sneið. Undir þeim er beinflötur þar sem frumurnar brjóta niður og byggja upp. */
export function Beinskipti({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('stod-bein'), W = useMjukt(a.w, 0.7), F = useMjukt(a.f, 0.8), K = useMjukt(a.k, 0.6), T = useRef(6), X = useRef(-8), M = useRef(1), mid = useRef<THREE.Group>(null), efst = useRef<THREE.Group>(null), aeta = useRef<THREE.Group>(null)
  const hals = useMemo(() => { const e = klippt(beinefni('nari', { thykkt: [0.058, 0.013, 1.12, 1.72], K: 62, dypt: 0.1, hol: 1.3, pol: [-0.2, 1.42, 0], brjosk: [-0.4, 2.2, 0, 0.262] }), -0.1); e.userData.u.nD.value = 0; e.userData.u.nM.value = 0.75; return e }, [])
  const lidur = useMemo(() => { const e = beinefni('hvirfill', { thykkt: [0.013, 0.013, 0, 1], K: 105, dypt: 0.05 }); e.userData.u.nN.value.set(1, 0, 0); e.userData.u.nD.value = 0; e.userData.u.nM.value = 0.1; return e }, [])
  const { e: bein } = useBodefni({ a: '#e6d3aa', b: '#b99a68', tid: 2, hryf: 0.015, gljai: 0.35 }, 'beinflotur', LINUR, { kB: 0 })
  const aetan = useVef({ a: '#e86a72', b: '#8a2a44', tid: 3, hryf: 0.05, gljai: 0.7 }), kjarni = useVef({ a: '#6a3a9a', b: '#3a1a5a', tid: 4, hryf: 0.02, gljai: 0.4 }), thofi = useVef({ a: '#9fc4d4', b: '#6a94a8', tid: 4, hryf: 0.02, gljai: 0.7 }), fr = useMemo(() => new RoundedBoxGeometry(0.24, 0.3, 0.3, 4, 0.08), [])
  const grunnur = () => lerp(-2.05, -1.55, W.current)
  const topp = (x: number, z: number) => grunnur() - M.current * gryfja(X.current - x, F.current) * mjuk(-1.5, -0.95, z) + 0.025 * Math.sin(x * 3 + z * 4)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), w = W.current; T.current += d; const u = (T.current % HRADI) / HRADI; X.current = -7.2 + (20 * u) / 0.93; M.current = 1 - mjuk(0.93, 1, u)
    for (const e of [hals, lidur]) { const q = e.userData.u, b = 0.07 + 0.56 * w; q.nW.value.set(b + 0.05, b, b * 0.86 - 0.02); q.nTh.value = 0.36 + 0.86 * w }
    if (mid.current) { mid.current.scale.y = 1 - 0.42 * K.current; mid.current.rotation.z = 0.1 * K.current } if (efst.current) { efst.current.position.y = -0.52 * K.current; efst.current.rotation.z = 0.2 * K.current; efst.current.position.x = -0.2 * K.current }
    const q = aeta.current; if (q) { q.visible = u < 0.92; q.position.set(X.current - 0.1, topp(X.current - 0.35, 0) + 0.26 + 0.02 * Math.sin(T.current * 3), -0.22); q.scale.set(1 + 0.04 * Math.sin(T.current * 2.4), 1 + 0.05 * Math.cos(T.current * 2.4), 1) }
  })
  return <group position={sima ? [0.1, 0.95, 0] : [0.75, 0.3, 0]} scale={sima ? 0.5 : 0.94}>
    <group position={[-1.35, -1.95, -1.9]} scale={2.5} rotation={[0, 0.12, 0]}><mesh geometry={g.laerleggur} material={hals} raycast={() => null} /></group>
    {/* Hryggjarliðir séðir frá hlið, skornir í miðju */}
    <group position={[3.15, 1.75, -1.1]} rotation={[0, -Math.PI / 2 + 0.12, 0]}>
      <mesh geometry={g.hvirfill} material={lidur} position={[0, -1.42, 0]} scale={2.75} raycast={() => null} /><mesh material={thofi} position={[-0.32, -0.71, -0.53]} scale={[0.62, 0.13, 0.56]} raycast={() => null}><sphereGeometry args={[1, 40, 24]} /></mesh>
      <group ref={mid}><mesh geometry={g.hvirfill} material={lidur} scale={2.75} raycast={() => null} /></group>
      <group ref={efst}><mesh geometry={g.hvirfill} material={lidur} position={[0, 1.42, 0]} scale={2.75} raycast={() => null} /><mesh material={thofi} position={[-0.32, 0.73, -0.53]} scale={[0.62, 0.13, 0.56]} raycast={() => null}><sphereGeometry args={[1, 40, 24]} /></mesh></group>
    </group>
    {/* Beinflötur þar sem gömlu beini er skipt út */}
    <Jardlag x0={-6.8} x1={6.8} dypt={1.5} n={170} m={14} topp={topp} botn={() => -3.35} efni={bein} lykill={() => T.current} />
    <group ref={aeta}><mesh material={aetan} scale={[0.68, 0.4, 0.5]} raycast={() => null}><sphereGeometry args={[1, 48, 32]} /></mesh>{Array.from({ length: 9 }, (_, i) => <mesh key={'t' + i} material={aetan} position={[-0.48 + i * 0.12, -0.3 - 0.05 * (i % 2), 0.2]} raycast={() => null}><capsuleGeometry args={[0.055, 0.14, 6, 10]} /></mesh>)}{[[-0.32, 0.1], [0, 0.18], [0.32, 0.08], [-0.13, -0.08], [0.17, -0.1]].map(([x, y], i) => <mesh key={i} material={kjarni} position={[x, y, 0.4]} scale={[0.12, 0.11, 0.1]} raycast={() => null}><sphereGeometry args={[1, 20, 14]} /></mesh>)}</group>
    {/* Kalk losnar úr gryfjunni */}
    <Agnir n={60} litur="#ffffff" ljos={0.7} r={0.035} f={(i, t, o) => { const u = (slembi(i, 1) + t * 0.35) % 1; if (M.current < 0.9 || X.current > 7) return false; o.position.set(X.current - 0.35 + (slembi(i, 2) - 0.5) * 1.1 - u * 0.4, topp(X.current - 0.4, 0) + 0.1 + u * 1.15, 0.12); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 3)) }} />
    {/* Beinmyndunarfrumur fylla gryfjuna */}
    <Agnir n={26} litur="#7ac8d8" ljos={0.12} f={(i, t, o) => { const r = i % 2, k = Math.floor(i / 2), d = 1.75 + k * 0.25, x = X.current - d; if (slembi(k, 3 + r) > F.current * 0.9 + 0.12 || Math.abs(x) > 6.7 || M.current < 0.95) return false; o.position.set(x, topp(x, 0) + 0.17 + 0.015 * Math.sin(t * 2 + i), r ? -0.55 : -0.16); o.rotation.z = 0.12 * Math.sin(i) }}><primitive object={fr} attach="geometry" /></Agnir>
    <Agnir n={26} litur="#3a4a8a" ljos={0.05} f={(i, _t, o) => { const r = i % 2, k = Math.floor(i / 2), x = X.current - 1.75 - k * 0.25; if (r || slembi(k, 3) > F.current * 0.9 + 0.12 || Math.abs(x) > 6.7 || M.current < 0.95) return false; o.position.set(x, topp(x, 0) + 0.21, 0); o.scale.set(0.075, 0.08, 0.04) }}><sphereGeometry args={[1, 16, 12]} /></Agnir>
    <Merki position={[-1.75, 2.9, -1.7]} hlid={sima ? 0 : -60} texti={a.w < 0.5 ? 'Bjálkarnir þynnast' : 'Þéttir bjálkar'} flokkur={sima ? '' : 'lina'} /><Merki position={[2.6, a.k ? 1.75 : -0.55, -0.6]} hlid={0} texti={a.k ? 'Liðurinn féll saman' : 'Hryggjarliðir'} flokkur={a.k ? 'fremst' : 'daufur'} />
    <Merki position={[1.2, -2.75, 0.3]} texti={a.merki} flokkur={stig || s ? 'fremst' : ''} /><Fylgir X={X} topp={topp} sima={sima} />
  </group>
}
function Fylgir({ X, topp, sima }: { X: { current: number }; topp: (x: number, z: number) => number; sima: boolean }) {
  const a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), hylja = (e: HTMLElement, x: number) => { e.style.opacity = String(mjuk(-4.2, -3.2, x) * mjuk(5.6, 5, x)) }
  useFrame(() => { a.current?.position.set(X.current, topp(X.current, 0) + 0.85, 0.2); b.current?.position.set(X.current - 3.1, topp(X.current - 3.1, 0) + 0.5, 0.2) })
  return <><group ref={a}><Merki position={[0, 0, 0]} texti="Beinæta" breyta={(e) => hylja(e, X.current)} /></group>{!sima && <group ref={b}><Merki position={[0, 0, 0]} texti="Beinmyndunarfrumur" breyta={(e) => hylja(e, X.current - 3.1)} /></group>}</>
}
