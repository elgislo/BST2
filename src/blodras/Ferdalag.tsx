import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import type { CameraControls } from '@react-three/drei'
import * as THREE from 'three'
import LEIDIR from '../data/leidir.json'
import Kroppur, { type KroppStada } from '../heim/Kroppur'
import { mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'

type P3 = [number, number, number]
const L = LEIDIR as unknown as Record<'slag' | 'blaa' | 'port' | 'lungut' | 'lunginn', Record<string, P3[]>>
/** Hluti leiðar milli tveggja hlutfalla af lengd hennar. */
function bil(p: P3[], a: number, b: number): P3[] {
  const d = [0]
  for (let i = 1; i < p.length; i++) d.push(d[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2]))
  return p.filter((_, i) => d[i] >= a * d.at(-1)! - 1e-6 && d[i] <= b * d.at(-1)! + 1e-6)
}
export interface Leggur { n: string; q: string; o: string[]; x: string; b: string; p: P3[]; rautt: boolean; haraed?: string }
export interface Afangi { id: string; n: string; lif?: string[]; leggir: Leggur[] }
const LV: P3 = [0.42, 3.5, 0.4], HG: P3 = [-0.13, 3.85, 0.33], HH: P3 = [0.17, 3.65, 0.54], VG: P3 = [0.14, 3.87, 0.09]
const osaed = (p: P3[], til: number, x = 'Ósæðin er stofninn og allar slagæðar meginhringrásar eru greinar af honum.'): Leggur => ({ n: 'Ósæð', q: 'Þú ert í vinstra hvolfi. Hvaða leið er út?', o: ['Ósæð', 'Lungnaslagæð', 'Efri holæð'], x, b: '379', p: [LV, ...bil(p, 0, til)], rautt: true })
const heim: Leggur[] = [
  { n: 'Hægri gátt', q: 'Hvar kemur blóðið inn í hjartað?', o: ['Í hægri gátt', 'Í vinstri gátt', 'Í hægra hvolf'], x: 'Efri og neðri holæð og kransstokkur tæmast öll í hægri gátt.', b: '387', p: [[-0.16, 4.26, 0.33], HG, HH], rautt: false },
  { n: 'Lungnaslagæð', q: 'Þú ert í hægra hvolfi. Hvert núna?', o: ['Lungnaslagæð', 'Ósæð', 'Lungnabláæð'], x: 'Hjá fullorðnum er þetta undantekningin: slagæð með súrefnissnauðu blóði.', b: '379', p: [HH, ...L.lungut.v], rautt: false, haraed: 'Í háræðum lungnanna fer koltvísýringur út í lungnablöðrurnar og súrefni inn í blóðið.' },
  { n: 'Lungnabláæð', q: 'Blóðið er aftur orðið súrefnisríkt. Hvaða æð flytur það heim?', o: ['Lungnabláæð', 'Lungnaslagæð', 'Efri holæð'], x: 'Lungnabláæðar tæmast í vinstri gátt.', b: '379', p: [L.lungut.v.at(-1)!, ...L.lunginn.v, VG], rautt: true },
  { n: 'Vinstra hvolf', q: 'Þú ert í vinstri gátt á leið niður. Hvaða loka opnast?', o: ['Míturloka', 'Þríblöðkuloka', 'Ósæðarloka'], x: 'Hringnum er lokað. Vinstra hvolf dælir blóðinu aftur út.', b: '355, 357', p: [VG, [0.3, 3.7, 0.25], LV], rautt: true },
]
const S = L.slag, B = L.blaa, hond: P3[] = [[0.24, 4, 0.26], [0.14, 4.35, 0.28], [0.2, 4.45, 0], [0.4, 4.75, 0], ...[...B.handv].reverse().slice(5)]
const NH: P3 = B.fotv.at(-1)!
export const AFANGAR: Afangi[] = [
  { id: 'heili', n: 'Heilinn', lif: ['heili'], leggir: [osaed(S.heili, 0.2),
    { n: 'Vinstri samhálsslagæð', q: 'Þú ert í ósæðarboganum á leið upp í höfuð. Hvaða grein velur þú?', o: ['Vinstri samhálsslagæð', 'Vinstri neðanviðbeinsslagæð', 'Kransæð'], x: 'Boginn hefur þrjár greinar: höfuð- og armstofn, vinstri samhálsslagæð og vinstri neðanviðbeinsslagæð.', b: '381', p: bil(S.heili, 0.19, 0.66), rautt: true },
    { n: 'Innri hálsslagæð', q: 'Samhálsslagæðin klofnar. Hvor greinin nærir heilann?', o: ['Innri hálsslagæð', 'Ytri hálsslagæð'], x: 'Ytri greinin nærir einkum svæði utan höfuðkúpunnar.', b: '382', p: [...bil(S.heili, 0.65, 1), [0.3, 6.3, 0], [0.3, 6.9, 0.2]], rautt: true, haraed: 'Í háræðum heilans fara súrefni og glúkósi út en koltvísýringur inn.' },
    { n: 'Innri hálsbláæð', q: 'Hvaða bláæð tæmir heilann?', o: ['Innri hálsbláæð', 'Ytri hálsbláæð', 'Portæð'], x: 'Blóð úr heilanum safnast í stokka í heilahimnum og fer þaðan í innri hálsbláæðar.', b: '389', p: [[0.3, 6.9, 0.2], [0.3, 6.1, 0], ...bil(B.heili, 0, 0.6)], rautt: false },
    { n: 'Efri holæð', q: 'Hvaða stóra bláæð safnar blóði ofan þindar?', o: ['Efri holæð', 'Neðri holæð', 'Kransstokkur'], x: 'Efri holæð tekur við blóði frá svæðum ofan þindar, þó ekki úr lungnablöðrum.', b: '387', p: bil(B.heili, 0.55, 1), rautt: false }, ...heim] },
  { id: 'hond', n: 'Höndin', leggir: [osaed(hond, 0.09),
    { n: 'Vinstri neðanviðbeinsslagæð', q: 'Hvaða grein ósæðarbogans fer í vinstri handlegg?', o: ['Vinstri neðanviðbeinsslagæð', 'Vinstri samhálsslagæð', 'Höfuð- og armstofn'], x: 'Hægra megin kemur sams konar æð frá höfuð- og armstofni.', b: '381', p: bil(hond, 0.07, 0.4), rautt: true },
    { n: 'Holhandarslagæð', q: 'Hvað heitir æðin þegar hún kemur í holhöndina?', o: ['Holhandarslagæð', 'Upparmsslagæð', 'Sveifarslagæð'], x: 'Sama æðin skiptir um nafn eftir svæðum.', b: '381, 382', p: bil(hond, 0.38, 0.58), rautt: true },
    { n: 'Upparmsslagæð', q: 'Og í upphandleggnum?', o: ['Upparmsslagæð', 'Lærslagæð', 'Ölnarslagæð'], x: 'Hún klofnar við olnbogann í sveifarslagæð og ölnarslagæð.', b: '382, 383', p: bil(hond, 0.56, 1), rautt: true, haraed: 'Í háræðum handarinnar fara súrefni og næring út í vefinn.' },
    { n: 'Djúpar bláæðar handleggs', q: 'Hvernig liggja djúpar bláæðar í útlimum?', o: ['Oftast með slagæðum og heita eins', 'Aðeins undir húðinni', 'Aldrei nálægt slagæðum'], x: 'Yfirborðsbláæðar fylgja hins vegar ekki slagæðum. Þær eru notaðar við blóðtöku.', b: '387', p: bil(B.handv, 0, 0.68).map((q): P3 => [q[0] + 0.07, q[1], q[2] - 0.05]), rautt: false },
    { n: 'Efri holæð', q: 'Hvaða stóra bláæð safnar blóði ofan þindar?', o: ['Efri holæð', 'Neðri holæð', 'Portæð'], x: 'Neðanviðbeinsbláæð og innri hálsbláæð sameinast áður en blóðið kemur í efri holæð.', b: '389, 391', p: bil(B.handv, 0.66, 1), rautt: false }, ...heim] },
  { id: 'thornar', n: 'Smáþarmarnir', lif: ['smatharmar', 'lifur'], leggir: [osaed(S.tharmar, 0.15),
    { n: 'Kviðarósæð', q: 'Þú ert í ósæðarboganum og þarft niður í kvið. Hvert ferðu?', o: ['Niður brjóstósæð og kviðarósæð', 'Um vinstri neðanviðbeinsslagæð', 'Um neðri holæð'], x: 'Ósæðin heitir brjóstósæð ofan þindar og kviðarósæð neðan hennar.', b: '381', p: bil(S.tharmar, 0.13, 0.66), rautt: true },
    { n: 'Efri hengisslagæð', q: 'Hvaða grein nærir smáþarmana?', o: ['Efri hengisslagæð', 'Nýrnaslagæð', 'Lærslagæð'], x: 'Hún er ein af aðalgreinum kviðarósæðar.', b: '381', p: bil(S.tharmar, 0.64, 1), rautt: true, haraed: 'Í þörmunum skilar blóðið súrefni og tekur við næringu úr fæðunni.' },
    { n: 'Portæð', q: 'Hvert fer blóð frá þörmunum fyrst?', o: ['Til lifrar um portæð', 'Beint í neðri holæð', 'Til nýrna'], x: 'Lifrin vinnur úr næringunni áður en hún fer út í líkamann.', b: '396', p: L.port.tharmar, rautt: false },
    { n: 'Lifrarbláæð og neðri holæð', q: 'Hvaða leið fer blóðið úr lifrinni?', o: ['Um lifrarbláæð í neðri holæð', 'Um portæð til baka', 'Um lifrarslagæð'], x: 'Neðri holæð safnar blóði neðan þindar.', b: '387, 396', p: B.lifur, rautt: false }, ...heim] },
  { id: 'nyra', n: 'Nýrað', lif: ['nyru'], leggir: [osaed(S.nyrav, 0.17),
    { n: 'Kviðarósæð', q: 'Þú ert í ósæðarboganum. Hvert ferðu til að ná nýranu?', o: ['Niður brjóstósæð og kviðarósæð', 'Um portæð', 'Um vinstri samhálsslagæð'], x: 'Ósæðin heitir brjóstósæð ofan þindar og kviðarósæð neðan hennar.', b: '381', p: bil(S.nyrav, 0.15, 0.78), rautt: true },
    { n: 'Nýrnaslagæð', q: 'Hvaða æð greinist til nýrans?', o: ['Nýrnaslagæð', 'Efri hengisslagæð', 'Mjaðmarslagæð'], x: 'Nýrun fá mikið blóð því þau hreinsa það.', b: '381, 511', p: bil(S.nyrav, 0.75, 1), rautt: true, haraed: 'Í nýranu síast vökvi úr blóðinu. Nýrnafrumurnar nota líka súrefni.' },
    { n: 'Nýrnabláæð', q: 'Hvernig kemst blóðið úr nýranu?', o: ['Um nýrnabláæð í neðri holæð', 'Um portæð til lifrar', 'Um þvagleiðara'], x: 'Neðri holæð safnar blóði neðan þindar.', b: '387', p: B.nyrav, rautt: false }, ...heim] },
  { id: 'fotur', n: 'Fóturinn', leggir: [osaed(S.fotv, 0.045),
    { n: 'Kviðarósæð', q: 'Löng ferð niður. Hvert ferðu úr boganum?', o: ['Niður brjóstósæð og kviðarósæð', 'Um neðri holæð', 'Um samhálsslagæð'], x: 'Kviðarósæð klofnar við fjórða lendarlið í tvær mjaðmarslagæðar.', b: '381', p: bil(S.fotv, 0.04, 0.29), rautt: true },
    { n: 'Mjaðmarslagæð', q: 'Ósæðin klofnar í tvennt. Hvað heita greinarnar?', o: ['Mjaðmarslagæðar', 'Nýrnaslagæðar', 'Lærslagæðar'], x: 'Ytri mjaðmarslagæð heldur áfram niður í fótlegg.', b: '381, 384', p: bil(S.fotv, 0.28, 0.41), rautt: true },
    { n: 'Lærslagæð', q: 'Hvað heitir æðin í lærinu?', o: ['Lærslagæð', 'Upparmsslagæð', 'Sköflungsslagæð'], x: 'Ytri mjaðmarslagæð verður að lærslagæð við nárann.', b: '384, 385', p: bil(S.fotv, 0.4, 0.62), rautt: true },
    { n: 'Hnésbótarslagæð', q: 'Og aftan við hnéð?', o: ['Hnésbótarslagæð', 'Holhandarslagæð', 'Lærslagæð'], x: 'Hún klofnar í fremri og aftari sköflungsslagæð.', b: '384, 385', p: bil(S.fotv, 0.61, 0.75), rautt: true },
    { n: 'Sköflungsslagæð', q: 'Hvaða æðar bera blóðið síðasta spölinn?', o: ['Sköflungsslagæðar', 'Nýrnaslagæðar', 'Hálsslagæðar'], x: 'Hér er þrýstingurinn lægri en í ósæðinni.', b: '374, 385', p: bil(S.fotv, 0.74, 1), rautt: true, haraed: 'Í háræðum fótarins fer súrefni út og koltvísýringur inn.' },
    { n: 'Lærbláæð', q: 'Hvað ýtir blóðinu upp fótlegginn, gegn þyngdaraflinu?', o: ['Vöðvar sem kreista bláæðar með lokum', 'Hjartað eitt og sér', 'Bifhár í æðaveggnum'], x: 'Lokurnar hleypa blóðinu aðeins í átt að hjartanu.', b: '375', p: bil(B.fotv, 0, 0.62), rautt: false },
    { n: 'Neðri holæð', q: 'Hvaða stóra bláæð safnar blóði neðan þindar?', o: ['Neðri holæð', 'Efri holæð', 'Portæð'], x: 'Þegar þú andar að þér myndast sog í brjóstholinu sem hjálpar blóðinu upp.', b: '375, 387', p: [...bil(B.fotv, 0.6, 1), NH], rautt: false }, ...heim] },
]
AFANGAR.unshift({ id: 'hjarta', n: 'Hjartavöðvinn', lif: ['hjarta'], leggir: [
  { ...osaed(S.hjarta, 1), p: [LV, S.hjarta[0]] },
  { n: 'Kransæð', q: 'Hvaða æð nærir hjartað sjálft?', o: ['Kransæð', 'Lungnaslagæð', 'Portæð'], x: 'Kransæðarnar eru fyrstu greinar ósæðarinnar.', b: '356, 380', p: [S.hjarta[0], [0.35, 4, 0.5], [0.55, 3.7, 0.6], [0.6, 3.35, 0.6]], rautt: true, haraed: 'Hjartavöðvinn tekur súrefni úr háræðum sínum.' },
  { n: 'Kransstokkur', q: 'Hvar safnast blóð úr hjartavöðvanum?', o: ['Í kransstokk', 'Í efri holæð', 'Í lungnabláæð'], x: 'Kransstokkurinn liggur aftan á hjartanu og opnast í hægri gátt.', b: '387', p: [[0.6, 3.35, 0.6], [0.65, 3.5, 0.2], [0.3, 3.65, -0.02], [0, 3.7, 0.1]], rautt: false },
  { ...heim[0], p: [[0, 3.7, 0.1], HG, HH] }, ...heim.slice(1)] })

