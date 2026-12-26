import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { stokkva } from '../svid/leid'
import { Ahrifasena, STYRKUR, Vidtaki } from './Ahrif'
import Asasena, { ASAR, LIKAN, nullstilla, type As, type Inngrip } from './Asar'
import { FERD, Kroppsvid, type Fasi } from './Ferd'
import { finna, HORMON, KIRTLAR, MARK, type Hormon, type Mark } from './gogn'
import { HAMIR } from './hamir'
import { LEIKIR } from './leikir/skra'

type Ham = 'ferd' | 'leikur' | 'as' | 'streita' | 'prof'
const HEILL: Horn = { fra: [0, 0.6, 31], a: [0, -0.5, 0] }
const YFIR: Horn = { fra: [1.2, 3.2, 20], a: [0, 2.9, 0] }
const SENA: Horn = { fra: [1.2, 1.4, 16.5], a: [0, 0, 0] }
const HOPAR = [['stjorn', 'Stjórnstöðin'], ['kirtlar', 'Kirtlarnir'], ['onnur', 'Önnur líffæri sem losa hormón']] as const
const FASAR = (h: Hormon, k: string): string[] => (h.stadbundid ? [k === 'undirstuka' ? 'Losnar úr taugafrumum undirstúku' : 'Losnar úr kirtlinum', k === 'undirstuka' ? 'Fer um portbláæðar í stilknum' : 'Verkar að mestu á staðnum', 'Komið'] : ['Losnar út í háræðar kirtilsins', k === 'bris' || k === 'melting' ? 'Fyrst um portæð til lifrar, svo til hjartans' : k === 'hjarta' ? 'Fer með blóðinu í hægri gátt' : 'Með bláæðum til hjartans', 'Hægra hvolf dælir því um lungun', 'Vinstra hvolf dælir því út um allan líkamann', 'Komið á markstað'])
const STREITA: { t: string; x: string; b: string; k: string; h: string; mork: Mark[] }[] = [
  { t: '1. Berjast eða flýja', x: 'Undirstúkan sendir taugaboð um driftaugar beint í nýrnahettumerg. Adrenalín og noradrenalín losna strax, hjartað herðir á sér og blóð og glúkósi streyma til vöðva.', b: 'Gu 734, 736; Me 68', k: 'mergur', h: 'adrenalin', mork: ['hjarta', 'vodvar'] },
  { t: '2. Viðnám', x: 'HPA-ásinn (CRH → ACTH → kortisól) tekur við ásamt vaxtar- og skjaldkirtilshormónum. Kortisól getur hækkað 20-falt og losar glúkósa, fitusýrur og amínósýrur til langs orkubúskapar.', b: 'Gu 929, 932; Me 76', k: 'borkur', h: 'kortisol', mork: ['lifur', 'vodvar'] },
  { t: '3. Örmögnun', x: 'Langvarandi hátt kortisól brýtur niður vöðvaprótein, bælir ónæmiskerfið og sáragræðslu, hækkar blóðþrýsting og dregur úr insúlínnæmi vefjanna.', b: 'Gu 928, 931, 935; Me 76', k: 'borkur', h: 'kortisol', mork: ['vodvar', 'hostarkirtill', 'magi', 'bris'] },
]
const INNGRIP: Record<As, [Inngrip, string, string, string][]> = {
  skjald: [['edlilegt', 'Eðlilegt', 'TRH örvar TSH og TSH örvar skjaldkirtilinn. T3 og T4 bremsa sjálf framleiðsluna með neikvæðri afturvirkni á heiladingul og undirstúku.', 'Gu 914, 915'], ['pilla', 'Gefa T4', 'Aukið T4 í blóði hemur TSH beint, svo eigin framleiðsla skjaldkirtilsins hægir á sér.', 'Gu 915'], ['skemmd', 'Skemma skjaldkirtilinn', 'T3 og T4 falla og neikvæða afturvirknin hverfur. TSH rýkur upp en skemmdur kirtill getur ekki svarað (vanstarfsemi).', 'Gu 915, 917, 918'], ['graves', 'Graves-sjúkdómur', 'Sjálfsmótefni (TSI) bindast TSH-viðtökum og örva kirtilinn stanslaust. T3 og T4 eru há en TSH fellur næstum í núll.', 'Gu 916']],
  kortisol: [['edlilegt', 'Eðlilegt', 'CRH frá undirstúku örvar ACTH úr heiladingli, sem örvar nýrnahettubörkinn. Kortisól hemur svo bæði CRH og ACTH.', 'Gu 932, 933'], ['alag', 'Álag', 'Líkamlegt og andlegt álag brýst í gegnum hömlunina og keyrir upp CRH, ACTH og kortisól á mínútum.', 'Gu 929, 932, 933'], ['pilla', 'Sterameðferð', 'Sykursterar hemja CRH og ACTH, svo börkurinn framleiðir minna sjálfur. Langvarandi háir skammtar valda Cushing-heilkenni.', 'Gu 933, 935'], ['skemmd', 'Addison-sjúkdómur', 'Börkurinn bregst og kortisól fellur. Hömlunin hverfur svo ACTH rýkur upp (og getur jafnvel dökkt húðina).', 'Gu 934']],
}

