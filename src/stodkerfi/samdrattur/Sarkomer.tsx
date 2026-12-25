import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { kula, pipa, saman, sexnet, stong, V } from '../sameiginlegt/form'

/** Lengdir í míkrómetrum: mýósín 1,6 með 0,2 beru svæði í miðju og aktín 1,0 (Guyton 75). Ein míkrómetri er U einingar í senunni. */
export const U = 4, LM = 1.6, LB = 0.2, LA = 1
export const LIT = { mysin: '#d8475e', haus: '#f0788a', gripid: '#ffc45a', aktin: '#7fb6e8', trop: '#e9d7a0', z: '#9d7be0', titin: '#63cfa9', ca: '#7fe0b0' }
/** Ástand sem allar senur og línurit lesa. L er lengd sarkómers, m er það sem stefnt er að. */
export const SA = { L: 2.5, mL: 2.5, virkni: 0, mVirkni: 0, ca: 0, t: 0 }

/** Hluti hámarkskrafts eftir lengd sarkómers. Hornpunktarnir eru mældir í einum vöðvaþræði: Gordon, Huxley og Julian (1966). */
const SP: [number, number][] = [[1.27, 0], [1.67, 0.84], [2, 1], [2.25, 1], [3.65, 0]]
export function spenna(L: number) {
  if (L <= SP[0][0] || L >= SP[4][0]) return 0
  const i = SP.findIndex(([x]) => x >= L), [a, b] = [SP[i - 1], SP[i]]
  return a[1] + ((L - a[0]) / (b[0] - a[0])) * (b[1] - a[1])
}
export const SPENNUFERILL = SP

const A = 1.3, THYKKIR = sexnet(A, 1).map(([y, z]) => [z, y] as [number, number])
const THUNNIR: [number, number][] = []
for (const [y, z] of THYKKIR) for (let k = 0; k < 6; k++) { const w = (k * Math.PI) / 3, p: [number, number] = [y + Math.cos(w) * A / Math.sqrt(3), z + Math.sin(w) * A / Math.sqrt(3)]; if (!THUNNIR.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.1)) THUNNIR.push(p) }
const KR = 20, NH = THYKKIR.length * 2 * KR * 3
/** Einn aktínþráður: tveir perluþræðir sem vefjast hvor um annan og trópómýósín í grópinni. Byrjar í x = 0 (Z-línan). */
function aktinform() {
  const L: THREE.BufferGeometry[] = [], n = 34, d = (LA * U) / n
  for (let i = 0; i < n; i++) for (const s of [0, 1]) { const x = (i + 0.5 + s * 0.5) * d, w = i * 0.42 + s * Math.PI; L.push(kula([Math.min(x, LA * U - 0.06), Math.cos(w) * 0.055, Math.sin(w) * 0.055], 0.072, 7, 5)) }
  return saman(L)
}
function tropform() {
  const L: THREE.BufferGeometry[] = []
  for (const s of [0, 1]) { const p: THREE.Vector3[] = []; for (let i = 0; i <= 26; i++) { const w = (i / 26) * 34 * 0.42 + s * Math.PI + Math.PI / 2; p.push(V((i / 26) * LA * U * 0.985 + 0.02, Math.cos(w) * 0.088, Math.sin(w) * 0.088)) } L.push(pipa(p, 0.02, 60, 4)) }
  return saman(L)
}
/** Mýósínhaus: armur út frá þræðinum og hausinn á enda hans. Vísar í +y, snýst um x. */
const hausform = () => saman([stong(V(0, 0.08, 0), V(0, 0.36, 0), 0.026, 6), kula([0.035, 0.44, 0], [0.085, 0.105, 0.065], 9, 7)])
const gormform = () => { const p: THREE.Vector3[] = []; for (let i = 0; i <= 90; i++) { const w = (i / 90) * Math.PI * 2 * 9; p.push(V(i / 90, Math.cos(w) * 0.05, Math.sin(w) * 0.05)) } return pipa(p, 0.014, 150, 4) }

