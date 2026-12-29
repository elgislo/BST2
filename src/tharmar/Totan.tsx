import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { GERD, LITIR, MJO } from './efni'
import Fruman, { FruBlad, type Efni } from './Fruman'
import { blaaed, haraedar, heilTota, kjarni, RK, slagaed, snid, TH, tota, vessaaed } from './tota'

type Faeda = 'glu' | 'amino' | 'fita' | 'vatn'
const F: Record<Faeda, { n: string; c: string; h: string; x: string; b: string; ut: string }> = {
  glu: { n: 'Sykrur', c: LITIR.glu, h: 'Sykrur fara í blóðið', x: 'Kolvetnin eru klippt niður í einsykrur áður en þau komast inn. Þær fara í gegnum frumurnar, út í háræðarnar og með blóðinu beint til lifrarinnar.', b: 'Gu 794–796', ut: 'Til lifrar' },
  amino: { n: 'Amínósýrur', c: LITIR.amino, h: 'Prótein fara í blóðið', x: 'Frumurnar taka upp amínósýrur og líka stutta búta, tvær eða þrjár amínósýrur saman. Bútarnir eru klipptir inni í frumunni og amínósýrurnar fara í blóðið.', b: 'Gu 791, 797', ut: 'Til lifrar' },
  fita: { n: 'Fita', c: LITIR.fita, h: 'Fita fer í vessaæðina', x: 'Fitan er sett aftur saman inni í frumunni og pakkað í kúlur sem heita kýlómíkrón. Þær fara í vessaæðina í miðri totunni, fram hjá lifrinni, og komast í blóðið uppi við hjarta.', b: 'Gu 797, 798', ut: 'Í vessakerfið' },
  vatn: { n: 'Vatn', c: LITIR.vatn, h: 'Vatnið eltir saltið', x: 'Frumurnar dæla natríum út í bilin á milli sín. Þar verður saltara og vatnið dregst á eftir með osmósu, bæði í gegnum frumurnar og á milli þeirra.', b: 'Gu 794, 795', ut: 'Í blóðið' },
}
function Hold() {
  const g = useMemo(() => ({ ...tota(), kj: kjarni(), heil: heilTota(), har: haraedar(), sl: slagaed(), bl: blaaed(), ve: vessaaed() }), [])
  const f = useVef(GERD.fruma), b = useVef(GERD.bikar), k = useVef(GERD.kjarni), kj = useVef({ a: '#c8746c', b: '#8a3c42', tid: 2.2, hryf: 0.04, gljai: 0.4, tvihlida: true }), hr = useVef({ a: '#c23c56', b: '#7a1c3c', tid: 5, hryf: 0.01, gljai: 0.9 }), sl = useVef({ a: '#dc3038', b: '#8a141c', tid: 5, hryf: 0.01, gljai: 0.9 }), bl = useVef({ a: '#4668c8', b: '#24367c', tid: 5, hryf: 0.01, gljai: 0.9 }), ve = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cfe08a', transparent: true, opacity: 0.55, roughness: 0.2, clearcoat: 1, emissive: '#8a9a3a', emissiveIntensity: 0.3, depthWrite: false }), []), brun = useMemo(() => glerefni('#ffd8c8', 1.3), [])
  const bur = useMemo(() => { const p = Array.from({ length: 50 }, (_, i) => { const q = snid(i / 49); return new THREE.Vector2(Math.max(0, q.r + q.nr * (TH + 0.09)), q.y + q.ny * (TH + 0.09)) }); return new THREE.LatheGeometry(p, 48, Math.PI / 2, Math.PI) }, []), beur = useVef({ a: '#c8665e', b: '#8a3640', tid: 1.3, hryf: 0.05, gljai: 0.4 })
  return <><mesh geometry={g.fruma} material={f} raycast={() => null} /><mesh geometry={g.bikar} material={b} raycast={() => null} /><mesh geometry={g.kjarnar} material={k} raycast={() => null} /><mesh geometry={g.kj} material={kj} raycast={() => null} /><mesh geometry={g.har} material={hr} raycast={() => null} /><mesh geometry={g.sl} material={sl} raycast={() => null} /><mesh geometry={g.bl} material={bl} raycast={() => null} /><mesh geometry={g.ve} material={ve} raycast={() => null} renderOrder={2} />
    <mesh geometry={bur} material={brun} raycast={() => null} renderOrder={5} />
    {[[-5.4, -1.6, 0.94], [5.3, -1.9, 0.9], [-2.9, -5.4, 0.96], [2.7, -5.6, 1.02], [8.6, -5, 0.95]].map(([x, z, s], i) => <mesh key={i} geometry={g.heil} material={f} position={[x, -0.2, z]} scale={[s, s, s]} rotation={[0, i * 1.3, 0.04 * Math.sin(i * 5)]} raycast={() => null} />)}
    <mesh position={[1, -5.75, -4.2]} material={beur} raycast={() => null}><boxGeometry args={[22, 4, 7.6]} /></mesh></>
}
/** Ögnin fer úr holinu, í gegnum frumu og niður æð. */
function Ferdin({ f }: { f: Faeda }) {
  const fita = f === 'fita', n = MJO ? 60 : 100, X = RK + TH + 0.1
  const stad = (i: number, u: number, t: number, p: THREE.Object3D) => {
    const s = slembi(i, 1) < 0.5 ? -1 : 1, y0 = -2.8 + slembi(i, 2) * 5, x0 = s * (X + 0.7 + slembi(i, 3) * 1.5), xi = s * (RK - 0.14), xe = fita ? 0 : 0.44, z0 = 0.25 + slembi(i, 4) * 0.7
    const L = THREE.MathUtils.lerp, a = mjuk(0, 0.28, u), b = mjuk(0.28, 0.55, u), c = mjuk(0.55, 0.7, u), d = mjuk(0.68, 1, u), yv = fita ? Math.min(y0, 1.6) : y0
    p.position.set(L(L(L(x0, s * X, a), xi, b), xe, c), L(L(y0 + 0.4 * Math.sin(t + i) * (1 - a), yv, b), -6.4, d), L(L(z0, 0.14, a), -0.2, d * 0.6))
    p.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12) * (fita && u > 0.42 ? 1.9 : fita ? 0.75 : 1))
  }
  return <Agnir key={f} n={n} litur={F[f].c} ljos={fita ? 0.16 : 0.75} r={0.075} f={(i, t, p) => stad(i, (slembi(i) + t * 0.06) % 1, t, p)} />
}
const HORN: Record<'tota' | 'fruma', Horn> = { tota: { fra: [2.2, 1.6, MJO ? 20 : 18.5], a: [0, MJO ? -0.8 : -0.5, 0] }, fruma: { fra: [1.4, 1, MJO ? 29 : 22], a: [0, MJO ? -0.4 : 0.4, 0] } }
export default function Totan({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState(() => undirslod(['tota', 'fruma'] as const, 'tota')), [f, setF] = useState<Faeda>('glu'), [e, setE] = useState<Efni>('glu'), [daela, setDaela] = useState(true), o = F[f]
  const blad = <><Takkar merki="Sýn" kostir={[['tota', 'Öll totan'], ['fruma', 'Ein fruma']]} gildi={syn} velja={setSyn} />
    {syn === 'tota' ? <><Mal className="smatt">Hér fer næringin úr þarminum út í líkamann. Veldu efni og fylgdu því í gegnum þekjuna. <H b="Gu 793, 794" /></Mal><h2>{o.h}</h2><Takkar merki="Hvað á að elta?" kostir={(Object.keys(F) as Faeda[]).map((k) => [k, F[k].n] as [Faeda, string])} gildi={f} velja={setF} /><Mal>{o.x} <H b={o.b} /></Mal>
      <Mal className="smatt">Hver tota er um millimetri á hæð. Slagæð kemur upp, háræðanet liggur þétt undir þekjunni og í miðjunni er ein vessaæð. <H b="Gu 793, 794" /></Mal></>
      : <FruBlad e={e} setE={setE} daela={daela} setDaela={setDaela} />}</>
  return <Leiksvid {...ramma} lykill={`${syn}${f}${e}${daela}`} blad={blad}><Strigi horn={HORN[syn]} hlidrun={0.12} lysing="Þarmatota skorin eftir endilöngu"><Suspense fallback={null}>
    {syn === 'tota' ? <><Hold /><Ferdin f={f} />
      <Merki position={[-(RK + 0.4), 0.9, 0.1]} hlid={-70} texti="Þekja" flokkur="lina" /><Merki position={[RK - 0.14, 0.2, 0]} hlid={90} texti="Háræðar" flokkur="lina" /><Merki position={[0, 1.2, 0]} hlid={-110} texti="Vessaæð" flokkur="lina" /><Merki position={[f === 'fita' ? 0 : 0.44, -4.4, 0.3]} hlid={70} texti={o.ut} flokkur="lina fremst" /></>
      : <Fruman e={e} daela={daela} />}
  </Suspense></Strigi></Leiksvid>
}