const HRADI = 1.7
export const ferill = (p: P3[]) => { const q = p.filter((a, i) => !i || Math.hypot(a[0] - p[i - 1][0], a[1] - p[i - 1][1], a[2] - p[i - 1][2]) > 0.01); const c = new THREE.CatmullRomCurve3(q.map((a) => new THREE.Vector3(...a)), false, 'centripetal'); c.arcLengthDivisions = 300; return c }
function korn() {
  const p = Array.from({ length: 13 }, (_, i) => { const r = i / 12; return new THREE.Vector2(r, 0.12 + 0.2 * mjuk(0.15, 0.7, r) - 0.32 * mjuk(0.75, 1, r) ** 2) })
  const g = new THREE.LatheGeometry([...p, ...[...p].reverse().map((q) => new THREE.Vector2(q.x, -q.y))], 40); g.computeVertexNormals(); return g
}
/** Blóðkornið, slóðin að baki því og myndavél sem eltir. */
export function Ferdalag({ a, i, ferd, onKomid }: { a: Afangi; i: number; ferd: boolean; onKomid: () => void }) {
  const cu = useMemo(() => a.leggir.map((l) => ferill(l.p)), [a]), kornid = useMemo(korn, [])
  const slod = useMemo(() => cu.map((c, k) => { const n = Math.max(20, Math.round(c.getLength() * 16)); const g = new THREE.TubeGeometry(c, n, 0.028, 8, false); return { g, n, m: new THREE.MeshStandardMaterial({ color: a.leggir[k].rautt ? '#ff4038' : '#4a86ff', emissive: a.leggir[k].rautt ? '#ff3028' : '#3a76ff', emissiveIntensity: 1.3 }) } }), [cu, a])
  const u = useRef(0), sid = useRef(''), g = useRef<THREE.Group>(null), hop = useRef<THREE.InstancedMesh>(null), buid = useRef(false)
  const controls = useThree((s) => s.controls) as CameraControls | null, { camera } = useThree()
  const w = useMemo(() => ({ p: new THREE.Vector3(), t: 0, o: new THREE.Object3D(), c: new THREE.Color(), rautt: new THREE.Color('#e02820'), blatt: new THREE.Color('#5a2f8a'), l: new THREE.Color('#e02820') }), [])
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e02820', roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, emissiveIntensity: 0.35 }), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), k = Math.min(i, cu.length - 1), key = a.id + i
    w.t += dt
    if (sid.current !== key) { sid.current = key; u.current = 0; buid.current = false }
    const c = cu[k], l = c.getLength()
    if (ferd && !buid.current) { u.current = Math.min(1, u.current + (dt * Math.max(HRADI, l / 4.5)) / l); if (u.current >= 1) { buid.current = true; onKomid() } }
    const x = ferd ? u.current : i >= cu.length ? 1 : 0
    c.getPointAt(x, w.p)
    slod.forEach((s, j) => { s.g.setDrawRange(0, j < k || i >= cu.length ? Infinity : j === k ? Math.floor(x * s.n) * 48 : 0) })
    // Liturinn breytist í háræðunum þegar leggnum lýkur.
    const nu = a.leggir[k], naest = a.leggir[k + 1]
    w.l.lerp((ferd && x > 0.93 && naest ? naest : nu).rautt ? w.rautt : w.blatt, Math.min(1, dt * 2.5)); m.color.copy(w.l); m.emissive.copy(w.l)
    const d = camera.position.distanceTo(w.p), st = Math.min(0.16, 0.0145 * d)
    if (g.current) { g.current.position.copy(w.p); g.current.rotation.set(w.t * 0.9, w.t * 0.5, 0.4); g.current.scale.setScalar(st) }
    if (hop.current) {
      for (let j = 0; j < 14; j++) { const y = x - ((j + 1) * 0.085 * (0.6 + slembi(j) * 0.8)) / l; if (y < 0) w.o.scale.setScalar(0); else { c.getPointAt(y, w.o.position); w.o.position.x += (slembi(j, 1) - 0.5) * 0.06; w.o.position.y += (slembi(j, 2) - 0.5) * 0.06; w.o.rotation.set(w.t + j, j * 2, w.t * 0.6); w.o.scale.setScalar(st * 0.45) } w.o.updateMatrix(); hop.current.setMatrixAt(j, w.o.matrix) }
      hop.current.instanceMatrix.needsUpdate = true
    }
    if (controls) { void controls.moveTo(w.p.x, w.p.y, w.p.z, true); if (ferd && x < 0.05) void controls.dollyTo(Math.min(15, Math.max(4.6, 3.6 + l * 1.7)), true) }
  })
  const s: KroppStada = useMemo(() => ({ birta: (n) => (a.lif?.includes(n) ? 0.6 : n === 'hjarta' ? 0.45 : n === 'berkjur' ? 0.12 : 0.05), valid: [], merki: false, aed: (n) => [n.startsWith('lungna') ? 0.3 : 0.22, 0.15], hud: 0.9 }), [a])
  return (
    <>
      <Kroppur s={s} />
      {slod.map((x, j) => <mesh key={a.id + j} geometry={x.g} material={x.m} raycast={() => null} />)}
      <group ref={g}><mesh geometry={kornid} material={m} /></group>
      <instancedMesh ref={hop} args={[kornid, m, 14]} frustumCulled={false} raycast={() => null} />
      <Fylgir f={() => w.p} texti={ferd || i >= cu.length ? a.leggir[Math.min(i, cu.length - 1)].n : 'Þú'} />
    </>
  )
}
function Fylgir({ f, texti }: { f: () => THREE.Vector3; texti: string }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => { g.current?.position.copy(f()) })
  return <group ref={g}><Merki position={[0, 0, 0]} hlid={26} texti={texti} flokkur="fremst" /></group>
}
