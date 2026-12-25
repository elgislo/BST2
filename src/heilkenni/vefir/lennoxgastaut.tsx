import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Glerheili, Punktar, Undir } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Rammi, Rit, S, type P3 } from '../Rammi'
import { MYND } from './leschnyhan'

const GULT = '#ffb03a', BLATT = '#6a9ae0', LILLA = '#a088d8'

/* ---------- Heilaritið ---------- */
const ro = (t: number, j: number) => 0.09 * (Math.sin(t * 9.1 + j * 2) + 0.7 * Math.sin(t * 5.7 + j * 5) + 0.6 * Math.sin(t * 14.3 + j * 3))
/** Hvass toppur og hæg bylgja, tvisvar á sekúndu. */
const haegt = (t: number, j: number) => { const f = (((t * 2 + j * 0.015) % 1) + 1) % 1; return 0.5 * Math.exp(-(((f - 0.14) / 0.04) ** 2)) + (f > 0.26 ? -0.3 * Math.sin((Math.PI * (f - 0.26)) / 0.74) : 0) + 0.02 * Math.sin(t * 21 + j) }
const hratt = (t: number, j: number) => { const f = (((t / 3.4) % 1) + 1) % 1, e = S(f, 0.12, 0.3) * (1 - S(f, 0.72, 0.82)); return 0.3 * e * Math.sin(t * 2 * Math.PI * 11 + j) + (1 - e) * 0.7 * ro(t * 0.45, j) }
export function Takturinn({ v }: Senueigindi) {
  const t = useRef(0), f = [ro, haegt, hratt][v]
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) * 0.55 })
  return <Rammi y={0.35} snu={[0.04, -0.12, 0]}>
    {[0, 1, 2, 3].map((j) => <group key={`${v}${j}`} position={[0, 1.65 - j * 1.05, 0]}><Rit b={6.8} hradi={2} litur={[BLATT, GULT, LILLA][v]} nu={() => t.current + 40} y={(q) => f(q, j)} /></group>)}
    <Merki key={v} position={[0, -2.8, 0]} texti={['Lágar og óreglulegar bylgjur', 'Toppur og hæg bylgja, um tvisvar á sekúndu', 'Hrina af hröðum bylgjum'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Netið milli stúku og barkar ---------- */
const BORKUR: P3[] = Array.from({ length: 34 }, (_, i) => { const y = 1 - (i + 0.5) * 0.034, r = Math.sqrt(1 - y * y), a = i * 2.4; return [Math.cos(a) * r * 0.5, 7.02 + y * 0.52, -0.1 + Math.sin(a) * r * 0.6] })
export function Netid({ v }: Senueigindi) {
  const k = useMjukt(v, 0.8), til = useMemo(() => BORKUR.map((q) => new THREE.Vector3(...q)), []), fra = useMemo(() => new THREE.Vector3(-0.01, 7.04, -0.1), [])
  return <><Glerheili ljos={{ stuka: [v ? 1 : 0.25, GULT], djupkjarnar: [v ? 0.75 : 0.1, '#e08a4a'], midheili: [v ? 0.6 : 0.05, '#e08a4a'] }}>
    <Agnir n={34 * 6} litur={v ? GULT : BLATT} ljos={0.3} r={0.013} f={(i, t, o) => { const g = i % 34, h = Math.floor(i / 34); const laus = (slembi(i, 701) + t * 0.22) % 1, takt = (h / 6 + t * 0.3) % 1, u = k.current > 0.5 ? takt : laus; if (k.current < 0.5 && slembi(i, 702) > 0.4) return false; const s = g % 2 ? u : 1 - u; o.position.lerpVectors(fra, til[g], 0.12 + 0.88 * s); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6) * (1 + 0.35 * k.current)) }} />
  </Glerheili><Undir k={v} texti={v ? 'Allt netið slær í takt' : 'Hver hluti á sínum tíma'} /></>
}

