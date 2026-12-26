import { useEffect, useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useLikanskra } from '../svid/net'
import { useVef } from '../sjukdomar/Senur'
import { R0 } from './tharma-likan'
import type { Heimur, Taug } from './tharma-heimur'

export type Taugaval = 'sef' | 'drift'
const P = (...a: number[]) => new THREE.Vector3(...a)
const UC = 0.62
interface Gerd { id: Taugaval; kv: THREE.CatmullRomCurve3; litur: string; puls: string; r: number }
/** Hvar taugarnar liggja. Heilinn er uppi og þær koma niður á þarmavegginn. */
const taugar = (lodrett: boolean): Gerd[] => {
  const h = lodrett ? 0.8 : 1
  return [
    { id: 'sef', kv: new THREE.CatmullRomCurve3([P(-0.5, 5.6, 0.1), P(-1.5 * h, 4.4, 0.35), P(-3.6, 3.5, 0.3), P(-4.2, 2.5, 0.25), P(-4.2, R0 + 0.55, 0.1)]), litur: '#fff0b8', puls: '#fffbe0', r: 0.15 },
    { id: 'drift', kv: new THREE.CatmullRomCurve3([P(0.6, 5.5, -0.1), P(1.9 * h, 4.5, -0.2), P(3.3, 3.6, 0.1), P(3.7, 2.6, 0.2), P(3.7, R0 + 0.55, 0.1)]), litur: '#ff9a62', puls: '#ffd2b0', r: 0.19 },
  ]
}
const NP = 8, ROLEGT = matchMedia('(prefers-reduced-motion: reduce)').matches

function Taugin({ g, G, t, onKlippa }: { g: Gerd; G: Heimur; t: Taug; onKlippa: (t: Taugaval) => void }) {
  const hluti = useRef<THREE.Mesh[]>([]), sidast = useRef(-1), puls = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), tm = useRef(0)
  const efni = useMemo(() => new THREE.MeshStandardMaterial({ color: g.litur, roughness: 0.45, emissive: g.litur, emissiveIntensity: 0.18 }), [g.litur])
  const pm = useMemo(() => new THREE.MeshBasicMaterial({ color: g.puls, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), [g.puls])
  const geo = useRef<THREE.BufferGeometry[]>([]), fita = useMemo(() => new THREE.TubeGeometry(g.kv, 40, 0.5, 8), [g.kv])
  const bit = (a: number, b: number, r: number) => { const pts = Array.from({ length: 14 }, (_, i) => g.kv.getPointAt(a + ((b - a) * i) / 13)); return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, r, 10) }
  const ut = useRef<THREE.Mesh>(null), nedri = useRef<THREE.Mesh>(null)
  useFrame((_, dt) => {
    tm.current += Math.min(dt, 0.05) * (ROLEGT ? 0.25 : 1)
    const s = G.s, gap = t.gap, rond = Math.round(gap * 40)
    if (rond !== sidast.current) {
      sidast.current = rond; geo.current.forEach((x) => x.dispose())
      const opn = 0.2 * gap, a = bit(0, Math.max(0.02, UC - opn), g.r), b = bit(Math.min(0.98, UC + opn), 1, g.r)
      geo.current = [a, b]; if (ut.current) ut.current.geometry = a; if (nedri.current) nedri.current.geometry = b
    }
    // Boðin: niður frá heilanum og, í flökkutauginni, að mestu upp frá þörmunum.
    const M = puls.current; if (!M) return
    const s_ = G.s, hvild = g.id === 'sef' ? (s_.flokku === 2 ? 1 : s_.flokku === 1 ? 0.35 : 0) : (s_.drift === 2 ? 1 : s_.drift === 1 ? 0.65 : G.fasi === 'byrjun' ? 0.2 : 0)
    const klippt = gap > 0.5, ofan = klippt ? UC - 0.22 : 1, nedan = klippt ? UC + 0.22 : 0
    for (let i = 0; i < NP; i++) {
      const upp = g.id === 'sef' ? i < 6 : false, v = upp ? (G.fasi === 'byrjun' ? 0.3 : 0.35) : hvild, hr = 0.12 + 0.5 * v, p = (tm.current * hr + i / NP) % 1
      let u = 0, sy = 0
      if (upp) { u = 1 - p * (1 - nedan); sy = 1 } else { u = p * ofan; sy = v > 0 ? 1 : 0 }
      const k = g.kv.getPointAt(Math.min(1, Math.max(0, u))); o.position.copy(k); const sl = sy * (0.17 + 0.14 * v) * Math.sin(Math.min(1, p * 1.05) * Math.PI) ** 0.5; o.scale.setScalar(sl > 0.02 ? sl : 0); o.updateMatrix(); M.setMatrixAt(i, o.matrix)
    }
    M.instanceMatrix.needsUpdate = true; void s
  })
  useEffect(() => () => { geo.current.forEach((x) => x.dispose()); fita.dispose() }, [fita])
  const smella = (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6 && G.fasi === 'byrjun' && !t.mark) { e.stopPropagation(); onKlippa(g.id) } }
  return <group>
    <mesh ref={ut} material={efni} raycast={() => null} frustumCulled={false} /><mesh ref={nedri} material={efni} raycast={() => null} frustumCulled={false} />
    <instancedMesh ref={puls} args={[undefined, pm, NP]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[1, 10, 8]} /></instancedMesh>
    <mesh geometry={fita} onClick={smella} onPointerOver={() => { if (G.fasi === 'byrjun' && !t.mark) document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}><meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} /></mesh>
  </group>
}

