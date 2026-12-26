/** Slagæðar heilans í þrívídd og barkarsvæðin sem þær næra.
 * Hnitin eru úr heili.glb: 1 eining = 10 cm, hægri hlið líkamans við −x, framhliðin við +z.
 * Æðarnar sjálfar og reikningurinn á flæðinu eru í aedar.ts. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { MJO, ror } from '../lifur/efni'
import { useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { AEDAR, HNUTAR, SVAEDI, type Aed, type Flaedi, type P3, type Svaedi } from './aedar'

const BORKUR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad']
const BLOD = '#e0453f', DAUTT = '#6b5a60'

/* ---------- Æðarnar ---------- */
/** Einn æðaleggur: rörið sjálft, blóðið sem rennur um það og stíflumerkið. */
function Aedin({ a, f, valin, vantar, onVelja }: { a: Aed; f: () => Flaedi; valin: boolean; vantar: boolean; onVelja: (id: string) => void }) {
  const g = useMemo(() => {
    const c = new THREE.CatmullRomCurve3(a.p.map((q) => new THREE.Vector3(...q)), false, 'centripetal')
    return { ror: ror(a.p, a.r, 70, 10), leid: c.getSpacedPoints(120), L: c.getLength() }
  }, [a])
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: BLOD, roughness: 0.35, clearcoat: 0.5, emissive: BLOD, emissiveIntensity: 0, transparent: true, opacity: 1 }), [])
  const litur = useMemo(() => ({ lif: new THREE.Color(BLOD), daudt: new THREE.Color(DAUTT) }), [])
  const fas = useRef(0), n = Math.max(4, Math.round(g.L * 10))
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), s = f().flaedi[a.id]
    fas.current += (d * s.magn * s.stefna * 0.42) / g.L
    const k = Math.min(1, d * 6)
    m.color.lerp(s.magn > 0.02 ? litur.lif : litur.daudt, k)
    m.emissiveIntensity += ((valin ? 0.5 : 0) - m.emissiveIntensity) * k
    m.opacity += ((vantar ? 0.4 : 1) - m.opacity) * k
  })
  const smella = (e: { stopPropagation: () => void }) => { e.stopPropagation(); onVelja(a.id) }
  return <>
    <mesh geometry={g.ror} material={m} renderOrder={4} onClick={smella} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} />
    <Agnir n={n} litur="#ffd2c0" ljos={0.8} f={(i, _t, o, dt) => {
      const s = f().flaedi[a.id]
      if (s.magn < 0.02) return false
      const u = (((i / n + fas.current) % 1) + 1) % 1, x = u * 119, j = Math.floor(x)
      o.position.copy(g.leid[j]).lerp(g.leid[j + 1], x - j)
      o.scale.setScalar(Math.min(1, s.magn * 1.6) * Math.min(1, u * 16, (1 - u) * 16))
      void dt
    }}><sphereGeometry args={[a.r * 0.62, 10, 8]} /></Agnir>
  </>
}

/** Rauður kross þar sem æðin er stífluð. */
function Stifla({ p }: { p: P3 }) {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#ff4040', toneMapped: false }), [])
  return <group position={p} renderOrder={9}>
    {[0, 1].map((i) => <mesh key={i} rotation={[0, 0, (i ? -1 : 1) * Math.PI / 4]} material={m} raycast={() => null}><boxGeometry args={[0.11, 0.024, 0.024]} /></mesh>)}
  </group>
}

/** Miðja æðar, þar sem stíflumerkið situr. */
const midja = (a: Aed): P3 => {
  const c = new THREE.CatmullRomCurve3(a.p.map((q) => new THREE.Vector3(...q)), false, 'centripetal').getPoint(0.5)
  return [c.x, c.y, c.z]
}

/** Æð, texti, hliðrun í pixlum. Fjórða gildið merkir þau sem víkja á mjóum skjá, þar sem merkin hrúgast saman. */
const MERKI: [string, string, number, boolean?][] = [
  ['innri-hals-v', 'Innri hálsslagæð', 40], ['grunnsl-n', 'Grunnslagæð', -60, true], ['hryggsl-h', 'Hryggslagæðar', -50],
  ['framtengi', 'Fremri tengiæð', 50], ['aftengi-h', 'Aftari tengiæð', -50],
  ['framut-v', 'Fremri heilaslagæð', 40], ['midut-v', 'Miðheilaslagæð', 40], ['afturut-h', 'Aftari heilaslagæð', -40],
].filter((m) => !(MJO && m[3])) as [string, string, number, boolean?][]

/** Allar æðarnar með gegnsæjum heila í kring. */
export function Aedasena({ f, stiflad, vantar, valin, onVelja, heili = true }: { f: () => Flaedi; stiflad: Set<string>; vantar: Set<string>; valin: string | null; onVelja: (id: string) => void; heili?: boolean }) {
  const g = useNet('heili')
  const gler = useMemo(() => glerefni('#ffb0a4', 0.11), [])
  return <group>
    {heili && BORKUR.map((n) => g[n] && <mesh key={n} geometry={g[n]} material={gler} raycast={() => null} renderOrder={1} />)}
    {AEDAR.map((a) => <Aedin key={a.id} a={a} f={f} valin={valin === a.id} vantar={vantar.has(a.id)} onVelja={onVelja} />)}
    {[...stiflad].filter((id) => !vantar.has(id) && AEDAR.some((a) => a.id === id)).map((id) => <Stifla key={id} p={midja(AEDAR.find((a) => a.id === id)!)} />)}
    {MERKI.map(([id, t, hl]) => <Merki key={id} position={midja(AEDAR.find((a) => a.id === id)!)} texti={t} hlid={hl} flokkur="lina" onSmell={() => onVelja(id)} />)}
  </group>
}

