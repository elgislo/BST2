import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Maelar } from '../utkirtlar/Maelar'
import { BLODIN, GEIRAR } from './geirar'
import { Graf, type Kvardi } from './Graf'
import { Aedar, Berkjur, Blodin, Elta, Hjarta, IFleidru, LUNGA } from './Likon'
import { AND, Brjost, Klasi, nullstilla } from './Senur'

const SYNIR = [['prengsli', 'Þröngir loftvegir'], ['bolga', 'Lungnabólga'], ['samfall', 'Samfall'], ['loftbrjost', 'Loftbrjóst'], ['vokvi', 'Fleiðruvökvi'], ['tappi', 'Blóðtappi'], ['bjugur', 'Lungnabjúgur'], ['krabb', 'Krabbamein']] as const
type Syn = (typeof SYNIR)[number][0]
type R = MutableRefObject<number>
type Pr = 'heil' | 'astmi' | 'berkjubolga' | 'themba'
/* Útöndun eftir dýpstu innöndun. Heilbrigð lungu skila 80% á fyrstu sekúndu og þröng 47% (Guyton 516). */
const PR: Record<Pr, { n: string; k: number; vc: number; x: ReactNode; s: ReactNode }> = {
  heil: { n: 'Heilbrigð', k: 1.61, vc: 4.6, x: <>Eftir dýpstu innöndun nær fólk um 80% loftsins út á fyrstu sekúndunni. <H b="Gu 516" /></>, s: <>Blásturspróf mælir þetta. Hlutfallið kallast FEV₁/FVC. <H b="Gu 516" /></> },
  astmi: { n: 'Astmi', k: 0.63, vc: 3.6, x: <>Vöðvinn í berklingunum herpist, veggurinn bólgnar og þykkt slím fyllir þá. Þetta gengur til baka á milli kasta. <H b="Gu 520; Ro 468" /></>, s: <>Útöndun er erfiðari en innöndun því þrýstingurinn í brjóstholinu klemmir berklingana. Í slæmu kasti getur hlutfallið farið niður fyrir 20%. <H b="Gu 516, 520" /></> },
  berkjubolga: { n: 'Langvinn berkjubólga', k: 0.63, vc: 3.9, x: <>Reykur ertir berkjurnar árum saman. Slímkirtlarnir stækka, slímið eykst og smáu loftvegirnir þrengjast. <H b="Gu 517; Ro 465, 466" /></>, s: <>Hún og lungnaþemba fara oft saman og kallast þá langvinn lungnateppa. <H b="Ro 463" /></> },
  themba: { n: 'Lungnaþemba', k: 0.52, vc: 3.4, x: <>Veggirnir á milli blaðranna eyðast og koma ekki aftur. Þá hverfur togið sem hélt berklingunum opnum og loftið lokast inni. <H b="Gu 517, 518; Ro 463, 464" /></>, s: <>Reykingar valda langflestum tilfellum. Arfgengur skortur á alfa-1-andtrypsíni getur líka valdið henni. <H b="Ro 464" /></> },
}
const KV: Kvardi = { ny: 'Lítrar', x: [0, 5], y: [0, 5], xs: [[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']], ys: [[1, '1'], [2, '2'], [3, '3'], [4, '4']] }
/** Bætir skilyrði við efni sem þekkir stað hvers punkts í líkaninu. */
function stadarefni(litur: string, glsl: string, x: object = {}) {
  const u = { value: 0 }, m = new THREE.MeshPhysicalMaterial({ color: litur, roughness: 0.55, clearcoat: 0.4, envMapIntensity: 0.3, ...x })
  m.onBeforeCompile = (s) => { s.uniforms.uB = u; s.vertexShader = 'varying vec3 vP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvP=position;'); s.fragmentShader = 'varying vec3 vP;uniform float uB;\n' + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>\n${glsl}`) }
  m.customProgramCacheKey = () => glsl; return { m, u }
}

/* ---------- Bólga, samfall og æxli í lungunum sjálfum ---------- */
const ROT_HN: P3 = [-0.34, 3.85, -0.1], HEILT = new THREE.Color('#d98a80'), SAMAN = new THREE.Color('#6a3048')
function Lunga1({ birta = 0.3, bolga, samfall }: { birta?: number; bolga?: R; samfall?: R }) {
  const g = useNet('ondun'), r = useRef<THREE.Group>(null), e = useMemo(() => stadarefni('#d98a80', '{float d=distance(vP,vec3(-.75,3.05,-.3))+.07*sin(vP.x*13.)*sin(vP.y*11.)+.05*sin(vP.z*17.);float k=1.-smoothstep(uB*1.5-.12,uB*1.5+.03,d);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5,.36,.17)*(.85+.22*sin(vP.x*17.+3.*sin(vP.y*13.))*sin(vP.y*19.+2.*sin(vP.z*11.))),k*step(.01,uB));}'), [])
  useFrame(() => { const s = samfall?.current ?? 0, k = 1 - 0.62 * s; e.u.value = bolga?.current ?? 0; r.current?.scale.setScalar(k); r.current?.position.set(ROT_HN[0] * (1 - k), ROT_HN[1] * (1 - k), ROT_HN[2] * (1 - k)); e.m.color.copy(HEILT).lerp(SAMAN, s) })
  return <>{BLODIN.map((x) => x.id === 'lungaHN' ? <group key={x.id} ref={r}><mesh geometry={g.lungaHN} material={e.m} raycast={() => null} /></group> : <Hluti key={x.id} geo={g[x.id]} gerd={LUNGA} birta={birta} />)}</>
}
const hnudur = () => { const g = new THREE.IcosahedronGeometry(1, 24), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = 1 + 0.16 * Math.sin(v.x * 5 + 1) * Math.sin(v.y * 6) + 0.1 * Math.sin(v.z * 9 + v.y * 5) + 0.05 * Math.sin(v.x * 17) * Math.sin(v.y * 19); p.setXYZ(i, v.x * k, v.y * k, v.z * k) } g.computeVertexNormals(); return g }
const AEXLI: P3[] = [[-0.62, 4.32, 0.3], [-0.15, 4.18, 0.12], [-0.2, 4.45, 0.1], [0.05, 4.05, 0.15]]
function Aexlid({ s }: { s: R }) {
  const g = useMemo(hnudur, []), r = useRef<THREE.Group>(null)
  useFrame(() => { r.current?.children.forEach((c, i) => { const k = i ? Math.min(1, Math.max(0, (s.current - 0.72 - i * 0.05) / 0.2)) : Math.max(0, (s.current - 0.5) / 0.5); c.scale.setScalar(Math.max(0.0001, i ? 0.11 * k : 0.05 + 0.22 * k)); c.visible = k > 0.001 }) })
  return <group ref={r}>{AEXLI.map((p, i) => <group key={i} position={p}><Hluti geo={g} gerd={{ a: i ? '#c8a878' : '#e0cfb0', b: '#8a5a4a', tid: 3, hryf: 0.04, blodrur: 0.5, btid: 4 }} /></group>)}</group>
}
const STIG: [string, ReactNode][] = [['Heilbrigð þekja', <>Þekjan er há og með bifhár sem sópa slími upp. <H b="Gu 473" /></>], ['Bikarfrumum fjölgar', <>Reykurinn ertir slímhúðina og hún svarar með meira slími. <H b="Ro 505" /></>], ['Bifhárin hverfa', <>Flöguþekja kemur í stað bifháraþekjunnar. Hún getur ekki sópað slími burt. <H b="Ro 505" /></>], ['Frumurnar verða afbrigðilegar', <>Stökkbreytingar safnast upp og frumurnar verða misstórar og óreglulegar. Enn eru þær bundnar við þekjuna. <H b="Ro 505" /></>], ['Æxlið brýst út', <>Frumurnar komast niður úr þekjunni, mynda hnút og berast í eitla við hilum. <H b="Ro 505, 507" /></>]]

/* ---------- Blóðtappi ---------- */
type Tappi = 'litill' | 'mid' | 'stor'
const TP: Record<Tappi, { n: string; h: string; x: string; b: string; leid: P3[]; r: number; g: string[] }> = {
  litill: { n: 'Lítill', h: 'Oftast finnst ekkert fyrir honum', x: 'Tappinn berst út í litla grein. Berkjuslagæðarnar næra vefinn áfram og líkaminn leysir tappann upp. Um 60 til 80% lungnatappa eru einkennalaus.', b: 'Ro 482, 483', leid: [[-0.1, 4.36, 0.14], [-0.5, 3.8, 0.02], [-0.86, 3.45, 0.1]], r: 0.1, g: ['H8'] },
  mid: { n: 'Miðlungs', h: 'Hluti lungans fær ekkert blóð', x: 'Loftið kemst inn en ekkert blóð sækir súrefnið. Hjá fólki með veikt hjarta getur vefurinn dáið. Það gerist í um 10 til 15% tilfella.', b: 'Ro 482, 483; Gu 493', leid: [[-0.1, 4.36, 0.14], [-0.5, 3.8, 0.02]], r: 0.14, g: ['H7', 'H8', 'H9', 'H10', 'H6'] },
  stor: { n: 'Stór', h: 'Lífshættulegt á augabragði', x: 'Þegar meira en 60% æðanna lokast ræður hægra hvolfið ekki við þrýstinginn. Fólk getur dáið skyndilega.', b: 'Ro 483', leid: [[0.24, 4.34, 0.36]], r: 0.19, g: GEIRAR.map((x) => x.id) },
}
const UPPHAF: P3[] = [[-0.32, 0.4, 0.05], [-0.2, 1.8, 0.05], [-0.22, 2.8, 0.1], [-0.2, 3.5, 0.3], [0.1, 3.4, 0.65], [0.22, 4, 0.6]]
function Tappinn({ t }: { t: Tappi }) {
  const T = TP[t], g = useNet('geirar'), u = useRef(0), k = useRef<THREE.Group>(null), hn = useMemo(hnudur, []), [sat, setSat] = useState(false), c = useMemo(() => new THREE.CatmullRomCurve3([...UPPHAF, ...T.leid].map((p) => new THREE.Vector3(...p)), false, 'centripetal'), [T])
  useFrame((_, dt) => { u.current = Math.min(1, u.current + dt * 0.3); if (k.current) { c.getPoint(u.current, k.current.position); k.current.rotation.set(u.current * 7, u.current * 5, 0) } if (u.current >= 1 && !sat) setSat(true) })
  return <><group ref={k} scale={T.r}><Hluti geo={hn} gerd={{ a: '#7a1a22', b: '#3a080c', tid: 3, hryf: 0.05, gljai: 0.8 }} valid /><Merki position={[0, 0, 0]} hlid={-150} texti="Blóðtappi" flokkur="lina fremst" /></group>{GEIRAR.map((x) => { const d = sat && T.g.includes(x.id); return <Hluti key={x.id} geo={g[x.id]} gerd={LUNGA} litur={d ? '#4a5a9a' : '#d98a80'} birta={d ? 0.72 : 0.14} /> })}</>
}

/* ---------- Bjúgur ---------- */
const KULA = 2.8
function Vokvablodra({ p }: { p: R }) {
  const g = useNet('lungnablodra'), e = useMemo(() => stadarefni('#f0c8a0', 'if(vP.y>uB)discard;', { roughness: 0.12, clearcoat: 1, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false }), []), y = useRef(-3), yfir = useRef<THREE.Mesh>(null), kula = useMemo(() => new THREE.SphereGeometry(KULA, 60, 44), [])
  useFrame(({ clock }, dt) => { const til = p.current <= 28 ? -3 : -2.6 + ((p.current - 28) / 22) * 4.4, m = yfir.current; y.current += (til - y.current) * Math.min(1, dt * 0.9); e.u.value = y.current; if (m) { const r = Math.sqrt(Math.max(0.0001, KULA * KULA - y.current * y.current)); m.position.y = y.current + 0.02 * Math.sin(clock.elapsedTime * 2); m.scale.set(r, r, 1); m.visible = y.current > -2.75 } })
  return <group><Hluti geo={g.veggur} gerd={{ a: '#f0a898', b: '#c06a66', tid: 4, hryf: 0.02, gljai: 0.7 }} /><Hluti geo={g.blod} gerd={{ a: '#c02a30', b: '#7a1218', tid: 5, hryf: 0.02, gljai: 0.8 }} /><Hluti geo={g.gerd2} gerd={{ a: '#f0c06a', b: '#b07a2e', tid: 6, hryf: 0.03 }} />
    <mesh geometry={kula} material={e.m} renderOrder={4} raycast={() => null} /><mesh ref={yfir} rotation={[-Math.PI / 2, 0, 0]} renderOrder={5} raycast={() => null}><circleGeometry args={[1, 60]} /><meshPhysicalMaterial color="#ffe0c0" roughness={0.08} clearcoat={1} transparent opacity={0.55} side={THREE.DoubleSide} depthWrite={false} /></mesh>
    <Agnir n={90} litur="#ffd8a8" ljos={0.35} f={(i, t, o) => { if (slembi(i) > Math.max(0.06, (p.current - 7) / 26)) return false; const u = (slembi(i, 1) + t * 0.16) % 1, a = -0.3 - slembi(i, 2) * 2.5; if (p.current > 28 && i % 2) { const r = 3.25 - u * 1.3; o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.1 - slembi(i, 3) * 1.4) } else { const b = a - u * 0.35; o.position.set(Math.cos(b) * 3.1, Math.sin(b) * 3.1, 0.62) } o.scale.setScalar(Math.min(1, u / 0.1, (1 - u) / 0.1)) }}><sphereGeometry args={[0.06, 10, 8]} /></Agnir></group>
}
function Hlidrun({ a, children }: { a: number; children: ReactNode }) { const r = useRef<THREE.Group>(null); useFrame((_, dt) => { if (r.current) r.current.position.x += (a - r.current.position.x) * Math.min(1, dt * 1.6) }); return <group ref={r}>{children}</group> }

const KL: Horn = { fra: [0, 0.3, 15.5], a: [0, 0.1, 0] }, LU: Horn = { fra: [0.4, 4.1, 8.2], a: [0, 3.85, 0.1] }, BR: Horn = { fra: [0.4, 3.9, 12], a: [0, 3.8, 0] }, TA: Horn = { fra: [0.5, 3.8, 10], a: [0, 3.35, 0.1] }, BJ: Horn = { fra: [1.8, 1.4, 14.6], a: [0, -0.1, -1] }
export default function Bilun({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn0] = useState<Syn>(() => undirslod(SYNIR.map((x) => x[0]), 'prengsli')), [pr, setPr] = useState<Pr>('astmi'), [p, setP] = useState(0.5), [ventill, setVentill] = useState(false), [gat, setGat] = useState(false), [tp, setTp] = useState<Tappi>('litill'), [n, setN] = useState(0), [ha, setHa] = useState(7), r = useRef(0), h = useRef(7), S = PR[pr], f1 = S.vc * (1 - Math.exp(-S.k))
  const setSyn = (x: Syn) => { setSyn0(x); setP(x === 'krabb' ? 0 : 0.5); setGat(false); setVentill(false); setHa(7); r.current = 0 }
  useEffect(() => { nullstilla() }, [syn])
  useEffect(() => { AND.gat = gat ? 1 : 0; AND.takt = ventill && gat ? 30 : gat ? 20 : 12 }, [gat, ventill, syn])
  const met = 97 - 19 * p, st = Math.min(4, Math.floor(p * 5 + 0.02))
  const T: Record<Syn, ReactNode> = {
    prengsli: <><Takkar merki="Ástand" kostir={(Object.keys(PR) as Pr[]).map((k) => [k, PR[k].n])} gildi={pr} velja={setPr} /><h2>{pr === 'heil' ? 'Loftið þýtur út' : `${Math.round((f1 / S.vc) * 100)}% á fyrstu sekúndunni`}</h2><Mal>{S.x}</Mal>
      <Graf k={KV} anlykils xn="Sekúndur" lysing="Loft sem kemur út eftir dýpstu innöndun" ferlar={() => [{ n: 'Heilbrigð', l: '#8d6f6c', f: (x) => 4.6 * (1 - Math.exp(-1.61 * x)), brot: true }, { n: S.n, l: '#7fe0b0', f: (x) => S.vc * (1 - Math.exp(-S.k * x)) }]} punktur={() => [1, f1, `${f1.toFixed(1).replace('.', ',')} L`]} /><Mal className="smatt">{S.s} Brotna línan sýnir heilbrigð lungu. Ferlarnir eru einfaldaðir.</Mal></>,
    bolga: <><h2>{p < 0.15 ? 'Heilbrigt lunga' : p < 0.6 ? 'Hluti lungans fyllist af vökva' : 'Blaðið er orðið þétt'}</h2><Mal>{p < 0.15 ? <>Allar blöðrur eru fullar af lofti. <H b="Gu 518" /></> : <>Bakteríur gera himnuna leka og blöðrurnar fyllast af vökva og frumum. Blóðið rennur áfram fram hjá þeim en fær ekkert súrefni. <H b="Gu 518, 519" /></>}</Mal><Sledi n="Útbreiðsla" v={p} set={setP} gildi={p < 0.15 ? 'engin' : p < 0.6 ? 'hluti úr blaði' : 'allt neðra blaðið'} />
      <Maelar merki={[['Mettun í slagæðablóði', '#7fe0b0']]} f={() => [[(met - 60) / 40, `${Math.round(met)}%`]]} /><Mal className="smatt">Pneumókokkar eru algengasta orsökin. Sýkingin fylgir oft einu blaði en getur líka komið í blettum. Þegar heilt lunga er úr leik getur mettunin farið niður í 78%. <H b="Ro 487, 488; Gu 519" /></Mal></>,
    samfall: <><h2>{p < 0.15 ? 'Loftvegurinn er opinn' : 'Loftið hverfur og blaðið skreppur saman'}</h2><Mal>{p < 0.15 ? <>Loft berst í allar blöðrur. <H b="Gu 519" /></> : <>Slímtappi eða aðskotahlutur lokar berkjunni. Blóðið drekkur í sig loftið sem er fyrir innan og blöðrurnar falla saman. <H b="Gu 519; Ro 460" /></>}</Mal><Sledi n="Tími frá stíflu" v={p} set={setP} gildi={p < 0.15 ? 'enginn' : p < 0.6 ? 'stutt' : 'allt loftið farið'} />
      <Mal className="smatt">Æðarnar kreistast saman um leið, svo mest af blóðinu fer til heilbrigða hlutans. Þess vegna helst mettunin oft um 91%. <H b="Gu 519" /></Mal></>,
    loftbrjost: <><h2>{!gat ? 'Sogið heldur lunganu þöndu' : ventill ? 'Loftið kemst inn en ekki út' : 'Lungað fellur saman'}</h2><Mal>{!gat ? <>Í fleiðruholinu er lægri þrýstingur en í lunganu. Gat á brjóstvegg eða lunga eyðir muninum. <H b="Gu 465, 466; Gr 167" /></> : ventill ? <>Gatið virkar eins og einstefnuloki. Þrýstingurinn hækkar við hvern andardrátt og ýtir hjartanu og miðmætinu yfir í hina hliðina. Þetta er bráð lífshætta. <H b="Gr 167" /></> : <>Loft fyllir holið og teygjanleiki lungans dregur það inn að hilum. Hitt lungað andar áfram. <H b="Gu 466; Gr 167" /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => { setGat(!gat); setVentill(false) }}>{gat ? 'Loka og tæma loftið út' : 'Hvað ef gat kemur á fleiðruna?'}</button>{gat && <button type="button" onClick={() => setVentill(!ventill)}>{ventill ? 'Hafa gatið opið' : 'Hvað ef gatið lokast við útöndun?'}</button>}</div></>,
    vokvi: <><h2>{p < 0.12 ? 'Aðeins nokkrir millilítrar' : p < 0.6 ? 'Vökvinn safnast neðst' : 'Lungað hefur lítið pláss'}</h2><Mal>{p < 0.12 ? <>Vökvinn smyr himnurnar og sogæðar dæla umframvökva burt. <H b="Gu 483" /></> : <>Þetta er í raun bjúgur í fleiðruholinu. Vökvinn þrýstir lunganu upp og saman. <H b="Gu 483; Gr 167" /></>}</Mal><Sledi n="Vökvi" v={p} set={setP} gildi={p < 0.12 ? 'eðlilegur' : p < 0.6 ? 'nokkur' : 'mikill'} />
      <Mal className="smatt">Orsakirnar eru fjórar: stíflaðar sogæðar, hjartabilun, of lítið af próteinum í blóði eða bólga í fleiðrunni. <H b="Gu 483" /></Mal></>,
    tappi: <><Takkar merki="Stærð tappans" kostir={(Object.keys(TP) as Tappi[]).map((k) => [k, TP[k].n])} gildi={tp} velja={(k) => { setTp(k); setN(n + 1) }} /><h2>{TP[tp].h}</h2><Mal>{TP[tp].x} <H b={TP[tp].b} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => setN(n + 1)}>Senda annan af stað</button></div>
      <Mal className="smatt">Flestir tappar losna úr djúpum bláæðum í fótleggjum, fara í gegnum hægri hluta hjartans og festast í lungunum. Í rannsókn á 1.012 manns með lungnatappa fannst þó blóðtappi í djúpum bláæðum aðeins hjá um 7 af hverjum 10. <H b="Ro 482" r={['lee21pe']} /> Skyndileg mæði eða brjóstverkur kallar á 112.</Mal></>,
    bjugur: <><h2>{ha <= 14 ? 'Blöðrurnar eru þurrar' : ha <= 28 ? 'Sogæðarnar hafa enn undan' : ha < 45 ? 'Vökvi flæðir inn í blöðrurnar' : 'Lífshætta á innan við hálftíma'}</h2><Mal>{ha <= 14 ? <>Þrýstingurinn í háræðunum er lágur en próteinin í blóðinu halda vökvanum fast inni. <H b="Gu 481, 482" /></> : ha <= 28 ? <>Vökvinn sem lekur út fer í millivefinn og sogæðarnar taka við. Öryggisbilið er um 21 mmHg. <H b="Gu 482, 483" /></> : <>Nú er þrýstingurinn meiri en próteinin ráða við. Blöðrurnar fyllast og súrefnið kemst ekki að blóðinu. <H b="Gu 482, 483" /></>}</Mal><Sledi n="Þrýstingur í háræðum lungna" v={ha} set={setHa} min={7} max={50} step={1} gildi={`${ha} mmHg`} />
      <Mal className="smatt">Algengasta orsökin er bilun í vinstri hluta hjartans. Blóðið hleðst þá upp fyrir aftan hann, alla leið til lungnanna. Hækki þrýstingurinn hægt geta sogæðarnar tífaldað afköstin. <H b="Gu 482, 483" /></Mal></>,
    krabb: <><p className="talning">Stig {st + 1} af 5</p><h2>{STIG[st][0]}</h2><Mal className="lagmark">{STIG[st][1]}</Mal><Sledi n="Margra ára reykingar" v={p} set={setP} /><Mal className="smatt">Fólk sem reykir er um 25 sinnum líklegra til að deyja úr lungnakrabbameini en þau sem hafa aldrei reykt. Flest sem reykja fá það samt ekki, svo erfðir skipta líka máli. Í Japan er áætlað að um 15 af hverjum 100 körlum og 7 af hverjum 100 konum sem reykja deyi úr því. <H b="Ro 505" r={['thun13', 'hori20']} /></Mal></>,
  }
  const horn = syn === 'prengsli' ? KL : syn === 'loftbrjost' ? BR : syn === 'tappi' ? TA : syn === 'bjugur' ? BJ : LU
  return <Leiksvid {...ramma} lykill={syn + (syn === 'prengsli' ? pr : syn === 'loftbrjost' ? `${gat}${ventill}` : syn === 'tappi' ? tp : syn === 'krabb' ? st : '')} blad={<><Takkar merki="Vandi" kostir={SYNIR as unknown as [Syn, string][]} gildi={syn} velja={setSyn} />{T[syn]}</>}>
    <Strigi key={syn} horn={horn} hlidrun={0.12} min={2} max={30} ljomi={0.25} lysing={SYNIR.find((x) => x[0] === syn)![1]}><Suspense fallback={null}><Elta r={r} til={p} hradi={2.2} /><Elta r={h} til={ha} hradi={3} />
      {syn === 'prengsli' && <Klasi a={pr} />}
      {(syn === 'bolga' || syn === 'samfall') && <><Lunga1 birta={syn === 'bolga' ? 0.35 : 0.45} bolga={syn === 'bolga' ? r : undefined} samfall={syn === 'samfall' ? r : undefined} /><Berkjur smaar={false} /><Hjarta />{syn === 'samfall' && p >= 0.1 && <mesh position={[-0.47, 3.78, -0.08]}><sphereGeometry args={[0.1, 24, 18]} /><meshPhysicalMaterial color="#c9d06a" roughness={0.2} clearcoat={1} emissive="#c9d06a" emissiveIntensity={0.2} /></mesh>}{!MJO && p >= 0.15 && <Merki position={syn === 'bolga' ? [-0.95, 3.15, 0.3] : [-0.47, 3.78, 0.05]} hlid={-110} texti={syn === 'bolga' ? 'Hér er ekkert loft lengur' : 'Slímtappi'} flokkur="lina" />}</>}
      {syn === 'loftbrjost' && <><Brjost rif={0.3} lunga={0.9} /><Hlidrun a={gat && ventill ? -0.42 : 0}><Hjarta /></Hlidrun>{!MJO && gat && <Merki position={[0.85, 4.3, 0.5]} hlid={110} texti="Loft í fleiðruholi" flokkur="lina" />}</>}
      {syn === 'vokvi' && <><IFleidru b={() => 0.15} vokvi={() => r.current} /><Berkjur smaar={false} /><Hjarta />{!MJO && p > 0.12 && <Merki position={[-0.95, 2.95 + 0.3 * p, 0.5]} hlid={-100} texti="Vökvi" flokkur="lina" />}</>}
      {syn === 'tappi' && <><Tappinn key={`${tp}${n}`} t={tp} /><Aedar puls={0.35} birta={0.6} /><Hjarta birta={0.55} /></>}
      {syn === 'bjugur' && <><Vokvablodra p={h} />{!MJO && <Merki position={[2.9, -1.9, 0.4]} hlid={90} texti="Háræð" flokkur="lina" />}</>}
      {syn === 'krabb' && <><Blodin birta={0.2} /><Berkjur /><Aexlid s={r} />{!MJO && p > 0.78 && <><Merki position={[-0.62, 4.32, 0.5]} hlid={-150} texti="Æxli" flokkur="lina" /><Merki position={[-0.15, 4.18, 0.2]} hlid={190} texti="Eitlar við hilum" flokkur="lina" /></>}</>}
    </Suspense></Strigi>
  </Leiksvid>
}
