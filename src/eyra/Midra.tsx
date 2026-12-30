import { Suspense, useMemo, useRef, useState, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, useNet } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { BEIN, cm, Himna, HUD, KUD, MJO, SLIM, SPONG, VODVI } from './Eyra'
import { tala } from './hljod'
import { HLUST, KOKHLUST } from './snid'

type Syn = 'mognun' | 'thrystingur'; type Astand = 'heilt' | 'an' | 'fast'
interface Hreyfing { d: number; vodvi: number }
/** Hamar og steðji vagga um ás sem liggur fram og aftur. Ístaðið fer þrjá fjórðu af leið hamarsins. */
const AS = cm([0.7, 5.9, -1]), ARMUR = 0.51
function Beinin({ h, an, fast }: { h: RefObject<Hreyfing>; an: boolean; fast: boolean }) {
  const g = useNet('eyra'), v = useRef<THREE.Group>(null), i = useRef<THREE.Group>(null), s = useRef<THREE.Group>(null)
  useFrame(() => { const { d, vodvi } = h.current!, a = (fast ? 0.35 : 1) * d; if (v.current) v.current.rotation.z = a / 10 / ARMUR; if (i.current) i.current.rotation.z = a / 10 / ARMUR; if (s.current) { s.current.position.x = fast ? 0 : (0.75 * d) / 10; s.current.position.z = -0.035 * vodvi } })
  return <group>
    <group position={AS}><group ref={v}><group position={AS.map((x) => -x) as [number, number, number]}><Hluti geo={g.hamar} gerd={BEIN} birta={an ? 0 : 1} /></group></group><group ref={i}><group position={AS.map((x) => -x) as [number, number, number]}><Hluti geo={g.stedji} gerd={{ ...BEIN, a: '#d8bc8a', b: '#94704a' }} birta={an ? 0 : 1} /></group></group></group>
    <group ref={s}><Hluti geo={g.istad} gerd={{ ...BEIN, a: '#efe0c0', b: '#b8966c' }} birta={an ? 0 : 1} litur={fast ? '#d8a07a' : '#efe0c0'} /></group>
  </group>
}
/** Loftið í hlustinni þéttist og þynnist þegar hljóðbylgjan fer um það. */
function Loft({ afl, hradi }: { afl: () => number; hradi: number }) {
  const c = useMemo(() => new THREE.CatmullRomCurve3(HLUST.map((p) => new THREE.Vector3(...cm(p)))).getSpacedPoints(100), []), f = useRef(0), N = 620, a = useMemo(() => new THREE.Color('#5a7890'), []), b = useMemo(() => new THREE.Color('#d8f0ff'), [])
  return <Agnir n={N} litur="#a8d4f0" r={0.012} ljos={0.7} lita={(i, k) => { const u = slembi(i, 1), w = 0.5 + 0.5 * Math.cos(u * 18 - f.current); k.copy(a).lerp(b, w * Math.min(1, afl() * 2.2)) }} f={(i, _t, o, dt) => {
    if (i === 0) f.current += dt * hradi; const u = slembi(i, 1), q = Math.max(0, Math.min(99.9, (u + 0.03 * afl() * Math.sin(u * 18 - f.current)) * 97)), n = Math.floor(q), r = 0.33 * Math.sqrt(slembi(i, 2)), w = -Math.PI * slembi(i, 3)
    o.position.copy(c[n]).lerp(c[n + 1], q - n); o.position.y += r * Math.cos(w); o.position.z += r * Math.sin(w) * 0.9; o.position.x += 0.02 * Math.sin(i)
  }} />
}
function Kokhlustarloft({ op }: { op: () => number }) {
  const c = useMemo(() => new THREE.CatmullRomCurve3(KOKHLUST.map((p) => new THREE.Vector3(...cm(p)))).getSpacedPoints(80), []), u = useMemo(() => Float32Array.from({ length: 90 }, (_, i) => slembi(i, 5)), [])
  return <Agnir n={90} litur="#bfe8ff" r={0.02} ljos={0.9} f={(i, _t, o, dt) => { const k = op(); if (k < 0.05) return false; u[i] = (u[i] + dt * 0.9 * k * (0.7 + 0.6 * slembi(i, 6)) * -STEFNA.att + 1) % 1; const q = u[i] * 79, n = Math.floor(q); o.position.copy(c[n]).lerp(c[n + 1], q - n); o.position.y += (slembi(i, 7) - 0.5) * 0.12; o.position.z += (slembi(i, 8) - 0.5) * 0.12; o.scale.setScalar(k) }} />
}
const STEFNA = { att: 1 }
const HORN: Record<Syn, Horn> = { mognun: { fra: MJO ? [0.1, 1.1, 6.4] : [-0.5, 1.2, 5.6], a: MJO ? [0.15, -0.25, 0] : [0.05, 0.12, 0] }, thrystingur: { fra: MJO ? [0.2, 0.6, 8] : [-0.4, 0.7, 7], a: MJO ? [0.4, -0.9, 0] : [0.4, -0.35, 0] } }

