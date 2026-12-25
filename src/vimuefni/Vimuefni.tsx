import { Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof } from '../svid/Prof'
import { Taugamot } from '../taugar/Senur'
import { Ahrifakort, Ferd, FORMLITUR, Heilabrautir, HORN_BRAUT, hornAhrifa, hornStodvar } from '../lyfin/Ferdin'
import { Folk, HORN_FOLK } from '../lyfin/Folk'
import { Mark } from '../lyfin/Mark'
import { AN, LANGT, VIMA, type Efni } from './gerd'
import { EFNI, hopar, lykill, SKREF } from './skra'
import { SENUR_AF } from './SenurAf'
import { SENUR_AMF } from './SenurAmf'
import { SENUR_GHB } from './SenurGhb'
import { SENUR_KAN } from './SenurKan'
import { SENUR_KET } from './SenurKet'
import { SENUR_KOK } from './SenurKok'
import { SENUR_MD } from './SenurMd'
import { SENUR_NIK } from './SenurNik'
import { SENUR_OF } from './SenurOf'
import { SENUR_OP } from './SenurOp'
import { SENUR_RO } from './SenurRo'
import { SENUR_ST } from './SenurSt'
import { Skapur } from './Skapur'

const SENUR = { ...SENUR_KOK, ...SENUR_NIK, ...SENUR_AF, ...SENUR_OP, ...SENUR_AMF, ...SENUR_MD, ...SENUR_KAN, ...SENUR_OF, ...SENUR_KET, ...SENUR_GHB, ...SENUR_RO, ...SENUR_ST }
const HORN_MOT: Horn = { fra: [1.5, 2.4, 15], a: [0.2, 0.55, 0] }, HORN_FERJA: Horn = { fra: [1.6, 0.4, 13], a: [0.6, -0.5, 0] }, DOP = '#ff9ad0'
const SPURN = EFNI.flatMap((e) => e.spurn)
const LIKAMI = [['Líkaminn án efnisins', 'Smelltu á stað til að sjá hvernig hann vinnur þegar allt er eðlilegt.'], ['Efnið fer alls staðar', 'Merkin sýna hvað breytist. Smelltu á stað til að sjá af hverju.'], ['Skaðinn sem situr eftir', 'Þetta getur gerst eftir langvarandi neyslu. Smelltu á stað til að sjá af hverju.']]

function Rofi({ n, st, velja }: { n: string[]; st: number; velja: (j: number) => void }) {
  return <div className="takkar" role="group" aria-label="Staða">{n.map((t, j) => <button key={t} type="button" aria-pressed={st === j} onClick={() => velja(j)}>{t}</button>)}</div>
}
function Val({ n, valid, velja, heiti }: { n: { id: string; n: string }[]; valid?: string; velja: (id: string) => void; heiti: string }) {
  return <div className="valkostir i-rod" role="group" aria-label={heiti}>{n.map((y) => <button key={y.id} type="button" aria-pressed={y.id === valid} onClick={() => velja(y.id)}>{y.n}</button>)}</div>
}

/** Efnið í slóðinni: #/vimuefni/<id>. Skilar null ef ekkert þekkt efni er þar og þá er skápurinn opinn. */
const PROF = 'prof'
const lesa = () => { const id = location.hash.split('/')[2]; return id === PROF || EFNI.some((e) => e.id === id) ? id : null }
const opna = (id: string) => { location.hash = `/vimuefni/${id}` }

