import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hofud } from '../eyra/Hofud'
import { Aed, Hluti, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { glerefni, Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { bladra, gangur, kjarnar, saman, type Fruman } from './frumur'
import { BEIN, TONN, VANGAGANGUR } from './hlutar'
import { Brjostid, GERDIR, Hofudid, MJO } from './Likon'
import { Maelar } from './Maelar'
import { BLEDLAR, GREINAR } from './mjolkurtre'

type Syn = 'thurrkur' | 'steinn' | 'hettusott' | 'brjostabolga'
const SYNIR: [Syn, string][] = [['thurrkur', 'Munnþurrkur'], ['steinn', 'Steinn í gangi'], ['hettusott', 'Hettusótt'], ['brjostabolga', 'Brjóstabólga']]
const EITIL = '#7aa8ff', HREIN = '#9adcff'

/* ---------- Heilkenni Sjögrens: vefurinn í smásjá ---------- */
const MIDJUR: P3[] = [[-4.4, 0, 0], [-5.4, 4.9, -2.6], [-1.2, 5, -3.2], [-5.6, -4.8, -2.6], [-0.8, -4.7, -3]], HOPAR = 6, EITLAR = 230
function Vefurinn({ p, orva }: { p: number; orva: boolean }) {
  /** Frumunum er skipt í hópa eftir því hvenær þær hverfa. */
  const g = useMemo(() => {
    const hopar: Fruman[][] = Array.from({ length: HOPAR }, () => []), mid = new Map<Fruman, THREE.Vector3>(); let n = 0
    MIDJUR.forEach((m, j) => { const M = new THREE.Vector3(...m); for (const f of bladra(28, 0.8, 2.25, (c) => (j ? true : c.z < 0.75 && !(c.x > 1.05 && Math.hypot(c.y, c.z) < 1.05)), { nakv: j ? 5 : 7 })) { f.geo.translate(...m); mid.set(f, M); f.c.add(M); hopar[Math.floor(slembi(n++, 21) * HOPAR)].push(f) } })
    const d = gangur(-2, 11, 0.78, 1.75, 10, 9, 1.05, { k: 0.13, bil: 0.02 })
    return { f: hopar.map(saman), k: hopar.map((h) => saman(h.map((x) => { const m = mid.get(x)!, q = x.c.clone().sub(m).multiplyScalar(1.26).add(m); return { c: x.c, geo: new THREE.SphereGeometry(0.25, 14, 10).translate(q.x, q.y, q.z) } }))), d: saman(d), dk: kjarnar(d, 0.22, (c) => [c.x, c.y * 1.05, c.z * 1.05]) }
  }, [])
  /** Eitilfrumurnar safnast fyrst í kringum ganginn og síðan að blöðrunum. */
  const stadir = useMemo(() => Array.from({ length: EITLAR }, (_, i) => {
    if (i < 90) { const w = 0.9 + slembi(i, 4) * 4.4, r = 2.15 + 0.9 * slembi(i, 5); return new THREE.Vector3(-1.6 + slembi(i, 6) * 9, Math.sin(w) * r, Math.cos(w) * r) }
    const v = new THREE.Vector3(slembi(i, 1) - 0.5, slembi(i, 2) - 0.5, slembi(i, 3) - 0.5).normalize(), m = new THREE.Vector3(...MIDJUR[i % MIDJUR.length]).addScaledVector(v, 1.5 + 1.5 * slembi(i, 5)); m.z = Math.min(m.z, 1.5); return m
  }), [])
  const P = useMjukt(p, 1.6), O = useMjukt(orva ? 1 : 0, 1.4), v = useMemo(() => new THREE.Vector3(), []), ae = useMemo(() => ror([[-9, 2.6, -4.6], [-3, 2.3, -4.4], [2, 3.4, -3.4], [6, 3.1, -3], [11, 4, -4]], 0.5, 90, 16), [])
  const leid = (i: number, t: number, o: THREE.Object3D) => { const u = Math.max(0, Math.min(1, (P.current * 1.15 - 0.95 * (i / EITLAR)) * 7)); if (P.current < 0.05 || u < 0.01) return false; const q = stadir[i]; v.set(q.x * 0.6 + 2, 3.2, -3.4); o.position.copy(v).lerp(q, u); o.position.x += 0.06 * Math.sin(t + i); o.position.y += 0.06 * Math.cos(t * 0.9 + i * 2); o.scale.setScalar((0.85 + 0.3 * slembi(i, 8)) * Math.min(1, u * 4)) }
  return <group>
    {g.f.map((x, i) => { const e = p > (i + 1) / HOPAR; return <group key={i}><Hluti geo={x} gerd={{ a: '#d86a7a', b: '#8a3a54', tid: 3.4, hryf: 0.012, blodrur: 0.5, btid: 7 }} birta={e ? 0 : 0.95} litur={p > (i + 0.4) / HOPAR ? '#9a7068' : undefined} /><Hluti geo={g.k[i]} gerd={{ a: '#5a3a8a', b: '#341e5c', tid: 5 }} birta={e ? 0 : 1} /></group> })}
    <Hluti geo={g.d} gerd={{ a: '#d8a070', b: '#8e5c3c', tid: 1.6, hryf: 0.012 }} litur={p > 0.6 ? '#b07858' : undefined} /><Hluti geo={g.dk} gerd={{ a: '#5a3a8a', b: '#341e5c', tid: 5 }} />
    <Aed geo={ae} litur="#c03a3a" dokk="#7a1a1e" ljos="#ff8a7a" puls={0.4} hradi={0.6} />
    <Agnir n={EITLAR} litur={EITIL} gegn={0.5} ljos={0.12} f={leid}><sphereGeometry args={[0.36, 20, 14]} /></Agnir><Agnir n={EITLAR} litur="#3e4ea8" ljos={0.15} f={leid}><sphereGeometry args={[0.27, 16, 12]} /></Agnir>
    <Fljot leid={[[-4.4, 0, 0], [-2.6, 0, 0.1], [2, 0, 0.1], [9, 0, 0.1]]} n={150} litur={HREIN} magn={() => (1 - 0.96 * P.current) * (0.55 + 0.45 * O.current)} r={0.12} hradi={orva ? 0.19 : 0.12} dreif={0.42} ljos={0.25} />
    {!MJO && <><Merki position={[-4.4, 2.3, 0]} hlid={0} texti="Kirtilblaðra" flokkur="daufur" /><Merki position={[7, 1.9, 0]} texti="Gangur" flokkur="daufur" />{p > 0.25 && <Merki position={[1.5, -2.6, 0.6]} hlid={120} texti="Eitilfrumur" flokkur="lina" />}</>}
  </group>
}

/* ---------- Steinn í vangakirtilsgangi ---------- */
interface Thryst { p: number; r: number }
const STEINN: P3 = [-6.2, -2.12, 4.95], BAK: P3[] = [VANGAGANGUR[0], VANGAGANGUR[1], [-6.22, -2.1, 4.88]], INNI: P3[] = [[-5.5, -3.6, 1.9], [-5.8, -2.8, 3], ...BAK], FRAM: P3[] = [STEINN, ...VANGAGANGUR.slice(2), [-2.8, -4.4, 6], [-2.4, -5, 6.4]]
function Steinninn({ s, steinn, sitrona }: { s: MutableRefObject<Thryst>; steinn: boolean; sitrona: boolean }) {
  const st = useMemo(() => { const g = new THREE.IcosahedronGeometry(1, 5), P = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const k = 1 + 0.12 * Math.sin(v.x * 5 + 1) * Math.sin(v.y * 6) * Math.cos(v.z * 5) + 0.05 * Math.sin(v.x * 13 + v.z * 9); P.setXYZ(i, v.x * k, v.y * k * 0.85, v.z * k * 1.35) } g.computeVertexNormals(); return g }, [])
  const bak = useMemo(() => ror(BAK, 0.2, 40, 16), []), gb = useRef<THREE.Mesh>(null), gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffd890', roughness: 0.25, clearcoat: 1, transparent: true, opacity: 0, envMapIntensity: 0.4, depthWrite: false }), [])
  useFrame((_, dt) => { const x = s.current, k = Math.min(dt, 0.05); x.r += ((sitrona ? (steinn ? 0.04 : 1) : steinn ? 0.02 : 0.08) - x.r) * k * 1.6; x.p += ((steinn ? (sitrona ? 1 : 0.12) : 0) - x.p) * k * (sitrona ? 0.7 : 0.45); gler.opacity = Math.min(0.75, x.p); if (gb.current) gb.current.visible = x.p > 0.02 })
  return <group>
    <Hofudid hud={0.3} kjalki={0.45} kupa={0.85} gangar={steinn ? 0.1 : sitrona ? 1.6 : 0.4} bolga={steinn && sitrona ? 1.24 : 1} />
    <mesh ref={gb} geometry={bak} material={gler} raycast={() => null} />
    {steinn && <group position={STEINN} rotation={[0.1, -0.3, 0]} scale={0.21}><Hluti geo={st} gerd={{ a: '#f0e6cc', b: '#b8a274', tid: 2.4, hryf: 0.05, gljai: 0.2 }} /></group>}
    <Fljot leid={INNI} n={50} litur={HREIN} magn={() => (sitrona ? 1 : 0.2)} r={0.055} hradi={0.22} dreif={0.07} ljos={0.6} />
    <Fljot leid={FRAM} n={60} litur={HREIN} magn={() => s.current.r} r={0.055} hradi={0.22} dreif={0.07} ljos={0.6} />
    {!MJO && <>{steinn && <Merki position={STEINN} hlid={120} texti="Munnvatnssteinn" flokkur="lina" />}<Merki position={[-6.2, -3.9, 2.2]} hlid={-120} texti="Vangakirtill" flokkur="lina" /></>}
  </group>
}

/* ---------- Hettusótt ---------- */
const veirugeo = () => mergeGeometries([new THREE.IcosahedronGeometry(1, 3), ...Array.from({ length: 26 }, (_, i) => { const y = 1 - (2 * i + 1) / 26, r = Math.sqrt(1 - y * y), d = new THREE.Vector3(Math.cos(i * 2.4) * r, y, Math.sin(i * 2.4) * r); return new THREE.CapsuleGeometry(0.075, 0.28, 3, 6).toNonIndexed().applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d)).translate(...d.multiplyScalar(1.16).toArray()) })])!.scale(0.15, 0.15, 0.15)
const VM: P3 = [-5, -3.2, 1.8]
function Kirtilhlid({ x, k }: { x: 1 | -1; k: number }) {
  const g = useNet('utkirtlar'), s = useMjukt(1 + 0.42 * k, 1), r = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const q = s.current * (1 + 0.012 * k * Math.sin(clock.elapsedTime * 3)); r.current?.scale.set(1 + (q - 1) * 1.5, q, q) })
  return <group scale={[x, 1, 1]}><group position={VM}><group ref={r}><group position={VM.map((v) => -v) as P3}><Hluti geo={g.vangakirtill} gerd={GERDIR.vanga} litur={k > 0.3 ? '#ea6a56' : undefined} valid={k > 0.3} /></group></group></group><Hluti geo={g.kjalkakirtill} gerd={GERDIR.kjalka} /><Hluti geo={g.tungudalskirtill} gerd={GERDIR.tungu} /></group>
}
function Hettusottin({ k }: { k: number }) {
  const g = useNet('utkirtlar'), v = useMemo(veirugeo, []), K = useMjukt(k, 1.2)
  return <group><Hofud gler styrkur={0.55} /><Hluti geo={g.kupa} gerd={BEIN} birta={0.5} /><Hluti geo={g.kjalki} gerd={BEIN} birta={0.75} /><Hluti geo={g.tennurefri} gerd={TONN} birta={0.8} /><Hluti geo={g.tennurnedri} gerd={TONN} birta={0.9} />
    <Kirtilhlid x={1} k={k} /><Kirtilhlid x={-1} k={k} />
    <Agnir n={64} litur="#a8e05a" ljos={0.2} f={(i, t, o) => { if (slembi(i, 9) > K.current) return false; const h = i % 2 ? 1 : -1, w = slembi(i, 1) * 6.283 + t * 0.15 * (slembi(i, 2) - 0.5), y = (slembi(i, 3) - 0.5) * 5.6; o.position.set(h * (-5.9 - 0.8 * slembi(i, 4) * Math.cos(y * 0.5)), -3.2 + y, 1.9 + Math.cos(w) * 1.6); o.rotation.set(t * 0.3 + i, t * 0.2, i); o.scale.setScalar(0.8 + 0.4 * slembi(i, 5)) }}><primitive object={v} attach="geometry" /></Agnir>
    {!MJO && <Merki position={[-7.4, -3.4, 2.4]} hlid={-110} texti="Vangakirtill" flokkur="lina" />}
  </group>
}

