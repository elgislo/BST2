import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import type { Hlutur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { Aed, GALLGERD, Hluti, LIFRARGERD, LITIR, MJO, ror, Sledi, Takkar, undirslod, useLifur, type Rammi } from './efni'

type Syn = 'yfirlit' | 'geirar' | 'blod' | 'thryst'
type Leik = 'geymir' | 'sviti' | 'klemma'
export const HLUTAR: (Hlutur & { l: string; p: P3; aftan?: boolean; g?: number[] })[] = [
  { id: 'haegra', n: 'Hægra blað', l: 'lobus hepatis dexter', g: [5, 6, 7, 8], p: [-1.5, 0.7, 2], x: 'Síar blóð, vinnur úr efnunum í því og býr til gall, eins og lifrin öll. Þetta er stærsta blaðið. Skorurnar fyrir gallblöðruna og holæðina skilja hægra og vinstra blað að.', b: 'Gu 837; Gr 331' },
  { id: 'vinstra', n: 'Vinstra blað', l: 'lobus hepatis sinister', g: [2, 3], p: [1.5, 0.75, 1.75], x: 'Vinnur sömu verk og hægra blaðið en er minna. Það teygir sig yfir miðlínu og neðra borðið snertir magann.', b: 'Gu 837; Gr 328, 330, 331' },
  { id: 'fernings', n: 'Ferningsblað', l: 'lobus quadratus', g: [4], p: [-0.1, -0.55, 1.3], aftan: true, x: 'Starfar með vinstra blaði þótt það sé talið til hins hægra. Það sést framan til á neðra borði, milli gallblöðrunnar og skorunnar fyrir sívalabandið.', b: 'Gr 331' },
  { id: 'rofu', n: 'Rófublað', l: 'lobus caudatus', g: [1], p: [0.15, 0.7, 0.05], aftan: true, x: 'Starfar óháð bæði hægra og vinstra blaði þótt það sé talið til hægra blaðs. Það er aftast á neðra borði, upp við holæðina.', b: 'Gr 331' },
  { id: 'sigd', n: 'Sigðband', l: 'lig. falciforme', p: [0.45, 1, 2.6], x: 'Festir lifrina við framvegg kviðarins og skiptir bilinu undir þindinni í hægri og vinstri hluta. Það er lífhimnublað.', b: 'Gr 328, 330' },
  { id: 'sivala', n: 'Sívalaband', l: 'lig. teres hepatis', p: [0.6, -1.1, 2.3], x: 'Tengir naflann við vinstri grein portæðarinnar. Bandið er leifar af naflabláæðinni úr fósturskeiði og markar vinstri brún ferningsblaðsins.', b: 'Gr 275, 331' },
  { id: 'hlid', n: 'Lifrarhlið', l: 'porta hepatis', p: [-0.1, -0.25, 0.85], aftan: true, x: 'Hér fara slagæðin og portæðin inn í lifrina og gallgangarnir út. Þetta eru dyrnar á lifrinni.', b: 'Gr 330' },
  { id: 'gallbladra', n: 'Gallblaðra', l: 'vesica biliaris', p: [-0.85, -1.35, 1.3], x: 'Tekur við galli frá lifrinni, þéttir það og geymir. Hún er perulaga poki í gróf milli hægra blaðs og ferningsblaðs. Botninn getur staðið niður undan lifrarbrúninni.', b: 'Gr 331, 332' },
  { id: 'holaed', n: 'Neðri holæð', l: 'v. cava inferior', p: [0, 1.2, -0.25], aftan: true, x: 'Tekur við blóðinu úr lifrarbláæðunum og flytur það til hægri gáttar hjartans. Hún liggur í gróf aftan á lifrinni.', b: 'Gr 275, 331; Gu 837' },
  { id: 'bera', n: 'Bera svæðið', l: 'area nuda', p: [-1.3, 0.9, -1.35], aftan: true, x: 'Hér liggur lifrin beint upp við þindina, án lífhimnu á milli. Þar tengjast líka æðar portæðarkerfisins og æðar sem tæmast í holæðarnar.', b: 'Gr 275, 331' },
]
/** Hlutur sést frá þeirri hlið sem horft er á. Hægra blað, vinstra blað og gallblaðra sjást frá báðum. */
export const synilegt = (h: { id: string; aftan?: boolean }, bak: boolean) => !!h.aftan === bak || ['gallbladra', 'haegra', 'vinstra'].includes(h.id)
const ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
const GLIT = ['', '#e6cf45', '#4f9bf0', '#3fcdbf', '#dd6fc6', '#f2914a', '#74c95e', '#9a76ec', '#ea5a5a']
const GEIRI: { n: string; x: string; b: string }[] = [{ n: '', x: '', b: '' },
  { n: 'Rófublaðið', x: 'Númer eitt er falið aftan á lifrinni, upp við holæðina. Það starfar óháð hinum.', b: 'Gr 331, 340' },
  { n: 'Vinstri, efri hluti', x: 'Efri hluti vinstra blaðsins, yst til vinstri.', b: 'Gr 340' },
  { n: 'Vinstri, neðri hluti', x: 'Neðri hluti vinstra blaðsins.', b: 'Gr 340' },
  { n: 'Milli blaðanna', x: 'Hér er ferningsblaðið á neðra borði. Þegar hægri helmingur lifrarinnar er skorinn burt verður þessi geiri eftir með þeim vinstri.', b: 'Gr 331, 340' },
  { n: 'Hægri, framan og neðan', x: 'Framan til og neðan til í hægra blaði, við gallblöðruna.', b: 'Gr 340' },
  { n: 'Hægri, aftan og neðan', x: 'Neðst og aftast í hægra blaði, niður undir hægra nýra.', b: 'Gr 330, 340' },
  { n: 'Hægri, aftan og ofan', x: 'Efst og aftast í hægra blaði, undir þindinni.', b: 'Gr 340' },
  { n: 'Hægri, framan og ofan', x: 'Hvelfingin framan til í hægra blaði, undir þindinni.', b: 'Gr 340' },
]
const MID: P3[] = [[0, 0, 0], [0.1, 0.65, 0.4], [1.6, 1.1, 1], [1.2, 0.3, 1.5], [0, 0.4, 1.5], [-1.3, -0.5, 1.4], [-1.5, -0.8, 0.1], [-1.3, 0.75, -0.3], [-1.2, 1.1, 0.9]]
export const DREIF: P3[] = [[0, 0, 0], [0.75, 1.75, -0.6], [1.5, 0.75, 0], [1.4, -0.45, 0.4], [0.35, 0, 0.6], [-0.75, -0.75, 0.6], [-1.75, -0.95, -0.6], [-1.75, 0.75, -0.6], [-0.7, 0.85, 0.5]]
const UTAN: P3[] = [[0, 0, 0], [0.1, 0.6, -0.6], [1.6, 1.55, 1], [1.3, 0, 2.3], [0, 0.6, 2.4], [-1.2, -0.5, 2.2], [-2.2, -1.2, 0.2], [-2.2, 0.9, -0.9], [-1.2, 1.8, 1]]
type Kerfi = 'port' | 'slag' | 'blaa' | 'gall'
const KERFI: [Kerfi, string][] = [['port', 'Portæð'], ['slag', 'Lifrarslagæð'], ['blaa', 'Lifrarbláæðar'], ['gall', 'Gallgangar']]
const KTEXTI: Record<Kerfi, { x: string; b: string; t: [string, string][] }> = {
  port: { x: 'Blóð frá maga, þörmum, brisi og milti. Það er næringarríkt en súrefnissnautt, því það er búið að fara í gegnum önnur líffæri. Samt er það um þrír fjórðu af öllu blóði sem lifrin fær.', b: 'Gu 838; Gr 354; Go 327', t: [['Rennsli', '1050 ml/mín'], ['Þrýstingur', 'um 9 mmHg']] },
  slag: { x: 'Súrefnisríkt blóð frá ósæðinni, um einn fjórði af rennslinu. Það nærir skilrúmin milli blaðkanna og blandast svo portæðarblóðinu í sínusunum.', b: 'Gu 837, 838', t: [['Rennsli', '300 ml/mín']] },
  blaa: { x: 'Blóðið úr báðum æðunum safnast hér saman og fer í holæðina. Þetta eru um 27% af því sem hjartað dælir í hvíld.', b: 'Gu 838', t: [['Rennsli', '1350 ml/mín'], ['Þrýstingur', 'nálægt 0 mmHg']] },
  gall: { x: 'Gallið rennur öfugt við blóðið, út frá lifrarfrumunum. Það fer í sífellt stærri ganga, að gallblöðrunni og skeifugörninni.', b: 'Gu 783, 837', t: [['Gall', '600 til 1000 ml/dag']] },
}

/* ---------- Líffærið, geirarnir og blóðrásin ---------- */
const thenja = (g: THREE.BufferGeometry, k: number) => { const n = g.clone(), p = n.attributes.position, v = n.attributes.normal; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) + v.getX(i) * k, p.getY(i) + v.getY(i) * k, p.getZ(i) + v.getZ(i) * k); return n }
const NIU = [0, 1, 2, 3, 4, 5, 6, 7, 8], ATTA = NIU.slice(1), BAND = { a: '#f0dcc4', b: '#cfa98c', tid: 6, hryf: 0.01 }
export function Lifrin({ syn, valid, onVelja, geiri = 0, onGeiri = () => {}, sundur = 0, kerfi = 'port' }: { syn: Syn; valid: string | null; onVelja: (id: string) => void; geiri?: number; onGeiri?: (g: number) => void; sundur?: number; kerfi?: Kerfi }) {
  const g = useLifur(), yf = syn === 'yfirlit', ge = syn === 'geirar', bl = syn === 'blod', th = useMemo(() => NIU.map((k) => (k ? thenja(g[`g${k}`], 0.016) : null)), [g])
  const lystir = yf ? HLUTAR.find((h) => h.id === valid)?.g ?? [] : [], l = sundur
  const faersla = (k: number): P3 => ge ? [DREIF[k][0] * l, DREIF[k][1] * l, DREIF[k][2] * l] : [0, 0, 0]
  const aed = (k: Kerfi, i: number) => bl ? (kerfi === k ? 1 : 0.16) : ge ? (i === 0 && geiri ? 0.3 : 0) : i === 0 ? 1 : 0
  const lina = (k: Kerfi) => `lina ${kerfi === k ? 'fremst' : 'daufur'}`
  return <group>
    <Hluti geo={g.heil} gerd={LIFRARGERD} birta={yf ? 1 : bl ? 0.1 : 0} rod={bl ? 6 : 1} />
    {/* Í yfirlitinu eru geirarnir ósýnilegir smellifletir sem lýsast upp. */}
    {ATTA.map((k) => <Hluti key={k} geo={ge ? g[`g${k}`] : th[k]!} gerd={{ ...LIFRARGERD, blodrur: 0, gljai: ge ? 0.5 : 0.1 }} litur={ge ? GLIT[k] : '#ffb27a'} birta={ge ? (geiri ? (geiri === k ? 0.34 : 0.07) : 1) : lystir.includes(k) ? 0.34 : 0} rod={ge && geiri ? 5 : 2} valid={ge ? geiri === k : lystir.includes(k)} stad={faersla(k)}
      onVelja={ge ? () => onGeiri(geiri === k ? 0 : k) : yf ? () => onVelja(HLUTAR.find((h) => h.g?.includes(k))!.id) : undefined}>
      {ge && geiri === k && (['p', 's', 'r'] as const).map((n) => <Aed key={n} geo={g[`${n}${k}`]} litur={n === 'p' ? LITIR.port : n === 's' ? LITIR.slag : LITIR.gall} att={n === 'r' ? -1 : 1} />)}
    </Hluti>)}
    {yf && valid === 'bera' && <BeraSvaedid />}
    {NIU.filter((i) => bl || i === 0).map((i) => <group key={i}>
      <Aed geo={g[`p${i}`]} litur={LITIR.port} birta={aed('port', i)} puls={bl && kerfi !== 'port' ? 0.1 : 0.7} />
      <Aed geo={g[`s${i}`]} litur={LITIR.slag} birta={aed('slag', i)} puls={bl && kerfi !== 'slag' ? 0.1 : 0.8} hradi={1.7} />
      <Aed geo={g[`r${i}`]} litur={LITIR.gall} birta={aed('gall', i)} puls={bl && kerfi !== 'gall' ? 0.1 : 0.6} hradi={0.45} att={-1} />
    </group>)}
    <Aed geo={g.lifrarblaaedar} litur={LITIR.blaaed} birta={bl ? aed('blaa', 1) : 0} puls={bl && kerfi !== 'blaa' ? 0.1 : 0.7} att={-1} />
    <Aed geo={g.holaed} litur={LITIR.blaaed} birta={yf ? 1 : bl ? (kerfi === 'blaa' ? 1 : 0.3) : geiri ? 0.12 : 0.5} puls={yf ? (valid === 'holaed' ? 0.8 : 0.15) : 0.5} onVelja={yf ? () => onVelja('holaed') : undefined} />
    <Hluti geo={g.gallbladra} gerd={GALLGERD} birta={yf ? 1 : bl ? (kerfi === 'gall' ? 0.9 : 0.15) : geiri ? 0.08 : 0.9} valid={valid === 'gallbladra'} onVelja={yf ? () => onVelja('gallbladra') : undefined} />
    <Hluti geo={g.sigdband} gerd={{ ...BAND, tvihlida: true }} birta={yf ? 0.94 : 0} valid={valid === 'sigd'} onVelja={yf ? () => onVelja('sigd') : undefined} />
    <Hluti geo={g.ringband} gerd={BAND} birta={yf ? 1 : 0} valid={valid === 'sivala'} onVelja={yf ? () => onVelja('sivala') : undefined} />
    {ge && ATTA.filter((k) => !geiri || k === geiri).map((k) => { const f = faersla(k); return <Merki key={k} position={[UTAN[k][0] + f[0], UTAN[k][1] + f[1], UTAN[k][2] + f[2]]} texti={ROM[k]} flokkur={k === geiri ? 'fremst' : ''} onSmell={() => onGeiri(geiri === k ? 0 : k)} /> })}
    {bl && <><Merki position={[-0.35, -1.05, 1]} hlid={60} texti="Portæð inn" flokkur={lina('port')} /><Merki position={[0.5, -0.72, 1.1]} hlid={90} texti="Lifrarslagæð inn" flokkur={lina('slag')} /><Merki position={[0, 2.4, -0.2]} hlid={70} texti="Holæð, til hjartans" flokkur={lina('blaa')} /><Merki position={[-0.6, -1.9, 0.9]} hlid={-70} texti="Gallrás, út í skeifugörn" flokkur={lina('gall')} /></>}
  </group>
}
/** Staðir nafnanna þegar horft er aftan og neðan frá. Aðrir hlutir nota `p` úr HLUTAR. */
const AFTAN: Record<string, P3> = { haegra: [-1.6, -0.9, -0.6], vinstra: [1.6, 0.6, 0.4], gallbladra: [-0.8, -1.05, 1.3], rofu: [0.45, 0.5, -0.1], fernings: [0.4, -0.2, 0.85], hlid: [-0.33, -0.2, 0.85] }
/** Nöfnin á hlutunum þeim megin sem horft er á. Með `spurt` sést aðeins hlutinn sem spurt er um, með spurningarmerki þar til búið er að svara.
 * Í síma sést aðeins valda nafnið. */
