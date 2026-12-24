/** Býr til Word-skjal (.docx) og HTML úr glósum, án utanaðkomandi pakka. */
export interface Kafli { nafn: string; x: string }
type Lina = { g: 'h' | 'p' | 'l'; x: string }
const linur = (x: string): Lina[] => x.replace(/\s+$/, '').split('\n').map((l) => { const h = /^#+\s+(.*)$/.exec(l), p = /^\s*[-•*]\s+(.*)$/.exec(l); return h ? { g: 'h', x: h[1] } : p ? { g: 'p', x: p[1] } : { g: 'l', x: l } })
// Stýristafir eru ólöglegir í XML og myndu skemma skjalið.
const E = (s: string) => s.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export function html(k: Kafli[]) {
  return k.map(({ nafn, x }) => {
    let ut = `<h1>${E(nafn)}</h1>`, listi = false
    for (const l of linur(x)) {
      if (l.g === 'p' && !listi) { ut += '<ul>'; listi = true } else if (l.g !== 'p' && listi) { ut += '</ul>'; listi = false }
      ut += l.g === 'h' ? `<h2>${E(l.x)}</h2>` : l.g === 'p' ? `<li>${E(l.x)}</li>` : `<p>${E(l.x) || '<br>'}</p>`
    }
    return ut + (listi ? '</ul>' : '')
  }).join('')
}
export const texti = (k: Kafli[]) => k.map(({ nafn, x }) => `${nafn}\n\n${x.trim()}`).join('\n\n\n')

const T = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', O = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', P = 'http://schemas.openxmlformats.org/package/2006'
const M = 'application/vnd.openxmlformats-officedocument.wordprocessingml.'
const mgr = (still: string, x: string) => `<w:p>${still ? `<w:pPr><w:pStyle w:val="${still}"/></w:pPr>` : ''}${x ? `<w:r><w:t xml:space="preserve">${E(x).replace(/\t/g, '</w:t><w:tab/><w:t xml:space="preserve">')}</w:t></w:r>` : ''}</w:p>`
const still = (id: string, n: string, p: string, r: string) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${n}"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:qFormat/><w:pPr>${p}</w:pPr><w:rPr>${r}</w:rPr></w:style>`

export function docx(k: Kafli[]): Blob {
  const meginmal = k.map(({ nafn, x }) => mgr('Heading1', nafn) + linur(x).map((l) => mgr(l.g === 'h' ? 'Heading2' : l.g === 'p' ? 'ListBullet' : '', l.x)).join('')).join('')
  return zip([
    ['[Content_Types].xml', `${T}<Types xmlns="${P}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="${M}document.main+xml"/><Override PartName="/word/styles.xml" ContentType="${M}styles+xml"/><Override PartName="/word/numbering.xml" ContentType="${M}numbering+xml"/></Types>`],
    ['_rels/.rels', `${T}<Relationships xmlns="${P}/relationships"><Relationship Id="rId1" Type="${O}/officeDocument" Target="word/document.xml"/></Relationships>`],
    ['word/_rels/document.xml.rels', `${T}<Relationships xmlns="${P}/relationships"><Relationship Id="rId1" Type="${O}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${O}/numbering" Target="numbering.xml"/></Relationships>`],
    ['word/document.xml', `${T}<w:document ${W}><w:body>${meginmal}<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1417" w:right="1417" w:bottom="1417" w:left="1417" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`],
    ['word/styles.xml', `${T}<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:lang w:val="is-IS"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="120" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${still('Heading1', 'heading 1', '<w:keepNext/><w:spacing w:before="360" w:after="120"/><w:outlineLvl w:val="0"/>', '<w:b/><w:sz w:val="34"/>')}${still('Heading2', 'heading 2', '<w:keepNext/><w:spacing w:before="240" w:after="80"/><w:outlineLvl w:val="1"/>', '<w:b/><w:sz w:val="26"/>')}${still('ListBullet', 'List Bullet', '<w:numPr><w:numId w:val="1"/></w:numPr><w:spacing w:after="40"/>', '')}</w:styles>`],
    ['word/numbering.xml', `${T}<w:numbering ${W}><w:abstractNum w:abstractNumId="0"><w:multiLevelType w:val="hybridMultilevel"/><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/><w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="568" w:hanging="284"/></w:pPr></w:lvl></w:abstractNum><w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>`],
  ])
}

const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0 })
const crc = (b: Uint8Array) => { let c = 0xffffffff; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0 }
/** Óþjappað zip-safn. Word og Google Docs lesa það eins og hvert annað docx. */
function zip(skrar: [string, string][]): Blob {
  const e = new TextEncoder(), ut: Uint8Array<ArrayBuffer>[] = [], skra: Uint8Array<ArrayBuffer>[] = []; let stadur = 0
  const d = new Date(), dags = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate(), timi = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)
  const haus = (mid: boolean, n: Uint8Array, b: Uint8Array, c: number) => {
    const h = new Uint8Array((mid ? 46 : 30) + n.length), v = new DataView(h.buffer), o = mid ? 2 : 0
    v.setUint32(0, mid ? 0x02014b50 : 0x04034b50, true); if (mid) v.setUint16(4, 20, true)
    v.setUint16(4 + o, 20, true); v.setUint16(6 + o, 0x0800, true); v.setUint16(10 + o, timi, true); v.setUint16(12 + o, dags, true); v.setUint32(14 + o, c, true); v.setUint32(18 + o, b.length, true); v.setUint32(22 + o, b.length, true); v.setUint16(26 + o, n.length, true)
    if (mid) v.setUint32(42, stadur, true)
    h.set(n, mid ? 46 : 30); return h
  }
  for (const [nafn, x] of skrar) { const n = e.encode(nafn), b = e.encode(x) as Uint8Array<ArrayBuffer>, c = crc(b), h = haus(false, n, b, c); skra.push(haus(true, n, b, c)); ut.push(h, b); stadur += h.length + b.length }
  const endi = new Uint8Array(22), v = new DataView(endi.buffer), l = skra.reduce((s, x) => s + x.length, 0)
  v.setUint32(0, 0x06054b50, true); v.setUint16(8, skrar.length, true); v.setUint16(10, skrar.length, true); v.setUint32(12, l, true); v.setUint32(16, stadur, true)
  return new Blob([...ut, ...skra, endi], { type: M + 'document' })
}
