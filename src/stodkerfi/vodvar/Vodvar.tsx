import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../../svid/Leiksvid'
import { NR, type Vodvi } from './likan'
import { VO, deyfa, sya, type Tog } from './Likami'
import { HREYFINGAR } from './hreyfingar'
import { Atridasena, HR, Hreyfisena, Leiksena, Skodun, setjaNofn } from './Senur'
import { LinaGraf } from '../sameiginlegt/LinaGraf'
import { BOLUR, TAUGAR } from './atridi'
import { Laeristognun, LENGST, MSMAX, Okklatognun, RIFNAR, SVAR, TO, halli, lengdNu, lengdarferill } from './Tognun'
import { SPURNINGAR, stokka } from './leikur'
import { TAUGNOFN, VOD, type Svaedi } from './gogn'
import { LITIR } from './efni'
import { useProfa, useSvarsena } from '../sameiginlegt/profa'
import { SPURN } from '../spurn/vodvar'
import '../stod.css'
import './vodvar.css'

type Ham = 'hreyf' | 'skoda' | 'taug' | 'bolur' | 'tognun' | 'leikur'
setjaNofn(Object.fromEntries(Object.entries(VOD).map(([k, v]) => [k, v.n])))
const TOGNAFN: Record<Tog, string> = { s: 'Styttist', l: 'Lengist og hemlar', k: 'Heldur kyrru' }
const SVAEDI: { n: string; sv: Svaedi[]; horn: Horn }[] = [
  { n: 'Allt að framan', sv: [], horn: { fra: [2.6, 0.9, 10.6], a: [0, 0.05, 0] } }, { n: 'Allt að aftan', sv: [], horn: { fra: [2.6, 0.9, -10.6], a: [0, 0.05, 0] } },
  { n: 'Háls og öxl', sv: ['hals', 'oxl'], horn: { fra: [2, 2.5, 4], a: [0.25, 1.75, 0.2] } }, { n: 'Bak', sv: ['oxl', 'bolur'], horn: { fra: [1.2, 1.7, -5.6], a: [0, 1.15, 0.1] } }, { n: 'Kviður', sv: ['bolur'], horn: { fra: [1.8, 0.8, 5.2], a: [0, 0.7, 0.2] } },
  { n: 'Armur', sv: ['armur', 'fram'], horn: { fra: [2.6, 1.2, 4.6], a: [0.72, 0.95, 0.2] } }, { n: 'Hönd', sv: ['fram', 'hond'], horn: { fra: [1.8, 0.38, 2.35], a: [1.27, 0.2, 0.42] } },
  { n: 'Mjöðm', sv: ['mjodm'], horn: { fra: [3.6, 0.5, -3.8], a: [0.25, 0.1, 0.2] } }, { n: 'Læri', sv: ['laeri', 'mjodm'], horn: { fra: [2, -0.3, 4], a: [0.2, -0.5, 0.2] } }, { n: 'Fótleggur', sv: ['leggur', 'il'], horn: { fra: [3.2, -1.3, -3.4], a: [0.22, -1.6, 0.2] } },
]
const TOGHORN: Record<'laeri' | 'okkli', Horn> = { laeri: { fra: [3.1, -0.15, -3.1], a: [0.2, -0.55, 0.1] }, okkli: { fra: [2.45, -1.8, 1.0], a: [0.3, -2.12, 0.27] } }
const Taug = ({ k }: { k: Vodvi }) => { const t = VOD[k].t; return t ? <>{TAUGNOFN[t][0]} <i>({TAUGNOFN[t][1]})</i></> : <>Engin, þetta er bandvefur</> }

