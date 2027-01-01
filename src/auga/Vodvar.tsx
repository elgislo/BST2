import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hluti, ror, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet } from '../sjukdomar/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { MJO } from './Auga'
import './auga.css'
import { lomun, TAUG, virkni, VODVAR, Vodvamot, type Taug, type Vodvi } from './augnrad'
import { Framauga } from './Framauga'
import { KV, TOTT } from './hlutar'

type Syn = 'horfa' | 'taug' | 'giska'
interface Skadi { taug: Taug; hlid: 0 | 1 }
const BIL = 5.3, FJ = 95, G = Math.PI / 180
const nafn = (v: Vodvi) => TOTT.find((h) => h.id === v)!.n.toLowerCase()
/** Sameiginleg staða: hvert er horft og hvernig augun tvö snúa. 0 er hægra auga, 1 vinstra. */
const S = { px: 0, py: 0, x: 0, y: 0, sjalf: true, augu: [[0, 0], [0, 0]] as [number, number][], akt: [virkni(0, 0), virkni(0, 0)] }
function Stjorn({ skadi, onM }: { skadi: Skadi | null; onM: (m: { v: Vodvi[][]; dx: number; dy: number }) => void }) {
  const t = useRef(0), s = useRef(0)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); t.current += dt; if (S.sjalf) { S.px = 0.86 * Math.sin(t.current * 0.62); S.py = 0.8 * Math.sin(t.current * 0.94 + 0.6) }
    // Augun hreyfast í kippum: þau bíða þar til munurinn er orðinn nógu mikill og stökkva svo.
    const k = Math.min(1, dt * (Math.hypot(S.px - S.x, S.py - S.y) > 0.22 ? 22 : 7)); S.x += (S.px - S.x) * k; S.y += (S.py - S.y) * k
    for (const h of [0, 1] as const) { const u = h ? BIL : -BIL, gx = Math.atan((S.x * 55 - u) / FJ), el = Math.atan((S.y * 46) / FJ), ab = h ? gx : -gx, a = virkni(ab, el), tg = skadi?.hlid === h ? skadi.taug : null, [A, E] = lomun(ab, el, tg), q = Math.min(1, dt * 14); S.augu[h][0] += (A - S.augu[h][0]) * q; S.augu[h][1] += (E - S.augu[h][1]) * q; for (const v of VODVAR) { const m = tg === TAUG[v] ? 0 : a[v]; S.akt[h][v] += (m - S.akt[h][v]) * q } }
    s.current += dt; if (s.current > 0.15) { s.current = 0; const h = skadi?.hlid ?? 0, u = h ? BIL : -BIL, gx = Math.atan((S.x * 55 - u) / FJ), el = Math.atan((S.y * 46) / FJ), ab = h ? gx : -gx; onM({ v: S.akt.map((a) => VODVAR.filter((v) => a[v] > 0.4).sort((p, q) => a[q] - a[p])), dx: ((S.augu[h][0] - ab) / G) * (h ? 1 : -1), dy: (S.augu[h][1] - el) / G }) }
  })
  return null
}
const GR = new THREE.Color('#b8443c'), HEIT = new THREE.Color('#ff9a3a'), DAUD = new THREE.Color('#6a6064')
function Vodvinn({ id, hlid, rofin }: { id: Vodvi; hlid: 0 | 1; rofin: boolean }) {
  const g = useNet('auga'), m = useMemo(() => new Vodvamot(g[id], id), [g, id]), e = useMemo(() => vefjaefni({ a: '#b8443c', b: '#6e201e', tid: 5, hryf: 0.012, gljai: 0.7 }), [])
  useEffect(() => () => { m.geo.dispose(); e.dispose() }, [m, e])
  useFrame(() => { const [ab, el] = S.augu[hlid], a = S.akt[hlid][id], u = Math.max(0, (a - 0.16) / 0.84); m.set(ab, el, a); if (rofin) e.color.lerp(DAUD, 0.1); else e.color.copy(GR).lerp(HEIT, u * 0.7); e.emissive.copy(HEIT); e.emissiveIntensity = rofin ? 0 : u * 0.75 })
  return <mesh geometry={m.geo} material={e} raycast={() => null} />
}
function Augad({ hlid, skadi, lok, opna }: { hlid: 0 | 1; skadi: Skadi | null; lok: boolean; opna: boolean }) {
  const g = useNet('auga'), t = skadi?.hlid === hlid ? skadi.taug : null, sig = useRef(0), p = useRef(2.1), sex = useMemo(() => ror([[0.1, 0.05, -0.42], [0.08, 0.045, -0.33], [0.02, 0.035, -0.26], [-0.045, 0.03, -0.2]], 0.0042, 40, 8), [])
  useFrame((_, dt) => { const k = Math.min(1, dt * 3); sig.current += ((t === 'III' && !opna ? 1.5 : 0) - sig.current) * k; p.current += ((t === 'III' ? 3.6 : 2.1) - p.current) * k })
  const taug = (id: string, nr: Taug, geo: THREE.BufferGeometry, litur: string) => <Hluti key={id} geo={geo} gerd={{ a: litur, b: '#8a6a2a', tid: 6, hryf: 0.006 }} litur={t === nr ? '#4c464a' : litur} birta={t === nr ? 0.5 : 1} />
  return <group position={[hlid ? BIL : -BIL, 0, 0]} scale={[hlid ? -1 : 1, 1, 1]}><Framauga key={String(lok)} p={() => p.current} lok={lok} sig={() => sig.current} snu={() => S.augu[hlid]} />
    <group scale={KV}>{VODVAR.map((v) => <Vodvinn key={v} id={v} hlid={hlid} rofin={t === TAUG[v]} />)}<Hluti geo={g.trissa} gerd={{ a: '#d8ecf0', b: '#8ab0bc', tid: 5, hryf: 0.01 }} /><Hluti geo={g.sjontaug} gerd={{ a: '#f2dfa8', b: '#c49c58', tid: 6, hryf: 0.01 }} />{taug('t3', 'III', g.taug3, '#ffe27a')}{taug('t4', 'IV', g.taug4, '#c8f07a')}{taug('t6', 'VI', sex, '#8ad8ff')}</group></group>
}
/** Fiðrildið sem augun elta. Flöturinn tekur við músinni eða fingrinum. */
function Fidrildi({ virkt }: { virkt: boolean }) {
  const r = useRef<THREE.Group>(null), v = useRef<THREE.Group>(null), h = useRef<THREE.Group>(null), W = MJO ? 6.6 : 12, Hh = MJO ? 5 : 7, vg = useMemo(() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(0.2, 0.75, 1.05, 0.95, 1.0, 0.4); s.bezierCurveTo(0.97, 0.12, 0.5, 0.02, 0.3, 0); s.bezierCurveTo(0.75, -0.05, 0.8, -0.6, 0.45, -0.68); s.bezierCurveTo(0.2, -0.7, 0.05, -0.3, 0, 0); return new THREE.ShapeGeometry(s, 20) }, []), m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#ffb020', emissive: '#ff8a10', emissiveIntensity: 0.75, side: THREE.DoubleSide, roughness: 0.5 }), []), t = useRef(0)
  useFrame((_, dt) => { t.current += dt; if (!r.current || !v.current || !h.current) return; r.current.position.set(S.px * W, S.py * Hh + 0.16 * Math.sin(t.current * 3), 6.2); r.current.rotation.z = 0.2 * Math.sin(t.current * 1.7); const a = 0.25 + 0.95 * Math.abs(Math.sin(t.current * 9)); v.current.rotation.y = a; h.current.rotation.y = -a })
  const set = (p: THREE.Vector3) => { S.sjalf = false; S.px = THREE.MathUtils.clamp(p.x / W, -1, 1); S.py = THREE.MathUtils.clamp(p.y / Hh, -1, 1) }
  return <><group ref={r} scale={MJO ? 0.75 : 0.7}><group ref={h}><mesh geometry={vg} material={m} raycast={() => null} /></group><group ref={v} scale={[-1, 1, 1]}><mesh geometry={vg} material={m} raycast={() => null} /></group><mesh raycast={() => null}><capsuleGeometry args={[0.06, 0.6, 6, 12]} /><meshStandardMaterial color="#2a1a14" /></mesh></group>
    {virkt && <mesh position={[0, 0, 6.2]} onPointerMove={(e) => set(e.point)} onPointerDown={(e) => set(e.point)}><planeGeometry args={[60, 40]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>}</>
}
/** Það sem heilinn fær: mynd frá hvoru auga. Þær falla saman nema augun vísi hvort í sína átt. */
function Tvisyn({ dx, dy, einAugu }: { dx: number; dy: number; einAugu: boolean }) {
  const mynd = <><circle cx="0" cy="-2" r="26" fill="#ffd76a" /><path d="M-60 40 L-26 2 L-10 18 L14 -12 L60 40Z" fill="#7a96d0" /><path d="M14 -12 L4 0 L12 4 L18 -1 L26 3Z" fill="#fff" /></>, langt = Math.hypot(dx, dy) > 1.6 && !einAugu
  return <figure className="sjonin"><svg viewBox="0 0 320 120" role="img" aria-label={langt ? 'Tvær myndir sjást' : 'Ein mynd sést'}><rect width="320" height="120" fill="#141020" /><g transform="translate(160 62)">{mynd}</g>{!einAugu && <g transform={`translate(${160 - dx * 5} ${62 + dy * 3.4})`} opacity={langt ? 0.55 : 0} style={{ transition: 'opacity .3s' }}>{mynd}</g>}</svg><figcaption>{einAugu ? 'Annað augað er lokað, ein mynd' : langt ? 'Tvær myndir' : 'Ein mynd'}</figcaption></figure>
}
const ATT: [string, number, number][] = [['↖', -0.9, 0.85], ['↑', 0, 0.9], ['↗', 0.9, 0.85], ['←', -0.95, 0], ['•', 0, 0], ['→', 0.95, 0], ['↙', -0.9, -0.85], ['↓', 0, -0.9], ['↘', 0.9, -0.85]]
const Attir = () => <div className="attir" role="group" aria-label="Færa fiðrildið">{ATT.map(([t, x, y]) => <button key={t} type="button" aria-label={['upp til vinstri', 'upp', 'upp til hægri', 'til vinstri', 'beint fram', 'til hægri', 'niður til vinstri', 'niður', 'niður til hægri'][ATT.findIndex((a) => a[0] === t)]} onClick={() => { S.sjalf = false; S.px = x; S.py = y }}>{t}</button>)}</div>
const RAUN = { III: { n: 'III. heilataug', b: 'Gr 901, 938' }, IV: { n: 'IV. heilataug', b: 'Gr 901, 940' }, VI: { n: 'VI. heilataug', b: 'Gr 940' } }
const LYSA: Record<Taug, string> = { III: 'Augað vísar niður og út, því aðeins hliðlægi beini og efri skávöðvinn eru eftir. Lokið sígur alveg og sjáaldrið er vítt.', IV: 'Augað getur ekki horft niður þegar það vísar að nefinu. Láttu fiðrildið fara niður til hliðar til að sjá það.', VI: 'Augað kemst ekki út á við. Sendu fiðrildið til hliðar og þá situr það eftir.' }
const HORN = (ofan: boolean): Horn => (ofan ? { fra: MJO ? [0, 36, 12] : [0, 32, 7], a: MJO ? [0, 0, 5] : [0, 0, -2.2] } : { fra: MJO ? [0, 4, 38] : [0, 5, 29], a: [0, MJO ? -7.6 : -0.6, 0] })
const slembiskadi = (): Skadi => ({ taug: (['III', 'IV', 'VI'] as const)[Math.floor(Math.random() * 3)], hlid: Math.random() < 0.5 ? 0 : 1 })
function Hreinsun() { const gl = useThree((s) => s.gl); useEffect(() => () => { gl.domElement.style.cursor = '' }, [gl]); return null }
export default function Vodvar({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn0] = useState<Syn>(() => undirslod(['horfa', 'taug', 'giska'] as const, 'horfa')), [ofan, setOfan] = useState(false), [taug, setTaug] = useState<Taug>('VI'), [opna, setOpna] = useState(false), [gata, setGata] = useState<Skadi>(slembiskadi), [svar, setSvar] = useState<Taug | null>(null), [stig, setStig] = useState([0, 0]), [m, setM] = useState<{ v: Vodvi[][]; dx: number; dy: number }>({ v: [[], []], dx: 0, dy: 0 })
  const setSyn = (s: Syn) => { setSyn0(s); setOfan(false); S.sjalf = s !== 'giska'; if (s === 'giska') { S.px = S.py = 0 } }
  const skadi: Skadi | null = syn === 'horfa' ? null : syn === 'taug' ? { taug, hlid: 0 } : gata, ur = (v: Vodvi[]) => (v.length ? v.map(nafn).join(' og ') : 'allir í hvíld')
  const lok = syn !== 'horfa' && !ofan, einAugu = skadi?.taug === 'III' && !opna
  const blad = <><Takkar merki="Sýn" kostir={[['horfa', 'Að horfa'], ['taug', 'Hvað ef taug rofnar?'], ['giska', 'Hvaða taug?']]} gildi={syn} velja={setSyn} />
    {syn === 'horfa' ? <><h2>Sex vöðvar á hvoru auga</h2><Mal>Bæði augun þurfa að beinast að sama stað, annars sérðu tvöfalt. Færðu fiðrildið og sjáðu hvaða vöðvar lýsast. Þegar annar vöðvinn í pari dregst saman slaknar hinn. <H b="Gu 627, 628, 630" /></Mal>
      <ul className="vodvalisti"><li><b>Hægra auga</b>{ur(m.v[0])}</li><li><b>Vinstra auga</b>{ur(m.v[1])}</li></ul><Attir />
      <Mal className="smatt">Augntóttin vísar út á við en augað beint fram. Þess vegna lyftir efri beini vöðvinn best þegar augað vísar út og neðri skávöðvinn best þegar það vísar að nefinu. <H b="Gr 937, 939, 940" /></Mal></>
      : syn === 'taug' ? <><h2>Hvað ef {RAUN[taug].n.replace('taug', 'taugin')} rofnar?</h2><Takkar merki="Taug" kostir={[['III', 'III.'], ['IV', 'IV.'], ['VI', 'VI.']]} gildi={taug} velja={(t) => { setTaug(t); setOpna(false) }} /><Mal>Hér er hún rofin hægra megin. {LYSA[taug]} <H b={RAUN[taug].b} /></Mal><div className="saman"><Tvisyn dx={m.dx} dy={m.dy} einAugu={einAugu} /><Attir /></div>
        {taug === 'III' && <div className="takkar"><button type="button" onClick={() => setOpna(!opna)}>{opna ? 'Sleppa lokinu' : 'Lyfta lokinu'}</button></div>}
        <Mal className="smatt">Þegar augun vísa hvort í sína átt fellur myndin á ólíka staði í sjónhimnunum og heilinn fær tvær. <H b="Gr 941; Gu 630" /></Mal></>
        : <><p className="talning">{stig[0]} rétt af {stig[1]}</p><h2>{svar ? (svar === gata.taug ? 'Rétt' : 'Ekki rétt') : 'Hvaða taug er rofin?'}</h2>{svar ? <Mal>{`${RAUN[gata.taug].n} ${gata.hlid ? 'vinstra' : 'hægra'} megin. ${LYSA[gata.taug].split('. ')[0]}.`} <H b={RAUN[gata.taug].b} /></Mal> : <p className="meginmal">Færðu fiðrildið í allar áttir. Annað augað fylgir ekki alltaf með.</p>}<Attir />
          {svar ? <div className="takkar"><button type="button" className="adal" onClick={() => { setGata(slembiskadi()); setSvar(null); setOpna(false); S.px = S.py = 0 }}>Næsta</button></div> : <div className="valkostir">{(['III', 'IV', 'VI'] as const).map((t) => <button key={t} type="button" onClick={() => { setSvar(t); setStig([stig[0] + (t === gata.taug ? 1 : 0), stig[1] + 1]) }}>{RAUN[t].n}</button>)}</div>}</>}
    {syn !== 'giska' && <div className="takkar"><button type="button" onClick={() => setOfan(!ofan)}>{ofan ? 'Sjá framan á' : 'Sjá ofan á'}</button></div>}</>
  return <Leiksvid {...ramma} lykill={`${syn}${taug}${svar}`} blad={blad}>
    <Strigi horn={HORN(ofan)} hlidrun={0.12} min={6} max={60} ljomi={0.24} lysing="Bæði augu með augnvöðvum"><Suspense fallback={null}>
      <Hreinsun /><Stjorn skadi={skadi} onM={setM} />{([0, 1] as const).map((h) => <Augad key={h} hlid={h} skadi={skadi} lok={lok} opna={opna || (syn === 'giska' && !!svar)} />)}<Fidrildi virkt={!ofan} />
      {!ofan && <><Merki position={[-BIL, MJO ? -4.4 : -4.6, 0]} texti="Hægra auga" flokkur="daufur" /><Merki position={[BIL, MJO ? -4.4 : -4.6, 0]} texti="Vinstra auga" flokkur="daufur" /></>}
      {ofan && !MJO && <><Merki position={[-BIL + 0.16 * KV, 3.8, 0.12 * KV]} hlid={40} texti="Trissan" flokkur="lina" /><Merki position={[BIL - 0.09 * KV, 1.2, -0.3 * KV]} hlid={90} texti="Sjóntaug" flokkur="lina" /></>}
    </Suspense></Strigi>
  </Leiksvid>
}

/* Senurnar eru líka notaðar í símaútgáfunni, src/simi. */
export { Augad as Augun, Fidrildi, HORN as VODVAHORN, S as HORFT, Stjorn, Tvisyn }