export function Nafnasyn({ valid, aftan, onSmell, spurt }: { valid: string; aftan: boolean; onSmell?: (id: string) => void; spurt?: 'nafn' | 'svar' }) {
  const adeins = MJO || !!spurt
  return <Nofn listi={HLUTAR.filter((h) => h.id === valid || (!adeins && synilegt(h, aftan))).map((h) => ({ id: h.id, p: (aftan && AFTAN[h.id]) || h.p, texti: spurt === 'nafn' ? '?' : h.n, bent: h.id === valid }))} onSmell={onSmell ?? (() => {})} />
}
function BeraSvaedid() { const m = useMemo(() => glerefni('#ffd07a', 1.4), []); return <mesh position={[-1.2, 0.95, -1.05]} rotation={[0, 0.2, 0]} scale={[0.95, 0.72, 0.35]} material={m} raycast={() => null} renderOrder={7}><sphereGeometry args={[1, 40, 28]} /></mesh> }

/* ---------- Blóðgeymirinn og svitnandi lifur ---------- */
/** Þrepin þrjú í Lifrin svitnar: undir 3, 3 til 7 og 8 og yfir. */
const SVITI = [
  { h: 'Blóðið rennur óhindrað til hjartans', x: 'Hjartað tekur við blóðinu úr holæðinni jafnóðum og það safnast ekki fyrir í lifrinni. Þess vegna er þrýstingurinn í lifrarbláæðunum nálægt núlli. Samt myndast hér um helmingur af öllum vessa líkamans í hvíld, því götin í sínusunum hleypa próteinum út.', b: 'Gu 172, 838' },
  { h: 'Blóðið safnast fyrir', x: 'Nú hefur hjartað ekki undan, til dæmis í hjartabilun. Blóðið safnast fyrir í bláæðunum fyrir framan það og þrýstingurinn nær alla leið inn í lifrina. Hækkun um aðeins 3 til 7 mmHg nægir til að mikill vökvi leki út í vessann og út um hýðið.', b: 'Gu 172, 298, 838' },
  { h: 'Lifrin svitnar', x: 'Við 10 til 15 mmHg í holæðinni eykst vessaflæðið allt að tuttugufalt. Vökvinn vætlar af yfirborðinu beint út í kviðarholið og kviðurinn þenst út. Í alvarlegum tilfellum safnast þar 20 lítrar eða meira.', b: 'Gu 300, 838; Ro 609' },
]
function Geymir({ blod, sviti }: { blod: number; sviti: number }) {
  const g = useLifur(), r = useRef<THREE.Group>(null), sk = useRef(1), pollur = useRef<THREE.Mesh>(null), v = useMemo(() => new THREE.Vector3(), []), haed = useRef(-3.2), lek = mjuk(2, 15, sviti)
  const P = useMemo(() => { const p = g.heil.attributes.position, n = g.heil.attributes.normal; return Array.from({ length: 160 }, (_, i) => { const k = Math.floor(slembi(i, 3) * p.count); return { p: new THREE.Vector3().fromBufferAttribute(p, k), n: new THREE.Vector3().fromBufferAttribute(n, k) } }) }, [g])
  useFrame((_, dt) => { sk.current += (1 + 0.13 * blod + 0.05 * lek - sk.current) * Math.min(1, dt * 2.4); r.current?.scale.setScalar(sk.current); haed.current += (-3.15 + 1.5 * lek - haed.current) * Math.min(1, dt * 0.5); if (pollur.current) { pollur.current.position.y = haed.current - 1.6; pollur.current.visible = haed.current > -3.1 } })
  return <group>
    <group ref={r}><Hluti geo={g.heil} gerd={LIFRARGERD} litur={blod > 0.6 || sviti > 9 ? '#6e2028' : LITIR.lifur} /><Hluti geo={g.gallbladra} gerd={GALLGERD} /></group>
    <Aed geo={g.holaed} litur={LITIR.blaaed} thensla={0.012 * sviti} puls={sviti > 9 ? 0.15 : 0.6} hradi={sviti > 9 ? 0.25 : 0.9} />
    <Aed geo={g.p0} litur={LITIR.port} thensla={0.05 * blod} /><Aed geo={g.s0} litur={LITIR.slag} />
    <Agnir n={160} litur="#ffe9b0" r={0.055} ljos={0.35} gegn={0.85} f={(i, t, o) => {
      if (slembi(i, 1) > lek * 1.05) return false
      const u = (slembi(i, 2) + t * (0.12 + 0.2 * lek)) % 1, { p, n } = P[i], d = Math.max(0, u - 0.35)
      v.copy(p).multiplyScalar(sk.current).addScaledVector(n, 0.03 + 0.05 * Math.min(1, u * 4)); o.position.copy(v); o.position.y = v.y - d * d * 9
      if (o.position.y <= haed.current) return false
      o.scale.set(1, 1 + d, 1).multiplyScalar(Math.min(1, u * 5))
    }} />
    <mesh ref={pollur} position={[0, -4.8, 0.4]} raycast={() => null} renderOrder={5}><cylinderGeometry args={[3.5, 2.6, 3.2, 64, 1]} /><meshPhysicalMaterial color="#e8c777" transparent opacity={0.42} roughness={0.12} clearcoat={1} depthWrite={false} side={THREE.DoubleSide} /></mesh>
    {sviti >= 3 && <><Merki position={[0.05, MJO ? 2.3 : 2.2, -0.2]} hlid={-70} texti={MJO ? 'Blóðið safnast fyrir' : 'Blóðið kemst ekki nógu hratt til hjartans'} flokkur="lina" /><Merki position={[1.9, 0.3, 1.9]} hlid={70} texti="Vökvi vætlar út um hýðið" flokkur="lina" /></>}{sviti >= 8 && <Merki position={[2.2, -2.3, 1.6]} hlid={50} texti="Vökvi í kviðarholi (ascites)" flokkur="lina fremst" />}
  </group>
}

