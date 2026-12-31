import { useMemo } from 'react'
import { useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import SAM from '../../data/mork/amfoterisin.json'
import { useMjukt } from '../../sjukdomar/Senur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Sameind } from '../Senur'
import type { Senueigindi } from '../sena'
import { lerp, type P3 } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'

const LYF = '#4fd0e8', ERG = '#e6bd2c', KAL = '#b070ff'
const D = SAM as unknown as { amb: Sameind; erg: Sameind }
/** Sameind sem eitt net, langi ásinn lóðréttur og lengdin 1. Hnitin eru þegar miðjuð í smíðinni. */
function netid(m: Sameind, r: number) {
  const y = m.a.map((a) => a[2] as number), L = Math.max(...y) - Math.min(...y)
  return mergeGeometries(m.a.map((a) => new THREE.SphereGeometry(r, 9, 7).translate(a[1] as number, a[2] as number, a[3] as number)))!.scale(1 / L, 1 / L, 1 / L)
}

/* ---------- Himna sveppsins ---------- */
const NE = 96, NA = 44, NK = 70, HRING = 7
export function Svampurinn({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), K = useMjukt(lyf ? 1 : 0, 0.35)
  const ge = useMemo(() => netid(D.erg, 0.95), []), ga = useMemo(() => netid(D.amb, 0.95), [])
  const ee = useMemo(() => new THREE.MeshStandardMaterial({ color: ERG, emissive: '#a07808', emissiveIntensity: 0.14, roughness: 0.45 }), []), ea = useMemo(() => new THREE.MeshStandardMaterial({ color: LYF, emissive: '#1a7890', emissiveIntensity: 0.3, roughness: 0.4 }), [])
  const w = sima ? 9 : 14, SV: P3 = sima ? [-1.2, 3.1, -0.5] : [-2.6, 2.9, -0.5], GOT: number[] = sima ? [2.6] : [2.4, 4.7]
  const naerri = (x: number, z: number) => GOT.some((c) => Math.hypot(x - c, z + 0.45) < 0.5)
  /** Ergósteról í himnunni: x, lag (1 efra, -1 neðra), z. */
  const st = useMemo(() => { const u: P3[] = []; for (let i = 0; u.length < NE; i++) { const x = (slembi(i, 2201) - 0.5) * w * 0.96, z = -1.1 * slembi(i, 2202) + 0.12; if (!naerri(x, z)) u.push([x, slembi(i, 2203) > 0.5 ? 1 : -1, z]) } return u }, [w])
  /** Staður í svampinum fyrir sameind i. */
  const svamp = (i: number, s: number): P3 => { const a = slembi(i, s) * 6.28, b = Math.acos(2 * slembi(i, s + 1) - 1), r = Math.cbrt(slembi(i, s + 2)); return [SV[0] + 2.1 * r * Math.sin(b) * Math.cos(a), SV[1] + 0.85 * r * Math.cos(b), SV[2] + 0.75 * r * Math.sin(b) * Math.sin(a)] }

  /** Ergósteról: stendur í himnunni og er dregið upp í svampinn þegar lyfið er komið. */
  const erg = (i: number, o: THREE.Object3D, t: number) => {
    const p = st[i], fer = slembi(i, 2204) < 0.72, a = slembi(i, 2205) * 0.55, u = fer ? mjuk(a, a + 0.4, K.current) : 0, q = svamp(i, 2206)
    const x0 = p[0] + 0.05 * Math.sin(t * 0.5 + i), y0 = p[1] * 0.3 + 0.02 * Math.sin(t + i)
    o.position.set(lerp(x0, q[0], u), lerp(y0, q[1], u) + Math.sin(u * Math.PI) * 0.6, lerp(p[2], q[2], u))
    o.rotation.set((slembi(i, 2207) - 0.5) * 0.1 + u * slembi(i, 2208) * 3, slembi(i, 2209) * 6.28 + u * t * 0.2, (p[1] < 0 ? Math.PI : 0) * (1 - u) + 0.05 * Math.sin(t * 0.9 + i) + u * (slembi(i, 2210) - 0.5) * 3)
    o.scale.setScalar(0.6)
  }
  /** Lyfið: fyrst svampur ofan á himnunni, svo hringir úr sjö sameindum í himnunni sjálfri. */
  const nGat = GOT.length * HRING
  const amb = (i: number, o: THREE.Object3D, t: number) => {
    if (i < nGat) {
      const c = GOT[Math.floor(i / HRING)], f = ((i % HRING) / HRING) * 6.28, v = mjuk(0.35, 0.75, K.current); if (v < 0.02) return false
      o.position.set(c + 0.3 * Math.cos(f), 0.02 * Math.sin(t + i), -0.45 + 0.3 * Math.sin(f)); o.rotation.set(0, -f, 0); o.scale.setScalar(0.85 * v); return
    }
    const j = i - nGat, v = mjuk(slembi(j, 2211) * 0.3, slembi(j, 2211) * 0.3 + 0.3, K.current); if (v < 0.02) return false
    const q = svamp(j, 2212); o.position.set(q[0] + 0.04 * Math.sin(t * 0.6 + j), q[1] + 0.04 * Math.cos(t * 0.5 + j), q[2])
    o.rotation.set(1.2 + (slembi(j, 2215) - 0.5) * 1.4, slembi(j, 2216) * 6.28, (slembi(j, 2217) - 0.5) * 1.2); o.scale.setScalar(0.85 * v)
  }

  return <group position={sima ? [0.3, -0.6, 0] : [0.9, -1.6, 0]} scale={sima ? 0.4 : 0.72} rotation={[0.1, -0.08, 0]}>
    <Fitulag w={w} d={1.3} k={0.95} gat={naerri} />
    <Eintok n={NE} geo={ge} efni={ee} f={erg} /><Eintok n={nGat + NA} geo={ga} efni={ea} f={amb} />
    {/* Kalíum: inni í sveppnum, lekur út um götin þegar lyfið er komið */}
    <Agnir n={NK} litur={KAL} ljos={0.6} r={0.1} f={(i, t, o) => {
      const x0 = (slembi(i, 2218) - 0.5) * w * 0.92, y0 = -1.2 - 1.6 * slembi(i, 2219), z0 = 0.3 * slembi(i, 2220)
      if (slembi(i, 2221) < K.current * 0.6) {
        const c = GOT[i % GOT.length], r = (slembi(i, 2222) + t * 0.09) % 1, a = mjuk(0, 0.4, r), b = mjuk(0.4, 0.6, r), e = mjuk(0.6, 1, r)
        o.position.set(lerp(lerp(x0, c, a), c + (slembi(i, 2223) - 0.5) * 5, e), lerp(lerp(y0, -0.9, a), 0.9, b) + 1.9 * slembi(i, 2224) * e, lerp(lerp(z0, -0.45, a), 0.3 * slembi(i, 2225), e))
        o.scale.setScalar(Math.min(1, r * 14, (1 - r) * 10)); return
      }
      o.position.set(x0 + 0.2 * Math.sin(t * 0.5 + i), y0 + 0.1 * Math.cos(t * 0.7 + i), z0); o.scale.setScalar(1)
    }} />
    <Merki position={[sima ? -3.4 : -5.6, 0.9, 0.5]} texti="Ergósteról" flokkur={lyf ? 'daufur' : ''} />
    <Merki position={[sima ? -3.2 : -5.4, -2.2, 0.5]} texti={lyf ? 'Kalíum lekur út' : 'Kalíum inni í sveppnum'} flokkur={lyf ? 'fremst' : ''} />
    {lyf && <Merki position={[SV[0], SV[1] + 1.4, 0.4]} texti="Lyfið dregur ergósteról til sín" flokkur="fremst" />}
    {lyf && <Merki position={[GOT[0], 1.2, 0.2]} hlid={sima ? 20 : 60} texti="Gat úr sjö sameindum" flokkur="lina" />}
  </group>
}
