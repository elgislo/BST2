import { Fragment, Suspense, type ReactNode } from 'react'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import type { Horn } from '../svid/Leiksvid'
import type { Aukaverkun } from './aukaverkanir'
import { Ahrifakort, Ferd, FORMLITUR, Heilabrautir, hornAhrifa, hornStodvar, HORN_BRAUT, HORN_VERKUR, stadur, Verkjaleid } from './Ferdin'
import { Folk, HORN_FOLK, LYFLEYSA } from './Folk'
import type { Butar, Kafli, Lyfjagogn, Skref } from './gerd'
import { VIRKTEFNI, type Form } from './gogn'
import { Mark } from './Mark'
import { sena } from './sena'
import { Likami } from './Senur'

export const HORN_FERJA: Horn = { fra: [1.6, 0.4, 13], a: [0.6, -0.5, 0] }
const HORN_HOFUD: Horn = { fra: [1.6, 7, 6.5], a: [0, 6.7, 0] }, HORN_LIKAMI: Horn = { fra: [1, 5.2, 12], a: [0, 4.6, 0] }
const FORM: Record<Form, string> = { virkt: 'Virkt lyf', ovirkt: 'Óvirkt eða minna virkt niðurbrotsefni', forlyf: 'Óvirkt forlyf', tafla: 'Virkt lyf' }

/** Staða kaflans og það sem skrefin geta breytt. */
export interface Stada {
  /** Kaflinn í skápnum og lyfið sjálft. Það er annað ef valið er afbrigði, eins og hjá krabbameinslyfjum. */
  kafli: Kafli & Partial<Lyfjagogn>; l: Kafli & Partial<Lyfjagogn>
  i: number; lyf: boolean; k: number; gildi: number; stod: number; val: string | null; lyfjaval: ReactNode
  fara: (i: number) => void; setLyf: (lyf: boolean) => void; senda: () => void; setGildi: (n: number) => void; setStod: (n: number) => void; setVal: (id: string | null) => void
}
export interface Syn { blad: ReactNode; sena: ReactNode; horn: Horn }

/** Fall en ekki hluti, svo Mal sjái textann og geti gert fræðiorðin smellanleg. */
const texti = ({ x, b, r }: { x: Butar; b?: string; r?: string[] }) => typeof x === 'string' ? <>{x} <H b={b} r={r} /></> : <>{x.map(([t, q]) => <Fragment key={t}>{t} <H r={q} /> </Fragment>)}</>
const Kedja = ({ k }: { k: string[] }) => <ol className="kedja">{k.map((x) => <li key={x}>{x}</li>)}</ol>
const Rofi = ({ st, heiti = ['Án lyfs', 'Með lyfi'] }: { st: Stada; heiti?: [string, string] }) => <div className="takkar" role="group" aria-label="Lyf">{heiti.map((n, i) => <button key={n} type="button" aria-pressed={st.lyf === !!i} onClick={() => st.setLyf(!!i)}>{n}</button>)}</div>
const Valkostir = ({ v, nu, velja, flokkur = '' }: { v: { id: string; n: string }[]; nu?: string; velja: (id: string, i: number) => void; flokkur?: string }) => <div className={`valkostir i-rod ${flokkur}`}>{v.map((y, i) => <button key={y.id} type="button" aria-pressed={y.id === nu} onClick={() => velja(y.id, i)}>{y.n}</button>)}</div>
function Sledi({ eining, max = 6, gildi, setGildi }: { eining: 'klukka' | 'vika'; max?: number; gildi: number; setGildi: (n: number) => void }) {
  const kl = eining === 'klukka', heil = max > 12
  return <label className="styrkur"><span>{kl ? `Klukkan ${Math.floor(8 + gildi)}:${gildi % 1 ? '30' : '00'}` : `Vika ${gildi.toFixed(heil ? 0 : 1).replace('.', ',')}`}</span><input type="range" min={0} max={kl ? 15.5 : max} step={kl ? 0.5 : heil ? 1 : 0.1} value={gildi} onChange={(e) => setGildi(+e.target.value)} aria-label={kl ? 'Tími dags' : 'Vikur frá byrjun'} /></label>
}