function Stika({ merki, onBreyta, gildi }: { merki: string; gildi: number; onBreyta: (v: number) => void }) {
  return (
    <div className="styrkur">
      <label><span>{merki}</span><input type="range" min="0" max="1" step="0.01" value={gildi} onChange={(e) => onBreyta(+e.target.value)} aria-valuetext={gildi < 0.3 ? 'lítið' : gildi > 0.7 ? 'mikið' : 'eðlilegt'} /></label>
      <div>{([['Lítið', 0.03], ['Eðlilegt', 0.5], ['Mikið', 1]] as const).map(([t, v]) => <button key={t} type="button" aria-pressed={Math.abs(gildi - v) < 0.2} onClick={() => onBreyta(v)}>{t}</button>)}</div>
    </div>
  )
}
function Graf({ as }: { as: As }) {
  const c = useRef<HTMLCanvasElement>(null), l = ASAR[as]
  useEffect(() => {
    let id = 0
    const f = () => {
      id = requestAnimationFrame(f)
      const e = c.current, x = e?.getContext('2d')
      if (!e || !x) return
      const d = Math.min(2, devicePixelRatio), b = e.clientWidth, h = e.clientHeight
      if (e.width !== b * d) { e.width = b * d; e.height = h * d }
      x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, b, h)
      const y = (v: number) => h - 8 - (v / 2.4) * (h - 16)
      x.strokeStyle = 'rgba(255,225,215,.35)'; x.setLineDash([4, 5]); x.beginPath(); x.moveTo(0, y(1)); x.lineTo(b - 74, y(1)); x.stroke(); x.setLineDash([])
      x.font = '14px "Schibsted Grotesk Variable", sans-serif'; x.fillStyle = '#c9a9a6'; x.fillText('eðlilegt', 0, y(1) - 5)
      const nofn = [l.a, l.b, l.c], litir = ['#ffc45a', '#ff7fb0', '#ff9a5a'], s = LIKAN.saga, endar = [0, 1, 2].map((k) => ({ k, y: y(s.at(-1)?.[k] ?? 1) })).sort((p, q) => p.y - q.y)
      endar.forEach((p, i) => { if (i) p.y = Math.max(p.y, endar[i - 1].y + 16) })
      litir.forEach((lt, k) => { x.strokeStyle = lt; x.lineWidth = 2.5; x.beginPath(); s.forEach((p, i) => x.lineTo((i / 220) * (b - 74), y(p[k]))); x.stroke(); x.fillStyle = lt; x.fillText(nofn[k], (Math.max(0, s.length - 1) / 220) * (b - 74) + 8, endar.find((p) => p.k === k)!.y + 5) })
    }
    f()
    return () => cancelAnimationFrame(id)
  }, [l])
  return <canvas ref={c} className="graf" aria-label={`Styrkur ${l.a}, ${l.b} og ${l.c} yfir tíma`} />
}

