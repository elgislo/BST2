import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { glerefni, Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './Auga'
import './auga.css'

type Syn = 'rofa' | 'giska'
type Stadur = 'htaug' | 'vtaug' | 'vixl' | 'hbraut' | 'vbraut' | 'borkur'
/** Hægri hlið líkamans er við -x, eins og í heili.glb. */
type Hlid = -1 | 1
const K = 10, O: P3 = [0, 6.9, -0.12], BLA = '#4a9cff', GUL = '#ff9a3c', DAUD = '#4a444c'
interface Brun { auga: Hlid; nasal: boolean; hvel: Hlid; svid: Hlid; bitar: Record<'taug' | 'braut' | 'geislun', THREE.BufferGeometry> }
/** Brautirnar fjórar: nefhelmingur og gagnaugahelmingur hvorrar sjónhimnu. Nefhelmingurinn fer yfir í víxlunum. */
function brautir(): Brun[] {
  const u: Brun[] = []
  for (const s of [-1, 1] as Hlid[]) for (const nasal of [false, true]) {
    const h = (nasal ? -s : s) as Hlid, o = nasal ? -s : s, g: Record<'taug' | 'braut' | 'geislun', THREE.BufferGeometry[]> = { taug: [], braut: [], geislun: [] }
    for (let i = 0; i < 6; i++) {
      const a = slembi(i, 1) - 0.5, b = slembi(i, 2) - 0.5, d = (x: number, y: number, z: number, k = 1): P3 => [x + a * 0.02 * k, y + b * 0.02 * k, z], v = nasal ? 0.012 : 0
      g.taug.push(ror([d(s * 0.31 + o * (0.05 + 0.045 * slembi(i, 3)), 6.68, 0.555, 5), d(s * 0.31 + o * 0.03, 6.71, 0.535, 2), d(s * 0.307 + o * 0.008, 6.722, 0.505, 0.8), d(s * 0.285 + o * 0.009, 6.732, 0.47), d(s * 0.18 + o * 0.011, 6.765, 0.36), d(s * 0.077 + o * 0.012, 6.838, 0.24), d(nasal ? s * 0.012 : s * 0.05, 6.888, 0.165)], 0.0036, 70, 7))
      g.braut.push(ror([d(nasal ? s * 0.012 : s * 0.05, 6.888, 0.165), d(nasal ? h * 0.045 : h * 0.07, 6.905, 0.125), d(h * 0.178, 6.911, 0.062), d(h * (0.222 - v), 6.908, 0), d(h * (0.234 - v), 6.902, -0.06), d(h * (0.222 - v), 6.894, -0.115), d(h * 0.205, 6.902, -0.15)], 0.0036, 60, 7))
      const f = (i + (nasal ? 0.5 : 0)) / 6 - 0.5
      g.geislun.push(ror([d(h * 0.205, 6.902, -0.15), [h * (0.27 + 0.02 * b), 6.92 + f * 0.05, -0.2], [h * (0.345 + 0.03 * a), 6.945 + f * 0.2, -0.36], [h * (0.33 + 0.03 * b), 6.955 + f * 0.24, -0.55], [h * (0.2 + 0.02 * a), 6.955 + f * 0.16, -0.72], [h * 0.055, 6.95 + f * 0.09, -0.7 - 0.24 * slembi(i, nasal ? 6 : 7)]], 0.0036, 70, 7))
    }
    u.push({ auga: s, nasal, hvel: h, svid: -h as Hlid, bitar: { taug: mergeGeometries(g.taug), braut: mergeGeometries(g.braut), geislun: mergeGeometries(g.geislun) } })
  }
  return u
}
/** Hvar boðin stöðvast: 0 við augað, 1 í víxlunum, 2 í berkinum og 3 hvergi. */
const naer = (b: Brun, c: Stadur | null) => (c === (b.auga < 0 ? 'htaug' : 'vtaug') ? 0 : (c === 'vixl' && b.nasal) || c === (b.hvel < 0 ? 'hbraut' : 'vbraut') ? 1 : c === 'borkur' ? 2 : 3)
/** Sér augað þennan helming sjónsviðsins? */
const ser = (auga: Hlid, svid: Hlid, c: Stadur | null) => { const h = -svid as Hlid, nasal = h !== auga; return naer({ auga, nasal, hvel: h, svid } as Brun, c) === 3 }
const STADIR: { id: Stadur; n: string; p: P3; hlid: number; h: string; x: string; b: string }[] = [
  { id: 'htaug', n: 'Hægri sjóntaug', p: [-0.235, 6.752, 0.42], hlid: 60, h: 'Hægra augað er blint', x: 'Öll boð úr auganu fara um taugina. Hitt augað er ósnortið.', b: 'Gu 627' },
  { id: 'vtaug', n: 'Vinstri sjóntaug', p: [0.23, 6.752, 0.42], hlid: -60, h: 'Vinstra augað er blint', x: 'Öll boð úr auganu fara um taugina. Hitt augað er ósnortið.', b: 'Gu 627' },
  { id: 'vixl', n: 'Sjóntaugavíxl', p: [0, 6.9, 0.15], hlid: 95, h: 'Ytri helmingarnir hverfa', x: 'Aðeins þræðir úr nefhelmingi sjónhimnanna fara hér yfir. Þeir sjá út til hliðanna, því myndin snýr öfugt á sjónhimnunni. Oftast er það æxli í heiladinglinum sem þrýstir á að neðan.', b: 'Gu 627' },
  { id: 'hbraut', n: 'Hægri sjónbraut', p: [-0.226, 6.908, 0], hlid: 70, h: 'Vinstri helmingurinn hverfur', x: 'Hér eru saman komnir þræðir úr báðum augum sem horfa til vinstri. Þess vegna missa bæði augun sama helming.', b: 'Gu 627' },
  { id: 'vbraut', n: 'Vinstri sjónbraut', p: [0.226, 6.908, 0], hlid: -70, h: 'Hægri helmingurinn hverfur', x: 'Hér eru saman komnir þræðir úr báðum augum sem horfa til hægri. Þess vegna missa bæði augun sama helming.', b: 'Gu 627' },
  { id: 'borkur', n: 'Sjónbörkur', p: [0, 6.95, -0.88], hlid: 95, h: 'Engin meðvituð sjón', x: 'Augun eru heil en ekkert sést. Sumir snúa samt augunum að hreyfingu án þess að vita af því, líklega um eldri leið í miðheilanum.', b: 'Gu 627' },
]
/** Á síma er bilið á milli nafnanna aukið svo þau leggist ekki hvert á annað. */
const MJOP: Partial<Record<Stadur, P3>> = { htaug: [-0.25, 6.752, 0.5], vtaug: [0.25, 6.752, 0.5], hbraut: [-0.28, 6.908, -0.13], vbraut: [0.28, 6.908, -0.13] }
const LINUR = STADIR.map((s) => s.id)
function Senan({ c, giska, onVelja, synaRett }: { c: Stadur | null; giska: boolean; onVelja: (s: Stadur) => void; synaRett: boolean }) {
  const g = useNet('sjonbraut'), h = useNet('heili'), B = useMemo(brautir, []), gler = useMemo(() => glerefni('#ff9a90', 0.085), []), syna = giska && !synaRett ? null : c, ax = useRef<THREE.Group>(null), hr = useRef<THREE.Mesh>(null), D = useMemo(() => { h.heiladingull.computeBoundingBox(); return h.heiladingull.boundingBox!.getCenter(new THREE.Vector3()) }, [h])
  const val = STADIR.find((s) => s.id === syna)
  useFrame(({ clock }, dt) => { const k = Math.min(1, dt * 2.5); if (ax.current) { const m = syna === 'vixl' ? 1.95 : 1; ax.current.scale.setScalar(ax.current.scale.x + (m - ax.current.scale.x) * k) } if (hr.current) hr.current.scale.setScalar(1 + 0.12 * Math.sin(clock.elapsedTime * 4)) })
  const litur = (b: Brun, bit: number) => (naer(b, syna) >= bit + (bit ? 1 : 0) && !(bit === 0 && naer(b, syna) === 0) ? (b.svid > 0 ? BLA : GUL) : DAUD)
  return <group scale={K} position={O.map((x) => -x * K) as P3}>
    {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((n) => <mesh key={n} geometry={h[n]} material={gler} raycast={() => null} renderOrder={6} />)}
    <Hluti geo={g.augu} gerd={{ a: '#e4d8cc', b: '#a8907e', tid: 3, hryf: 0.004, gljai: 0.8, tvihlida: true }} birta={0.4} />
    {(['htaug', 'vtaug', 'vixl', 'hbraut', 'vbraut'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#f2e4c0', b: '#b09058', tid: 6, hryf: 0.004, gljai: 0.4 }} birta={0.12} />)}
    {(['vhne', 'hhne'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#c8a0ff', b: '#6a44a8', tid: 6, hryf: 0.004 }} birta={0.75} />)}
    <Hluti geo={g.efrihaedir} gerd={{ a: '#8ae0b0', b: '#3a8a60', tid: 6, hryf: 0.004 }} birta={0.8} />
    {B.map((b, i) => (['taug', 'braut', 'geislun'] as const).map((bit, j) => { const l = litur(b, j), lif = l !== DAUD; return <Aed key={`${i}${bit}`} geo={b.bitar[bit]} litur={l} dokk={lif ? undefined : '#241f26'} ljos={l} puls={lif ? 1.1 : 0} hradi={0.55} /> }))}
    <group position={D}><group ref={ax}><group position={[-D.x, -D.y, -D.z]}><Hluti geo={h.heiladingull} gerd={{ a: '#ff9ab0', b: '#b04a68', tid: 6, hryf: 0.01 }} litur={syna === 'vixl' ? '#ff5a6a' : '#e8a0b0'} birta={syna === 'vixl' ? 1 : 0.7} /></group></group></group>
    {val && <mesh ref={hr} position={val.p} rotation={[val.id === 'borkur' ? 0 : 0.2, 0, 0]}><torusGeometry args={[val.id === 'borkur' ? 0.12 : val.id === 'vixl' ? 0.08 : 0.042, 0.005, 12, 48]} /><meshStandardMaterial color="#ff3a4a" emissive="#ff2a3a" emissiveIntensity={1.4} /></mesh>}
    {STADIR.map((s) => (!MJO || !val || s.id === val.id) && <Merki key={s.id} position={MJO ? MJOP[s.id] ?? s.p : s.p} hlid={s.hlid} texti={s.n} flokkur={`lina${syna === s.id ? ' valinn' : ''}`} onSmell={() => onVelja(s.id)} />)}
  </group>
}
/** Sjónsvið hvors auga eins og manneskjan sjálf sér það. Vinstra augað er vinstra megin. */
function Svidin({ c, merkt = true }: { c: Stadur | null; merkt?: boolean }) {
  const R = 62
  return <figure className="sjonin"><svg viewBox="0 0 320 160" role="img" aria-label="Sjónsvið beggja augna"><defs>{[0, 1].map((i) => <clipPath key={i} id={`svid${i}`}><circle r={R} /></clipPath>)}</defs>
    {([1, -1] as Hlid[]).map((auga, i) => <g key={auga} transform={`translate(${i ? 238 : 82} 72)`}><g clipPath={`url(#svid${i})`}><rect x={-R} y={-R} width={R} height={2 * R} fill="#2a62a8" /><rect x="0" y={-R} width={R} height={2 * R} fill="#b8641e" /><path d={`M${-R} 26 L-34 -10 L-16 12 L4 -26 L30 16 L44 2 L${R} 22 V${R} H${-R}Z`} fill="#fff" fillOpacity="0.28" /><path d={`M${-R} 30 Q0 18 ${R} 30 V${R} H${-R}Z`} fill="#fff" fillOpacity="0.2" /><circle cx="20" cy="-38" r="9" fill="#ffe9a0" />
      {([1, -1] as Hlid[]).map((sv) => <rect key={sv} x={sv > 0 ? -R : 0} y={-R} width={R} height={2 * R} fill="#07050a" style={{ opacity: ser(auga, sv, c) ? 0 : 0.96, transition: 'opacity .7s' }} />)}</g>
      <circle r={R} fill="none" stroke="#fff" strokeOpacity=".35" /><path d="M-3 0H3M0 -3V3" stroke="#fff" /><circle cx={auga > 0 ? -R / 6 - 1 : R / 6 + 1} cy="3" r="2.6" fill="#07050a" />{merkt && <text y={R + 17} textAnchor="middle" style={{ fill: '#e8d4ce', fontSize: 11 }}>{auga > 0 ? 'Vinstra auga' : 'Hægra auga'}</text>}</g>)}</svg></figure>
}
const slembistadur = (fyrri?: Stadur): Stadur => { const l = LINUR.filter((s) => s !== fyrri); return l[Math.floor(Math.random() * l.length)] }
export default function Sjonbrautin({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['rofa', 'giska'] as const, 'rofa')), [c, setC] = useState<Stadur | null>(null), [gata, setGata] = useState<Stadur>(slembistadur), [svar, setSvar] = useState<Stadur | null>(null), [stig, setStig] = useState([0, 0])
  const giska = syn === 'giska', nu = giska ? gata : c, st = STADIR.find((s) => s.id === nu)
  const velja = (s: Stadur) => { if (!giska) setC(c === s ? null : s); else if (!svar) { setSvar(s); setStig([stig[0] + (s === gata ? 1 : 0), stig[1] + 1]) } }
  const blad = <><Takkar merki="Sýn" kostir={[['rofa', 'Rjúfa brautina'], ['giska', 'Hvar er skemmdin?']]} gildi={syn} velja={setSyn} />
    {!giska ? <><h2>{st ? st.h : 'Vinstri heimur, hægri heili'}</h2><Svidin c={c} /><Mal>{st ? <>{st.x} <H b={st.b} /></> : <>Allt sem er vinstra megin við þig lendir í hægra heilahvelinu, úr báðum augum. Nefhelmingur hvorrar sjónhimnu sendir þræði yfir miðjuna. <H b="Gu 623" /></>}</Mal>
      {MJO && !st && <Mal className="smatt">Hvað ef brautin rofnar? Það sem hverfur úr sjóninni segir hvar skemmdin er. <H b="Gu 627" /></Mal>}
      {MJO && <Takkar merki="Rjúfa" kostir={STADIR.map((s) => [s.id, s.n] as [Stadur, string])} gildi={c} velja={velja} />}
      {st ? <div className="takkar"><button type="button" className="adal" onClick={() => setC(null)}>Laga aftur</button></div> : !MJO && <Mal className="smatt">Hvað ef brautin rofnar? Smelltu á nafn í myndinni. Það sem hverfur úr sjóninni segir hvar skemmdin er. <H b="Gu 627" /></Mal>}
      <ul className="lykill i-rod"><li><i style={{ background: BLA }} />Vinstra sjónsvið</li><li><i style={{ background: GUL }} />Hægra sjónsvið</li><li><i style={{ background: '#c8a0ff' }} />Lateral geniculate body</li></ul>
      <Mal className="smatt">Lateral geniculate body í stúkunni er eina millistöðin á leiðinni. Miðgrófin fær langmest pláss í sjónberkinum. <H b="Gu 623, 624" /></Mal></>
      : <><p className="talning">{stig[0]} rétt af {stig[1]}</p><h2>{svar ? (svar === gata ? 'Rétt' : `Nei, þetta er ${st!.n.toLowerCase()}`) : 'Hvar er skemmdin?'}</h2><Svidin c={gata} />{svar ? <Mal>{st!.h}. {st!.x} <H b={st!.b} /></Mal> : <p className="meginmal">Svona sér manneskjan með hvoru auga. {MJO ? 'Veldu staðinn.' : 'Smelltu á staðinn í heilanum.'}</p>}
        {svar ? <div className="takkar"><button type="button" className="adal" onClick={() => { setGata(slembistadur(gata)); setSvar(null) }}>Næsta</button></div> : MJO && <Takkar merki="Staður" kostir={STADIR.map((s) => [s.id, s.n] as [Stadur, string])} gildi={null} velja={velja} />}</>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${nu}${svar}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [0, 44, -12] : [0, 27, -13], a: MJO ? [0, 0, -5.4] : [0, 0, -1.4] }} hlidrun={0.12} min={6} max={80} ljomi={0.28} lysing="Sjónbrautin frá augum að hnakkablaði"><Suspense fallback={null}>
      <Senan c={nu} giska={giska} synaRett={!!svar} onVelja={velja} />
    </Suspense></Strigi>
  </Leiksvid>
}

/* Senurnar eru líka notaðar í símaútgáfunni, src/simi. */
export { BLA, GUL, K as BRAUTARKVARDI, naer as brautarstopp, O as BRAUTARMIDJA, Senan as Brautin, type Stadur, STADIR, Svidin }
