/** Taugamót í drekanum sem styrkjast eða veikjast. Ofan við er símaendi, neðan við griplunabbi með AMPA- og NMDA-viðtökum.
 * ST er lesið í hverjum ramma. Tíminn er þjappaður: hrina í eina sekúndu og hæg runa í 15 mínútur taka hvor um sig nokkrar sekúndur. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from '../lifur/efni'
import { MORK, breyting, type Runa } from './minni'

/** w: styrkur taugamótanna, v: afskautun, mg: hve laus tappinn er, ca: kalsíum í nabbanum, sk: tími frá hverju boði. */
export const ST = { runa: '' as '' | Runa, t: 99, w: 1, mark: 1, fyrir: 1, v: 0, mg: 0, ca: 0, glu: 0, lok: false, sidast: -1, nmda: true }
export const RUNA: Record<Runa, { n: number; bil: number }> = { eitt: { n: 1, bil: 1 }, hratt: { n: 16, bil: 0.16 }, haegt: { n: 9, bil: 0.72 } }
export const lengdRunu = (r: Runa) => RUNA[r].n * RUNA[r].bil + (r === 'eitt' ? 1.6 : 2.6)
export function hefja(r: Runa) { ST.runa = r; ST.t = 0; ST.sidast = -1; ST.fyrir = ST.w; ST.mark = Math.min(MORK[1], Math.max(MORK[0], ST.w + breyting(r, ST.nmda))) }
export function nullstilla() { Object.assign(ST, { runa: '', t: 99, w: 1, mark: 1, fyrir: 1, v: 0, mg: 0, ca: 0, glu: 0, sidast: -1 }) }