/** Lítill upphafsstafur í miðri setningu, nema í skammstöfunum. */
const litid = (n: string) => (/^.\p{Ll}/u.test(n) ? n[0].toLowerCase() + n.slice(1) : n)
interface Spurning { t: 'mark' | 'gerir'; h: Hormon; k: string; svor: string[]; rett: string }
function nySpurning(sidast?: string): Spurning {
  const mogul = HORMON.filter((x) => x.h.id !== sidast && x.k.id !== 'undirstuka' && !x.h.stadbundid), v = mogul[Math.floor(Math.random() * mogul.length)], t = Math.random() < 0.5 ? 'mark' : 'gerir'
  const blanda = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((a, b) => a[0] - b[0]).map((x) => x[1])
  if (t === 'gerir') { const o = blanda(mogul.filter((x) => x.h.id !== v.h.id && x.h.gerir !== v.h.gerir)).slice(0, 3).map((x) => x.h.gerir); return { t, h: v.h, k: v.k.n, svor: blanda([v.h.gerir, ...o]), rett: v.h.gerir } }
  const nafn = (m: Mark[]) => m.map((x, i) => (i ? litid(MARK[x].n) : MARK[x].n)).join(', ').replace(/, ([^,]*)$/, ' og $1'), rett = nafn(v.h.mark), o = [...new Set(blanda(mogul).filter((x) => !x.h.mark.some((m) => v.h.mark.includes(m)) && !x.h.mark.includes('allt')).map((x) => nafn(x.h.mark)))].slice(0, 3)
  return { t, h: v.h, k: v.k.n, svor: blanda([rett, ...o]), rett }
}

