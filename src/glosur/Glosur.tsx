import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type PointerEvent as RPointer } from 'react'
import { KAFLAR } from '../heim/kaflar'
import { aftengjaSkra, endurheimta, getaTengt, hlusta, leyfaSkra, naGogn, naStodu, setjaSkjalagerd, skrifa, tengjaSkra } from './geymsla'
import { docx, html, texti, type Kafli } from './skjal'
import { AUDKENNI, aftengja, hlustaGoogle, naGoogle, setjaKafla, tengja, undirbua } from './google'
import './glosur.css'

const ALM = 'almennt', RODIN: [string, string][] = [[ALM, 'Almennar glósur'], ...KAFLAR.flatMap((h) => h.k).map((k) => [k.slod, k.nafn] as [string, string])]
const nafn = (s: string) => RODIN.find((r) => r[0] === s)?.[1] ?? s
const slodin = () => { const s = location.hash.replace(/^#\/?/, '').split('/')[0]; return RODIN.some((r) => r[0] === s) ? s : ALM }
const kaflar = (s?: string): Kafli[] => { const g = naGogn().sidur; return (s ? [s] : [...RODIN.map((r) => r[0]), ...Object.keys(g).filter((k) => !RODIN.some((r) => r[0] === k))]).filter((k) => g[k]?.x.trim()).map((k) => ({ nafn: nafn(k), x: g[k].x })) }
setjaSkjalagerd(() => docx(kaflar())); setjaKafla(() => kaflar())

interface Rammi { x: number; y: number; b: number; h: number; opid: boolean }
const RL = 'bst2.glosubox', MINB = 300, MINH = 260
const passa = (r: Rammi): Rammi => { const b = Math.min(Math.max(MINB, r.b), innerWidth - 24), h = Math.min(Math.max(MINH, r.h), innerHeight - 24); return { ...r, b, h, x: Math.min(Math.max(12, r.x), innerWidth - b - 12), y: Math.min(Math.max(12, r.y), innerHeight - h - 12) } }
const lesaRamma = (): Rammi => { const u: Rammi = { x: innerWidth - 404, y: innerHeight - 560, b: 372, h: 440, opid: false }; try { const r = { ...u, ...JSON.parse(localStorage.getItem(RL) ?? '{}') as Partial<Rammi> }; return [r.x, r.y, r.b, r.h].every(Number.isFinite) ? r : u } catch { return u } }
// Ekki allir vafrar kunna íslenskar dagsetningar, svo þær eru skrifaðar hér.
const MAN = ['janúar', 'febrúar', 'mars', 'apríl', 'maí', 'júní', 'júlí', 'ágúst', 'september', 'október', 'nóvember', 'desember']
const kl = (t: number) => { const d = new Date(t); return `${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}` }
const dagur = (t: number) => { const d = new Date(t); return `${d.getDate()}. ${MAN[d.getMonth()]} kl. ${kl(t)}` }
const saekja = (b: Blob, n: string) => { const u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000) }
async function afrita(k: Kafli[]) {
  const t = texti(k)
  try { await navigator.clipboard.write([new ClipboardItem({ 'text/html': new Blob([html(k)], { type: 'text/html' }), 'text/plain': new Blob([t], { type: 'text/plain' }) })]); return true } catch { /* reyna hreinan texta */ }
  try { await navigator.clipboard.writeText(t); return true } catch { return false }
}

/** Færanlegt glósubox fyrir tölvu. Hver kafli á sína síðu. */
export default function Glosur() {
  const gogn = useSyncExternalStore(hlusta, naGogn), st = useSyncExternalStore(hlusta, naStodu), go = useSyncExternalStore(hlustaGoogle, naGoogle)
  const [r, setR] = useState(() => passa(lesaRamma())), [s, setS] = useState(slodin), [syn, setSyn] = useState<'skrifa' | 'vista' | 'eldri'>('skrifa'), [allt, setAllt] = useState(false), [skilabod, setSkilabod] = useState('')
  const ta = useRef<HTMLTextAreaElement>(null), takki = useRef<HTMLButtonElement>(null), fokus = useRef(false)
  useEffect(() => { const f = () => setS(slodin()), g = () => setR(passa); addEventListener('hashchange', f); addEventListener('resize', g); return () => { removeEventListener('hashchange', f); removeEventListener('resize', g) } }, [])
  useEffect(() => { try { localStorage.setItem(RL, JSON.stringify(r)) } catch { /* geymsla lokuð */ } }, [r])
  // Glugginn frá Google opnast aðeins ef skriftan er komin þegar smellt er.
  useEffect(() => { if (AUDKENNI && r.opid && (syn === 'vista' || go.stada === 'utrunnid')) undirbua().catch(() => {}) }, [r.opid, syn, go.stada])
  useEffect(() => { setSkilabod('') }, [s, syn, allt])
  useLayoutEffect(() => { if (!fokus.current) return; fokus.current = false; if (r.opid) { const e = ta.current; e?.focus(); e?.setSelectionRange(e.value.length, e.value.length) } else takki.current?.focus() }, [r.opid])
  const opna = (opid: boolean) => { fokus.current = true; setSyn('skrifa'); setR((a) => passa({ ...a, opid })) }
  const draga = (staerd: boolean) => (e: RPointer<HTMLElement>) => {
    if (e.button || (!staerd && (e.target as HTMLElement).closest('select, button:not(.glosugrip)'))) return
    e.preventDefault(); const el = e.currentTarget, x0 = e.clientX, y0 = e.clientY, a = r; el.setPointerCapture(e.pointerId)
    const f = (m: globalThis.PointerEvent) => { const dx = m.clientX - x0, dy = m.clientY - y0; setR(passa(staerd ? { ...a, b: Math.min(a.b + dx, innerWidth - a.x - 12), h: Math.min(a.h + dy, innerHeight - a.y - 12) } : { ...a, x: a.x + dx, y: a.y + dy })) }
    const haetta = () => { el.removeEventListener('pointermove', f); el.removeEventListener('pointerup', haetta); el.removeEventListener('pointercancel', haetta) }
    el.addEventListener('pointermove', f); el.addEventListener('pointerup', haetta); el.addEventListener('pointercancel', haetta)
  }
  const orvar = (staerd: boolean) => (e: KeyboardEvent) => {
    const d = ({ ArrowLeft: [-24, 0], ArrowRight: [24, 0], ArrowUp: [0, -24], ArrowDown: [0, 24] } as Record<string, number[]>)[e.key]; if (!d) return
    e.preventDefault(); setR((a) => passa(staerd ? { ...a, b: a.b + d[0], h: a.h + d[1] } : { ...a, x: a.x + d[0], y: a.y + d[1] }))
  }
  /** Setur eða tekur merki fremst í línurnar sem eru valdar. */
  const merkja = (m: string) => {
    const e = ta.current; if (!e) return
    e.focus(); const v = e.value, a = v.lastIndexOf('\n', e.selectionStart - 1) + 1, b0 = v.indexOf('\n', e.selectionEnd), b = b0 < 0 ? v.length : b0, l = v.slice(a, b).split('\n'), af = l.every((x) => x.startsWith(m))
    skipta(a, b, l.map((x) => (af ? x.slice(m.length) : m + x.replace(/^(#+|[-•*])\s+/, ''))).join('\n'))
  }
  /** Skrifar í gegnum vafrann svo Ctrl+Z virki áfram. */
  const skipta = (a: number, b: number, x: string) => {
    const e = ta.current!; e.setSelectionRange(a, b)
    if (!document.execCommand(x ? 'insertText' : 'delete', false, x)) { e.setRangeText(x, a, b, 'end'); skrifa(s, e.value) }
  }
  const lyklar = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return
    const t = e.currentTarget, i = t.selectionStart, a = t.value.lastIndexOf('\n', i - 1) + 1, l = t.value.slice(a, i)
    if (i !== t.selectionEnd || !l.startsWith('- ')) return
    e.preventDefault(); if (l === '- ') skipta(a, i, ''); else skipta(i, i, '\n- ')
  }
  const x = gogn.sidur[s]?.x ?? '', eldri = gogn.eldri.filter((e) => e.s === s && e.x !== x).sort((a, b) => b.t - a.t), val = kaflar(allt ? undefined : s), skjalnafn = allt ? 'Glósur' : `Glósur - ${nafn(s)}`
  if (!r.opid) return <button ref={takki} type="button" className="glosutakki" onClick={() => opna(true)}>Glósur</button>
  return (
    <section className="glosubox" aria-label="Glósur" style={{ left: r.x, top: r.y, width: r.b, height: r.h }} onKeyDown={(e) => { e.stopPropagation(); if (e.key === 'Escape') { if (syn === 'skrifa') opna(false); else setSyn('skrifa') } }}>
      <header onPointerDown={draga(false)}>
        <button type="button" className="glosugrip" aria-label="Færa glósubox með örvalyklum" onKeyDown={orvar(false)}><i /><i /></button>
        <select value={s} aria-label="Kafli" onChange={(e) => setS(e.target.value)}>{RODIN.map(([k, n]) => <option key={k} value={k}>{n}{gogn.sidur[k]?.x.trim() ? ' •' : ''}</option>)}</select>
        <button type="button" className="glosuloka" aria-label="Loka glósum" onClick={() => opna(false)}>×</button>
      </header>
      {syn === 'skrifa' && <>
        <textarea ref={ta} key={s} value={x} onChange={(e) => skrifa(s, e.target.value)} onKeyDown={lyklar} placeholder={`Glósur um: ${nafn(s)}`} aria-label={`Glósur: ${nafn(s)}`} spellCheck={false} />
        <div className="glosutakkar"><button type="button" onClick={() => merkja('# ')}>Fyrirsögn</button><button type="button" onClick={() => merkja('- ')}>Punktar</button><button type="button" onClick={() => setSyn('eldri')}>Eldri útgáfur</button><button type="button" className="adal" onClick={() => setSyn('vista')}>Vista sem skjal</button></div>
      </>}
      {syn === 'vista' && <div className="glosusida">
        <div className="glosuval" role="group" aria-label="Hvað á að vista"><button type="button" aria-pressed={!allt} onClick={() => setAllt(false)}>{nafn(s)}</button><button type="button" aria-pressed={allt} onClick={() => setAllt(true)}>Allir kaflar</button></div>
        {!val.length ? <p>Hér eru engar glósur enn.</p> : <>
          <div><h3>Word</h3><p>Sækir .docx-skrá.</p><button type="button" className="adal" onClick={() => saekja(docx(val), `${skjalnafn}.docx`)}>Sækja Word-skjal</button></div>
          {!AUDKENNI && <div><h3>Google Docs</h3><p>Afritaðu, opnaðu nýtt skjal og límdu með Ctrl+V.</p><span className="tveir"><button type="button" className="adal" onClick={() => { void afrita(val).then((ok) => setSkilabod(ok ? 'Afritað' : 'Vafrinn leyfði ekki afritun. Sæktu Word-skjalið og opnaðu það í Google Drive.')) }}>{skilabod === 'Afritað' ? 'Afritað' : 'Afrita'}</button><a href="https://docs.new" target="_blank" rel="noreferrer">Opna nýtt skjal</a></span>{skilabod && skilabod !== 'Afritað' && <p role="alert">{skilabod}</p>}</div>}
        </>}
        {AUDKENNI && <div><h3>Google Docs</h3>{go.stada === 'engin' || go.stada === 'villa' && !go.skjal ? <><p>Allar glósur fara í skjal í þínu Drive og samstillast á milli tölva. Síðan sér aðeins skrár sem hún býr til sjálf.</p><button type="button" className="adal" onClick={() => { void tengja() }}>Tengja Google</button>{go.stada === 'villa' && <p role="alert">Tengingin tókst ekki. Reyndu aftur og leyfðu bæði atriðin.</p>}</>
          : <><p>Skrifaðu í glósuboxið, skjalið er afrit. Ef þú breytir skjalinu sjálfu fær næsta afrit nýtt skjal.</p><span className="tveir">{go.skjal && <a href={go.skjal} target="_blank" rel="noreferrer">Opna skjalið</a>}<button type="button" onClick={aftengja}>Aftengja</button></span></>}</div>}
        {getaTengt() && <div><h3>Skrá sem uppfærist sjálf</h3>{st.skra ? <><p>Allar glósur vistast líka í {st.skra}.</p><button type="button" onClick={() => { void aftengjaSkra() }}>Aftengja</button></> : <><p>Veldu stað á tölvunni. Allar glósur vistast þar líka um leið og þú skrifar.</p><button type="button" onClick={() => { void tengjaSkra() }}>Velja stað</button></>}</div>}
        <button type="button" onClick={() => setSyn('skrifa')}>Til baka</button>
      </div>}
      {syn === 'eldri' && <div className="glosusida">
        <p>{eldri.length ? 'Ef þú eyðir texta geymist hann hér. Núverandi texti geymist líka þegar þú sækir eldri útgáfu.' : 'Engar eldri útgáfur enn. Ef þú eyðir texta geymist hann hér.'}</p>
        {eldri.map((e) => <div key={e.t + e.x.length}><h3>{dagur(e.t)}</h3><p className="brot">{e.x}</p><button type="button" onClick={() => { endurheimta(e); setSyn('skrifa') }}>Sækja þessa</button></div>)}
        <button type="button" onClick={() => setSyn('skrifa')}>Til baka</button>
      </div>}
      <footer className={st.villa ? 'villa' : ''}><span role="status">{st.villa ? 'Vafrinn getur ekki vistað. Sæktu Word-skjal.' : st.hvenaer ? `Vistað kl. ${kl(st.hvenaer)}` : gogn.sidur[s]?.t ? `Síðast breytt ${dagur(gogn.sidur[s].t)}` : 'Vistast jafnóðum í þessum vafra'}</span>
        {go.stada === 'tengt' && <span>{go.hvenaer ? `Google kl. ${kl(go.hvenaer)}` : 'Tengt Google'}</span>}{go.stada === 'tengist' && <span>Samstilli við Google</span>}{go.stada === 'utrunnid' && <button type="button" onClick={() => { void tengja() }}>Tengja Google aftur</button>}{go.stada === 'villa' && go.skjal && <button type="button" onClick={() => { void tengja() }}>Google svaraði ekki. Reyna aftur</button>}{st.skrastada === 'leyfi' && <button type="button" onClick={() => { void leyfaSkra() }}>Halda áfram að vista í {st.skra}</button>}{st.skrastada === 'villa' && <span role="alert">Ekki tókst að vista í {st.skra}. Er skráin opin í Word?</span>}</footer>
      <button type="button" className="glosustaerd" aria-label="Breyta stærð með örvalyklum" onPointerDown={draga(true)} onKeyDown={orvar(true)} />
    </section>
  )
}
