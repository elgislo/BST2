import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Himna, useHnodri } from '../lifur/Sameind'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { MJO } from './Likon'
import { LITUR, Lyktarvefur, nyBod, type Bod, type Lykt } from './Lyktarvefur'

type Syn = 'vefur' | 'himna'
const LYKTIR: ['a' | 'b' | 'c', string][] = [['a', 'Lykt A'], ['b', 'Lykt B'], ['c', 'Lykt C']], MS: Record<'a' | 'b' | 'c', string> = { a: 'gulu og grænu', b: 'gulu og bláu', c: 'bláu, grænu og fjólubláu' }
const SKREF: [string, string, string][] = [
  ['Hvíld', 'Göngin eru lokuð', 'Spennan í frumunni er um −55 millivolt. Hún sendir boð af og til, stundum bara eitt á 20 sekúndna fresti.'],
  ['Binding', 'Sameindin sest á nemann', 'Hún hefur leyst upp í slíminu og hittir á viðtaka sem passar. Viðtakinn þræðir sig sjö sinnum í gegnum himnuna.'],
  ['G-prótín', 'G-prótínið fer af stað', 'Hluti þess losnar innan við himnuna og kveikir á ensími sem heitir adenylyl cyclase.'],
  ['cAMP', 'Ensímið býr til cAMP', 'Hvert ensím breytir mörgum ATP-sameindum í cAMP. Þess vegna dugar örlítið af lykt.'],
  ['Boð', 'Natríum streymir inn', 'cAMP opnar göng og spennan fer upp í um −30 millivolt. Fruman sendir þá 20 til 30 boð á sekúndu.'],
]
/** Himna bifhárs á lyktarnema. Slímið er fyrir ofan og frumuvökvinn fyrir neðan. */
function Himnan({ s }: { s: number }) {
  const B = useMjukt(s >= 1 ? 1 : 0, 2), G = useMjukt(s >= 2 ? 1 : 0, 1.6), C = useMjukt(s >= 3 ? 1 : 0, 1.6), O = useMjukt(s >= 4 ? 1 : 0, 1.6), a = useRef<THREE.Group>(null), g = useRef<THREE.Group>(null), gong = useRef<(THREE.Mesh | null)[]>([])
  const vid = useVef({ a: '#ffb24a', b: '#b0661c', tid: 3, hryf: 0.02, gljai: 0.7 }), al = useVef({ a: '#ff8aa8', b: '#b04a68', tid: 3, hryf: 0.02 }), be = useVef({ a: '#c8a0e8', b: '#7a54a0', tid: 3, hryf: 0.02 }), cy = useVef({ a: '#6fd0c0', b: '#2c8478', tid: 3, hryf: 0.02 }), go = useVef({ a: '#6aa8ff', b: '#3460b0', tid: 3, hryf: 0.02, gljai: 0.7 }), h1 = useHnodri(1, 0.5), h2 = useHnodri(4, 0.42), h3 = useHnodri(7, 0.82)
  const hel = useMemo(() => { const p = Array.from({ length: 7 }, (_, i) => { const w = (i / 7) * 6.283; return [Math.cos(w) * 0.48, Math.sin(w) * 0.4] as const }), gg: THREE.BufferGeometry[] = []; p.forEach(([x, z], i) => { const c = new THREE.CapsuleGeometry(0.17, 1.7, 8, 16); c.translate(x, 0, z); gg.push(c); if (i < 6) { const [x2, z2] = p[i + 1], y = i % 2 ? -1.02 : 1.02; const t = ror([[x, y * 0.95, z], [(x + x2) * 0.62, y * 1.28, (z + z2) * 0.62], [x2, y * 0.95, z2]], 0.075, 20, 8); gg.push(t) } }); return mergeGeometries(gg.map((x) => { const k = x.index ? x.toNonIndexed() : x; return k }))! }, []), blad = useMemo(() => { const c = new THREE.CapsuleGeometry(0.34, 1.55, 10, 22); c.scale(1, 1, 0.9); return c }, [])
  useFrame(({ clock }) => { const t = clock.elapsedTime; if (a.current) { a.current.position.set(-3.1 + 2.95 * G.current, -1.5 + 0.12 * Math.sin(G.current * 3.14) - 0.02 * Math.sin(t * 2), 0.15); } gong.current.forEach((m, i) => { if (!m) return; const w = (i / 4) * 6.283 + 0.785, r = 0.36 + 0.16 * O.current; m.position.set(4.1 + Math.cos(w) * r, 0, Math.sin(w) * r); m.rotation.z = -Math.cos(w) * 0.1 * (1 - O.current) }) })
  return <group>
    <Himna y={0} b={8} d={1.9} />
    <mesh geometry={hel} material={vid} position={[-3.6, 0, 0.35]} raycast={() => null} />
    {/* Sameindirnar í slíminu og ein sem sest */}
    <Agnir n={22} litur={LITUR.a} ljos={0.6} f={(i, t, o) => { if (i === 0) { const k = B.current; o.position.set(-3.6 + (1 - k) * 0.8, 3.6 - 2.75 * k + 0.03 * Math.sin(t * 5), 0.55); o.rotation.set(t * (1 - k), t * (1 - k), 0); o.scale.setScalar(1.35); return } o.position.set(-7 + 14 * ((slembi(i, 1) + t * 0.012) % 1), 2 + 1.7 * slembi(i, 2) + 0.12 * Math.sin(t + i), -1 + 2 * slembi(i, 3)); o.rotation.set(t * 0.6 + i, i, t * 0.4) }}><octahedronGeometry args={[0.2, 0]} /></Agnir>
    <group ref={g} position={[-3.6, -1.5, 0.15]}><mesh geometry={h2} material={be} position={[-0.42, -0.1, 0]} raycast={() => null} /><mesh geometry={h2} material={be} position={[-0.05, -0.5, -0.1]} scale={0.7} raycast={() => null} /></group><group ref={a}><mesh geometry={h1} material={al} raycast={() => null} /></group>
    {[-0.42, 0.42].map((x) => <mesh key={x} geometry={blad} material={cy} position={[0.55 + x, 0, 0.15]} raycast={() => null} />)}<mesh geometry={h3} material={cy} position={[0.65, -1.62, 0.1]} raycast={() => null} />
    {[0, 1, 2, 3].map((i) => <mesh key={i} ref={(e) => { gong.current[i] = e }} geometry={blad} material={go} raycast={() => null} />)}
    {/* ATP verður að cAMP og það opnar göngin */}
    <Agnir n={90} litur="#ffe27a" ljos={0.85} f={(i, t, o) => { if (slembi(i, 5) > C.current) return false; const u = (slembi(i, 6) + t * 0.15) % 1, k = mjuk(0.05, 0.9, u); o.position.set(1 + (4.1 - 1) * k + 0.8 * (slembi(i, 7) - 0.5) * Math.sin(u * 3.1), -2.1 - 1.3 * Math.sin(u * 3.14) * slembi(i, 8) + 0.95 * k, 0.6 * (slembi(i, 9) - 0.2)); o.rotation.set(t, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
    <Agnir n={16} litur="#ff9a5a" ljos={0.4} f={(i, t, o) => { const u = (slembi(i, 15) + t * 0.09) % 1; o.position.set(-0.9 + 1.4 * mjuk(0, 1, u) * Math.max(0.15, C.current) - 1.4 * slembi(i, 16) * (1 - u), -3.5 + 1.4 * u + 0.6 * slembi(i, 17), 0.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><capsuleGeometry args={[0.07, 0.2, 6, 10]} /></Agnir>
    {/* Natríum */}
    <Agnir n={120} litur="#dff2ff" ljos={0.7} r={0.085} f={(i, t, o) => { const uti = i < 46; if (uti) { o.position.set(-7.4 + 14.8 * slembi(i, 10) + 0.1 * Math.sin(t * 1.2 + i), 1.35 + 2.4 * slembi(i, 11) + 0.1 * Math.cos(t + i), -1.2 + 2.6 * slembi(i, 12)); return } if (slembi(i, 13) > O.current) return false; const u = (slembi(i, 14) + t * 0.32) % 1, d = mjuk(0.5, 1, u), e = 1 - mjuk(0, 0.3, u); o.position.set(4.1 + (slembi(i, 10) - 0.5) * (0.24 + 2.6 * e + 3 * d), 2.5 - 5.6 * u, 0.1 + (slembi(i, 12) - 0.5) * (0.2 + d + e)); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 5)) }} />
    <Merki position={[-4.1, 0.9, 0.7]} hlid={MJO ? 90 : 135} texti="Viðtaki" flokkur={s === 1 ? 'lina fremst' : 'lina'} /><Merki position={s >= 2 ? [-0.2, -1.8, 0.6] : [-3.6, -1.9, 0.6]} hlid={-115} texti="G-prótín" flokkur={s === 2 ? 'lina fremst' : 'lina'} /><Merki position={[0.7, 0.7, 0.5]} hlid={75} texti="Adenylyl cyclase" flokkur={s === 3 ? 'lina' : 'lina daufur'} /><Merki position={[4.5, 0.7, 0.5]} hlid={45} texti="Natríumgöng" flokkur={s === 4 ? 'lina fremst' : 'lina'} />
    {s >= 3 && <Merki position={[2.6, -2.5, 0.5]} hlid={-60} texti="cAMP" flokkur={s === 3 ? 'lina fremst' : 'lina'} />}{!MJO && <><Merki position={[-6.6, 3.2, 0]} texti="Slím" flokkur="daufur" /><Merki position={[-6.2, -3, 0]} texti="Inni í bifhárinu" flokkur="daufur" /></>}
  </group>
}
export default function Lyktin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['vefur', 'himna'] as const, 'vefur')), [lykt, setLykt] = useState<Lykt>('a'), [s, setS] = useState(0), B = useRef<Bod>(nyBod()), k = SKREF[s]
  return <Leiksvid {...ramma} lykill={`${syn}${syn === 'vefur' ? lykt : s}`} blad={<><Takkar merki="Sýn" kostir={[['vefur', 'Frá slími að heila'], ['himna', 'Í himnunni']]} gildi={syn} velja={setSyn} />
    {syn === 'vefur' ? <><h2>{lykt ? 'Hver lykt á sitt mynstur' : 'Lyktarslímhúðin'}</h2><p className="latina">Olfactory epithelium</p>
      <Mal>{lykt ? <>Hver nemi er af einni gerð. Þessi lykt passar við {MS[lykt]} nemana og heilinn þekkir hana af mynstrinu. Nemar af sömu gerð senda þræðina allir á sama stað í lyktarklumbunni. Veldu aðra lykt og berðu saman. <H b="Gu 650" r={['demarch20']} /></> : <>Lyktarnemar eru taugafrumur. Þeir teygja bifhár niður í slímið og senda þráð upp um göt á beininu. <H b="Gu 648, 650" /></>}</Mal>
      <Takkar merki="Lykt" kostir={LYKTIR} gildi={lykt} velja={(l) => { B.current = nyBod(); setLykt(l === lykt ? null : l) }} />
      <Maelar merki={[['Boð frá nefinu', '#ffb24a'], ['Lyktin sem þú finnur', '#ff9ab0']]} f={() => [[B.current.taug, B.current.t < 0.1 ? ' ' : `${Math.floor(B.current.t)} sek.`], [B.current.skynjun, B.current.t > 40 ? 'næstum horfin' : ' ']]} />
      <Mal className="smatt">Nemarnir dofna um helming á fyrstu sekúndunni. Eftir um það bil mínútu finnurðu lyktina varla lengur og það gerist að mestu í heilanum. <H b="Gu 650" /></Mal>
      <Mal className="smatt">Fólk hefur um 400 gerðir af nemum en hér eru þær fjórar. Lyktirnar þrjár eru tilbúin dæmi. Grunnfrumur búa til nýja nema alla ævi. <H b="281" r={['niimura03', 'trimmer19']} /></Mal></>
      : <><Takkar merki="Skref" kostir={SKREF.map(([n], i) => [String(i), n] as [string, string])} gildi={String(s)} velja={(v) => setS(+v)} /><h2>{k[1]}</h2>{s === 0 && <Mal className="smatt">Heilinn finnur ekki sameindir, aðeins taugaboð. Hér verður ein sameind úr loftinu að boði. Fylgdu henni skref fyrir skref. <H b="Gu 649" /></Mal>}<Mal>{k[2]} <H b={s === 0 || s === 4 ? 'Gu 649, 650' : 'Gu 649'} /></Mal>
        {s === 1 && <Mal className="smatt">Efnið þarf að geta gufað upp og leyst aðeins upp í vatni. Annars nær það ekki í gegnum slímið. <H b="Gu 650" /></Mal>}
        <div className="takkar"><button type="button" className="adal" onClick={() => setS((s + 1) % SKREF.length)}>{s < SKREF.length - 1 ? 'Næsta skref' : 'Byrja aftur'}</button></div></>}</>}>
    <Strigi key={syn} horn={syn === 'vefur' ? { fra: MJO ? [0.5, -0.6, 33] : [2, -1.2, 25], a: [MJO ? 0 : 0.3, MJO ? -3 : 0.1, 0] } : { fra: MJO ? [0, 1, 31] : [1.4, 1.6, 20], a: [MJO ? 0 : 0.4, MJO ? -2.6 : 0, 0] }} hlidrun={0.13} min={4} max={80} ljomi={0.28} lysing={syn === 'vefur' ? 'Lyktarslímhúðin, beinið með götunum og lyktarklumban' : 'Himna lyktarnema með viðtaka, ensími og göngum'}><Suspense fallback={null}>
      {syn === 'vefur' ? <Lyktarvefur lykt={lykt} B={B} /> : <Himnan s={s} />}
    </Suspense></Strigi>
  </Leiksvid>
}
