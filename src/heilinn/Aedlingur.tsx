/** Slagæð á yfirborði barkarins og æðlingurinn sem stingur sér niður í vefinn.
 * Eigið hnitakerfi, óháð heili.glb. Yfirborðið er við y = 2, æðlingurinn nær niður í y = −2,6.
 * Víddin er ýkt svo breytingin sjáist; raunverulega talan er í sjalfstyring.ts. */
import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { Merki } from '../svid/Merki'

const LEID: [number, number, number][] = [[-3.2, 2.42, 0], [-1.6, 2.46, 0], [-0.5, 2.36, 0], [0, 1.82, 0], [0.05, 0.9, 0], [0, -0.2, 0], [-0.05, -1.4, 0], [0, -2.6, 0]]
const HRINGIR = [1.4, 0.75, 0.1, -0.55, -1.2, -1.85]
/** Fætur stjarnfrumunnar á æðinni: [y, x]. Þeir enda við vegginn sjálfan. */
const FAETUR: [number, number][] = [[1.05, -0.42], [0.15, -0.44], [-0.78, -0.42]]
const STJ: [number, number, number] = [-1.72, 0.42, 0.34], TAUG: [number, number, number] = [-2.75, 1.5, 0.1]

/** Æðin sjálf, vöðvahringirnir utan um hana og blóðið sem rennur. */
export function Aedlingasena({ vidd, flaedi, virkni }: { vidd: () => number; flaedi: () => number; virkni: () => number }) {
  const kurfa = useMemo(() => new THREE.CatmullRomCurve3(LEID.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), [])
  const g = useMemo(() => ({
    aed: new THREE.TubeGeometry(kurfa, 120, 0.3, 18),
    leid: kurfa.getSpacedPoints(160),
    hringur: new THREE.TorusGeometry(0.42, 0.085, 10, 28),
    vefur: new THREE.BoxGeometry(7, 0.26, 3),
    taug: new THREE.IcosahedronGeometry(0.22, 2),
    stj: new THREE.IcosahedronGeometry(0.34, 2),
  }), [kurfa])
  const aed = useRef<THREE.Group>(null), fas = useRef(0)
  const mAed = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c8524e', roughness: 0.32, clearcoat: 0.55, transparent: true, opacity: 0.55, side: THREE.DoubleSide }), [])
  const mVodvi = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8e3f52', roughness: 0.5, clearcoat: 0.25 }), [])
  const mStj = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#b88ad8', roughness: 0.6, emissive: '#b88ad8', emissiveIntensity: 0 }), [])
  const mArm = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a37cc8', roughness: 0.65 }), [])
  const mTaug = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#8fd0ff', roughness: 0.5, emissive: '#8fd0ff', emissiveIntensity: 0 }), [])
  const mVefur = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d8b8a8', roughness: 0.85 }), [])
  const hringar = useRef<(THREE.Mesh | null)[]>([])
  const armar = useMemo(() => [
    ...FAETUR.map(([y, x]) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
      new THREE.Vector3(...STJ), new THREE.Vector3((STJ[0] + x) / 2, (STJ[1] + y) / 2 + 0.1, 0.42), new THREE.Vector3(x, y, 0.36),
    ]), 26, 0.07, 10)),
    // Fíngerðari angi að taugamótunum: það er þar sem stjarnfruman heyrir að frumurnar eru að vinna.
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(...STJ), new THREE.Vector3(-2.3, 1.02, 0.24), new THREE.Vector3(...TAUG)]), 26, 0.045, 10),
  ], [])

  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), v = vidd(), k = Math.min(1, d * 5)
    if (aed.current) {
      const s = aed.current.scale
      s.x += (v - s.x) * k; s.z += (v - s.z) * k
    }
    for (const h of hringar.current) if (h) { const s = 0.78 + 0.34 * (2 - v); h.scale.x += (v - h.scale.x) * k; h.scale.y += (v - h.scale.y) * k; h.scale.z += (s - h.scale.z) * k }
    mStj.emissiveIntensity += (virkni() * 0.55 - mStj.emissiveIntensity) * k
    mTaug.emissiveIntensity += (virkni() * 1.1 - mTaug.emissiveIntensity) * k
    fas.current += d * (0.1 + 0.3 * flaedi())
  })

  return <group>
    <mesh geometry={g.vefur} position={[-0.25, 2.02, 0]} material={mVefur} raycast={() => null} />
    <group ref={aed}><mesh geometry={g.aed} material={mAed} raycast={() => null} renderOrder={2} /></group>
    {HRINGIR.map((y, i) => <mesh key={y} ref={(m) => { hringar.current[i] = m }} geometry={g.hringur} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]} material={mVodvi} raycast={() => null} />)}
    <mesh geometry={g.stj} position={STJ} material={mStj} raycast={() => null} />
    <mesh geometry={g.taug} position={TAUG} material={mTaug} raycast={() => null} />
    {armar.map((a, i) => <mesh key={i} geometry={a} material={mArm} raycast={() => null} />)}
    <Blodkorn leid={g.leid} fas={fas} vidd={vidd} />
    <Merki position={[-2.5, 2.46, 0]} texti="Slagæð á yfirborðinu" hlid={-40} flokkur="lina" />
    <Merki position={[0.5, -0.1, 0]} texti="Slagæðlingur" hlid={60} flokkur="lina" />
    <Merki position={[0.5, 1.1, 0]} texti="Vöðvahringir" ord="Sléttur vöðvi" hlid={60} flokkur="lina" />
    <Merki position={STJ} texti="Stjarnfruma" hlid={-60} flokkur="lina" />
    <Merki position={TAUG} texti="Taugamót" hlid={-50} flokkur="lina" />
    <Merki position={[2.3, 1.78, 0]} texti="Yfirborð barkarins" hlid={50} flokkur="daufur" />
  </group>
}

/** Rauðu blóðkornin á leiðinni. Fjöldinn er fastur, hraðinn fylgir flæðinu. */
function Blodkorn({ leid, fas, vidd }: { leid: THREE.Vector3[]; fas: { current: number }; vidd: () => number }) {
  const n = 22
  const hlid = useMemo(() => Array.from({ length: n }, (_, i) => ((i * 0.618) % 1) * 2 - 1), [])
  return <Agnir n={n} litur="#ff7a66" ljos={0.7} f={(i, _t, o) => {
    const u = (((i / n + fas.current) % 1) + 1) % 1, x = u * 159, j = Math.floor(x)
    o.position.copy(leid[j]).lerp(leid[j + 1], x - j)
    o.position.x += hlid[i] * 0.12 * vidd()
    o.position.z += hlid[(i + 7) % n] * 0.12 * vidd()
    o.scale.setScalar(Math.min(1, u * 18, (1 - u) * 18))
  }}><sphereGeometry args={[0.085, 10, 8]} /></Agnir>
}
