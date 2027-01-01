import { useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { aSjonu, MJO, Snidauga } from './Auga'
import './auga.css'
import { AUGA, HORN_X, MM } from './form'
import { tala } from './ljosfraedi'

type Syn = 'hringras' | 'taug'
/** Rennsli út = þrýstingur / viðnám. Við 15 mmHg og 2,5 µl á mínútu er viðnámið 6. */
const VIDNAM = 15 / 2.5
/** Leið vökvans í mm: frá brárklökkum, undir lithimnu, um sjáaldrið, út í hornið, í gegnum síuna og út í bláæð. */
const LEID: [number, number][] = [[-7.75, 6.0], [-8.7, 5.85], [-9.0, 4.9], [-9.25, 3.6], [-9.62, 2.4], [-10.1, 1.55], [-11.1, 1.5], [-11.7, 2.5], [-11.25, 3.9], [-10.5, 5.0], [-10.15, 5.5], [-10.28, 5.98], [-10.45, 6.42], [-10.2, 7.3], [-9.3, 8.6], [-8.4, 9.7]]
const SIA = 10 / (LEID.length - 1), SKURDUR = 12 / (LEID.length - 1)
function Streymi({ flaedi, sia }: { flaedi: () => number; sia: () => number }) {
  const c = useMemo(() => new THREE.CatmullRomCurve3(LEID.map(([x, r]) => new THREE.Vector3(x * MM, r * MM, 0)), false, 'centripetal').getPoints((LEID.length - 1) * 12), []), N = 460, u = useMemo(() => Float32Array.from({ length: N }, (_, i) => slembi(i, 1)), []), a = new THREE.Vector3()
  return <Agnir n={N} litur="#7fdcff" r={0.016} ljos={0.55} f={(i, _t, o, dt) => {
    const f = flaedi() / 2.5, s = sia(), k = u[i], hr = k < SIA ? 0.055 : k < SKURDUR ? 0.045 / Math.sqrt(s) : 0.075
    u[i] += dt * hr * Math.max(0.05, f) * (0.8 + 0.4 * slembi(i, 4)); if (u[i] >= 1) u[i] -= 1
    const q = u[i] * (c.length - 1), n = Math.min(c.length - 2, Math.floor(q)); a.copy(c[n]).lerp(c[n + 1], q - n)
    const sk = i % 5 < 3, h = sk ? (i % 2 ? 0 : Math.PI) : slembi(i, 7) * Math.PI, dr = u[i] > SIA - 0.04 && u[i] < SKURDUR + 0.1 ? 0.02 : 0.055, r = a.y + (slembi(i, 2) - 0.5) * 2 * dr * (u[i] > SKURDUR ? 0.4 : 1)
    o.position.set(a.x + (slembi(i, 3) - 0.5) * 2 * dr * (u[i] > SKURDUR ? 0.4 : 1), r * Math.cos(h), sk ? 0.035 + 0.03 * slembi(i, 8) : -r * Math.sin(h)); o.scale.setScalar(Math.min(1, u[i] * 30, (1 - u[i]) * 14))
  }} />
}
/** Sían í horninu, hringrásarstokkurinn og æðarnar út. Þrengist þegar viðnámið vex. */
function Sian({ sia, op }: { sia: () => number; op: boolean }) {
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0d8b0', roughness: 0.5, emissive: '#c89a5a', emissiveIntensity: 0.1 }), []), sk = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#4a78d8', emissive: '#3a62c8', emissiveIntensity: 0.35, roughness: 0.3, clearcoat: 1 }), []), r = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), g = useMemo(() => new THREE.CapsuleGeometry(1, 1, 3, 6), []), N = 900
  const ut = useMemo(() => [1, -1].map((h) => ror([[-10.45, 6.42], [-10.2, 7.3], [-9.3, 8.6], [-8.4, 9.7], [-7.2, 10.5]].map(([x, q]) => [x * MM, h * q * MM, 0.03] as P3), 0.035, 30, 10)), []), hringur = useMemo(() => { const p: P3[] = []; for (let i = 0; i <= 40; i++) { const f = (i / 40) * Math.PI; p.push([-10.45 * MM, 6.42 * MM * Math.cos(f), -6.42 * MM * Math.sin(f) + 0.02]) } return ror(p, 0.062, 120, 14) }, []), gat = useMemo(() => ror([[-10.6, 5.0], [-10.9, 6.6], [-10.2, 8.4]].map(([x, q]) => [x * MM, q * MM, 0.05] as P3), 0.05, 20, 12), [])
  useFrame(() => { const q = r.current; if (!q) return; const s = Math.min(1, (sia() - 1) / 3.5); m.color.set('#f0d8b0').lerp(new THREE.Color('#a8744a'), s)
    for (let i = 0; i < N; i++) { const h = i < 260 ? (i % 2 ? 0 : Math.PI) + (i % 2 ? 1 : -1) * 0.006 * slembi(i, 9) : slembi(i, 1) * Math.PI, a = slembi(i, 2), b = slembi(i, 3), x = (-10.5 + 0.62 * a) * MM, y = (5.45 + 0.72 * b) * MM; o.position.set(x, y * Math.cos(h), -y * Math.sin(h) + (i < 260 ? 0.02 : 0)); o.rotation.set(0, 0, 0.9 + (slembi(i, 5) - 0.5) * 2.4); const d = 0.0055 + 0.0075 * s * slembi(i, 6); o.scale.set(d, 0.018 + 0.02 * slembi(i, 7), d); o.updateMatrix(); q.setMatrixAt(i, o.matrix) } q.instanceMatrix.needsUpdate = true })
  return <group><instancedMesh ref={r} args={[g, m, N]} frustumCulled={false} raycast={() => null} /><mesh geometry={hringur} material={sk} />{ut.map((x, i) => <Aed key={i} geo={x} litur="#5a86e0" dokk="#2c4a9c" ljos="#a8e4ff" puls={0.7} hradi={0.8} />)}{op && <Aed geo={gat} litur="#8fe0ff" dokk="#4a9cc8" ljos="#dff8ff" puls={1.4} hradi={1.6} />}</group>
}
/** Þræðir hnoðfrumnanna safnast í sjóntaugina. Hár þrýstingur klemmir þá þar sem þeir fara út. */
function Thraedirnir({ eftir, klemma }: { eftir: () => number; klemma: () => number }) {
  const N = 88, E = useMemo(() => Array.from({ length: N }, () => new THREE.MeshPhysicalMaterial({ color: '#ffe2a0', emissive: '#ffb84a', emissiveIntensity: 0.3, roughness: 0.4 })), [])
  const G = useMemo(() => { const h0 = Math.PI / 2, u: THREE.BufferGeometry[] = []
    for (let i = 0; i < N; i++) { const s = (i / N) * Math.PI * 2, l = 0.5 + 0.5 * slembi(i, 2), p: P3[] = [], d = 0.055 + 0.15 * slembi(i, 4), D = new THREE.Vector3(...aSjonu(0.46, h0, 1)).normalize(), t1 = new THREE.Vector3(0, 1, 0), t2 = new THREE.Vector3().crossVectors(D, t1), at = (r: number, R: number): P3 => D.clone().multiplyScalar(Math.cos(r)).addScaledVector(t1, Math.sin(r) * Math.cos(s)).addScaledVector(t2, Math.sin(r) * Math.sin(s)).multiplyScalar(R * MM).toArray() as P3
      for (let k = 5; k >= 1; k--) { const q = at(0.1 + 0.16 * k * l, AUGA.SJ - 0.14); if (q[2] < -0.03) p.push(q) } p.push(at(d * 0.62, AUGA.SJ - 0.1), at(d * 0.36, AUGA.AE + 0.4), at(d * 0.42, AUGA.R + 0.9), at(d * 0.42, AUGA.R + 3.4)); u.push(ror(p, 0.0115, 60, 6)) }
    return u }, [])
  const c = useMemo(() => [new THREE.Color('#ffe2a0'), new THREE.Color('#4a3a3e'), new THREE.Color('#ff7a5a')], [])
  useFrame(() => { const e = eftir(), k = klemma(); E.forEach((m, i) => { const daud = slembi(i, 6) > e; m.color.lerp(daud ? c[1] : k > 0.25 ? c[2] : c[0], 0.06); m.emissiveIntensity += ((daud ? 0 : 0.3 + 0.2 * k) - m.emissiveIntensity) * 0.06 }) })
  return <group>{G.map((g, i) => <mesh key={i} geometry={g} material={E[i]} />)}</group>
}
const HORN: Record<Syn, Horn> = { hringras: { fra: [-3.6, 1.7, MJO ? 6 : 5.6], a: [-2.35, MJO ? 0.25 : 0.72, 0] }, taug: { fra: [-0.4, 0.7, MJO ? 6 : 5.2], a: [2.1, MJO ? -0.4 : 0, -1.1] } }
export default function Vokvi({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['hringras', 'taug'] as const, 'hringras')), [mot, setMot] = useState(1), [framl, setFraml] = useState(2.5), [med, setMed] = useState<'ekkert' | 'minna' | 'adgerd'>('ekkert'), [m, setM] = useState({ p: 15, ut: 2.5, eftir: 1, t: 0 })
  const inn = framl * (med === 'minna' ? 0.6 : 1), R = 1 / (1 / mot + (med === 'adgerd' ? 0.75 : 0)), jafn = Math.min(72, inn * VIDNAM * R)
  return <Leiksvid {...ramma} lykill={`${syn}${med}${m.p > 28}`} blad={<><Takkar merki="Sýn" kostir={[['hringras', 'Hringrásin'], ['taug', 'Sjóntaugin']]} gildi={syn} velja={setSyn} />
    <h2>{mot > 1.35 && med === 'ekkert' && syn === 'hringras' ? 'Hvað ef sían stíflast?' : m.p < 21 ? 'Jafn mikið inn og út' : m.p < 30 ? 'Þrýstingurinn stígur' : 'Þrýstingurinn er hættulega hár'}</h2>
    <div className="lifrarmaelar"><div className={m.p > 21 ? 'illa' : ''}><span>Þrýstingur <b>{Math.round(m.p)} mmHg</b></span><i><em style={{ left: `${(12 / 75) * 100}%`, right: `${100 - (20 / 75) * 100}%` }} /><u style={{ left: `calc(${(m.p / 75) * 100}% - 5px)`, background: m.p > 21 ? '#ff8a6a' : '#7fe0b0' }} /></i></div><div className={m.eftir < 0.9 ? 'illa' : ''}><span>Þræðir eftir <b>{Math.round(m.eftir * 100)}%</b></span><i><u style={{ left: `calc(${m.eftir * 100}% - 5px)`, background: m.eftir < 0.9 ? '#ff8a6a' : '#7fe0b0' }} /></i></div></div>
    <Mal>{syn === 'hringras' ? (mot > 1.35 && med === 'ekkert' ? 'Vökvinn heldur áfram að myndast en kemst verr út. Þrýstingurinn hækkar þar til jafn mikið þrýstist út og verður til. Hjá eldra fólki er það líklega bandvefur sem lokar götunum.' : 'Vökvinn heldur auganu þöndu. Brárklakkarnir seyta 2 til 3 míkrólítrum á mínútu. Vökvinn rennur um sjáaldrið, út í hornið og í gegnum síu með örfínum götum.') : m.p > 25 ? 'Símarnir klemmast þar sem þeir fara út úr auganu. Næring berst ekki eftir þeim og þeir deyja einn af öðrum. Það sem tapast kemur ekki aftur.' : 'Um milljón síma, frá 0,7 upp í 1,5 milljónir eftir fólki, safnast saman í doppunni og verða að sjóntaug. Hér eru engir ljósnemar.'} <H b={syn === 'hringras' ? (mot > 1.35 ? 'Gu 607, 608' : 'Gu 606, 607') : m.p > 25 ? 'Gu 607, 608' : 'Gu 619; Gr 951'} r={syn !== 'hringras' && m.p <= 25 ? ['curcio90b'] : undefined} /></Mal>
    <Sledi n="Viðnám í síunni" min={1} max={4.6} v={mot} set={setMot} gildi={mot < 1.2 ? 'eðlilegt' : `${tala(mot)}-falt`} /><Sledi n="Seyting" min={2} max={3} step={0.1} v={framl} set={setFraml} gildi={`${tala(inn)} µl á mínútu`} />
    <div className="takkar"><button type="button" onClick={() => setMot(mot > 1.35 ? 1 : 3.4)}>{mot > 1.35 ? 'Opna síuna aftur' : 'Hvað ef sían stíflast?'}</button><button type="button" aria-pressed={med === 'minna'} onClick={() => setMed(med === 'minna' ? 'ekkert' : 'minna')}>Lyf sem draga úr seytingu</button><button type="button" aria-pressed={med === 'adgerd'} onClick={() => setMed(med === 'adgerd' ? 'ekkert' : 'adgerd')}>Aðgerð sem opnar nýja leið</button>{m.eftir < 0.999 && <button type="button" className="adal" onClick={() => { setM({ ...m, eftir: 1 }); NULL.nu = true }}>Byrja aftur</button>}</div>
    <Mal className="smatt">{m.p > 21 ? 'Gláka er oftast af þessum toga. Þrýstingur yfir 25 til 30 mmHg skaðar sjónina ef hann varir lengi. Í bráðri gláku getur hann farið í 60 til 70. Tíminn hér er mjög styttur.' : 'Eðlilegur þrýstingur er um 15 mmHg og helst á bilinu 12 til 20. Vökvinn nærir líka hornhimnuna og augasteininn, sem hafa engar æðar.'} <H b={m.p > 21 ? 'Gu 607, 608' : 'Gu 607; Gr 947'} /></Mal></>}>
    <Strigi horn={HORN[syn]} hlidrun={0.13} min={1.4} max={30} lysing="Augnvökvinn rennur um fremri hluta augans">
      <Hermun jafn={jafn} mot={R} inn={inn} onM={setM}>{(s) => <><Snidauga stada={KYRR} birta={(h) => (syn === 'taug' ? (h === 'sjona' ? 0.62 : 0.8) : h === 'thraedir' ? 0.7 : 0.92)} aedasyn={false} /><Streymi flaedi={() => s.current.ut} sia={() => mot} /><Sian sia={() => mot} op={med === 'adgerd'} /><Thraedirnir eftir={() => s.current.eftir} klemma={() => Math.min(1, Math.max(0, (s.current.p - 22) / 40))} /></>}</Hermun>
      {syn === 'hringras' ? <><Merki position={[-7.6 * MM, 6.2 * MM, 0.1]} hlid={90} texti="Brárklakkar" flokkur="lina" /><Merki position={[-10.45 * MM, 6.42 * MM, 0.08]} hlid={-70} texti="Schlemm-gangur" flokkur="lina" /><Merki position={[-10.2 * MM, 5.6 * MM, 0.08]} hlid={-110} texti="Sían" flokkur="lina" /><Merki position={[-9.6 * MM, 3.2 * MM, 0.08]} hlid={110} texti="Lithimna" flokkur="lina" /><Merki position={[HORN_X(1) * MM, 0.2, 0.08]} hlid={-50} texti="Hornhimna" flokkur="lina" /></> : <Merki position={aSjonu(0.46, Math.PI / 2, AUGA.SJ - 0.3)} hlid={-90} texti="Sjóntaugardoppa" flokkur="lina" />}
    </Strigi>
  </Leiksvid>
}
const KYRR = { linsa: () => 0, ljosop: () => 1.7 }, NULL = { nu: false, p: false }
interface Mael { p: number; ut: number; eftir: number; t: number }
function Hermun({ jafn, mot, inn, onM, children }: { jafn: number; mot: number; inn: number; onM: (m: Mael) => void; children: (s: React.RefObject<Mael>) => React.ReactNode }) {
  const s = useRef<Mael>({ p: 15, ut: 2.5, eftir: 1, t: 0 }), b = useMjukt(1)
  useFrame((_, dt0) => { const dt = Math.min(dt0, 0.05), S = s.current; if (NULL.nu) { NULL.nu = false; S.eftir = 1; if (NULL.p) { NULL.p = false; S.p = 15 } } S.p += (jafn - S.p) * Math.min(1, dt * 0.7) * b.current; S.ut = S.p / (VIDNAM * mot); S.eftir = Math.max(0.04, S.eftir - dt * (S.p > 25 ? 0.0009 * (S.p - 24) : 0)); S.t += dt; if (S.t > 0.25) { S.t = 0; onM({ ...S }) } void inn })
  return <>{children(s as React.RefObject<Mael>)}</>
}

/* Senurnar eru líka notaðar í símaútgáfunni, src/simi. */
/** Símarnir koma aftur, aðeins til að geta byrjað upp á nýtt. */
const nyirSimar = () => { NULL.nu = NULL.p = true }
export { Hermun, nyirSimar, LEID as VOKVALEID, HORN as VOKVAHORN, KYRR, Sian, Streymi, Thraedirnir, VIDNAM }
