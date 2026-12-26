import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Framauga } from '../../auga/Framauga'
import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../gerd'
import { ekki, Ferill, Grunnlina, Heili, lysa, stada, Svid, useSima, type P3 } from './sameiginlegt/Heilanet'

/** h: hæð gormsins, d: hve sver hann er (mótstaða heilans), lod: þyngd efnisins, pu: sjáaldur í mm, na: noradrenalín, sk: skjálfti. */
const STIG = [
  { h: 1.5, d: 0.055, lod: 0, pu: 1.9, na: 0.3, sk: 0, g: 'Í jafnvægi', a: 'Venjulegt', b: 'Noradrenalín', t: 'Einn sólarhringur', f: (u: number) => 0.5 + 0.04 * Math.sin(u * 14) },
  { h: 0.72, d: 0.055, lod: 1, pu: 0.75, na: 0.06, sk: 0, g: 'Efnið þrýstir niður', a: 'Mjög þröngt', b: 'Dempað', t: 'Einn sólarhringur', f: (u: number) => 0.5 + 0.45 * (u < 0.15 ? 0 : (1 - Math.exp(-(u - 0.15) * 60)) * Math.exp(-(u - 0.15) * 5)) },
  { h: 1.42, d: 0.12, lod: 1, pu: 0.95, na: 0.32, sk: 0, g: 'Heilinn ýtir á móti', a: 'Enn þröngt', b: 'Komið í fyrra horf', t: 'Einn sólarhringur', f: (u: number) => { const q = (u * 4) % 1; return 0.18 + 0.52 * Math.min(1, q * 14) * Math.exp(-q * 2.4) } },
  { h: 2.5, d: 0.12, lod: 0, pu: 3.5, na: 1, sk: 1, g: 'Þeytist upp', a: 'Mjög vítt', b: 'Miklu meira en áður', t: 'Tíu dagar', f: (u: number) => 0.5 - 0.46 * (1 - Math.exp(-((u / 0.11) ** 2))) / (1 + Math.exp((u - 0.56) * 11)) - 0.03 * u },
  { h: 1.56, d: 0.058, lod: 0, pu: 2.1, na: 0.4, sk: 0.12, g: 'Mótvægið er horfið', a: 'Venjulegt', b: 'Róast', t: 'Einn mánuður', f: (u: number) => 0.4 + 0.08 * u + 0.05 * Math.sin(u * 26) * (1 - 0.6 * u) },
  { h: 1.36, d: 0.1, lod: 0.62, pu: 1.35, na: 0.3, sk: 0, g: 'Jafn þrýstingur', a: 'Heldur þröngt', b: 'Stöðugt', t: 'Einn sólarhringur', f: (u: number) => 0.49 + 0.035 * Math.sin(u * 6.28) },
]
const NA: P3[][] = [[[0.03, 6.62, -0.18], [0.08, 6.95, -0.3], [0.12, 7.35, -0.25], [0.14, 7.55, 0.15]], [[0.03, 6.62, -0.18], [0.08, 6.82, 0.05], [0.12, 7.0, 0.4], [0.14, 7.2, 0.6]], [[0.03, 6.62, -0.18], [0.03, 6.4, -0.2], [0.02, 6.15, -0.24]]]
const KALT = new THREE.Color('#8fc8ff'), HEITT = new THREE.Color('#ff8a6a')
const HR = 6.5, N = 260, M = 14
/** Gormur sem er reiknaður á hverri mynd: hæð og sverleiki breytast. */
function gormur(g: THREE.BufferGeometry, h: number, d: number) {
  const p = g.attributes.position as THREE.BufferAttribute, R = 0.42
  for (let i = 0; i <= N; i++) {
    const u = i / N, w = u * HR * Math.PI * 2, c = Math.cos(w), s = Math.sin(w), endi = Math.min(1, Math.min(u, 1 - u) * HR * 1.2), y = d + (h - 2 * d) * u
    for (let j = 0; j <= M; j++) { const q = (j / M) * Math.PI * 2, r = R + d * Math.cos(q); p.setXYZ(i * (M + 1) + j, r * c, y + d * Math.sin(q) * (0.55 + 0.45 * endi), r * s) }
  }
  p.needsUpdate = true; g.computeVertexNormals()
}

