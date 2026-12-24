import { useEffect, useLayoutEffect, useRef, useState, type ClipboardEvent, type KeyboardEvent, type ReactNode, type RefObject } from 'react'
import { blokkir, hreint, innskot, iTexta, lesa, linur, type Lina } from './snid'

type Still = 'h' | 'u' | 'l'
/** Staður í textanum: númer línu og stafur í henni. */
type Stadur = [number, number]
type Val = [Stadur, Stadur]
interface Stada { still: Still; b: boolean; i: boolean; u: boolean; ul: boolean; ol: boolean }
const gera = (s: string, v?: string) => document.execCommand(s, false, v)
const er = (s: string) => { try { return document.queryCommandState(s) } catch { return false } }
const takn = (d: string) => <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>
const TAKN = { ul: takn('M8 5h9M8 10h9M8 15h9M3.5 5h.01M3.5 10h.01M3.5 15h.01'), ol: takn('M9 5h8M9 10h8M9 15h8M3 4.2l1.4-.9V8M2.9 12.6c.2-1.2 2.2-1.2 2.2.1 0 1-2.2 1.9-2.2 3.6h2.4'), ut: takn('M3 4h14M10 8h7M10 12h7M3 16h14M6 7.5 3 10l3 2.5'), inn: takn('M3 4h14M10 8h7M10 12h7M3 16h14M3 7.5 6 10l-3 2.5') }

