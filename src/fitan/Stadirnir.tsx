import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, MJO, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { stokkva } from '../svid/leid'
import { Merki } from '../svid/Merki'
import { Bledlar, Glerlikami, HUDFITA, type Bledill } from './efni'

const STADIR = ['allt', 'hud', 'netja', 'nyru', 'hjarta', 'mergur'] as const
type Stadur = (typeof STADIR)[number]

/** Stóra netja: svunta sem hangir frá maganum niður fyrir framan garnirnar. */
function netja(): Bledill[] {
  const ut: Bledill[] = [], z = (x: number, y: number) => 0.99 - 0.24 * (x / 0.9) ** 2 - 0.16 * Math.max(0, 0.5 - y) + 0.05 * Math.max(0, y - 1.4)
  for (let i = 0; ut.length < (MJO ? 420 : 760) && i < 6000; i++) {
    const x = (slembi(i, 1) * 2 - 1) * 0.92, y = 2 - slembi(i, 2) * 2.4, brun = -0.22 + 0.12 * Math.sin(x * 5) + 0.35 * x * x; if (y < brun) continue
    // Fitan liggur þykkust meðfram æðunum og þynnst á milli þeirra.
    const net = Math.min(Math.abs(Math.sin(x * 7 + Math.sin(y * 2.4) * 0.8)), Math.abs(Math.sin(y * 5 + x * 1.7)) + 0.15); if (net > 0.3 + 0.5 * slembi(i, 3)) continue
    ut.push({ p: [x, y, z(x, y) + 0.03 * (slembi(i, 4) - 0.5)], r: 0.075 - 0.04 * net, n: [x * 0.55, 0, 1], flatt: 0.55 })
  }
  return ut
}
/** Bleðlar utan á líffæri. velja segir hvar þeir eiga að vera. */
function utan(g: THREE.BufferGeometry, n: number, r: number, ut: number, velja: (p: THREE.Vector3, n: THREE.Vector3) => boolean, k: number): Bledill[] {
  const P = g.attributes.position, N = g.attributes.normal, u: Bledill[] = [], p = new THREE.Vector3(), m = new THREE.Vector3()
  for (let i = 0; u.length < n && i < n * 30; i++) {
    const j = Math.floor(slembi(i, k) * P.count); p.fromBufferAttribute(P, j); m.fromBufferAttribute(N, j).normalize(); if (!velja(p, m)) continue
    const d = ut * (0.3 + slembi(i, k + 1)); u.push({ p: [p.x + m.x * d + 0.04 * (slembi(i, k + 3) - 0.5), p.y + m.y * d + 0.04 * (slembi(i, k + 4) - 0.5), p.z + m.z * d], r: r * (0.7 + 0.6 * slembi(i, k + 2)), n: [m.x, m.y, m.z] })
  }
  return u
}
/** Ás hjartans frá grunni að broddi. Skorurnar eru þvert á hann og eftir honum. */
const AS = new THREE.Vector3(0.52, -0.62, 0.42).normalize(), HM = new THREE.Vector3(0.24, 3.76, 0.34)
const MERG: P3[] = [[1.17, -0.85, -0.2], [1.1, -1.3, -0.1], [1.09, -1.7, -0.02], [1.05, -2.1, 0.03], [0.96, -2.5, 0.04], [0.92, -2.9, 0.05], [0.9, -3.3, 0.03], [0.84, -3.7, 0.04], [0.77, -4.05, 0]]

