import { Suspense, useMemo, useState, type ReactNode } from 'react'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, MJO, ror, Sledi, Takkar, undirslod, type Rammi } from '../lifur/efni'
import type { P3 } from '../sjukdomar/Senur'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { useNafnaleikur, type Hlutur } from '../svid/Nafnaleikur'
import { Nofn } from '../svid/Nofn'
import { TAUGAR } from './likan'
import { formid, Sneid, stadir } from './Sneid'

type Hl = Hlutur & { m: string }
const HLUTAR: Hl[] = [
  { id: 'framhorn', m: 'gratt', n: 'Framhorn', x: 'Hér sitja hreyfitaugafrumurnar sem stjórna vöðvunum. Símar þeirra fara út um framrótina.', b: 'Gu 655, 656; Gr 106' },
  { id: 'afturhorn', m: 'gratt', n: 'Afturhorn', x: 'Skynboð koma hingað inn. Hér skipta boð um sársauka og hita um taugafrumu.', b: 'Gu 573, 580; 242' },
  { id: 'hlidarhorn', m: 'gratt', n: 'Hliðarhorn', x: 'Taugafrumur driftaugakerfisins. Hornið er aðeins í brjósthluta og efst í lendahluta.', b: '242' },
  { id: 'afturstr', m: 'aftur', n: 'Posterior column', x: 'Ber fína snertingu, titring og stöðuskyn beint upp í mænukylfu.', b: 'Gu 573, 574' },
  { id: 'hlidarstr', m: 'hlid', n: 'Lateral column', x: 'Stærsta hreyfibrautin fer hér niður. Boð um sársauka og hita fara hér upp.', b: 'Gu 580, 669' },
  { id: 'framstr', m: 'fram', n: 'Anterior column', x: 'Fremsti strengurinn. Hluti hreyfibrautanna og grófrar snertingar fer hér um.', b: 'Gu 580, 669' },
  { id: 'gong', m: '', n: 'Miðgangur', x: 'Örmjór gangur eftir endilangri mænunni.', b: 'Gr 100' },
  { id: 'hnod', m: '', n: 'Mænuhnoð', x: 'Hér eru frumubolir allra skyntaugafrumna sem koma inn í mænuna. Þeir eru utan við hana.', b: 'Gr 106' },
  { id: 'afturrot', m: '', n: 'Afturrót', x: 'Aðeins skynboð inn.', b: 'Gr 106' },
  { id: 'framrot', m: '', n: 'Framrót', x: 'Aðeins hreyfiboð út.', b: 'Gr 106' },
]
/** Brautirnar sem sjást þegar kveikt er á þeim. */
const BRAUTIR: { n: string; l: string; b: string; x: string; upp: boolean; s: (i: number, h: number) => P3[] }[] = [
  { n: 'Posterior column', l: '#5fb4ff', x: 'Fín snerting, titringur og stöðuskyn. Fætur innst, handleggir utar.', b: 'Gu 573, 574', upp: true, s: (i, h) => { const a = stadir(i, h); return [[a.innst[0], a.innst[1], 0.13], [a.utar[0], a.utar[1], i < 14 ? 0.13 : 0]] } },
  { n: 'Spinothalamic tract', l: '#ffc04a', x: 'Sársauki, hiti, kláði og gróf snerting.', b: 'Gu 573, 580', upp: true, s: (i, h) => { const a = stadir(i, h), f = formid(i); return [[a.verkja[0], a.verkja[1], 0.12], [a.verkja[0] * 0.82, a.verkja[1] - 0.17 * f.ry, 0.1]] } },
  { n: 'Corticospinal tract', l: '#ff5f6a', x: 'Viljastýrðar hreyfingar. Hún fer niður.', b: 'Gu 669', upp: false, s: (i, h) => { const a = stadir(i, h), f = formid(i); return [[a.hreyfi[0], a.hreyfi[1], 0.17], [h * 0.11, -0.62 * f.ry, 0.06]] } },
]
export default function Thversnid({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<'hlutar' | 'brautir'>(() => undirslod(['hlutar', 'brautir'], 'hlutar')), [i, setI] = useState(5), [v, setV] = useState('framhorn'), leikur = useNafnaleikur(HLUTAR.filter((x) => x.id !== 'hlidarhorn' || (i > 7 && i < 22)), { fjoldi: 8, adeinsNafn: true }), T = TAUGAR[i], hl = i > 7 && i < 22
  const lyst = leikur.virkt ? leikur.lyst : v, V = HLUTAR.find((x) => x.id === v)!, s = stadir(i, 1), f = formid(i), hx = f.rx + 0.95
  const r = useMemo(() => ([1, -1] as const).map((h) => { const a = stadir(i, h), D = (p: P3[], q: number) => ror(p, q, 40, 10); return { a: D([[a.afturhorn[0], a.afturhorn[1], 0], [a.rotA[0], a.rotA[1], 0], [h * (f.rx + 0.35), f.ry * 0.62, 0], [h * hx, 0.18, 0]], 0.075), f: D([[a.framhorn[0], a.framhorn[1], 0], [a.rotF[0], a.rotF[1], 0], [h * (f.rx + 0.4), -f.ry * 0.5, 0], [h * hx, -0.02, 0]], 0.065), u: D([[h * hx, 0.08, 0], [h * (hx + 0.8), -0.12, 0]], 0.12) } }), [i])
  const kula = useMemo(() => { const g = new THREE.SphereGeometry(1, 30, 22); g.scale(0.27, 0.17, 0.17); return g }, []), gong = useMemo(() => { const g = new THREE.CylinderGeometry(0.032, 0.032, 0.6, 20); g.rotateX(Math.PI / 2); return g }, []), braut = useMemo(() => { const g = new THREE.CylinderGeometry(1, 1, 0.56, 32); g.rotateX(Math.PI / 2); return g }, [])
  const P: Record<string, [P3, number]> = { framhorn: [[-s.framhorn[0], s.framhorn[1], 0.3], -1], afturhorn: [[-s.afturhorn[0], s.afturhorn[1], 0.3], -1], hlidarhorn: [[-s.hlidarhorn[0], 0.02, 0.3], -1], afturstr: [[s.innst[0], s.innst[1], 0.28], 1], hlidarstr: [[s.hreyfi[0] * 1.15, s.hreyfi[1] - 0.15, 0.28], 1], framstr: [[0.2, -f.ry * 0.78, 0.28], 1], gong: [[0, 0, 0.32], 1], hnod: [[hx - 0.18, 0.28, 0.15], 1], afturrot: [[-(f.rx + 0.3), f.ry * 0.66, 0.08], -1], framrot: [[-(f.rx + 0.3), -f.ry * 0.58, 0.08], -1] }
  const nofn = (leikur.virkt ? HLUTAR.filter((x) => leikur.nofn && x.id === leikur.lyst) : HLUTAR.filter((x) => (x.id !== 'hlidarhorn' || hl) && (!MJO || x.id === v || ['framhorn', 'afturstr', 'hnod'].includes(x.id)))).map((x) => ({ id: x.id, p: P[x.id][0], texti: x.n, hlid: P[x.id][1], bent: x.id === lyst }))
  const blad: ReactNode = leikur.virkt ? leikur.blad : <><Takkar merki="Sýn" kostir={[['hlutar', 'Hlutarnir'], ['brautir', 'Brautirnar']]} gildi={syn} velja={setSyn} />
    {syn === 'hlutar' ? <><h2>{V.n}</h2><Mal>{V.x} <H b={V.b} /></Mal></> : <><h2>Hver braut á sinn stað</h2>{BRAUTIR.map((x) => <p key={x.n} className="maenulykill"><i style={{ background: x.l }} /><span><b>{x.n}</b> {x.x} <H b={x.b} /></span></p>)}</>}
    <Sledi n="Hæð í mænunni" v={i} set={(x) => { setI(x); if (v === 'hlidarhorn' && (x < 8 || x > 21)) setV('framhorn') }} min={0} max={30} step={1} gildi={T.n} />
    {syn === 'hlutar' && <div className="takkar"><button type="button" className="adal" onClick={() => leikur.byrja()}>Nafnaleikur</button></div>}
    <Mal className="smatt">{T.sv === 'hals' && i > 3 || i === 8 ? <>Framhornin eru breið hér því þaðan er handleggjunum stjórnað. <H b="Gr 99" /></> : hl ? <>Hliðarhornið sést aðeins á þessu bili. Framhornin eru mjó því hér eru engir útlimir. <H b="242; Gr 99" /></> : i > 19 && i < 28 ? <>Mænan þykknar aftur hér því héðan er fótunum stjórnað. <H b="Gr 99" /></> : <>Gráa efnið er frumubolir og það hvíta er símar með mýli. <H b="Gr 100; 242" /></>}</Mal></>
  return <Leiksvid {...ramma} lykill={`${syn}${leikur.lykill}${v}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [1.4, 1.3, 11.2] : [1.5, 1.4, 12], a: [0, -0.05, 0] }} hlidrun={0.06} min={2} max={16} ljomi={0.12} lysing="Þversnið af mænu"><Suspense fallback={null}>
      <Sneid i={i} valid={(h) => syn === 'hlutar' && HLUTAR.some((x) => x.id === lyst && x.m === h && h !== 'gratt')} onVelja={leikur.virkt ? undefined : (h) => { setSyn('hlutar'); setV(h === 'gratt' ? (v === 'framhorn' ? 'afturhorn' : v === 'afturhorn' && hl ? 'hlidarhorn' : 'framhorn') : { aftur: 'afturstr', hlid: 'hlidarstr', fram: 'framstr' }[h]) }} />
      {syn === 'hlutar' && ['framhorn', 'afturhorn', 'hlidarhorn'].includes(lyst ?? '') && [1, -1].map((h) => { const q = stadir(i, h)[lyst as 'framhorn']; return <mesh key={h} position={[q[0], q[1], 0.29]} raycast={() => null}><sphereGeometry args={[lyst === 'framhorn' ? 0.09 + f.fram * 0.2 : 0.08, 24, 18]} /><meshStandardMaterial color="#ffd06a" emissive="#ffb030" emissiveIntensity={0.9} /></mesh> })}
      {r.map((x, k) => <group key={k}><Hluti geo={x.a} gerd={{ a: '#6fb0f0', b: '#3a6aa8', tid: 6, hryf: 0.01 }} valid={lyst === 'afturrot' && syn === 'hlutar'} onVelja={leikur.virkt ? undefined : () => { setSyn('hlutar'); setV('afturrot') }} /><Hluti geo={x.f} gerd={{ a: '#f07a70', b: '#a83a38', tid: 6, hryf: 0.01 }} valid={lyst === 'framrot' && syn === 'hlutar'} onVelja={leikur.virkt ? undefined : () => { setSyn('hlutar'); setV('framrot') }} /><Hluti geo={x.u} gerd={{ a: '#ecd890', b: '#b09a50', tid: 6, hryf: 0.01 }} /><group position={[(k ? -1 : 1) * (hx - 0.22), 0.25, 0]} rotation={[0, 0, (k ? -1 : 1) * -0.55]}><Hluti geo={kula} gerd={{ a: '#6fb0f0', b: '#3a6aa8', tid: 7, hryf: 0.015 }} valid={lyst === 'hnod' && syn === 'hlutar'} onVelja={leikur.virkt ? undefined : () => { setSyn('hlutar'); setV('hnod') }} /></group></group>)}
      <Hluti geo={gong} gerd={{ a: '#5a2a38', b: '#2a1018' }} valid={lyst === 'gong' && syn === 'hlutar'} />
      {syn === 'brautir' && BRAUTIR.flatMap((x) => [1, -1].flatMap((h) => x.s(i, h).map((p, k) => <group key={x.n + h + k} position={[p[0], p[1], 0]} scale={[Math.max(0.001, p[2] * f.rx * 0.85), Math.max(0.001, p[2] * f.ry * 1.05), 1]}><Hluti geo={braut} gerd={{ a: x.l, tid: 14, hryf: 0.006 }} valid /></group>)))}
      {syn === 'hlutar' && nofn.length > 0 && <Nofn listi={nofn} onSmell={leikur.virkt ? undefined : setV} />}
    </Suspense></Strigi>
  </Leiksvid>
}
