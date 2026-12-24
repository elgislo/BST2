/** Snið á glósum. Textinn geymist sem venjulegar línur: „# “ fyrirsögn, „## “ undirfyrirsögn, „- “ punktur, „1. “ númer, tvö bil fyrir hvert þrep, **feitt**, *skáletrað*, __undirstrikað__. */
export type Bitar = { x: string; b: boolean; i: boolean; u: boolean }[]
/** h: fyrirsögn, u: undirfyrirsögn, p: punktur, n: númer, l: venjuleg lína. */
export interface Lina { g: 'h' | 'u' | 'p' | 'n' | 'l'; d: number; n: number; x: string }
export const DYPT = 4

// Stýristafir eru ólöglegir í XML og myndu skemma skjalið.
export const E = (s: string) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function linur(x: string): Lina[] {
  let sidast = -1, tel: number[] = []
  return x.split('\n').map((l): Lina => {
    const h = /^(#{1,6})(?:\s+(.*))?$/.exec(l)
    if (h) { sidast = -1; tel = []; return { g: h[1].length > 1 ? 'u' : 'h', d: 0, n: 0, x: h[2] ?? '' } }
    const p = /^(\s*)(?:[-•*]|(\d{1,3})[.)])(?:\s+(.*))?$/.exec(l)
    if (p) {
      const d = Math.min(Math.floor(p[1].replace(/\t/g, '  ').length / 2), sidast + 1, DYPT), n = Number(p[2] ?? 0)
      // „24. desember“ er ekki liður í lista, svo númer gildir aðeins ef talningin passar.
      if (!p[2] || n === 1 || n === (tel[d] ?? 0) + 1) { tel = tel.slice(0, d); tel[d] = n; sidast = d; return { g: p[2] ? 'n' : 'p', d, n, x: p[3] ?? '' } }
    }
    if (l.trim()) { sidast = -1; tel = [] }
    return { g: 'l', d: 0, n: 0, x: l }
  })
}

