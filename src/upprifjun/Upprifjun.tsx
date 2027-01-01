import { lazy, Suspense, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { finna, KIRTLAR, MARK, type Mark } from '../hormon/gogn'
import { LIFFAERI } from '../liffaerin/gogn'
import { Atlas, hornFyrir, useLikan } from '../liffaerin/Senur'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { Prof, type Spurn } from '../svid/Prof'
import { ORD, POR, TOLUR, type Tala } from './gogn'
import { Kort, THEMU, type Val } from './Kort'
import { Namsglosur } from './Namsglosur'
import { PorSena } from './Por'
import { Spjold } from './Spjold'
import { POR_STOD } from './stodkerfi'
import { geymaArangur, hormonaspurn, lesaArangur, erStod, LIFKAFLA, nafnKafla, PKAFLAR, POTTUR, type Arangur, type Pottspurn } from './pottur'
import { Mal } from '../components/Mal'

const Beinin = lazy(() => import('./Beinin')), Stodmynd = lazy(() => import('./Stodmynd'))
type Ham = 'prof' | 'spjold' | 'glosur' | 'par' | 'tolur' | 'ord' | 'kort'
const HAMIR: [Ham, string][] = [['prof', 'Stóra prófið'], ['spjold', 'Æfingaspjöld'], ['glosur', 'Námsglósur'], ['par', 'Samanburður'], ['tolur', 'Tölur'], ['kort', 'Hormónakort'], ['ord', 'Orðasafn']]
const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
const HEILL: Horn = { fra: [0.5, 2.6, 21], a: [0, 2.4, 0] }, PARH: Horn = MJO ? { fra: [0, 0.6, 19.5], a: [0, -0.9, 0] } : { fra: [0, 0.7, 17], a: [0, -0.1, 0] }
const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])

const STAFIR = ' aábcdðeéfghiíjklmnoópqrstuúvwxyýzþæö'
const stafrof = (a: string, b: string) => { for (let i = 0; i < Math.min(a.length, b.length); i++) { const d = STAFIR.indexOf(a[i].toLowerCase()) - STAFIR.indexOf(b[i].toLowerCase()); if (d) return d } return a.length - b.length }
/** Líkaminn. Myndavélin fer að líffærinu sem spurt er um. */
function Kroppur({ valid, nofn = true, onVelja }: { valid: string | null; nofn?: boolean; onVelja?: (id: string) => void }) {
  const L = useLikan(), l = LIFFAERI.find((x) => x.id === valid), horn = useMemo(() => (l ? hornFyrir(L.kassi[l.id], l, 3.2) : HEILL), [l, L])
  return <Strigi horn={horn} hlidrun={0.1} min={0.5} max={34} ljomi={0.3} lysing="Líkami. Líffærið sem spurt er um lýsist upp."><Atlas L={L} kerfi="allt" valid={valid} nofn={nofn} leikur={false} onVelja={(id) => onVelja?.(id)} /></Strigi>
}
/* ---------- Tölur ---------- */
const lografi = (t: Tala) => t.ein !== '%' && t.bil[1] / t.bil[0] > 12
const fraStad = (t: Tala, u: number) => (lografi(t) ? t.bil[0] * (t.bil[1] / t.bil[0]) ** u : t.bil[0] + (t.bil[1] - t.bil[0]) * u)
const tilStadar = (t: Tala, v: number) => (lografi(t) ? Math.log(v / t.bil[0]) / Math.log(t.bil[1] / t.bil[0]) : (v - t.bil[0]) / (t.bil[1] - t.bil[0]))
function rita(v: number, ein: string) {
  const n = (x: number) => { const p = x >= 100 ? 0 : x >= 10 ? 0 : 1; return x.toLocaleString('de-DE', { maximumFractionDigits: p }) }, m = 10 ** (Math.floor(Math.log10(v)) - 1), r = v >= 100 ? Math.round(v / m) * m : v
  const t = r >= 1e12 ? `${n(r / 1e12)} billjónir` : r >= 1e9 ? `${n(r / 1e9)} milljarðar` : r >= 1e6 ? `${n(r / 1e6)} milljónir` : n(r)
  return ein === '%' ? `${t}%` : `${t} ${ein}`
}
const stigFyrir = (t: Tala, u: number) => { const d = Math.abs(u - tilStadar(t, t.v)); return d <= 0.035 ? 3 : d <= 0.09 ? 2 : d <= 0.18 ? 1 : 0 }
const DOMUR = ['Langt frá', 'Í áttina', 'Mjög nálægt', 'Á punktinum']