function Senan({ s, velja }: { s: Stadur; velja: (s: Stadur) => void }) {
  const L = useNet('likami'), F = useNet('liffaeri'), allt = s === 'allt'
  const net = useMemo(netja, []), ny = useMemo(() => utan(L.nyru, MJO ? 260 : 460, 0.075, 0.11, (p, n) => n.z > -0.1 || Math.abs(p.x) > 0.8 || n.y < -0.6 || n.y > 0.6, 20), [L])
  const hj = useMemo(() => { const w = new THREE.Vector3(); return utan(F.hjarta, MJO ? 240 : 420, 0.05, 0.015, (p, n) => { w.copy(p).sub(HM); if (w.dot(n) < 0.05) return false; const d = w.dot(AS), u = (4.02 - p.y) / 0.66; return (Math.abs(d + 0.12) < 0.085 && p.y < 4.04) || (u > 0 && u < 1 && n.z > 0.15 && Math.abs(p.x - (0.38 + 0.16 * u + 0.03 * Math.sin(u * 5))) < 0.05 * (1.15 - 0.5 * u)) }, 40) }, [F])
  const merg = useMemo(() => [1, -1].map((h) => ror(MERG.map(([x, y, z]) => [x * h, y, z] as P3), 0.085, 80, 16)), [])
  const smella = (k: Stadur) => (allt ? () => velja(k) : undefined)
  return <group>
    <Glerlikami styrkur={s === 'hud' ? 0.5 : 0.42} />
    <Bledlar b={HUDFITA.bak} syna={allt || s === 'hud'} /><Bledlar b={HUDFITA.fram} syna={s === 'hud'} />
    <Hluti geo={F.hjarta} gerd={{ a: '#b8383c', b: '#6a1a22', tid: 4, hryf: 0.01, gljai: 0.6 }} birta={allt || s === 'hjarta' ? 1 : 0.12} />
    <Hluti geo={L.magi} gerd={{ a: '#d08a78', b: '#8a4a42', tid: 4, hryf: 0.01, gljai: 0.6 }} birta={allt || s === 'netja' ? 1 : 0.06} />
    <Hluti geo={F.smatharmar} gerd={{ a: '#e0a08c', b: '#a05a50', tid: 5, hryf: 0.01, gljai: 0.6 }} birta={s === 'netja' ? 1 : allt ? 0.9 : 0.05} />
    <Hluti geo={F.ristill} gerd={{ a: '#c88674', b: '#84463e', tid: 5, hryf: 0.01, gljai: 0.6 }} birta={s === 'netja' ? 1 : allt ? 0.9 : 0.05} />
    <Hluti geo={L.nyru} gerd={{ a: '#a84a40', b: '#5e2420', tid: 5, hryf: 0.008, gljai: 0.6 }} birta={allt || s === 'nyru' ? 1 : 0.1} />
    <Hluti geo={L.laerleggir} gerd={{ a: '#efe6d2', b: '#c8b896', tid: 6, hryf: 0.006, gljai: 0.3 }} birta={s === 'mergur' ? 0.38 : allt ? 0.3 : 0.08} />
    <Bledlar b={net} syna={allt || s === 'netja'} /><Bledlar b={ny} syna={allt || s === 'nyru'} /><Bledlar b={hj} syna={allt || s === 'hjarta'} fin />
    {merg.map((g, i) => <Aed key={i} geo={g} litur="#f6cf62" dokk="#d8a03a" puls={0} birta={allt || s === 'mergur' ? 1 : 0} />)}
    {(allt || s === 'hud') && <Merki key={`h${s}`} position={allt ? [-1.25, 0.5, 0.5] : [0.9, 0.9, 0.9]} hlid={allt ? -60 : 60} texti="Undir húðinni" flokkur="lina" onSmell={smella('hud')} />}
    {(allt || s === 'netja') && <Merki key={`n${s}`} position={[0.7, 0.2, 0.9]} hlid={70} texti="Stóra netja" flokkur="lina" onSmell={smella('netja')} />}
    {(allt || s === 'nyru') && <Merki key={`y${s}`} position={s === 'nyru' ? [-0.86, 1.5, -0.1] : [0.9, 1.75, 0.1]} hlid={s === 'nyru' ? 60 : 90} texti="Utan um nýrun" flokkur="lina" onSmell={smella('nyru')} />}
    {(allt || s === 'hjarta') && <Merki key={`j${s}`} position={[0.5, 3.7, 0.82]} hlid={70} texti="Á hjartanu" flokkur="lina" onSmell={smella('hjarta')} />}
    {(allt || s === 'mergur') && <Merki key={`m${s}`} position={[1, -2.4, 0.1]} hlid={70} texti="Í mergnum" flokkur="lina" onSmell={smella('mergur')} />}
  </group>
}
const HORN: Record<Stadur, Horn> = MJO
  ? { allt: { fra: [3, 1.6, 33], a: [0, -0.6, 0] }, hud: { fra: [5, 1.5, 15], a: [0, -0.6, 0] }, netja: { fra: [2.4, 1.8, 9.5], a: [0, 1, 0.5] }, nyru: { fra: [-3, 2.8, -7], a: [0, 1.8, 0] }, hjarta: { fra: [1.6, 4.6, 5.6], a: [0.22, 3.75, 0.3] }, mergur: { fra: [3.4, -1.6, 11], a: [0, -2.4, 0] } }
  : { allt: { fra: [4.4, 2, 27], a: [0, 0.2, 0] }, hud: { fra: [5.4, 1.4, 11], a: [0, -0.4, 0] }, netja: { fra: [2.2, 1.9, 6.6], a: [0, 0.95, 0.5] }, nyru: { fra: [-2.2, 2.7, -5], a: [0, 1.8, 0] }, hjarta: { fra: [1.4, 4.5, 3.8], a: [0.22, 3.75, 0.3] }, mergur: { fra: [3, -1.6, 8.4], a: [0, -2.4, 0] } }