export default function Vodvar({ heim }: { heim: () => void }) {
  const PS = useProfa<Ham>('hreyf', SPURN), { ham, setHam } = PS, [i, setI] = useState(0), [bil, setBil] = useState(-1), [f, setF] = useState(0), [gengur, setGengur] = useState(true), [allir, setAllir] = useState(false), sledi = useRef<HTMLInputElement>(null)
  const [lag, setLag] = useState(0), [sv, setSv] = useState(0), [valinn, setValinn] = useState<Vodvi | null>(null), [flett, setFlett] = useState<Vodvi[]>([])
  const [ta, setTa] = useState(0), [slitin, setSlitin] = useState(false), [bo, setBo] = useState(0)
  const [rod, setRod] = useState<number[]>(() => stokka()), [nr, setNr] = useState(0), [stig, setStig] = useState(0), [svar, setSvar] = useState<{ k: Vodvi; rett: boolean } | null>(null)
  const [tog, setTog] = useState<'laeri' | 'okkli'>('laeri'), [rif, setRif] = useState(0), [spennt, setSpennt] = useState(false)
  useEffect(() => { TO.rif = rif / 100; if (!rif) TO.gengur = true }, [rif]); useEffect(() => { TO.spennt = spennt; TO.ms = 0; TO.gengur = true }, [spennt, tog, ham]); useEffect(() => { if (ham !== 'tognun') setRif(0) }, [ham])
  useEffect(() => { HR.gengur = gengur }, [gengur])
  useEffect(() => { if (PS.profa) return; setGengur(true); setBil(-1); setF(0) }, [i, ham, PS.profa])
  const h = HREYFINGAR[i], B = bil >= 0 ? h.bilanir[bil] : null, F = h.fasar[Math.min(f, h.fasar.length - 1)]
  const onFasi = useCallback((x: number) => setF(x), [])
  // Skoðun: flettu lögum og einstökum vöðvum burt.
  useEffect(() => {
    if (PS.profa) { VO.smella = null; return }
    if (ham === 'taug' || ham === 'bolur') { VO.smella = (k) => { if (k) skoda(k) }; return }
    if (ham === 'leikur') return
    if (ham === 'hreyf') { VO.smella = (k) => { if (k) skoda(k) }; return }
    const v = valinn ? VOD[valinn] : null
    sya((k) => (k === valinn ? 1 : VOD[k].lag < lag || flett.includes(k) || (v && VOD[k].lag < v.lag && (VOD[k].sv === v.sv || SKYLD[v.sv]?.includes(VOD[k].sv))) ? 0 : 1)); deyfa((k) => (valinn && k !== valinn ? 0.82 : 0))
    VO.valinn = valinn ? NR[valinn] : -1; VO.fest = valinn
    VO.smella = (k) => setValinn(k)
  }, [ham, lag, valinn, flett, PS.profa])
  // Atriðin sem birtast þegar spurningu er svarað í „Prófa mig“.
  useSvarsena(PS, (h2, x, y) => {
    const nr = (L: { id: string }[]) => Math.max(0, L.findIndex((m) => m.id === x))
    setValinn(null); setAllir(false)
    if (h2 === 'hreyf') { setI(nr(HREYFINGAR)); setBil(y ? +y : -1); setF(0); setGengur(true) }
    if (h2 === 'taug') { setTa(nr(TAUGAR)); setSlitin(true) }
    if (h2 === 'bolur') setBo(nr(BOLUR))
    if (h2 === 'tognun') { setTog(x as 'laeri' | 'okkli'); setSpennt(false); setRif(x === 'okkli' ? 60 : 0) }
  })
  const skoda = (k: Vodvi) => { setFlett([]); setLag(0); setValinn(k); const s = SVAEDI.findIndex((x) => x.sv[0] === VOD[k].sv); setSv(s > 0 ? s : 0); setHam('skoda') }
  const sp = SPURNINGAR[rod[nr % rod.length]]
  const svara = useCallback((k: Vodvi, hl: 0 | 1) => setSvar((x) => { if (x?.rett) return x; const rett = sp.rett.some((r) => r.k === k && (r.hl === 'b' || (r.hl === 'v') === (hl === 0) || !sp.hlid)); if (rett && !x) setStig((n) => n + 1); return { k, rett } }), [sp])
  const horn = useMemo(() => simahorn(ham === 'hreyf' ? h.horn : ham === 'taug' ? TAUGAR[ta].horn : ham === 'bolur' ? BOLUR[bo].horn : ham === 'tognun' ? laekka(TOGHORN[tog]) : ham === 'leikur' ? sp.horn : SVAEDI[sv].horn), [ham, h, sv, ta, bo, sp, tog])
  const virkir = (['s', 'l', 'k'] as Tog[]).map((t) => ({ t, L: F.togar.filter((x) => x[1] === t).flatMap((x) => x[0]).filter((k) => !B?.burt.includes(k)) })).filter((x) => x.L.length)
  const hreyf = <>
    <h2>{B ? B.n : F.n}</h2>
    <Mal className="meginmal lagmark">{B ? B.t : F.t}</Mal>
    <div className="valkostir i-rod">{HREYFINGAR.map((x, j) => <button key={x.id} type="button" aria-pressed={i === j} onClick={() => setI(j)}>{x.n}</button>)}</div>
    <div className="styrkur"><label>Hreyfingin<input ref={sledi} type="range" min={0} max={100} step={0.5} defaultValue={0} onPointerUp={(e) => e.currentTarget.blur()} onChange={(e) => { setGengur(false); const L = (B?.lyk ?? h.lyk); HR.t = (+e.target.value / 100) * L[L.length - 1].t * 0.9999 }} /></label></div>
    <div className="takkar"><button type="button" className="adal" onClick={() => setGengur(!gengur)}>{gengur ? 'Stansa' : 'Spila'}</button>{h.bilanir.map((b, j) => <button key={j} type="button" aria-pressed={bil === j} onClick={() => { setBil(bil === j ? -1 : j); setGengur(true) }}>{b.hnappur}</button>)}<button type="button" aria-pressed={allir} onClick={() => setAllir(!allir)}>Allir vöðvar</button></div>
    {!B?.breyta && virkir.map((x) => <Vodvarod key={x.t} L={x.L} skoda={skoda} titill={TOGNAFN[x.t]} litur={LITIR[x.t]} />)}
    <Mal className="smatt">Smelltu á vöðva til að sjá hvar hann festist.</Mal>
  </>
  const T = TAUGAR[ta], taug = <>
    <h2>{slitin ? T.nl : T.n}</h2>
    {!slitin && <p className="latina">{T.la}</p>}
    <Mal className="meginmal lagmark">{slitin ? T.tl : T.t}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={() => setSlitin(!slitin)}>{slitin ? 'Laga taugina' : 'Klippa á taugina'}</button></div>
    <div className="valkostir i-rod">{TAUGAR.map((x, j) => <button key={x.id} type="button" aria-pressed={ta === j} onClick={() => { setTa(j); setSlitin(false) }}>{x.n}</button>)}</div>
    <Vodvarod L={T.synd!} skoda={skoda} titill={slitin ? 'Fá engin boð eða veik' : 'Vöðvarnir sem hún stjórnar'} />
  </>
  const Bo = BOLUR[bo], bolur = <>
    <h2>{Bo.n}</h2>
    {Bo.la && <p className="latina">{Bo.la}</p>}
    <Mal className="meginmal lagmark">{Bo.t}</Mal>
    <div className="valkostir i-rod">{BOLUR.map((x, j) => <button key={x.id} type="button" aria-pressed={bo === j} onClick={() => setBo(j)}>{x.n}</button>)}</div>
  </>
  const togval = <div className="valkostir i-rod">{([['laeri', 'Í vöðva'], ['okkli', 'Í liðbandi']] as const).map(([k, n]) => <button key={k} type="button" aria-pressed={tog === k} onClick={() => { setTog(k); setRif(0); setSpennt(false) }}>{n}</button>)}</div>
  const tognun = tog === 'laeri' ? <>
    <h2>{!rif ? 'Vöðvinn hemlar um leið og hann lengist' : rif < 40 ? 'Fáir þræðir rifna' : rif < 85 ? 'Fleiri þræðir rifna' : 'Vöðvinn slitnar í sundur'}</h2>
    <Mal className="meginmal lagmark">{!rif ? <>Rétt áður en fóturinn lendir sveiflast fótleggurinn fram. Aftanlærisvöðvarnir hemla hann og eru þá lengstir. Þá er hætta á tognun. <H r={['higashihara14']} /></>
      : rif < 40 ? <>Í vægri tognun er rifan lítil og vökvi safnast fyrir inni í vöðvanum. <H b="Gr 599" /></>
        : rif < 85 ? <>Eftir því sem áverkinn er meiri rifna fleiri þræðir. <H b="Gr 599" /></>
          : <>Vöðvinn er alveg slitinn og togið nær ekki lengur í beinið. <H b="Gr 599" /></>}</Mal>
    {togval}
    <div className="styrkur"><label>Hve mikið rifnar<input type="range" min={0} max={100} value={rif} onChange={(e) => setRif(+e.target.value)} /></label></div>
    <LinaGraf x={[0, 1]} y={[70, 125]} h={150} linur={[{ p: lengdarferill(), litur: '#4fb4ff' }]} svaedi={[0.74, 0.96]} nu={() => [TO.u, lengdNu()]} asar={['Eitt skref', 'Lengd vöðvans (%)']} merki={[{ x: 0.2, t: 'Á jörðu' }, { x: LENGST, t: 'Hemlar' }]} lysing="Lengd tvíhöfða læris yfir eitt hlaupaskref" onDrag={(x) => { setRif(0); setTimeout(() => { TO.gengur = false; TO.u = Math.min(0.999, x) }) }} />
    <Mal className="smatt">Langi haus tvíhöfðans tognar oftast. Önnur mæling bendir til þess að hættan sé mest um leið og fóturinn lendir. Lengdin er reiknuð úr líkaninu. <H r={['yagiz24', 'ono14']} /></Mal>
  </> : <>
    <h2>{spennt ? 'Vöðvarnir halda á móti' : 'Vöðvarnir svara of seint'}</h2>
    <Mal className="meginmal lagmark">{spennt ? <>Dálksvöðvarnir snúa ilinni út. Ef þeir toga strax halda þeir ökklanum. Séu þeir máttlausir verður ökklinn óstöðugur og liðbandið utan á honum rifnar oft. <H b="TG 147, 148" /></>
      : <>Fóturinn lendir skakkt og rúllar inn á um 50 millisekúndum. Dálksvöðvarnir svara ekki fyrr en eftir um 60. Þá er fremsta liðbandið þegar rifnað. <H r={['fong09']} /></>}</Mal>
    {togval}
    <div className="takkar"><button type="button" className="adal" onClick={() => { TO.ms = 0; TO.gengur = true }}>Stíga skakkt</button><button type="button" aria-pressed={spennt} onClick={() => setSpennt(!spennt)}>Spenna vöðvana fyrst</button></div>
    <LinaGraf x={[0, MSMAX]} y={[0, 55]} h={150} linur={[{ p: Array.from({ length: 81 }, (_, i) => [i * 2, halli(i * 2, spennt)] as [number, number]), litur: spennt ? '#c792ff' : '#ff8a5a' }]} svaedi={spennt ? undefined : [SVAR, MSMAX]} nu={() => [TO.ms, halli(TO.ms, spennt)]} asar={['Millisekúndur', 'Halli ökklans (°)']} merki={spennt ? [0, 50, 100, 150].map((x) => ({ x, t: String(x) })) : [{ x: RIFNAR, t: 'Rifnar' }, { x: 108, t: 'Vöðvarnir svara' }]} lysing="Halli ökklans fyrstu 160 millisekúndurnar" onDrag={(x) => { TO.gengur = false; TO.ms = x }} />
    <dl className="stadreyndir"><div><dt>139 á móti 346 newtonum</dt><dd>Fremsta bandið þolir minnst. Hælbandið þolir rúmlega tvöfalt meira.</dd></div></dl>
    <Mal className="smatt">Í einu óhappi sem náðist á mælitæki fór ökklinn í 48 gráður. Ferillinn er einfaldaður. <H b="Gr 640" r={['fong09']} /></Mal>
  </>
  const leikur = <>
    <h2>{svar?.rett ? 'Rétt' : sp.titill}</h2>
    <p className="meginmal lagmark">{svar ? svar.rett ? <>{VOD[svar.k].n} {TOGORD[sp.tog]}.</> : <>{VOD[svar.k].n} togar ekki núna. {VOD[svar.k].g}</> : <>Hreyfingin endurtekur sig. Smelltu á vöðva sem {TOGORD[sp.tog]}.</>}</p>
    <div className="takkar">{svar && !svar.rett && <button type="button" onClick={() => setSvar({ k: sp.rett[0].k, rett: true })}>Sýna svarið</button>}{svar?.rett && <button type="button" className="adal" onClick={() => { setSvar(null); if ((nr + 1) % rod.length === 0) setRod(stokka()); setNr(nr + 1) }}>Næsta hreyfing</button>}</div>
    <p className="smatt">Rétt í fyrstu tilraun: {stig} af {nr + (svar ? 1 : 0)}</p>
  </>
  const v = valinn ? VOD[valinn] : null
  const skodun = <>
    <h2>{v ? v.n : ['Ysta lagið', 'Annað lag', 'Þriðja lag', 'Innsta lagið'][lag]}</h2>
    {v ? <>
      <p className="latina">{v.la}</p>
      <Mal className="meginmal lagmark">{v.g} <H b={v.b} /></Mal>
      <Mal sem="div" className=""><dl className="festur"><div><dt><i style={{ background: '#2fd0b0' }} />Frá</dt><dd>{v.f.split(' → ')[0]}</dd></div>{v.f.includes('→') && <div><dt><i style={{ background: '#ff8a3a' }} />Í</dt><dd>{v.f.split(' → ')[1]}</dd></div>}<div><dt><i style={{ background: '#ffe08a' }} />Taug</dt><dd><Taug k={valinn!} /></dd></div></dl></Mal>
      <div className="takkar"><button type="button" className="adal" onClick={() => { setFlett([...flett, valinn!]); setValinn(null) }}>Fletta honum burt</button><button type="button" onClick={() => setValinn(null)}>Sýna hina</button></div>
    </> : <Mal className="meginmal lagmark">{[<>Smelltu á vöðva og flettu honum burt til að sjá hvað er undir. Stóru vöðvarnir yst hreyfa útlimina.</>, <>Undir stóru vöðvunum liggja þeir sem stýra herðablaðinu, réttu baki og mjöðm.</>, <>Hér eru vöðvar sem liggja þétt að beini og skorða liðina.</>, <>Innst eru þindin, grindarbotninn og vöðvarnir sem toga lærið upp.</>][lag]} <H b="TG 83–84, 119–120, 151–152" /></Mal>}
    <div className="styrkur"><label>Fletta lögum<input type="range" min={0} max={3} step={1} value={lag} onChange={(e) => { setLag(+e.target.value); setValinn(null) }} /></label></div>
    <div className="valkostir i-rod">{SVAEDI.map((s, j) => <button key={s.n} type="button" aria-pressed={sv === j} onClick={() => setSv(j)}>{s.n}</button>)}</div>
    {flett.length > 0 && <div className="takkar"><button type="button" onClick={() => setFlett([])}>Setja {flett.length === 1 ? 'vöðvann' : `${flett.length} vöðva`} aftur á</button></div>}
  </>
  return (
    <Leiksvid titill="Vöðvarnir" heim={heim} ham={PS.flipi} hamir={[['hreyf', 'Hreyfingar'], ['skoda', 'Flettu þeim af'], ['taug', 'Taugarnar'], ['bolur', 'Bolur og öndun'], ['tognun', 'Tognun'], ['leikur', 'Finndu togið'], ['profa', 'Prófa mig']]} onHam={(x) => { setHam(x); setValinn(null); setSlitin(false) }} lykill={PS.profa ? 'profa' : `${ham}${{ hreyf: h.id + bil, skoda: valinn ?? lag, taug: T.id + slitin, bolur: Bo.id, tognun: tog + spennt, leikur: nr }[ham]}`} blad={PS.blad ?? { hreyf, skoda: skodun, taug, bolur, tognun, leikur }[ham]}>
      <Strigi key={ham === 'tognun' ? tog : ham} horn={horn} hlidrun={0.12} ljomi={0.28} lysing={{ hreyf: `Beinagrind sem hreyfir sig: ${h.n}. Vöðvarnir sem vinna lýsast.`, skoda: 'Líkami með öllum vöðvum sem hægt er að fletta burt', taug: `${T.n} frá mænu og út í vöðvana. ${slitin ? T.nl : ''}`, bolur: `Bolurinn: ${Bo.n}`, tognun: tog === 'laeri' ? 'Hlaupandi beinagrind með vöðvana aftan á lærinu' : 'Ökkli séður utan frá með þremur liðböndum', leikur: 'Líkami sem endurtekur eina hreyfingu' }[ham]}><Suspense fallback={null}>
        {ham === 'hreyf' ? <Hreyfisena i={i} bilun={bil} allir={allir} onFasi={onFasi} sledi={sledi} merki={[]} /> : ham === 'taug' ? <Atridasena a={T} slitin={slitin} /> : ham === 'bolur' ? <Atridasena a={Bo} slitin={false} /> : ham === 'tognun' ? tog === 'laeri' ? <Laeristognun /> : <Okklatognun /> : ham === 'leikur' ? <Leiksena i={sp.i} bil={sp.bil} synt={!!svar?.rett} onSmella={svara} /> : <Skodun merki={valinn} />}
      </Suspense></Strigi>
    </Leiksvid>
  )
}
const SKYLD: Partial<Record<Svaedi, Svaedi[]>> = { mjodm: ['bolur', 'laeri'], laeri: ['mjodm'], bolur: ['oxl', 'mjodm'], oxl: ['armur', 'hals'], hals: ['oxl'], fram: ['hond'], hond: ['fram'], leggur: ['il'], il: ['leggur'], armur: ['oxl', 'fram'] }
/** Hausar sama vöðva birtast sem eitt nafn. */
function einstok(L: Vodvi[]): [Vodvi, string][] { const s = new Map<string, Vodvi>(); for (const k of L) { const n = VOD[k].n.split(',')[0]; if (!s.has(n)) s.set(n, k) } return [...s].map(([n, k]) => [k, n]) }
/** Á síma hylur spjaldið neðri hlutann, svo myndavélin fer aftar og líkaminn ofar. */
const simi = typeof matchMedia !== 'undefined' && matchMedia('(max-width: 760px)').matches
/** Í tognuninni er spjaldið hærra, svo myndefnið þarf að fara enn ofar á síma. */
const laekka = (h: Horn): Horn => (simi ? { fra: [h.fra[0], h.fra[1] - 0.24, h.fra[2]], a: [h.a[0], h.a[1] - 0.24, h.a[2]] } : h)
function simahorn(h: Horn): Horn {
  if (!simi) return h; const d = h.fra.map((v, i) => v - h.a[i]), l = Math.hypot(...d), y = l * 0.035
  return { ...h, a: [h.a[0], h.a[1] - y, h.a[2]], fra: [h.a[0] + d[0] * 1.3, h.a[1] - y + d[1] * 1.3, h.a[2] + d[2] * 1.3] }
}
const TOGORD: Record<Tog, string> = { s: 'togar og styttist', l: 'togar og lengist', k: 'heldur á móti' }
function Vodvarod({ L, skoda, titill, litur = '#ffd24a' }: { L: Vodvi[]; skoda: (k: Vodvi) => void; titill: string; litur?: string }) {
  return <div className="togar" style={{ borderColor: litur }}><span style={{ color: litur }}>{titill}</span>{einstok(L).slice(0, 7).map(([k, n]) => <button key={k} type="button" onClick={() => skoda(k)}>{n}</button>)}{einstok(L).length > 7 && <em>og {einstok(L).length - 7} í viðbót</em>}</div>
}
