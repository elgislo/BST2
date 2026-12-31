import { Suspense, useMemo, useRef, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { HORN, MJO, Nefsnid } from './Likon'
import { Lyktarvefur, nyBod, type Bod, type Skemmd } from './Lyktarvefur'
import { hlutur } from './Skeljar'
import { nyrAstand, Thver, THVERHORN, tstadur, type Astand } from './Thver'

type Syn = 'blod' | 'skakkt' | 'separ' | 'lykt'
const SYNIR: [Syn, string][] = [['blod', 'Blóðnasir'], ['skakkt', 'Skakkt miðsnesi'], ['separ', 'Separ'], ['lykt', 'Lyktin hverfur']]

/* ---------- Blóðnasir ---------- */
/** Slagæðar á miðsnesinu, [z, y] í mm. Þær mætast allar fremst. */
const S = (z: number, y: number, x = 2.6): P3 => [x / 10, y / 10, z / 10], BLETT: [number, number] = [98, -18]
const STOFNAR: [string, string, P3, number, P3[][]][] = [
  ['Fremri sáldslagæð', '#ff6a5a', S(84, 5), 60, [[S(80, 13), S(84, 6), S(90, -3), S(95, -11), S(99, -16)], [S(84, 6), S(80, -1), S(82, -8)], [S(90, -3), S(98, -4), S(103, -11)]]],
  ['Sphenopalatine artery', '#ff8a4a', S(56, -9), -90, [[S(43, -3), S(52, -8), S(66, -11), S(82, -13), S(96, -18)], [S(52, -8), S(62, -2), S(74, 0), S(84, -6)], [S(66, -11), S(74, -18), S(86, -20), S(97, -20)]]],
  ['Greater palatine artery', '#ff5a7a', S(86, -27), 35, [[S(84, -30), S(88, -26), S(94, -22), S(98, -19)], [S(88, -26), S(96, -26), S(101, -21)]]],
  ['Superior labial artery', '#ff7aa0', S(104, -29), -140, [[S(101, -34), S(104, -28), S(103, -22), S(99, -18)], [S(104, -28), S(107, -23), S(104, -17)]]],
]
function Blodid({ klemmt }: { klemmt: boolean }) {
  const B = useMjukt(klemmt ? 0 : 1, 0.55), F = useMjukt(klemmt ? 1 : 0, 2.5), fing = useRef<THREE.Group>(null), taum = useRef<THREE.Mesh>(null), hud = useVef({ a: '#dcaa8e', b: '#bb7f66', tid: 1.4, hryf: 0.004, gljai: 0.3, gegn: 0.9 }), blod = useVef({ a: '#c01022', b: '#7a0614', tid: 2, hryf: 0.02, gljai: 1, gegn: 0.99 }), nogl = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0cfc0', roughness: 0.25, clearcoat: 1 }), [])
  const g = useMemo(() => ({ ae: STOFNAR.map(([, , , , l]) => mergeGeometries(l.map((p, i) => ror(p, i ? 0.045 : 0.07, 70, 12)))!), net: mergeGeometries(Array.from({ length: 22 }, (_, i) => { const a = slembi(i, 1) * 6.283, r = 6 * slembi(i, 2), b = a + 1.4, c = (z: number, y: number) => S(BLETT[0] + z, BLETT[1] + y, 2.7); return ror([c(Math.cos(a) * r, Math.sin(a) * r), c(Math.cos(a) * r * 0.4 + 1.5, Math.sin(b) * 2), c(Math.cos(b) * 5.5, Math.sin(b) * 5.5)], 0.022, 24, 8) }))!, taumur: (() => { const t = ror([S(98, -18, 2.8), S(100, -23, 2.8), S(104, -28, 2.4), S(107, -33, 1.6), S(107.4, -38, 1.2)], 0.17, 80, 18), P = t.attributes.position, c = new THREE.CatmullRomCurve3([S(98, -18, 2.8), S(100, -23, 2.8), S(104, -28, 2.4), S(107, -33, 1.6), S(107.4, -38, 1.2)].map((q) => new THREE.Vector3(...q)), false, 'centripetal'); for (let i = 0; i < P.count; i++) { const u = Math.floor(i / 19) / 80, m = c.getPointAt(u), k = (0.35 + 0.75 * Math.min(1, u * 2.4)) * (u > 0.93 ? Math.sqrt(Math.max(0, 1 - ((u - 0.93) / 0.07) ** 2)) : 1); P.setXYZ(i, m.x + (P.getX(i) - m.x) * k, m.y + (P.getY(i) - m.y) * k, m.z + (P.getZ(i) - m.z) * k) } t.computeVertexNormals(); return t })() }), [])
  useFrame(({ clock }) => { if (fing.current) { fing.current.visible = F.current > 0.02; fing.current.position.set(0.9 + 1.4 * (1 - F.current), -2.05, 14.9 + 2.4 * (1 - F.current)); fing.current.scale.setScalar(1 + 0.008 * Math.sin(clock.elapsedTime * 2)) } if (taum.current) { taum.current.visible = B.current > 0.03; taum.current.scale.set(1, 1, 1); blod.opacity = Math.min(1, B.current * 1.6) } })
  return <>
    {STOFNAR.map(([n, c, p, hl], i) => <group key={n}><Aed geo={g.ae[i]} litur="#d8323c" ljos={c} puls={klemmt ? 0.25 : 1} hradi={klemmt ? 0.25 : 0.9} />{(!MJO || i === 1) && <Merki position={p} hlid={hl} texti={n} flokkur="lina" />}</group>)}<Aed geo={g.net} litur="#e83a44" ljos="#ff6a6a" puls={klemmt ? 0.1 : 0.9} hradi={0.8} />
    {/* Taumur sem rennur fram úr nösinni og dropar neðan við hann */}
    <mesh ref={taum} geometry={g.taumur} material={blod} raycast={() => null} /><Agnir n={16} litur="#c01022" ljos={0.12} f={(i, t, o) => { if (slembi(i, 3) > B.current * 1.1 - 0.1) return false; const u = (slembi(i, 4) + t * 0.42) % 1, r = 0.1 + 0.05 * slembi(i, 6); o.position.set(0.12 + 0.12 * (slembi(i, 5) - 0.5), -3.75 - 2.6 * u * u, 10.72 + 0.12 * (slembi(i, 7) - 0.5)); o.scale.set(r * 0.85, r * (1 + 0.6 * u), r * 0.85).multiplyScalar(Math.min(1, u * 10, (1 - u) * 7)) }}><sphereGeometry args={[1, 22, 18]} /></Agnir>
    {/* Fingurinn sem klemmir mjúka hluta nefsins */}
    <group ref={fing}><mesh material={hud} rotation={[Math.PI / 2, 0, 0]} raycast={() => null} renderOrder={5}><capsuleGeometry args={[0.8, 9.4, 18, 36]} /></mesh><mesh material={nogl} position={[0.62, 0, -4.45]} scale={[0.24, 0.52, 0.72]} raycast={() => null} renderOrder={6}><sphereGeometry args={[1, 32, 22]} /></mesh></group>
    <Merki position={S(BLETT[0] + 2, BLETT[1])} hlid={-160} texti={klemmt ? 'Þrýst á æðarnar' : 'Hér blæðir oftast'} flokkur="lina fremst" />
  </>
}

/* ---------- Þversniðið ---------- */
function Stjorn({ A, skekkja, separ }: { A: React.RefObject<Astand>; skekkja: number; separ: number }) { useFrame((_, dt) => { const a = A.current!, k = Math.min(1, dt * 5); a.skekkja += (skekkja - a.skekkja) * k; a.separ += (separ - a.separ) * k; a.rodi += (separ * 0.8 - a.rodi) * k; const m = 0.3 + 0.35 * separ; a.th[0] += (m - a.th[0]) * k; a.th[1] += (m - a.th[1]) * k }); return null }

const HVERFUR: Record<'stifla' | 'veira' | 'slit', { n: string; h: string; x: ReactNode; s: ReactNode }> = {
  stifla: { n: 'Stífla', h: 'Loftið kemst ekki upp', x: <>Nemarnir eru heilir en lyktin nær aldrei til þeirra. Þetta gerist í kvefi, ofnæmi og þegar separ fylla nefið. <H b="Go 363, 364" /></>, s: <>Lyktin kemur oftast aftur þegar loftið kemst að. Yfirleitt hverfur hún ekki alveg því stíflan er sjaldan algjör. <H b="Go 364" /></> },
  veira: { n: 'Veira', h: 'Veiran skemmir slímhúðina', x: <>Kórónuveiran kemst helst inn í stoðfrumurnar því viðtakinn sem hún þarf er á þeim en fannst ekki á nemunum. Þegar stoðfrumurnar bila hætta nemarnir að virka. <H r={['klingen20']} /></>, s: <>Nýir nemar vaxa úr grunnfrumunum. Í rannsókn þar sem fólk þefaði af fjórum lyktum tvisvar á dag í 16 vikur batnaði fleirum en þeim sem æfðu ekki. <H b="281" r={['konst13', 'whitcroft23']} /></> },
  slit: { n: 'Höfuðhögg', h: 'Þræðirnir slitna í beininu', x: <>Þræðirnir eru örmjóir og liggja um þröng göt. Við högg á höfuðið geta þeir slitnað og þá berast engin boð upp. <H b="Go 364" /></>, s: <>Nýir nemar geta myndast en þræðir þeirra þurfa að komast aftur upp um götin. <H b="281; Gu 650" /></> },
}
export default function Bilun({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map(([k]) => k), 'blod')), [klemmt, setKl] = useState(false), [sk, setSk] = useState(0.8), [se, setSe] = useState(0.7), [hv, setHv] = useState<Exclude<Skemmd, null>>('stifla'), A = useRef<Astand>(nyrAstand()), B = useRef<Bod>(nyBod()), o = HVERFUR[hv]
  const maelar = <Maelar merki={[['Hægri nös', '#7fc8ff'], ['Vinstri nös', '#7fc8ff']]} f={() => { const a = A.current, h = hlutur(a); return syn === 'skakkt' ? [[h, `${Math.round(h * 100)}% loftsins`], [1 - h, `${100 - Math.round(h * 100)}% loftsins`]] : a.op.map((x) => [x * 1.3, x > 0.5 ? 'opin' : x > 0.25 ? 'þröng' : 'næstum lokuð'] as [number, string]) }} />
  return <Leiksvid {...ramma} lykill={`${syn}${klemmt}${hv}`} blad={<><Takkar merki="Sýn" kostir={SYNIR} gildi={syn} velja={setSyn} />
    {syn === 'blod' && <><h2>{klemmt ? 'Þrýstingurinn stöðvar blóðið' : 'Fjórar slagæðar mætast á einum bletti'}</h2><p className="latina">Epistaxis</p><Mal>{klemmt ? <>Klemmdu saman mjúka hlutann, neðsta þriðjung nefsins, og haltu þétt í að minnsta kosti fimm mínútur. Ekki kíkja á meðan. <H r={['tunkel20']} /></> : <>Þær eru grunnt undir slímhúðinni fremst á miðsnesinu. Þurrt loft eða fingur í nefinu getur dugað til að þær rofni. <H b="Gr 1084; 452" /></>}</Mal>
      <div className="takkar"><button type="button" aria-pressed={klemmt} onClick={() => setKl(!klemmt)}>{klemmt ? 'Sleppa' : 'Klemma nefið'}</button></div>
      <Mal className="smatt">Um 60% fólks fá blóðnasir einhvern tímann en aðeins um 6% þeirra leita til læknis. Stöðvist blóðið ekki við þrýsting þarf að fá hjálp. <H r={['tunkel20']} /></Mal></>}
    {syn === 'skakkt' && <><h2>{sk < 0.12 ? 'Beint miðsnesi' : sk < 0.5 ? 'Algeng skekkja' : 'Önnur nösin þrengist'}</h2><p className="latina">Septal deviation</p><Mal>Miðsnesið er sjaldan alveg beint og flestir vita ekki af því. Mikil skekkja getur stíflað nefið öðrum megin. <H b="Gr 1077" r={['albogami22']} /></Mal>{maelar}<Sledi n="Skekkja" v={sk} set={setSk} gildi={`${Math.round(sk * 100)}%`} /><Mal className="smatt">Ef skekkjan truflar öndunina er hægt að rétta brjóskið og beinið í aðgerð. Hlutföllin eru reiknuð úr opinu í líkaninu. <H r={['albogami22']} /></Mal></>}
    {syn === 'separ' && <><h2>{se < 0.1 ? 'Opið undir miðju skelinni' : se < 0.6 ? 'Separ vaxa fram' : 'Separ fylla nefið'}</h2><p className="latina">Polypi nasi</p><Mal>Þetta eru mjúkar bungur af bólginni slímhúð, ekki æxli. Þær myndast við langvinna bólgu og geta stíflað nefið og lokað opunum úr skútunum. <H b="Ro 162, 512" r={['bachert24']} /></Mal>{maelar}<Sledi n="Stærð sepanna" v={se} set={setSe} gildi={`${Math.round(se * 100)}%`} /><Mal className="smatt">Lyktin dofnar oft um leið. Hjá barni með sepa þarf að athuga <a href="#/sjukdomar/slimseigja">slímseigjusjúkdóm</a>. <H b="Ro 226" r={['bachert24']} /></Mal></>}
    {syn === 'lykt' && <><Takkar merki="Orsök" kostir={(Object.keys(HVERFUR) as (keyof typeof HVERFUR)[]).map((k) => [k, HVERFUR[k].n] as [typeof k, string])} gildi={hv} velja={setHv} /><h2>{o.h}</h2><p className="latina">Anosmia</p><Mal>{o.x}</Mal><Mal className="smatt">{o.s}</Mal><Mal className="smatt">Lyktin dofnar líka með aldrinum. Lyktin var skert hjá um þriðjungi í rannsóknum þar sem meðalaldurinn var yfir 55 ár en hjá 8% þar sem hann var lægri. Tortora segir að um helmingur fólks yfir 65 ára finni verr lykt. <H b="283" r={['desiato21']} /></Mal></>}</>}>
    <Strigi key={syn} horn={syn === 'blod' ? { fra: MJO ? [30, 1, 8] : [19, 0.6, 9.5], a: [0, MJO ? -2 : -1.1, MJO ? 1 : 2.4] } : syn === 'lykt' ? { fra: MJO ? [0.5, -0.6, 33] : [2, -1.2, 25], a: [MJO ? 0 : 0.3, MJO ? -3 : 0.1, 0] } : THVERHORN} hlidrun={0.13} min={4} max={80} ljomi={0.24} lysing={SYNIR.find(([k]) => k === syn)![1]}><Suspense fallback={null}>
      {syn === 'blod' && <Nefsnid skil="slim"><Blodid klemmt={klemmt} /></Nefsnid>}
      {(syn === 'skakkt' || syn === 'separ') && <><Stjorn A={A} skekkja={syn === 'skakkt' ? sk : 0} separ={syn === 'separ' ? se : 0} /><Thver A={A} />
        {syn === 'skakkt' && <Merki position={tstadur(sk * 5, -9.5, 3)} hlid={70} texti="Miðsnesi" flokkur="lina fremst" />}{syn === 'separ' && se > 0.15 && <Merki position={tstadur(9, -5, 3)} hlid={50} texti="Separ" flokkur="lina fremst" />}
        <Merki position={tstadur(-7, -16, 3)} hlid={-150} texti="Neðsta nefskel" flokkur="lina" />{!MJO && <><Merki position={tstadur(27, -16, 0)} texti="Kinnhola" flokkur="daufur" /><Merki position={tstadur(-30, 10, 2)} texti="Auga" flokkur="daufur" /></>}</>}
      {syn === 'lykt' && <Lyktarvefur lykt="a" skemmd={hv} B={B} />}
    </Suspense></Strigi>
  </Leiksvid>
}