/* ---------- Hjáleiðir ---------- */
/** likami.glb og atlas.glb eru úr sama safni og lifur.glb. Þetta er vörpunin á milli hnitakerfanna. */
export const BUKUR = { position: [0.375, -6.35, -0.365] as P3, scale: 2.5 }, V = (p: P3): P3 => [p[0] * 2.5 + 0.375, p[1] * 2.5 - 6.35, p[2] * 2.5 - 0.365]
const midja = (g: THREE.BufferGeometry, y: number, b: number): P3 => { const p = g.attributes.position; let n = 0, x = 0, z = 0; for (let i = 0; i < p.count; i++) if (Math.abs(p.getY(i) - y) < b) { n++; x += p.getX(i); z += p.getZ(i) } return n ? [x / n, y, z / n] : [0.05, y, 0] }
/** Æðaflækja utan um rör, til dæmis vélindað. */
export const flaekja = (g: THREE.BufferGeometry, y0: number, y1: number, r: number, b: number) => [0, 1, 2, 3, 4].map((k) => ror(Array.from({ length: 15 }, (_, i) => { const u = i / 14, y = y0 + u * (y1 - y0), c = midja(g, y, b), w = k * 1.257 + 0.7 * Math.sin(u * 9 + k * 2), q = r + 0.02 * Math.sin(u * 13 + k); return V([c[0] + Math.cos(w) * q, y, c[2] + Math.sin(w) * q]) }), 0.035, 90, 8))
function Hjaleidir({ klemma, valid, onVelja }: { klemma: boolean; valid: string | null; onVelja: (s: string) => void }) {
  const g = useLifur(), L = useNet('likami'), F = useNet('atlas'), gler = useMemo(() => glerefni('#caa7b8', 0.3), []), liff = useMemo(() => glerefni('#ffb59e', 0.55), []), til = klemma ? 1 : 0
  const Q = useMemo(() => {
    // Æðarnar í kviðveggnum leggjast á húðina út frá naflanum.
    const hud = new THREE.Mesh(L.hud), R = new THREE.Raycaster(), N: [number, number] = [0.03, 0.95], a = (x: number, y: number): P3 | null => { R.set(new THREE.Vector3(x, y, 4), new THREE.Vector3(0, 0, -1)); const h = R.intersectObject(hud)[0]; return h ? [h.point.x, h.point.y, h.point.z + 0.012] : null }
    const kvidur = Array.from({ length: 9 }, (_, k) => { const w = (k / 9) * 6.283 + 0.35, l = 0.75 + 0.35 * slembi(k, 1), pt: P3[] = []; for (let i = 0; i <= 11; i++) { const u = i / 11, s = 0.16 * Math.sin(u * 8 + k * 1.7) * u, q = a(N[0] + Math.cos(w + s) * l * u, N[1] + Math.sin(w + s) * l * u); if (q) pt.push(V(q)) } return pt.length > 3 ? ror(pt, 0.035, 60, 7) : null }).filter((x): x is THREE.TubeGeometry => !!x)
    const nafli = V(a(...N) ?? [0, 0.95, 1.2]), m = midja(F.velinda, 3.4, 0.2)
    return { vel: flaekja(F.velinda, 2.72, 4.2, 0.075, 0.2), enda: flaekja(F.endatharmur, -0.2, -0.86, 0.13, 0.12), kvidur, nafli, naflaaed: ror([[0.5, 0.35, 1.35], [0.45, -0.3, 2], [0.5, -1.2, 2.15], [0.48, -2.4, nafli[2] - 0.3], nafli], 0.045, 60, 9), velmid: V([m[0] + 0.1, 3.4, m[2] + 0.1]), endam: V([0.15, -0.5, midja(F.endatharmur, -0.5, 0.12)[2]]) }
  }, [L, F])
  const b = (id: string) => (valid && valid !== id ? 0.25 : 1), VA = '#8a5ae0', fl = (id: string) => `lina ${valid === id ? 'fremst' : ''}`
  return <group>
    <group {...BUKUR}>
      <mesh geometry={L.hud} material={gler} raycast={() => null} renderOrder={8} />
      {[L.magi, L.milta, F.velinda, F.endatharmur, F.fallristill].map((x, i) => <mesh key={i} geometry={x} material={liff} raycast={() => null} renderOrder={4} />)}
    </group>
    <Hluti geo={g.heil} gerd={LIFRARGERD} birta={0.55} rod={3} />
    {NIU.map((i) => <Aed key={i} geo={g[`p${i}`]} litur={LITIR.port} puls={klemma ? 0 : 0.6} birta={klemma && i ? 0.45 : 1} />)}
    {(['milta_v', 'hengi_v', 'nedri_v'] as const).map((n) => <Aed key={n} geo={g[n]} litur={LITIR.port} att={-1} puls={klemma ? 0.12 : 0.6} thensla={0.06 * til} hradi={klemma ? 0.2 : 0.9} />)}
    <Aed geo={g.maga_v} litur={LITIR.port} att={klemma ? 1 : -1} thensla={0.05 * til} birta={b('velinda')} /><Aed geo={g.enda_v} litur={LITIR.port} att={klemma ? 1 : -1} thensla={0.05 * til} birta={b('endi')} />
    {Q.vel.map((x, i) => <Aed key={`v${i}`} geo={x} litur={VA} puls={klemma ? 0.9 : 0.1} thensla={0.055 * til} birta={klemma ? b('velinda') : 0.5} />)}
    {Q.enda.map((x, i) => <Aed key={`e${i}`} geo={x} litur={VA} puls={klemma ? 0.9 : 0.1} thensla={0.05 * til} birta={klemma ? b('endi') : 0.5} />)}
    <Aed geo={Q.naflaaed} litur={VA} puls={klemma ? 0.9 : 0} thensla={0.035 * til} birta={klemma ? b('nafli') : 0.12} />
    {Q.kvidur.map((x, i) => <Aed key={`k${i}`} geo={x} litur={VA} puls={klemma ? 0.8 : 0} thensla={0.035 * til} birta={klemma ? b('nafli') : 0} />)}
    <Klemma a={klemma} />
    {klemma ? <><Merki position={Q.velmid} hlid={60} texti="Æðahnútar í vélinda" flokkur={fl('velinda')} onSmell={() => onVelja('velinda')} /><Merki position={Q.nafli} hlid={-70} texti="Medúsuhöfuð við naflann" flokkur={fl('nafli')} onSmell={() => onVelja('nafli')} /><Merki position={Q.endam} hlid={80} texti="Æðar við endaþarm" flokkur={fl('endi')} onSmell={() => onVelja('endi')} /><Merki position={[-0.35, -0.95, 1.2]} hlid={-90} texti="Portæðin er lokuð" flokkur="lina" /></>
      : <><Merki position={[-0.35, -0.95, 1.2]} hlid={-90} texti="Portæð" flokkur="lina" /><Merki position={[2.2, -0.5, -0.3]} hlid={50} texti="Miltisbláæð" flokkur="lina daufur" /><Merki position={[-0.6, -3.2, 0.7]} hlid={-70} texti="Efri hengisbláæð" flokkur="lina daufur" /></>}
  </group>
}
function Klemma({ a }: { a: boolean }) {
  const r = useRef<THREE.Group>(null), v = useRef(0), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d9dde6', metalness: 0.9, roughness: 0.25, clearcoat: 1 }), [])
  useFrame((_, dt) => { v.current += ((a ? 1 : 0) - v.current) * Math.min(1, dt * 5); if (r.current) { r.current.visible = v.current > 0.02; r.current.position.x = -1.4 * (1 - v.current) - 0.3; r.current.children.forEach((c, i) => { c.rotation.z = (i ? -1 : 1) * 0.32 * (1 - v.current * 0.75) }) } })
  return <group ref={r} position={[-0.3, -0.62, 0.95]} rotation={[0, 0.5, 0.15]}>{[1, -1].map((s) => <group key={s} position={[0, s * 0.05, 0]}><mesh material={m} position={[0, s * 0.1, 0]} raycast={() => null}><capsuleGeometry args={[0.07, 0.1, 8, 16]} /></mesh><mesh material={m} position={[-0.25, s * 0.13, 0]} rotation={[0, 0, Math.PI / 2]} raycast={() => null}><capsuleGeometry args={[0.06, 0.85, 8, 16]} /></mesh></group>)}</group>
}

