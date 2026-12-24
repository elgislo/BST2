import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Helix, useMjukt, useNet, useTimi, useVef } from '../sjukdomar/Senur'

const lerp = THREE.MathUtils.lerp
export const SNIDMAT = 'TACCGAAAGACT', RNA = 'AUGGCUUUCUGA', PAR: Record<string, string> = { A: 'U', T: 'A', C: 'G', G: 'C' }
export const TAKNAR = ['AUG', 'GCU', 'UUC'], ANDT = ['UAC', 'CGA', 'AAG'], KOSTIR = [['AUG', 'UAC', 'GCU'], ['CGA', 'GCU', 'CCA'], ['UUC', 'AAC', 'AAG']]
const LIT: Record<string, string> = { A: '#7fe0a0', C: '#7fb8ff', G: '#ffc45a', T: '#ff8f9c', U: '#c9a8ff' }
const minni: Record<string, THREE.CanvasTexture> = {}
const stafur = (s: string) => { if (!minni[s]) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d')!; x.font = '700 92px system-ui, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#1a0a18'; x.fillText(s, 64, 70); const t = new THREE.CanvasTexture(c); t.anisotropy = 8; t.colorSpace = THREE.SRGBColorSpace; minni[s] = t } return minni[s] }
/** Niturbasi með bókstaf. */
function Basi({ s, x, y, h = 0.62, dauf }: { s: string; x: number; y: number; h?: number; dauf?: boolean }) {
  return <group position={[x, y, 0]}><mesh><boxGeometry args={[0.5, h, 0.28]} /><meshPhysicalMaterial color={LIT[s]} roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} emissive={LIT[s]} emissiveIntensity={dauf ? 0.02 : 0.18} transparent={dauf} opacity={dauf ? 0.45 : 1} /></mesh>{!dauf && <mesh position={[0, 0, 0.146]}><planeGeometry args={[0.46, 0.46]} /><meshBasicMaterial map={stafur(s)} transparent depthWrite={false} toneMapped={false} /></mesh>}</group>
}
const B = 0.62, X = (i: number) => (i - 5.5) * B
/** Umritun: RNA-pólýmerasi les DNA og þú velur basana. n er fjöldi basa sem eru komnir. */
export function Umritun({ n }: { n: number }) {
  const g = useNet('fruma'), e = useVef({ a: '#8f78e0', b: '#4c389c', tid: 2.4, hryf: 0.03, gljai: 0.5 }), pol = useRef<THREE.Group>(null), x = useMjukt(X(Math.min(11, n)), 4), lok = useMjukt(n >= 12 ? 1 : 0, 0.9), rna = useRef<THREE.Group>(null)
  const [snid, hinn] = useMemo(() => [0, 1].map((k) => { const p: THREE.Vector3[] = []; for (let i = 0; i <= 220; i++) { const q = -9.5 + (19 * i) / 220, a = Math.abs(q), w = Math.max(0, a - 4.4) * 2.1, m = mjuk(3.7, 5, a); p.push(k === 0 ? new THREE.Vector3(q, 0.95 + m * (0.1 + 0.5 * Math.cos(w)), -m * 0.5 * Math.sin(w) * Math.sign(q)) : new THREE.Vector3(q, lerp(2.55, 1.05 - 0.5 * Math.cos(w), m), lerp(-0.5, 0.5 * Math.sin(w) * Math.sign(q), m))) } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p), 300, 0.085, 12) }), [])
  const bak = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[-3.75, -0.95, 0], [0, -0.95, 0], [3.75, -0.95, 0]].map((p) => new THREE.Vector3(...p as [number, number, number]))), 120, 0.085, 12), [])
  const bk = useRef<THREE.Mesh>(null)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, k = lok.current; if (pol.current) { pol.current.position.set(x.current + k * 3, 0.35 + 0.03 * Math.sin(t * 2) + k * 3, -2.65 - k * 2); pol.current.scale.setScalar(1.85 * (1 - 0.6 * k)); pol.current.rotation.y = 0.05 * Math.sin(t) }
    if (rna.current) rna.current.position.set(0, -k * 0.9 + 0.05 * k * Math.sin(t * 1.4), k * 0.5); if (bk.current) bk.current.geometry.setDrawRange(0, Math.floor(120 * Math.min(1, n / 12)) * 72)
  })
  return <group position={[0.9, -0.1, 0]}>
    <group ref={pol}><mesh geometry={g.polymerasi} material={e} rotation={[0, 0.2, 0]} /></group>
    <mesh geometry={snid}><meshPhysicalMaterial color="#5aa8ff" roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} emissive="#2a5a9c" emissiveIntensity={0.3} /></mesh><mesh geometry={hinn}><meshPhysicalMaterial color="#8a9ac8" roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} /></mesh>
    <Agnir n={26} litur="#c9c0dc" ljos={0.1} f={(i, _t, o) => { const s = i < 13 ? -1 : 1, q = s * (5.1 + (i % 13) * 0.34), w = (Math.abs(q) - 4.4) * 2.1; o.position.set(q, 1.05, 0); o.rotation.x = -w * s; o.scale.y = 1 }}><cylinderGeometry args={[0.04, 0.04, 0.96, 8]} /></Agnir>
    {[...SNIDMAT].map((s, i) => <group key={i}><Basi s={s} x={X(i)} y={0.56} /><group position={[0, 0, -0.5]}><Basi s={{ A: 'T', T: 'A', C: 'G', G: 'C' }[s]!} x={X(i)} y={2.16} dauf /></group></group>)}
    <group ref={rna}>{[...RNA].slice(0, n).map((s, i) => <Kominn key={i}><Basi s={s} x={X(i)} y={-0.56} /></Kominn>)}{n > 0 && <mesh ref={bk} geometry={bak}><meshPhysicalMaterial color="#ff9a4a" emissive="#ff7a2a" emissiveIntensity={0.35} roughness={0.4} clearcoat={0.5} /></mesh>}{n >= 12 && <Merki position={[1.2, -1.05, 0.1]} hlid={40} texti="mRNA" flokkur="lina" />}</group>
    {n < 12 && <Bendill x={X(n)} />}
    <Agnir n={26} litur="#fff" lita={(i, c) => { c.set(LIT['AUGC'[i % 4]]).multiplyScalar(0.55) }} f={(i, t, o) => { o.position.set((slembi(i) - 0.5) * 13 + 0.3 * Math.sin(t * 0.4 + i), -2.6 + (slembi(i, 1) - 0.5) * 2 + 0.2 * Math.cos(t * 0.5 + i * 2), -1.6 - slembi(i, 2) * 2); o.rotation.set(t * 0.3 + i, i, t * 0.2); o.scale.setScalar(0.8) }}><boxGeometry args={[0.24, 0.32, 0.16]} /></Agnir>
    <Merki position={[5.4, 1.75, 0.2]} texti="DNA" flokkur="daufur" />{n < 12 && <Merki position={[X(n) + 0.8, -0.95, -0.4]} hlid={70} texti="RNA-pólýmerasi" flokkur="lina" />}
  </group>
}
function Bendill({ x }: { x: number }) { const g = useRef<THREE.Mesh>(null); useFrame(({ clock }) => { if (g.current) (g.current.material as THREE.MeshBasicMaterial).opacity = 0.35 + 0.25 * Math.sin(clock.elapsedTime * 4) }); return <mesh ref={g} position={[x, -0.56, 0.05]}><boxGeometry args={[0.52, 0.62, 0.2]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.4} wireframe={false} depthWrite={false} /></mesh> }
/** Kemur svífandi á sinn stað. */
function Kominn({ children }: { children: React.ReactNode }) { const g = useRef<THREE.Group>(null), t = useRef(0); useFrame((_, dt) => { t.current += Math.min(dt, 0.05); const k = 1 - mjuk(0, 0.5, t.current); if (g.current) g.current.position.set(k * 0.6, -k * 2.4, k * 1.2) }); return <group ref={g} position={[0.6, -2.4, 1.2]}>{children}</group> }