/* ---------- Barkarsvæðin ---------- */
/** Hvaða slagæð nærir punktinn. Einföld skipting eftir legu, ekki mæling:
 * hnakkablaðið og neðra gagnaugablaðið fá aftari slagæðina, innhliðin og efsta röndin þá fremri, hliðin þá miðlægu. */
export function svaedi(x: number, y: number, z: number): Svaedi {
  if (z < -0.52) return 'aftur'
  if (z < -0.18 && y < 6.92) return 'aftur'
  if (Math.abs(x) < 0.13) return 'fram'
  if (y > 7.46 && Math.abs(x) < 0.3) return 'fram'
  return 'mid'
}

/** Klýfur net í fjóra hluta eftir því hvaða slagæð nærir hvern þríhyrning. */
function skipta(g: THREE.BufferGeometry): Partial<Record<Svaedi, THREE.BufferGeometry>> {
  const p = g.attributes.position, i = g.index
  const n = i ? i.count : p.count, visa = (k: number) => (i ? i.getX(k) : k)
  const hopar: Partial<Record<Svaedi, number[]>> = {}
  for (let k = 0; k < n; k += 3) {
    const a = visa(k), b = visa(k + 1), c = visa(k + 2)
    const x = (p.getX(a) + p.getX(b) + p.getX(c)) / 3, y = (p.getY(a) + p.getY(b) + p.getY(c)) / 3, z = (p.getZ(a) + p.getZ(b) + p.getZ(c)) / 3
    const s = svaedi(x, y, z);
    (hopar[s] ??= []).push(a, b, c)
  }
  const ut: Partial<Record<Svaedi, THREE.BufferGeometry>> = {}
  for (const [s, v] of Object.entries(hopar)) { const q = g.clone(); q.setIndex(v); ut[s as Svaedi] = q }
  return ut
}

const SVAEDAMERKI: [Svaedi, P3, number][] = [
  ['fram', [0.1, 7.66, 0.2], 40], ['mid', [0.6, 7.3, -0.1], 40], ['aftur', [0.2, 7.0, -0.95], -40], ['djup', [-0.34, 7.2, 0.1], -40], ['stofn', [0.1, 6.4, -0.3], -40],
]

/** Börkurinn litaður eftir því hvaða slagæð nærir hvern hluta. valid lýsir einu svæði, daud gerir þau grá. */
export function Svaedasena({ valid, daud, merki = true }: { valid: Svaedi | null; daud: Record<Svaedi, boolean>; merki?: boolean }) {
  const g = useNet('heili')
  const hlutar = useMemo(() => BORKUR.filter((n) => g[n]).map((n) => [n, skipta(g[n])] as const), [g])
  const djup = useMemo(() => ['djupkjarnar', 'stuka'].filter((n) => g[n]), [g])
  const stofn = useMemo(() => ['midheili', 'bru', 'maenukylfa', 'litliheili'].filter((n) => g[n]), [g])
  return <group>
    {hlutar.map(([n, h]) => (Object.keys(h) as Svaedi[]).map((s) => <Barkarbutur key={n + s} g={h[s]!} s={s} valid={valid === s} dauft={daud[s]} eitthvad={valid !== null} gegnsaer={valid === 'djup'} />))}
    {djup.map((n) => <Barkarbutur key={n} g={g[n]} s="djup" valid={valid === 'djup'} dauft={daud.djup} eitthvad={valid !== null} />)}
    {stofn.map((n) => <Barkarbutur key={n} g={g[n]} s="stofn" valid={valid === 'stofn'} dauft={daud.stofn} eitthvad={valid !== null} />)}
    {merki && SVAEDAMERKI.map(([s, p, hl]) => <Merki key={s} position={p} texti={SVAEDI[s].n} hlid={hl} flokkur={valid === s ? 'lina fremst' : 'lina'} />)}
  </group>
}

function Barkarbutur({ g, s, valid, dauft, eitthvad, gegnsaer = false }: { g: THREE.BufferGeometry; s: Svaedi; valid: boolean; dauft: boolean; eitthvad: boolean; gegnsaer?: boolean }) {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: SVAEDI[s].litur, roughness: 0.55, clearcoat: 0.3, emissive: SVAEDI[s].litur, emissiveIntensity: 0, transparent: true, opacity: 1, depthWrite: true }), [s])
  const litir = useMemo(() => ({ lif: new THREE.Color(SVAEDI[s].litur), daudt: new THREE.Color('#5b5058') }), [s])
  useFrame((_, dt) => {
    const k = Math.min(1, Math.min(dt, 0.05) * 6)
    m.color.lerp(dauft ? litir.daudt : litir.lif, k)
    m.emissiveIntensity += ((valid ? 0.46 : eitthvad ? 0.02 : 0.2) - m.emissiveIntensity) * k
    m.opacity += ((gegnsaer ? 0.17 : 1) - m.opacity) * k
  })
  return <mesh geometry={g} material={m} raycast={() => null} renderOrder={2} />
}

export { HNUTAR }