/** Línur aftur í texta. Númer eru talin upp á nýtt og þrepin löguð. */
export function iTexta(l: Lina[]) {
  let sidast = -1, tel: number[] = []
  return l.map((a) => {
    if (a.g === 'p' || a.g === 'n') { const d = Math.max(0, Math.min(a.d, sidast + 1, DYPT)), n = a.g === 'n' ? (tel[d] ?? 0) + 1 : 0; tel = tel.slice(0, d); tel[d] = n; sidast = d; return `${'  '.repeat(d)}${n ? `${n}.` : '-'} ${a.x}` }
    if (a.g !== 'l' || a.x.trim()) { sidast = -1; tel = [] }
    return a.g === 'l' ? verja(a.x) : `${a.g === 'h' ? '#' : '##'} ${a.x}`
  }).join('\n')
}
/** Venjuleg lína sem byrjar á „- “ eða „1. “ á ekki að verða að lista. */
const verja = (t: string) => t.replace(/^(\s*)([-•#])/, '$1\\$2').replace(/^(\s*\d+)([.)])(?=\s|$)/, '$1\\$2')

export function bitar(x: string): Bitar {
  const t: { x: string; m?: 'b' | 'i' | 'u'; o?: boolean; c?: boolean }[] = []
  for (let i = 0; i < x.length;) {
    if (x[i] === '\\' && /[\\*_#\-•.)]/.test(x[i + 1] ?? '')) { t.push({ x: x[i + 1] }); i += 2; continue }
    const r = /^[*_]+/.exec(x.slice(i))?.[0]
    if (!r) { t.push({ x: x[i++] }); continue }
    const o = /\S/.test(x[i + r.length] ?? ''), c = /\S/.test(x[i - 1] ?? '')
    for (const h of r.match(/\*+|_+/g)!) {
      if (h === '__') t.push({ x: h, m: 'u', o, c })
      else if (h[0] === '*' && h.length < 4) { if (h.length > 1) t.push({ x: '**', m: 'b', o, c }); if (h.length !== 2) t.push({ x: '*', m: 'i', o, c }) }
      else t.push({ x: h })
    }
    i += r.length
  }
  const s = { b: false, i: false, u: false }, ut: Bitar = []
  t.forEach((a, k) => {
    // Merki sem á sér ekkert lokamerki er bara venjulegur stafur.
    if (a.m && (s[a.m] ? a.c : a.o && t.some((e, j) => j > k + 1 && e.m === a.m && e.c))) { s[a.m] = !s[a.m]; return }
    const e = ut[ut.length - 1]
    if (e && e.b === s.b && e.i === s.i && e.u === s.u) e.x += a.x; else ut.push({ x: a.x, ...s })
  })
  return ut
}
const bitahtml = (x: string) => bitar(x).map((b) => { let h = E(b.x); if (b.u) h = `<u>${h}</u>`; if (b.i) h = `<i>${h}</i>`; if (b.b) h = `<b>${h}</b>`; return h }).join('')

export function blokkir(l: Lina[]) {
  let ut = ''; const op: string[] = [], loka = (n: number) => { while (op.length > n) ut += `</${op.pop()}>` }
  for (const a of l) {
    const x = bitahtml(a.x) || '<br>'
    if (a.g === 'p' || a.g === 'n') {
      const m = a.g === 'p' ? 'ul' : 'ol'
      loka(a.d + 1); if (op.length === a.d + 1 && op[a.d] !== m) loka(a.d)
      while (op.length <= a.d) { op.push(m); ut += m === 'ol' && a.n > 1 ? `<ol start="${a.n}">` : `<${m}>` }
      ut += `<li>${x}</li>`
    } else { loka(0); const m = a.g === 'h' ? 'h2' : a.g === 'u' ? 'h3' : 'p'; ut += `<${m}>${x}</${m}>` }
  }
  loka(0); return ut
}
/** Ein venjuleg lína fer inn í línuna sem bendillinn er í, annað verður að eigin línum. */
export const innskot = (x: string) => { const l = linur(x); return l.length === 1 && l[0].g === 'l' ? bitahtml(l[0].x) : blokkir(l) }
/** Bil milli efnisgreina kemur úr stílnum, svo auðar línur fara ekki með í skjalið. */
export const fyrirSkjal = (x: string) => linur(x).filter((l) => l.x.trim())
/** Læsilegur texti án merkja. */
export const hreint = (x: string) => linur(x).map((l) => (l.g === 'p' ? `${'  '.repeat(l.d)}• ` : l.g === 'n' ? `${'  '.repeat(l.d)}${l.n}. ` : '') + bitar(l.x).map((b) => b.x).join('')).join('\n')

const FELA = new Set(['STYLE', 'SCRIPT', 'HEAD', 'TITLE', 'META', 'LINK', 'TEMPLATE']), BLOKK = /^(P|DIV|H[1-6]|LI|TR|BLOCKQUOTE|PRE|SECTION|ARTICLE|TABLE|DT|DD)$/
interface Still { b: boolean; i: boolean; u: boolean }
interface Nu { m: string; b: { x: string; s: Still }[]; br: boolean }
/** Les ritilinn, eða það sem er límt inn úr Word, Google Docs eða vefsíðu, aftur í texta. */
export function lesa(rot: Element, limt = false): string {
  const ut: Nu[] = [], N: Still = { b: false, i: false, u: false }; let opin = false
  const opna = (m: string) => { const n: Nu = { m, b: [], br: false }; ut.push(n); opin = true; return n }
  const nu = (m: string) => (opin ? ut[ut.length - 1] : opna(m))
  const ganga = (n: Node, m: string, d: number, s: Still) => {
    if (n.nodeType === 3) {
      let t = (n.nodeValue ?? '').replace(/[\u200b\ufeff]/g, '').replace(/\u00a0/g, ' '); t = limt ? t.replace(/\s+/g, ' ') : t.replace(/[\r\n]+/g, ' ')
      if (!t || (limt && t === ' ' && !(opin && ut[ut.length - 1].b.length))) return
      let a = nu(m); if (a.br) a = opna(a.m)
      a.b.push({ x: t, s }); return
    }
    if (n.nodeType !== 1) return
    const e = n as HTMLElement, g = e.tagName, stil = limt ? e.getAttribute('style') ?? '' : ''
    if (FELA.has(g) || /mso-list:\s*ignore/i.test(stil)) return
    if (g === 'BR') { const a = nu(m); if (a.br) opna(a.m).br = true; else a.br = true; return }
    if (g === 'UL' || g === 'OL') { opin = false; e.childNodes.forEach((c) => ganga(c, '', d + 1, s)); opin = false; return }
    const st = { ...s }
    if (g === 'B' || g === 'STRONG') st.b = true
    if (g === 'I' || g === 'EM') st.i = true
    if (g === 'U') st.u = true
    const v = /font-weight:\s*(\w+)/i.exec(stil)?.[1], sk = /font-style:\s*(\w+)/i.exec(stil)?.[1]
    if (v) st.b = v === 'bold' || Number(v) >= 600
    if (sk) st.i = sk === 'italic'
    if (/text-decoration[^;]*underline/i.test(stil)) st.u = true
    if (!BLOKK.test(g)) { if ((g === 'TD' || g === 'TH') && opin && ut[ut.length - 1].b.length) ut[ut.length - 1].b.push({ x: '\t', s: N }); e.childNodes.forEach((c) => ganga(c, m, d, st)); return }
    let mm = m
    if (/^H\d$/.test(g)) mm = Number(g[1]) > 2 ? '## ' : '# '
    else if (g === 'LI') {
      const f = e.parentElement, dd = '  '.repeat(Math.min(Math.max(0, d - 1), DYPT))
      mm = f?.tagName === 'OL' ? `${dd}${[...f.children].filter((c) => c.tagName === 'LI').indexOf(e) + (Number(f.getAttribute('start')) || 1)}. ` : `${dd}- `
    } else { const w = /mso-list:[^;]*level(\d)/i.exec(stil); if (w) mm = `${'  '.repeat(Math.min(Number(w[1]) - 1, DYPT))}- ` }
    const fjoldi = ut.length; opin = false
    e.childNodes.forEach((c) => ganga(c, mm, d, st))
    if (ut.length === fjoldi && (!limt || g === 'P')) opna(mm)
    opin = false
  }
  rot.childNodes.forEach((c) => ganga(c, '', 0, N))
  return ut.map((l) => {
    const r: { x: string; s: Still }[] = []
    for (const a of l.b) { const s = l.m[0] === '#' ? { ...a.s, b: false } : a.s, e = r[r.length - 1]; if (e && e.s.b === s.b && e.s.i === s.i && e.s.u === s.u) e.x += a.x; else r.push({ x: a.x, s }) }
    // Merkin standa alltaf upp við staf, aldrei bil, annars lesast þau ekki sem merki.
    const skipt = r.flatMap(({ x, s }) => { const w = /^(\s*)([^]*?)(\s*)$/.exec(x)!; return [{ x: w[1], s: N }, { x: w[2], s }, { x: w[3], s: N }].filter((a) => a.x) })
    let nuna = N, t = ''
    for (const { x, s } of [...skipt, { x: '', s: N }]) { t += (s.b !== nuna.b ? '**' : '') + (s.i !== nuna.i ? '*' : '') + (s.u !== nuna.u ? '__' : '') + x.replace(/[\\*_]/g, '\\$&'); nuna = s }
    if (limt) t = t.trim()
    return l.m + (l.m ? t : verja(t))
  }).join('\n')
}
