import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { naestiKafli } from '../heim/kaflar'
import { Kortlisti, Or, useLaust, useSpjald } from '../simi/Skel'
import { Hledsla } from './Hledsla'
import { Undirrod } from './Haus'
import { Kastljos } from './kastljos'
import { LAUST } from './Simi'
import { Stytt } from './stytt'
import { fletta, useSprengja } from './agnastilling'
import { SjalfAgnir } from './Leiksvid'

/** Símaútlit síðna sem eiga ekki sérsmíðuð spjöld. Spjaldið úr tölvunni er lesið og raðað upp á nýtt: takkar efst, svo fyrirsögn og
 *  stuttur texti, allt hitt undir „Meira“. Áfram fer í næsta skref, næstu sýn og loks næstu síðu. Kaflarnir þurfa ekkert að gera.
 *  Hver hluti spjaldsins fær data-r: s stjórntæki, t fyrirsögn, x texti, d dómur, e mynd eða mælir, c umbúðir, m aðeins í Meira, f falið. */
const STJORN = '.styrkur, .sleda, .takkar, .valkostir, .flipar, .hormonaval, .kirtlaval, .s-reitur, button, input, select, label', MYND = '.lifrarmaelar, .maelar, figure, svg, canvas, ul.lykill, .thrystirit', SKREF = '.leidarkort, .skrefalina, .timalina > div', HEILD = '.ofntimi, .gerdatimi, .ut-takkar'
/** Kostir sem eru hver sín staðreynd. Áfram fer í gegnum þá svo enginn verði eftir. */
const GANGA = ':is(' + ['Skref', 'Stig', 'Vandi', 'Ástand', 'Orsök', 'Skaði'].map((m) => `[aria-label='${m}']`).join(', ') + '):not(.leidarkort)'
const FRAM = /^(Áfram|Næsta|Næsta skref|Næsta stig|Næst)$|^(Áfram|Næst): /, BAK = /^(Til baka|Fyrri|Fyrra skref)$/
const ord = (e: Element | null | undefined) => (e?.textContent ?? '').replace(/\s+/g, ' ').trim()
interface Lest { stjorn: HTMLElement[]; myndir: HTMLElement[]; fram: HTMLButtonElement | null; bak: HTMLButtonElement | null; spurn: boolean; texti: boolean; meira: boolean; listi?: boolean }
function lesa(rot: HTMLElement): Lest {
  const u: Lest = { stjorn: [], myndir: [], fram: null, bak: null, spurn: false, texti: false, meira: false }; let t = false
  const merkja = (e: HTMLElement, r: string) => { if (e.dataset.r !== r) e.dataset.r = r }
  const ganga = (r: HTMLElement) => { for (const e of [...r.children] as HTMLElement[]) {
    if (e.matches(SKREF)) merkja(e, 'f')
    else if (e.matches(HEILD)) { merkja(e, 's'); u.stjorn.push(e) }
    else if (e.matches('.heilakafa')) { merkja(e, 'm'); u.meira = true }
    else if (e.matches('h2, h3')) { merkja(e, t ? 'm' : 't'); t = true }
    else if (e.matches('.domur')) merkja(e, 'd')
    else if (e.matches(MYND)) { merkja(e, 'e'); u.myndir.push(e) }
    else if (e.matches('.meginmal, .lagmark') && !e.matches('.smatt') && !u.texti && ord(e)) { merkja(e, 'x'); u.texti = true; if (e.querySelector('[data-stytt]')) u.meira = true }
    else if (e.matches('p, ol, ul, dl, table, details, small, .smatt')) { merkja(e, 'm'); if (!e.matches('.talning')) u.meira = true }
    else if (e.matches(STJORN)) {
      // Takkarnir sem fletta eru teknir út, stóri takkinn neðst sér um þá.
      const T = (e.matches('button') ? [e] : [...e.querySelectorAll('button')]) as HTMLButtonElement[]; let eftir = 0
      for (const b of T) { const o = ord(b), fr = FRAM.test(o), ba = BAK.test(o); if (fr) u.fram = b; if (ba) u.bak = b; b.toggleAttribute('data-flett', fr || ba); if (!fr && !ba) eftir++ }
      if (e.matches('.valkostir:not(.i-rod)')) u.spurn = true
      if (T.length && !eftir && !e.querySelector('input, select')) merkja(e, 'f'); else { merkja(e, 's'); u.stjorn.push(e) }
    } else if (e.querySelector(STJORN) || e.querySelector('h2')) { merkja(e, 'c'); ganga(e) }
    else if (e.querySelector('canvas, svg')) { merkja(e, 'e'); u.myndir.push(e) }
    else if (e.children.length && [...e.children].some((c) => c.matches('p, .meginmal, ul, ol'))) { merkja(e, 'c'); ganga(e) }
    else { merkja(e, 'm'); if (ord(e)) u.meira = true }
  } }
  ganga(rot)
  // Sé enginn aðaltexti verður fyrsti smái textinn aðaltextinn.
  if (!u.texti && !u.spurn) { const e = [...rot.querySelectorAll<HTMLElement>('.smatt')].find((x) => x.dataset.r === 'm' && ord(x)); if (e) { merkja(e, 'x'); u.texti = true } }
  return u
}
interface Val { heiti: string; valid: boolean }
interface Stada { syn: Val[]; innri: Val[][]; skref: Val[]; fram: string; framLokad: boolean; bak: boolean; spurn: boolean; meira: boolean; listi: boolean; sidur: number; ganga: Val[][] }
const TOMT: Stada = { syn: [], innri: [], skref: [], fram: '', framLokad: false, bak: false, spurn: false, meira: false, listi: false, sidur: 1, ganga: [] }
const val = (e: Element | null | undefined): Val[] => [...(e?.querySelectorAll('button') ?? [])].map((b) => ({ heiti: ord(b), valid: b.getAttribute('aria-pressed') === 'true' || b.hasAttribute('aria-current') }))