/** Ópíóíðinn er lóð ofan á gormi. Gormurinn sverist við endurtekna notkun og þeytist upp þegar lóðið er tekið af. Augað og heilastofninn sýna það sama. */
export function Gormurinn(e: Senueigindi) {
  const a = stada(STIG, e, 3), sima = useSima(), D = useMjukt(a.d, 0.7), P = useMjukt(a.pu, 1.1), L = useMjukt(a.lod, 1.2), S = useMjukt(a.sk, 0.8), T = useRef(0), hz = useRef({ h: 1.5, v: 0 })
  const lod = useRef<THREE.Group>(null), plata = useRef<THREE.Mesh>(null), auga = useRef<THREE.Group>(null)
  const g = useMemo(() => {
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * (M + 1) * 3), 3)); const ix: number[] = []
    for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const k = i * (M + 1) + j; ix.push(k, k + 1, k + M + 1, k + 1, k + M + 2, k + M + 1) } q.setIndex(ix); gormur(q, 1.5, 0.055); return q
  }, [])
  const m = useMemo(() => ({ g: new THREE.MeshPhysicalMaterial({ color: '#8fc8ff', roughness: 0.3, clearcoat: 0.8, metalness: 0.25, side: THREE.DoubleSide, emissive: '#ff6a5a', emissiveIntensity: 0 }), l: lysa('#ffc23d', 0.18), f: lysa('#5a4c70', 0.04), k: lysa('#d89a20', 0.1) }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.033); T.current += dt; const t = T.current, z = hz.current, stif = 26 + 160 * (D.current - 0.055)
    z.v += (-(z.h - a.h) * stif - z.v * 2.6) * dt; z.h = Math.max(0.55, z.h + z.v * dt)
    const h = z.h + S.current * 0.045 * Math.sin(t * 21); gormur(g, h, D.current); m.g.emissiveIntensity = 0.1 * S.current; m.g.color.copy(KALT).lerp(HEITT, S.current)
    if (plata.current) plata.current.position.y = h + 0.05
    if (lod.current) { const l = L.current; lod.current.visible = l > 0.12; lod.current.position.y = h + 0.1 + (a.lod ? 0 : 1.6 * (1 - l)); lod.current.scale.setScalar(Math.max(0.01, 0.55 + 0.45 * l) * Math.min(1, l * 3)) }
    if (auga.current) auga.current.position.x = 3.05 + 0.01 * S.current * Math.sin(t * 17)
  })
  return <Svid>
    <Heili p={[-2.3, 1.75, 0]} s={1.85} ljos={{ midheili: ['#ff8a5a', a.na * 0.5], stuka: ['#ff8a5a', a.na * 0.35], ennisblad: ['#ff8a5a', a.na * 0.4], gagnaugablad: ['#ff8a5a', a.na * 0.3] }} leidir={NA.map((k) => ({ k, litur: '#ff8a5a', magn: a.na, hradi: 0.08 + 0.5 * a.na, n: 60 }))}
      merki={[{ p: NA[0][0], t: a.b, hlid: sima ? -40 : -90, f: a.sk > 0.5 ? 'fremst' : 'daufur', sima: true }]} />
    <group position={[0.65, -1.35, 0.1]}>
      <mesh material={m.f} position={[0, -0.08, 0]} raycast={ekki}><cylinderGeometry args={[0.82, 0.9, 0.16, 72]} /></mesh>
      <mesh geometry={g} material={m.g} raycast={ekki} frustumCulled={false} /><mesh ref={plata} material={m.f} raycast={ekki}><cylinderGeometry args={[0.56, 0.56, 0.08, 64]} /></mesh>
      <group ref={lod}><mesh material={m.l} position={[0, 0.27, 0]} raycast={ekki}><cylinderGeometry args={[0.44, 0.52, 0.52, 64]} /></mesh><mesh material={m.k} position={[0, 0.56, 0]} raycast={ekki}><cylinderGeometry args={[0.13, 0.2, 0.09, 40]} /></mesh><mesh material={m.k} position={[0, 0.7, 0]} raycast={ekki}><sphereGeometry args={[0.16, 36, 26]} /></mesh></group>
      <Merki position={[0, -0.42, 0.9]} texti={a.g} flokkur={a.sk > 0.5 ? 'fremst' : ''} />
    </group>
    <group ref={auga} position={[3.05, 0.75, 0]}><group scale={0.4}><Framauga p={() => P.current} sig={() => 0.25 * L.current} /></group></group>
    <Agnir n={7} litur="#8fd0ff" ljos={0.2} f={(i, t, o) => { if (S.current < 0.5) return false; const u = (t * 0.28 + slembi(i, 1)) % 1; o.position.set(3.05 + (slembi(i, 2) - 0.5) * 0.6, 0.2 - 1.3 * u * u, 0.85); const s = Math.sin(Math.PI * Math.min(1, u * 1.6 + 0.02)); o.scale.set(0.8 * s, 1.2 * s, 0.8 * s) }}><sphereGeometry args={[0.05, 20, 16]} /></Agnir>
    <Merki position={[3.05, 1.95, 0.3]} texti={a.a} flokkur={a.sk > 0.5 ? 'fremst' : 'daufur'} />
    <Grunnlina y={-2.62} /><Ferill y={-3.4} h={1.56} lit="#ffc23d" f={a.f} kula="#fff0c8" lota={12} n={260} r={0.05} fylling={0} />
    {!sima && <><Merki position={[-4.15, -1.92, 0.2]} texti="Vellíðan" flokkur="daufur" /><Merki position={[-4.15, -3.36, 0.2]} texti="Vanlíðan" flokkur="daufur" /></>}<Merki position={[4, -3.36, 0.2]} texti={a.t} flokkur="daufur" />
  </Svid>
}
