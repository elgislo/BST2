import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, Ferill, Grunnlina, Heili, stada, Svid, toppur, useSima, type P3 } from './sameiginlegt/Heilanet'

const kost = (m: number[], g: number) => (u: number) => Math.min(1, g + 0.03 * Math.sin(u * 40) + m.reduce((s, q) => s + 0.5 * toppur(u, q, 0.011), 0))
/** niv: hæð í glasinu. hiti: 0 blátt til 1 appelsínugult. flod: flæðir yfir? lota: hækkar og lækkar í lotum. bil: sekúndur milli dropa. */
const STIG = [
  { niv: 0.3, hiti: 0, flod: false, lota: false, full: false, bil: 3.2, ma: 0.15, br: 0.6, t: 'Gárast og sléttist', m: 'Jafnar sig', f: (u: number) => 0.08 + 0.18 * toppur(u, 0.3, 0.02) + 0.14 * toppur(u, 0.72, 0.02) },
  { niv: 0.86, hiti: 0.75, flod: false, lota: false, full: false, bil: 5, ma: 0.6, br: 0.5, t: 'Fullt upp að barmi', m: 'Pirringur á milli kasta', f: kost([], 0.45) },
  { niv: 0.95, hiti: 1, flod: true, lota: false, full: false, bil: 2.8, ma: 1, br: 0.95, t: 'Einn dropi og það flæðir', m: 'Kast', f: kost([0.04, 0.12, 0.21, 0.28, 0.36, 0.45, 0.52, 0.6, 0.68, 0.77, 0.84, 0.93], 0.45) },
  { niv: 0.28, hiti: 0, flod: false, lota: true, full: false, bil: 3.4, ma: 0.5, br: 0.5, t: 'Hækkar og lækkar í lotum', m: 'Skýr lota og svo venjulegt skap', f: (u: number) => 0.08 + 0.8 / (1 + Math.exp(-(u - 0.36) * 90)) - 0.8 / (1 + Math.exp(-(u - 0.68) * 90)) },
  { niv: 0.62, hiti: -1, flod: false, lota: false, full: true, bil: 4, ma: 0.5, br: 0.5, t: 'Færri köst en þyngra skap', m: 'Kvíði og þunglyndi algengari', f: (u: number) => 0.34 + 0.12 * Math.sin(u * 9) + 0.05 * Math.sin(u * 31) },
  { niv: 0.46, hiti: 0.25, flod: false, lota: false, full: false, bil: 3.2, ma: 0.3, br: 0.75, t: 'Aftur rými fyrir dropann', m: 'Þolir mótlæti betur', f: (u: number) => 0.2 + 0.1 * (1 - u) + 0.28 * toppur(u, 0.18, 0.015) + 0.2 * toppur(u, 0.6, 0.015) },
]
const R = 0.92, HG = 2.1, BOTN = -1.35, GX = 0.85, KALT = new THREE.Color('#4a98d8'), HEITT = new THREE.Color('#ff6a2a'), THUNGT = new THREE.Color('#7a6ad0')
const HRINGIR = 22, GEIRAR = 56
/** Skífa með mörgum hringjum svo yfirborðið geti gárast. */
const skifa = () => new THREE.RingGeometry(0.001, R - 0.05, GEIRAR, HRINGIR).rotateX(-Math.PI / 2)
const BRAUT: P3[][] = [[[0.25, 6.87, 0.1], [0.24, 7.15, 0.42], [0.2, 7.45, 0.62]]]

