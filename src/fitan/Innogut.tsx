import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aedabutur, useGler } from '../hormon/Ahrif'
import { MJO, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { tifa } from '../svid/hradi'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Efni, lerp, LIT, Maelir, magnord } from './efni'

type Syn = 'dagurinn' | 'leikur'
/** Allt frá 0 til 1: kýlómíkrón í blóði, inntaka í frumuna, losun úr henni, insúlín, adrenalín og stærð dropans. */
interface Stada { mat: number; inn: number; ut: number; ins: number; adr: number; fyll: number }
const Y = 2.35, FR = 2.35, FY = -2.1

/** Albúmín: hjartalaga prótein. */
const alb = () => mergeGeometries([[-0.15, 0.06], [0.15, 0.06], [0, -0.15]].map(([x, y]) => new THREE.IcosahedronGeometry(0.17, 3).translate(x, y, 0)))!
const ensim = () => mergeGeometries([new THREE.SphereGeometry(0.2, 24, 18).toNonIndexed(), new THREE.SphereGeometry(0.15, 24, 18).translate(0.2, 0.1, 0.04).toNonIndexed(), new THREE.CapsuleGeometry(0.05, 0.16, 6, 12).translate(-0.02, 0.24, 0).toNonIndexed()])!

function Senan({ s }: { s: Stada }) {
  const M = useMjukt(s.mat, 1.6), I = useMjukt(s.inn, 1.8), U = useMjukt(s.ut, 1.8), S = useMjukt(s.ins, 1.8), A = useMjukt(s.adr, 1.8), F = useMjukt(s.fyll, 2), glas = useGler('#ffd0a8', 0.9), dr = useRef<THREE.Mesh>(null), him = useRef<THREE.Mesh>(null), lp = useRef<THREE.Group>(null), kl = useRef<THREE.Group>(null)
  const a = useMemo(alb, []), e = useMemo(ensim, []), rd = () => FR * lerp(0.74, 0.95, F.current), taka = () => I.current * Math.min(1, M.current * 1.6)
  useFrame(({ clock }) => {
    const t = clock.elapsedTime, r = rd() * (1 + 0.006 * Math.sin(t * 1.4)); dr.current?.scale.setScalar(r); him.current?.scale.setScalar(lerp(FR * 0.86, FR * 1.02, F.current))
    lp.current?.children.forEach((c, i) => { c.rotation.z = Math.PI + 0.25 * I.current * Math.sin(t * 5 + i * 2); c.scale.setScalar(1.1 + 0.35 * I.current) })
    kl.current?.children.forEach((c, i) => { const h = i ? 0.42 : -0.42, q = r + 0.05; c.position.set(Math.sin(h) * q, Math.cos(h) * q, 0.55); c.rotation.z = -h + 0.3 * U.current * Math.sin(t * 5 + i * 2); c.scale.setScalar(0.85 + 0.6 * U.current) })
  })
  return <group>
    <Aedabutur y={Y} r={0.95} l={17} korn={12} />
    <group position={[0, FY, 0]}>
      <mesh ref={dr} raycast={() => null}><sphereGeometry args={[1, 80, 60]} /><meshPhysicalMaterial color={LIT.fita} emissive={LIT.fita} emissiveIntensity={0.05} roughness={0.18} clearcoat={1} clearcoatRoughness={0.1} envMapIntensity={0.5} /></mesh>
      <mesh ref={him} material={glas} raycast={() => null} renderOrder={5}><sphereGeometry args={[1, 80, 60]} /></mesh>
      <mesh position={[-FR * 0.76, -FR * 0.5, FR * 0.42]} rotation={[0.4, -0.9, 0.5]} scale={[0.4, 0.4, 0.16]} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /><Efni c={LIT.kjarni} /></mesh>
      <group ref={kl}>{['#e8584e', '#c94aa0'].map((c) => <mesh key={c} geometry={e} raycast={() => null}><Efni c={c} l={0.18} /></mesh>)}</group>
    </group>
    {/* Lípóprótínlípasi á æðaveggnum */}
    <group ref={lp} position={[0, Y - 0.9, 0.35]}>{[-2.6, -1.5, -0.4].map((x) => <mesh key={x} geometry={e} position={[x, 0, 0]} raycast={() => null}><Efni c="#5ad0a0" l={0.2} /></mesh>)}</group>
    {/* Kýlómíkrón renna með blóðinu og minnka þegar fitan er tekin úr þeim */}
    <Agnir n={16} litur={LIT.kylo} ljos={0.18} f={(i, t, o) => { if (slembi(i, 1) > M.current) return false; const u = (slembi(i, 2) + t * 0.045) % 1, x = lerp(-8, 8, u), k = 1 - 0.62 * I.current * mjuk(-2.8, 0.2, x); o.position.set(x, Y - 0.32 + 0.42 * slembi(i, 3) + 0.05 * Math.sin(t * 2 + i), 0.25 + 0.4 * (slembi(i, 4) - 0.5)); o.scale.setScalar(k * Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[0.44, 32, 24]} /></Agnir>
    {/* Fitusýrur inn í frumuna */}
    <Agnir n={70} litur={LIT.fitusyra} ljos={0.75} r={0.075} f={(i, t, o) => { if (slembi(i, 5) > taka()) return false; const u = (slembi(i, 6) + t * 0.22) % 1, x0 = [-2.6, -1.5, -0.4][i % 3], w = (slembi(i, 7) - 0.5) * 1.1, r = rd(); o.position.set(lerp(x0, Math.sin(w - 0.15) * r, u) + 0.12 * Math.sin(t * 3 + i), lerp(Y - 0.95, FY + Math.cos(w) * r, u), lerp(0.4, 0.5 + 0.3 * slembi(i, 8), u)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    {/* Glýserólið úr kýlómíkrónunum heldur áfram með blóðinu */}
    <Agnir n={22} litur={LIT.glyserol} ljos={0.6} f={(i, t, o) => { if (slembi(i, 9) > taka()) return false; const u = (slembi(i, 10) + t * 0.09) % 1; o.position.set(lerp(-2.2 + 1.6 * slembi(i, 11), 8, u), Y - 0.6 + 0.5 * slembi(i, 12), 0.5); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><boxGeometry args={[0.13, 0.13, 0.13]} /></Agnir>
    {/* Insúlín hleypir glúkósa inn. Úr honum verður glýserólhluti nýrrar fitu. */}
    <Agnir n={24} litur={LIT.glukosi} ljos={0.5} f={(i, t, o) => { if (slembi(i, 13) > S.current) return false; const u = (slembi(i, 14) + t * 0.16) % 1; o.position.set(lerp(-3.9, -2.05, u) + 0.2 * slembi(i, 15), lerp(Y - 0.5, FY + 0.8, u), 0.7); o.rotation.set(Math.PI / 2 + 0.4 * Math.sin(t + i), t * 0.5, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 6)) }}><cylinderGeometry args={[0.11, 0.11, 0.06, 6]} /></Agnir>
    {/* Fitusýrur og glýseról losna úr dropanum. Albúmín tekur við fitusýrunum í blóðinu. */}
    <Agnir n={90} litur={LIT.fitusyra} ljos={0.75} r={0.075} f={(i, t, o) => {
      if (slembi(i, 16) > U.current) return false
      const u = (slembi(i, 17) + t * 0.15) % 1, r = rd(), h = i % 2 ? 0.42 : -0.42, x1 = 1.4 + 1.6 * slembi(i, 18)
      if (u < 0.55) { const k = u / 0.55; o.position.set(lerp(Math.sin(h) * r, x1, k) + 0.12 * Math.sin(t * 3 + i), lerp(FY + Math.cos(h) * r + 0.1, Y - 0.5, k), 0.6) } else { const k = (u - 0.55) / 0.45; o.position.set(lerp(x1, 8.4, k), Y - 0.5 + 0.6 * slembi(i, 19) * mjuk(0, 0.4, k), 0.6) }
      o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6))
    }} />
    <Agnir n={18} litur={LIT.glyserol} ljos={0.6} f={(i, t, o) => { if (slembi(i, 20) > U.current) return false; const u = (slembi(i, 21) + t * 0.13) % 1, r = rd(); o.position.set(lerp(Math.sin(0.42) * r + 0.2, 4.4, u), lerp(FY + Math.cos(0.42) * r, Y - 0.2, mjuk(0, 0.8, u)), 0.8); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }}><boxGeometry args={[0.13, 0.13, 0.13]} /></Agnir>
    <Agnir n={14} litur={LIT.albumin} ljos={0.2} f={(i, t, o) => { const u = (slembi(i, 22) + t * 0.055) % 1; o.position.set(lerp(-8, 8, u), Y - 0.35 + 0.85 * slembi(i, 23), 0.35 + 0.3 * (slembi(i, 24) - 0.5)); o.rotation.set(t * 0.4 + i, i, t * 0.3); o.scale.setScalar(0.66 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={a} attach="geometry" /></Agnir>
    {/* Hormónin setjast á frumuna */}
    {([[LIT.insulin, S, 30, -1], [LIT.adrenalin, A, 40, 1]] as const).map(([c, r, k, h]) => <Agnir key={c} n={36} litur={c} ljos={0.9} f={(i, t, o) => { if (slembi(i, k) > r.current) return false; const u = (slembi(i, k + 1) + t * 0.13) % 1, w = h * (0.95 + 0.45 * slembi(i, k + 2)), q = FR * lerp(0.92, 1.06, F.current); o.position.set(lerp(h * (3.4 + 2.6 * slembi(i, k + 3)), Math.sin(w) * q, mjuk(0, 1, u)), lerp(Y - 0.2, FY + Math.cos(w) * q, u), 0.9); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }}><icosahedronGeometry args={[0.095, 0]} /></Agnir>)}
    <Merki position={[-1.5, Y - 0.95, 0.6]} hlid={MJO ? -40 : -90} texti="Lípóprótínlípasi" flokkur="lina" />
    {s.mat > 0.3 && <Merki position={[-1.6, Y + 1.25, 0.4]} texti="Kýlómíkrón" flokkur="daufur" />}{s.ut > 0.3 && <><Merki position={[3.2, Y + 1.25, 0.4]} texti="Fitusýrur á albúmíni" flokkur="daufur" /><Merki position={[0.95, FY + FR * 0.86, 0.8]} hlid={70} texti="ATGL og HSL" flokkur="lina" /></>}
    {s.ins > 0.4 && <Merki position={[-2.35, FY + 1.1, 0.9]} hlid={-40} texti="Insúlín" flokkur="lina" />}{s.adr > 0.4 && <Merki position={[2.35, FY + 1.1, 0.9]} hlid={40} texti="Adrenalín" flokkur="lina" />}
  </group>
}

/* ---------- Dagurinn ---------- */
type Tid = 'maltid' | 'nott' | 'hlaup'
const TIDIR: Record<Tid, { n: string; s: Stada; h: string; x: string; b: string }> = {
  maltid: { n: 'Eftir mat', s: { mat: 1, inn: 1, ut: 0.04, ins: 1, adr: 0, fyll: 0.85 }, h: 'Insúlínið opnar geymsluna', x: 'Kýlómíkrón bera fituna úr matnum. Ensím á æðaveggnum klýfur hana og fitusýrurnar fara inn í frumuna. Insúlín örvar það ensím en hemur þau sem losa fitu.', b: 'Gu 819, 820, 943; 491' },
  nott: { n: 'Um nótt', s: { mat: 0, inn: 0.04, ut: 0.5, ins: 0.08, adr: 0.12, fyll: 0.6 }, h: 'Fitan heldur vélinni gangandi', x: 'Insúlínið er lágt og þá losna fitusýrur úr dropanum. Albúmín ber þær með blóðinu til vöðva og lifrar. Heilinn og rauðu blóðkornin nota þær ekki.', b: 'Gu 820, 822; Al 442' },
  hlaup: { n: 'Við áreynslu', s: { mat: 0, inn: 0.04, ut: 0.9, ins: 0.08, adr: 0.95, fyll: 0.4 }, h: 'Adrenalín kallar á fituna', x: '', b: 'Gu 825' },
}
type Akefd = 'rolegt' | 'midlungs' | 'erfitt'
const AKEFD: Record<Akefd, { n: string; ut: number; adr: number; x: string }> = {
  rolegt: { n: 'Róleg', ut: 1, adr: 0.45, x: 'Adrenalín og noradrenalín ræsa ensímin sem kljúfa fituna. Í rólegri hreyfingu er losunin úr fituvefnum mest.' },
  midlungs: { n: 'Miðlungs', ut: 0.68, adr: 0.72, x: 'Heldur minna berst nú frá fituvefnum. Vöðvarnir nota þá líka fitu sem þeir geyma sjálfir.' },
  erfitt: { n: 'Erfið', ut: 0.42, adr: 1, x: 'Glýkógen vöðvanna tekur yfir. Enn minna af fitusýrum fer út í blóðið þótt adrenalínið sé hátt.' },
}

/* ---------- Leikurinn ---------- */
type Stilling = 'geyma' | 'bida' | 'losa'
const LENGD = 45, FS: [number, number] = [0.28, 0.72]
const VIDB: { t: number; n: string; x: string; mat: number; thorf: number; ins: number; adr: number }[] = [
  { t: 0, n: 'Kvöldmaturinn er kominn í blóðið', x: 'Taktu við fitunni áður en hún safnast upp', mat: 0.42, thorf: 0.05, ins: 1, adr: 0 },
  { t: 9, n: 'Nóttin er byrjuð', x: 'Enginn matur kemur en vöðvarnir þurfa orku', mat: 0, thorf: 0.13, ins: 0.1, adr: 0.1 },
  { t: 19, n: 'Hlaupið af stað', x: 'Vöðvarnir taka fitusýrurnar hratt', mat: 0, thorf: 0.32, ins: 0.05, adr: 1 },
  { t: 28, n: 'Hádegismatur', x: 'Hættu að losa og safnaðu', mat: 0.46, thorf: 0.05, ins: 1, adr: 0 },
  { t: 37, n: 'Róleg ganga', x: 'Haltu jöfnum straumi af fitusýrum', mat: 0.02, thorf: 0.2, ins: 0.15, adr: 0.4 },
]
interface Leikstada { gangur: boolean; buid: boolean; t: number; mat: number; fs: number; fyll: number; stig: number; v: number; verst: 'mat' | 'fslagt' | 'fshatt' }
const BYRJUN: Leikstada = { gangur: false, buid: false, t: 0, mat: 0.3, fs: 0.5, fyll: 0.6, stig: 0, v: 0, verst: 'mat' }
const ALIT: Record<Leikstada['verst'], { x: string; b: string }> = {
  mat: { x: 'Fitan úr matnum beið oftast of lengi í blóðinu. Í líkamanum hverfa kýlómíkrónin að mestu á fáeinum klukkustundum.', b: 'Gu 819' },
  fslagt: { x: 'Fitusýrurnar í blóðinu urðu oftast of fáar. Blóðið geymir lítið af þeim í einu og helmingurinn endurnýjast á tveimur til þremur mínútum, svo straumurinn má ekki stoppa.', b: 'Gu 821' },
  fshatt: { x: 'Fitusýrurnar í blóðinu urðu oftast of margar. Insúlín kemur í veg fyrir það eftir máltíð með því að hemja losunina.', b: 'Gu 943' },
}

const HORN: Horn = MJO ? { fra: [0, 0.6, 24], a: [0, -0.4, 0] } : { fra: [0, 0.7, 17.4], a: [0, -0.35, 0] }
export default function Innogut({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['dagurinn', 'leikur'] as const, 'dagurinn')), [tid, setTid] = useState<Tid>('maltid'), [ak, setAk] = useState<Akefd>('rolegt'), [L, setL] = useState<Leikstada>(BYRJUN), [st, setSt] = useState<Stilling>('bida'), sr = useRef<Stilling>('bida')
  const stilla = (x: Stilling) => { sr.current = x; setSt(x) }
  useEffect(() => {
    if (!L.gangur) return
    let t = 0, mat = 0.3, fs = 0.5, fyll = 0.6, inni = 0, n = 0; const ut = { mat: 0, fslagt: 0, fshatt: 0 }
    const h = tifa(() => {
      t += 0.1; n++; const v = VIDB.reduce((a, x, i) => (t >= x.t ? i : a), 0), V = VIDB[v], q = sr.current, inn = (q === 'geyma' ? 0.85 : q === 'bida' ? 0.12 : 0.04) * mat, los = q === 'losa' ? 0.36 : q === 'bida' ? 0.1 : 0.01
      mat = Math.min(1, Math.max(0, mat + 0.07 * (V.mat * 0.7 - inn))); fs = Math.min(1, Math.max(0, fs + 0.07 * (los - V.thorf - 0.06 * fs))); fyll = Math.min(1, Math.max(0.1, fyll + 0.1 * (inn * 0.12 - los * 0.09)))
      if (mat > 0.5) ut.mat++; if (fs < FS[0]) ut.fslagt++; if (fs > FS[1]) ut.fshatt++; if (mat <= 0.5 && fs >= FS[0] && fs <= FS[1]) inni++
      const buid = t >= LENGD, verst = Object.entries(ut).sort((a, b) => b[1] - a[1])[0][0] as Leikstada['verst']
      if (buid) { h(); stilla('bida') }
      setL({ gangur: !buid, buid, t, mat, fs, fyll, stig: Math.round((inni / n) * 100), v, verst })
    }, 100)
    return h
  }, [L.gangur])
  useEffect(() => { if (!L.gangur) return; const f = (e: KeyboardEvent) => { const k = ({ 1: 'geyma', 2: 'bida', 3: 'losa' } as Record<string, Stilling>)[e.key]; if (k) stilla(k) }; addEventListener('keydown', f); return () => removeEventListener('keydown', f) }, [L.gangur])
  const T = TIDIR[tid], K = AKEFD[ak], V = VIDB[L.v]
  const s: Stada = syn === 'leikur' ? { mat: L.mat, inn: st === 'geyma' ? 1 : 0.1, ut: st === 'losa' ? 1 : st === 'bida' ? 0.25 : 0.02, ins: L.gangur ? V.ins : 0.2, adr: L.gangur ? V.adr : 0.1, fyll: L.fyll } : tid === 'hlaup' ? { ...T.s, ut: K.ut, adr: K.adr } : T.s
  const blad = syn === 'dagurinn' ? <><h2>{T.h}</h2><Mal>{tid === 'hlaup' ? <>{K.x} <H b={ak === 'rolegt' ? T.b : ''} r={['romijn93']} /></> : <>{T.x} <H b={T.b} /></>}</Mal>
    <Takkar merki="Tími dags" kostir={(Object.keys(TIDIR) as Tid[]).map((k) => [k, TIDIR[k].n] as [Tid, string])} gildi={tid} velja={setTid} />
    {tid === 'hlaup' && <Takkar merki="Ákefð" kostir={(Object.keys(AKEFD) as Akefd[]).map((k) => [k, AKEFD[k].n] as [Akefd, string])} gildi={ak} velja={setAk} />}
    <div className="lifrarmaelar"><Maelir n="Geymt" v={s.inn} texti={magnord(s.inn)} c={LIT.fita} /><Maelir n="Losað" v={s.ut} texti={magnord(s.ut)} c={LIT.fitusyra} /></div>
    <Mal className="smatt">{tid === 'maltid' ? <>Insúlín hleypir líka glúkósa inn í frumuna. Úr honum verður glýserólhluti fitunnar sem hún geymir. <H b="Gu 943" /></> : tid === 'nott' ? <>Tvö ensím vinna saman að losuninni: ATGL tekur fyrstu fitusýruna af og HSL, hormónnæmi lípasinn, heldur áfram. <H r={['zimmermann04']} /></> : <>Mælt hjá þjálfuðu fólki við 25, 65 og 85% af mestu súrefnisupptöku. <H r={['romijn93']} /></>}</Mal></>
    : L.gangur ? <div className="lifrarleikur"><p className="talning">{Math.ceil(LENGD - L.t)} sekúndur eftir, {L.stig} stig</p><h2>{V.n}</h2><p className="smatt">{V.x}</p>
      <div className="lifrarmaelar"><Maelir n="Fita úr mat" v={L.mat} texti={L.mat > 0.5 ? 'safnast upp' : 'í lagi'} illa={L.mat > 0.5} til={0.5} c={LIT.kylo} /><Maelir n="Fitusýrur" v={L.fs} texti={L.fs < FS[0] ? 'of fáar' : L.fs > FS[1] ? 'of margar' : 'í lagi'} illa={L.fs < FS[0] || L.fs > FS[1]} fra={FS[0]} til={FS[1]} c={LIT.fitusyra} /></div>
      <div className="lifrartakkar">{([['geyma', 'Geyma', 'taka við fitu', LIT.insulin], ['bida', 'Bíða', 'lítið rennsli', '#c8b8d8'], ['losa', 'Losa', 'fitusýrur út', LIT.adrenalin]] as const).map(([k, n, x, c], i) => <button key={k} type="button" aria-pressed={st === k} style={{ ['--c' as string]: c, ...(st === k ? { background: c, color: '#140509' } : {}) }} onClick={() => stilla(k)}><kbd>{i + 1}</kbd><b>{n}</b><span>{x}</span></button>)}</div></div>
      : <><h2>{L.buid ? `${L.stig} stig af 100` : 'Vertu fitufruman'}</h2>
        {L.buid ? <Mal>{L.stig >= 85 ? 'Blóðið var í jafnvægi nánast allan tímann.' : ALIT[L.verst].x} <H b={L.stig >= 85 ? 'Gu 821' : ALIT[L.verst].b} /></Mal> : <Mal>Taktu við fitunni eftir máltíð og skilaðu fitusýrum þegar vöðvarnir þurfa þær. Haltu báðum mælunum á græna svæðinu í 45 sekúndur.</Mal>}
        <div className="takkar"><button type="button" className="adal" onClick={() => { stilla('bida'); setL({ ...BYRJUN, gangur: true }) }}>{L.buid ? 'Spila aftur' : 'Byrja'}</button></div>
        <Mal className="smatt">Í líkamanum ráða insúlín og adrenalín hvort fruman geymir eða losar. Hér er sólarhringnum þjappað saman og tölurnar eru til skýringar.</Mal></>
  return <Leiksvid {...ramma} lykill={syn === 'leikur' ? `leikur${L.gangur}${L.buid}` : `${tid}${ak}`} blad={<>{!L.gangur && <Takkar merki="Sýn" kostir={[['dagurinn', 'Dagurinn'], ['leikur', 'Vertu fitufruman']]} gildi={syn} velja={(x) => { setSyn(x); setL(BYRJUN); stilla('bida') }} />}{blad}</>}>
    <Strigi horn={HORN} hlidrun={0.12} min={5} max={34} ljomi={0.22} lysing="Háræð með kýlómíkrónum og albúmíni fyrir ofan fitufrumu sem tekur við fitu eða losar hana"><Suspense fallback={null}><Senan s={s} /></Suspense></Strigi>
  </Leiksvid>
}
