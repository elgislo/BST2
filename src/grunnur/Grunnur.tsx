import { Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Faeding, FAE, faeSkref, HRID, hrid, nullaFae } from '../aexlun/Medganga'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Takkar } from '../lifur/efni'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { ALDUR, ATTASPURN, FJORIR, GILDI, HEILD, HOL, HOLLEIKUR, ISL, LIFMERKI, NIU, POR, SNID, SNIDLEIKUR, SPURN, STIG, STODUR, SVAEDI, type Hol } from './gogn'
import { AttaSena, HeildSena, heiti, HolSena, nullaSam, OldrunSena, SAM, SamvaegiSena, StigSena, SvaediSena, VIDMID, type Kerfi } from './Senur'
import { LAG, PLON, Snidsena, type Plan } from './Snid'

type Ham = 'heild' | 'stig' | 'attir' | 'svaedi' | 'snid' | 'hol' | 'samv' | 'old' | 'prof'
const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
const HORN: Record<string, Horn> = {
  stig: { fra: [1, 1, 19], a: [-0.6, 0, 0] }, heill: { fra: [2, -0.2, 36], a: [-1.1, -1.9, 0] }, liggur: { fra: [6, 11, 28], a: [-1, 0, 0] },
  framan: { fra: [1.5, 3.4, 20], a: [-0.6, 2.4, 0] }, hlid: { fra: [-13.6, 5.6, 4.4], a: [0, 4.6, -0.5] }, brjost: { fra: [0.8, 4.2, 15.5], a: [-0.4, 3.6, 0] }, hond: { fra: [-3, 0.6, 25], a: [-2, -1.6, 0] },
  hol: { fra: [4, 4.4, 23], a: [-0.7, 3.2, 0] }, kupuhol: { fra: [5, 8, 11], a: [-0.3, 6.8, 0] }, maenugong: { fra: [-11, 5, 17], a: [-0.4, 3.6, 0] }, brjosthol: { fra: [2.4, 4.8, 13], a: [-0.4, 3.9, 0] }, kvidarhol: { fra: [2, 2.4, 14], a: [-0.4, 1.4, 0] }, grindarhol: { fra: [2, 1.4, 12], a: [-0.3, 0, 0] }, net: { fra: [0.4, 1.4, 14.5], a: [-0.4, 0.9, 0] },
  hiti: { fra: [1, 1.4, 27], a: [-0.8, 0.6, 0] }, bth: { fra: [1, 5.4, 16.5], a: [-0.5, 4.9, 0] }, faed: { fra: [2.2, 1, 20], a: [1, -0.25, 0] }, old: { fra: [1.4, 1.6, 27], a: [-0.8, 0.8, 0] },
}
if (MJO) for (const k in HORN) { const { fra, a } = HORN[k], d = k === 'hlid' ? 0 : a[0]; HORN[k] = { a: [a[0] - d, a[1] - 0.6, a[2]], fra: [fra[0] - d * 0.5, fra[1] - 0.4, fra[2]] } }
if (MJO) HORN.faed = { fra: [2.4, 0.4, 27], a: [1.6, -2.4, 0] }
/** Myndavélin fylgir sniðinu og horfir beint á skurðflötinn. */
function snidhorn(p: Plan, c: number, nedan: boolean): Horn {
  const y = 3.1, k = MJO ? -0.6 : 0
  if (p === 'sag') return { fra: [c + 17.5, y + 1.6, 5.5], a: [c, y + k, MJO ? 0 : 0.5] }
  if (p === 'fro') return { fra: [3, y + 1.6, c + 18.5], a: [MJO ? 0 : -0.6, y + k, c] }
  if (p === 'obl') return { fra: [6.5, 12.5, 10.5], a: [MJO ? 0 : -0.5, c + 0.2, 0] }
  const d = c < -1.6 ? 9 : c > 5.7 ? 8 : 11.5
  return nedan ? { fra: [0, c - d, d * 0.32], a: [MJO ? 0 : -0.35, c, 0] } : { fra: [0.6, c + d * 0.78, d * 0.72], a: [MJO ? 0 : -0.35, c, 0] }
}
const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])
const PLONN: Record<Plan, string> = { sag: 'Sagittal', fro: 'Frontal', tra: 'Transverse', obl: 'Oblique' }