/** „Sýn“ getur átt undirsýnir. Ysti hópurinn ræður heiti síðunnar. */
const synhopar = (rod: Element | null) => { const g = [...(rod?.querySelectorAll('[role=group]') ?? [])]; return g.length ? g : rod ? [rod] : [] }

export function NySkjar({ titill, heim, hamir, ham, onHam, blad, lykill, stillingar, nidri, samantekt, children }: { titill: string; heim: () => void; hamir: [string, string][]; ham: string; onHam: (h: string) => void; blad: ReactNode; lykill: string; stillingar?: ReactNode; nidri?: ReactNode; samantekt?: ReactNode; children: ReactNode }) {
  const efri = useRef<HTMLDivElement>(null), nedri = useRef<HTMLDivElement>(null), b = useRef<HTMLDivElement>(null), [rod, setRod] = useState<HTMLElement | null>(null), K = useSpjald(), [s, setS] = useState(TOMT), [sida, setSida] = useState(0), sidan = useRef(0), lest = useRef<Lest | null>(null), aftast = useRef(false), langt = useRef('')
  sidan.current = sida
  const i = Math.max(0, hamir.findIndex(([h]) => h === ham)), meira = K.opid === 'meira'
  useLaust(efri, nedri, lykill)
  const skodaRef = useRef(() => {})
  skodaRef.current = () => {
    const e = b.current; if (!e) return
    const l = lest.current = lesa(e)
    // Stjórntæki sem komast ekki fyrir í einu skiptast á síður.
    if (!l.spurn && !meira) { let a = 0; for (const x of l.stjorn) { x.removeAttribute('data-bid'); a += x.offsetHeight + 8 } if (a > innerHeight * 0.55 || e.querySelector('.kaflarod')) langt.current = lykill; l.listi = langt.current === lykill }
    const MEST = Math.max(150, innerHeight * (l.spurn ? 0.5 : 0.23)); let n = 0, h = 0
    if (!meira) { for (const x of l.stjorn) x.removeAttribute('data-bid'); for (const x of l.stjorn) { const k = x.offsetHeight + 8; if (h && h + k > MEST && !l.spurn && !l.listi) { n++; h = 0 } h += k; x.dataset.sida = `${n}` } for (const x of l.stjorn) x.toggleAttribute('data-bid', +x.dataset.sida! !== Math.min(n, sidan.current)) }
    // Línurit og mælar eru fest efst, undir heiti síðunnar.
    let y = efri.current?.offsetHeight ?? 64; const y0 = y
    if (!meira) for (const x of l.myndir) { x.removeAttribute('data-falid'); x.style.setProperty('--y', `${y + 4}px`); const k = Math.ceil(x.getBoundingClientRect().height) /* svg hefur ekki offsetHeight */; if (y - y0 + k > innerHeight * 0.26 && y > y0) { x.setAttribute('data-falid', ''); l.meira = true } else y += k + 4 }
    if (matchMedia('(orientation: landscape) and (max-height: 500px)').matches) LAUST.topp = y - y0; else { LAUST.topp = y; LAUST.blad = nedri.current?.offsetHeight ?? 72 }
    const [Y, ...I] = synhopar(rod), g: Stada = { syn: val(Y), innri: I.map(val), skref: val(e.querySelector(SKREF)), fram: l.fram ? ord(l.fram) : '', framLokad: !!l.fram?.disabled, bak: !!l.bak && !l.bak.disabled, spurn: l.spurn, meira: l.meira, listi: !!l.listi, sidur: n + 1, ganga: [...e.querySelectorAll(GANGA)].map(val) }
    setS((o) => (JSON.stringify(o) === JSON.stringify(g) ? o : g))
  }
  useLayoutEffect(() => { skodaRef.current() })
  useEffect(() => { setSida(0); b.current?.scrollTo(0, 0) }, [lykill])
  useEffect(() => {
    let id = 0; const f = () => { cancelAnimationFrame(id); id = requestAnimationFrame(() => skodaRef.current()) }, m = new MutationObserver(f), o = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'aria-pressed', 'aria-current'] }
    m.observe(b.current!, o); if (rod) m.observe(rod, o); const r = new ResizeObserver(f); r.observe(b.current!); addEventListener('resize', f)
    return () => { cancelAnimationFrame(id); m.disconnect(); r.disconnect(); removeEventListener('resize', f) }
  }, [rod])
  // Þegar svarað er rennur spjaldið niður að skýringunni, og aftur upp við næstu spurningu.
  const svarad = !!s.spurn && !!b.current?.querySelector('.domur'), lesin = s.fram
  useEffect(() => { if (!s.spurn) return; const id = requestAnimationFrame(() => b.current?.scrollTo(0, svarad ? b.current.scrollHeight : 0)); return () => cancelAnimationFrame(id) }, [svarad, lesin])
  const a = (v: Val[]) => v.findIndex((x) => x.valid), nu = a(s.syn), sk = a(s.skref), smella = (e: Element | null | undefined, k: number) => e?.querySelectorAll('button')[k]?.click(), skrefin = () => b.current?.querySelector(SKREF)
  // Innsti hópurinn fyrst, svo sá ytri.
  const [springa, sprengja] = useSprengja()
  const ytri = () => synhopar(rod)[0], G = [...s.innri, ...s.ganga], hopur = (d: 1 | -1) => { for (let g = G.length - 1; g >= 0; g--) { const k = a(G[g]); if (k >= 0 && G[g][k + d]) return () => smella([...synhopar(rod).slice(1), ...(b.current?.querySelectorAll(GANGA) ?? [])][g], k + d) } }
  const naest = (): [string, () => void] => {
    if (s.fram) return [/^(Næsta skref|Áfram: .+)$/.test(s.fram) ? 'Áfram' : s.fram, () => lest.current?.fram?.click()]
    if (sk >= 0 && sk < s.skref.length - 1) return ['Áfram', () => smella(skrefin(), sk + 1)]
    const h = hopur(1); if (h) return ['Áfram', h]
    if (nu >= 0 && nu < s.syn.length - 1) return ['Áfram', () => smella(ytri(), nu + 1)]
    if (i < hamir.length - 1) return ['Áfram', sprengja(() => onHam(hamir[i + 1][0]), '.n-rod .adal')]
    const n = naestiKafli(); return n ? [`Næst: ${n.nafn}`, () => { location.hash = `/${n.slod}` }] : ['Forsíðan', heim]
  }
  const fyrra = s.bak ? () => lest.current?.bak?.click() : sk > 0 ? () => smella(skrefin(), sk - 1) : hopur(-1) ?? (nu > 0 ? () => smella(ytri(), nu - 1) : i > 0 ? sprengja(() => { aftast.current = true; onHam(hamir[i - 1][0]) }, '.n-rod button') : undefined)
  // Þegar farið er til baka á fyrri síðu opnast síðasta sýnin þar.
  useEffect(() => { if (!aftast.current || !s.syn.length) return; aftast.current = false; if (nu < s.syn.length - 1) smella(ytri(), s.syn.length - 1) }, [ham, s.syn.length])
  const [o, fara] = naest(), heiti = nu >= 0 ? s.syn[nu].heiti : hamir[i]?.[1] || titill, undir = nu >= 0 ? `${hamir[i]?.[1] || titill} · ${nu + 1} af ${s.syn.length}` : hamir.length > 1 ? `${titill} · ${i + 1} af ${hamir.length}` : titill
  const heitin = (v: Val[]) => v.map((x) => x.heiti), listi: { n: string; l: string[]; f: (k: number) => void }[] = [
    { n: '', l: hamir.map(([, t]) => t), f: (k) => onHam(hamir[k][0]) }, ...(s.syn.length > 1 ? [{ n: hamir[i]?.[1] ?? '', l: heitin(s.syn), f: (k: number) => smella(ytri(), k) }] : []),
    ...s.innri.map((v, g) => ({ n: s.syn[nu]?.heiti ?? '', l: heitin(v), f: (k: number) => smella(synhopar(rod)[g + 1], k) })), ...(s.skref.length > 1 ? [{ n: 'Skrefin', l: heitin(s.skref), f: (k: number) => smella(skrefin(), k) }] : [])]
  const st = useRef<[number, number] | null>(null)
  return <div className="leiksvid nyr sj" data-ham={ham}>
    <div className="svidsmynd inn"><SjalfAgnir value={{ lykill: `${ham}|${lykill}|${nu}|${sk}|${G.map(a).join()}`, springa }}>{children}</SjalfAgnir></div><Hledsla />
    <div className="n-efri" ref={efri}>
      <button type="button" className="n-haus" aria-haspopup="dialog" onClick={() => K.opna('kort')}><span><b>{heiti}</b><small>{undir}</small></span><svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg></button>
      <div className="n-strik" aria-hidden="true">{hamir.map(([h], k) => <i key={h} className={k < i ? 'b' : k === i ? 'nu' : ''} style={{ ['--u' as string]: `${nu >= 0 ? ((nu + 1) / s.syn.length) * 100 : sk >= 0 ? ((sk + 1) / s.skref.length) * 100 : 100}%` }} />)}</div>
    </div>
    <div className={`n-nedri ${s.spurn ? `sj-spurn ${svarad ? 'svarad' : ''}` : s.listi ? 'sj-listi' : ''}`} ref={nedri}>
      <div className={meira ? 'n-yfir' : 'sj-lokad'} onClick={(x) => { if (meira && x.target === x.currentTarget) K.loka() }}>
        <div className="n-spjaldhaus" hidden={!meira}><h2>{heiti}</h2><button type="button" aria-label="Loka" onClick={() => K.loka()}>✕</button></div>
        <div className="sj-blad" ref={b} aria-live="polite" onPointerDown={(e) => { st.current = (e.target as Element).closest('input, .i-rod') || meira ? null : [e.clientX, e.clientY] }} onPointerCancel={() => { st.current = null }} onPointerUp={(e) => { const p = st.current; st.current = null; if (!p) return; const x = e.clientX - p[0]; if (Math.abs(x) > 56 && Math.abs(x) > 1.6 * Math.abs(e.clientY - p[1])) { fletta(); if (x > 0) fyrra?.(); else if (!s.framLokad) fara() } }}>
          <Stytt value={true}><Undirrod value={rod}><div>{nidri}</div><div>{blad}</div>{stillingar && <div>{stillingar}</div>}</Undirrod></Stytt></div>
      </div>
      <nav className="n-rod" aria-label="Fletta kaflanum"><button type="button" aria-label="Til baka" disabled={!fyrra} onClick={fyrra}><Or v /></button>{s.sidur > 1 && !s.spurn && <button type="button" onClick={() => setSida((sida + 1) % s.sidur)} aria-label={`Fleiri stillingar, ${sida + 1} af ${s.sidur}`}>{sida + 1}/{s.sidur}</button>}{s.meira && !s.spurn && <button type="button" onClick={() => K.opna('meira')}>Meira</button>}<button type="button" className="adal" disabled={s.framLokad} onClick={fara}>{o} <Or /></button></nav>
    </div>
    <div ref={setRod} hidden />
    {K.opid === 'kort' && <div className="n-yfir" onClick={(x) => { if (x.target === x.currentTarget) K.loka() }}><div className="n-spjald" role="dialog" aria-modal="true" aria-label={titill}><div className="n-spjaldhaus"><h2>{titill}</h2><button type="button" aria-label="Loka" onClick={() => K.loka()}>✕</button></div><div className="n-innihald">
      {samantekt && <div>{samantekt}</div>}
      <Kortlisti hopar={listi.map(({ n, l }) => ({ n, l }))} nu={i} velja={(n) => K.loka(() => { let q = n; for (const x of listi) { if (q < x.l.length) return x.f(q); q -= x.l.length } })} ut={[['Allir kaflar', () => K.loka(heim)]]} />
    </div></div></div>}
    <Kastljos lykill={`${ham} ${lykill}`} />
  </div>
}
