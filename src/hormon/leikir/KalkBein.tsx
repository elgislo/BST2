import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { LITIR, type Bord } from './kalk-leid'
import { klemma, straumar } from './kalk-likan'
import { Fingur, Kort, Perlur, PerluHopur, Ror } from './KalkSam'

/** Beinið: sneið af beinyfirborði séð skáhallt ofan frá. Beinmyndunarfrumurnar (bláar) eru á yfirborðinu og fá boðin frá PTH, beinátfrumurnar (rauðbrúnar) vakna dögum seinna og grafa holur.
 *  Kalk sem losnar fer upp í æðina. Holurnar dýpka eftir því sem beinið tapast, svo það sést á beininu sjálfu hvað var tekið. */
const TH = 1.0, GY = -0.12, GZ = 0.0, BR = 0.45, DJ = 0.55
const GRUF = [{ x: -0.22, z: -0.26, r: 0.13, v: 1 }, { x: 0.2, z: -0.3, r: 0.11, v: 0.85 }, { x: -0.04, z: 0.0, r: 0.14, v: 1.1 }, { x: 0.26, z: 0.14, r: 0.1, v: 0.9 }, { x: -0.28, z: 0.24, r: 0.1, v: 0.8 }, { x: 0.04, z: 0.32, r: 0.12, v: 1 }, { x: 0.3, z: -0.04, r: 0.08, v: 0.7 }]
const OB = Array.from({ length: 26 }, (_, i) => ({ x: -0.38 + 0.76 * slembi(i, 1), z: -0.48 + 0.96 * slembi(i, 2), s: 0.8 + 0.5 * slembi(i, 3) })).filter((p) => GRUF.every((g) => Math.hypot(p.x - g.x, p.z - g.z) > g.r + 0.045)).slice(0, 16)
const ivory = new THREE.Color('#efe3c5'), brun = new THREE.Color('#7a5236'), hlid = new THREE.Color('#d6c7a3'), pora = new THREE.Color('#5a3f2c')
const kort = (x: number, h: number, z: number): [number, number, number] => [x, GY + h * Math.cos(TH) - z * Math.sin(TH), GZ + h * Math.sin(TH) + z * Math.cos(TH)]
const grufa = (x: number, z: number, slit: number) => {
  let h = 0.004 * Math.sin(x * 40) * Math.cos(z * 33) + 0.003 * Math.sin(x * 90 + z * 70)
  for (const g of GRUF) { const d = Math.hypot(x - g.x, z - g.z) / g.r; h -= (0.012 + 0.08 * slit * g.v) * Math.exp(-d * d * 2.2) }
  return h * Math.min(1, Math.max(0, (BR - Math.abs(x)) / 0.05)) * Math.min(1, Math.max(0, (DJ - Math.abs(z)) / 0.05))
}
const BYLGJA = [[-0.5, 0.64], [-0.2, 0.64], [0.2, 0.64], [0.5, 0.64]].map(([x, y]) => [x, y, 0.02] as [number, number, number])

