import { Suspense, useEffect, useMemo, useRef, useState, type PointerEvent as RPointer, type ReactNode } from 'react'
import type { Group } from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Agnahjupur, type Straumur } from '../svid/Agnahjupur'
import { Agnasky } from '../svid/Agnasky'
import { naestiKafli } from '../heim/kaflar'
import { Kastljos } from '../svid/kastljos'
import { erHratt, fletta, agnamagn, rolegt } from '../svid/agnastilling'
import { Strigi } from '../svid/Leiksvid'
import { saekja } from '../svid/net'
import type { Spurn } from '../svid/Prof'
import type { Horn } from '../svid/Leiksvid'
import type { Leikur } from './nafnaleikur'
import { Kortlisti, Or, useLaust, useSpjald, Yfirspjald } from './Skel'

/** Kafli fyrir síma: ein hugmynd á skjá, ein aðgerð á líkaninu sjálfu og ítarefnið á bak við „Meira“. Efnið er í spjaldaskrá hvers kafla. */
export interface Grunnur { /** Það sem er valið. */ a: string; /** Telur. */ n: number; l: number[]; /** Fingurinn er búinn að snerta. */ snert: boolean; /** Staðan í nafnaleik. */ nl?: Leikur }
export interface Syn {
  t: string; x: string; meira: ReactNode; /** Sama sena á milli spjalda heldur striganum. */ sena: string; horn: Horn; mynd: ReactNode; min?: number; max?: number; ljomi?: number; /** Engar agnir, þær trufla það sem á að sjást. */ hreint?: boolean; /** Ósatt þegar myndavélin á ekki að laga sig að myndinni. */ maela?: boolean; /** Lausar agnir á floti í kringum líffæri, 0 til 1. */ svif?: number; /** Það sem agnirnar sýna. */ straumar?: Straumur[]; lifandi?: () => number[][][]
  /** Það sem fingurinn gerir við líkanið. */ draga?: { ord: string; v: number; set: (v: number) => void; gildi: string; endar?: [string, string]; braut?: string }
  /** Dregið í allar áttir. */ frjalst?: { ord: string; faera: (dx: number, dy: number) => void }; /** Dregið er aðeins á brautinni, myndinni má snúa og ýta á hluta hennar. */ snua?: boolean
  val?: [string, string][]; /** Takkar hlið við hlið: orð, hvort kveikt er á og hvað gerist. */ rofar?: [string, boolean, () => void, ('rett' | 'rangt')?][]; takki?: [string, () => void]; visa?: string; /** Lítil mynd efst. */ inn?: ReactNode
}
export interface Spjald<S extends Grunnur> { id: string; h: number; n: string; fra?: Partial<S> | (() => Partial<S>); f: (s: S, set: (b: Partial<S>) => void) => Syn }
export interface Kafli<S extends Grunnur> { slod: string; heiti: string; hlutar: string[]; spjold: Spjald<S>[]; tomt: S; spurn: Spurn[]; /** Líkön sem eru sótt á meðan fyrsta spjaldið er lesið. */ likon: string[]; /** Annað efni kaflans, t.d. teiknimynd: heiti og slóð. */ auka?: [string, string][] }

const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])
const TOMIR: Straumur[] = []
const klemma = (x: number) => Math.max(0, Math.min(1, x))

