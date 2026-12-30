import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { BLODIN } from './geirar'
import { Aedar, BERKJA, BJART, DOKKT, Elta, Hjarta, korngeo, mettun } from './Likon'

const SYNIR = [['par', 'Loft á móti blóði'], ['svaedi', 'Efst og neðst'], ['thryst', 'Lágur þrýstingur']] as const
type Syn = (typeof SYNIR)[number][0]
type R = MutableRefObject<number>
/** Hlutþrýstingur í blöðru eftir hlutfalli lofts og blóðs. Endapunktarnir eru úr Guyton 492 til 493. */
export const po2 = (r: number) => (r <= 1 ? 40 + 64 * r ** 0.8 : 149 - 45 / r)
export const pco2 = (r: number) => (r <= 1 ? 45 - 5 * r : 40 / r)
const hlutf = (v: number, b: number) => Math.max(0.0001, v) / Math.max(0.0001, b)

/* ---------- Tvær blöðrur á sömu grein ---------- */
/** Blaðran er lungnablodra.glb, opin að framan svo loftið sjáist inni í henni. */
const M: P3 = [2.35, -0.75, 0], RAD = 1.5, VEGGUR = { a: '#f0a898', b: '#c06a66', tid: 4, hryf: 0.02, gljai: 0.7 }, GERD2 = { a: '#f0c06a', b: '#b07a2e', tid: 6, hryf: 0.03 }
function Eining({ s, v, b, stifla }: { s: 1 | -1; v: R; b: R; stifla: 'loft' | 'blod' | null }) {
  const g = useMemo(() => {
    const pipa = ror([[0, 4.1, 0], [s * 0.1, 3.4, 0], [s * 1.2, 2.2, 0], [s * M[0], 1.35, 0], [s * M[0], 0.62, 0]], 0.44, 60, 24)
    const har = [-0.75, 0, 0.75].map((z) => { const r = Math.sqrt(RAD * RAD - z * z) + 0.14, p: P3[] = [[0, -4.3, 0], [s * 0.35, -3.4, z * 0.3]]; for (let i = 0; i <= 12; i++) { const a = -2.45 + (i / 12) * 2.5; p.push([s * (M[0] + Math.cos(a) * r), M[1] + Math.sin(a) * r, z]) } p.push([s * 4.5, -0.2, z * 0.4], [s * 4.9, 0.8, 0]); return p })
    return { pipa, har: har.map((p) => ror(p, 0.17, 110, 14)), kr: har.map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q)), false, 'centripetal').getSpacedPoints(160)) }
  }, [s])
  const B = useNet('lungnablodra'), e = useMemo(() => ({ p: glerefni('#ffd7b0', 0.95), h: glerefni('#ff6a70', 0.9) }), []), t = useRef(0), kula = useRef<THREE.Group>(null)
  const c = useMemo(() => new THREE.Color(), []), stada = (i: number) => (slembi(i, 3) * 0.02 + i / 48 + t.current) % 1
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) * (0.03 + 0.06 * b.current); e.h.uniforms.s.value = 0.35 + 0.65 * b.current; kula.current?.scale.setScalar(0.9 + 0.1 * v.current + 0.035 * v.current * Math.sin(t.current * 24)) })
  return <group><group ref={kula} position={[s * M[0], M[1], 0]}><group scale={RAD / 3.55}><Hluti geo={B.veggur} gerd={VEGGUR} /><Hluti geo={B.gerd2} gerd={GERD2} /></group></group><mesh geometry={g.pipa} material={e.p} renderOrder={4} raycast={() => null} />{g.har.map((h, i) => <mesh key={i} geometry={h} material={e.h} renderOrder={3} raycast={() => null} />)}
    <Agnir n={48} litur="#fff" lita={(i, q) => { const m = mettun(po2(hlutf(v.current, b.current))), u = stada(i); q.copy(DOKKT).lerp(c.copy(DOKKT).lerp(BJART, Math.max(0, Math.min(1, (m - 0.75) / 0.22))), Math.max(0, Math.min(1, (u - 0.3) / 0.25))) }} f={(i, q, o) => { if (slembi(i, 5) > b.current * 0.94 + 0.02) return false; const u = stada(i), k = g.kr[i % 3], a = Math.min(159, Math.floor(u * 160)); o.position.copy(k[a]); o.rotation.set(i, q * 0.4 + i, 0); o.scale.setScalar(0.15 * Math.min(1, u / 0.04, (1 - u) / 0.04)) }}><primitive object={korngeo()} attach="geometry" /></Agnir>
    <Agnir n={46} litur="#8fe0ff" ljos={0.6} f={(i, q, o) => { if (slembi(i, 6) > v.current) return false; const u = (slembi(i) + q * 0.13) % 1; if (u < 0.6) { const w = u / 0.6, y = 4 - w * 4.6, x = w < 0.18 ? 0 : s * M[0] * Math.min(1, (w - 0.18) / 0.42); o.position.set(x + (slembi(i, 1) - 0.5) * 0.3, y, (slembi(i, 2) - 0.5) * 0.4) } else { const a = slembi(i, 7) * 6.28, r = ((u - 0.6) / 0.4) * 1.2; o.position.set(s * M[0] + Math.cos(a) * r, M[1] + 0.1 + Math.sin(a) * r, (slembi(i, 8) - 0.5) * r) } o.scale.setScalar(Math.min(1, u / 0.06, (1 - u) / 0.1)) }}><sphereGeometry args={[0.07, 12, 9]} /></Agnir>
    {stifla === 'loft' && <mesh position={[s * 2.2, 1.5, 0]}><sphereGeometry args={[0.42, 30, 22]} /><meshPhysicalMaterial color="#c9d06a" roughness={0.2} clearcoat={1} /></mesh>}{stifla === 'blod' && <mesh position={[s * 0.62, -2.75, 0]} scale={[0.5, 0.42, 0.45]}><icosahedronGeometry args={[1, 3]} /><meshPhysicalMaterial color="#5a1018" roughness={0.4} clearcoat={0.6} /></mesh>}</group>
}

