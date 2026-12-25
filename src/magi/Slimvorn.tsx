import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aedabutur } from '../hormon/Ahrif'
import { Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Jardlag } from '../sjukdomar/vefir/sameiginlegt/jardlag'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { LITIR, MJO } from './efni'
import { pudi } from './pudi'

type Ogn = 'heilt' | 'lyf' | 'afengi' | 'bakt'
const OGNIR: Record<Ogn, { t: string; h: string; x: string; b: string; slim: number; bik: number; skemmd: number; slod?: [string, string] }> = {
  heilt: { t: 'Heil vörn', h: 'Af hverju étur maginn ekki sjálfan sig?', x: 'Slímið er meira en millimetri á þykkt og heldur bíkarbónati föstu upp við frumurnar. Sýran jafnast út á leiðinni niður. Þétt tengi milli frumnanna loka svo restinni af vörninni.', b: 'Gu 778, 779; RD 395', slim: 1, bik: 1, skemmd: 0 },
  lyf: { t: 'Bólgueyðandi lyf', h: 'Slímið þynnist', x: 'Prostaglandín láta frumurnar losa slím og bíkarbónat. Lyf eins og aspirín og íbúprófen draga úr myndun þeirra. Þá kemst sýran nær frumunum.', b: 'RD 396, 397; Go 1310', slim: 0.45, bik: 0.35, skemmd: 0.45, slod: ['#/lyf/ibufen', 'Skoða íbúprófen'] },
  afengi: { t: 'Mikið áfengi', h: 'Sýran lekur inn', x: 'Mikið áfengi skaðar bæði slímlagið og frumurnar sjálfar. Sýran sígur þá inn í vegginn og veldur bólgu.', b: 'Gu 778; RD 395; Ro 564', slim: 0.55, bik: 0.6, skemmd: 0.7 },
  bakt: { t: 'H. pylori', h: 'Bakteríur brjóta vörnina', x: 'Helicobacter pylori sest að í slímhúðinni og veikir vörnina. Hún finnst í að minnsta kosti þremur af hverjum fjórum með sár í maga eða skeifugörn.', b: 'Gu 801; RD 397', slim: 0.6, bik: 0.6, skemmd: 0.55, slod: ['#/sjukdomar/magasar', 'Skoða magasár'] },
}
const D = 0.72, NX = 21, NZ = 5, YF = 0, HAED = 1.5
const topp = (x: number, z: number) => YF + 0.1 * Math.sin(x * 0.9 + 0.5) + 0.06 * Math.sin(z * 1.4 + x * 0.4)
/** Skemmd í kringum x = 1, mest í miðjunni. */
const sar = (x: number, z: number) => Math.exp(-(((x - 1.1) / 1.5) ** 2) - ((z + 0.3) / 2.4) ** 2)
interface Snerting { x: number; t: number }
function Sena({ o, dypt, synaNema }: { o: Ogn; dypt: number; synaNema: boolean }) {
  const O = OGNIR[o], slim = useMjukt(O.slim, 0.8), bik = useMjukt(O.bik, 0.8), sk = useMjukt(O.skemmd, 0.45), bakt = useMjukt(o === 'bakt' ? 1 : 0, 1), sn = useRef<Snerting>({ x: 0, t: 99 }), tm = useRef(0)
  const fruma = useMemo(() => pudi((u, v, w, p) => { p.set(u * D * 0.485, v * HAED * 0.5 - HAED * 0.5, w * D * 0.485) }), []), fe = useVef({ a: '#f0b8a4', b: '#c8787a', tid: 2.4, hryf: 0.02, gljai: 0.8 }), kj = useVef({ a: '#6a4a96', b: '#3a2464', tid: 5, hryf: 0.02 }), beur = useVef({ a: '#a8525a', b: '#5e2634', tid: 1.1, hryf: 0.05, gljai: 0.15 })
  const slimefni = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#a8e4ec', transparent: true, opacity: 0.3, roughness: 0.18, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, emissive: '#2a7c8c', emissiveIntensity: 0.12 }), [])
  const F = useRef<THREE.InstancedMesh>(null), K = useRef<THREE.InstancedMesh>(null), q = useMemo(() => new THREE.Object3D(), []), c = useMemo(() => [new THREE.Color('#ffffff'), new THREE.Color('#8a4a44'), new THREE.Color()], [])
  const thykkt = (x: number, z: number) => { const d = sn.current.t < 9 ? 0.55 * Math.exp(-(((x - sn.current.x) / 0.9) ** 2)) * mjuk(0, 0.8, sn.current.t) * (1 - mjuk(4, 7, sn.current.t)) : 0; return Math.max(0.05, 1.7 * slim.current * (1 - 0.75 * sk.current * sar(x, z)) * (0.92 + 0.08 * Math.sin(x * 1.3 + z)) + d * slim.current) }
  const ytra = (x: number, z: number) => topp(x, z) + thykkt(x, z) + 0.035 * Math.sin(x * 2.2 + tm.current * 0.7)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); tm.current += d; sn.current.t += d; if (!F.current || !K.current) return
    for (let i = 0; i < NX * NZ; i++) { const ix = i % NX, iz = Math.floor(i / NX), x = (ix - (NX - 1) / 2 + (iz % 2) * 0.5) * D, z = -iz * D - 0.1, e = sk.current * sar(x, z), y = topp(x, z); q.position.set(x, y - e * 0.35, z); q.rotation.set(0, 0, e * 0.35 * (slembi(i) - 0.5)); q.scale.set(1 - e * 0.22, 1 - e * 0.4, 1 - e * 0.1); q.updateMatrix(); F.current.setMatrixAt(i, q.matrix); F.current.setColorAt(i, c[2].copy(c[0]).lerp(c[1], Math.min(1, e * 1.3))); q.position.set(x, y - HAED * 0.68 - e * 0.1, z + D * 0.4); q.scale.setScalar(iz === 0 ? 1 - e * 0.35 : 0); q.updateMatrix(); K.current.setMatrixAt(i, q.matrix) }
    F.current.instanceMatrix.needsUpdate = true; K.current.instanceMatrix.needsUpdate = true; if (F.current.instanceColor) F.current.instanceColor.needsUpdate = true
  })
  const snerta = (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); sn.current = { x: e.point.x, t: 0 } } }
  return <group position={[0, -0.4, 0]}>
    <instancedMesh ref={F} args={[fruma, fe, NX * NZ]} frustumCulled={false} onClick={snerta} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} />
    <instancedMesh ref={K} args={[undefined, kj, NX * NZ]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[0.17, 24, 18]} /></instancedMesh>
    <mesh position={[0, -3.1, -1.7]} material={beur} raycast={() => null}><boxGeometry args={[16, 3.1, 3.3]} /></mesh>
    <group position={[0, 0, 0.12]}><Aedabutur y={-2.6} r={0.42} l={15.5} korn={24} /></group>
    <Jardlag x0={-7.4} x1={7.4} dypt={3.3} topp={ytra} botn={(x) => topp(x, 0) - 0.05} efni={slimefni} lykill={() => tm.current} rod={4} />
    {/* Sýran kemur að ofan. Mest af henni jafnast út í slíminu. */}
    <Agnir n={190} litur={LITIR.syra} ljos={0.9} r={0.055} f={(i, t, p) => {
      const u = (slembi(i) + t * 0.09) % 1, x = (slembi(i, 1) - 0.5) * 14, z = -slembi(i, 2) * 2.6 + 0.1, y1 = ytra(x, z), h = thykkt(x, z), nidur = y1 - h * (0.12 + 0.5 * slembi(i, 3)) - (1 - bik.current) * h * 0.5, inn = sk.current * sar(x, z) > 0.18 && slembi(i, 4) < sk.current, mark = inn ? topp(x, z) - 1.2 * slembi(i, 5) : Math.max(topp(x, z) + 0.05, nidur)
      p.position.set(x + 0.15 * Math.sin(t + i), THREE.MathUtils.lerp(4.4, mark, mjuk(0, 1, u)), inn ? Math.max(z, 0.12) : z); p.scale.setScalar(Math.min(1, u * 10, (1 - u) * 6))
    }} />
    {/* Bíkarbónat frá frumunum */}
    <Agnir n={90} litur="#6fd8ff" ljos={0.8} r={0.06} f={(i, t, p) => { if (slembi(i, 6) > bik.current) return false; const u = (slembi(i, 1) + t * 0.11) % 1, x = (slembi(i, 7) - 0.5) * 14, z = -slembi(i, 8) * 2.6 + 0.1; p.position.set(x + 0.08 * Math.sin(t * 1.3 + i), topp(x, z) - 0.1 + thykkt(x, z) * 0.75 * u, z); p.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }} />
    {/* H. pylori með svipur */}
    <Agnir n={13} litur="#2f9a34" ljos={0.3} f={(i, t, p) => { if (bakt.current < 0.02) return false; const x = 1.1 + (slembi(i) - 0.5) * 6.5, z = -slembi(i, 1) * 1.6 + 0.15; p.position.set(x + 0.25 * Math.sin(t * 0.7 + i), topp(x, z) + 0.12 + 0.35 * slembi(i, 2) + 0.04 * Math.sin(t * 2 + i), z); p.rotation.set(0, slembi(i, 3) * 1.4 - 0.7, Math.PI / 2 + 0.5 * Math.sin(t * 1.1 + i)); p.scale.setScalar(bakt.current) }}><capsuleGeometry args={[0.085, 0.34, 10, 18]} /></Agnir>
    {synaNema && <Nemi x={-2.4} y={() => { const x = -2.4, t = topp(x, 0.2), h = thykkt(x, 0.2); return THREE.MathUtils.lerp(t + 3.4, t + 0.02, mjuk(0, 0.5, dypt) * 0.5 * ((3.4 - h) / 1.7) + mjuk(0.5, 1, dypt) * (1 - 0.5 * ((3.4 - h) / 1.7))) }} />}
    <Merki position={[1.4, 3.2, 0]} texti="Magasýra" flokkur="daufur" /><Merki position={[3.3, 0.95, 0.1]} texti="Slím" flokkur="daufur" />{!MJO && <Merki position={[3.3, -0.6, 0.5]} texti="Slímfrumur" flokkur="daufur" />}
    {o === 'bakt' && <Merki position={[1.1, 0.5, 0.3]} hlid={50} texti="H. pylori" flokkur="lina fremst" />}
  </group>
}
function Nemi({ x, y }: { x: number; y: () => number }) {
  const r = useRef<THREE.Group>(null), g = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#dfeaff', transparent: true, opacity: 0.35, roughness: 0.05, clearcoat: 1, depthWrite: false }), [])
  useFrame((_, dt) => { if (r.current) r.current.position.y += (y() - r.current.position.y) * Math.min(1, dt * 8) })
  return <group ref={r} position={[x, 3, 0.25]}><mesh position={[0, 0.16, 0]} raycast={() => null}><sphereGeometry args={[0.13, 28, 20]} /><meshPhysicalMaterial color="#ffc658" emissive="#ffc658" emissiveIntensity={0.6} clearcoat={1} /></mesh><mesh material={g} position={[0, 2.2, 0]} raycast={() => null} renderOrder={5}><cylinderGeometry args={[0.13, 0.13, 4.1, 28]} /></mesh><mesh position={[0, 2.2, 0]} raycast={() => null}><cylinderGeometry args={[0.03, 0.03, 4, 12]} /><meshStandardMaterial color="#c8ccd8" metalness={0.8} roughness={0.3} /></mesh><Merki position={[0, 0.16, 0]} hlid={-30} texti="pH-mælir" flokkur="lina" /></group>
}
const HORN: Horn = { fra: [1.6, 3, MJO ? 17 : 13.2], a: [0, 0.1, -0.4] }
export default function Slimvorn({ ramma }: { ramma: Rammi }) {
  const [o, setO] = useState<Ogn>(() => undirslod(['heilt', 'lyf', 'afengi', 'bakt'] as const, 'heilt')), [dypt, setDypt] = useState(0), O = OGNIR[o]
  const heil = o === 'heilt', gildi = heil ? (dypt < 0.5 ? 'pH 1 til 2' : dypt > 0.93 ? 'pH 6 til 7' : 'fer hækkandi') : dypt < 0.5 ? 'pH 1 til 2' : 'súrara en áður'
  const blad = <><h2>{O.h}</h2><Mal>{O.x} <H b={O.b} /></Mal>
    <Takkar merki="Hvað reynir á vörnina?" kostir={(Object.keys(OGNIR) as Ogn[]).map((k) => [k, OGNIR[k].t] as [Ogn, string])} gildi={o} velja={setO} />
    <Sledi n="Færðu pH-mælinn niður" v={dypt} set={setDypt} gildi={gildi} />
    {O.slod && <div className="takkar"><button type="button" onClick={() => { location.hash = O.slod![0] }}>{O.slod[1]}</button></div>}
    <Mal className="smatt">Smelltu á frumurnar. Minnsta snerting við mat eða ertingu fær þær til að losa meira slím. <H b="Gu 779" /></Mal></>
  return <Leiksvid {...ramma} lykill={o} blad={blad}><Strigi horn={HORN} hlidrun={0.12} lysing="Slímhúð magans í þversniði með slímlagi og sýru"><Suspense fallback={null}><Sena o={o} dypt={dypt} synaNema /></Suspense></Strigi></Leiksvid>
}
