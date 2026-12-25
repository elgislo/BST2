import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Helix, useMjukt, useNet, useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'
import { mjuk, slembi } from '../../../svid/Leiksvid'
import { lerp, type P3 } from './grunnur'
import { Fitulag } from './himna'

/* Boðleiðin frá viðtaka að genum: boðefni sest á viðtaka, tveir JAK kveikja hvor á öðrum, STAT fá fosfat, parast og setjast á DNA. */
const LOTA = 13, HY = 1.75, FOS = '#ffe070', V = 0.62, J = 0.46, ST = 0.36
/** Týrósínið sem fær fosfat, í hnitum hvors STAT (1BF5). */
const TYR: P3[] = [[0.86, -1.61, 0.79], [-0.92, -1.54, -0.88]]
const KJ: P3 = [4.15, -1.35, -0.4], KR = 2.35
/** Staða hvers STAT á lausu, við viðtakann og í parinu. */
const LAUST: P3[] = [[-2.6, -0.2, 0.6], [-2.2, -2.15, 1.1]], VID: P3[] = [[0.1, -1.5, 1.35], [1.2, -0.6, 1.25]]

/**
 * virkt: boðefnið kemst á viðtakann, annars svífur það hjá, svif til hægri. stopp: lyfið lokar kínösunum.
 * vidtaki fær bil (0 = keðjurnar saman, 1 = í sundur) og teiknar sig í einingum líkansins, himnan er við y = -2.6.
 */