/** Glas þar sem hæðin er pirringurinn og dropar eru mótlæti. Þegar glasið er barmafullt flæðir yfir við einn dropa. */
export function Barmur(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), N = useMjukt(a.niv, 0.9), H = useMjukt(Math.max(0, a.hiti), 1), TH = useMjukt(a.hiti < 0 ? 1 : 0, 1), T = useRef(0), tL = useRef(0), sidast = useRef(-9), kast = useRef(0), nu = useRef(a.niv)
  const yf = useRef<THREE.Mesh>(null), bolur = useRef<THREE.Mesh>(null), dropi = useRef<THREE.Mesh>(null)
  const g = useMemo(() => ({ yf: skifa(), dr: new THREE.LatheGeometry([[0, 0.26], [0.03, 0.19], [0.08, 0.08], [0.11, -0.01], [0.1, -0.07], [0.055, -0.12], [0, -0.135]].map(([x, y]) => new THREE.Vector2(x, y)), 32), gl: new THREE.LatheGeometry([[0, 0], [R - 0.06, 0], [R, 0.05], [R + 0.02, HG], [R - 0.02, HG + 0.03], [R - 0.05, HG]].map(([x, y]) => new THREE.Vector2(x, y)), 80) }), [])
  const m = useMemo(() => ({ v: new THREE.MeshPhysicalMaterial({ color: '#4a98d8', roughness: 0.18, clearcoat: 0.9, emissive: '#4a98d8', emissiveIntensity: 0.12, envMapIntensity: 0.5 }), g: new THREE.MeshPhysicalMaterial({ color: '#dfe8ff', transparent: true, opacity: 0.16, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), d: new THREE.MeshPhysicalMaterial({ color: '#ffd24a', emissive: '#ffd24a', emissiveIntensity: 0.35, roughness: 0.2, clearcoat: 1 }), b: new THREE.MeshPhysicalMaterial({ color: '#4a3f5c', roughness: 0.6, clearcoat: 0.3 }) }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; tL.current += dt; const t = T.current
    const lo = a.lota ? 0.62 * THREE.MathUtils.smoothstep(Math.sin(t * 0.62 - 1.2), -0.1, 0.55) : 0; nu.current = Math.min(0.96, N.current + lo)
    const y = nu.current * HG, bil = a.bil, fall = 0.75, q = tL.current % bil
    if (dropi.current) { const u = (q - (bil - fall)) / fall; dropi.current.visible = u > 0; dropi.current.position.set(0, 2.75 + (y - 2.75) * u * u, 0) }
    if (q < dt * 1.01 && tL.current > bil) { sidast.current = t; if (a.flod) kast.current = 1 }
    kast.current = Math.max(0, kast.current - dt / 1.7)
    const s = t - sidast.current, st = (a.flod ? 0.17 : 0.1) * Math.exp(-s * 1.5), p = g.yf.attributes.position as THREE.BufferAttribute
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); p.setY(i, st * Math.cos(r * 11 - s * 13) * (r < s * 1.4 + 0.1 ? 1 : 0) * (1 - 0.55 * r) + 0.012 * (1 + 2 * H.current) * Math.sin(x * 6 + t * 2.4) * Math.cos(z * 5 - t * 1.9)) }
    p.needsUpdate = true; g.yf.computeVertexNormals()
    if (yf.current) yf.current.position.y = y; if (bolur.current) { bolur.current.scale.y = Math.max(0.01, y - 0.05); bolur.current.position.y = 0.04 + (y - 0.05) / 2 }
    m.v.color.copy(KALT).lerp(HEITT, Math.min(1, H.current + lo * 1.2)).lerp(THUNGT, TH.current); m.v.emissive.copy(m.v.color)
  })
  return <Svid>
    <Heili p={[-1.85, 1.9, 0]} s={1.95} ljos={{ mandla: ['#ff7a3a', a.ma], ennisblad: ['#7fc4ff', a.br * 0.7] }} leidir={BRAUT.map((k) => ({ k, litur: '#ff9a5a', magn: a.ma, hradi: 0.12 + 0.25 * a.ma, n: 50 }))} merki={[{ p: [0.25, 6.87, 0.1], t: 'Mandla', hlid: sima ? -30 : -90, f: a.ma > 0.9 ? 'fremst' : 'daufur', sima: true }]} />
    <group position={[GX, BOTN, 0]}>
      <mesh material={m.b} position={[0, -0.07, 0]} raycast={ekki}><cylinderGeometry args={[1.12, 1.18, 0.14, 72]} /></mesh>
      <mesh ref={bolur} material={m.v} raycast={ekki}><cylinderGeometry args={[R - 0.05, R - 0.07, 1, 72, 1, true]} /></mesh><mesh ref={yf} geometry={g.yf} material={m.v} raycast={ekki} /><mesh geometry={g.gl} material={m.g} raycast={ekki} renderOrder={4} />
      <mesh ref={dropi} geometry={g.dr} material={m.d} raycast={ekki} />
      <Agnir n={90} litur="#ff7a3a" ljos={0.25} f={(i, _t, o) => {
        const s = T.current - sidast.current - slembi(i, 1) * 0.35; if (!a.flod || s < 0 || s > 1.5) return false
        const q = slembi(i, 2) * 6.283, v = 0.5 + 0.8 * slembi(i, 3), r = R + v * s * 0.7, y = HG + (0.9 + 1.4 * slembi(i, 4)) * s - 3.1 * s * s; if (y < 0) { o.position.set(Math.cos(q) * r, 0.03, Math.sin(q) * r); o.scale.set(1.5, 0.35, 1.5); return }
        o.position.set(Math.cos(q) * r, y, Math.sin(q) * r); o.scale.setScalar(1)
      }}><sphereGeometry args={[0.055, 20, 14]} /></Agnir>
      <Merki position={[0, HG + 0.62, 0]} texti={a.t} flokkur={a.niv > 0.8 || a.lota ? 'fremst' : ''} />
    </group>
    <Barn key={a.full ? 'f' : 'b'} fullord={a.full} s={a.full ? 1.2 : 1.6} p={[2.95, BOTN - 0.14, 0.3]} snun={[0, -0.45, 0]} bolur="#d8905a" stelling={(t) => { const k = kast.current > 0.15 && a.flod, u = a.hiti > 0.6 || a.hiti < 0; return k ? { armarU: 1.1 + 0.4 * Math.sin(t * 17), armarF: 0.4, vinstri: 0.5 * Math.max(0, Math.sin(t * 13)), haegri: 0.5 * Math.max(0, -Math.sin(t * 13)), hofud: -0.2 } : { hofud: u ? 0.3 : 0.05 * Math.sin(t), armarF: u ? 0.1 : 0.15 * Math.sin(t * 1.3) } }} hreyfa={(q, t) => { q.position.y = a.flod && kast.current > 0.15 ? 0.09 * Math.abs(Math.sin(t * 13)) : 0 }} />
    {(!sima || a.flod) && <Merki position={[2.95, a.full ? 1 : 0.75, 0.3]} texti={a.m} flokkur={a.flod ? 'fremst' : 'daufur'} />}
    <Ferill y={-3.15} h={1.15} lit="#ff8a4a" f={a.f} kula="#ffe0c8" lota={14} n={220} r={0.042} /><Grunnlina y={-3.15} />{!sima && <Merki position={[-3.75, -1.75, 0.2]} texti="Pirringur í fjórar vikur" flokkur="daufur" />}
  </Svid>
}