/* ---------- Blóðflæði eftir hæð í lunganu ---------- */
type Stelling = 'stendur' | 'hreyfing' | 'liggur'
const FL: Record<Stelling, [number, number]> = { stendur: [0.2, 1], hreyfing: [1.7, 3.5], liggur: [0.62, 0.62] }
function Kort({ st }: { st: Stelling }) {
  const g = useNet('ondun'), { m, u } = useMemo(() => { const u = { a: { value: 0.2 }, b: { value: 1 }, t: { value: 0 } }, m = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.5, clearcoat: 0.5, envMapIntensity: 0.3 }); m.onBeforeCompile = (s) => { Object.assign(s.uniforms, { fA: u.a, fB: u.b, fT: u.t }); s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;'); s.fragmentShader = 'varying vec3 vP;uniform float fA,fB,fT;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      {float h=clamp((vP.y-2.8)/2.35,0.,1.);float f=mix(fB,fA,h);float q=clamp(log(f/.2)/log(17.5),0.,1.);vec3 c=q<.28?mix(vec3(.13,.2,.5),vec3(.45,.2,.55),q/.28):q<.56?mix(vec3(.45,.2,.55),vec3(.9,.25,.22),(q-.28)/.28):mix(vec3(.9,.25,.22),vec3(1.,.74,.28),(q-.56)/.44);float l=smoothstep(.44,.5,abs(fract(h*6.)-.5));diffuseColor.rgb=pow(c,vec3(2.2))*(1.-.35*l)*(1.+.1*sin(fT*5.-h*4.)*q);}`).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*.12;') }; return { m, u } }, [])
  useFrame((_, dt) => { const k = Math.min(1, dt * 2.5); u.a.value += (FL[st][0] - u.a.value) * k; u.b.value += (FL[st][1] - u.b.value) * k; u.t.value += dt })
  return <>{BLODIN.map((x) => <mesh key={x.id} geometry={g[x.id]} material={m} raycast={() => null} />)}</>
}

const HP: Horn = { fra: [0.3, 0.3, 16], a: [0, -0.4, 0] }, HL: Horn = { fra: [0.6, 4.1, 7.6], a: [0, 3.9, 0.1] }, HLIGG: Horn = { fra: [7.2, 4.6, 2.6], a: [0, 3.9, 0.1] }
export default function Blodflaedi({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'par')), [v, setV] = useState(1), [b, setB] = useState(1), [svar, setSvar] = useState(false), [st, setSt] = useState<Stelling>('stendur'), [q, setQ] = useState(0)
  // Æðavörnin: undir 73 mmHg þrengist æðin og blóðið færist til hinnar blöðrunnar.
  const drag = svar && po2(hlutf(v, b)) < 73 && b > 0.15, bh = drag ? Math.max(0.12, b * (0.18 + 0.4 * v)) : b, bv = Math.min(1.5, 1 + (drag ? (b - bh) * 0.6 : 0)), r = hlutf(v, bh), mh = mettun(po2(r)), mv = mettun(po2(hlutf(1, bv))), bland = (mv * bv + mh * bh) / (bv + bh)
  const vr = useRef(1), br = useRef(1), v1 = useRef(1), b1 = useRef(1), stifla = v < 0.12 ? 'loft' : b < 0.12 ? 'blod' : null, tala = (x: number) => `${Math.round(x)} mmHg`
  const T: Record<Syn, ReactNode> = {
    par: <><h2>{stifla === 'loft' ? 'Blóð en ekkert loft' : stifla === 'blod' ? 'Loft en ekkert blóð' : r < 0.6 ? 'Of lítið loft miðað við blóð' : r > 1.7 ? 'Of lítið blóð miðað við loft' : 'Loft og blóð mætast jafnt'}</h2><Mal>{drag ? <>Æðin að loftlausu blöðrunni dregst saman og blóðið fer þangað sem loft er að finna. Þetta gerist þegar súrefnið fellur niður fyrir 73 mmHg. <H b="Gu 478, 479" /></> : stifla === 'loft' ? <>Blóðið fer í gegn án þess að taka upp súrefni. Það blandast góða blóðinu á eftir og dregur mettunina niður. <H b="Gu 492, 493" /></> : stifla === 'blod' ? <>Loftið fer inn og út án þess að neitt gerist. Blaðran er orðin að dauðu rými. <H b="Gu 492, 493" /></> : r < 0.6 || r > 1.7 ? <>Þá fer annaðhvort blóð eða loft til spillis. <H b="Gu 492, 493" /></> : <>Þá verða loftskiptin best. Breyttu hægri blöðrunni og sjáðu hvað gerist við blóðið. <H b="Gu 492, 493" /></>}</Mal>
      <Sledi n="Loft til hægri" v={v} set={setV} gildi={v < 0.12 ? 'stíflað' : `${Math.round(v * 100)}%`} /><Sledi n="Blóð til hægri" v={b} set={setB} gildi={b < 0.12 ? 'stíflað' : `${Math.round(b * 100)}%`} />
      <Maelar merki={[['Súrefni í hægri blöðru', '#ff7a6a'], ['Koltvísýringur þar', '#7fb4ff'], ['Mettun blóðs eftir blöndun', '#7fe0b0']]} f={() => [[po2(r) / 149, tala(po2(r))], [pco2(r) / 45, tala(pco2(r))], [(bland - 0.7) / 0.3, `${Math.round(bland * 100)}%`]]} />
      <div className="takkar">{stifla || drag ? <button type="button" className="adal" onClick={() => { setV(1); setB(1); setSvar(false) }}>Laga þetta</button> : <><button type="button" className="adal" onClick={() => { setB(1); setSvar(false); setV(0) }}>Hvað ef slím stíflar berklinginn?</button><button type="button" onClick={() => { setV(1); setSvar(false); setB(0) }}>Hvað ef blóðtappi lokar æðinni?</button></>}{(stifla === 'loft' || svar) && <button type="button" onClick={() => setSvar(!svar)}>{svar ? 'Taka viðbragð æðanna af' : 'Láta æðarnar bregðast við'}</button>}</div><Mal className="smatt">Í öðrum líffærum víkka æðar þegar súrefni vantar. Í lungunum er það öfugt. Mælirinn er einfaldaður. <H b="Gu 478, 479" /></Mal></>,
    svaedi: <><Takkar merki="Stelling" kostir={[['stendur', 'Stendur'], ['hreyfing', 'Hreyfir sig'], ['liggur', 'Liggur']]} gildi={st} velja={setSt} /><h2>{st === 'stendur' ? 'Neðst fer fimmfalt meira blóð' : st === 'hreyfing' ? 'Allt lungað kemst í gagnið' : 'Blóðið dreifist jafnt'}</h2><Mal>{st === 'stendur' ? <>Þrýstingurinn í lungnaæðunum er svo lágur að þyngdaraflið ræður miklu. Efst nær blóðið aðeins upp þegar hjartað slær. <H b="Gu 478, 479" /></> : st === 'hreyfing' ? <>Flæðið efst eykst um 700 til 800% og neðst um 200 til 300%. Háræðar sem voru lokaðar opnast. <H b="Gu 480" /></> : <>Þegar þú liggur er ekkert svæði í lunganu nema fáeina sentimetra frá hæð hjartans. <H b="Gu 480" /></>}</Mal>
      <ul className="lykill i-rod"><li><i style={{ background: '#1c2c70' }} />Lítið blóð</li><li><i style={{ background: '#e04038' }} />Mikið</li><li><i style={{ background: '#ffb840' }} />Mjög mikið</li></ul>
      <Mal className="smatt">Efst í lunganu er því of mikið loft miðað við blóð, um 2,5-falt kjörhlutfallið. Neðst er hlutfallið aðeins 0,6-falt. Hvort tveggja dregur aðeins úr nýtingunni hjá heilbrigðum. <H b="Gu 493, 494" /></Mal></>,
    thryst: <><h2>{q < 0.3 ? 'Sama blóð, sjöfalt lægri þrýstingur' : q < 0.7 ? 'Fleiri háræðar opnast' : 'Fimmfalt flæði en lítill þrýstingur'}</h2><Mal>{q < 0.3 ? <>Hægra hvolf dælir jafn miklu blóði og það vinstra en lungun veita lítið viðnám. Meðalþrýstingurinn er aðeins um 15 mmHg. <H b="Gu 477, 478" /></> : <>Allt að þrefalt fleiri háræðar opnast og þær sem fyrir eru víkka. Þess vegna hækkar þrýstingurinn varla, og það hlífir hægra hvolfinu og heldur vökva úr blöðrunum. <H b="Gu 480" /></>}</Mal><Sledi n="Blóðflæði" v={q} set={setQ} gildi={`${(1 + 4 * q).toFixed(1).replace('.', ',')}-falt`} />
      <Maelar merki={[['Lungnaslagæð', '#7f9ff0'], ['Háræðar lungna', '#c08ad0'], ['Vinstri gátt', '#ff7a6a'], ['Til samanburðar: ósæð', '#d9bcb6']]} f={() => [[(15 + 4 * q) / 100, `${Math.round(15 + 4 * q)} mmHg`], [(7 + 1.5 * q) / 100, `${Math.round(7 + 1.5 * q)} mmHg`], [0.02, '2 mmHg'], [1, '100 mmHg']]} />
      <Mal className="smatt">Í lungnaslagæð er slagbilsþrýstingurinn um 25 og lagbilsþrýstingurinn 8. Í lungunum eru um 450 ml af blóði en aðeins 70 ml þess eru í háræðum. <H b="Gu 477, 478" /></Mal></>,
  }
  return <Leiksvid {...ramma} lykill={syn + (syn === 'par' ? `${stifla}${drag}` : syn === 'svaedi' ? st : '')} blad={<><Takkar merki="Sýn" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{syn === 'par' && !stifla && <Mal className="smatt">Loft í blöðru gerir ekkert gagn nema blóð renni þar hjá, og öfugt. Annars verður fólk andstutt þótt það andi nógu miklu lofti. <H b="Gu 492" /></Mal>}{T[syn]}</>}>
    <Strigi key={syn === 'par' ? 'par' : 'lungu'} horn={syn === 'par' ? HP : syn === 'svaedi' && st === 'liggur' ? HLIGG : HL} hlidrun={syn === 'par' ? 0.17 : 0.12} min={3} max={30} ljomi={0.25} lysing={SYNIR.find((x) => x[0] === syn)![1]}><Suspense fallback={null}>
      {syn === 'par' && <><Elta r={vr} til={v < 0.12 ? 0 : v} /><Elta r={br} til={b < 0.12 ? 0 : bh} /><Elta r={b1} til={Math.min(1, bv * 0.8)} /><Elta r={v1} til={1} /><Eining s={-1} v={v1} b={b1} stifla={null} /><Eining s={1} v={vr} b={br} stifla={stifla} />{!MJO && <><Merki position={[0.4, 3.3, 0.3]} hlid={90} texti="Berklingur" flokkur="lina" /><Merki position={[-0.3, -3.1, 0.2]} hlid={90} texti="Slagæðlingur" flokkur="lina" />{drag && <Merki position={[1, -2.6, 0.3]} hlid={120} texti="Æðin þrengist" flokkur="lina fremst" />}</>}</>}
      {syn === 'svaedi' && <><Kort st={st} /><Loftvegur /><Hjarta />{!MJO && <><Merki position={[0.75, 5, 0.1]} hlid={90} texti={st === 'stendur' ? 'Minnst blóð' : 'Efst'} flokkur="lina" /><Merki position={[1, 3.1, 0.3]} hlid={90} texti={st === 'stendur' ? 'Mest blóð' : 'Neðst'} flokkur="lina" /></>}</>}
      {syn === 'thryst' && <><Aedar puls={0.5 + 0.5 * q} hradi={0.6 + 2.2 * q} /><Hjarta />{!MJO && <><Merki position={[0.28, 4.36, 0.45]} hlid={150} texti="Lungnaslagæð" flokkur="lina" /><Merki position={[-0.4, 3.75, 0.15]} hlid={-150} texti="Lungnabláæðar" flokkur="lina" /></>}</>}
    </Suspense></Strigi>
  </Leiksvid>
}
function Loftvegur() { const g = useNet('loft'); return <>{['barki', 'adalberkjaH', 'adalberkjaV'].map((n) => <Hluti key={n} geo={g[n]} gerd={BERKJA} />)}</> }