/* ---------- Flogin ---------- */
const LITUR = '#7a6a98'
/** Hlutlaus mynd. v: 0 líkaminn stífnar, 1 vöðvarnir missa máttinn, 2 fjarræn. */
export function Flogin({ v }: Senueigindi) {
  const t0 = useTimi(v), hop = useRef<THREE.Group>(null), armar = useRef<(THREE.Group | null)[]>([]), efni = useMemo(() => new THREE.MeshStandardMaterial({ color: LITUR, roughness: 0.9, envMapIntensity: 0.3 }), []), a = useMemo(() => new THREE.Color(LITUR), []), b = useMemo(() => new THREE.Color('#d88a4a'), []), c = useMemo(() => new THREE.Color('#55506a'), [])
  const stig = () => { const q = t0.current % 6; return S(q, 0.7, 1.5) * (1 - S(q, 4.4, 5.8)) }
  useFrame(() => {
    const s = stig(), t = t0.current, h = hop.current; if (!h) return
    h.rotation.z = v === 1 ? -1.32 * s * s : 0; h.position.y = -2.1 + (v === 1 ? 0.62 * s : 0); h.position.x = v === 1 ? -1.1 : 0
    armar.current.forEach((m, i) => { if (!m) return; const d = i ? 1 : -1, hvild = 0.28; m.rotation.z = d * (hvild + (v === 0 ? 1.15 * s + 0.03 * s * Math.sin(t * 24 + i) : v === 1 ? (i ? -0.26 : 0.35) * s : 0.02 * Math.sin(t))) })
    efni.color.copy(a).lerp(v === 0 ? b : c, v === 1 ? 0.5 * s : 0.85 * s)
  })
  return <Rammi y={0.35} snu={[0.06, -0.15, 0]}>
    <mesh position={[0, -2.16, 0]} scale={[1, 0.06, 0.7]} raycast={() => null}><sphereGeometry args={[2.9, 48, 20]} /><meshStandardMaterial color="#3a3450" roughness={0.95} /></mesh>
    <group ref={hop} position={[0, -2.1, 0]}><mesh geometry={MYND} scale={4.1} material={efni} raycast={() => null} />
      {[-1, 1].map((d, i) => <group key={d} ref={(m) => { armar.current[i] = m }} position={[d * 0.52, 2.65, 0]}><mesh position={[0, -0.72, 0]} material={efni} raycast={() => null}><capsuleGeometry args={[0.13, 1.25, 14, 24]} /></mesh></group>)}
      {/* Athyglin er ljós punktur við höfuðið sem dofnar þegar barnið verður fjarrænt */}
      <Agnir n={18} litur="#9ac0f0" ljos={0.3} r={0.055} f={(i, t, o) => { const s = v === 2 ? 1 - stig() : v === 1 ? 1 - stig() : 1; if (s < 0.05) return false; const h = i * 0.349 + t * 0.5; o.position.set(Math.cos(h) * 0.8, 3.7 + 0.18 * Math.sin(h * 2 + i), Math.sin(h) * 0.8); o.scale.setScalar(s) }} />
    </group>
    <Merki key={v} position={[0, -2.95, 0]} texti={['Líkaminn stífnar', 'Vöðvarnir missa máttinn', 'Fjarræn um stund'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Lyfin ---------- */
const TIDNI = 5
const bod = (t: number, ort: boolean) => { const n = Math.floor(t * TIDNI), f = t * TIDNI - n; return ort || n % 7 === 0 ? 1.9 * Math.exp(-(((f - 0.35) / 0.09) ** 2)) - 0.28 * Math.exp(-(((f - 0.62) / 0.14) ** 2)) : 0 }
export function Lyfin({ v }: Senueigindi) {
  const t = useRef(0), upphaf = useRef(0), sidast = useRef(v)
  if (sidast.current !== v) { sidast.current = v; upphaf.current = t.current }
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) * 0.6 })
  return <Rammi y={0.35} snu={[0.04, -0.12, 0]}>
    <group position={[0, -0.7, 0]}><Rit b={6.8} hradi={2} litur={v ? '#6ab890' : GULT} nu={() => t.current + 40} y={(q) => bod(q, !v || q - 40 < upphaf.current)} /></group>
    <Merki position={[-2.2, 1.95, 0]} texti="Boð frá einni taugafrumu" flokkur="daufur" />
    <Merki key={v ? 1 : 0} position={[0, -2.6, 0]} texti={v ? 'Færri boð í hverri hrinu' : 'Fruman skýtur aftur og aftur'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Hvelatengslin ---------- */
export function Hvelin({ v }: Senueigindi) {
  const k = useMjukt(v, 1)
  return <><Glerheili ljos={{ hvelatengsl: [v ? 0 : 0.8, '#e0b070'] }}>
    <Agnir n={150} litur={GULT} ljos={0.3} r={0.014} f={(i, t, o) => { const u = (slembi(i, 711) + t * 0.2) % 1, z = -0.32 + 0.56 * slembi(i, 712), y = 7.3 + 0.12 * slembi(i, 713); if (k.current > 0.4 && u > 0.44) return false; const x = -0.42 + 0.84 * u, dyp = 1 - (Math.abs(x) / 0.42) ** 2; o.position.set(x, y - (y - 7.17) * dyp, z * (1 - 0.35 * dyp)); const e = k.current > 0.4 ? 0.44 : 1; o.scale.setScalar(Math.min(1, u * 8, (e - u) * 10)) }} />
  </Glerheili><Undir k={v} texti={v ? 'Flogið kemst ekki yfir' : 'Flogið hleypur á milli helminga'} /></>
}

export const Orsakir = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[70, 30][v]} lit={['#e0a050', '#8a90d0'][v]} />
export const Namid = () => <Sulur s={[{ n: 'Við fyrstu flog: 20–60%', h: 0.6, c: BLATT }, { n: 'Fimm árum síðar: 75–95%', h: 0.95, c: '#d88a4a' }]} merki="Hlutfall með þroskahömlun, hæsta gildi" />
export const Fjoldinn = () => <Punktar n={100} b={20} lit={4} c={GULT} merki="Um 4 af 100 börnum með flogaveiki" />