/** Skref með texta og senu: próteinið, vefurinn, hitinn, verkurinn og tímasleðinn. */
function vefur(st: Stada, s: Skref): Syn {
  const { l, kafli, lyf, k, gildi } = st, bil = s.timi?.bil.findLast((b) => gildi >= b.fra)
  const [h, x, b, r] = !lyf && s.an ? s.an : bil?.x ? [s.h, bil.x, bil.b, bil.r] : [s.h, s.x, s.b, s.r]
  // Með keðju orsaka og afleiðinga kemur rofinn fyrst, svo keðjan og textinn sjáist breytast.
  const rofi = (s.an || s.ked) && <Rofi st={st} heiti={s.rofi} />, efst = !!s.ked || s.g === 'verkur', Hluti = s.hluti && sena(kafli.id, s.hluti)
  const blad = <>
    {h && <h2>{h}</h2>}{efst && rofi}{s.ked && <Kedja k={l.kedjur![s.ked][lyf ? 1 : 0]} />}
    {x && <Mal>{texti({ x: x, b: b, r: r })}</Mal>}{s.meira && <Mal>{texti({ x: s.meira })}</Mal>}{!efst && rofi}
    {Hluti && <Suspense fallback={null}><Hluti gildi={gildi} lyf={lyf} k={k} id={l.id} /></Suspense>}
    {s.timi && <Sledi eining={s.timi.eining} max={s.timi.max} gildi={gildi} setGildi={st.setGildi} />}
    {s.endurtaka && <div className="takkar"><button type="button" onClick={st.senda}>Senda boð aftur</button></div>}
    {s.lykill && <ul className="lykill i-rod">{s.lykill.filter(([, , a]) => lyf || !a?.medLyfi).map(([c, n, a]) => <li key={n}><i style={{ background: c, ...(a?.tigull && { transform: 'rotate(45deg)', borderRadius: 2 }) }} />{n}</li>)}</ul>}
    {s.smatt && <Mal className="smatt">{texti({ x: s.smatt })}</Mal>}
    {!s.leikur && st.lyfjaval}
  </>
  if (s.g === 'mark') return { blad, horn: HORN_FERJA, sena: <Mark key={`${l.id}-${s.mark?.skra ?? ''}`} m={s.mark ?? l.mark!} lyf={lyf} /> }
  if (s.g === 'verkur') return { blad, horn: HORN_VERKUR, sena: <Verkjaleid lyf={lyf} /> }
  if (s.g === 'hiti') return { blad, horn: HORN_HOFUD, sena: <Likami lysa={[{ id: 'undirstuka', texti: lyf ? 'Hitastillir á 37 °C' : 'Hitastillir á 39 °C', hlid: 110 }, { id: 'heili', texti: 'Heili', hlid: -90 }]} /> }
  if (bil) return { blad, horn: s.horn ?? HORN_LIKAMI, sena: <Likami lysa={bil.lysa} /> }
  const Sena = sena(kafli.id, s.sena!)
  return { blad, horn: s.horn!, sena: <Sena key={kafli.id} lyf={lyf} k={k} id={l.id} gildi={gildi} /> }
}