const lathe = (p: [number, number][]) => new THREE.LatheGeometry(new THREE.SplineCurve(p.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(70), 72)
const HNAPPUR = lathe([[0, 0.32], [0.9, 0.34], [1.62, 0.48], [2.0, 0.92], [1.92, 1.5], [1.35, 2.05], [0.62, 2.45], [0.34, 2.95], [0.3, 4], [0.3, 6]]), NABBI = lathe([[0.42, -4.4], [0.4, -3.3], [0.46, -2.75], [1.05, -2.35], [1.72, -1.75], [1.8, -1.15], [1.45, -0.72], [0.85, -0.56], [0, -0.52]])
const topp = (x: number, z: number) => { const r = Math.hypot(x, z); return r < 0.85 ? -0.52 - 0.055 * r : -0.567 - (r - 0.85) ** 1.7 * 0.36 }
const NM: P3[] = [[-0.42, 0, 0.72], [0.48, 0, 0.62], [0.05, 0, -0.35]]
const AM: P3[] = Array.from({ length: 16 }, (_, i) => { const a = i * 2.39996 + 0.9, r = 0.42 + 0.24 * Math.sqrt(i) * 1.12; return [Math.cos(a) * r, 0, Math.sin(a) * r * 0.95 + 0.12] as P3 }).filter((q) => NM.every((n) => Math.hypot(n[0] - q[0], n[2] - q[2]) > 0.3))
const L = { glu: '#ff8a52', na: '#ffd24a', ca: '#6ff0d0', mg: '#b48cff', ampa: '#4fb4ff', nmda: '#ff6fa8' }
/** Sá af fyrstu viðtökunum sem er lengst til hægri. Merkið situr þar. */
const HAEGRA = AM.slice(0, 5).reduce((a, b) => (b[0] > a[0] ? b : a))
/** Fjöldi AMPA-viðtaka í himnunni eftir styrk. */
export const ampaFj = (w: number) => Math.round(Math.max(1, Math.min(AM.length, 5 + (w - 1) * 13)))

export function Styrkingin() {
  const gler = useMemo(() => glerefni('#a89bff', 0.9), []), nabbi = useVef({ a: '#d98aa6', b: '#8a4468', tid: 2.4, hryf: 0.02, gljai: 0.55 }), stf = useRef<THREE.Group>(null), hv = useRef<THREE.Group>(null), mg = useRef<(THREE.Mesh | null)[]>([]), am = useRef<(THREE.Group | null)[]>([]), nm = useRef<(THREE.Group | null)[]>([]), sk = useRef(9), kv = useRef(1)
  const efni = useMemo(() => ({ a: new THREE.MeshPhysicalMaterial({ color: L.ampa, roughness: 0.4, clearcoat: 0.6, emissive: L.ampa, emissiveIntensity: 0.1 }), n: new THREE.MeshPhysicalMaterial({ color: L.nmda, roughness: 0.4, clearcoat: 0.6, emissive: L.nmda, emissiveIntensity: 0.12 }) }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); ST.t += d; sk.current += d
    if (ST.runa) {
      const R = RUNA[ST.runa], i = Math.floor(ST.t / R.bil)
      if (i !== ST.sidast && i < R.n) { ST.sidast = i; sk.current = 0; ST.glu = Math.min(1.5, ST.glu + 0.7); ST.v = Math.min(1.5, ST.v + 0.3 * ST.w) }
      if (ST.t > R.n * R.bil + 0.3) ST.w += (ST.mark - ST.w) * Math.min(1, d * 2.4)
      if (ST.t > lengdRunu(ST.runa)) { ST.w = ST.mark; ST.runa = '' }
    }
    ST.glu *= Math.exp(-d * 2.6); ST.v *= Math.exp(-d * 1.5)
    ST.mg += ((ST.nmda ? mjuk(0.55, 0.95, ST.v) : 0) - ST.mg) * Math.min(1, d * 6)
    // Hæg runa losar tappann aðeins öðru hverju og hleypir litlu kalsíum inn.
    const litid = ST.runa === 'haegt' && ST.nmda ? 0.22 * Math.exp(-sk.current * 3) : 0
    ST.ca += (Math.max(ST.mg, litid) * Math.min(1, ST.glu * 1.6) - ST.ca) * Math.min(1, d * 2.5)
    kv.current += (0.72 + 0.28 * ST.w - kv.current) * Math.min(1, d * 3); stf.current?.scale.set(kv.current, 1, kv.current)
    nabbi.emissive.set('#ff9a4a'); nabbi.emissiveIntensity = 0.42 * Math.min(1, ST.v)
    if (hv.current) { hv.current.position.y = 6 - 5 * Math.min(1.4, sk.current * 5); hv.current.visible = sk.current < 0.28 }
    const nf = ampaFj(ST.w)
    am.current.forEach((g, i) => { if (!g) return; const a = i < nf ? 1 : 0, s = g.scale.x + (a - g.scale.x) * Math.min(1, d * 3.5); g.scale.setScalar(Math.max(0.001, s)); const [x, , z] = AM[i]; g.position.set(x * kv.current, topp(x, z) + 0.06 - (1 - s) * 0.9, z * kv.current); const o = 0.05 + 0.055 * Math.min(1, ST.glu * 1.5); g.children[0].position.x = -o; g.children[1].position.x = o })
    nm.current.forEach((g, i) => { if (!g) return; const [x, , z] = NM[i]; g.position.set(x * kv.current, topp(x, z) + 0.1, z * kv.current); const o = 0.075 + 0.06 * ST.mg; g.children[0].position.x = -o; g.children[1].position.x = o
      const m = mg.current[i]; if (m) { const e = ST.mg; m.position.set(e * (i - 1) * 0.5, 0.3 + e * (0.55 + 0.05 * Math.sin(ST.t * 5 + i)), e * 0.3); m.visible = true } })
  })
  const bl = useMemo(() => Array.from({ length: 26 }, (_, i) => { const a = slembi(i) * 6.28, r = 1.5 * Math.sqrt(slembi(i, 1)); return [Math.cos(a) * r, 0.66 + slembi(i, 2) * 1.15 * (1 - r * 0.25), Math.sin(a) * r * 0.9] as P3 }), [])
  return <group position={MJO ? [0, 0.7, 0] : [0.5, 0.35, 0]} scale={MJO ? 0.82 : 1}>
    <mesh geometry={HNAPPUR} material={gler} raycast={() => null} renderOrder={5} />
    <group ref={hv}><mesh><sphereGeometry args={[0.32, 24, 18]} /><meshBasicMaterial color={[2.4, 1.3, 0.5]} toneMapped={false} transparent opacity={0.85} /></mesh></group>
    <group ref={stf}><mesh geometry={NABBI} material={nabbi} raycast={() => null} /></group>
    <mesh position={[0, -4.75, 0]} rotation={[0, 0, Math.PI / 2]} material={nabbi} raycast={() => null}><capsuleGeometry args={[0.72, 11, 16, 40]} /></mesh>
    {/* Blöðrur með glútamati */}
    <Agnir n={26} litur="#cfc2ff" r={0.2} ljos={0.12} gegn={0.45} f={(i, t, o) => { const [x, y, z] = bl[i], l = i < 7 ? Math.max(0, 1 - Math.abs(sk.current - 0.12) * 7) : 0; o.position.set(x * (1 - l * 0.3) + 0.03 * Math.sin(t + i), y + (0.44 - y) * l, z) }} />
    <Agnir n={104} litur={L.glu} r={0.045} ljos={0.6} f={(i, t, o) => { const [x, y, z] = bl[i % 26], j = Math.floor(i / 26); o.position.set(x + Math.cos(j * 1.57) * 0.08 + 0.03 * Math.sin(t + (i % 26)), y + Math.sin(j * 1.57) * 0.08, z + (j - 1.5) * 0.05) }} />
    <Agnir n={70} litur={L.glu} r={0.05} ljos={0.8} f={(i, t, o) => { if (slembi(i, 3) > ST.glu) return false; const u = (slembi(i, 4) + t * 0.9) % 1, a = slembi(i, 5) * 6.28, r = 0.25 + 1.1 * Math.sqrt(slembi(i, 6)); o.position.set(Math.cos(a) * r, 0.3 - u * 0.78, Math.sin(a) * r); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* Viðtakar */}
    {AM.map((_, i) => <group key={i} ref={(e) => { am.current[i] = e }}>{[0, 1].map((k) => <mesh key={k} material={efni.a} raycast={() => null}><capsuleGeometry args={[0.055, 0.24, 8, 16]} /></mesh>)}</group>)}
    {NM.map((_, i) => <group key={i} ref={(e) => { nm.current[i] = e }}>{[0, 1].map((k) => <mesh key={k} material={efni.n} raycast={() => null}><capsuleGeometry args={[0.085, 0.4, 10, 18]} /></mesh>)}<mesh ref={(e) => { mg.current[i] = e }} raycast={() => null}><sphereGeometry args={[0.1, 24, 18]} /><meshPhysicalMaterial color={L.mg} emissive={L.mg} emissiveIntensity={0.5} roughness={0.35} /></mesh></group>)}
    {/* Natríum inn um AMPA og kalsíum inn um NMDA */}
    <Agnir n={60} litur={L.na} r={0.048} ljos={0.7} f={(i, t, o) => { const nf = ampaFj(ST.w); if (slembi(i, 7) > ST.glu * 1.2) return false; const [x, , z] = AM[i % nf], u = (slembi(i, 8) + t * 1.3) % 1; o.position.set(x * kv.current, topp(x, z) + 0.6 - u * 1.25, z * kv.current); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Agnir n={48} litur={L.ca} r={0.062} ljos={0.9} f={(i, t, o) => { if (slembi(i, 9) > ST.ca * 1.25) return false; const [x, , z] = NM[i % 3], u = (slembi(i, 10) + t * 0.8) % 1, d = Math.max(0, u - 0.45); o.position.set(x * kv.current + (slembi(i, 11) - 0.5) * d * 3, topp(x, z) + 0.75 - u * 2.1, z * kv.current + (slembi(i, 12) - 0.3) * d * 2); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 4)) }} />
    <Merki position={[-1.9, 1.15, 0.2]} hlid={MJO ? -20 : -80} texti="Símaendi" flokkur="lina daufur" /><Merki position={[1.5, -1.7, 0.6]} hlid={MJO ? 20 : 80} texti="Griplunabbi" flokkur="lina daufur" />
    <Merki position={[NM[0][0] - 0.1, -0.25, NM[0][2]]} hlid={MJO ? -26 : -120} texti="NMDA-viðtaki" flokkur="lina" /><Merki position={[HAEGRA[0], -0.42, HAEGRA[2]]} hlid={MJO ? 24 : 120} texti="AMPA-viðtaki" flokkur="lina" />
  </group>
}