export default function Upprifjun({ heim }: { heim: () => void }) {
  const upphaf = (location.hash.replace(/^#\/?/, '').split('/')[1] ?? '') as Ham
  const [ham, setHam] = useState<Ham>(location.hash.replace(/^#\/?/, '').split('/')[0] === 'spjold' ? 'spjold' : HAMIR.some(([h]) => h === upphaf) ? upphaf : 'prof')
  // Stóra prófið
  const [a, setA] = useState<Arangur>(lesaArangur), [valdir, setValdir] = useState<string[]>([]), [fj, setFj] = useState(20), [P, setP] = useState<Pottspurn[] | null>(null), [nuk, setNuk] = useState<string | null>(null), [svarad, setSvarad] = useState(false)
  // Samanburður
  const [pi, setPi] = useState(0), [G, setG] = useState<{ r: [string, string, 0 | 1][]; n: number; svar: 0 | 1 | null; rett: number; f: [number, number] } | null>(null)
  // Tölur
  const [efni, setEfni] = useState('Blóð'), [Tl, setTl] = useState<{ r: Tala[]; n: number; u: number; synt: boolean; stig: number } | null>(null), [ta, setTa] = useState<string | null>(null)
  // Orðasafn
  const [leit, setLeit] = useState(''), [ord, setOrd] = useState<string | null>(null), [op, setOp] = useState<Spurn[] | null>(null)
  // Námsglósur
  const [gk, setGk] = useState<string | null>(null), [gp, setGp] = useState<Pottspurn[] | null>(null)
  // Hormónakort
  const [th, setTh] = useState('dingull'), [val, setVal] = useState<Val>(null), [hp, setHp] = useState<Spurn[] | null>(null)
  const skipta = (h: Ham) => { setHam(h); setP(null); setG(null); setTl(null); setOp(null); setHp(null); setGk(null); setGp(null); setVal(null); setTa(null); setOrd(null); setNuk(null) }
  // Slóðin og flipinn fylgjast að svo Til baka í vafranum virki.
  useEffect(() => { const f = () => { const [k, u] = location.hash.replace(/^#\/?/, '').split('/'); if (k === 'spjold') skipta('spjold'); else if (k === 'upprifjun') skipta(HAMIR.some(([x]) => x === u) ? (u as Ham) : 'prof') }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  const skraSvar = useCallback((q: string, rett: boolean) => setA((x) => { const n = { ...x, [q]: (rett ? 1 : 0) as 1 | 0 }; geymaArangur(n); return n }), [])
  const skra = useCallback((i: number, sv: boolean, rett: boolean) => { if (!P) return; setNuk(P[i].k); setSvarad(sv); if (sv) skraSvar(P[i].q, rett) }, [P, skraSvar])
  useEffect(() => { if (!G || G.svar === null || G.svar !== G.r[G.n][2] || G.n >= G.r.length) return; const id = setTimeout(() => setG((g) => g && { ...g, n: g.n + 1, svar: null }), 1100); return () => clearTimeout(id) }, [G])
  const strengur = (l: string[], nu: number, f: (n: number) => void) => <ol className="leidarkort">{l.map((x, n) => <li key={x} className="skipti"><button type="button" aria-pressed={n === nu} onClick={() => f(n)}>{x}</button></li>)}</ol>

  let blad: ReactNode, svid: ReactNode, nidri: ReactNode = null, lyk: string = ham
  if (ham === 'prof') {
    const lif = P && nuk ? (svarad ? LIFKAFLA[nuk] ?? null : null) : null; svid = P && nuk && erStod(nuk) ? <Stodmynd kafli={nuk} synt={svarad} /> : <Kroppur valid={lif} nofn={false} />
    if (P) { lyk += 'p'; blad = <><p className="undirtitill">{nuk ? nafnKafla(nuk) : 'Stóra prófið'}</p><Prof spurningar={P} onStada={skra} /><div className="takkar"><button type="button" onClick={() => { setP(null); setNuk(null) }}>Hætta</button></div></> } else {
      const M = POTTUR.filter((s) => !valdir.length || valdir.includes(s.k)), vill = POTTUR.filter((s) => a[s.q] === 0), kann = POTTUR.filter((s) => a[s.q] === 1).length
      blad = <><h2>Stóra prófið</h2><p className="meginmal">{POTTUR.length} spurningar úr öllum köflum. Veldu kafla hér fyrir neðan eða taktu allt.</p>
        <div className="takkar">{[10, 20, 40].map((n) => <button key={n} type="button" aria-pressed={fj === n} onClick={() => setFj(n)}>{n}</button>)}<button type="button" className="adal" onClick={() => setP(stokka(M).slice(0, fj))}>Byrja</button></div>
        {[false, true].map((stod) => { const K = PKAFLAR.filter((k) => erStod(k) === stod), oll = K.every((k) => valdir.includes(k)), hinir = valdir.filter((k) => !K.includes(k)); return <div key={+stod}><div className="hopurval"><h3 className="glosuhopur">{stod ? 'Stoðkerfi' : 'Líffæri'}</h3><button type="button" aria-pressed={oll} onClick={() => setValdir(oll ? hinir : [...hinir, ...K])}>Velja alla</button></div>
        <div className="kaflaval">{K.map((k) => { const S = POTTUR.filter((s) => s.k === k), n = S.filter((s) => a[s.q] === 1).length; return <button key={k} type="button" aria-pressed={valdir.includes(k)} onClick={() => setValdir(valdir.includes(k) ? valdir.filter((x) => x !== k) : [...valdir, k])}><span>{nafnKafla(k)}</span><i><u style={{ width: `${(n / S.length) * 100}%` }} /></i></button> })}</div></div> })}
        <p className="smatt">Þú hefur svarað {kann} af {POTTUR.length} rétt. Stikan sýnir hvern kafla.</p>{vill.length > 0 && <div className="takkar"><button type="button" onClick={() => setP(stokka(vill).slice(0, 40))}>Æfa villurnar ({vill.length})</button></div>}</>
    }
  } else if (ham === 'spjold') {
    svid = <Kroppur valid={null} nofn={false} />
    blad = <Spjold />
  } else if (ham === 'glosur') {
    lyk += `${gk ?? ''}${!!gp}`; svid = gk && erStod(gk) ? <Stodmynd kafli={gk} synt /> : <Kroppur valid={gk ? LIFKAFLA[gk] ?? null : null} nofn={false} />
    blad = gp ? <><p className="undirtitill">{nafnKafla(gk!)}</p><Prof spurningar={gp} onStada={(i, sv, rett) => { if (sv) skraSvar(gp[i].q, rett) }} /><div className="takkar"><button type="button" onClick={() => setGp(null)}>Aftur í glósurnar</button></div></>
      : <Namsglosur k={gk} onK={setGk} onProf={(k) => setGp(stokka(POTTUR.filter((s) => s.k === k)).slice(0, 12))} />
  } else if (ham === 'par') {
    const p = POR[pi]; const STOD = POR.length - POR_STOD.length, stod = pi >= STOD, fyrst = stod ? STOD : 0; nidri = strengur(POR.slice(fyrst, stod ? POR.length : STOD).map((x) => x.n), pi - fyrst, (n) => { setPi(n + fyrst); setG(null) }); lyk += pi
    const buid = G && G.n >= G.r.length, s = G && !buid ? G.r[G.n] : null
    svid = <Strigi horn={PARH} hlidrun={MJO ? 0 : 0.11} min={5} max={30} ljomi={0.45} lysing={`${p.a} til vinstri og ${p.b.toLowerCase()} til hægri`}><Suspense fallback={null}><PorSena key={p.id} id={p.id} a={p.a} b={p.b} svar={s && G!.svar !== null ? s[2] : null} fjoldi={G?.f ?? [0, 0]} leikur={!!G && !buid} nr={G ? G.n * 2 + (G.svar === null ? 0 : 1) : 0} /></Suspense></Strigi>
    if (G) {
      lyk += `g${G.n}`
      blad = s ? <><p className="talning">{G.n + 1} / {G.r.length}, {G.rett} rétt</p><p className="undirtitill">{s[0]}</p><h2>{s[1]}</h2><div className="valkostir">{[p.a, p.b].map((x, i) => <button key={x} type="button" className={G.svar === null ? '' : i === s[2] ? 'svar-rett' : i === G.svar ? 'svar-rangt' : 'dauft'} onClick={() => { if (G.svar !== null) return; const r = i === s[2], f: [number, number] = [...G.f]; if (r) f[i]++; setG({ ...G, svar: i as 0 | 1, rett: G.rett + (r ? 1 : 0), f }) }}>{x}</button>)}</div>{G.svar !== null && <p className={`domur ${G.svar === s[2] ? 'rett' : 'rangt'}`}>{G.svar === s[2] ? 'Rétt' : `Nei, þetta á við: ${s[2] ? p.b : p.a}`}</p>}<div className="takkar">{G.svar !== null && G.svar !== s[2] && <button type="button" className="adal" onClick={() => setG({ ...G, n: G.n + 1, svar: null })}>Næsta</button>}<button type="button" onClick={() => setG(null)}>Hætta</button></div></>
        : <><h2>{G.rett} af {G.r.length} rétt</h2><p className="meginmal">{G.rett === G.r.length ? 'Þú kannt muninn.' : p.ath}</p><div className="takkar">{pi < POR.length - 1 && <button type="button" className="adal" onClick={() => { setPi(pi + 1); setG(null) }}>Næsta par</button>}<button type="button" onClick={() => setG(null)}>Skoða töfluna</button></div></>
    } else blad = <><div className="porhopar">{['Líffæri', 'Stoðkerfi'].map((x, i) => <button key={x} type="button" aria-pressed={stod === !!i} onClick={() => setPi(i ? STOD : 0)}>{x}</button>)}</div><h2>{p.a} og {/^(Golgi|Gerð)/.test(p.b) ? p.b : p.b.toLowerCase()}</h2><p className="meginmal">{p.ath} <H b={p.bls} /></p><div className="takkar"><button type="button" className="adal" onClick={() => setG({ r: stokka(p.r.flatMap(([h, x, y]): [string, string, 0 | 1][] => [[h, x, 0], [h, y, 1]])), n: 0, svar: null, rett: 0, f: [0, 0] })}>Flokkaðu</button></div><table className="partafla"><thead><tr><th /><th>{p.a}</th><th>{p.b}</th></tr></thead><tbody>{p.r.map(([h, x, y]) => <tr key={h}><th>{h}</th><td>{x}</td><td>{y}</td></tr>)}</tbody></table></>
  } else if (ham === 'tolur') {
    const E = [...new Set(TOLUR.map((t) => t.efni))], t = Tl && Tl.n < Tl.r.length ? Tl.r[Tl.n] : null, v = TOLUR.find((x) => x.id === ta)
    svid = (t?.efni ?? v?.efni ?? (Tl ? '' : efni)) === 'Stoðkerfi' ? <Suspense fallback={null}><Beinin valid={(t ?? v)?.l ?? ''} /></Suspense> : <Kroppur valid={t ? t.l : v?.l ?? null} nofn={!!t || !!v} />
    if (Tl) {
      lyk += `t${Tl.n}${Tl.synt}`
      const st = t ? stigFyrir(t, Tl.u) : 0
      blad = t ? <><p className="talning">{Tl.n + 1} / {Tl.r.length}, {Tl.stig} stig</p><h2>{t.q}</h2><p className="gisk">{rita(fraStad(t, Tl.u), t.ein)}</p>
        <div className="giskstika"><input type="range" min={0} max={1} step={0.001} value={Tl.u} disabled={Tl.synt} onChange={(e) => setTl({ ...Tl, u: +e.target.value })} aria-label="Gisk" />{Tl.synt && <i style={{ left: `${tilStadar(t, t.v) * 100}%` }} />}</div>
        {Tl.synt && <><p className={`domur ${st > 1 ? 'rett' : 'rangt'}`}>{t.svar}. {DOMUR[st]}, {st} stig</p><p className="meginmal">{t.x} <H b={t.b} r={t.r} /></p></>}
        <div className="takkar">{Tl.synt ? <button type="button" className="adal" onClick={() => setTl({ ...Tl, n: Tl.n + 1, u: 0.5, synt: false })}>Næsta</button> : <button type="button" className="adal" onClick={() => setTl({ ...Tl, synt: true, stig: Tl.stig + st })}>Giska</button>}<button type="button" onClick={() => setTl(null)}>Hætta</button></div></>
        : <><h2>{Tl.stig} af {Tl.r.length * 3} stigum</h2><p className="meginmal">{Tl.stig > Tl.r.length * 2 ? 'Þú hefur góða tilfinningu fyrir stærðunum.' : 'Farðu yfir listann og reyndu aftur.'}</p><div className="takkar"><button type="button" className="adal" onClick={() => setTl({ r: stokka(TOLUR).slice(0, 10), n: 0, u: 0.5, synt: false, stig: 0 })}>Aftur</button><button type="button" onClick={() => setTl(null)}>Sjá tölurnar</button></div></>
    } else {
      nidri = strengur(E, E.indexOf(efni), (n) => { setEfni(E[n]); setTa(null) }); lyk += efni
      blad = <><h2>Tölur til að muna</h2><div className="takkar"><button type="button" className="adal" onClick={() => { setTa(null); setTl({ r: stokka(TOLUR).slice(0, 10), n: 0, u: 0.5, synt: false, stig: 0 }) }}>Giskaðu á 10 tölur</button></div>
        <div className="talnalisti">{TOLUR.filter((x) => x.efni === efni).map((x) => <button key={x.id} type="button" aria-pressed={ta === x.id} onClick={() => setTa(ta === x.id ? null : x.id)}><b>{x.svar}</b><span>{x.q.replace(/\?$/, '')}</span>{ta === x.id && <em>{x.x} Bls. {x.b}.</em>}</button>)}</div></>
    }
  } else if (ham === 'ord') {
    const o = ORD.find((x) => x.i === ord), q = leit.trim().toLowerCase(), listi = ORD.filter((x) => !q || `${x.i} ${x.e} ${x.x}`.toLowerCase().includes(q)).sort((x, y) => stafrof(x.i, y.i))
    svid = <Kroppur valid={op ? null : o?.l ?? null} />
    if (op) { lyk += 'p'; blad = <><Prof spurningar={op} /><div className="takkar"><button type="button" onClick={() => setOp(null)}>Hætta</button></div></> }
    else blad = <><h2>Orðasafn</h2><div className="ordaleit"><input type="search" value={leit} onChange={(e) => { setLeit(e.target.value); setOrd(null) }} placeholder="Leita á íslensku eða ensku" aria-label="Leita í orðasafni" /></div>
      <div className="talnalisti ord">{listi.map((x) => <button key={x.i} type="button" aria-pressed={ord === x.i} onClick={() => setOrd(ord === x.i ? null : x.i)}><b>{x.i}</b><span>{x.e}</span>{ord === x.i && <em>{x.x} Bls. {x.b}.</em>}</button>)}{!listi.length && <Mal className="smatt">Ekkert orð fannst. Prófaðu styttri leit.</Mal>}</div>
      <div className="takkar"><button type="button" className="adal" onClick={() => { const R = stokka(ORD); setOp(R.slice(0, 12).map((x, i): Spurn => { const an = stokka(ORD.filter((y) => y !== x)).slice(0, 3); return i % 2 ? { q: `Hvað er ${x.i.toLowerCase() === 'sími' ? 'sími í taugafrumu' : x.i.toLowerCase()} á ensku?`, o: [x.e, ...an.map((y) => y.e)], x: x.x, b: x.b } : { q: x.x, o: [x.i, ...an.map((y) => y.i)], x: `Á ensku: ${x.e}.`, b: x.b } })) }}>Prófa orðin</button>{o && <button type="button" onClick={() => { location.hash = `/${o.k}` }}>Opna: {nafnKafla(o.k)}</button>}</div></>
  } else {
    const h = val?.t === 'h' ? finna(val.id) : null, k = val?.t === 'k' ? KIRTLAR.find((x) => x.id === val.id) : null, m = val?.t === 'm' ? MARK[val.id as Mark] : null, T = THEMU.find((x) => x.id === th)!
    nidri = hp ? null : strengur(THEMU.map((x) => x.n), THEMU.indexOf(T), (n) => { setTh(THEMU[n].id); setVal(null) }); lyk += th + (val?.id ?? '') + !!hp
    svid = hp ? <Kroppur valid={null} nofn={false} /> : <Kort thema={th} val={val} onVal={setVal} />
    blad = hp ? <><Prof spurningar={hp} /><div className="takkar"><button type="button" onClick={() => setHp(null)}>Hætta</button></div></> : h ? <><h2>{h.h.n}</h2><p className="undirtitill">{h.k.n}</p><Mal>{h.h.gerir} <H b={h.h.b} /></Mal><Mal className="smatt">Losnar þegar: {h.h.kveikja}</Mal><div className="takkar"><button type="button" onClick={() => { location.hash = '/kirtlar' }}>Sjá það að verki</button></div></>
      : k ? <><h2>{k.n}</h2><Mal>{k.hvar} <H b={k.b} /></Mal></> : m ? <><h2>{m.n}</h2><Mal>{T.h.map(finna).filter((x) => x.h.mark.includes(val!.id as Mark)).map((x) => `${x.h.n}: ${x.h.gerir}`).join(' ')}</Mal></>
      : <><h2>Hormónakortið</h2><Mal>Veldu kirtil, hormón eða marklíffæri. Þræðirnir sýna hvaðan hormónið kemur og hvert það fer.</Mal><div className="takkar"><button type="button" className="adal" onClick={() => setHp(stokka(hormonaspurn()).slice(0, 12))}>Pörunarpróf</button></div></>
  }
  return <Leiksvid titill="Upprifjun" heim={heim} ham={ham} hamir={HAMIR} onHam={(h) => { location.hash = `/upprifjun/${h}` }} lykill={lyk} blad={blad} nidri={nidri}><Suspense fallback={null}>{svid}</Suspense></Leiksvid>
}