export default function Hormonar({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('ferd')
  const [kId, setK] = useState<string | null>(() => { const u = location.hash.split('/')[2]; return KIRTLAR.some((x) => x.id === u) ? u : null })
  const [hId, setH] = useState<string | null>(null)
  const [fasi, setFasi] = useState<Fasi>(0)
  const [komid, setKomid] = useState<Mark[]>([])
  const [ahrif, setAhrif] = useState<number | null>(null) // -1 viðtakinn, annars númer áhrifa
  const [vskref, setVskref] = useState(0)
  const [styrkur, setStyrkur] = useState(0.5)
  const [umferd, setUmferd] = useState(0)
  const [as, setAs] = useState<As>('skjald')
  const [inngrip, setInngrip] = useState<Inngrip>('edlilegt')
  const [str, setStr] = useState(0)
  const [q, setQ] = useState<{ s: Spurning; svar: string | null; rett: number; alls: number }>(() => ({ s: nySpurning(), svar: null, rett: 0, alls: 0 }))
  const virkK = ham === 'streita' ? STREITA[str].k : ham === 'prof' ? (q.svar ? finna(q.s.h.id).k.id : null) : kId
  const virkH = ham === 'streita' ? STREITA[str].h : ham === 'prof' ? (q.svar ? q.s.h.id : null) : hId
  const k = useMemo(() => KIRTLAR.find((x) => x.id === virkK) ?? null, [virkK]), h = useMemo(() => k?.h.find((x) => x.id === virkH) ?? null, [k, virkH])

  const setSt = useCallback((v: number) => { STYRKUR.k = v; setStyrkur(v) }, [])
  const byrja = () => { setFasi(0); setKomid([]); setAhrif(null); setVskref(0); setUmferd((u) => u + 1) }
  const velja = (kirtill: string | null, hormon: string | null) => { setK(kirtill); setH(hormon); byrja() }
  /** Leikirnir fyrir hormónin sem eru í kirtlinum, og leikurinn sjálfur opnaður þannig að til baka skili í sama kirtil. */
  const leikirFyrir = (ids: string[]) => LEIKIR.filter((l) => l.hormon.some((x) => ids.includes(x)))
  const iLeik = (id: string) => { if (k) history.replaceState(null, '', `#/kirtlar/${k.id}`); stokkva(`/kirtlar/leikur/${id}`) }
  const leikjatakkar = (ids: string[]) => { const l = leikirFyrir(ids); return l.length > 0 && <div className="takkar">{l.map((x) => <button key={x.id} type="button" className="adal" onClick={() => iLeik(x.id)}>Leikur: {x.nafn}</button>)}</div> }
  const opnaAhrif = (i: number) => { setAhrif(i); STYRKUR.k = STYRKUR.m = 0.5; setStyrkur(0.5); setVskref(0) }
  const onFasi = useCallback((f: Fasi) => setFasi(f), []), onKomid = useCallback((m: Mark[]) => setKomid(m), [])
  const skipta = (x: Ham) => { setHam(x); velja(null, null); setStr(0); if (x === 'as') nullstilla(); if (x === 'prof') setQ({ s: nySpurning(), svar: null, rett: 0, alls: 0 }) }
  useEffect(() => { FERD.hradi = 1; STYRKUR.k = STYRKUR.m = 0.5 }, [])

  // Myndavélin: nærmynd af kirtli, svo allur líkaminn á meðan hormónið ferðast.
  const horn = useMemo<Horn>(() => {
    if (!k) return YFIR
    if (!h || h.stadbundid) return k.horn
    if (fasi === 0) return k.horn
    return HEILL
  }, [k, h, fasi])
  const a = h && ahrif !== null && ahrif >= 0 ? h.ahrif[ahrif] : null
  const lag = a ? (styrkur < 0.3 ? a.lag : styrkur > 0.7 ? a.ha : a.mid) : null
  const faslisti = h && k ? FASAR(h, k.id) : [], nuF = h?.stadbundid ? (fasi === 4 ? 2 : fasi) : fasi, buin = fasi === 4
  const VT = h?.vatn ? ['Vatnsleysanlega hormónið er í blóðinu. Það kemst ekki í gegnum fituna í frumuhimnunni.', 'Það binst viðtaka utan á himnunni. Aðeins markfrumur hafa réttan viðtaka.', 'Bindingin kveikir á innri boðbera, til dæmis cAMP.', 'cAMP virkjar prótein sem fyrir eru í frumunni. Svarið er hratt.'] : ['Fituleysanlega hormónið ferðast með flutningspróteini í blóðinu.', 'Það fer beint í gegnum himnuna og binst viðtaka inni í frumunni.', 'Hormón og viðtaki kveikja eða slökkva á genum. Nýtt mRNA myndast.', 'Ríbósóm mynda ný prótein sem breyta starfsemi frumunnar. Það tekur lengri tíma.']

  const yfirlit = (
    <><h2>Veldu kirtil</h2>
      {HOPAR.map(([id, t]) => <div key={id} className="kirtlaval"><h3>{t}</h3><div>{KIRTLAR.filter((x) => x.hopur === id).map((x) => <button key={x.id} type="button" onClick={() => velja(x.id, null)}><i style={{ background: x.litur }} />{x.n}</button>)}</div></div>)}
    </>
  )
  const kirtill = k && (
    <><button type="button" className="til-baka" onClick={() => velja(null, null)}>Allir kirtlar</button>
      <h2>{k.n}</h2><Mal>{k.hvar} <H b={k.b} /></Mal>
      <ul className="hormonaval" aria-label="Hormón">{k.h.map((x) => <li key={x.id}><button type="button" onClick={() => velja(k.id, x.id)}><i style={{ background: k.litur }} /><b>{x.n}</b><span>{x.gerir}</span></button></li>)}</ul>
      {leikjatakkar(k.h.map((x) => x.id))}</>
  )
  const ferdin = k && h && (
    <><button type="button" className="til-baka" onClick={() => velja(k.id, null)}>{k.n}</button>
      <h2>{h.n}</h2>{h.langt && <p className="undirtitill">{h.langt}</p>}
      <Mal><strong>Losnar þegar:</strong> {h.kveikja}</Mal>
      {leikjatakkar([h.id])}
      {!buin && <ol className="radir">{faslisti.map((t, i) => <li key={t} className={i === nuF ? 'nu' : i < nuF ? 'buid' : ''}>{t}</li>)}</ol>}
      {buin && <><Mal>{h.gerir} <H b={h.b} /></Mal>
        <div className="takkar"><button type="button" className="adal" onClick={() => opnaAhrif(0)}>Prófa áhrifin</button>{h.vatn !== null && <button type="button" onClick={() => opnaAhrif(-1)}>Viðtakinn</button>}<button type="button" onClick={byrja}>Senda aftur</button></div></>}</>
  )
  const ahrifin = h && k && ahrif !== null && (
    <><button type="button" className="til-baka" onClick={byrja}>Aftur í ferðina</button>
      {a && lag ? <>
        <h2>{h.n}</h2>
        <Stika merki={a.stika ?? 'Styrkur hormónsins'} gildi={styrkur} onBreyta={setSt} />
        <h3 className="lidan">{lag[0]}</h3><Mal>{lag[1]} <H b={a.b} /></Mal>
        <div className="maelistikur">{a.m.map(([n, s]) => { const v = s === 1 ? 0.06 + styrkur * 0.9 : s === -1 ? 0.96 - styrkur * 0.9 : 0.51; return <div key={n}><span>{n}</span><i><u style={{ width: `${v * 100}%` }} /></i></div> })}</div>
        <Mal className="smatt">Mælarnir sýna stefnu breytinga, ekki mæld gildi. Strikið er eðlilegt ástand.</Mal>
        {h.naest && buin && <div className="takkar">{h.naest.map((x) => <button key={x} type="button" className="adal" onClick={() => velja(finna(x).k.id, x)}>Fylgja {finna(x).h.n}</button>)}</div>}
      </> : <>
        <p className="talning">{vskref + 1} / 4</p><h2>{h.vatn ? 'Viðtaki í himnunni' : 'Viðtaki inni í frumunni'}</h2><Mal>{VT[vskref]} <H b="Gu 885–888" /></Mal>
        <div className="takkar"><button type="button" disabled={!vskref} onClick={() => setVskref(vskref - 1)}>Til baka</button><button type="button" className="adal" onClick={() => (vskref === 3 ? opnaAhrif(0) : setVskref(vskref + 1))}>{vskref === 3 ? 'Prófa áhrifin' : 'Áfram'}</button></div>
      </>}</>
  )
  const asinn = (
    <><h2>{ASAR[as].n}</h2>
      <div className="valkostir">{INNGRIP[as].map(([id, t]) => <button key={id} type="button" aria-pressed={inngrip === id} onClick={() => setInngrip(id)}>{t}</button>)}</div>
      {INNGRIP[as].filter((x) => x[0] === inngrip).map(([id, , x, b]) => <p key={id} className="meginmal">{x} <H b={b} /></p>)}
      <Graf as={as} />
      <div className="takkar"><button type="button" onClick={() => { nullstilla(); setInngrip('edlilegt'); setAs(as === 'skjald' ? 'kortisol' : 'skjald') }}>{as === 'skjald' ? 'Skoða kortisól' : 'Skoða skjaldkirtil'}</button></div>
      <Mal className="smatt">Einfaldað líkan sem sýnir hvert gildin stefna.</Mal></>
  )
  const leikirnir = (
    <><h2>Leikirnir</h2><Mal>Þú ert hormónið og gerir með höndunum það sem það gerir í líkamanum.</Mal>
      <ul className="hormonaval" aria-label="Leikir">{LEIKIR.map((l) => <li key={l.id}><button type="button" onClick={() => stokkva(`/kirtlar/leikur/${l.id}`)}><i style={{ background: finna(l.hormon[0]).k.litur }} /><b>{l.nafn}</b><span>{l.x}</span></button></li>)}</ul></>
  )
  const st = STREITA[str]
  const streitan = (
    <><p className="talning">{str + 1} / 3</p><h2>{st.t}</h2><Mal>{st.x} <H b={st.b} /></Mal>
      {str === 0 && <div className="takkar"><button type="button" onClick={() => stokkva('/heili/drif')}>Drif: Flóttinn</button></div>}
      <div className="takkar"><button type="button" disabled={!str} onClick={() => { setStr(str - 1); byrja() }}>Til baka</button><button type="button" className="adal" onClick={() => { setStr((str + 1) % 3); byrja() }}>{str === 2 ? 'Byrja aftur' : 'Næsta stig'}</button></div></>
  )
  const profid = (
    <><p className="talning">{q.rett} af {q.alls} rétt</p><h2>{q.s.t === 'mark' ? `Hvert fer ${litid(q.s.h.n)}?` : `Hvað gerir ${litid(q.s.h.n)}?`}</h2>
      {q.svar ? <><p className={`domur ${q.svar === q.s.rett ? 'rett' : 'rangt'}`}>{q.svar === q.s.rett ? 'Rétt' : `Rétt svar: ${q.s.rett}`}</p><Mal>{q.s.k}. {q.s.h.gerir} <H b={q.s.h.b} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => { setQ({ ...q, s: nySpurning(q.s.h.id), svar: null }); byrja() }}>Næsta</button></div></>
        : <div className="valkostir">{q.s.svor.map((x) => <button key={x} type="button" onClick={() => { setQ({ ...q, svar: x, alls: q.alls + 1, rett: q.rett + (x === q.s.rett ? 1 : 0) }); byrja() }}>{x}</button>)}</div>}</>
  )
  const blad = ham === 'leikur' ? leikirnir : ham === 'as' ? asinn : ham === 'streita' ? streitan : ham === 'prof' ? profid : ahrif !== null ? ahrifin : h ? ferdin : k ? kirtill : yfirlit
  return (
    <Leiksvid titill="Hormónin" heim={heim} ham={ham} hamir={HAMIR} stadur={ham === 'leikur' ? 'Leikirnir' : (h ?? k)?.n} onHam={(x) => skipta(x as Ham)} lykill={`${ham}${virkK}${virkH}${ahrif}${ham === 'prof' ? q.alls + String(!!q.svar) : ''}${str}${as}`} blad={blad}
      stillingar={ham === 'ferd' && h && ahrif !== null && <div className="flipar">{h.vatn !== null && <button type="button" aria-pressed={ahrif === -1} onClick={() => opnaAhrif(-1)}>Viðtakinn</button>}{h.ahrif.map((x, i) => <button key={x.flipi} type="button" aria-pressed={ahrif === i} onClick={() => opnaAhrif(i)}>{x.flipi}</button>)}</div>}>
      {ham === 'as' ? <Strigi key="as" horn={{ fra: [0.4, 0.6, 17], a: [0, -0.3, 0] }} hlidrun={0.12} ljomi={0.35} min={6} lysing="Undirstúka, heiladingull og kirtill tengd með hormónum sem hemja hvert annað"><Asasena as={as} inngrip={inngrip} /></Strigi>
        : h && k && ahrif !== null ? <Strigi key={`a${h.id}${ahrif}`} horn={SENA} hlidrun={0.13} ljomi={0.3} min={5} lysing={a ? `${h.n}: ${a.flipi}` : `Viðtaki fyrir ${h.n}`}><Suspense fallback={null}>{a ? <Ahrifasena s={a.s} litur={k.litur} p={a.p} /> : <Vidtaki litur={k.litur} vatn={!!h.vatn} skref={vskref} />}</Suspense></Strigi>
          : <Strigi key="k" horn={horn} hlidrun={h && fasi > 0 && !h.stadbundid ? 0.05 : 0.09} min={0.6} max={44} ljomi={0.45} lysing="Líkami með innkirtlum. Hormónið ferðast um æðarnar að markstað."><Suspense fallback={null}><Kroppsvid key={umferd ? `u${umferd}` : 'u'} k={k} h={h} fasi={fasi} komid={ham === 'streita' && buin ? st.mork : komid} onKirtill={(id) => { if (ham === 'ferd') velja(id, null) }} onFasi={onFasi} onKomid={onKomid} merki={ham !== 'prof' || !!q.svar} /></Suspense></Strigi>}
    </Leiksvid>
  )
}
