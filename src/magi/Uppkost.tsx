import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import type { Rammi } from '../lifur/efni'
import { useMjukt, useNet, useTimi } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { LITIR, MJO } from './efni'
import { HVILD, ILIKAMA, innan, SKEIF, type P3, type Stada } from './form'
import { Bitur, Heili, MagiILikama, Skreyja, SKREYJA, Utlina } from './Likami'

const HEIL: Horn = { fra: [6.5, 4.6, MJO ? 15 : 13], a: [0.05, 4.2, 0.2] }, THRYST: Horn = { fra: [4.4, 4.2, MJO ? 11.5 : 9.4], a: [0.05, 3.7, 0.3] }, MAGI: Horn = { fra: [2.2, 2.7, MJO ? 8 : 6.6], a: [0.1, 2.35, 0.3] }, HALS: Horn = { fra: [5, 6, MJO ? 4.6 : 3.6], a: [0, 5.55, 0.2] }
const SKREF: { n: string; x: string; b: string; horn: Horn }[] = [
  { n: 'Boðin berast', x: 'Erting eða of mikil teygja í koki, vélinda, maga eða skeifugörn sendir boð til uppkastastöðva í heilastofninum. Lyf í blóði og bílveiki geta líka ræst þær um sérstakt skynsvæði á botni fjórða heilahols.', b: 'Gu 803, 804', horn: HEIL },
  { n: 'Þarmarnir snúa við', x: 'Bylgjurnar ganga nú upp í stað þess að fara niður, 2 til 3 sentimetra á sekúndu. Á nokkrum mínútum getur mikið af innihaldi smáþarmanna safnast í skeifugörn og maga. Teygjan þar kveikir á sjálfu uppkastinu.', b: 'Gu 803', horn: MAGI },
  { n: 'Öndunarvegurinn lokast', x: 'Fyrst kemur djúpur andardráttur. Barkakýlið lyftist og raddglufan lokast svo ekkert fari ofan í lungun. Mjúki gómurinn lokar leiðinni upp í nefið.', b: 'Gu 803', horn: HALS },
  { n: 'Þindin og kviðurinn þrýsta', x: 'Þindin gengur niður um leið og kviðvöðvarnir herpast saman. Maginn klemmist á milli. Neðri hringvöðvi vélindans gefur alveg eftir og innihaldið þrýstist upp.', b: 'Gu 803', horn: THRYST },
  { n: 'Á eftir', x: 'Með uppkastinu tapast sýra, vatn og sölt. Ef maginn tæmist svona aftur og aftur, til dæmis vegna þrengsla í portverði, getur blóðið orðið of basískt.', b: 'Gu 804', horn: HEIL },
]
const V = new THREE.Vector3(), B = new THREE.Vector3(...ILIKAMA.position)
const LEID = new THREE.CatmullRomCurve3(([[0.5, 2.35, 0.55], [0.42, 2.65, 0.4], [0.2, 2.86, 0.05], [0.07, 3.1, -0.08], [0.02, 3.9, -0.08], [0, 4.9, 0.02], [0, 5.5, 0.02], [0, 5.9, 0.08], [0, 6.12, 0.35], [0, 6.12, 0.9], [0, 5.8, 1.4], [0, 5.0, 1.75]] as P3[]).map((p) => new THREE.Vector3(...p)), false, 'centripetal')
const upp = (p: P3[]) => [...p].reverse()
function Sena({ k }: { k: number }) {
  const q = useRef<Stada>({ ...HVILD, fylling: 0.5 }), o = useNet('ondun'), st = useNet('stod-heim'), t = useTimi(k), hlif = useMjukt(k === 2 || k === 3 ? 1 : 0, 3), kast = useRef(0), hrina = useRef(0)
  const VOD = useMemo(() => ({ a: '#b8433e', b: '#6e1c20', tid: 5, hryf: 0.03, gljai: 0.4 }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), S = q.current, e = Math.min(1, d * 3), bylgja = (t.current % 2.6) / 2.6, h = k === 3 ? mjuk(0.12, 0.28, bylgja) * (1 - mjuk(0.55, 0.8, bylgja)) : 0
    hrina.current += (h - hrina.current) * Math.min(1, d * 12); kast.current = hrina.current
    const fyll = k === 0 ? 0.5 : k === 1 ? 0.5 + 0.35 * mjuk(0, 6, t.current) : k === 2 ? 0.85 : k === 3 ? Math.max(0.05, 0.85 - t.current * 0.09) : 0.03
    S.fylling += (fyll - S.fylling) * e; S.spenna += (hrina.current * 0.9 - S.spenna) * Math.min(1, d * 10); S.bylgja += ((k === 1 ? 0.8 : 0) - S.bylgja) * e; S.fasi -= d / 7
  })
  return <>
    <Utlina styrkur={0.32} /><Heili stofn={k === 0 ? 0.6 : 0.1} birta={0.9} /><Skreyja ljos={k === 0 ? 0.35 : 0.03} /><MagiILikama stada={() => q.current} birta={0.5} />
    <Bitur geo={o.barkakyli} gerd={{ a: '#e8d8b8', b: '#a8906a', tid: 9, hryf: 0.012 }} birta={k === 1 ? 0.3 : 1} f={(m) => { m.position.y = 0.09 * hlif.current }} />
    <Bitur geo={o.barki} gerd={{ a: '#d8c8b0', b: '#96806a', tid: 9, hryf: 0.012 }} birta={k === 1 ? 0.2 : 0.75} />
    <Speldi geo={o.speldi} hlif={hlif} />
    <Bitur geo={o.thind} gerd={VOD} birta={k === 1 ? 0.14 : k === 3 ? 0.34 : 0.22} ljos={k === 3 ? 0.1 : 0} f={(m) => { m.position.y = -0.24 * kast.current + (k === 2 ? -0.12 * mjuk(0, 1.2, t.current) : 0) }} />
    <Bitur geo={st.v_kvidur} gerd={VOD} birta={k === 3 ? 0.5 : 0} ljos={0.08} f={(m) => { const s = 1 - 0.09 * kast.current; m.scale.set(s, 1, s) }} />
    {SKREYJA.map((p, i) => <Fljot key={i} leid={upp(p)} n={46} litur="#ffd84a" magn={() => (k === 0 ? 1 : 0)} r={0.032} ljos={1.1} dreif={0.012} hradi={0.32} />)}
    {/* Innihald þarmanna á leið upp í magann */}
    <Agnir n={60} litur={LITIR.mauk} ljos={0.25} r={0.034} f={(i, T, p) => { if (k !== 1) return false; const u = 1 - ((slembi(i) + T * 0.16) % 1); if (u > 0.25) SKEIF.getPointAt((u - 0.25) / 0.75 * 0.97, p.position); else innan(0.55 + (u / 0.25) * 0.36, slembi(i, 3) * 6.28, 0.4 * slembi(i, 4), q.current, p.position); p.position.multiplyScalar(ILIKAMA.scale).add(B); p.position.x += (slembi(i, 1) - 0.5) * 0.1; p.position.y += (slembi(i, 2) - 0.5) * 0.1; p.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    {/* Uppkastið */}
    <Agnir n={150} litur="#d0b45a" ljos={0.25} r={0.036} f={(i, _t, p) => { if (k !== 3) return false; const u = ((t.current % 2.6) - 0.25 - slembi(i) * 0.75) / 0.9; if (u <= 0 || u >= 1 || t.current > 10.4) return false; LEID.getPoint(u, p.position); const w = u > 0.72 ? 0.06 + (u - 0.72) * 0.9 : u < 0.15 ? 0.16 : 0.05; p.position.x += (slembi(i, 1) - 0.5) * 2 * w; p.position.y += (slembi(i, 2) - 0.5) * 1.6 * w; p.position.z += (slembi(i, 3) - 0.5) * 1.4 * w; p.scale.setScalar(Math.min(1, u * 12, (1 - u) * 6) * (0.7 + 0.6 * slembi(i, 4))) }} />
    {k === 0 && <><Merki position={[0.06, 6.35, -0.2]} hlid={80} texti="Uppkastastöðvar" flokkur="lina fremst" /><Merki position={SKREYJA[0][3]} hlid={80} texti="Flökkutaug" flokkur="lina" /></>}
    {k === 1 && <Merki position={(() => { SKEIF.getPointAt(0.42, V); return V.multiplyScalar(ILIKAMA.scale).add(B).toArray() as P3 })()} hlid={-40} texti="Upp í stað niður" flokkur="lina fremst" />}
    {k === 2 && <><Merki position={[0.06, 5.78, 0.25]} hlid={70} texti="Barkaspeldi" flokkur="lina" /><Merki position={[0.12, 5.5, 0.25]} hlid={70} texti="Raddglufan lokuð" flokkur="lina fremst" /></>}
    {k === 3 && <><Merki position={[0.7, 2.85, 0.4]} hlid={70} texti="Þindin niður" flokkur="lina fremst" /><Merki position={[0.75, 1.95, 0.75]} hlid={70} texti="Kviðvöðvar herpast" flokkur="lina fremst" /></>}
  </>
}
/** Barkaspeldið leggst aftur yfir barkakýlisopið. */
function Speldi({ geo, hlif }: { geo: THREE.BufferGeometry; hlif: { current: number } }) {
  const r = useRef<THREE.Group>(null)
  useFrame(() => { if (r.current) { r.current.rotation.x = -0.95 * hlif.current; r.current.position.y = 5.64 + 0.09 * hlif.current } })
  return <group ref={r} position={[0, 5.64, 0.22]}><group position={[0, -5.64, -0.22]}><Bitur geo={geo} gerd={{ a: '#f0b88a', b: '#b0703e', tid: 9, hryf: 0.012 }} /></group></group>
}
export default function Uppkost({ ramma }: { ramma: Rammi }) {
  const [k, setK] = useState(0), S = SKREF[k]
  const blad = <>{k === 0 && <Mal className="smatt">Uppköst eru vörn. Líkaminn losar sig við það sem ertir efsta hluta meltingarvegarins. <H b="Gu 803" /></Mal>}<p className="talning">{k + 1} / {SKREF.length}</p><h2>{S.n}</h2><Mal>{S.x} <H b={S.b} /></Mal>
    <div className="takkar">{k > 0 && <button type="button" onClick={() => setK(k - 1)}>Til baka</button>}<button type="button" className="adal" onClick={() => setK((k + 1) % SKREF.length)}>{k === SKREF.length - 1 ? 'Byrja aftur' : 'Næsta skref'}</button></div></>
  return <Leiksvid {...ramma} lykill={`${k}`} blad={blad}><Strigi horn={S.horn} hlidrun={0.1} min={1.2} max={30} lysing="Líkami með maga, vélinda, þind og barkakýli"><Suspense fallback={null}><Sena k={k} /></Suspense></Strigi></Leiksvid>
}