/** Allt sem hreyfist: himnan, beinin og vöðvarnir. Hraðinn er hægður og færslan ýkt. */
function Hreyfa({ syn, db, tid, ast, loka, skiptamunur, onM }: { syn: Syn; db: number; tid: number; ast: Astand; loka: boolean; skiptamunur: { ut: number; inni: number; kyngja: number }; onM: (m: { vodvi: number; inni: number }) => void }) {
  const g = useNet('eyra'), h = useRef<Hreyfing>({ d: 0, vodvi: 0 }), fasi = useRef(0), A = useMjukt(0.05 + 0.62 * Math.max(0, (db - 20) / 100) ** 1.3, 3), inni = useRef(760), t = useRef(0), sidast = useRef(0), bunga = useRef(0), op = useRef(0), mognun = syn === 'mognun', hradi = 5 + 5 * tid
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), S = h.current; t.current += dt; fasi.current += dt * hradi
    S.vodvi += ((mognun && db >= 90 && ast === 'heilt' ? 1 : 0) - S.vodvi) * Math.min(1, dt * 2.2)
    if (sidast.current !== skiptamunur.kyngja) { sidast.current = skiptamunur.kyngja; if (!loka) op.current = 1 }
    op.current = Math.max(0, op.current - dt * 0.55); STEFNA.att = Math.sign(skiptamunur.ut - inni.current) || 1
    if (op.current > 0.05) inni.current += (skiptamunur.ut - inni.current) * Math.min(1, dt * 2.6)
    bunga.current += (THREE.MathUtils.clamp((inni.current - skiptamunur.ut) / 90, -1.15, 1.15) - bunga.current) * Math.min(1, dt * 5)
    S.d = mognun ? A.current * (1 - 0.55 * S.vodvi * (tid < 1 ? 1 : 0.4)) * Math.sin(fasi.current - 18) : -bunga.current
    if (Math.floor(t.current * 5) !== Math.floor((t.current - dt) * 5)) onM({ vodvi: S.vodvi, inni: inni.current })
  })
  const an = ast === 'an' && mognun
  return <group>
    <Hluti geo={g.bein} gerd={SPONG} /><Hluti geo={g.slimhud} gerd={SLIM} /><Hluti geo={g.hlust} gerd={{ ...HUD, a: '#e2a88c', tvihlida: true }} /><Hluti geo={g.hud} gerd={HUD} />
    <Hluti geo={g.kudungur} gerd={KUD} /><Hluti geo={g.forgardur} gerd={{ a: '#5cc0b4', b: '#2a7a74', tid: 1.8, hryf: 0.008, gljai: 0.7 }} />
    <Hluti geo={g.kokhlust} gerd={SLIM} birta={mognun ? 0.12 : 0.42} litur={loka && !mognun ? '#e05a4a' : '#c8645e'} />
    <Hluti geo={g.trumbuspennir} gerd={VODVI} birta={an ? 0 : mognun ? 1 : 0.25} litur={db >= 90 && mognun ? '#e8584a' : '#b8443c'} /><Hluti geo={g.istadsvodvi} gerd={VODVI} birta={an ? 0 : 1} litur={db >= 90 && mognun ? '#ff6a50' : '#b8443c'} />
    <Beinin h={h} an={an} fast={ast === 'fast' && mognun} />
    <Himna birta={0.55} sveifla={(r, w) => { const d = h.current.d, hatt = mognun && tid > 2 ? 0.35 * A.current * Math.sin(r * 7) * Math.cos(w * 2) * Math.sin(fasi.current * 1.3) : 0; return an ? A.current * Math.sin(fasi.current - 18) * (1 - r * r) : d * (1 - r * r) + hatt }} />
    {mognun ? <Loft afl={() => A.current} hradi={hradi} /> : <Kokhlustarloft op={() => op.current} />}
  </group>
}
export default function Midra({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['mognun', 'thrystingur'] as const, 'mognun')), [db, setDb] = useState(60), [tid, setTid] = useState(0.5), [ast, setAst] = useState<Astand>('heilt'), [m, setM] = useState({ vodvi: 0, inni: 760 }), [haed, setHaed] = useState(0), [kyngja, setK] = useState(0), [loka, setLoka] = useState(false)
  const ut = 760 - (760 - 523) * (haed / 3050), munur = m.inni - ut, deyf = ast === 'heilt' ? m.vodvi * 35 * (1 - mjuk(0.9, 2, tid)) : ast === 'an' ? 17.5 : 0, inn = Math.max(0, db - deyf), mognun = syn === 'mognun', vod = m.vodvi > 0.5
  return <Leiksvid {...ramma} lykill={`${syn}${ast}${vod}${loka}${Math.abs(munur) > 25}`} blad={<><Takkar merki="Sýn" kostir={[['mognun', 'Hljóðið inn'], ['thrystingur', 'Þrýstingurinn']]} gildi={syn} velja={setSyn} />
    {mognun ? <><h2>{ast === 'an' ? 'Hvað ef heyrnarbeinin vantar?' : ast === 'fast' ? 'Hvað ef ístaðið festist?' : vod ? 'Vöðvarnir taka í' : 'Úr lofti í vökva'}</h2>
      <Mal>{ast === 'an' ? 'Hljóðið lendir beint á glugganum. Mest af því endurkastast af vökvanum og heyrnin versnar um 15 til 20 dB.' : ast === 'fast' ? 'Bein hefur vaxið utan um fótplötuna. Hljóðið kemst ekki þessa leið en taugin er heil. Hægt er að setja gerviístað í staðinn.' : vod ? 'Vöðvarnir tveir stífa beinin 40 til 80 millisekúndum eftir að hávaðinn byrjar. Dýpstu tónarnir dofna um 30 til 40 dB. Þetta er of seint fyrir skot eða sprengingu.' : 'Erfitt er að hreyfa vökva með lofti. Himnan er 17 sinnum stærri en fótplatan og beinin virka eins og vogarstöng. Krafturinn á hvern fermillimetra verður 22-faldur.'} <H b={ast === 'fast' ? 'Gu 642' : ast === 'an' ? 'Gu 633, 634' : vod ? 'Gu 634' : 'Gu 633'} /></Mal>
      <div className="lifrarmaelar"><div className={db >= 90 ? 'illa' : ''}><span>Á hljóðhimnuna <b>{Math.round(db)} dB</b></span><i><u style={{ left: `calc(${(db / 120) * 100}% - 5px)`, background: db >= 90 ? '#ff8a6a' : '#7fe0b0' }} /></i></div><div className={ast !== 'heilt' ? 'illa' : ''}><span>Inn í kuðunginn <b>{ast === 'fast' ? 'mjög lítið' : `${Math.round(inn)} dB`}</b></span><i><u style={{ left: `calc(${ast === 'fast' ? 6 : (inn / 120) * 100}% - 5px)`, background: ast !== 'heilt' ? '#ff8a6a' : '#7fe0b0' }} /></i></div></div>
      <Sledi n="Styrkur" min={20} max={115} step={1} v={db} set={setDb} gildi={`${db} dB`} /><Sledi n="Tíðni" min={0.1} max={4} step={0.1} v={tid} set={setTid} gildi={`${tala(tid * 1000)} Hz`} />
      <div className="takkar">{ast !== 'heilt' && <button type="button" onClick={() => setAst('heilt')}>Laga eyrað</button>}{([['an', 'Hvað ef heyrnarbeinin vantar?'], ['fast', 'Hvað ef ístaðið festist?']] as [Astand, string][]).filter(([k]) => k !== ast).map(([k, n]) => <button key={k} type="button" onClick={() => setAst(k)}>{n}</button>)}</div>
      <Mal className="smatt">{vod ? <>Viðbragðið dregur líka úr þinni eigin rödd þegar þú talar. Hreinir tónar vekja það við um 90 til 95 dB. <H b="Gu 634" r={['schairer21']} /></> : <>Hreyfingin er hægð og ýkt. Ístaðið fer þrjá fjórðu af leið hamarsins en með 1,3 sinnum meiri krafti. <H b="Gu 633" /></>}</Mal></>
      : <><h2>{loka ? 'Hvað ef þú ert með kvef?' : munur > 25 ? 'Himnan bungar út' : munur < -25 ? 'Himnan sogast inn' : 'Sami þrýstingur beggja vegna'}</h2>
        <Mal>{Math.abs(munur) > 25 ? (loka ? 'Kokhlustin er bólgin og opnast ekki. Himnan er strekkt og snögg breyting getur jafnvel rofið hana.' : `Loftið úti er orðið ${munur > 0 ? 'þynnra' : 'þéttara'} en loftið í miðeyranu. Kyngdu til að opna kokhlustina.`) : 'Miðeyrað er fullt af lofti. Kokhlustin tengir það við nefkokið og jafnar þrýstinginn þegar þú kyngir eða geispar. Farðu upp á fjall og sjáðu hvað himnan gerir.'} <H b={Math.abs(munur) > 25 ? '294; Gr 961' : 'Gr 958, 961; 294'} /></Mal>
        <div className="lifrarmaelar"><div><span>Úti <b>{Math.round(ut)} mmHg</b></span><i><u style={{ left: `calc(${((ut - 500) / 280) * 100}% - 5px)`, background: '#7fe0b0' }} /></i></div><div className={Math.abs(munur) > 25 ? 'illa' : ''}><span>Í miðeyranu <b>{Math.round(m.inni)} mmHg</b></span><i><u style={{ left: `calc(${((m.inni - 500) / 280) * 100}% - 5px)`, background: Math.abs(munur) > 25 ? '#ff8a6a' : '#7fe0b0' }} /></i></div></div>
        <Sledi n="Hæð yfir sjó" min={0} max={3050} step={50} v={haed} set={setHaed} gildi={`${tala(haed)} m`} />
        <div className="takkar"><button type="button" className="adal" onClick={() => setK(kyngja + 1)}>Kyngja</button><button type="button" onClick={() => { if (!loka) setHaed(haed > 1000 ? 0 : 2400); setLoka(!loka) }}>{loka ? 'Láta kvefið batna' : 'Hvað ef þú ert með kvef?'}</button></div>
        <Mal className="smatt">Loftþrýstingur er 760 mmHg við sjávarmál og 523 mmHg í um 3.050 metra hæð. <H b="Gu 527" /></Mal></>}</>}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} min={1.5} max={30} ljomi={0.2} lysing="Hljóðhimnan og heyrnarbeinin hreyfast"><Suspense fallback={null}>
      <Hreyfa syn={syn} db={db} tid={tid} ast={ast} loka={loka} skiptamunur={{ ut, inni: m.inni, kyngja }} onM={setM} />
      {mognun ? <><Merki position={cm([-0.6, -3.4, 1.6])} hlid={-60} texti="Hljóðhimna, 55 mm²" flokkur="lina" />{ast !== 'an' && <><Merki position={cm([0.4, 7.2, 1])} hlid={-70} texti="Hamar" flokkur="lina" /><Merki position={cm([1.3, 5.6, -1])} hlid={90} texti="Steðji" flokkur="lina" /><Merki position={cm([5.6, 1.7, -0.4])} hlid={130} texti="Ístað, 3,2 mm²" flokkur="lina" /></>}</> : <><Merki position={cm([11, -12, 8])} hlid={80} texti={loka ? 'Bólgin kokhlust' : 'Kokhlust'} flokkur="lina" /><Merki position={cm([2.4, -3.2, 0])} hlid={110} texti="Miðeyra" flokkur="lina" /></>}
    </Suspense></Strigi>
  </Leiksvid>
}