/* ---------- Brjóstabólga ---------- */
const LOBUS = 6
/** Klasi af hnettlum. */
const klasi = () => mergeGeometries([[0, 0, 0], [0.15, 0.05, 0.02], [-0.08, 0.13, 0.04], [0.05, -0.14, 0.06], [0.08, 0.1, 0.14], [-0.13, -0.05, 0.1]].map((p) => new THREE.SphereGeometry(0.085, 14, 10).translate(p[0], p[1], p[2])))!
function Bolgan({ p, lyf }: { p: number; lyf: boolean }) {
  const { leidir, mid } = useMemo(() => { const g = GREINAR.filter((x) => x.lobus === LOBUS), b = BLEDLAR.filter((x) => x.lobus === LOBUS), m = b.reduce((a, x) => a.add(x.p), new THREE.Vector3()).divideScalar(b.length); return { mid: m, leidir: b.map((x): P3[] => [g[0].p[0], g[0].p[2], g[1].p[g[1].p.length - 1], [x.p.x - 0.15, x.p.y, x.p.z]]) } }, [])
  const B = useMjukt(lyf ? 0 : Math.min(1, p * 2.2), lyf ? 0.5 : 1.4), I = useMjukt(Math.max(0, (p - 0.3) / 0.7) * (lyf ? 0.25 : 1), 0.8), G = useMemo(klasi, []), raud = useRef<THREE.Group>(null), gler = useMemo(() => glerefni('#ff4a3a', 1), [])
  const sp = useMemo(() => mergeGeometries([ror([[-0.12, -0.62, 6.0], [-0.16, -0.75, 6.22], [-0.14, -0.86, 6.3]], 0.03, 20, 6), ror([[-0.14, -1.3, 5.9], [-0.17, -1.15, 6.18], [-0.14, -1.02, 6.32]], 0.03, 20, 6)])!, [])
  useFrame(({ clock }) => { if (raud.current) { raud.current.visible = I.current > 0.02; raud.current.scale.setScalar((0.6 + 0.4 * I.current) * (1 + 0.025 * Math.sin(clock.elapsedTime * 4))) } })
  return <group><Brjostid stig={{ gangar: 1, bledlar: 0.9, mjolk: 0.9 }} />
    <Hluti geo={sp} gerd={{ a: '#ff4a3a', b: '#8a1a14', tid: 6 }} valid />
    {leidir.map((l, i) => <Fljot key={i} leid={l} n={14} litur="#f0c840" magn={() => B.current * 0.8} hradi={0.08} dreif={0.07} ljos={0.25}><primitive object={G} attach="geometry" /></Fljot>)}
    <Agnir n={90} litur="#f0c840" ljos={0.2} f={(i, t, o) => { if (i / 90 > B.current * 1.6 - 0.5) return false; const b = leidir[i % leidir.length][3], w = i * 2.4; o.position.set(-0.3 - 0.25 * slembi(i, 1), b[1] + Math.cos(w) * 0.4 * slembi(i, 2), b[2] + Math.sin(w) * 0.4 * slembi(i, 2)); o.rotation.set(i, t * 0.2, i) }}><primitive object={G} attach="geometry" /></Agnir>
    {/* Daufkyrningar koma úr blóðinu í brjóstveggnum */}
    <Agnir n={60} litur="#ece6ff" gegn={0.85} ljos={0.15} f={(i, t, o) => { const u = (slembi(i, 3) + t * 0.05) % 1; if (slembi(i, 4) > I.current) return false; const e = Math.min(1, u * 1.6), a = i * 2.4; o.position.set(-0.45, 1.2 + e * (mid.y - 1.2) + Math.cos(a) * (0.5 + 1.1 * e * slembi(i, 5)), 0.2 + e * (mid.z - 0.2) + Math.sin(a) * (0.3 + 1.2 * e * slembi(i, 6))); o.scale.set(1 + 0.2 * Math.sin(t * 2 + i), 1 - 0.15 * Math.sin(t * 2 + i), 1).multiplyScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><sphereGeometry args={[0.17, 18, 14]} /></Agnir>
    <group ref={raud} position={[-0.1, mid.y, mid.z]}><mesh material={gler} raycast={() => null} renderOrder={5}><sphereGeometry args={[2.1, 40, 28]} /></mesh></group>
    {!MJO && <><Merki position={[-0.2, -0.9, 6.3]} hlid={70} texti="Sprungur í geirvörtu" flokkur="lina" />{p > 0.25 && !lyf && <Merki position={[-0.4, mid.y, mid.z]} hlid={190} texti="S. aureus" flokkur="lina" />}{p > 0.6 && !lyf && <Merki position={[-0.5, mid.y - 1.6, mid.z - 1]} hlid={-150} texti="Daufkyrningar" flokkur="lina" />}</>}
  </group>
}

const HORN: Record<Syn, Horn> = {
  thurrkur: { fra: MJO ? [1.6, 6, 33] : [2.4, 5, 22], a: [MJO ? 1.4 : 0.4, MJO ? -4 : -0.2, 0] },
  steinn: { fra: MJO ? [-27, 0, 18] : [-19, 0, 15], a: MJO ? [-3, -6, 3.6] : [-3.4, -3, 3.4] },
  hettusott: { fra: MJO ? [-5, 0, 46] : [-9, 1, 33], a: MJO ? [0, -5, 0] : [-1.6, -1, 0] },
  brjostabolga: { fra: MJO ? [-34, 5, 13] : [-24, 4, 10], a: MJO ? [0, -3.4, 1.8] : [0, 0.4, 2] },
}
export default function Bilun({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn0] = useState<Syn>(() => undirslod(['thurrkur', 'steinn', 'hettusott', 'brjostabolga'] as const, 'thurrkur')), [p, setP] = useState(0.45), [orva, setOrva] = useState(false), [steinn, setSteinn] = useState(true), [sitrona, setSitrona] = useState(false), [veik, setVeik] = useState(true), [lyf, setLyf] = useState(false), s = useRef<Thryst>({ p: 0, r: 0 })
  const setSyn = (x: Syn) => { setSyn0(x); setP(x === 'brjostabolga' ? 0.2 : 0.45); setLyf(false); setOrva(false); setSitrona(false) }, eftir = 1 - 0.95 * p
  const B: Record<Syn, ReactNode> = {
    thurrkur: <><h2>{orva ? 'Frumurnar sem eftir eru vinna meira' : p < 0.12 ? 'Heilbrigður kirtill' : p < 0.6 ? 'Eitilfrumur ráðast á kirtlana' : 'Munnur og augu þorna'}</h2>
      <Mal>{orva ? <>Pílókarpín og cevímelín virkja M3-viðtaka á frumunum. Þær losa þá meira en það gagnast bara á meðan nógu margar frumur eru eftir. <H b="RD 166" /></> : p < 0.12 ? <>Blöðrurnar eru heilar og munnvatnið skolar munninn allan daginn. <H b="Gu 776" /></> : p < 0.6 ? <>Í heilkenni Sjögrens ræðst ónæmiskerfið á munnvatns- og tárakirtla. Talið er að T-frumur bregðist við einhverju í frumum ganganna. <H b="Ro 131, 132" /></> : <>Tennur skemmast frekar, sveppasýkingar í munni verða algengari og erfiðara er að kyngja og tala. Hornhimnan getur fengið sár. <H b="Ro 132, 555" /></>}</Mal>
      <Sledi n="Framvinda" v={p} set={setP} gildi={p < 0.12 ? 'engin' : p < 0.4 ? 'byrjun' : p < 0.75 ? 'meiri' : 'mikil'} />
      <div className="takkar"><button type="button" className="adal" aria-pressed={orva} onClick={() => setOrva(!orva)}>Virkja M3-viðtaka</button></div>
      <div className="lifrarmaelar">{([['Kirtilfrumur', eftir, '#ff8a9a'], ['Eitilfrumur', p, EITIL], ['Munnvatn', eftir * (orva ? 1 : 0.55), HREIN]] as const).map(([n, v, c]) => <div key={n}><span>{n}</span><i><em style={{ width: `${v * 100}%`, background: c, opacity: 0.6, transition: 'width .5s' }} /></i></div>)}</div>
      <Mal className="smatt">Algengasta orsök munnþurrks er samt lyf, til dæmis andkólínvirk lyf, sum þunglyndislyf og andhistamín. Geislameðferð getur líka skemmt kirtlana. <H b="Ro 555" /></Mal></>,
    steinn: <><h2>{!steinn ? 'Munnvatnið rennur aftur' : sitrona ? 'Munnvatnið kemst ekki út' : 'Steinn situr í ganginum'}</h2>
      <Mal>{!steinn ? <>Þegar steinninn er framarlega í ganginum er stundum hægt að ná honum með litlum skurði innan á kinninni. <H b="Gr 913" /></> : sitrona ? <>Kirtillinn losar munnvatn en gangurinn er stíflaður. Það veldur miklum verk. <H b="Gr 913" /></> : <>Steinar í vangakirtli sitja oftast í aðalganginum eða þar sem gangarnir mætast. Prófaðu að setja sítrónu í munninn. <H b="Gr 913" /></>}</Mal>
      <div className="takkar"><button type="button" className="adal" aria-pressed={sitrona} onClick={() => setSitrona(!sitrona)}>{sitrona ? 'Skola munninn' : 'Sítróna'}</button><button type="button" onClick={() => setSteinn(!steinn)}>{steinn ? 'Fjarlægja steininn' : 'Setja stein aftur'}</button></div>
      <Maelar merki={[['Þrýstingur í kirtli', '#ff8a6a'], ['Munnvatn út í munn', HREIN]]} f={() => [[s.current.p, s.current.p > 0.5 ? 'verkur' : ''], [s.current.r]]} />
      <Mal className="smatt">Stíflaður gangur sýkist oft í kjölfarið. Ofþornun og lítið munnvatn auka líka hættu á sýkingu. <H b="Ro 555" /></Mal></>,
    hettusott: <><h2>{veik ? 'Veira lætur vangakirtlana bólgna' : 'Engin sýking'}</h2>
      <Mal>{veik ? <>Hettusóttarveiran leggst á munnvatnskirtlana, mest á vangakirtlana. Bólgufrumur safnast í vefinn og kirtlarnir stækka. Smitið berst með munnvatni. <H b="Ro 318, 555" /></> : <>Vangakirtlarnir liggja framan við eyrun og fram á tyggjavöðvana. <H b="Gr 911" /></>}</Mal>
      <Takkar merki="Ástand" kostir={[['nei', 'Heilbrigt'], ['ja', 'Hettusótt']]} gildi={veik ? 'ja' : 'nei'} velja={(x) => setVeik(x === 'ja')} />
      <Mal className="smatt">Hjá börnum gengur hettusótt oftast yfir af sjálfu sér. Fullorðnir geta fengið bólgu í bris eða eistu. MMR-bóluefnið er með lifandi, veiklaðri veiru. <H b="Ro 555; Ja 701" /></Mal></>,
    brjostabolga: <><h2>{lyf ? 'Bakteríunum fækkar' : p < 0.3 ? 'Bakteríur komast inn um sprungur' : p < 0.7 ? 'Þær setjast að í kirtlinum' : 'Hluti brjóstsins bólgnar'}</h2>
      <Mal>{lyf ? <>Sýklalyf stöðva bakteríurnar og bólgan hjaðnar. Án meðferðar geta myndast graftarkýli í brjóstinu. <H b="Ro 707" /></> : p < 0.3 ? <>Húðin á geirvörtunni getur sprungið á fyrstu vikum brjóstagjafar. Þá eiga bakteríur greiða leið inn um gangana, oftast Staphylococcus aureus. <H b="Ro 707" /></> : p < 0.7 ? <>Bakteríurnar berast eftir göngunum inn í kirtilvefinn og fjölga sér þar. <H b="Ro 707" /></> : <>Daufkyrningar streyma úr blóðinu að bakteríunum. Svæðið verður aumt og stundum myndast eitt eða fleiri graftarkýli. <H b="Ro 707" /></>}</Mal>
      <Sledi n="Framvinda" v={p} set={(x) => { setP(x); setLyf(false) }} gildi={p < 0.3 ? 'byrjun' : p < 0.7 ? 'sýking' : 'bólga'} />
      <div className="takkar"><button type="button" className="adal" aria-pressed={lyf} onClick={() => setLyf(!lyf)}>Sýklalyf</button></div>
      <Mal className="smatt">Bráð brjóstabólga eykur ekki hættu á krabbameini. <H b="Ro 707" /></Mal></>,
  }
  return <Leiksvid {...ramma} lykill={`${syn}${orva}${steinn}${sitrona}${veik}${lyf}`} blad={<><Takkar merki="Vandi" kostir={SYNIR} gildi={syn} velja={setSyn} />{B[syn]}</>}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={6} max={90} ljomi={0.22} lysing={SYNIR.find((x) => x[0] === syn)![1]}><Suspense fallback={null}>{syn === 'thurrkur' ? <Vefurinn p={p} orva={orva} /> : syn === 'steinn' ? <Steinninn s={s} steinn={steinn} sitrona={sitrona} /> : syn === 'hettusott' ? <Hettusottin k={veik ? 1 : 0} /> : <Bolgan p={p} lyf={lyf} />}</Suspense></Strigi>
  </Leiksvid>
}