export function Bodleid({ virkt = true, stopp = false, lyflitur, bodlitur = '#4fb878', vidtaki, bodefni, svif = 2.9, children }: { virkt?: boolean; stopp?: boolean; lyflitur: string; bodlitur?: string; vidtaki?: (hlid: 0 | 1) => ReactNode; bodefni?: ReactNode; svif?: number; children?: ReactNode }) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('mark-tofabod'), S = useMjukt(stopp ? 1 : 0, 0.7), W = useMjukt(virkt ? 1 : 0, 0.7), T = useRef(0), gen = useRef(0), par = useRef(0)
  const il = useVef({ a: bodlitur, b: '#1c4a30', tid: 3, hryf: 0.02 }), va = useVef({ a: '#6f8fc8', b: '#2c3f68', tid: 3, hryf: 0.02 }), vb = useVef({ a: '#8f9fc0', b: '#3c4660', tid: 3, hryf: 0.02 }), ja = useVef({ a: '#9478d8', b: '#432f74', tid: 3, hryf: 0.02 }), jb = useVef({ a: '#c07ab4', b: '#602e58', tid: 3, hryf: 0.02 }), st = useVef({ a: '#4fa8a4', b: '#1e504e', tid: 3, hryf: 0.02 }), su = useVef({ a: '#3f8f9a', b: '#184048', tid: 3, hryf: 0.02 }), kh = useVef({ a: '#8f6aa8', b: '#4a2f5c', tid: 4, hryf: 0.03, tvihlida: true }), ki = useVef({ a: '#33213f', b: '#180f20', tid: 2, hryf: 0.01, tvihlida: true })
  const G = useMemo(() => ({ k: new THREE.SphereGeometry(KR, 72, 48, Math.PI, Math.PI), b: new THREE.RingGeometry(KR - 0.12, KR, 96), h: new THREE.CapsuleGeometry(0.13, 1.5, 6, 14) }), [])
  const boe = useRef<THREE.Group>(null), kv = useRef<THREE.Group>(null), kh2 = useRef<THREE.Group>(null), sA = useRef<THREE.Group>(null), sB = useRef<THREE.Group>(null), fos = useRef<THREE.Group>(null), fst = useRef<(THREE.Mesh | null)[]>([])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current % LOTA, u = 1 - mjuk(12.2, 13, t), w = W.current, s = 1 - S.current
    const sest = mjuk(0.3, 1.8, t) * u * w, saman = mjuk(1.4, 2.6, t) * u * w, kveikt = mjuk(2.6, 3.4, t) * u * w * s, komid = mjuk(3.4, 4.8, t) * u * w * s, p = mjuk(5.4, 6.6, t) * u * w * s, inn = mjuk(6.6, 8.6, t) * u * w * s
    gen.current = mjuk(8.6, 9.6, t) * u * w * s; par.current = kveikt
    /* Komist boðefnið ekki að svífur það við hlið viðtakans. */
    if (boe.current) { const q = 1 - w; boe.current.position.set(q * svif, lerp((1 - sest) * 2.4, -0.6 + 0.15 * Math.sin(T.current * 0.8), q), q * 0.4); boe.current.scale.setScalar(Math.max(0.001, lerp(Math.min(1, sest * 3), 1, q))) }
    const bil = (1 - saman) * 0.45; kv.current?.position.setX(bil); kh2.current?.position.setX(-bil)
    ;[sA, sB].forEach((r, i) => { const o = r.current; if (!o) return; const L = LAUST[i], q = VID[i], f = Math.sin(T.current * 0.6 + i * 2) * 0.12 * (1 - komid)
      const x = lerp(L[0], q[0], komid), y = lerp(L[1], q[1], komid) + f, z = lerp(L[2], q[2], komid), px = lerp(1.4, KJ[0], inn), py = lerp(-1.4, KJ[1], inn) + 0.5 * Math.sin(Math.PI * inn), pz = lerp(1.2, 0.1, inn)
      o.position.set(lerp(x, px, p), lerp(y, py, p), lerp(z, pz, p)); o.rotation.set(0, lerp(0.4 + i * 2 + T.current * 0.12 * (1 - komid), -0.95, Math.max(p, komid * 0.5)), 0); const m = o.children[0]; m.position.z = lerp(i ? -0.75 : 0.75, 0, p) })
    fos.current?.children.forEach((c, i) => { c.scale.setScalar(Math.max(0.001, kveikt)); c.position.x = (i ? -1 : 1) * (0.75 + bil) })
    fst.current.forEach((c, i) => c?.scale.setScalar(Math.max(0.001, mjuk(4.8 + i * 0.3, 5.4 + i * 0.3, t) * u * w * s)))
  })
  const hlid = (h: 0 | 1) => <group ref={h ? kh2 : kv}>
    <group position={[0, HY + 0.45 + 2.35 * V, 0]} scale={V}>{vidtaki ? vidtaki(h) : <mesh geometry={h ? g.vg : g.vb} material={h ? vb : va} raycast={() => null} />}</group>
    <mesh geometry={G.h} material={h ? vb : va} position={[h ? -0.62 : 0.62, HY - 0.05, 0]} raycast={() => null} />
    <mesh geometry={h ? g.jakb : g.jaka} material={h ? jb : ja} position={[0, HY - 0.75 - 4.3 * J, 0]} scale={J} raycast={() => null} />
    {/* Lyfið í kínasanum neðst á JAK */}
    <Agnir n={3} litur={lyflitur} ljos={0.7} f={(i, t, o) => { const q = S.current; if (q < 0.03) return false; o.position.set((h ? -0.62 : 0.62) + (i - 1) * 0.16, HY - 0.75 - 7.3 * J + (i % 2) * 0.14 - (1 - q) * 1.2, 0.95 + (1 - q)); o.rotation.set(t * 0.3 + i, i, 0); o.scale.setScalar(q) }}><octahedronGeometry args={[0.15, 0]} /></Agnir>
  </group>
  return <group position={sima ? [-0.38, 0.78, 0] : [-0.5, -0.05, 0]} scale={sima ? 0.36 : 0.8}>
    <Fitulag w={sima ? 11 : 15} d={1.6} y={HY} k={0.8} gat={(x, z) => Math.abs(x) < 1.25 && z > -0.8} />
    {hlid(0)}{hlid(1)}
    <group ref={boe}><group position={[0, HY + 0.45 + 2.35 * V, 0]} scale={V}>{bodefni ?? <mesh geometry={g.il2} material={il} raycast={() => null} />}</group></group>
    {([[sA, g.stata, st], [sB, g.statb, su]] as const).map(([r, n, m], i) => <group key={i} ref={r}><group><mesh geometry={n} material={m} scale={ST} raycast={() => null} /><mesh ref={(q) => { fst.current[i] = q }} position={TYR[i].map((q) => q * ST) as P3} renderOrder={3} raycast={() => null}><sphereGeometry args={[0.17, 20, 14]} /><meshStandardMaterial color={FOS} emissive={FOS} emissiveIntensity={0.35} roughness={0.5} transparent depthTest={false} /></mesh></group></group>)}
    <group ref={fos}>{[0, 1].map((i) => <mesh key={i} position={[0, HY - 0.75 - 6.6 * J, 1.05]} raycast={() => null}><sphereGeometry args={[0.17, 20, 14]} /><meshStandardMaterial color={FOS} emissive={FOS} emissiveIntensity={0.35} roughness={0.5} /></mesh>)}</group>
    <group position={KJ}>
      <mesh geometry={G.k} material={ki} raycast={() => null} /><mesh geometry={G.b} material={kh} raycast={() => null} />
      <group position={[0, 0, 0.5]} rotation={[0, -0.95, 0]}><Helix f={(v, o) => { o.set((v - 0.5) * 5.4, 0.02 * Math.sin(v * 9), 0) }} n={70} r={0.24} snun={28} k={0.075} litir={['#8a86b8', '#c0a070']} /></group>
      {/* Afrit af geninu fara út með uppskrift að bólguefnum */}
      <Agnir n={26} litur="#ff8a70" ljos={0.5} r={0.075} f={(i, t, o) => { const v = (i / 26 + t * 0.12) % 1; if (slembi(i, 1150) > gen.current) return false; const a = -0.4 - 2.2 * slembi(i, 1151); o.position.set(lerp(0, Math.cos(a) * 3, v), lerp(-0.3, Math.sin(a) * 2.9, v), 0.8 + 0.3 * Math.sin(i)); o.scale.setScalar(Math.min(1, v * 6, (1 - v) * 5)) }} />
    </group>
    {children}
  </group>
}