const TEXTI: Record<Exclude<Stadur, 'allt'>, { h: string; x: string; b: string; r?: string[]; til: [string, string] }> = {
  hud: { h: 'Mest er undir húðinni', x: 'Húðbeðurinn undir leðurhúðinni geymir fitu. Hún er forði og einangrar um leið, því varmi berst hægt í gegnum hana. Estrógen ýtir undir fitu á brjóstum og mjöðmum.', b: 'Gu 821; 93, 305', til: ['Sjá húðina', '/hudin'] },
  netja: { h: 'Svunta framan við garnirnar', x: 'Stóra netja hangir frá maganum niður yfir garnirnar. Hún er full af fitu og þykknar þegar fólk þyngist.', b: 'Gr 307, 308; 458', til: ['Sjá meltinguna', '/melting'] },
  nyru: { h: 'Púði sem heldur nýrunum á sínum stað', x: 'Hér sést aftan á nýrun og fitan er opnuð svo þau sjáist. Hún umlykur þau, verndar þau fyrir höggum og festir þau við kviðvegginn.', b: 'Gr 376; 505', til: ['Sjá nýrun', '/nyrun'] },
  hjarta: { h: 'Fita í skorum hjartans', x: 'Á yfirborði hjartans liggur fita, mest í skorunum þar sem kransæðarnar eru. Hún hlífir æðunum þegar hjartað slær.', b: '79', r: ['guglielmo21'], til: ['Sjá hjartað', '/hjarta'] },
  mergur: { h: 'Guli mergurinn', x: 'Í holrúmi langra beina hjá fullorðnum er gulur mergur, að mestu úr fitu. Blóðkornin verða flest til í rauða mergnum sem er annars staðar.', b: 'Gr 15; 112', til: ['Sjá beinvefinn', '/stod-beinvefur'] },
}
export default function Stadirnir({ ramma }: { ramma: Rammi }) {
  const [s, setS] = useState<Stadur>(() => undirslod(STADIR, 'allt')), T = s === 'allt' ? null : TEXTI[s]
  return <Leiksvid {...ramma} lykill={s} blad={<>
    <h2>{T ? T.h : 'Fitan er vefur með mörg störf'}</h2>
    <Mal>{T ? <>{T.x} <H b={T.b} r={T.r} /></> : <>Hún geymir orku, einangrar, hlífir líffærum og sendir frá sér hormón. Smelltu á stað til að sjá hvað fitan gerir þar. <H b="Gu 821, 846; 79, 93" /></>}</Mal>
    <Takkar merki="Staður" kostir={[['allt', 'Allt'], ['hud', 'Húðin'], ['netja', 'Stóra netja'], ['nyru', 'Nýrun'], ['hjarta', 'Hjartað'], ['mergur', 'Mergurinn']]} gildi={s} velja={setS} />
    {T && <div className="takkar"><button type="button" onClick={() => stokkva(T.til[1])}>{T.til[0]}</button>{s === 'hud' && <button type="button" onClick={() => stokkva('/brjostid')}>Sjá brjóstið</button>}</div>}
    <Mal className="smatt">{T ? 'Hvert gult korn stendur fyrir marga fitubleðla.' : 'Fitan undir húðinni er tekin burt á annarri hliðinni svo það sjáist inn. Hve mikil hún er og hvar hún leggst er misjafnt milli fólks.'}</Mal></>}>
    <Strigi horn={HORN[s]} hlidrun={0.12} min={2.4} max={44} ljomi={0.18} lysing="Gegnsær líkami með fituvef undir húð, framan við garnir, utan um nýru, á hjarta og í beinmerg"><Suspense fallback={null}><Senan s={s} velja={setS} /></Suspense></Strigi>
  </Leiksvid>
}
