/** Senan í flipanum Málið: stöðvarnar á berkinum, leggirnir á milli þeirra og boðið sem ferðast
 * eftir leiðinni og stöðvast þar sem hún er rofin. Hnitin eru úr heili.glb. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet } from '../sjukdomar/Senur'
import { glerefni } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Agnir } from '../svid/Agnir'
import { MJO } from '../lifur/efni'
import { LEGGIR, LEIDIR, STOD, STODVAR, stopp, type Stod, type Verk } from './mal'

type P3 = [number, number, number]
const BORKUR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad']
const LITUR = { stod: '#8fd0e8', virk: '#ffd84a', bilud: '#ff5a4a', leggur: '#b9a6e8', bod: '#ffd84a' }
/** Miðja heilans; leggirnir eru bognir út frá henni svo þeir fylgi yfirborðinu. */
const MIDJA = new THREE.Vector3(0.1, 7.1, -0.2)

const v3 = (p: P3) => new THREE.Vector3(...p)

/** Bogi milli tveggja stöðva, ýttur út frá miðju svo hann liggi utan á berkinum. */
function bogi(a: P3, b: P3, ut = 0.06) {
  const p0 = v3(a), p1 = v3(b), m = p0.clone().add(p1).multiplyScalar(0.5)
  const n = m.clone().sub(MIDJA).normalize().multiplyScalar(ut)
  return new THREE.CatmullRomCurve3([p0, m.add(n), p1], false, 'centripetal')
}

/** Öll leiðin sem einn ferill, svo boðið renni samfellt. */
function leidarferill(verk: Verk) {
  const r = LEIDIR[verk]
  const p: THREE.Vector3[] = []
  for (let i = 0; i < r.length - 1; i++) {
    const c = bogi(STOD[r[i]].p, STOD[r[i + 1]].p)
    const q = c.getSpacedPoints(14)
    p.push(...(i ? q.slice(1) : q))
  }
  return new THREE.CatmullRomCurve3(p, false, 'centripetal')
}

/** Ein stöð: kúla sem lýsir þegar boðið fer um hana og slokknar þegar hún er biluð. */
function Stodin({ id, bilud, virk, onSmell }: { id: Stod; bilud: boolean; virk: boolean; onSmell?: () => void }) {
  const s = STOD[id]
  const r = useRef<THREE.MeshPhysicalMaterial>(null)
  useFrame(() => {
    const m = r.current
    if (!m) return
    const lit = bilud ? LITUR.bilud : virk ? LITUR.virk : LITUR.stod
    m.color.lerp(new THREE.Color(lit), 0.15)
    m.emissive.lerp(new THREE.Color(lit), 0.15)
    m.emissiveIntensity += ((virk ? 0.9 : bilud ? 0.5 : 0.25) - m.emissiveIntensity) * 0.15
  })
  return <group position={s.p} onClick={onSmell && ((e) => { e.stopPropagation(); onSmell() })}
    onPointerOver={onSmell && (() => { document.body.style.cursor = 'pointer' })} onPointerOut={onSmell && (() => { document.body.style.cursor = '' })}>
    <mesh renderOrder={4}><sphereGeometry args={[0.062, 20, 16]} />
      <meshPhysicalMaterial ref={r} color={LITUR.stod} emissive={LITUR.stod} emissiveIntensity={0.25} roughness={0.3} clearcoat={0.5} toneMapped={false} />
    </mesh>
    {bilud && [0, 1].map((i) => <mesh key={i} rotation={[i ? -Math.PI / 4 : Math.PI / 4, 0, 0]} position={[0.055, 0, 0]} renderOrder={5}>
      <boxGeometry args={[0.022, 0.17, 0.024]} /><meshBasicMaterial color="#ff8a7a" toneMapped={false} />
    </mesh>)}
  </group>
}

export function Malsena({ verk, bilud, onSmell, syndar }: { verk: Verk; bilud: Stod | null; onSmell?: (s: Stod) => void; syndar?: Stod[] }) {
  const g = useNet('heili')
  const gler = useMemo(() => glerefni('#ffb0a4', 0.09), [])
  const leggir = useMemo(() => LEGGIR.map(([a, b]) => new THREE.TubeGeometry(bogi(STOD[a].p, STOD[b].p), 26, 0.016, 8)), [])
  const ferill = useMemo(() => leidarferill(verk), [verk])
  const rod = LEIDIR[verk]
  const st = stopp(verk, bilud)
  /** Hlutfallið á ferlinum þar sem boðið stöðvast. */
  const mork = st < 0 ? 1 : st / (rod.length - 1)
  const t = useRef(0)
  const synd = syndar ?? STODVAR.map((s) => s.id)
  return <group>
    {BORKUR.map((n) => g[n] && <mesh key={n} geometry={g[n]} material={gler} raycast={() => null} renderOrder={1} />)}
    {leggir.map((geo, i) => {
      const [a, b] = LEGGIR[i]
      const a_i = rod.indexOf(a), b_i = rod.indexOf(b)
      const aleid = a_i >= 0 && b_i === a_i + 1
      const dautt = aleid && st >= 0 && b_i > st
      return <mesh key={i} geometry={geo} raycast={() => null} renderOrder={2}>
        <meshBasicMaterial color={LITUR.leggur} transparent opacity={aleid ? (dautt ? 0.18 : 0.6) : 0.12} toneMapped={false} />
      </mesh>
    })}
    {synd.map((id) => <Stodin key={id} id={id} bilud={bilud === id} virk={bilud !== id && rod.includes(id)} onSmell={() => onSmell?.(id)} />)}
    {/* Boðið sem ferðast eftir leiðinni og stöðvast við rofið */}
    <Agnir n={9} litur={LITUR.bod} r={0.028} ljos={0.9} f={(i, _tt, o, dt) => {
      if (!i) t.current = (t.current + dt * 0.28) % 1
      const u = (t.current + i / 9) % 1
      if (u > mork) return false
      o.position.copy(ferill.getPointAt(Math.min(0.999, u)))
      return true
    }} />
    {synd.map((id) => (!MJO || id === bilud) && <Merki key={`m${id}`} texti={STOD[id].n}
      position={[STOD[id].p[0], STOD[id].p[1] + STOD[id].dy, STOD[id].p[2]]}
      hlid={STOD[id].hl} flokkur={bilud === id ? 'lina fremst' : 'lina'} onSmell={onSmell && (() => onSmell(id))} />)}
  </group>
}