const W = 3 * B + 0.12, AM = ['#ffd06a', '#ff8a5c', '#7fd0ff'], NF = ['Metíónín, fyrsta amínósýran', 'Peptíðtengi', 'Peptíðtengi']
/** Þýðing: k tRNA eru komin. laus: próteinið losnar frá. */
export function Thyding({ k, laus }: { k: number; laus: boolean }) {
  const g = useNet('fruma'), stor = useVef({ a: '#ffb85a', b: '#a8602c', tid: 2.2, hryf: 0.05, gljai: 0.4 }), smar = useVef({ a: '#ffd99a', b: '#b87a3c', tid: 2.4, hryf: 0.05, gljai: 0.4 }), t = useTimi(k), tl = useTimi(laus), f = useRef(0), mr = useRef<THREE.Group>(null), sg = useRef<THREE.Mesh>(null), sm = useRef<THREE.Mesh>(null), tr = useRef<(THREE.Group | null)[]>([]), am = useRef<(THREE.Group | null)[]>([]), v = useMemo(() => new THREE.Vector3(), [])
  const mraed = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 30 }, (_, i) => new THREE.Vector3(-8 + i * 0.72, -1.82 + 0.07 * Math.sin(i * 1.2), 0))), 200, 0.09, 12), [])
  const tm = useVef({ a: '#6fd0b8', b: '#2c7a80', tid: 4, hryf: 0.015, gljai: 0.6 })
  useFrame(({ clock }) => {
    const T = t.current, c = clock.elapsedTime, s = k < 2 ? 0 : lerp(k - 2, k - 1, mjuk(1.5, 2.3, T)), los = laus ? mjuk(0, 1.6, tl.current) : 0; f.current = s
    const sam = k ? 1 : 0, opn = sam ? 1 - mjuk(0.7, 1.4, k === 1 ? T : 9) : 1
    mr.current?.position.set(-s * W, -los * 0.6, 0)
    sg.current?.position.set(0, 1.5 + opn * 3.2 + los * 3, -1.55 - opn * 0.8); sm.current?.position.set(0, -2.05 - los * 1.4, -0.95)
    for (let j = 0; j < 3; j++) {
      const m = tr.current[j]; if (!m) continue; m.visible = j < k; if (j >= k) continue
      const nytt = j === k - 1, a = nytt ? mjuk(0, 0.8, T) : 1, bil = j - s, fer = bil < -0.5 ? (nytt ? 0 : mjuk(2.3, 3.5, T) || (j < k - 2 ? 1 : 0)) : 0, u = Math.max(fer, los)
      m.position.set(bil * W + (1 - a) * 3 - u * 3.2, 0.62 + (1 - a) * 2.6 + u * 3 + 0.03 * Math.sin(c * 2 + j), (1 - a) * 2 + u * 1.4); m.rotation.z = (1 - a) * -0.6 + u * 0.7; m.scale.setScalar(Math.max(0.0001, 1 - mjuk(0.7, 1, u)))
    }
    // keðjan hangir á nýjasta tRNA eftir að peptíðtengið myndast
    for (let i = 0; i < 3; i++) {
      const q = am.current[i]; if (!q) continue; q.visible = i < k; if (i >= k) continue
      const J = k - 1, nytt = i === J, tengt = nytt ? 1 : mjuk(0.9, 1.4, T), b = (n: number, o: THREE.Vector3) => { const m = tr.current[n]!; return o.set(0.95, 0.72, 0).applyEuler(m.rotation).add(m.position) }
      if (nytt) b(J, q.position); else { const m = Math.max(0, J - 1); b(m, q.position); if (J > 0) { q.position.x -= (J - 1 - i) * 0.16; q.position.y += (J - 1 - i) * 0.52 } b(J, v); v.x -= (J - i) * 0.16; v.y += (J - i) * 0.52; q.position.lerp(v, tengt) }
      if (los) { v.set(2.2 - i * 0.42, 3.1 + 0.3 * Math.sin(i * 1.9 + c), 1.6); q.position.lerp(v, los) }
    }
  })
  return <group position={[0.9, -0.1, 0]}>
    <mesh ref={sg} geometry={g.netkorn_stor} material={stor} scale={[3.1, 2.9, 2]} /><mesh ref={sm} geometry={g.netkorn_smar} material={smar} scale={[3.1, 2.2, 2]} />
    <group ref={mr}><mesh geometry={mraed}><meshPhysicalMaterial color="#ff9a4a" emissive="#ff7a2a" emissiveIntensity={0.35} roughness={0.4} clearcoat={0.5} /></mesh>{[...RNA].map((s, i) => <Basi key={i} s={s} x={(i % 3 - 1) * B + Math.floor(i / 3) * W} y={-1.42} />)}</group>
    {ANDT.map((a, j) => <group key={j} ref={(m) => { tr.current[j] = m }} visible={false}><mesh geometry={g.trna} material={tm} scale={1.5} position={[0, 0.1, 0]} />{[...a].map((s, i) => <Basi key={i} s={s} x={(i - 1) * B} y={-1.36} h={0.56} />)}</group>)}
    {AM.map((c, i) => <group key={i} ref={(m) => { am.current[i] = m }} visible={false}><mesh><sphereGeometry args={[0.31, 32, 24]} /><meshPhysicalMaterial color={c} roughness={0.35} clearcoat={0.6} envMapIntensity={0.35} emissive={c} emissiveIntensity={0.2} /></mesh></group>)}
    {k === 0 && <><Merki position={[2.4, -2.3, 0]} hlid={50} texti="Litli hluti netkorns" flokkur="lina" /><Merki position={[-3.4, -1.85, 0]} hlid={-20} texti="mRNA" flokkur="daufur" /></>}
    {k > 0 && !laus && <><Merki position={[-W, 3.35, -0.6]} texti="E" flokkur="daufur" /><Merki position={[0, 3.6, -0.6]} texti="P" flokkur="daufur" /><Merki position={[W, 3.35, -0.6]} texti="A" flokkur="daufur" /><Merki position={[k > 1 ? 0.9 : 0.95, k > 1 ? 1.75 : 1.4, 0.3]} hlid={90} texti={NF[k - 1]} flokkur="lina" /></>}
    {laus && <Merki position={[1.8, 3.4, 1.6]} hlid={50} texti="Tilbúin keðja" flokkur="lina" />}
  </group>
}
/** DNA sem snýst hægt, fyrir prófið. */
export const Erfdaefni = () => <group rotation={[0, 0, 0.3]}><Helix f={(u, o) => { o.set((u - 0.5) * 11, 0, 0) }} n={90} r={0.9} snun={22} k={0.14} /></group>