/** Ferðin um líkamann, ein stöð í einu. */
function ferd(st: Stada): Syn {
  const { l, i } = st, F = l.ferd!, n = Math.min(st.stod, F.length - 1), x = F[n], beint = x.vegur === 'heili' ? l.skref.findIndex((y) => y.t === 'Taugamótin') : -1
  const form = [...new Set([x.fra === 'tafla' ? x.til : x.fra, x.til])].filter((f) => f !== 'tafla')
  return { horn: hornStodvar(x), sena: <Ferd key={l.id} lyf={l.id} stodvar={F} i={n} onStod={st.setStod} />, blad: <>
    <p className="stodvanumer">{x.n} · {n + 1} af {F.length}</p><h2>{x.h}</h2><Mal>{texti({ x: x.x, b: x.b, r: x.r })}</Mal>{n === 0 && l.serheiti && <Mal className="smatt">Sérheiti: {l.serheiti.join(', ')}</Mal>}{n === 0 && l.systur && <Mal className="smatt">Lyf í sama flokki: {l.systur[0].join(', ')}. Myndirnar sýna {l.n}, ekki þau. <H b={l.systur[1] || undefined} r={l.systur[2]} /></Mal>}
    {form.length > 0 && <ul className="lykill i-rod">{form.map((f) => <li key={f}><i style={{ background: FORMLITUR(l.id, f) }} />{l.form?.[f] ?? (f === 'virkt' ? VIRKTEFNI[l.id] : FORM[f])}</li>)}</ul>}
    <div className="takkar afram"><button type="button" disabled={n === 0} onClick={() => st.setStod(n - 1)}>Til baka</button>{n < F.length - 1 ? <button type="button" className="adal" onClick={() => st.setStod(n + 1)}>Áfram: {F[n + 1].n}</button> : <button type="button" className="adal" onClick={() => st.fara(i + 1)}>Næst: {l.skref[i + 1].t}</button>}{beint > 0 && <button type="button" onClick={() => st.fara(beint)}>Skoða taugamótin</button>}</div>
    <Valkostir flokkur="stodvar" v={F} nu={x.id} velja={(_, m) => st.setStod(m)} />{st.lyfjaval}</> }
}

/** Brautir boðefna í heilanum. */
function heili(st: Stada): Syn {
  const { l, lyf } = st, B = l.brautir!, b = B.find((y) => y.id === st.val) ?? B[0], t = lyf ? b.med : b.an
  return { horn: HORN_BRAUT, sena: <Heilabrautir brautir={B} valin={b.id} lyf={lyf} onVelja={st.setVal} />, blad: <>
    <h2>{t.h}</h2><Valkostir v={B} nu={b.id} velja={st.setVal} /><Rofi st={st} /><Mal>{texti(t)}</Mal>
    <ul className="lykill i-rod"><li><i style={{ background: b.litur }} />{b.efni}</li><li><i style={{ background: '#fff6d8' }} />Taugaboð</li></ul><Mal className="smatt">Lega brautanna er einfölduð. Fjöldi punkta sýnir breytingu en ekki mælt magn.</Mal></> }
}

/** Áhrif á líffærin, eitt merki í einu. */
function ahrif(st: Stada): Syn {
  const { l, lyf } = st, A = l.ahrif!, a = A.find((y) => y.id === st.val), t = a && (lyf ? a.med : a.an ?? { h: a.n, x: 'Hér er allt eins og það á að sér án lyfsins. Kveiktu á lyfinu til að sjá muninn.' })
  return { horn: hornAhrifa(l.id, a?.id ?? null), sena: <Ahrifakort key={l.id} lyf={l.id} medLyfi={lyf} kyrrt={l.ekkiBlod} valid={a?.id ?? null} onVelja={st.setVal} />, blad: <>
    <h2>{t ? t.h : lyf ? l.stadbundid ?? 'Lyfið fer víða' : 'Líkaminn án lyfsins'}</h2><Rofi st={st} /><Mal>{t ? texti(t) : lyf ? 'Merkin sýna hvað getur breyst. Smelltu á stað til að sjá af hverju.' : 'Smelltu á stað eða kveiktu á lyfinu.'}</Mal>
    <Valkostir v={A} nu={a?.id} velja={(id) => st.setVal(id === a?.id ? null : id)} />{st.lyfjaval}<Mal className="smatt">Aukaverkanir koma ekki fram hjá öllum.</Mal></> }
}

