import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { type P3, lerp, Skurdur } from './sameiginlegt/grunnur'

/* ---------- Hjartað með og án betablokka ---------- */
const HJH: Record<string, [string, string]> = { sleglaveggur: ['#c0453f', '#7a1f24'], vgattveggur: ['#c4605a', '#802c30'], hgattveggur: ['#b8584f', '#742a2c'], osaed: ['#e0564e', '#96282a'], lungnastofn: ['#5a78c8', '#2f4488'], lungnaslagaedar: ['#5a78c8', '#2f4488'], lungnablaaedar: ['#d8605a', '#8e2c2e'], efriholaed: ['#5570c0', '#2c4080'], nedriholaed: ['#5570c0', '#2c4080'], vkransaed: ['#ff7a62', '#b03a30'], hkransaed: ['#ff7a62', '#b03a30'], hjartablaaedar: ['#6a86d8', '#3a5098'] }
const SLEG = new Set(['sleglaveggur', 'vkransaed', 'hkransaed', 'hjartablaaedar'])
const HK = 4.3, HNU: P3 = [-0.36 * HK, 0.4 * HK, 0.5]
/** Staðir viðtaka á yfirborði hjartans. */
const HVID: P3[] = [[-1.75, 1.55, 0.75], [-1.3, 2, 0.7], [-0.55, -0.5, 2.05], [0.45, -1.15, 2.15], [1.25, -0.35, 1.95], [0.25, 0.1, 2.05], [1.35, -1.6, 1.8]]
function Hjartahluti({ g, n, s }: { g: THREE.BufferGeometry; n: string; s: React.RefObject<{ sl: number; ga: number }> }) {
  const e = useVef({ a: HJH[n][0], b: HJH[n][1], tid: 7, hryf: 0.012, gljai: 0.55 }), m = useRef<THREE.Mesh>(null)
  useFrame(() => { const o = m.current; if (!o) return; const k = SLEG.has(n) ? s.current.sl : /gatt/.test(n) ? s.current.ga : -0.35 * s.current.sl; o.scale.set(1 - k, 1 - k * 0.8, 1 - k) })
  return <mesh ref={m} geometry={g} material={e} raycast={() => null} />
}
const RITN = 260
export function Slattur({ lyf }: { lyf: boolean }) {
  const g = useNet('hjarta'), gv = useNet('mark-metoprolol'), L = useMjukt(lyf ? 1 : 0, 0.7), ev = useVef({ a: '#f0a0a8', b: '#8a3440', tid: 2.4, hryf: 0.03 }), en = useVef({ a: '#e8c878', b: '#a07a34', tid: 3, hryf: 0.02, gljai: 0.5 })
  const s = useRef({ sl: 0, ga: 0 }), fasi = useRef(0), saga = useRef(new Float32Array(RITN)), safn = useRef(0), hn = useRef<THREE.Mesh>(null), glo = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ffe27a', toneMapped: false }), [])
  const taug = useMemo(() => ([[[5.5, 4.2, -1.2], [2.6, 4, 0.4], [0, 3.5, 0.9], [-1.2, 2.7, 0.95], [-1.55, 2.05, 0.85]], [[5.5, 3.8, -1.2], [3.2, 2.7, 0.6], [2.2, 1.2, 1.25], [1.6, 0.3, 1.55], [1.1, -0.15, 1.65]], [[2.2, 1.2, 1.25], [1.4, 0.7, 1.7], [0.7, 0.45, 1.85], [0.3, 0.3, 1.8]]] as P3[][]).map((k) => { const c = new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p))); return { c, g: new THREE.TubeGeometry(c, 70, 0.055, 14) } }), [])
  const bol = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), hr = lerp(1.95, 1.05, L.current); fasi.current = (fasi.current + dt * hr) % 1; const u = fasi.current, afl = lerp(0.085, 0.05, L.current)
    // Hvíldin milli slaga lengist þegar hægir á. Slátturinn sjálfur tekur svipaðan tíma.
    const q = (u / hr) * 1.5; s.current.ga = 0.06 * bol(q, 0.1, 0.05); s.current.sl = afl * (mjuk(0.17, 0.27, q) - mjuk(0.38, 0.55, q))
    glo.color.set('#ffe27a').multiplyScalar(0.7 + 2.2 * bol(q, 0.03, 0.035)); hn.current?.scale.setScalar(1 + 0.6 * bol(q, 0.03, 0.05))
    safn.current += dt; while (safn.current > 1 / 60) { safn.current -= 1 / 60; const S = saga.current; S.copyWithin(0, 1); S[RITN - 1] = 0.1 * bol(q, 0.08, 0.025) - 0.12 * bol(q, 0.165, 0.009) + (0.75 + 0.12 * (1 - L.current)) * bol(q, 0.185, 0.011) - 0.2 * bol(q, 0.207, 0.011) + 0.2 * bol(q, 0.4, 0.045) }
  })
  return <group position={[0.8, 0.35, 0]}>
    <group rotation={[0.05, -0.1, 0]}>
      <group scale={HK}>{Object.keys(HJH).filter((n) => g[n]).map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={s} />)}</group>
      {taug.map((x, i) => <mesh key={i} geometry={x.g} material={en} raycast={() => null} />)}
      <mesh ref={hn} position={[HNU[0], HNU[1], 0.62]} material={glo} raycast={() => null}><sphereGeometry args={[0.13, 28, 20]} /></mesh>
      {HVID.map((p, i) => <group key={i} position={p} scale={0.15}><mesh geometry={gv.mark} material={ev} raycast={() => null} /><Skurdur g={gv.mark_flotur} litur="#f4c4c8" /></group>)}
      {/* Noradrenalín úr taugaendunum */}
      <Agnir n={66} litur="#ffb14a" ljos={0.9} r={0.06} f={(i, t, o) => {
        const v = HVID[i % HVID.length], c = taug[v[1] > 1 ? 0 : i % 2 ? 1 : 2].c, u = (slembi(i) + t * 0.2) % 1, k = mjuk(0.05, 0.6, u), stopp = L.current > slembi(i, 6), a = c.getPoint(1)
        o.position.set(lerp(a.x, v[0], stopp ? 0.8 * k : k), lerp(a.y, v[1] + 0.25, stopp ? 0.8 * k : k), Math.max(a.z, v[2]) + 0.25 + 0.3 * Math.sin(Math.PI * k)); if (stopp) { const w = mjuk(0.6, 1, u); o.position.x += (slembi(i, 1) - 0.5) * 1.8 * w; o.position.y += (slembi(i, 2) - 0.2) * 1.2 * w; o.position.z += 0.6 * w }
        o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6))
      }} />
      {/* Lyfið á viðtökunum og á leið þangað */}
      <Agnir n={HVID.length + 12} litur="#5ff0c8" ljos={0.8} f={(i, t, o) => { if (L.current < 0.03) return false; const v = HVID[i % HVID.length]; if (i < HVID.length) { o.position.set(v[0], v[1] + 0.14, v[2] + 0.2); o.rotation.set(0, 0, 0.5 + i); o.scale.setScalar(1.15 * L.current); return } const u = (slembi(i) + t * 0.12) % 1; o.position.set(lerp(v[0] + (slembi(i, 1) - 0.5) * 3, v[0], u), lerp(v[1] - 1.5 + slembi(i, 2) * 3, v[1], u), v[2] + 0.4 + 0.9 * (1 - u)); o.rotation.set(0, 0, i + t); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current) }}><capsuleGeometry args={[0.06, 0.13, 8, 14]} /></Agnir>
    </group>
    {/* Hjartalínurit */}
    <Agnir n={RITN - 1} litur="#ffd9cf" ljos={1.1} f={(i, _t, o) => { const br = 8.2 / RITN, y0 = saga.current[i] * 0.95, dy = saga.current[i + 1] * 0.95 - y0, k = Math.min(1, i / 90); o.position.set(-4.1 + (i + 0.5) * br, -3.1 + y0 + dy / 2, 1.2); o.rotation.set(0, 0, Math.atan2(dy, br) - Math.PI / 2); o.scale.set(k, Math.hypot(br, dy) + 0.02, k) }}><cylinderGeometry args={[0.026, 0.026, 1, 8]} /></Agnir>
    <Merki position={[HNU[0] - 0.1, HNU[1], 0.7]} hlid={-80} texti="Sínushnútur" flokkur="lina" /><Merki position={[2.4, 1.6, 1.1]} hlid={60} texti="Semjutaug" flokkur="lina daufur" /><Merki position={[1.35, -0.35, 2.1]} hlid={80} texti={lyf ? 'Lyfið situr í β1-viðtaka' : 'β1-viðtaki'} flokkur={lyf ? 'lina fremst' : 'lina'} /><Merki position={[-2.6, -2.35, 1.2]} texti={lyf ? 'Hægari púls' : 'Hraður púls'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}
