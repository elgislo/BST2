import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { LIT } from './hlutar'
import { lagavefur, SK, stokkur, STOKKAR } from './lagavefur'
import { LAG, MJO, Skorin, type Lag } from './Likon'

type Bod = 'hvild' | 'acth' | 'ang' | 'mergur'
export const HLIT = { ald: '#6fc0ff', kort: '#ffb03a', andr: '#ff8ac0', adr: '#d6ff6a' }
const TEXTI: Record<Lag, { n: string; l: string; h: string; x: string; b: string; r?: string[] }> = {
  hydi: { n: 'Hýði', l: 'Capsula', h: 'Slagæðarnar greinast hér', x: 'Bandvefur utan um kirtilinn. Slagæðlingar greinast í hýðinu og blóðið seytlar þaðan inn á við, lag fyrir lag.', b: '', r: ['vinson16'] },
  hnod: { n: 'Zona glomerulosa', l: 'Zona glomerulosa', h: 'Aldósterón heldur í saltið', x: 'Þunnt lag, um 15% af berkinum. Aðeins hér er ensímið sem lýkur við aldósterón. Angíótensín II og kalíum stýra því.', b: 'Gu 921, 922' },
  band: { n: 'Zona fasciculata', l: 'Zona fasciculata', h: 'Kortisól kemur úr breiðasta laginu', x: 'Um 75% af berkinum. Frumurnar standa í beinum röðum og háræðar liggja á milli þeirra. ACTH stýrir laginu.', b: 'Gu 922', r: ['vinson16'] },
  net: { n: 'Zona reticularis', l: 'Zona reticularis', h: 'Hér verða andrógen til', x: 'Innsta lag barkarins. Frumurnar mynda óreglulegt net og búa til DHEA og andróstenedíón. ACTH örvar þær líka.', b: 'Gu 922', r: ['vinson16'] },
  mergur: { n: 'Mergur', l: 'Medulla', h: 'Mergurinn er í raun taugavefur', x: 'Um 20% af kirtlinum. Frumurnar losa adrenalín og noradrenalín þegar taugaboð berast frá mænunni.', b: 'Gu 730, 921' },
}
const BODTEXTI: Record<Bod, { n: string; h: string; x: string; b: string } | null> = {
  hvild: null,
  acth: { n: 'ACTH', h: 'Innri lögin tvö svara', x: 'ACTH úr heiladingli eykur kortisól og andrógen. Haldist það hátt þykkna zona fasciculata og zona reticularis en zona glomerulosa breytist lítið.', b: 'Gu 922, 932' },
  ang: { n: 'Angíótensín II', h: 'Bara ysta lagið svarar', x: 'Angíótensín II og hátt kalíum örva zona glomerulosa og hún þykknar með tímanum. Hin lögin taka ekkert eftir því.', b: 'Gu 922' },
  mergur: { n: 'Taugaboð', h: 'Mergurinn tæmir sig á svipstundu', x: 'Driftaugar koma beint frá mænunni og enda á mergfrumunum. Þær losa hormónin út í háræðarnar.', b: 'Gu 730' },
}
const L: Record<Exclude<Lag, 'hydi'>, { a: string; b: string }> = { hnod: { a: LIT.hnod, b: '#b8862a' }, band: { a: '#f6b45a', b: '#c47a2a' }, net: { a: '#cc6c48', b: '#883a24' }, mergur: { a: '#b0608e', b: '#6c2c54' } }
/** Straumur úr lagi út í háræðastokkana og áfram niður í miðbláæðina. */
function Losun({ y0, y1, litur, afl, n = 60 }: { y0: number; y1: number; litur: string; afl: number; n?: number }) {
  const m = useMjukt(afl, 1.4), kurfur = useMemo(() => STOKKAR.map((x) => new THREE.CatmullRomCurve3(stokkur(x).map((p) => new THREE.Vector3(...p)), false, 'centripetal').getSpacedPoints(100)), [])
  return <Agnir n={n} litur={litur} ljos={0.75} f={(i, t, o) => {
    if (slembi(i, 1) > m.current) return false; const c = kurfur[i % 4], ys = y0 + (y1 - y0) * slembi(i, 2), u = (slembi(i, 3) + t * 0.075) % 1; let k = 0; while (k < 99 && c[k].y > ys) k++
    const inn = Math.min(1, u / 0.18), g = k + (100 - k) * Math.max(0, (u - 0.18) / 0.82), a = Math.min(99, Math.floor(g)), h = i % 8 < 4 ? 1 : -1; o.position.copy(c[a]).lerp(c[Math.min(100, a + 1)], g - a); o.position.x += h * 1.05 * (1 - inn) + (slembi(i, 5) - 0.5) * 0.22; o.position.z = SK + 0.12 + 0.1 * slembi(i, 6); o.scale.setScalar(0.085 * Math.min(1, u * 12, (1 - u) * 8))
  }}><sphereGeometry args={[1, 14, 10]} /></Agnir>
}
function Smasja({ lag, bod, onVelja }: { lag: Lag; bod: Bod; onVelja: (l: string) => void }) {
  const g = useMemo(lagavefur, []), st = useMemo(() => mergeGeometries(STOKKAR.map((x) => ror(stokkur(x), 0.23, 140, 14)))!, []), blaa = useMemo(() => ror([[-8, -7.2, -0.6], [-3, -7.05, -0.5], [2, -7.1, -0.5], [8, -7.3, -0.8]], 0.85, 80, 24), []), slag = useMemo(() => ror([[-8, 6.7, 0], [-3, 7, 0.1], [2, 6.85, 0.1], [8, 7.05, 0]], 0.3, 80, 16), [])
  const hydi = useMemo(() => mergeGeometries([0, 1, 2].map((i) => ror(Array.from({ length: 12 }, (_, k): P3 => [-7.4 + k * 1.35, 5.62 + i * 0.2 + 0.05 * Math.sin(k * 1.4 + i * 2), -0.3]), 0.17, 90, 12).scale(1, 1, 3)))!, [])
  const taug = useMemo(() => mergeGeometries([ror([[-7.6, -3.7, 0.7], [-5.4, -4.2, 0.75], [-3.3, -4.35, 0.7], [-2.2, -4.7, 0.62]], 0.075, 60, 10), ror([[-3.9, -4.3, 0.72], [-3.2, -5, 0.7], [-1.2, -5.5, 0.62]], 0.055, 40, 10), ror([[-3.3, -4.35, 0.7], [-1, -4.05, 0.72], [0.9, -4.6, 0.62]], 0.055, 40, 10)])!, [])
  const orv = (l: Lag) => (bod === 'acth' ? l === 'band' || l === 'net' : bod === 'ang' ? l === 'hnod' : bod === 'mergur' ? l === 'mergur' : false)
  return <group>
    <Hluti geo={hydi} gerd={{ a: '#e6d8c4', b: '#b09a80', tid: 3, hryf: 0.01 }} valid={lag === 'hydi' && bod === 'hvild'} onVelja={() => onVelja('hydi')} />
    {(['hnod', 'band', 'net', 'mergur'] as const).map((l) => <group key={l}><Hluti geo={g[l].frumur} gerd={{ ...L[l], tid: 3, hryf: 0.012, blodrur: l === 'band' ? 0.7 : 0.2, btid: 6, gljai: 0.45 }} valid={bod === 'hvild' ? lag === l : orv(l)} onVelja={() => onVelja(l)} /><Hluti geo={g[l].kjarnar} gerd={{ a: '#5a3a92', b: '#36205e', tid: 5 }} /></group>)}
    <Aed geo={slag} litur="#d8383a" dokk="#8a1a20" ljos="#ff9a8a" puls={0.7} hradi={1} /><Aed geo={st} litur="#c8343a" dokk="#7a1a24" ljos="#ff9a8a" puls={0.8} hradi={0.7} /><Aed geo={blaa} litur="#7a3a7a" dokk="#4a2050" ljos="#c08ad0" puls={0.5} hradi={0.6} />
    <Aed geo={taug} litur={LIT.taug} dokk="#c89a1a" ljos="#fff6b0" puls={bod === 'mergur' ? 2.2 : 0.15} hradi={bod === 'mergur' ? 3 : 0.6} />
    <Losun y0={4.9} y1={3.2} litur={HLIT.ald} afl={bod === 'ang' ? 1 : 0.25} /><Losun y0={2.6} y1={-1.7} litur={HLIT.kort} afl={bod === 'acth' ? 1 : 0.28} n={150} /><Losun y0={-2.3} y1={-3.6} litur={HLIT.andr} afl={bod === 'acth' ? 1 : 0.28} /><Losun y0={-4.3} y1={-5.6} litur={HLIT.adr} afl={bod === 'mergur' ? 1 : 0.06} n={110} />
    {(bod === 'acth' || bod === 'ang') && STOKKAR.map((x) => <Fljot key={bod + x} leid={stokkur(x)} n={26} litur={bod === 'acth' ? '#ff5a8a' : '#8affd0'} magn={() => 0.8} r={0.085} hradi={0.09} dreif={0.1}><octahedronGeometry args={[0.115, 0]} /></Fljot>)}
    {LAG.map((l, i) => (!MJO || l === lag) && <Merki key={l} position={[MJO ? 1.6 : 6.1, [5.85, 4.2, 0.6, -3.1, -5.1][i], SK + 0.2]} hlid={MJO ? 30 : 70} texti={TEXTI[l].n} flokkur="lina" onSmell={() => onVelja(l)} />)}
    {!MJO && <><Merki position={[-2.5, -7.1, 0.4]} texti="Miðbláæð" flokkur="daufur" /><Merki position={[-3, 7, 0.3]} texti="Slagæðlingur" flokkur="daufur" /></>}
  </group>
}
const STAD: Record<Lag, P3> = { hydi: [2.29, 3, 0.05], hnod: [2.97, 1.9, 0.02], band: [3.28, 0.7, 0.03], net: [-1.88, 2.2, 0.02], mergur: [-0.3, 3.05, 0] }
const HORN: Record<'snid' | 'smasja', Horn> = { snid: { fra: MJO ? [-3, 2, 27] : [-5, 3, 21], a: [0, MJO ? -2.2 : 0.4, -0.6] }, smasja: { fra: MJO ? [-2, 1, 34] : [-4, 0.4, 30], a: [0, MJO ? -3 : -0.7, 0] } }
export default function Nyrnahettan({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<'snid' | 'smasja'>(() => undirslod(['snid', 'smasja'] as const, 'snid')), [lag, setLag0] = useState<Lag>('band'), [bod, setBod] = useState<Bod>('hvild')
  const setLag = (l: string) => { setLag0(l as Lag); setBod('hvild') }, T = TEXTI[lag], B = syn === 'smasja' ? BODTEXTI[bod] : null
  return <Leiksvid {...ramma} lykill={`${syn}${lag}${bod}`} blad={<><Takkar merki="Sýn" kostir={[['snid', 'Skorin í sundur'], ['smasja', 'Í smásjá']]} gildi={syn} velja={setSyn} />
    <h2>{B ? B.h : T.h}</h2><p className="latina">{B ? B.n : T.n === T.l ? T.l : `${T.n}, ${T.l}`}</p><Mal>{B ? <>{B.x} <H b={B.b} /></> : <>{T.x} <H b={T.b} r={T.r} /></>}</Mal>
    {syn === 'smasja' && bod === 'hvild' && <Mal className="smatt">Boðin segja kirtlinum hvaða hormón líkamann vantar. Veldu boð og sjáðu hvaða lag svarar. <H b="Gu 922" /></Mal>}
    {syn === 'snid' ? <Takkar merki="Lag" kostir={LAG.map((l) => [l, TEXTI[l].n] as [Lag, string])} gildi={lag} velja={setLag} /> : <Takkar merki="Boð" kostir={[['hvild', 'Hvíld'], ['ang', 'Angíótensín II'], ['acth', 'ACTH'], ['mergur', 'Taugaboð']]} gildi={bod} velja={setBod} />}
    <ul className="lykill i-rod">{([['Aldósterón', HLIT.ald], ['Kortisól', HLIT.kort], ['Andrógen', HLIT.andr], ['Adrenalín', HLIT.adr]] as const).slice(0, syn === 'snid' ? 0 : 4).map(([n, c]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul>
    <Mal className="smatt">{syn === 'snid' ? <>Hvert lag býr til sitt hormón og svarar sínu boði. Smelltu á lag í kirtlinum. Börkurinn er gulur vegna fitunnar sem frumurnar geyma. <H b="Ro 754" /></> : <>Blóðið til mergsins kemur að mestu í gegnum börkinn og er því ríkt af kortisóli. Kortisól kveikir á ensíminu sem breytir noradrenalíni í adrenalín. <H b="RD 200" r={['vinson16']} /></>}</Mal></>}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={4} max={70} ljomi={0.2} lysing={syn === 'snid' ? 'Nýrnahetta skorin í sundur' : 'Sneið úr nýrnahettu í smásjá frá hýði að miðbláæð'}><Suspense fallback={null}>
      {syn === 'snid' ? <group rotation={[0, 0.1, 0]}><Skorin valid={lag} onVelja={setLag} />{LAG.map((l, i) => (!MJO || l === lag) && <Merki key={l} position={STAD[l]} hlid={i === 4 ? -190 : i === 3 ? -120 : 110} texti={TEXTI[l].n} flokkur="lina" onSmell={() => setLag(l)} />)}</group> : <Smasja lag={lag} bod={bod} onVelja={setLag} />}
    </Suspense></Strigi>
  </Leiksvid>
}