const tala = (a: Aukaverkun, n: number) => `${n} af ${a.af === 1000 ? '1.000' : a.af ?? 100}`
function Stika({ t, texti, hluti, litur, valin, velja }: { t: string; texti: string; hluti: number; litur: string; valin: boolean; velja?: () => void }) {
  const I = <><b>{t}</b><span>{texti}</span><i><u style={{ width: `${hluti * 100}%`, background: litur }} /></i></>
  return velja ? <button type="button" aria-pressed={valin} onClick={velja}>{I}</button> : <div>{I}</div>
}
/** Algengar og alvarlegar aukaverkanir. Hópur fólks ef tala er til, annars staðurinn á líkamanum. */
function auka(st: Stada): Syn {
  const { l } = st, A = l.auka!, a = A.find((y) => y.id === st.val) ?? A[0], K = l.ahrif!.find((y) => y.id === a.kort)?.med, lyf = st.lyf || a.ley === undefined, medTolu = a.lyf !== undefined
  const mest = Math.max(a.lyf ?? 0, a.ley ?? 0), kvardi = a.af === 1000 ? Math.max(20, mest) : mest <= 25 ? 25 : mest <= 50 ? 50 : 100, stadurinn = a.kort ? undefined : stadur(l.id, a), id = a.kort ?? stadurinn?.id ?? null
  return {
    horn: medTolu ? HORN_FOLK : hornAhrifa(l.id, id),
    sena: medTolu ? <Folk key={l.id} a={a} lyf={lyf} litur={l.litur!} merki={lyf && a.tala ? a.tala : tala(a, lyf ? a.lyf! : a.ley!)} /> : <Ahrifakort key={l.id + 'k'} lyf={l.id} medLyfi kyrrt={l.ekkiBlod} valid={id} auka={stadurinn} merki={a.n} onVelja={() => {}} />,
    blad: <>
      <h2>{a.h ?? K?.h}</h2>
      {medTolu ? <><div className="aukastikur" role="group" aria-label="Hve margir">
        {a.ley !== undefined && <Stika t="Lyfleysa, gervilyf" texti={tala(a, a.ley)} hluti={a.ley / kvardi} litur={LYFLEYSA} valin={!st.lyf} velja={() => st.setLyf(false)} />}
        <Stika t={a.heiti ?? st.kafli.heiti ?? st.kafli.n} texti={a.tala ?? tala(a, a.lyf!)} hluti={a.lyf! / kvardi} litur={l.litur!} valin={st.lyf} velja={a.ley === undefined ? undefined : () => st.setLyf(true)} />
      </div><Mal className="smatt">{a.hopur} {!a.tala && 'Námundað að heilu fólki.'} <H r={a.rh} /></Mal></> : <Mal className="smatt">{a.tala ?? 'Engin áreiðanleg tala fannst um hve margir fá þetta'}. {a.rh && <>{a.hopur} <H r={a.rh} /></>}</Mal>}
      <Mal>{texti(a.x ? { x: a.x, b: a.b, r: a.r } : K!)}</Mal>{a.yfir && <Mal><b>Gengur þetta yfir?</b> {a.yfir} <H r={a.ry} /></Mal>}
      <div className="aukaflokkar">{[false, true].map((alv) => { const F = A.filter((y) => !!y.alv === alv); return F.length > 0 && <div key={String(alv)} className="aukaval"><h3>{alv ? 'Alvarlegt' : 'Algengara'}</h3><Valkostir v={F} nu={a.id} velja={st.setVal} /></div> })}</div>{st.lyfjaval}</>,
  }
}

const SNID: Partial<Record<Skref['g'], (st: Stada) => Syn>> = { ferd, heili, ahrif, auka }
/** Textinn, senan og sjónarhornið fyrir skrefið sem er opið. */
export const syn = (st: Stada): Syn => { const s = st.l.skref[st.i]; return SNID[s.g]?.(st) ?? vefur(st, s) }
