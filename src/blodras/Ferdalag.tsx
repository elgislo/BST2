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
const osaed = (p: P3[], til: number, x = 'Vinstra hvolf þrýstir blóðinu upp í risósæð og þaðan í ósæðarbogann. Allar slagæðar meginhringrásar greinast frá ósæðinni.'): Leggur => ({ n: 'Ósæð', q: 'Þú ert í vinstra hvolfi. Hvaða leið er út?', o: ['Ósæð', 'Lungnaslagæð', 'Efri holæð'], x, b: 'Gr 210, 215', p: [LV, ...bil(p, 0, til)], rautt: true })
const heim: Leggur[] = [
  { n: 'Hægri gátt', q: 'Hvar kemur blóðið inn í hjartað?', o: ['Í hægri gátt', 'Í vinstri gátt', 'Í hægra hvolf'], x: 'Hér sameinast allar heimleiðir: efri holæð að ofan, neðri holæð að neðan og kransstokkurinn úr hjartavöðvanum sjálfum.', b: 'Gr 191, 210', p: [[-0.16, 4.26, 0.33], HG, HH], rautt: false },
  { n: 'Lungnaslagæð', q: 'Þú ert í hægra hvolfi. Hvert núna?', o: ['Lungnaslagæð', 'Ósæð', 'Lungnabláæð'], x: 'Hægra hvolf dælir súrefnissnauðu blóði í lungnastofnæðina, sem klofnar í hægri og vinstri lungnaslagæð. Hér þarf mun lægri þrýsting en í meginhringrásinni.', b: 'Gu 158; Gr 210', p: [HH, ...L.lungut.v], rautt: false, haraed: 'Í háræðum lungnanna fer koltvísýringur út í lungnablöðrurnar og nýtt súrefni inn í blóðið.' },
  { n: 'Lungnabláæð', q: 'Blóðið er aftur orðið súrefnisríkt. Hvaða æð flytur það heim?', o: ['Lungnabláæð', 'Lungnaslagæð', 'Efri holæð'], x: 'Súrefnisríka blóðið kemur úr lungunum um fjórar lungnabláæðar, tvær frá hvoru lunga, og tæmist í vinstri gátt.', b: 'Gr 210', p: [L.lungut.v.at(-1)!, ...L.lunginn.v, VG], rautt: true },
  { n: 'Vinstra hvolf', q: 'Þú ert í vinstri gátt á leið niður. Hvaða loka opnast?', o: ['Míturloka', 'Þríblöðkuloka', 'Ósæðarloka'], x: 'Þegar vinstra hvolf slaknar opnast míturlokan og blóðið streymir niður. Nú er hringnum lokað og næsta ferð hefst.', b: 'Gu 106; Gr 194', p: [VG, [0.3, 3.7, 0.25], LV], rautt: true },
]
const S = L.slag, B = L.blaa, hond: P3[] = [[0.24, 4, 0.26], [0.14, 4.35, 0.28], [0.2, 4.45, 0], [0.4, 4.75, 0], ...[...B.handv].reverse().slice(5)]
const NH: P3 = B.fotv.at(-1)!
export const AFANGAR: Afangi[] = [
  { id: 'heili', n: 'Heilinn', lif: ['heili'], leggir: [osaed(S.heili, 0.2),
    { n: 'Vinstri samhálsslagæð', q: 'Þú ert í ósæðarboganum á leið upp í höfuð. Hvaða grein velur þú?', o: ['Vinstri samhálsslagæð', 'Vinstri neðanviðbeinsslagæð', 'Kransæð'], x: 'Þrjár stórar greinar ganga upp úr boganum: fyrst höfuð- og armstofn, svo vinstri samhálsslagæð sem þú ferð eftir núna, og loks vinstri neðanviðbeinsslagæð.', b: 'Gr 215, 216', p: bil(S.heili, 0.19, 0.66), rautt: true },
    { n: 'Innri hálsslagæð', q: 'Samhálsslagæðin klofnar. Hvor greinin nærir heilann?', o: ['Innri hálsslagæð', 'Ytri hálsslagæð'], x: 'Á hálsinum klofnar samhálsslagæðin. Ytri greinin sér um andlit og háls, en innri hálsslagæðin gefur engar greinar á hálsinum og fer beint inn í höfuðkúpuna til heilans.', b: 'Gr 848, 882', p: [...bil(S.heili, 0.65, 1), [0.3, 6.3, 0], [0.3, 6.9, 0.2]], rautt: true, haraed: 'Í háræðum heilans eru þétt tengi milli frumna. Súrefni, vatn og glúkósi komast út en stærri efni haldast inni.' },
    { n: 'Innri hálsbláæð', q: 'Hvaða bláæð tæmir heilann?', o: ['Innri hálsbláæð', 'Ytri hálsbláæð', 'Portæð'], x: 'Úr heilanum safnast blóðið í bláæðastokka í hörðu heilahimnunni og tæmist þaðan út úr kúpunni niður í innri hálsbláæð.', b: 'Gr 886', p: [[0.3, 6.9, 0.2], [0.3, 6.1, 0], ...bil(B.heili, 0, 0.6)], rautt: false },
    { n: 'Efri holæð', q: 'Hvaða stóra bláæð safnar blóði ofan þindar?', o: ['Efri holæð', 'Neðri holæð', 'Kransstokkur'], x: 'Innri hálsbláæð og neðanviðbeinsbláæð renna saman í höfuð- og armbláæð, og báðar sameinast í efri holæð á leið niður í hægri gátt.', b: 'Gr 213, 215', p: bil(B.heili, 0.55, 1), rautt: false }, ...heim] },
  { id: 'hond', n: 'Höndin', leggir: [osaed(hond, 0.09),
    { n: 'Vinstri neðanviðbeinsslagæð', q: 'Hvaða grein ósæðarbogans fer í vinstri handlegg?', o: ['Vinstri neðanviðbeinsslagæð', 'Vinstri samhálsslagæð', 'Höfuð- og armstofn'], x: 'Hún er þriðja grein ósæðarbogans og færir vinstri handlegg blóð. Hægra megin kemur sams konar æð úr höfuð- og armstofni.', b: 'Gr 216', p: bil(hond, 0.07, 0.4), rautt: true },
    { n: 'Holhandarslagæð', q: 'Hvað heitir æðin þegar hún kemur í holhöndina?', o: ['Holhandarslagæð', 'Upparmsslagæð', 'Sveifarslagæð'], x: 'Sama æðin fær nýtt nafn við hvert landamerki: þegar neðanviðbeinsslagæð fer fram yfir ytri brún fyrsta rifbeins heitir hún holhandarslagæð.', b: 'Gr 733', p: bil(hond, 0.38, 0.58), rautt: true },
    { n: 'Upparmsslagæð', q: 'Og í upphandleggnum?', o: ['Upparmsslagæð', 'Lærslagæð', 'Ölnarslagæð'], x: 'Við neðri brún sívala axlarvöðvans tekur upparmsslagæðin við. Hún liggur niður handlegginn og klofnar rétt neðan olnboga í sveifarslagæð og ölnarslagæð.', b: 'Gr 730, 756', p: bil(hond, 0.56, 1), rautt: true, haraed: 'Í háræðum handarinnar skilar blóðið súrefni og næringu og tekur við koltvísýringi.' },
    { n: 'Djúpar bláæðar handleggs', q: 'Hvernig liggja djúpar bláæðar í útlimum?', o: ['Oftast með slagæðum og heita eins', 'Aðeins undir húðinni', 'Aldrei nálægt slagæðum'], x: 'Djúpar bláæðar fylgja slagæðunum til baka og renna í holhandarbláæðina. Yfirborðsbláæðar liggja hins vegar undir húðinni og eru oft notaðar þegar ná þarf í bláæð.', b: 'Gr 27, 736', p: bil(B.handv, 0, 0.68).map((q): P3 => [q[0] + 0.07, q[1], q[2] - 0.05]), rautt: false },
    { n: 'Efri holæð', q: 'Hvaða stóra bláæð safnar blóði ofan þindar?', o: ['Efri holæð', 'Neðri holæð', 'Portæð'], x: 'Holhandarbláæðin verður að neðanviðbeinsbláæð, sameinast innri hálsbláæð í höfuð- og armbláæð og rennur svo í efri holæð.', b: 'Gr 213, 736', p: bil(B.handv, 0.66, 1), rautt: false }, ...heim] },
  { id: 'thornar', n: 'Smáþarmarnir', lif: ['smatharmar', 'lifur'], leggir: [osaed(S.tharmar, 0.15),
    { n: 'Kviðarósæð', q: 'Þú ert í ósæðarboganum og þarft niður í kvið. Hvert ferðu?', o: ['Niður brjóstósæð og kviðarósæð', 'Um vinstri neðanviðbeinsslagæð', 'Um neðri holæð'], x: 'Úr boganum liggur brjóstósæð niður bakið. Um leið og hún fer gegnum þindina tekur kviðarósæðin við.', b: 'Gr 215, 387', p: bil(S.tharmar, 0.13, 0.66), rautt: true },
    { n: 'Efri hengisslagæð', q: 'Hvaða grein nærir smáþarmana?', o: ['Efri hengisslagæð', 'Nýrnaslagæð', 'Lærslagæð'], x: 'Hún gengur fram úr kviðarósæðinni rétt neðan kviðarstofnsins og greinist í fjölda æða út í smáþarmana.', b: 'Gr 314, 315, 388', p: bil(S.tharmar, 0.64, 1), rautt: true, haraed: 'Í háræðum þarmanna skilar blóðið súrefni og hleður upp sykrum og amínósýrum úr fæðunni.' },
    { n: 'Portæð', q: 'Hvert fer blóð frá þörmunum fyrst?', o: ['Til lifrar um portæð', 'Beint í neðri holæð', 'Til nýrna'], x: 'Efri hengisbláæð og miltisbláæð sameinast aftan við brisið í portæðina. Hún fer með næringarríkt blóðið beint í gegnum lifrina áður en það kemst í meginhringrásina.', b: 'Gr 354, 355', p: L.port.tharmar, rautt: false },
    { n: 'Lifrarbláæð og neðri holæð', q: 'Hvaða leið fer blóðið úr lifrinni?', o: ['Um lifrarbláæð í neðri holæð', 'Um portæð til baka', 'Um lifrarslagæð'], x: 'Eftir að lifrin hefur unnið úr næringunni safnast blóðið í lifrarbláæðar, sem opnast beint í neðri holæð rétt undir þindinni.', b: 'Gr 354, 390, 391', p: B.lifur, rautt: false }, ...heim] },
  { id: 'nyra', n: 'Nýrað', lif: ['nyru'], leggir: [osaed(S.nyrav, 0.17),
    { n: 'Kviðarósæð', q: 'Þú ert í ósæðarboganum. Hvert ferðu til að ná nýranu?', o: ['Niður brjóstósæð og kviðarósæð', 'Um portæð', 'Um vinstri samhálsslagæð'], x: 'Þú ferð niður brjóstósæð og gegnum þindina niður í kviðarósæð, sem liggur framan við hryggsúluna.', b: 'Gr 215, 387', p: bil(S.nyrav, 0.15, 0.78), rautt: true },
    { n: 'Nýrnaslagæð', q: 'Hvaða æð greinist til nýrans?', o: ['Nýrnaslagæð', 'Efri hengisslagæð', 'Mjaðmarslagæð'], x: 'Nýrnaslagæðarnar ganga út til hliðanna frá kviðarósæðinni rétt neðan við efri hengisslagæð. Nýrun fá margfalt meira blóð en efnaskipti þeirra þurfa, því hlutverk þeirra er að sía það.', b: 'Gu 157; Gr 378, 388', p: bil(S.nyrav, 0.75, 1), rautt: true, haraed: 'Í nýranu síast vökvi úr blóðinu í æðahnoðrunum og nýrnafrumurnar taka um leið til sín súrefni.' },
    { n: 'Nýrnabláæð', q: 'Hvernig kemst blóðið úr nýranu?', o: ['Um nýrnabláæð í neðri holæð', 'Um portæð til lifrar', 'Um þvagleiðara'], x: 'Nýrnabláæðin fer beint út úr nýrnahliðinu og tæmist í neðri holæð, sem ber allt blóð neðan þindar heim í hægri gátt.', b: 'Gr 378, 390, 391', p: B.nyrav, rautt: false }, ...heim] },
  { id: 'fotur', n: 'Fóturinn', leggir: [osaed(S.fotv, 0.045),
    { n: 'Kviðarósæð', q: 'Löng ferð niður. Hvert ferðu úr boganum?', o: ['Niður brjóstósæð og kviðarósæð', 'Um neðri holæð', 'Um samhálsslagæð'], x: 'Þú ferð alla leið niður brjóst- og kviðarósæð. Við fjórða lendarlið endar kviðarósæðin og klofnar í tvær mjaðmarslagæðar.', b: 'Gr 387, 388', p: bil(S.fotv, 0.04, 0.29), rautt: true },
    { n: 'Mjaðmarslagæð', q: 'Ósæðin klofnar í tvennt. Hvað heita greinarnar?', o: ['Mjaðmarslagæðar', 'Nýrnaslagæðar', 'Lærslagæðar'], x: 'Sameiginlega mjaðmarslagæðin skiptist í innri grein til mjaðmagrindar og ytri mjaðmarslagæð sem heldur áfram í átt að náranum.', b: 'Gr 387, 566, 567', p: bil(S.fotv, 0.28, 0.41), rautt: true },
    { n: 'Lærslagæð', q: 'Hvað heitir æðin í lærinu?', o: ['Lærslagæð', 'Upparmsslagæð', 'Sköflungsslagæð'], x: 'Um leið og ytri mjaðmarslagæðin fer undir nárabandið skiptir hún um nafn og verður að lærslagæð, sem færir nær öllum fótleggnum blóð.', b: 'Gr 566', p: bil(S.fotv, 0.4, 0.62), rautt: true },
    { n: 'Hnésbótarslagæð', q: 'Og aftan við hnéð?', o: ['Hnésbótarslagæð', 'Holhandarslagæð', 'Lærslagæð'], x: 'Lærslagæðin verður að hnésbótarslagæð aftan við hnéð. Hún fer niður á milli kálfavöðvanna og klofnar þar í fremri og aftari sköflungsslagæð.', b: 'Gr 626', p: bil(S.fotv, 0.61, 0.75), rautt: true },
    { n: 'Sköflungsslagæð', q: 'Hvaða æðar bera blóðið síðasta spölinn?', o: ['Sköflungsslagæðar', 'Nýrnaslagæðar', 'Hálsslagæðar'], x: 'Fremri sköflungsslagæðin fer fram yfir ristina en sú aftari niður í ilina. Þrýstingurinn og púlsbylgjan hafa nú dofnað verulega frá því í ósæðinni.', b: 'Gu 170; Gr 626', p: bil(S.fotv, 0.74, 1), rautt: true, haraed: 'Í háræðum fótarins skilar blóðið súrefni út í vefinn og tekur við koltvísýringi.' },
    { n: 'Lærbláæð', q: 'Hvað ýtir blóðinu upp fótlegginn, gegn þyngdaraflinu?', o: ['Vöðvar sem kreista bláæðar með lokum', 'Hjartað eitt og sér', 'Bifhár í æðaveggnum'], x: 'Þegar þú stendur kyrr hleðst um 90 mmHg þyngdarþrýstingur í bláæðar fótanna. Hreyfing kálfavöðvanna kreistir bláæðarnar og einstefnulokur tryggja að blóðið fari bara upp á við.', b: 'Gu 173; Gr 568, 569', p: bil(B.fotv, 0, 0.62), rautt: false },
    { n: 'Neðri holæð', q: 'Hvaða stóra bláæð safnar blóði neðan þindar?', o: ['Neðri holæð', 'Efri holæð', 'Portæð'], x: 'Lærbláæðin verður að mjaðmarbláæð og sameinast hinni við fimmta lendarlið í neðri holæð. Neikvæður þrýstingur í brjóstholinu hjálpar blóðinu síðasta spölinn upp í hægri gátt.', b: 'Gu 172; Gr 390, 568; 375', p: [...bil(B.fotv, 0.6, 1), NH], rautt: false }, ...heim] },
]
AFANGAR.unshift({ id: 'hjarta', n: 'Hjartavöðvinn', lif: ['hjarta'], leggir: [
  { ...osaed(S.hjarta, 1), p: [LV, S.hjarta[0]] },
  { n: 'Kransæð', q: 'Hvaða æð nærir hjartað sjálft?', o: ['Kransæð', 'Lungnaslagæð', 'Portæð'], x: 'Rétt ofan við ósæðarlokuna ganga kransæðarnar tvær út úr risósæðinni. Þær eru fyrstu greinarnar og næra sjálfan hjartavöðvann.', b: 'Gr 196, 210', p: [S.hjarta[0], [0.35, 4, 0.5], [0.55, 3.7, 0.6], [0.6, 3.35, 0.6]], rautt: true, haraed: 'Hjartavöðvinn tekur súrefni úr háræðum kransæðanna, ekki úr blóðinu inni í hólfunum.' },
  { n: 'Kransstokkur', q: 'Hvar safnast blóð úr hjartavöðvanum?', o: ['Í kransstokk', 'Í efri holæð', 'Í lungnabláæð'], x: 'Flestar hjartabláæðarnar tæmast í kransstokkinn aftan á hjartanu, og hann skilar um þremur fjórðu af blóði hjartavöðvans beint í hægri gátt.', b: 'Gu 246; Gr 198', p: [[0.6, 3.35, 0.6], [0.65, 3.5, 0.2], [0.3, 3.65, -0.02], [0, 3.7, 0.1]], rautt: false },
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