/** Skærin lokast um taugina og neisti fer út. */
function Skaeri({ g, t }: { g: Gerd; t: Taug }) {
  const r = useRef<THREE.Group>(null), a = useRef<THREE.Group>(null), b = useRef<THREE.Group>(null), n = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), [])
  const stad = useMemo(() => g.kv.getPointAt(UC), [g]), efni = useMemo(() => new THREE.MeshStandardMaterial({ color: '#dfe6ee', metalness: 0.8, roughness: 0.25 }), []), neisti = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffe9a0', transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), [])
  useFrame(() => {
    const k = t.snip, G = r.current; if (!G) return
    G.visible = k >= 0 && k < 1.3; if (!G.visible) return
    const op = 0.55 * (1 - mjuk(0.1, 0.42, k)), inn = mjuk(0, 0.12, k) * (1 - mjuk(1.0, 1.3, k))
    a.current?.rotation.set(0, 0, op); b.current?.rotation.set(0, 0, -op); G.scale.setScalar(inn * 1.05)
    const N = n.current; if (N) for (let i = 0; i < 10; i++) { const q = Math.max(0, k - 0.3) , an = i * 0.63, d = q * (0.6 + 0.4 * ((i * 7) % 5) / 4) * 1.6; o.position.set(Math.cos(an) * d, Math.sin(an) * d - q * q * 0.6, 0.1); o.scale.setScalar(k > 0.3 && k < 0.9 ? 0.07 * (1 - (k - 0.3) / 0.6) : 0); o.updateMatrix(); N.setMatrixAt(i, o.matrix) } if (N) N.instanceMatrix.needsUpdate = true
  })
  const blad = <><mesh position={[0.62, 0, 0]} material={efni} raycast={() => null}><boxGeometry args={[1.3, 0.17, 0.06]} /></mesh><mesh position={[-0.55, 0.3, 0]} material={efni} raycast={() => null}><torusGeometry args={[0.24, 0.05, 8, 20]} /></mesh></>
  return <group ref={r} position={stad} visible={false}>
    <group ref={a}>{blad}</group><group ref={b}><group scale={[1, -1, 1]}>{blad}</group></group>
    <instancedMesh ref={n} args={[undefined, neisti, 10]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[1, 8, 6]} /></instancedMesh>
  </group>
}

function Heilinn({ lodrett }: { lodrett: boolean }) {
  const { scene } = useLikanskra('./models/heili.glb'), m = useVef({ a: '#ecaa9c', b: '#c06a66', tid: 3, hryf: 0.01, gljai: 0.4 })
  const d = useMemo(() => {
    const g: THREE.BufferGeometry[] = []; scene.traverse((x) => { if ((x as THREE.Mesh).isMesh) g.push((x as THREE.Mesh).geometry) })
    const b = new THREE.Box3(); g.forEach((q) => { q.computeBoundingBox(); b.union(q.boundingBox!) })
    return { g, mid: b.getCenter(new THREE.Vector3()), min: b.min.y, h: b.max.y - b.min.y }
  }, [scene])
  const s = (lodrett ? 2.3 : 3.1) / 1.0
  return <group position={[0, 6.6 + (lodrett ? 0.4 : 0.6), -0.5]} scale={s} rotation={[0, -Math.PI / 2, 0]}>
    <group position={[-d.mid.x, -d.mid.y, -d.mid.z]}>{d.g.map((q, i) => <mesh key={i} geometry={q} material={m} raycast={() => null} />)}</group>
  </group>
}

export function Taugarnar({ G, lodrett, onKlippa, merki }: { G: Heimur; lodrett: boolean; onKlippa: (t: Taugaval) => void; merki: boolean }) {
  const t = useMemo(() => taugar(lodrett), [lodrett])
  return <group>
    <Heilinn lodrett={lodrett} />
    {t.map((g) => <group key={g.id}><Taugin g={g} G={G} t={g.id === 'sef' ? G.sef : G.drift} onKlippa={onKlippa} /><Skaeri g={g} t={g.id === 'sef' ? G.sef : G.drift} /></group>)}
    {merki && <><Merki position={[0.2, 8.9, 0]} texti="Heilinn" flokkur="daufur" />
      <Merki position={[-4.2, 3.3, 0.3]} texti="Flökkutaug" flokkur="daufur" hlid={-1} />
      <Merki position={[3.7, 3.3, 0.3]} texti="Driftaugar" flokkur="daufur" /></>}
  </group>
}