export default function Vimuefni({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState(() => lesa() ?? EFNI[0].id), [opinn, setOpinn] = useState(() => !lesa()), nu = useRef(ham), [valin, setVara] = useState(0), [i, setI] = useState(0), [stt, setSt] = useState(0), [stod, setStod] = useState(0), [val, setVal] = useState<string | null>(null), [k, setK] = useState(1)
  const e: Efni | undefined = EFNI.find((x) => x.id === ham), T = e ? SKREF[e.id] : [], titill = T[i], a0 = (j: number) => e?.vorur[j].skref.some((x) => x.t === titill)
  // Ef valda varan á ekki þetta skref er sú fyrsta sem á það sýnd. Valið geymist þar til skrefið er búið.
  const vara = !e || a0(valin) ? valin : Math.max(0, e.vorur.findIndex((_, j) => a0(j))), v = e?.vorur[vara], s = v?.skref.find((x) => x.t === titill)
  const fara = (n: number) => { setI(n); setSt(0); setStod(0); setVal(null); setK((x) => x + 1) }
  // Slóðin ræður hvaða efni er opið, svo Til baka í vafranum og beinir tenglar virka. Staðan helst ef sama efnið er opnað aftur úr skápnum.
  useEffect(() => {
    const f = () => {
      if (location.hash.split('/')[1] !== 'vimuefni') return
      const id = lesa(); setOpinn(!id)
      if (id && id !== nu.current) { nu.current = id; setHam(id); setVara(0); fara(0) }
    }
    addEventListener('hashchange', f); return () => removeEventListener('hashchange', f)
  }, [])
  const stada = (j: number) => { setSt(j); setVal(null); setK(k + 1) }
  // Á skrefinu Hraðinn stýrir vöruvalið myndinni og því er enginn annar rofi.
  const st = s?.sena?.startsWith('hradi') ? vara : stt
  let blad: ReactNode, sena: ReactNode, horn: Horn = HORN_MOT
  if (!e || !v || !s) { blad = <Prof spurningar={SPURN} />; sena = <Mark m={EFNI[0].mark!} lyf />; horn = HORN_FERJA }
  else {
    const x = s.st?.[st], L = lykill(e, vara)
    if (x) blad = <>
      <h2>{x.h}</h2>{!s.sena?.startsWith('hradi') && <Rofi n={s.st!.map((y) => y.n)} st={st} velja={stada} />}
      <p className="meginmal">{x.x} <H b={x.b} r={x.r} /></p>
      {s.lykill && <ul className="lykill i-rod">{s.lykill.map(([c, n]) => <li key={n}><i style={{ background: c }} />{n}</li>)}</ul>}
      {s.smatt && <p className="smatt">{s.smatt}</p>}
    </>
    if (s.g === 'ferd') {
      const F = v.ferd, y = F[stod], form = [...new Set([y.fra, y.til])].filter((f) => f !== 'tafla')
      horn = hornStodvar(y); sena = <Ferd key={L} lyf={L} stodvar={F} i={stod} onStod={setStod} />
      blad = <>
        <p className="stodvanumer">{y.n} · {stod + 1} af {F.length}</p><h2>{y.h}</h2><p className="meginmal">{y.x} <H b={y.b} r={y.r} /></p>
        <ul className="lykill i-rod">{form.map((f) => <li key={f}><i style={{ background: FORMLITUR(L, f) }} />{f === 'virkt' ? e.virkt : f === 'forlyf' ? 'Óvirkt forlyf' : 'Niðurbrotsefni'}</li>)}</ul>
        <div className="takkar afram">
          <button type="button" disabled={stod === 0} onClick={() => setStod(stod - 1)}>Til baka</button>
          {stod < F.length - 1 ? <button type="button" className="adal" onClick={() => setStod(stod + 1)}>Áfram: {F[stod + 1].n}</button> : <button type="button" className="adal" onClick={() => fara(i + 1)}>Næst: {T[i + 1]}</button>}
        </div>
        <div className="valkostir i-rod stodvar">{F.map((z, m) => <button key={z.id} type="button" aria-pressed={m === stod} onClick={() => setStod(m)}>{z.n}</button>)}</div>
      </>
    } else if (s.g === 'mark') { horn = HORN_FERJA; sena = <Mark key={(v.mark ?? e.mark!).skra} m={v.mark ?? e.mark!} lyf={st > 0} /> }
    else if (s.g === 'mot') {
      sena = <Taugamot litur={DOP} ahrif={1} brottnam="upptaka" hindrad={st > 0} keyrsla={k} />
      blad = <>{blad}<div className="takkar"><button type="button" onClick={() => setK(k + 1)}>Senda boð aftur</button></div></>
    } else if (s.g === 'heili') {
      const B = e.brautir!, b = B.find((y) => y.id === val) ?? B[0], t = st ? b.med : b.an
      horn = HORN_BRAUT; sena = <Heilabrautir brautir={B} valin={b.id} lyf={st > 0} onVelja={setVal} />
      blad = <><h2>{t.h}</h2><Val n={B} valid={b.id} velja={setVal} heiti="Heilabraut" /><Rofi n={[AN, VIMA]} st={st} velja={(j) => setSt(j)} /><p className="meginmal">{t.x} <H b={t.b} r={t.r} /></p></>
    } else if (s.g === 'sena') { const S = SENUR[s.sena!]; horn = S.horn; sena = <S.S key={s.sena} st={st} /> }
    else if (s.g === 'tolur') {
      const a = v.tolur.find((y) => y.id === val) ?? v.tolur[0], t = a.tala ?? `${a.lyf} af ${a.af === 1000 ? '1.000' : 100}`
      horn = HORN_FOLK; sena = <Folk key={L} a={a} lyf litur={e.litur} merki={t} />
      blad = <>
        <h2>{a.h}</h2><Val n={v.tolur} valid={a.id} velja={setVal} heiti="Skaði" />
        <div className="aukastikur"><div><b>{a.n}</b><span>{t}</span><i><u style={{ width: `${((a.lyf ?? 0) / (a.af ?? 100)) * 100}%`, background: e.litur }} /></i></div></div>
        <p className="smatt">{a.hopur} Námundað að heilu fólki. <H r={a.rh} /></p><p className="meginmal">{a.x} <H b={a.b} r={a.r} /></p>
        {a.yfir && <p className="meginmal"><b>Gengur þetta yfir?</b> {a.yfir} <H r={a.ry} /></p>}
      </>
    } else if (s.g === 'likami' || s.g === 'brad') {
      const brad = s.g === 'brad', A = brad ? v.brad : st === 2 ? v.langt : st ? v.ahrif : v.ahrif.filter((y) => y.an), l = lykill(e, vara, brad ? '-brad' : ['-an', '', '-langt'][st]), a = A.find((y) => y.id === val), t = a && (brad || st ? a.med : a.an ?? a.med)
      horn = hornAhrifa(l, a?.id ?? null); sena = <Ahrifakort key={l} lyf={l} medLyfi={brad || st > 0} valid={a?.id ?? null} onVelja={setVal} />
      blad = <>
        <h2>{t ? t.h : brad ? 'Hringdu strax í 112' : LIKAMI[st][0]}</h2>
        {!brad && <Rofi n={e.stadir ?? [AN, VIMA, LANGT]} st={st} velja={stada} />}
        <p className="meginmal">{t ? <>{t.x} <H b={t.b} r={t.r} /></> : brad ? 'Þessi einkenni þola enga bið. Segðu hvað var tekið svo rétt hjálp berist. Smelltu á einkenni til að sjá hvað gerist í líkamanum.' : LIKAMI[st][1]}</p>
        <Val n={A} valid={a?.id} velja={(id) => setVal(id === a?.id ? null : id)} heiti={brad ? 'Einkenni' : 'Staður'} />
        {brad ? <p className="smatt">Neyðarnúmer: 112. Hjálparsími Rauða krossins: 1717.</p> : st > 0 && <p className="smatt">Þetta kemur ekki fram hjá öllum, en enginn getur vitað það fyrir fram.</p>}
      </>
    }
    if (s.g !== 'ferd') blad = <>{blad}<div className="takkar afram">
      <button type="button" disabled={i === 0} onClick={() => fara(i - 1)}>Til baka</button>
      {i < T.length - 1 ? <button type="button" className="adal" onClick={() => fara(i + 1)}>Áfram: {T[i + 1]}</button> : <button type="button" className="adal" onClick={() => opna(PROF)}>Prófa mig</button>}
    </div></>
    // Valið birtist aðeins þar sem vörurnar eru raunverulega ólíkar.
    const hop = hopar(e, s.t, st, v.ferd[stod]?.id), nafn = (h: number[]) => h.map((j, n) => { const m = e.vorur[j].n, skst = /^\p{Lu}{2}/u.test(m); return (n && !skst ? m.toLowerCase() : m) + (n < h.length - 2 ? ', ' : n === h.length - 2 ? ' og ' : '') }).join('')
    if (hop.length > 1) blad = <><Val n={hop.map((h) => ({ id: String(h[0]), n: nafn(h) }))} valid={String(hop.find((h) => h.includes(vara))![0])} velja={(id) => { const j = +id; setVara(j); setVal(null); setStod(Math.max(0, e.vorur[j].ferd.findIndex((y) => y.id === v.ferd[stod]?.id))) }} heiti="Vara" />{blad}</>
    else if (hop[0].length < e.vorur.length && s.g !== 'ferd') blad = <><p className="stodvanumer">{nafn(hop[0])}</p>{blad}</>
  }
  const hamir: [string, string][] = [['', 'Öll efni'], ...(e ? [[e.id, e.n] as [string, string]] : []), [PROF, 'Prófa mig']]
  return (
    <Leiksvid titill="Vímuefnin" heim={heim} ham={ham} hamir={hamir} onHam={opna} lykill={`${ham}${vara}${i}${st}${stod}${val}`} blad={blad}
      nidri={v && <ol className="leidarkort">{T.map((t, n) => <li key={t} className={n < i ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === i} onClick={() => fara(n)}>{t}</button></li>)}</ol>}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.35} lysing="Þrívíddarmynd af því hvað vímuefnið gerir í líkamanum"><Suspense fallback={null}>{sena}</Suspense></Strigi>
      <p className="heimildarlina">Fræðsla um skaðsemi. Í neyð: 112.</p>
      {opinn && <Skapur nu={ham} velja={opna} loka={() => opna(ham)} />}
    </Leiksvid>
  )
}