export function Bein({ B }: { B: Bord }) {
  const slab = useRef<THREE.Mesh>(null), s = useRef({ slit: -1, oc: -1, t: 0, bead: 0, neisti: 0, naest: 0, flass: 0 })
  const cells = useRef<THREE.Group[]>([]), obs = useRef<THREE.Mesh[]>([]), oc = useRef<THREE.Group[]>([])
  const geo = useMemo(() => { const g = new THREE.BoxGeometry(2 * BR, 0.5, 2 * DJ, 64, 1, 72), n = g.attributes.position.count; g.setAttribute('color', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); return g }, [])
  const top = useMemo(() => { const p = geo.attributes.position, a: number[] = []; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0.249) a.push(i); return a }, [geo])
  const hl = useMemo(() => new Perlur(60), []), rb = useMemo(() => new Perlur(16), []), nei = useMemo(() => new Perlur(30), [])
  const ob = useMemo(() => new THREE.MeshStandardMaterial({ color: '#7e8bff', emissive: '#6a78ff', emissiveIntensity: 0.4, roughness: 0.4 }), [])
  const perlur = useMemo(() => Array.from({ length: 60 }, () => ({ a: 9, l: 1, x0: 0, y0: 0, z0: 0, x1: 0, k: 0 })), []), neistar = useMemo(() => Array.from({ length: 30 }, () => ({ a: 9, l: 0.6, x0: 0, y0: 0, z0: 0, x1: 0, y1: 0, z1: 0 })), [])
  const tmp = useMemo(() => new THREE.Color(), [])
  const mala = (slit: number) => {
    const p = geo.attributes.position, c = geo.attributes.color as THREE.BufferAttribute
    for (const i of top) { const x = p.getX(i), z = p.getZ(i), h = grufa(x, z, slit); p.setY(i, 0.25 + h) }
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i), eT = y > 0.2
      if (eT) { const h = y - 0.25, f = klemma(-h / 0.06); tmp.copy(ivory).lerp(brun, f * f * 0.9 + 0.1 * slembi(i)) }
      else { tmp.copy(hlid); const q = slembi(Math.floor(x * 38), Math.floor(y * 20) + Math.floor(z * 31)); if (q < 0.1 + 0.4 * slit) tmp.lerp(pora, 0.85); else tmp.multiplyScalar(0.8 + 0.2 * slembi(i, 3)) }
      c.setXYZ(i, tmp.r, tmp.g, tmp.b)
    }
    p.needsUpdate = true; c.needsUpdate = true; geo.computeVertexNormals()
  }
  useFrame(({ clock }, dt0) => {
    const dt = Math.min(dt0, 0.05), S = B.S, q = s.current, t = clock.elapsedTime, f = B.fingur[0], fl = straumar(S, B.inn)
    q.t = t; const slit = klemma((100 - S.B) / 45)
    if (Math.abs(slit - q.slit) > 0.012 || Math.abs(S.OC - q.oc) > 0.03) { q.slit = slit; q.oc = S.OC; mala(slit) }
    const rubb = B.inn.bein, fx = f.x, fy = f.y, sz = -(fy - GY) / Math.sin(TH)
    // Beinmyndunarfrumur: bregðast við fingrinum og stækka þegar boðin fara af stað.
    obs.current.forEach((m, i) => { if (!m) return; const o = OB[i], d = Math.hypot(o.x - fx, o.z - sz) * (f.a > 0.02 ? 1 : 9), b = Math.max(0, 1 - d / 0.3) * rubb + S.S * 0.5, h = grufa(o.x, o.z, slit); m.position.set(o.x, h + 0.028 + 0.012 * b, o.z); m.scale.set(0.05 * o.s * (1 + 0.25 * b), 0.032 * (1 + 0.5 * b), 0.05 * o.s * (1 + 0.25 * b)) })
    ob.emissiveIntensity = 0.3 + 1.7 * Math.min(1, rubb * 0.8 + S.S * 1.3)
    // Beinátfrumur: fruman vex eftir því sem virknin eykst.
    oc.current.forEach((g, i) => {
      if (!g) return; const p = GRUF[i], h = grufa(p.x, p.z, slit), u = mjuk(0.01 + i * 0.07, 0.14 + i * 0.09, S.OC), pre = 1 - u
      g.position.set(p.x, h + 0.01, p.z); g.scale.setScalar(0.35 + 0.65 * u); g.children[0].visible = u > 0.03; g.children[1].visible = pre > 0.02 && u <= 0.03 || (S.OC < 0.01 + i * 0.07)
      const d = g.children[0] as THREE.Mesh; if (d) { const sw = 1 + 0.05 * Math.sin(t * 5 + i) * u; d.scale.set(1.15 * sw, 0.8 + 0.2 * u, 1.15 * sw) }
    })
    // Kalk sem losnar: strax úr yfirborðinu og jafnt og þétt úr holunum.
    q.bead += dt * (fl.strax * 16 + fl.beinatur * 22 + 0.4)
    while (q.bead > 1) {
      q.bead--; const i = perlur.findIndex((b) => b.a > b.l); if (i < 0) break
      const fromPit = slembi(t * 100, 1) < (fl.beinatur / (fl.beinatur + fl.strax + 0.001)), g = GRUF[Math.floor(slembi(t * 31, 2) * GRUF.length)]
      const x = fromPit ? g.x + (slembi(t * 7) - 0.5) * 0.08 : -0.38 + 0.76 * slembi(t * 17, 3), z = fromPit ? g.z + (slembi(t * 9, 1) - 0.5) * 0.08 : -0.45 + 0.9 * slembi(t * 13, 4), p = kort(x, grufa(x, z, slit), z)
      Object.assign(perlur[i], { a: 0, l: 1.5 + 0.4 * slembi(t, 5), x0: p[0], y0: p[1], z0: p[2], x1: -0.2 + 0.5 * slembi(t * 5, 6) })
    }
    perlur.forEach((b, i) => {
      b.a += dt; if (b.a >= b.l) return hl.fela(i)
      const u = b.a / b.l, up = Math.min(1, u / 0.55), e = up * up * (3 - 2 * up)
      if (u < 0.55) { const x = b.x0 + (b.x1 - b.x0) * e, y = b.y0 + (0.62 - b.y0) * e, z = b.z0 * (1 - e) + 0.02 * e; hl.setja(i, x, y, z + 0.04 * Math.sin(e * 3.14), 0.02 + 0.006 * Math.sin(b.a * 12), LITIR.kalk) }
      else { const k = (u - 0.55) / 0.45; hl.setja(i, b.x1 + k * (0.55 - b.x1), 0.62, 0.02, 0.02 * (1 - k * k), LITIR.kalk) }
    })
    hl.lok()
    // Rauðkorn í æðinni.
    for (let i = 0; i < 16; i++) { const x = ((i / 16 + t * 0.12) % 1) - 0.5; rb.setja(i, x * 1.05, 0.64 + 0.018 * Math.sin(i * 3), 0.025, 0.026, '#c8283a') } rb.lok()
    // Boðin: neistar frá beinmyndunarfrumum til beinátfrumna meðan nuddað er.
    q.naest -= dt * (rubb * 14 + S.S * 4)
    if (q.naest < 0) { q.naest = 1; const i = neistar.findIndex((b) => b.a > b.l); if (i >= 0) { const o = OB[Math.floor(slembi(t * 21, 4) * OB.length)], g = GRUF[Math.floor(slembi(t * 23, 5) * GRUF.length)], a = kort(o.x, grufa(o.x, o.z, slit) + 0.05, o.z), b = kort(g.x, 0.12, g.z); Object.assign(neistar[i], { a: 0, l: 0.55, x0: a[0], y0: a[1], z0: a[2], x1: b[0], y1: b[1], z1: b[2] }) } }
    neistar.forEach((b, i) => { b.a += dt; if (b.a >= b.l) return nei.fela(i); const u = b.a / b.l; nei.setja(i, b.x0 + (b.x1 - b.x0) * u, b.y0 + (b.y1 - b.y0) * u + 0.07 * Math.sin(u * 3.14), b.z0 + (b.z1 - b.z0) * u + 0.1, 0.014 * (1 - 0.4 * u), '#8ff2ff') }); nei.lok()
  })
  return <group>
    <Kort litur="#e8dcc0" a="#34455f" b="#0b1220" virkt={B.inn.bein} />
    <Ror punktar={BYLGJA} r={0.05} litur="#d03048" opacity={0.5} emissive={0.4} />
    <group position={[0, GY, GZ]} rotation={[TH, 0, 0]}>
      <mesh ref={slab} geometry={geo} position={[0, -0.25, 0]}><meshStandardMaterial vertexColors roughness={0.75} /></mesh>
      {OB.map((_, i) => <mesh key={i} ref={(m) => { if (m) obs.current[i] = m }} material={ob}><sphereGeometry args={[1, 14, 10]} /></mesh>)}
      {GRUF.map((p, i) => <group key={i} ref={(m) => { if (m) oc.current[i] = m }}>
        <group><mesh scale={[1.15, 0.8, 1.15]} position={[0, 0.06, 0]}><sphereGeometry args={[0.1, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2 + 0.2]} /><meshStandardMaterial color="#d2593f" emissive="#a02818" emissiveIntensity={0.4} roughness={0.35} transparent opacity={0.92} /></mesh>
          {[0, 1, 2].map((k) => <mesh key={k} position={[Math.cos(k * 2.1) * 0.05, 0.09, Math.sin(k * 2.1) * 0.04]}><sphereGeometry args={[0.018, 10, 8]} /><meshStandardMaterial color="#5a1a26" roughness={0.5} /></mesh>)}
          <mesh position={[0, 0.012, 0]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[0.1, 0.012, 8, 28]} /><meshStandardMaterial color="#ff7a6a" emissive="#ff4a3a" emissiveIntensity={0.7} /></mesh></group>
        <mesh position={[0, 0.02, 0]}><sphereGeometry args={[0.032, 12, 10]} /><meshStandardMaterial color="#9a8a96" roughness={0.5} /></mesh>
      </group>)}
    </group>
    <PerluHopur P={hl} litur={LITIR.kalk} emissive={2.4} /><PerluHopur P={rb} litur="#c8283a" emissive={0.5} geo="diskur" radius={0.5} /><PerluHopur P={nei} litur="#8ff2ff" emissive={3} />
    <Fingur B={B} i={0} litur="#c9f0ff" />
  </group>
}