/** Línurit sem teiknast um leið og hermunin gengur. */
function Ferill({ k }: { k: Kerfi }) {
  const p = useRef<SVGPathElement>(null), c = useRef<SVGCircleElement>(null), t = useRef<HTMLElement>(null), W = VIDMID[k], Y = (x: number) => 92 - ((x - W.as[0]) / (W.as[1] - W.as[0])) * 84
  useEffect(() => { let id = 0; const f = () => { const s = SAM.saga, n = s.length; if (n && p.current && c.current) { p.current.setAttribute('d', s.map((x, i) => `${i ? 'L' : 'M'}${(6 + i * 1.64).toFixed(1)},${Y(x).toFixed(1)}`).join('')); c.current.setAttribute('cx', String(6 + (n - 1) * 1.64)); c.current.setAttribute('cy', String(Y(s[n - 1]))); if (t.current) t.current.textContent = `${k === 'hiti' ? s[n - 1].toFixed(1).replace('.', ',') : Math.round(s[n - 1])} ${W.ein}` } id = requestAnimationFrame(f) }; f(); return () => cancelAnimationFrame(id) }, [k])
  return <><div className="maelar"><div><span>{k === 'hiti' ? 'Líkamshiti' : 'Slagbilsþrýstingur'}</span><b ref={t} /></div></div><svg viewBox="0 0 330 100" className="ferilgraf" role="img" aria-label="Gildið yfir tíma, skyggða bandið er eðlilegt bil"><rect x="6" width="318" y={Y(W.bil[1])} height={Y(W.bil[0]) - Y(W.bil[1])} fill="#7fe0a0" opacity="0.2" /><path className="as" d="M6 92H324" /><path ref={p} fill="none" stroke="#ffd45a" strokeWidth="3" strokeLinejoin="round" /><circle ref={c} r="4.5" fill="#fff" /><text x="322" y={Y(W.bil[1]) - 4} textAnchor="end" style={{ fill: '#7fe0a0' }}>Eðlilegt bil</text></svg></>
}
const Maelir = ({ n, g, c, t }: { n: string; g: number; c: string; t?: string }) => <div><span>{n}</span><b>{t}</b><i><u style={{ width: `${Math.round(Math.min(1, g) * 100)}%`, background: c }} /></i></div>
const pros = (x: number) => `${Math.round(x * 100)}%`