export function Sarkomer({ nofn = true, bond = true }: { nofn?: boolean; bond?: boolean }) {
  const g = useMemo(() => {
    const R = (hyrn: number) => { const m = new THREE.CylinderGeometry(0.1, 0.1, LM * U, hyrn, 24); m.rotateZ(Math.PI / 2); const p = m.attributes.position; for (let i = 0; i < p.count; i++) { const x = Math.abs(p.getX(i)) / ((LM * U) / 2), k = x > 0.93 ? Math.sqrt(Math.max(0, 1 - ((x - 0.93) / 0.07) ** 2)) * 0.8 + 0.2 : 1; p.setY(i, p.getY(i) * k); p.setZ(i, p.getZ(i) * k) } m.computeVertexNormals(); return m }
    const zl: THREE.BufferGeometry[] = []
    THUNNIR.forEach((a, i) => { zl.push(kula([0, a[0], a[1]], [0.1, 0.13, 0.13], 10, 8)); THUNNIR.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < A * 0.7) { zl.push(stong(V(-0.05, a[0], a[1]), V(0.05, b[0], b[1]), 0.042, 6)); zl.push(stong(V(0.05, a[0], a[1]), V(-0.05, b[0], b[1]), 0.042, 6)) } }) })
    const ml: THREE.BufferGeometry[] = []
    THYKKIR.forEach((a, i) => THYKKIR.forEach((b, j) => { if (j > i && Math.hypot(a[0] - b[0], a[1] - b[1]) < A * 1.05) for (const x of [-0.1, 0.1]) ml.push(stong(V(x, a[0], a[1]), V(x, b[0], b[1]), 0.02, 5)) }))
    return { mysin: R(14), haus: hausform(), aktin: aktinform(), trop: tropform(), z: saman(zl), m: saman(ml), gorm: gormform() }
  }, [])
  const m = useMemo(() => ({ mysin: efni(LIT.mysin), haus: new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.4, clearcoat: 0.5, envMapIntensity: 0.35 }), aktin: efni(LIT.aktin), trop: efni(LIT.trop), z: efni(LIT.z, { emissiveIntensity: 0.18 }), ml: efni('#a8364a'), titin: efni(LIT.titin, { emissiveIntensity: 0.25 }) }), [])
  const zv = useRef<THREE.Group>(null), zh = useRef<THREE.Group>(null), thykkt = useRef<THREE.Group>(null)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); SA.t += dt
    SA.virkni += (SA.mVirkni - SA.virkni) * (1 - Math.exp(-dt * 6)); SA.ca += ((SA.mVirkni > 0.03 ? SA.mVirkni : 0) - SA.ca) * (1 - Math.exp(-dt * 9)); SA.L += (SA.mL - SA.L) * (1 - Math.exp(-dt * 4))
    const h = (SA.L * U) / 2
    if (zv.current) zv.current.position.x = -h
    if (zh.current) zh.current.position.x = h
    if (thykkt.current) thykkt.current.scale.x = Math.min(1, (SA.L - 0.03) / LM)
  })
  /** Nær hausinn í aktín? Hann þarf að vera utan við bera svæðið og innan við enda aktínþráðarins. */
  const hs = (i: number) => { const f = i % THYKKIR.length, r = Math.floor(i / THYKKIR.length), s = r % 2 ? 1 : -1, q = Math.floor(r / 2), k = Math.floor(q / 3), j = q % 3; return { f, s, k, j, x: (LB / 2 + ((k + 0.5) / KR) * ((LM - LB) / 2)) * U } }
  const naer = (x: number) => { const aktEndi = (SA.L / 2 - LA) * U; return mjuk(-0.05, 0.12, x - aktEndi) * (aktEndi < 0 ? mjuk(0.2, 0, -aktEndi - x) * 0.5 + 0.5 : 1) }
  const horn = (k: number, j: number) => Math.round(((k * 40 + j * 120) % 360) / 60) * (Math.PI / 3)
  const fasi = (i: number) => (SA.t * 0.9 + slembi(i, 3)) % 1
  return (
    <group>
      <group ref={thykkt}>
        <Eintok n={THYKKIR.length} geo={g.mysin} efni={m.mysin} kyrr f={(i, o) => { o.position.set(0, THYKKIR[i][0], THYKKIR[i][1]) }} />
        <mesh geometry={g.m} material={m.ml} raycast={() => null} />
        <Eintok n={NH} geo={g.haus} efni={m.haus} f={(i, o) => {
          const { f, s, k, j, x } = hs(i), v = SA.virkni * naer(x), u = fasi(i), fast = u < 0.55 && slembi(i, 5) < 0.25 + 0.75 * v ? v : 0
          // Hausinn hallar út að Z-línu, grípur og togar aktínið inn að miðju.
          o.position.set(s * x, THYKKIR[f][0], THYKKIR[f][1]); o.rotation.order = 'XZY'
          const halli = fast ? THREE.MathUtils.lerp(0.42, -0.42, mjuk(0.08, 0.5, u)) : THREE.MathUtils.lerp(-0.42, 0.42, mjuk(0.6, 0.85, u))
          o.rotation.set(horn(k, j), s < 0 ? Math.PI : 0, -s * (v > 0.02 ? halli * v + 0.42 * (1 - v) : 0.42)); o.scale.set(1, fast ? 1 : 0.86, 1)
        }} lita={(i, c) => { const { x } = hs(i), v = SA.virkni * naer(x), u = fasi(i); c.set(LIT.haus); if (u < 0.55 && slembi(i, 5) < 0.25 + 0.75 * v && v > 0.05) c.lerp(new THREE.Color(LIT.gripid), Math.min(1, v * 1.4)) }} />
      </group>
      <Eintok n={THUNNIR.length * 2} geo={g.aktin} efni={m.aktin} f={(i, o) => { const s = i % 2 ? 1 : -1, p = THUNNIR[i >> 1]; o.position.set((s * SA.L * U) / 2, p[0], p[1]); o.rotation.y = s > 0 ? Math.PI : 0 }} />
      <Eintok n={THUNNIR.length * 2} geo={g.trop} efni={m.trop} f={(i, o) => { const s = i % 2 ? 1 : -1, p = THUNNIR[i >> 1]; o.position.set((s * SA.L * U) / 2, p[0], p[1]); o.rotation.set(0.55 * SA.ca, s > 0 ? Math.PI : 0, 0) }} />
      <Eintok n={THYKKIR.length * 6} geo={g.gorm} efni={m.titin} f={(i, o) => { const s = i % 2 ? 1 : -1, p = THYKKIR[(i >> 1) % 7], w = Math.floor((i >> 1) / 7) * 2.094 + 0.5, l = ((SA.L - LM) / 2) * U + 0.25; if (l < 0.3) return false; o.position.set((s * SA.L * U) / 2, p[0] + Math.cos(w) * 0.1, p[1] + Math.sin(w) * 0.1); o.rotation.y = s > 0 ? Math.PI : 0; o.scale.set(l, 1, 1) }} />
      <group ref={zv}><mesh geometry={g.z} material={m.z} raycast={() => null} />{nofn && <Merki position={[0, 1.95, 0]} texti="Z-lína" />}</group>
      <group ref={zh}><mesh geometry={g.z} material={m.z} raycast={() => null} />{nofn && <Merki position={[0, 1.95, 0]} texti="Z-lína" />}</group>
      <Agnir n={90} litur={LIT.ca} r={0.045} ljos={0.9} f={(i, t, o) => { if (slembi(i, 9) > SA.ca) return false; const x = (slembi(i) - 0.5) * SA.L * U; o.position.set(x + 0.12 * Math.sin(t * 1.6 + i), (slembi(i, 1) - 0.5) * 3.2 + 0.1 * Math.cos(t * 1.9 + i), (slembi(i, 2) - 0.5) * 3 + 0.1 * Math.sin(t * 1.3 + i * 2)) }} />
      {nofn && <><Merki position={[0, 1.4, 0]} texti="M-lína" flokkur="daufur" /></>}
      {bond && <Bond />}
    </group>
  )
}