/** Ritill sem sýnir glósurnar eins og þær verða í skjalinu. */
export default function Ritill({ x, heiti, skrifa, fokus }: { x: string; heiti: string; skrifa: (x: string) => void; fokus: RefObject<boolean> }) {
  const el = useRef<HTMLDivElement>(null), sidast = useRef<string | null>(null), val = useRef<Range | null>(null), [st, setSt] = useState<Stada>({ still: 'l', b: false, i: false, u: false, ul: false, ol: false })

  const valid = () => { const s = getSelection(), e = el.current; return s?.rangeCount && e?.contains(s.getRangeAt(0).commonAncestorContainer) ? s.getRangeAt(0) : null }
  const naest = (sel: string, r = valid()) => { const n = r?.startContainer, f = (n instanceof Element ? n : n?.parentElement)?.closest<HTMLElement>(sel); return f && f !== el.current && el.current?.contains(f) ? f : null }
  const linurnar = () => [...el.current!.querySelectorAll<HTMLElement>('p, h2, h3, li, div')]
  const stafir = (e: Node, n: Node, o: number) => { const f = document.createRange(); f.selectNodeContents(e); f.setEnd(n, o); return f.toString().length }
  const naVal = (): Val | null => {
    const s = getSelection(), r = valid(); if (!s || !r) return null
    const l = linurnar(), finna = (n: Node, o: number): Stadur => { let i = -1; l.forEach((e, k) => { if (e.contains(n)) i = k }); if (i < 0) { const f = document.createRange(); f.setStart(n, o); l.forEach((e, k) => { if (f.comparePoint(e, 0) <= 0) i = k }); return [Math.max(0, i), n.contains(l[i] ?? null) ? 0 : Infinity] } return [i, stafir(l[i], n, o)] }
    return [finna(r.startContainer, r.startOffset), finna(r.endContainer, r.endOffset)]
  }
  const setjaVal = ([a, b]: Val) => {
    const l = linurnar(), finna = ([i, o]: Stadur): [Node, number] => {
      const e = l[Math.min(i, l.length - 1)] ?? el.current!, w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT); let t: Node | null, s: Node | null = null
      while ((t = w.nextNode())) { s = t; const n = t.nodeValue!.length; if (o <= n) return [t, o]; o -= n }
      return s ? [s, s.nodeValue!.length] : [e, 0]
    }
    const [n, o] = finna(a), [m, q] = finna(b); getSelection()?.setBaseAndExtent(n, o, m, q)
  }
  const teikna = (t: string, v: Val | null) => { el.current!.innerHTML = blokkir(linur(t)); if (v) setjaVal(v) }
  const ENDIR: Val = [[Infinity, Infinity], [Infinity, Infinity]]

  // Eigin saga fyrir Ctrl+Z, því vafrinn gleymir sinni þegar línur eru teiknaðar upp á nýtt.
  const saga = useRef<{ a: { t: string; v: Val | null }[]; i: number; teg: string; kl: number }>({ a: [], i: -1, teg: '', kl: 0 })
  const muna = (t: string, teg: string) => {
    const h = saga.current, nu = Date.now(), s = { t, v: naVal() }
    if (teg && teg === h.teg && nu - h.kl < 700 && h.i > 0 && h.i === h.a.length - 1) h.a[h.i] = s
    else { h.a = [...h.a.slice(0, h.i + 1), s].slice(-200); h.i = h.a.length - 1 }
    h.teg = teg; h.kl = nu
  }
  const fletta = (n: number) => { const h = saga.current, s = h.a[h.i + n]; if (!s) return; h.i += n; h.teg = ''; teikna(s.t, s.v ?? ENDIR); sidast.current = s.t; skrifa(s.t) }

  // Teikna aðeins upp á nýtt ef textinn kom annars staðar frá.
  useLayoutEffect(() => {
    if (x === sidast.current) return
    teikna(x, document.activeElement === el.current ? naVal() ?? ENDIR : null); sidast.current = x; muna(x, '')
  }, [x])
  useLayoutEffect(() => { if (fokus.current) { fokus.current = false; el.current?.focus(); setjaVal(ENDIR) } }, [fokus])

  /** Les ritilinn og vistar. Ef vafrinn hefur ruglað línunum eru þær teiknaðar aftur eftir textanum. */
  const vista = (teg = '') => {
    const e = el.current!, t = lesa(e), l = linurnar()
    if (l.length !== linur(t).length || [...e.childNodes].some((n) => n.nodeType === 3)) {
      const r = valid(), n = r ? stafir(e, r.endContainer, r.endOffset) : -1; teikna(t, null)
      if (n >= 0) { let o = n, i = 0; const m = linurnar(); while (i < m.length - 1 && o > m[i].textContent!.length) o -= m[i++].textContent!.length; setjaVal([[i, o], [i, o]]) }
    }
    if (t !== sidast.current) { sidast.current = t; muna(t, teg); skrifa(t) }
  }
  /** Breytir gerð línanna sem eru valdar. */
  const breyta = (f: (l: Lina[]) => (a: Lina) => Lina, stafur?: number) => {
    vista(); const v = naVal(); if (!v) return
    const l = linur(sidast.current!), [i, j] = [v[0][0], v[1][0]], val = l.slice(i, j + 1), g = f(val), t = iTexta(l.map((a, k) => (k < i || k > j || (i !== j && !a.x.trim()) ? a : g(a))))
    if (t === sidast.current) return
    teikna(t, stafur === undefined ? v : [[i, stafur], [i, stafur]]); sidast.current = t; muna(t, ''); skrifa(t)
  }
  const iLista = (a: Lina) => a.g === 'p' || a.g === 'n'
  const setjaInn = (d: DataTransfer) => {
    const h = d.getData('text/html'), t = (h && lesa(new DOMParser().parseFromString(h, 'text/html').body, true).replace(/^\n+/, '')) || d.getData('text/plain').replace(/\r\n?/g, '\n')
    if (t.trim()) gera('insertHTML', innskot(t.replace(/\n+$/, '')))
    vista()
  }
  useEffect(() => {
    gera('defaultParagraphSeparator', 'p'); gera('styleWithCSS', 'false')
    const f = () => {
      const r = valid(); if (!r) return
      val.current = r.cloneRange(); const h = naest('h2, h3', r), l = naest('ul, ol', r)
      const n: Stada = { still: h ? (h.tagName === 'H2' ? 'h' : 'u') : 'l', b: !h && er('bold'), i: er('italic'), u: er('underline'), ul: l?.tagName === 'UL', ol: l?.tagName === 'OL' }
      setSt((a) => (JSON.stringify(a) === JSON.stringify(n) ? a : n))
    }
    const e = el.current!, dregid = (a: InputEvent) => {
      if (a.inputType === 'historyUndo' || a.inputType === 'historyRedo') { a.preventDefault(); fletta(a.inputType === 'historyUndo' ? -1 : 1); return }
      if (a.inputType !== 'insertFromDrop') return
      a.preventDefault(); const m = a.getTargetRanges()[0]; if (m) getSelection()?.setBaseAndExtent(m.startContainer, m.startOffset, m.endContainer, m.endOffset)
      if (a.dataTransfer) setjaInn(a.dataTransfer)
    }
    document.addEventListener('selectionchange', f); e.addEventListener('beforeinput', dregid)
    return () => { document.removeEventListener('selectionchange', f); e.removeEventListener('beforeinput', dregid) }
  }, [])

  const listi = (m: 'p' | 'n') => breyta((v) => { const af = v.every((a) => a.g === m || (v.length > 1 && !a.x.trim())); return (a) => ({ ...a, g: af ? 'l' : m, d: iLista(a) ? a.d : 0 }) })
  const still = (s: Still) => breyta(() => (a) => ({ ...a, g: s, d: 0 }))
  const threp = (inn: boolean) => breyta(() => (a) => (!iLista(a) ? a : inn ? { ...a, d: a.d + 1 } : a.d ? { ...a, d: a.d - 1 } : { ...a, g: 'l' }))
  /** Takkarnir taka fókusinn, svo valið er sett aftur áður en eitthvað breytist. */
  const adgerd = (f: () => void) => () => {
    const e = el.current!, r = val.current
    if (document.activeElement !== e) { e.focus(); if (r && e.contains(r.startContainer)) { const s = getSelection(); s?.removeAllRanges(); s?.addRange(r) } }
    f(); vista(); document.dispatchEvent(new Event('selectionchange'))
  }

  /** Línan sem bendillinn er í og textinn fyrir framan hann. */
  const fremst = () => { const r = valid(), b = naest('li, h2, h3, p, div', r); return r && b ? { b, g: b.tagName, t: b.textContent!.slice(0, stafir(b, r.startContainer, r.startOffset)) } : null }
  /** „- “, „1. “ og „# “ fremst í línu verða að punktum, númerum og fyrirsögnum. */
  const sjalfvirkt = () => {
    const a = fremst(), m = a && !/^(LI|H\d)$/.test(a.g) && /^([-•*]|1[.)]|##?)\s$/.exec(a.t)?.[1]; if (!m) return
    breyta(() => (l) => ({ ...l, d: 0, g: m === '#' ? 'h' : m === '##' ? 'u' : m[0] === '1' ? 'n' : 'p', x: l.x.replace(/^\\?(?:[-•*]|##?|1\\?[.)])\s/, '') }), 0)
  }
  const lyklar = (e: KeyboardEvent) => {
    if (e.nativeEvent.isComposing) return
    const ctrl = (e.ctrlKey || e.metaKey) && !e.altKey, k = e.key.toLowerCase(), stopp = (f?: () => void) => { e.preventDefault(); f?.() }
    if (ctrl && k === 'z') stopp(() => fletta(e.shiftKey ? 1 : -1))
    else if (ctrl && k === 'y') stopp(() => fletta(1))
    else if (ctrl && e.shiftKey && (e.code === 'Digit7' || e.code === 'Digit8')) stopp(() => listi(e.code === 'Digit8' ? 'p' : 'n'))
    else if (ctrl && k === 'b' && naest('h2, h3')) stopp()
    else if (k === 'tab' && !ctrl && naest('li')) stopp(() => threp(!e.shiftKey))
    else if (k === 'enter') { if (valid()?.collapsed && naest('li')?.textContent === '') stopp(() => threp(false)); else if (e.shiftKey) stopp(() => { gera('insertParagraph') }) }
    else if (k === 'backspace' && valid()?.collapsed) { const a = fremst(); if (a && !a.t) { if (a.g === 'LI') stopp(() => threp(false)); else if (a.g[0] === 'H') stopp(() => still('l')) } }
  }
  const afrita = (e: ClipboardEvent) => {
    const r = valid(); if (!r || r.collapsed) return
    e.preventDefault(); const a = r.commonAncestorContainer, k = document.createElement('div')
    const i = a instanceof Element && /^[UO]L$/.test(a.tagName) ? k.appendChild(document.createElement(a.tagName)) : k
    i.append(r.cloneContents()); const t = lesa(k)
    e.clipboardData.setData('text/html', innskot(t)); e.clipboardData.setData('text/plain', hreint(t))
    if (e.type === 'cut') { gera('delete'); vista() }
  }

  const takki = (n: string, f: () => void, inni: ReactNode, a?: boolean, off = false) => <button type="button" aria-label={n} title={n} aria-pressed={a} disabled={off} onMouseDown={(e) => e.preventDefault()} onClick={adgerd(f)}>{inni}</button>
  const lista = st.ul || st.ol
  return <>
    <div className="glosustika" role="toolbar" aria-label="Snið">
      <select aria-label="Stíll" value={st.still} onChange={(e) => { const s = e.target.value as Still; adgerd(() => still(s))() }}><option value="l">Venjulegur texti</option><option value="h">Fyrirsögn</option><option value="u">Undirfyrirsögn</option></select>
      <span>{takki('Feitletrað (Ctrl+B)', () => gera('bold'), <b>B</b>, st.b, st.still !== 'l')}{takki('Skáletrað (Ctrl+I)', () => gera('italic'), <i>I</i>, st.i)}{takki('Undirstrikað (Ctrl+U)', () => gera('underline'), <u>U</u>, st.u)}</span>
      <span>{takki('Punktar (Ctrl+Shift+8)', () => listi('p'), TAKN.ul, st.ul)}{takki('Númeraður listi (Ctrl+Shift+7)', () => listi('n'), TAKN.ol, st.ol)}{takki('Minni inndráttur (Shift+Tab)', () => threp(false), TAKN.ut, undefined, !lista)}{takki('Meiri inndráttur (Tab)', () => threp(true), TAKN.inn, undefined, !lista)}</span>
    </div>
    <div ref={el} className={`glosublad${x.trim() ? '' : ' tomt'}`} contentEditable suppressContentEditableWarning role="textbox" aria-multiline="true" aria-label={`Glósur: ${heiti}`} data-tomt={`Glósur um: ${heiti}`} spellCheck={false}
      onInput={(e) => { const n = e.nativeEvent as InputEvent; if (n.inputType === 'insertText' && n.data === ' ') sjalfvirkt(); vista(n.inputType) }} onKeyDown={lyklar} onPaste={(e) => { e.preventDefault(); setjaInn(e.clipboardData) }} onCopy={afrita} onCut={afrita} />
  </>
}