export function Kaflasimi<S extends Grunnur>({ heim, k: { slod, heiti, hlutar: HLUTAR, spjold: SPJOLD, tomt: TOMT, spurn: SPURN, likon, auka } }: { heim: () => void; /** Verður að vera fasti. */ k: Kafli<S> }) {
  const N = SPJOLD.length + 1, HOPAR = useMemo(() => HLUTAR.map((n, h) => ({ n, l: [...SPJOLD.filter((s) => s.h === h).map((s) => s.n), ...(h === HLUTAR.length - 1 ? ['Prófa mig'] : [])] })), [HLUTAR, SPJOLD])
  const lesa = () => { const u = location.hash.split('/')[2]; return u === 'prof' ? N - 1 : Math.max(0, SPJOLD.findIndex((s) => s.id === u)) }, upphaf = (n: number): S => { const f = SPJOLD[n]?.fra; return { ...TOMT, ...(typeof f === 'function' ? f() : f) } }
  const [i, setI] = useState(lesa), [s, setS] = useState<S>(() => upphaf(i)), efri = useRef<HTMLDivElement>(null), nedri = useRef<HTMLDivElement>(null), K = useSpjald(), prof = i === N - 1
  const likan = useRef<Group>(null), nuI = useRef(i), /** Flett með takka á skjánum en ekki bakktakka símans. */ eigin = useRef(false), set = useMemo(() => (b: Partial<S>) => setS((g) => ({ ...g, ...b })), []), setja = set as (b: Partial<Grunnur>) => void
  // Hvert spjald er eigin staður í vafranum, svo bakktakkinn fer á spjaldið á undan en ekki út úr kaflanum.
  useEffect(() => {
    const f = () => { const n = lesa(); if (location.hash.split('/')[1] !== slod || n === nuI.current) return; if (!eigin.current) fletta(); eigin.current = false; nuI.current = n; setI(n); setS(upphaf(n)); dispatchEvent(new Event('agnabylgja')) }
    addEventListener('hashchange', f); return () => { removeEventListener('hashchange', f); document.body.style.cursor = '' }
  }, [])
  const fara = (n: number) => { if (n >= 0 && n < N) { if (n !== nuI.current) eigin.current = true; location.hash = `/${slod}/${SPJOLD[n]?.id ?? 'prof'}` } }
  const q = prof ? null : SPJOLD[i].f(s, set), P = SPJOLD[i], h = P?.h ?? HLUTAR.length - 1
  // Textinn skiptir strax en gamla líkanið fær hálfa sekúndu til að springa áður en það næsta er smíðað.
  const synd = useRef<{ q: Syn; i: number; h: number } | null>(null), [, buid] = useState(0), klukka = useRef(0), springur = !!q && !!synd.current && synd.current.q.sena !== q.sena && klukka.current >= 0 && agnamagn() > 0 && !rolegt() && !erHratt()
  if (!q) synd.current = null; else if (!springur) { synd.current = { q, i, h }; klukka.current = 0 }
  useEffect(() => { if (!springur) return; const id = setTimeout(() => { klukka.current = -1; buid((n) => n + 1) }, 520); return () => clearTimeout(id) }, [springur, q?.sena])
  // Líkönin sem koma seinna eru sótt á meðan fyrsta spjaldið er lesið.
  useEffect(() => { const id = setTimeout(() => likon.forEach(saekja), 2500); return () => clearTimeout(id) }, [])
  const m = synd.current
  useLaust(efri, nedri, `${i}`)
  // Allar spurningarnar koma. Röng fer aftast og kemur aftur þar til hún er rétt.
  const NQ = SPURN.length, [umf, setUmf] = useState(0), lota = useRef({ nu: 0, best: 0 }), nyrod = () => stokka(SPURN.map((_, j) => j)), [rod, setRod] = useState(nyrod), aftur = () => { lota.current = { nu: 0, best: 0 }; setRod(nyrod()); setUmf((u) => u + 1); setS(TOMT) }
  useEffect(() => { if (prof) aftur() }, [prof])
  const svor = useMemo(() => SPURN.map((x) => stokka(x.o)), [umf, s.n]), spurn = rod.map((j) => ({ ...SPURN[j], j, k: svor[j] })), sp = prof ? spurn[s.n] : undefined, naesti = naestiKafli()
  const [ord, gera]: [ReactNode, (() => void) | undefined] = !prof ? ['Áfram', () => fara(i + 1)] : sp ? ['Næsta', s.a ? () => setja({ n: s.n + 1, a: '' }) : undefined] : naesti ? [`Næst: ${naesti.nafn}`, () => { location.hash = `/${naesti.slod}` }] : ['Forsíðan', heim]
  // Dregið er hvar sem er á myndinni eða á brautinni undir henni.
  const d = useRef<{ x: number; y: number; id: number; v: number } | null>(null), dr = q?.draga
  const byrja = (e: RPointer) => {
    if (d.current) return
    d.current = { x: e.clientX, y: e.clientY, id: e.pointerId, v: dr?.v ?? 0 }; e.currentTarget.setPointerCapture(e.pointerId)
    if (dr && e.currentTarget.classList.contains('n-braut')) { const r = e.currentTarget.getBoundingClientRect(), v = klemma((e.clientX - r.left - 16) / (r.width - 32)); d.current.v = v; dr.set(v); setja({ snert: true }) }
  }
  const draga = (e: RPointer) => {
    const o = d.current; if (!o || o.id !== e.pointerId) return
    const dx = e.clientX - o.x, dy = e.clientY - o.y
    if (!s.snert) { if (Math.hypot(dx, dy) < 5) return; setja({ snert: true }) }
    o.x = e.clientX; o.y = e.clientY
    if (dr) { o.v = klemma(o.v + dx / (innerWidth - 64)); dr.set(o.v) }
    q?.frjalst?.faera(dx / innerWidth, dy / innerWidth)
  }
  const sleppa = () => { d.current = null }
  const G = { onPointerDown: byrja, onPointerMove: draga, onPointerUp: sleppa, onPointerCancel: sleppa }
  // Strok til hliðar á textanum flettir líka.
  const t = useRef<[number, number] | null>(null)
  const lyklar = (e: React.KeyboardEvent) => { const k = e.key === 'ArrowRight' || e.key === 'ArrowUp' ? 0.05 : e.key === 'ArrowLeft' || e.key === 'ArrowDown' ? -0.05 : 0; if (k && dr) { e.preventDefault(); dr.set(klemma(dr.v + k)); setja({ snert: true }) } }
  return <div className="leiksvid nyr">
    <div className={`svidsmynd inn ${prof ? 'n-dauft' : ''}`}>{m && <Strigi lota={m.q.sena} horn={m.q.horn} hlidrun={0} min={m.q.min ?? 3} max={m.q.max ?? 40} ljomi={m.q.ljomi} maela={m.q.maela} lysing={m.q.t}><group ref={likan}><Suspense key={m.q.sena} fallback={null}>{m.q.mynd}</Suspense></group><Agnahjupur rot={likan} springa={springur ? (h === m.h ? 1 : 2) : 0} sena={m.q.sena} lykill={`${m.i}`} stor={m.h} straumar={m.q.straumar ?? TOMIR} lifandi={m.q.lifandi} hreint={m.q.hreint} svif={m.q.svif} fjarlaegd={1.5 * Math.hypot(...m.q.horn.fra.map((x, k) => x - m.q.horn.a[k]))} /></Strigi>}{prof && <Agnasky />}</div>
    {((dr && !q?.snua) || q?.frjalst) && <div className="n-fingur" {...G} />}
    <div className="n-efri" ref={efri}>
      <button type="button" className="n-haus" aria-haspopup="dialog" onClick={() => K.opna('kort')}><span><b>{prof ? 'Prófa mig' : P.n}</b><small>{heiti} · {i + 1} af {N}</small></span><svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
      <div className="n-strik" aria-hidden="true">{HOPAR.map((o, k) => { const fra = HOPAR.slice(0, k).reduce((a, x) => a + x.l.length, 0); return <i key={o.n} className={k < h ? 'b' : k === h ? 'nu' : ''} style={{ flexGrow: o.l.length, ['--u' as string]: `${((i - fra + 1) / o.l.length) * 100}%` }} /> })}</div>
      {q?.inn && <div className="n-inn">{q.inn}</div>}
    </div>
    {prof && <div className="n-prof">{sp ? <><small>{s.n < NQ ? `Spurning ${s.n + 1} af ${NQ}` : `Aftur: ${s.n - NQ + 1} af ${rod.length - NQ}`}</small><h2>{sp.q}</h2>
      <div className="n-svor">{sp.k.map((x) => <button key={x} type="button" disabled={!!s.a && x !== s.a && x !== sp.o[0]} className={!s.a ? '' : x === sp.o[0] ? 'rett' : x === s.a ? 'rangt' : ''} onClick={() => { if (s.a) return; const ok = x === sp.o[0], o = lota.current; o.nu = ok ? o.nu + 1 : 0; o.best = Math.max(o.best, o.nu); if (!ok) setRod((r) => [...r, sp.j]); setja({ a: x, l: ok && s.n < NQ ? [...s.l, s.n] : s.l }) }}>{x}</button>)}</div>
      {s.a && <div className="n-dom" aria-live="polite"><b>{s.a === sp.o[0] ? 'Rétt' : 'Ekki rétt'}</b><Mal>{sp.x} <H b={sp.b} r={sp.r} /></Mal></div>}</>
      : <><h2>{s.l.length} af {NQ} rétt í fyrstu tilraun</h2><p className="n-lota">Lengsta röð réttra svara: {lota.current.best}.</p><div className="n-svor"><button type="button" onClick={aftur}>Svara aftur</button><button type="button" onClick={() => fara(0)}>Byrja kaflann upp á nýtt</button></div></>}</div>}
    <div className="n-nedri" ref={nedri}>
      {q && <div className="n-adgerd">
        {dr && <div className={`n-braut ${s.snert ? '' : 'n-bid'}`} {...G} role="slider" tabIndex={0} aria-label={dr.ord} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(dr.v * 100)} aria-valuetext={dr.gildi} onKeyDown={lyklar}>
          <p>{dr.endar && <small>{dr.endar[0]}</small>}<b>{s.snert ? dr.gildi : dr.ord}</b>{dr.endar && <small>{dr.endar[1]}</small>}</p><i style={{ ['--braut' as string]: dr.braut }}><u style={{ left: `${dr.v * 100}%` }} /></i></div>}
        {q.val && <div className={`n-val ${q.val.length > 3 && q.val.reduce((a, r) => a + r[1].length, 0) > 24 ? 'n-tvofalt' : ''}`} role="group">{q.val.map(([k, n]) => <button key={k} type="button" aria-pressed={s.a === k} onClick={() => setja({ a: k, l: [], n: s.n + 1 })}>{n}</button>)}</div>}
        {q.rofar && <div className={`n-val n-rofar ${q.rofar.length === 8 ? 'n-fjorir' : ''} ${q.rofar.length > 3 || (q.rofar.length > 2 && q.rofar.reduce((a, r) => a + r[0].length, 0) > 30) ? 'n-tvofalt' : ''}`} role="group">{q.rofar.map(([n, a, f, d]) => <button key={n} type="button" className={d} aria-pressed={a} onClick={f}>{n}</button>)}</div>}
        {q.takki && <div className="n-val"><button type="button" onClick={q.takki[1]}>{q.takki[0]}</button></div>}
        {!dr && !q.val && !q.rofar && !q.takki && <p className="n-visa">{q.frjalst?.ord ?? q.visa}</p>}
      </div>}
      {q && <section key={i} className="n-texti" aria-live="polite" onPointerDown={(e) => { t.current = [e.clientX, e.clientY] }} onPointerCancel={() => { t.current = null }} onPointerUp={(e) => { const o = t.current; t.current = null; if (!o) return; const x = e.clientX - o[0]; if (Math.abs(x) > 56 && Math.abs(x) > 1.6 * Math.abs(e.clientY - o[1])) { fletta(); fara(i + (x < 0 ? 1 : -1)) } }}><h2>{q.t}</h2><Mal>{q.x}</Mal></section>}
      <nav className="n-rod" aria-label="Fletta kaflanum"><button type="button" aria-label="Til baka" disabled={!i} onClick={() => fara(i - 1)}><Or v /></button>{q && <button type="button" onClick={() => K.opna('meira')}>Meira</button>}<button type="button" className="adal" disabled={!gera} onClick={gera}>{ord} <Or /></button></nav>
    </div>
    {K.opid === 'kort' && <Yfirspjald heiti={heiti} loka={() => K.loka()}><Kortlisti hopar={HOPAR} nu={i} velja={(n) => K.loka(() => fara(n))} ut={[...(auka ?? []).map(([t, u]): [string, () => void] => [t, () => K.loka(() => { location.hash = `/${u}` })]), ['Allir kaflar', () => K.loka(heim)]]} /></Yfirspjald>}
    {K.opid === 'meira' && q && <Yfirspjald heiti={P.n} loka={() => K.loka()}>{q.meira}</Yfirspjald>}
    <Kastljos lykill={`${i}${s.a}`} />
  </div>
}