/** Mælistikur undir sarkómernum: A-band, I-band og H-svæði breytast með lengdinni. */
function Stika({ y, litur, fra, til, texti, ofan }: { ofan?: boolean; y: number; litur: string; fra: () => number; til: () => number; texti: string }) {
  const g = useRef<THREE.Group>(null), s = useRef<THREE.Mesh>(null), e = useRef<THREE.Group>(null), e2 = useRef<THREE.Group>(null)
  useFrame(() => { const a = fra() * U, b = til() * U, l = Math.max(0, b - a); if (!g.current || !s.current) return; g.current.visible = l > 0.04; g.current.position.set((a + b) / 2, y, 0); s.current.scale.set(1, l || 0.001, 1); e.current!.position.x = -l / 2; e2.current!.position.x = l / 2 })
  return (
    <group ref={g}>
      <mesh ref={s} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.03, 0.03, 1, 10]} /><meshBasicMaterial color={litur} /></mesh>
      {[e, e2].map((r, i) => <group key={i} ref={r}><mesh><boxGeometry args={[0.04, 0.26, 0.04]} /><meshBasicMaterial color={litur} /></mesh></group>)}
      <Merki position={[0, ofan ? 0.32 : -0.3, 0]} texti={texti} flokkur="daufur" />
    </group>
  )
}
function Bond() {
  const aend = () => Math.min(LM, SA.L - 0.03) / 2
  return (
    <>
      <Stika y={-2.05} litur={LIT.mysin} fra={() => -aend()} til={aend} texti="A-band" />
      <Stika y={-2.05} litur={LIT.aktin} fra={() => -SA.L / 2} til={() => -aend()} texti="I-band" />
      <Stika y={-2.05} litur={LIT.aktin} fra={aend} til={() => SA.L / 2} texti="I-band" />
      <Stika y={1.95} litur="#ffc45a" fra={() => -(SA.L / 2 - LA)} til={() => SA.L / 2 - LA} texti="H-svæði" ofan />
    </>
  )
}
