import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../../sjukdomar/Senur'
import { Agnir } from '../../../svid/Agnir'
import { mjuk, slembi } from '../../../svid/Leiksvid'
import { Merki } from '../../../svid/Merki'
import { thel } from '../kolkisin'
import { lerp, type P3 } from './grunnur'

/* Æð í heila: þétt þel, grunnhimna og stjarnfruma með fætur á æðinni. T-frumur festast á VCAM og smeygja sér út að tauginni. */
const NF = 11, VY = -0.75, GOT = [-2, 0, 2], R = 0.42, VCAM = '#7ee0a0', TB = '#6fc4f0'
const THEL = Array.from({ length: 27 }, (_, i): P3 => [-8 + (i % 9) * 2, 0, -0.2 - Math.floor(i / 9) * 0.9])
const STJ: P3 = [-3.7, 1.55, -0.35], FAETUR: P3[] = [[-5.4, VY + 0.36, 0], [-3.9, VY + 0.36, 0.1], [-2.7, VY + 0.36, -0.2], [-6.2, 2.6, -0.6], [-2.2, 2.75, -0.5], [-4.6, 3, -0.6]]
const MX = (i: number) => 0.1 + i * 1.95, AY = 1.75
/** lyf dregur úr festingu og hleypir færri í gegn. laust sýnir VCAM laust í blóði með lyfinu. */
export function Heilaaed({ lyf, laust = false, textar }: { lyf: boolean; laust?: boolean; textar: [string, string] }) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.7), b = useNet('blodfrumur'), T = useRef(0), vog = useMemo(() => new Float32Array(NF), []), latur = useMemo(() => new Float32Array(NF), [])
  const st = useMemo(() => Array.from({ length: NF }, () => ({ p: new THREE.Vector3(), sx: 1, sy: 1, k: 0, sn: 0 })), []), o = useMemo(() => new THREE.Object3D(), []), fr = useRef<THREE.InstancedMesh>(null)
  const th = useVef({ a: '#d88a8c', b: '#8c3c4a', tid: 3, hryf: 0.012, gljai: 0.5 }), bak = useVef({ a: '#7c2e3a', b: '#42121c', tid: 1.4, hryf: 0.02, gljai: 0.3, tvihlida: true }), sj = useVef({ a: '#b88ad8', b: '#5c3a80', tid: 3, hryf: 0.03, gljai: 0.35 }), my = useVef({ a: '#b8903f', b: '#6e4a18', tid: 2.4, hryf: 0.015, gljai: 0.35 }), si = useVef({ a: '#d9a6d8', b: '#7a4c86', tid: 2, hryf: 0.02, gljai: 0.4 }), tf = useVef({ a: TB, b: '#2a6288', tid: 3, hryf: 0.04, gljai: 0.4 })
  const g = useMemo(() => ({
    thel: thel(), bak: new THREE.CylinderGeometry(1.75, 1.75, 16, 60, 1, true, Math.PI, Math.PI * 0.62).rotateZ(Math.PI / 2),
    armar: FAETUR.map((f) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(...STJ), new THREE.Vector3(lerp(STJ[0], f[0], 0.5) + 0.15, lerp(STJ[1], f[1], 0.45), lerp(STJ[2], f[2], 0.5) + 0.12), new THREE.Vector3(...f)]), 24, 0.09, 14)),
    myli: (() => { const p: THREE.Vector2[] = [], n = 40; for (let i = 0; i <= n; i++) { const u = i / n; p.push(new THREE.Vector2(0.16 + 0.2 * Math.sqrt(Math.min(1, Math.sin(Math.PI * u) * 4)), (u - 0.5) * 1.75)) } return new THREE.LatheGeometry(p, 44).rotateZ(Math.PI / 2) })(),
  }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const t = T.current
    for (let i = 0; i < NF; i++) {
      const u = (i / NF + t * 0.036) % 1, s = st[i], gx = GOT[i % 3]
      if (u < 0.3) latur[i] = slembi(i, 1232) < lerp(0.9, 0.12, L.current) ? 1 : 0
      vog[i] += (latur[i] - vog[i]) * Math.min(1, dt * 2.5)
      const v = (slembi(i, 1233) + t * 0.09) % 1, fx = lerp(-7.8, 7.8, v), fy = VY - 1.05 - 0.5 * slembi(i, 1234)
      const velt = mjuk(0.05, 0.32, u), gegn = mjuk(0.34, 0.52, u), upp = mjuk(0.52, 0.76, u), tx = 0.4 + 5.2 * slembi(i, 1235), ty = AY - 0.72
      const sx = lerp(lerp(-7.4, gx, velt), tx, upp), sy = lerp(lerp(lerp(fy, VY - R * 0.98, mjuk(0, 0.12, u)), VY + R * 1.25, gegn), ty, upp) + 0.05 * Math.sin(t * 1.6 + i) * upp, kr = Math.sin(Math.PI * gegn), w = vog[i]
      s.p.set(lerp(fx, sx, w), lerp(fy, sy, w), 0.15 + 0.2 * upp * w); s.sx = 1 - 0.52 * kr * w; s.sy = 1 + 0.6 * kr * w; s.sn = -(sx * 1.7) * (1 - gegn) * w - fx * (1 - w) * 0.5
      s.k = lerp(Math.min(1, v * 9, (1 - v) * 9), Math.min(1, u * 9, (1 - u) * 9), w)
    }
    const m = fr.current; if (!m) return
    for (let i = 0; i < NF; i++) { const s = st[i]; o.position.copy(s.p); o.rotation.set(0, 0, s.sy > 1.02 ? 0 : s.sn); o.scale.set(R * s.sx * s.k, R * s.sy * s.k, R * s.k); o.updateMatrix(); m.setMatrixAt(i, o.matrix) } m.instanceMatrix.needsUpdate = true
  })
  return <group position={sima ? [0, 0.95, 0] : [1.05, 0.1, 0]} scale={sima ? 0.47 : 0.88}>
    <mesh geometry={g.bak} material={bak} position={[0, VY - 0.35, -0.55]} raycast={() => null} />
    <instancedMesh args={[g.thel, th, 27]} ref={(m) => { if (!m) return; THEL.forEach((p, i) => { o.position.set(p[0], VY, p[2]); o.rotation.set(0, 0, 0); o.scale.set(1.03, 1, 0.58); o.updateMatrix(); m.setMatrixAt(i, o.matrix) }); m.instanceMatrix.needsUpdate = true }} raycast={() => null} />
    {/* Þéttitengi á milli frumnanna */}
    <Agnir n={24} litur="#f0c050" ljos={0.15} f={(i, _t, q) => { q.position.set(-7 + (i >> 1) % 8 * 2, VY + (i % 2 ? 0.05 : -0.05), 0.36 - Math.floor(i / 16) * 0.5) }}><sphereGeometry args={[0.055, 14, 10]} /></Agnir>
    <Agnir n={60} litur={VCAM} ljos={0.35} f={(i, _t, q) => { const x = -6.9 + i * 0.235; if (GOT.some((h) => Math.abs(h - 1 - x) < 0.05) || slembi(i, 1236) < L.current * (laust ? 0.72 : 0)) return false; q.position.set(x, VY - 0.2, 0.28) }}><coneGeometry args={[0.045, 0.2, 10]} /></Agnir>
    {/* Laust VCAM í blóðinu, sumt á T-frumunum */}
    {laust && <Agnir n={36} litur={VCAM} ljos={0.35} f={(i, t, q) => { if (slembi(i, 1237) > L.current) return false; if (i < 22) { const s = st[i % NF], a = i * 2.1 + t * 0.4; if (s.p.y > VY - 0.2 || s.k < 0.4) return false; q.position.set(s.p.x + Math.cos(a) * 0.44, s.p.y + Math.sin(a) * 0.44, 0.3); q.rotation.z = a + Math.PI / 2; q.scale.setScalar(s.k); return } const u = (slembi(i, 1238) + t * 0.08) % 1; q.position.set(lerp(-7.4, 7.4, u), VY - 0.6 - 1.2 * slembi(i, 1239), 0.3); q.rotation.set(t + i, i, 0); q.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><coneGeometry args={[0.05, 0.2, 10]} /></Agnir>}
    <Agnir n={46} litur="#c8242e" ljos={0.1} f={(i, t, q) => { const u = (slembi(i, 1240) + t * (0.09 + 0.04 * slembi(i, 1241))) % 1; q.position.set((u - 0.5) * 15.5, VY - 0.75 - 1.25 * slembi(i, 1242), -0.55 - 0.7 * slembi(i, 1243)); q.rotation.set(t + i, i * 2, t * 0.6); q.scale.setScalar(0.22 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={b.raudkorn_ein} attach="geometry" /></Agnir>
    <instancedMesh ref={fr} args={[undefined, tf, NF]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></instancedMesh>
    {/* Stjarnfruma með fætur á æðinni */}
    <mesh position={STJ} scale={[0.55, 0.48, 0.42]} material={sj} raycast={() => null}><sphereGeometry args={[1, 40, 28]} /></mesh>
    {g.armar.map((a, i) => <mesh key={i} geometry={a} material={sj} raycast={() => null} />)}
    {FAETUR.slice(3).map((f, i) => <mesh key={i} position={f} material={sj} raycast={() => null}><sphereGeometry args={[0.09, 18, 14]} /></mesh>)}
    {FAETUR.slice(0, 3).map((f, i) => <mesh key={i} position={[f[0], f[1] - 0.02, f[2]]} scale={[0.5, 0.11, 0.32]} material={sj} raycast={() => null}><sphereGeometry args={[1, 32, 20]} /></mesh>)}
    {/* Taugasími */}
    <mesh position={[4, AY, 0]} rotation={[0, 0, Math.PI / 2]} material={si} raycast={() => null}><cylinderGeometry args={[0.14, 0.14, 11, 28]} /></mesh>
    {[0, 1, 2, 3].map((i) => <mesh key={i} position={[MX(i), AY, 0]} geometry={g.myli} material={my} raycast={() => null} />)}
    <Agnir n={18} litur="#f2cf80" ljos={0.12} f={(i, t, q) => { if (slembi(i, 1244) < L.current * 0.9) return false; const u = (slembi(i, 1245) + t * 0.09) % 1; q.position.set(0.3 + 5.4 * slembi(i, 1246), AY - 0.4 - 0.7 * u, 0.3 + 0.3 * u); q.rotation.set(t + i, i, 0); q.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><tetrahedronGeometry args={[0.09, 1]} /></Agnir>
    <Merki position={[STJ[0] + 1.25, STJ[1] - 0.05, 0.2]} texti="Stjarnfruma" flokkur="daufur" /><Merki position={[MX(1.5), AY + 0.7, 0.2]} texti="Taugasími með mýli" flokkur="daufur" />
    <Merki position={sima ? [2.9, VY + 0.6, 0.4] : [3.6, VY + 0.55, 0.4]} texti="Þéttur æðaveggur" flokkur="daufur" />
    <Merki position={[0, VY - 2.25, 0.5]} texti={lyf ? textar[1] : textar[0]} flokkur="fremst" />
  </group>
}