export default function Grunnur({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('heild'), [i, setI] = useState(0), [j, setJ] = useState(0), [sja, setSja] = useState(!MJO)
  const [hl, setHl] = useState<string | null>(null), [lif, setLif] = useState<number | null>(null), [stada, setStada] = useState<'stand' | 'supine' | 'prone' | null>(null)
  const [sv, setSv] = useState<string | null>(null), [aftan, setAftan] = useState(false), leikur = useNafnaleikur(SVAEDI, { fjoldi: 10, lokatexti: 'Spurningar' })
  const [c, setC] = useState(PLON.sag.u), [nedan, setNedan] = useState(false), [lag, setLag] = useState<string | null>(null)
  const [hol, setHol] = useState<Hol | null>(null), [net, setNet] = useState<0 | 4 | 9>(0), [reitur, setReitur] = useState<number | null>(null), [ireit, setIreit] = useState<string[]>([])
  const [rofin, setRofin] = useState(false), [alag, setAlag] = useState(0), [aldur, setAldur] = useState(10), [, tikk] = useState(0)
  /** Leikirnir þrír deila einni stöðu: röð, númer, svar og stig. */
  const [L, setL] = useState<{ t: 'att' | 'snid' | 'hol'; r: number[]; n: number; s: string | null; st: number } | null>(null)
  const byrja = (t: 'att' | 'snid' | 'hol', m: number, f = 8) => setL({ t, r: stokka(Array.from({ length: m }, (_, k) => k)).slice(0, f), n: 0, s: null, st: 0 })
  const fara = (n: number) => { setI(n); setJ(0); setHl(null); setLif(null); setStada(null); setSv(null); setLag(null); setHol(null); setNet(0); setReitur(null); setL(null); leikur.haetta(); setRofin(false); setAlag(0); if (ham === 'snid') setC(PLON[SNID[n].id].u); if (ham === 'samv') { nullaSam(n === 1 ? 'bth' : 'hiti'); nullaFae() } if (ham === 'old') setAldur(ALDUR[n].a) }
  const skipta = (h: Ham) => { fara(0); setHam(h); setC(PLON.sag.u); nullaSam('hiti'); nullaFae(); setAldur(10) }
  useEffect(() => { SAM.rofin = rofin; SAM.d = alag }, [rofin, alag])
  useEffect(() => { if (ham !== 'samv' || i !== 2) return; const id = setInterval(() => tikk((x) => x + 1), 120); return () => clearInterval(id) }, [ham, i])
  const strengur = (s: string[], nu = i, f = fara) => <ol className="leidarkort">{s.map((x, n) => <li key={x} className={n < nu ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === nu} onClick={() => f(n)}>{x}</button></li>)}</ol>
  const nafnTakki = <button type="button" aria-pressed={sja} onClick={() => setSja(!sja)}>Sýna nöfn</button>
  const lok = (texti: string, aftur: () => void) => <><h2>{L!.st} af {L!.r.length} rétt</h2><Mal>{L!.st === L!.r.length ? 'Allt rétt.' : texti}</Mal><div className="takkar"><button type="button" className="adal" onClick={aftur}>Aftur</button><button type="button" onClick={() => setL(null)}>Hætta</button></div></>
  const nr = () => <p className="talning">{L!.n + 1} / {L!.r.length}, {L!.st} rétt</p>, naest = <button type="button" className="adal" onClick={() => setL({ ...L!, n: L!.n + 1, s: null })}>Næsta</button>
  const q = L && L.r[L.n] !== undefined ? L.r[L.n] : null
  const kostir = useMemo(() => (q === null ? [] : L!.t === 'att' ? stokka(ATTASPURN[q].o) : L!.t === 'snid' ? ['sag', 'fro', 'tra'] : []), [q, L?.t])
  const sh = useMemo(() => { const p = L?.t === 'snid' && q !== null ? SNIDLEIKUR[q] : null; return snidhorn(p ? p.p : (SNID[i]?.id ?? 'sag'), p ? p.c : c, !p && nedan) }, [i, Math.round(c * 8), nedan, q, L?.t])

  let blad: ReactNode, sena: ReactNode, nidri: ReactNode = null, horn = HORN.framan, lyk = `${ham}${i}`, sk: string = ham
  /** Leikirnir eru allir í „Prófa mig“ en nota senurnar úr efnisflipunum. */
  const h0: Ham = ham !== 'prof' ? ham : L ? ({ att: 'attir', snid: 'snid', hol: 'hol' } as const)[L.t] : leikur.virkt ? 'svaedi' : 'prof'
  if (h0 === 'heild') {
    const s = HEILD.find((x) => x.id === hl); horn = HORN.heill; lyk += hl ?? ''; sena = <HeildSena valid={hl} onVelja={(x) => setHl(hl === x ? null : x)} />
    blad = <><h2>{s ? s.n : 'Líkaminn'}</h2>{s ? <><p className="latina">{s.la}</p><Mal>{s.x} <H b={s.b} /></Mal></> : <><Mal>Líkaminn er um 36 billjónir frumna hjá 70 kg karli og um 28 billjónir hjá 60 kg konu. Þær lifa allar í sama vökvanum, utanfrumuvökvanum. Þær lifa aðeins ef súrefni, næring og salt í honum haldast næstum óbreytt. <H b="Gu 3, 4" r={['hatton23']} /></Mal><Mal>Að því vinna líffærin saman og það heitir samvægi. Bregðist eitt þeirra líða allar frumurnar fyrir það. <H b="Gu 4, 9" /></Mal></>}
      {MJO ? <Takkar merki="Líffæri" kostir={[['allt', 'Allt'], ...HEILD.map((x): [string, string] => [x.id, x.id === 'magi' ? 'Melting' : x.n])]} gildi={hl ?? 'allt'} velja={(x) => setHl(x === 'allt' ? null : x)} /> : s && <div className="takkar"><button type="button" onClick={() => setHl(null)}>Allur líkaminn</button></div>}
      {!s && <Mal className="smatt">Smelltu á líffæri til að sjá hvað það leggur til. Í næstu flipum er hvernig líkaminn er byggður upp og orðin sem lýsa honum.</Mal>}</>
  } else if (h0 === 'stig') {
    const s = STIG[i]; nidri = strengur(STIG.map((x) => x.n)); horn = HORN.stig; lyk += lif ?? ''; sena = <StigSena stig={i} />
    blad = <><h2>{s.n}</h2><p className="undirtitill">{s.h}</p><Mal>{s.x} <H b={s.b} /></Mal><Mal className="smatt">Á myndinni: {s.l}</Mal>
      <div className="takkar">{i < 5 ? <button type="button" className="adal" onClick={() => setI(i + 1)}>Þysja út</button> : <button type="button" className="adal" onClick={() => setI(0)}>Aftur inn í efnið</button>}</div>
      {i === 5 && <div className="kirtlaval"><h3>Einkenni lífs</h3><div>{LIFMERKI.map(([a], n) => <button key={a} type="button" aria-pressed={lif === n} onClick={() => setLif(lif === n ? null : n)}>{a}</button>)}</div>{lif !== null && <Mal className="smatt">{LIFMERKI[lif][1]} <H b="6" /></Mal>}</div>}</>
  } else if (h0 === 'attir') {
    if (!L) nidri = strengur(['Staðan', ...POR.map((x) => x.n)])
    if (L) {
      const s = q === null ? null : ATTASPURN[q]; sk = 'att'; lyk = `al${L.n}${L.s}`
      if (!s) { blad = lok('Farðu yfir áttirnar og reyndu aftur.', () => byrja('att', ATTASPURN.length)); sena = <AttaSena par={0} a={null} b={null} stada="stand" /> }
      else {
        horn = HORN[POR[s.par].horn]; sena = <AttaSena par={s.par} a={s.a} b={s.b} spurt={!L.s} stada="stand" />
        blad = <>{nr()}<h2>{s.q}</h2><div className="valkostir">{kostir.map((x) => <button key={x} type="button" className={L.s ? (x === s.o[0] ? 'svar-rett' : x === L.s ? 'svar-rangt' : 'dauft') : ''} onClick={() => { if (!L.s) setL({ ...L, s: x, st: L.st + (x === s.o[0] ? 1 : 0) }) }}>{x}</button>)}</div>{L.s && <><p className={`domur ${L.s === s.o[0] ? 'rett' : 'rangt'}`}>{L.s === s.o[0] ? 'Rétt' : 'Ekki rétt'}</p><Mal>{s.x}</Mal></>}<div className="takkar">{L.s && naest}<button type="button" onClick={() => setL(null)}>Hætta</button></div></>
      }
    } else if (i === 0) {
      const s = STODUR.find((x) => x.id === (stada ?? 'stand'))!; lyk += s.id; horn = s.id === 'stand' ? HORN.heill : HORN.liggur; sk = 'att'
      sena = <AttaSena par={-1} a={null} b={null} stada={s.id} />
      blad = <><h2>{s.n}{s.id === 'stand' ? ' staða' : ''}</h2><p className="undirtitill">{s.h}</p><Mal>{s.x} <H b={s.id === 'stand' ? 'Gr 3' : 'Gr 10; 10'} /></Mal>{s.id === 'stand' && <Mal className="smatt">Úlnliðurinn er distalt við olnbogann, líka þegar höndin er yfir höfði. Þess vegna er alltaf miðað við sömu stöðuna.</Mal>}<div className="takkar">{STODUR.map((x) => <button key={x.id} type="button" aria-pressed={x.id === s.id} onClick={() => setStada(x.id)}>{x.n}</button>)}</div></>
    } else {
      const P = POR[i - 1], d = P.d[j]; horn = HORN[P.horn]; lyk += j; sk = 'att'; sena = <AttaSena par={i - 1} a={d.a} b={d.b} stada="stand" />
      blad = <><h2>{P.a} og {P.b.toLowerCase()}</h2><Mal>{P.x} <H b={P.bb} /></Mal><p className="domur rett">{d.x}</p><div className="takkar">{P.d.map((x, n) => <button key={x.x} type="button" aria-pressed={n === j} onClick={() => setJ(n)}>{heiti(x.a)}</button>)}</div></>
    }
  } else if (h0 === 'svaedi') {
    horn = HORN.heill; const s = SVAEDI.find((x) => x.id === sv); lyk += leikur.lykill || (sv ?? ''); const lyst = leikur.virkt ? leikur.lyst : sv
    sena = <SvaediSena valid={lyst} aftan={leikur.virkt ? leikur.nu === 'dorsum' : aftan} minna={MJO} nofn={leikur.virkt ? (leikur.nofn && leikur.nu ? [leikur.nu] : []) : sv ? [sv] : sja ? SVAEDI.map((x) => x.id).filter((x) => (x === 'dorsum') === aftan || (aftan && ['brachium', 'femur', 'crus', 'caput'].includes(x))) : []} onVelja={(id) => { if (leikur.virkt) leikur.smella(id); else setSv(sv === id ? null : id) }} />
    blad = leikur.virkt ? leikur.blad : <><h2>{s ? s.n : 'Svæði líkamans'}</h2><p className="undirtitill">{s ? ISL[s.id] : 'Latnesku heitin'}</p><Mal>{s ? s.x : 'Smelltu á líkamann. Möndulhlutinn er höfuð, háls og bolur. Viðhengihlutinn er efri og neðri útlimir.'} <H b={s?.b ?? '10, 11'} /></Mal><div className="takkar"><button type="button" aria-pressed={aftan} onClick={() => setAftan(!aftan)}>Snúa við</button>{nafnTakki}</div></>
  } else if (h0 === 'snid') {
    horn = sh
    if (L) {
      const s = q === null ? null : SNIDLEIKUR[q]; lyk = `sl${L.n}${L.s}`
      sena = <Snidsena plan={s?.p ?? 'sag'} c={s?.c ?? 0} nedan={false} nofn={!!L.s || !s} leynt={!!s && !L.s} valid={null} onVelja={() => {}} />
      blad = !s ? lok('Skoðaðu hvert snið með sleðanum og reyndu aftur.', () => byrja('snid', SNIDLEIKUR.length)) : <>{nr()}<h2>Hvaða snið er þetta?</h2><div className="valkostir">{(kostir as Plan[]).map((x) => <button key={x} type="button" className={L.s ? (x === s.p ? 'svar-rett' : x === L.s ? 'svar-rangt' : 'dauft') : ''} onClick={() => { if (!L.s) setL({ ...L, s: x, st: L.st + (x === s.p ? 1 : 0) }) }}>{PLONN[x]}</button>)}</div>{L.s && <><p className={`domur ${L.s === s.p ? 'rett' : 'rangt'}`}>{L.s === s.p ? 'Rétt' : 'Ekki rétt'}</p><Mal>{PLONN[s.p]} snið {s.hvar}. <H b="Gr 4" /></Mal></>}<div className="takkar">{L.s && naest}<button type="button" onClick={() => setL(null)}>Hætta</button></div></>
    } else {
      const S = SNID[i], P = PLON[S.id], l = LAG.find((x) => x.id === lag); nidri = strengur(SNID.map((x) => x.n)); lyk += lag ?? ''
      sena = <Snidsena plan={S.id} c={c} nedan={nedan && S.id === 'tra'} nofn={sja} leynt={false} valid={lag} onVelja={(x) => setLag(lag === x ? null : x)} />
      blad = <><h2>{S.n}</h2><p className="undirtitill">{S.h}</p><Mal>{S.x} <H b={S.id === 'obl' ? '12' : 'Gr 3, 4'} /></Mal>
        <label className="styrkur"><span>Færa sniðið</span><input type="range" min={P.a} max={P.b} step={0.01} value={c} onChange={(e) => { setC(+e.target.value) }} aria-label="Staða sniðsins" /></label>
        {S.st.length > 0 && <div className="takkar">{S.st.map(([n, v]) => <button key={n} type="button" aria-pressed={Math.abs(c - v) < 0.02} onClick={() => setC(v)}>{n}</button>)}</div>}{l && <p className="domur rett">{l.n}</p>}
        <div className="takkar">{S.id === 'tra' && <button type="button" aria-pressed={nedan} onClick={() => setNedan(!nedan)}>Neðan frá</button>}{nafnTakki}</div></>
    }
  } else if (h0 === 'hol') {
    const h = HOL.find((x) => x.id === hol); lyk += `${hol}${net}${reitur}${L?.n}${L?.s}`; const s = L && q !== null ? HOLLEIKUR[q] : null
    horn = net ? HORN.net : L ? HORN.hol : h ? HORN[h.id] ?? HORN.brjosthol : HORN.hol
    sena = <HolSena valid={L ? (L.s && s ? s.r[0] : null) : hol} onVelja={(x) => { if (L) { if (s && !L.s) setL({ ...L, s: x, st: L.st + (s.r.includes(x) ? 1 : 0) }) } else setHol(x) }} nofn={L ? !!L.s || MJO : sja || !!hol} leit={s?.l ?? null} net={net} reitur={reitur} onReitur={(n) => setReitur(reitur === n ? null : n)} onReikna={setIreit} />
    if (L) blad = !s ? lok('Skoðaðu holin eitt af öðru og reyndu aftur.', () => byrja('hol', HOLLEIKUR.length)) : <>{nr()}<h2>{s.n}. Í hvaða holi?</h2><Mal className="smatt">Smelltu á holið á myndinni eða veldu hér.</Mal><div className="valkostir">{(['kupuhol', 'maenugong', 'brjosthol', 'kvidarhol', 'grindarhol'] as Hol[]).map((x) => <button key={x} type="button" className={L.s ? (s.r.includes(x) ? 'svar-rett' : x === L.s ? 'svar-rangt' : 'dauft') : ''} onClick={() => { if (!L.s) setL({ ...L, s: x, st: L.st + (s.r.includes(x) ? 1 : 0) }) }}>{HOL.find((y) => y.id === x)!.n}</button>)}</div>{L.s && <Mal>{s.x} <H b="Gr 128, 277, 429" /></Mal>}<div className="takkar">{L.s && naest}<button type="button" onClick={() => setL(null)}>Hætta</button></div></>
    else if (net) {
      const N = net === 4 ? FJORIR : NIU, r = reitur === null ? null : N[reitur]; nidri = strengur(['Holin', 'Fjórðungar', 'Níu svæði'], net === 4 ? 1 : 2, (n) => { setNet(([0, 4, 9] as const)[n]); setReitur(null) })
      blad = <><h2>{r ? r.n : net === 4 ? 'Fjórðungar kviðar' : 'Níu svæði kviðar'}</h2><p className="undirtitill">{r ? r.h : net === 4 ? 'Notað á spítalanum' : 'Notað í líffærafræði'}</p><Mal>{r ? <>Hér eru meðal annars: {ireit.slice(0, 7).map(heiti).join(', ').toLowerCase()}.</> : net === 4 ? <>Ein lárétt og ein lóðrétt lína skerast í naflanum. Læknar nota fjórðungana til að lýsa hvar líffæri og verkir eru. <H b="Gr 277" /></> : <>Tvær láréttar og tvær lóðréttar línur skipta kviðnum í níu svæði til nákvæmrar staðsetningar. <H b="Gr 278" /></>}</Mal><Mal className="smatt">{r ? 'Listinn er lesinn úr líkaninu á myndinni.' : 'Smelltu á reit. Hægri og vinstri eiga við sjúklinginn.'}</Mal></>
    } else {
      nidri = strengur(['Holin', 'Fjórðungar', 'Níu svæði'], 0, (n) => { setNet(([0, 4, 9] as const)[n]); setHol(null); setReitur(null) })
      blad = <><h2>{h ? h.n : 'Líkamshol'}</h2><p className="undirtitill">{h ? h.h : 'Rými sem hýsa líffærin'}</p><Mal>{h ? h.x : 'Holin verja líffærin, skilja þau að og halda þeim á sínum stað. Smelltu á hol til að sjá hvað er inni í því.'} <H b={h?.b ?? 'Gr 128, 256'} /></Mal><div className="takkar">{HOL.map((x) => <button key={x.id} type="button" aria-pressed={x.id === hol} onClick={() => setHol(hol === x.id ? null : x.id)}>{x.n}</button>)}</div></>
    }
  } else if (h0 === 'samv') {
    nidri = strengur(['Líkamshiti', 'Blóðþrýstingur', 'Fæðing'])
    if (i === 2) {
      const F = FAE, s = faeSkref(); horn = HORN.faed; sk = `f${j}`; sena = <Faeding key={j} />; lyk = `sf${F.stig}`
      blad = <><h2>{F.stig < 4 ? 'Jákvæð afturvirkni' : 'Hringurinn er rofinn'}</h2>{F.stig === 1 ? <><Mal>Hér magnar svarið breytinguna í sömu átt í stað þess að snúa henni við. <H b="Gu 8, 9, 905" /></Mal><Mal sem="ol" className="radir">{['Áreiti: hríð ýtir barninu niður', 'Nemar: tognemar í leghálsi', 'Stjórnstöð: heiladingull losar oxýtósín', 'Svari: legvöðvinn dregst fastar saman'].map((x, n) => <li key={x} className={s === n ? 'nu' : n < s ? 'buid' : ''}>{x}</li>)}</Mal></> : <Mal>{F.stig < 4 ? 'Hríðirnar styrkjast þar til barnið fæðist.' : 'Barnið er fætt og ekkert togar lengur í leghálsinn. Oxýtósínlosunin hættir — jákvæð afturvirkni þarf alltaf utanaðkomandi lok til að hringurinn rofni.'} <H b="Gu 8, 9, 905" /></Mal>}
        <div className="takkar">{F.stig < 4 ? <button type="button" className="adal" disabled={F.t < HRID} onClick={() => hrid()}>{F.n ? 'Næsta hríð' : 'Fyrsta hríð'}</button> : <button type="button" className="adal" onClick={() => { nullaFae(); setJ(j + 1) }}>Aftur frá byrjun</button>}</div><div className="maelar blodmaelir"><Maelir n="Tog á leghálsi" g={F.stig === 4 ? 0 : F.utv} c="#ffc45a" /><Maelir n="Oxýtósín" g={F.stig === 4 ? 0.12 : F.oxy} c="#5ab0ff" /></div></>
    } else {
      const k: Kerfi = i ? 'bth' : 'hiti'; horn = HORN[k]; sk = k; sena = <SamvaegiSena k={k} />; lyk += `${alag}${rofin}`
      const x = rofin ? (alag && k === 'hiti' ? (alag > 0 ? 'Þá kælir ekkert líkamann. Yfir um 40,6 °C er hætta á hitaslagi. Þá skemmast frumur, einkum í heilanum, og fólk getur misst meðvitund.' : 'Þá hitar ekkert líkamann. Undir um 29 °C ræður undirstúkan ekki lengur við hitann og við um 25 °C getur hjartað stöðvast.') : alag ? 'Þá snýr ekkert breytingunni við og gildið rekur af stað.' : 'Þá svarar líkaminn ekki breytingum. Prófaðu að raska jafnvæginu.') : k === 'hiti' ? (alag > 0 ? 'Kjarnahitinn stígur yfir 37 °C. Undirstúkan sendir boð til svitakirtla og víkkar húðæðar svo varmi losni með uppgufun.' : alag < 0 ? 'Hitinn fellur. Undirstúkan þrengir húðæðar og kveikir á skjálfta í beinagrindarvöðvum til að mynda varma.' : 'Nemar mæla, undirstúkan metur miðað við stillipunktinn (~37 °C) og svarar leiðrétta gegn breytingunni. Prófaðu kulda eða hita.') : alag > 0 ? 'Þrýstingurinn hækkar. Þrýstinemar senda örari boð, heilastofninn hægir á hjartanu og víkkar æðar svo þrýstingurinn fellur.' : alag < 0 ? 'Þrýstingurinn fellur. Heilastofninn herðir á hjartanu og þrengir æðar svo þrýstingurinn rís aftur.' : 'Þrýstinemar í slagæðum fylgjast stöðugt með þrýstingnum og stilla hjarta og æðavídd gegn breytingum. Prófaðu að hækka hann eða lækka.'
      blad = <><h2>{rofin ? 'Hvað ef lykkjan rofnar?' : 'Neikvæð afturvirkni'}</h2><Mal>{x} <H b={k === 'hiti' ? (rofin ? 'Gu 8, 876, 877' : 'Gu 8, 872–874') : 'Gu 8, 205'} /></Mal><Ferill k={k} /><div className="takkar">{(k === 'hiti' ? [[-1, 'Kuldi'], [0, 'Ekkert álag'], [1, 'Hiti']] : [[-1, 'Lækka'], [0, 'Ekkert álag'], [1, 'Hækka']]).map(([v, n]) => <button key={n} type="button" aria-pressed={alag === v} onClick={() => setAlag(v as number)}>{n}</button>)}</div><div className="takkar"><button type="button" className={rofin ? '' : 'adal'} aria-pressed={rofin} onClick={() => setRofin(!rofin)}>{rofin ? 'Tengja aftur' : 'Hvað ef lykkjan rofnar?'}</button></div></>
    }
  } else if (h0 === 'old') {
    let n = 0; ALDUR.forEach((x, k) => { if (aldur >= x.a) n = k }); const s = ALDUR[n]; nidri = strengur(ALDUR.map((x) => `${x.a} ára`), n, (k) => setAldur(ALDUR[k].a)); horn = HORN.old; lyk = `old${n}`
    sena = <OldrunSena aldur={aldur} lysa={s.l} />
    blad = <><h2>{s.n}</h2><Mal>{s.x} <H b={s.b} r={s.r} /></Mal><label className="styrkur"><span>{aldur} ára</span><input type="range" min={10} max={90} step={1} value={aldur} onChange={(e) => setAldur(+e.target.value)} aria-label="Aldur" /></label>
      <div className="maelar blodmaelir"><Maelir n="Vöðvamassi" g={GILDI.vodvar(aldur)} c="#ff7a6a" t={pros(GILDI.vodvar(aldur))} /><Maelir n="Lífsrýmd, mesta rýrnun" g={GILDI.lifsrymd(aldur)} c="#7fd0ff" t={pros(GILDI.lifsrymd(aldur))} /><Maelir n="Blóðflæði um nýru" g={GILDI.nyrnaflaedi(aldur)} c="#ffc45a" t={pros(GILDI.nyrnaflaedi(aldur))} /></div><Mal className="smatt">Nálgun á milli talna í bókinni. <H b="189, 449, 518" /></Mal></>
  } else { blad = <Prof spurningar={SPURN} />; sena = <HolSena valid={null} onVelja={() => {}} nofn={false} net={0} reitur={null} onReitur={() => {}} onReikna={() => {}} />; horn = HORN.hol }
  if (ham === 'prof') blad = <><Takkar merki="Próf" kostir={[['spurn', 'Spurningar'], ['att', 'Áttir'], ['svaedi', 'Svæði'], ['snid', 'Snið'], ['hol', 'Hol']]} gildi={L?.t ?? (leikur.virkt ? 'svaedi' : 'spurn')} velja={(x) => { setL(null); leikur.haetta(); if (x === 'svaedi') leikur.byrja(); else if (x === 'att') byrja('att', ATTASPURN.length); else if (x === 'snid') byrja('snid', SNIDLEIKUR.length); else if (x === 'hol') byrja('hol', HOLLEIKUR.length) }} />{blad}</>
  return (
    <Leiksvid titill="Grunnurinn" heim={heim} ham={ham} hamir={[['heild', 'Líkaminn'], ['stig', 'Stigin'], ['attir', 'Áttir'], ['svaedi', 'Svæði'], ['snid', 'Snið'], ['hol', 'Líkamshol'], ['samv', 'Samvægi'], ['old', 'Öldrun'], ['prof', 'Prófa mig']]} onHam={skipta} lykill={lyk} blad={blad} nidri={nidri}>
      <Strigi horn={horn} hlidrun={0.09} ljomi={0.3} min={3} max={48} lysing="Þrívíddarmynd af líkamanum"><Suspense fallback={null}><group key={sk}>{sena}</group></Suspense></Strigi>
    </Leiksvid>
  )
}
