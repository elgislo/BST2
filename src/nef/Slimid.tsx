import { useMemo, useRef, useState, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, ror, Sledi, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useVef } from '../sjukdomar/Senur'
import { Eintok } from '../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './Likon'

/** Bifhárin slá hraðar eftir því sem hitinn hækkar úr 19 í 32 °C, eins hratt á milli 32 og 40 og hægar þar fyrir ofan (green95). Hallinn er ágiskun fyrir myndina. */
export const taktur = (T: number) => (T < 32 ? 0.32 + 0.68 * Math.max(0, (T - 19) / 13) : T > 40 ? 1 - 0.18 * (T - 40) : 1)
const DX = 0.62, DZ = 0.6, NX = 15, NZ = 6, HAED = 2.5, TOPP = 1.25, BIK = (i: number) => slembi(i, 11) < 0.17, stad = (i: number) => { const c = i % NX, r = Math.floor(i / NX); return [(c - (NX - 1) / 2 + (r % 2) * 0.5) * DX, 0.1 * (slembi(i, 1) - 0.5), -r * DZ] as const }
const FR = Array.from({ length: NX * NZ }, (_, i) => i), BIFFR = FR.filter((i) => !BIK(i)), BIKFR = FR.filter(BIK), PER = 26, NH = BIFFR.length * PER
const HARL = 0.36
/** Hraður sláttur fram með beint hár og hægur til baka með hárið sveigt niður. */
const sla = (f: number): [number, number] => { const u = ((f % 1) + 1) % 1; if (u < 0.28) { const k = mjuk(0, 0.28, u); return [-0.85 + 1.65 * k, 0.1] } const k = mjuk(0.28, 1, u); return [0.8 - 1.65 * k, 1.35 * Math.sin(k * Math.PI)] }
function Bifhar({ F }: { F: RefObject<number> }) {
  const a = useRef<THREE.InstancedMesh>(null), b = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), geo = useMemo(() => { const g = new THREE.CapsuleGeometry(0.021, HARL / 2, 4, 8); g.translate(0, HARL / 4, 0); return g }, [])
  const H0 = useMemo(() => Array.from({ length: NH }, (_, i) => { const c = BIFFR[Math.floor(i / PER)], [x, y, z] = stad(c), k = i % PER, u = Math.sqrt((k + 0.5) / PER) * 0.26, v = k * 2.39996; return [x + Math.cos(v) * u, TOPP + y, z + Math.sin(v) * u] }), [])
  useFrame(() => { if (!a.current || !b.current) return
    for (let i = 0; i < NH; i++) { const [x, y, z] = H0[i], [h, s] = sla(F.current! - x * 0.17 + z * 0.05); o.position.set(x, y, z); o.rotation.set(0.12 * s, 0, -h - s * 0.25); o.scale.setScalar(1); o.updateMatrix(); a.current.setMatrixAt(i, o.matrix); o.translateY(HARL / 2); o.rotation.set(0.12 * s, 0, -h + s * 0.75); o.scale.set(0.82, 1, 0.82); o.updateMatrix(); b.current.setMatrixAt(i, o.matrix) }
    a.current.instanceMatrix.needsUpdate = b.current.instanceMatrix.needsUpdate = true })
  const m = <meshPhysicalMaterial color="#ffd9d2" emissive="#e08a90" emissiveIntensity={0.18} roughness={0.4} clearcoat={0.6} />
  return <><instancedMesh ref={a} args={[geo, undefined, NH]} frustumCulled={false} raycast={() => null}>{m}</instancedMesh><instancedMesh ref={b} args={[geo, undefined, NH]} frustumCulled={false} raycast={() => null}>{m}</instancedMesh></>
}
/** Slímteppið liggur ofan á hárunum og ber það sem festist í því aftur í kok. */
function Teppi({ F }: { F: RefObject<number> }) {
  const g = useMemo(() => new RoundedBoxGeometry(NX * DX + 0.5, 0.52, NZ * DZ + 0.5, 6, 0.2).toNonIndexed(), []), geo = useMemo(() => { const p = new THREE.PlaneGeometry(NX * DX + 0.5, NZ * DZ + 0.4, 120, 40); p.rotateX(-Math.PI / 2); return p }, []), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cfe6b4', transparent: true, opacity: 0.3, roughness: 0.12, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false, envMapIntensity: 0.9 }), [])
  useFrame(() => { const P = geo.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i); P.setY(i, 0.04 * Math.sin((x * 0.17 - F.current!) * 6.283) + 0.05 * Math.sin(x * 2.2 - F.current! * 1.2 + z) + 0.03 * Math.sin(z * 4 + x)) } P.needsUpdate = true; geo.computeVertexNormals() })
  return <group position={[0.15, TOPP + 0.62, -(NZ - 1) * DZ / 2]}><mesh geometry={g} material={m} renderOrder={4} raycast={() => null} /><mesh geometry={geo} material={m} position={[0, 0.27, 0]} renderOrder={5} raycast={() => null} /></group>
}
const BIKAR = [[0.01, -HAED / 2], [0.1, -HAED / 2 + 0.02], [0.13, -0.7], [0.15, -0.35], [0.26, 0.05], [0.31, 0.55], [0.28, 1], [0.2, 1.2], [0.01, 1.22]].map(([x, y]) => new THREE.Vector2(x, y))
function Veggur({ hiti }: { hiti: number }) {
  const F = useRef(0), sk = useRef(0), fr = useVef({ a: '#e2888a', b: '#b0545e', tid: 1.6, hryf: 0.012, gljai: 0.6, gegn: 0.97 }), bi = useVef({ a: '#dcd49a', b: '#a89a56', tid: 2.6, hryf: 0.02, gljai: 0.8 }), kj = useVef({ a: '#7a4a86', b: '#46264e', tid: 5, hryf: 0.02 }), gr = useVef({ a: '#c0626c', b: '#8a3a48', tid: 2, hryf: 0.012 }), band = useVef({ a: '#e2b0a0', b: '#b87c70', tid: 1.3, hryf: 0.03 }), him = useVef({ a: '#f2dfb8', b: '#d0b078', tid: 2, hryf: 0.01 }), kir = useVef({ a: '#d8b070', b: '#a87a3c', tid: 3, hryf: 0.02, blodrur: 0.6, btid: 6 })
  const g = useMemo(() => { const c = new RoundedBoxGeometry(DX * 0.95, HAED, DZ * 0.95, 6, 0.12), P = c.attributes.position; for (let i = 0; i < P.count; i++) { const k = 0.72 + 0.28 * mjuk(-HAED / 2, 0.2, P.getY(i)); P.setX(i, P.getX(i) * k); P.setZ(i, P.getZ(i) * k) } c.computeVertexNormals(); return { c, b: new THREE.LatheGeometry(new THREE.SplineCurve(BIKAR).getPoints(40), 32), k: new THREE.SphereGeometry(1, 28, 20), a: ror([[-5.2, -2.7, 0.25], [-2, -2.5, 0.35], [1, -2.75, 0.2], [5.2, -2.55, 0.3]], 0.3, 90, 24), a2: ror([[-5.2, -3.3, -0.9], [0, -3.1, -1], [5.2, -3.3, -0.9]], 0.24, 80, 20), hold: new RoundedBoxGeometry(NX * DX + 0.6, 2.2, NZ * DZ - 0.35, 6, 0.2), him: new RoundedBoxGeometry(NX * DX + 0.5, 0.1, NZ * DZ + 0.35, 4, 0.05), rx: ror([[2.6, -2.15, 0.3], [2.6, -1.3, 0.32], [2.62, 0, 0.32], [2.6, 1.22, 0.32]], 0.075, 60, 14) } }, [])
  useFrame((_, dt) => { if (HR.stopp) return; const v = taktur(hiti) * Math.min(dt, 0.05); F.current += v * 1.35; sk.current += v * 0.42 })
  return <group position={[0, 0.35, 1.1]}>
    <Eintok n={BIFFR.length} geo={g.c} efni={fr} kyrr f={(i, o) => { const [x, y, z] = stad(BIFFR[i]); o.position.set(x, y, z) }} /><Eintok n={BIKFR.length} geo={g.b} efni={bi} f={(i, o, t) => { const [x, y, z] = stad(BIKFR[i]), s = 1 + 0.05 * Math.sin(t * 1.4 + i * 2); o.position.set(x, y, z + 0.06); o.scale.set(s, 1, s) }} />
    <Eintok n={NX * 1} geo={g.k} efni={kj} kyrr f={(i, o) => { const [x, y, z] = stad(i); o.position.set(x, (BIK(i) ? -0.72 : -0.35 + 0.55 * (slembi(i, 3) - 0.5)) + y, z + (BIK(i) ? 0.1 : 0.215)); o.scale.set(BIK(i) ? 0.1 : 0.15, 0.24, 0.09) }} />
    <Eintok n={NX * 2 - 1} geo={g.k} efni={gr} kyrr f={(i, o) => { o.position.set((i - NX + 1) * DX * 0.5, -HAED / 2 + 0.16, 0.24); o.scale.set(0.17, 0.2, 0.13) }} />
    <mesh geometry={g.him} material={him} position={[0.15, -HAED / 2 - 0.08, -(NZ - 1) * DZ / 2]} raycast={() => null} /><mesh geometry={g.hold} material={band} position={[0.15, -HAED / 2 - 1.2, -(NZ - 1) * DZ / 2 - 0.2]} raycast={() => null} />
    <Aed geo={g.a} litur="#c8323c" puls={0.9} hradi={0.7} /><Aed geo={g.a2} litur="#b02a34" puls={0.5} hradi={0.6} />
    <Eintok n={11} geo={g.k} efni={kir} f={(i, o, t) => { const v = i * 2.4, r = i ? 0.26 + 0.1 * (i % 2) : 0; o.position.set(2.6 + Math.cos(v) * r, -2.35 + Math.sin(v) * r * 0.75, 0.24); o.scale.setScalar(0.17 * (1 + 0.05 * Math.sin(t * 2 + i))) }} /><mesh geometry={g.rx} material={kir} raycast={() => null} />
    <Bifhar F={F} /><Teppi F={F} />
    <Agnir n={64} litur="#fff" lita={(i, c) => { c.set(i % 5 === 0 ? '#74d08a' : i % 3 === 0 ? '#e8d070' : '#8a7a68') }} f={(i, t, o) => { const u = (slembi(i, 21) + sk.current * 0.11) % 1, b = NX * DX + 0.2, y = TOPP + 0.52 + 0.34 * slembi(i, 22); o.position.set(-b / 2 + u * b + 0.15, y, 0.1 - slembi(i, 23) * (NZ - 1) * DZ); o.rotation.set(i, i * 2 + t * 0.1, i); const r = 0.05 + 0.05 * slembi(i, 24); o.scale.set(r * (i % 5 === 0 ? 1.8 : 1), r, r).multiplyScalar(Math.min(1, u * 10, (1 - u) * 10)) }}><icosahedronGeometry args={[1, 2]} /></Agnir>
    <Agnir n={26} litur="#b8a890" ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 31) + t * 0.09) % 1; o.position.set(-4.6 + 9 * ((slembi(i, 32) + u * 0.5) % 1), TOPP + 2.6 - u * 1.75, 0.2 - slembi(i, 33) * 2.6); o.scale.setScalar((0.03 + 0.04 * slembi(i, 34)) * Math.min(1, u * 6, (1 - u) * 6)) }}><dodecahedronGeometry args={[1, 0]} /></Agnir>
  </group>
}
const HORN: Horn = { fra: MJO ? [2, 5, 19] : [2.6, 4.4, 14.5], a: [0, MJO ? -1.2 : -0.3, 0] }
export default function Slimid({ ramma }: { ramma: Rammi }) {
  const [hiti, setHiti] = useState(34), k = hiti < 32 ? 'kalt' : hiti > 40 ? 'heitt' : 'rett'
  return <Leiksvid {...ramma} lykill={`slim${k}`} blad={<><h2>{k === 'rett' ? 'Færiband úr slími' : k === 'kalt' ? 'Kuldinn hægir á bifhárunum' : 'Of heitt fyrir bifhárin'}</h2>
    <Mal>{k === 'rett' ? <>Bikarfrumur og litlir kirtlar búa til slímið og það grípur ryk og sýkla. Bifhárin fyrir neðan slá öll í sömu átt og ýta slíminu aftur í kok, nokkra millimetra á mínútu. Þar kyngirðu því. Kældu slímhúðina og sjáðu hvað færibandið gerir. <H b="Gu 473" /></> : k === 'kalt' ? <>Þau slá hægar eftir því sem slímhúðin er kaldari, frá 32 niður í 19 °C. Teppið silast þá áfram. <H r={['green95']} /></> : <>Yfir 40 °C fer að hægja á slættinum. <H r={['green95']} /></>}</Mal>
    <Sledi n="Hiti í slímhúðinni" v={hiti} set={setHiti} min={19} max={43} step={0.5} gildi={`${String(hiti).replace('.', ',')} °C`} />
    <Mal className="smatt">Hver fruma er með um 200 bifhár sem slá 10 til 20 sinnum á sekúndu. Hér eru þau færri og hægari svo hreyfingin sjáist: hratt fram með beint hár og hægt til baka með sveigt. <H b="Gu 473" /></Mal>
    <Mal className="smatt">Ef opin úr skútunum stíflast situr slímið fast. Þá getur orðið <a href="#/sjukdomar/skutabolga">skútabólga</a>.</Mal></>}>
    <Strigi horn={HORN} hlidrun={0.12} min={3} max={50} ljomi={0.22} lysing="Slímhúð nefsins í smásjá: bifhár, bikarfrumur og slím">
      <Veggur hiti={hiti} />
      <Merki position={[-3.4, 2.45, 1.2]} hlid={-150} texti="Slím" flokkur="lina" /><Merki position={[-2.6, 1.85, 1.4]} hlid={-165} texti="Bifhár" flokkur="lina" /><Merki position={[1.55, 0.35, 1.5]} hlid={25} texti="Bifhærð fruma" flokkur="lina" /><Merki position={[stad(BIKFR.find((i) => i < NX && i > 5) ?? 7)[0], 0.7, 1.5]} hlid={30} texti="Bikarfruma" flokkur="lina fremst" />
      {!MJO && <><Merki position={[4.1, -0.75, 1.4]} hlid={20} texti="Grunnfrumur" flokkur="lina" /><Merki position={[2.6, -2, 1.6]} hlid={30} texti="Kirtill" flokkur="lina" /><Merki position={[-3, -2.2, 1.7]} hlid={-150} texti="Æð" flokkur="lina" /></>}
      <Merki position={[4.7, 2.5, 0.4]} hlid={20} texti="Í átt að koki" flokkur="lina" />
    </Strigi>
  </Leiksvid>
}