/* ---------- Flipinn ---------- */
export const HORN: Record<string, Horn> = {
  framan: { fra: MJO ? [0.3, 0.4, 19] : [1.2, 1.4, 12.5], a: [0, MJO ? -0.1 : 0.1, 0.5] }, aftan: { fra: MJO ? [-0.9, -11.8, -14] : [-0.8, -6.6, -9.4], a: [0, 0.1, 0.5] },
  sundur: { fra: [1.4, 2, 15], a: [0, 0.2, 0.6] }, blod: { fra: MJO ? [0.4, 0.4, 14] : [0.8, 0.9, 11.8], a: [0, 0, 0.5] }, thryst: { fra: [1, 0.8, 15], a: [0, -0.6, 0.5] }, sviti: { fra: MJO ? [1, 1.4, 19] : [1, 0.8, 15], a: [0, MJO ? 0.9 : -0.6, 0.5] }, klemma: { fra: MJO ? [4, -1, 27] : [5, -1.2, 23], a: [0, -2.4, 0.4] },
}
const LEIDIR: Record<string, { n: string; x: string; b: string }> = {
  velinda: { n: 'Vélindað', x: 'Blóðið þrýstist upp í æðar neðst í vélindanu. Þær þenjast í æðahnúta sem geta brostið og blætt mikið. Æðahnútar sjást hjá um 65% fólks með langt gengna skorpulifur.', b: 'Gr 275; Ro 609' },
  nafli: { n: 'Naflinn', x: 'Smáar æðar meðfram sívalabandinu ná út að nafla. Þar teygja víkkaðar æðar sig í allar áttir út um kviðvegginn, eins og slöngurnar í hári Medúsu.', b: 'Gr 275' },
  endi: { n: 'Endaþarmurinn', x: 'Við endaþarminn mætast æðar portæðarkerfisins og æðar sem liggja til holæðarinnar. Þar víkka þær þegar þrýstingurinn hækkar.', b: 'Gr 275' },
}
export default function Liffaerid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['yfirlit', 'geirar', 'blod', 'thryst'] as const, 'yfirlit')), [valid, setValid] = useState('allt'), [aftan, setAftan] = useState(false), [geiri, setGeiri] = useState(0), [sundur, setSundur] = useState(0), [kerfi, setKerfi] = useState<Kerfi>('port')
  const [leik, setLeik] = useState<Leik>(() => undirslod(['geymir', 'sviti', 'klemma'] as const, 'geymir', 4)), [blod, setBlod] = useState(0), [thr, setThr] = useState(0), [klemma, setKlemma] = useState(false), [leid, setLeid] = useState<string | null>(null)
  const v = HLUTAR.find((h) => h.id === valid), G = GEIRI[geiri], K = KTEXTI[kerfi], threp = thr < 3 ? 0 : thr < 8 ? 1 : 2
  // Hlutur sem sést aðeins hinum megin snýr lifrinni við. Smellur á hlutinn sem er valinn fer aftur í heildina.
  const veldu = (id: string) => { setValid(id); const h = HLUTAR.find((x) => x.id === id); if (h && !synilegt(h, aftan)) setAftan(!aftan) }, smella = (id: string) => (id === valid ? setValid('allt') : veldu(id))
  const snua = () => { setAftan(!aftan); if (v && !synilegt(v, !aftan)) setValid('allt') }
  const blad = <><Takkar merki="Sýn á lifrina" kostir={[['yfirlit', 'Yfirlit'], ['geirar', 'Geirarnir átta'], ['blod', 'Tvöföld blóðrás'], ['thryst', 'Þrýstingur']]} gildi={syn} velja={(s) => { setSyn(s); setValid('allt'); setAftan(false) }} />
    {syn === 'yfirlit' ? <>{v ? <><h2>{v.n}</h2><p className="latina">{v.l}</p><Mal>{v.x} <H b={v.b} /></Mal></>
      : <><h2>Lifrin vinnur úr blóðinu og býr til gall</h2>
        <Mal>Lifrin síar og geymir blóð, vinnur úr kolvetnum, próteinum, fitu, hormónum og aðskotaefnum og býr til gall. Hún geymir líka vítamín og járn og býr til storkuþætti. <H b="Gu 837" /></Mal>
        <Mal>Lifrin er stærsta líffærið í kviðarholinu. Hún liggur mest hægra megin undir rifjunum og ofarlega í kviðnum og nær inn á vinstri hliðina. Efra borðið er slétt og hvelft og liggur upp við þindina. <H b="Gr 328" /></Mal></>}
      {MJO && <Takkar merki="Hlutar" kostir={[['allt', 'Öll lifrin'], ...HLUTAR.map((h) => [h.id, h.n] as [string, string])]} gildi={valid} velja={veldu} />}
      <div className="takkar s-val">{!MJO && v && <button type="button" onClick={() => setValid('allt')}>Öll lifrin</button>}<button type="button" onClick={snua}>{aftan ? 'Sjá framan frá' : 'Sjá aftan og neðan frá'}</button></div>
      {!v && <Mal className="smatt">Smelltu á hluta til að sjá hvað hann gerir. Lifrin vegur um 1,5 kg, um 2% af líkamsþyngd. <H b="Gu 837" /></Mal>}</>
    : syn === 'geirar' ? <>{geiri ? <><h2>Geiri {ROM[geiri]}</h2><p className="latina">{G.n}</p><Mal>{G.x} <H b={G.b} /></Mal><ul className="lykill i-rod"><li><i style={{ background: LITIR.port }} />Grein af portæð</li><li><i style={{ background: LITIR.slag }} />Slagæðargrein</li><li><i style={{ background: LITIR.gall }} />Gallgangur</li></ul></> : <><h2>Átta geirar</h2><Mal>Undir sléttu yfirborðinu eru átta geirar. Hver þeirra fær sínar greinar af slagæð og portæð og hefur eigin gallganga. Þess vegna geta skurðlæknar tekið heila geira og skilið hina eftir. <H b="Gr 340" /></Mal><Mal className="smatt">Smelltu á geira til að sjá æðarnar inni í honum.</Mal></>}
      <Sledi n="Taka í sundur" v={sundur} set={setSundur} />
      {geiri > 0 && <div className="takkar"><button type="button" onClick={() => setGeiri(0)}>Sýna alla</button><button type="button" onClick={() => setGeiri((geiri % 8) + 1)}>Næsti geiri</button></div>}</>
    : syn === 'blod' ? <><Takkar merki="Æðakerfi" kostir={KERFI} gildi={kerfi} velja={setKerfi} /><h2>{KERFI.find((k) => k[0] === kerfi)![1]}</h2><Mal>{K.x} <H b={K.b} /></Mal><div className="maelar">{K.t.map(([a, b]) => <div key={a}><span>{a}</span><b>{b}</b></div>)}</div></>
    : <><Takkar merki="Leiktæki" kostir={[['geymir', 'Blóðgeymirinn'], ['sviti', 'Lifrin svitnar'], ['klemma', 'Hjáleiðir']]} gildi={leik} velja={setLeik} />
      {leik === 'geymir' ? <><h2>{blod < 0.05 ? 'Venjulegt blóðmagn' : blod < 0.6 ? 'Lifrin þenst út' : 'Troðfull af blóði'}</h2><Mal>Lifrin gefur eftir og þenst út. Venjulega geymir hún um 450 ml, nærri 10% af blóði líkamans. Þegar þrýstingur hækkar í hægri gátt hjartans getur hún tekið við hálfum til heilum lítra í viðbót. <H b="Gu 838" /></Mal>
        <Sledi n="Blóð í lifrinni" gildi={`um ${Math.round((450 + blod * 1000) / 50) * 50} ml`} v={blod} set={setBlod} /><div className="takkar"><button type="button" className="adal" onClick={() => setBlod(0)}>Blæðing: skila blóðinu</button></div><Mal className="smatt">Þegar blóðrásina vantar blóð leggur lifrin til af sínum forða. <H b="Gu 838" /></Mal></>
      : leik === 'sviti' ? <><h2>{SVITI[threp].h}</h2><Mal>{SVITI[threp].x} <H b={SVITI[threp].b} /></Mal>
        <Sledi n="Þrýstingur í lifrarbláæðum" gildi={`${thr} mmHg`} v={thr} set={setThr} max={15} step={1} /><Mal className="smatt">Þetta gerist ekki í heilbrigðum líkama, heldur þegar hjartað eða lifrin bilar. Í skorpulifur er stíflan í lifrinni sjálfri: örvefur þrengir að æðunum, þrýstingurinn hækkar í portæðinni og vökvi lekur líka frá þörmunum. Skorpulifur kemur oftast af langvarandi ofneyslu áfengis eða af mikilli fitu og bólgu í lifrinni. <H b="Gu 298, 838" /></Mal></>
      : <><h2>{leid && klemma ? LEIDIR[leid].n : klemma ? 'Blóðið finnur sér aðra leið' : 'Hvað ef portæðin lokast?'}</h2><Mal>{!klemma ? <>Blóð frá þörmum, maga og milti rennur um portæðina til lifrarinnar. Klemmdu hana og sjáðu hvert blóðið fer. <H b="Gr 275" /></> : leid ? <>{LEIDIR[leid].x} <H b={LEIDIR[leid].b} /></> : <>Þrýstingurinn hækkar og blóðið þrýstist til baka þangað sem portæðarkerfið tengist holæðunum. Smelltu á staðina þrjá. <H b="Gr 275" /></>}</Mal>
        <div className="takkar"><button type="button" className="adal" onClick={() => { setKlemma(!klemma); setLeid(null) }}>{klemma ? 'Losa klemmuna' : 'Klemma portæðina'}</button></div>{klemma && <Mal className="smatt">Hjáleiðirnar víkka á löngum tíma, til dæmis í skorpulifur. Lokist æðin skyndilega hækkar þrýstingur í háræðum þarmanna um 15 til 20 mmHg og svo mikill vökvi tapast úr blóðinu að það getur leitt til dauða á nokkrum klukkustundum. <H b="Gu 838" /></Mal>}</>}</>}</>
  const horn = syn === 'thryst' ? (leik === 'klemma' ? HORN.klemma : leik === 'sviti' ? HORN.sviti : HORN.thryst) : syn === 'blod' ? HORN.blod : syn === 'geirar' ? (sundur > 0.3 ? HORN.sundur : HORN.framan) : aftan ? HORN.aftan : HORN.framan
  return <Leiksvid {...ramma} lykill={`${syn}${syn === 'yfirlit' ? valid : syn === 'geirar' ? geiri : syn === 'blod' ? kerfi : `${leik}${klemma}${leid}`}`} blad={blad}>
    <Strigi horn={horn} hlidrun={0.1} ljomi={0.28} min={4} max={34} lysing="Lifrin í þrívídd með æðum, gallgöngum og gallblöðru"><Suspense fallback={null}>
      {syn !== 'thryst' ? <><Lifrin syn={syn} valid={syn === 'yfirlit' ? valid : null} onVelja={smella} geiri={geiri} onGeiri={setGeiri} sundur={sundur} kerfi={kerfi} />{syn === 'yfirlit' && <Nafnasyn valid={valid} aftan={aftan} onSmell={smella} />}</>
        : leik === 'klemma' ? <Hjaleidir klemma={klemma} valid={leid} onVelja={(s) => setLeid(s === leid ? null : s)} /> : <Geymir blod={leik === 'geymir' ? blod : 0} sviti={leik === 'sviti' ? thr : 0} />}
    </Suspense></Strigi>
  </Leiksvid>
}
