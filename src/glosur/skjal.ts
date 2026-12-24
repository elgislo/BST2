import { bitar, blokkir, DYPT, E, fyrirSkjal, hreint, type Lina } from './snid'

/** Býr til Word-skjal (.docx) og HTML úr glósum, án utanaðkomandi pakka. */
export interface Kafli { nafn: string; x: string }

/** HTML fyrir afritun í Word eða Google Docs. */
export const html = (k: Kafli[]) => k.map(({ nafn, x }) => `<h1>${E(nafn)}</h1>${blokkir(fyrirSkjal(x))}`).join('')
export const texti = (k: Kafli[]) => k.map(({ nafn, x }) => `${nafn}\n\n${hreint(x).trim()}`).join('\n\n\n')

const T = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>\n', W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"', O = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', P = 'http://schemas.openxmlformats.org/package/2006'
const M = 'application/vnd.openxmlformats-officedocument.wordprocessingml.'
const mgr = (still: string, x: string, num = '') => `<w:p>${still ? `<w:pPr><w:pStyle w:val="${still}"/>${num}</w:pPr>` : ''}${bitar(x).map((b) => `<w:r>${b.b || b.i || b.u ? `<w:rPr>${b.b ? '<w:b/>' : ''}${b.i ? '<w:i/>' : ''}${b.u ? '<w:u w:val="single"/>' : ''}</w:rPr>` : ''}<w:t xml:space="preserve">${E(b.x).replace(/\t/g, '</w:t><w:tab/><w:t xml:space="preserve">')}</w:t></w:r>`).join('')}</w:p>`
const still = (id: string, n: string, p: string, r: string) => `<w:style w:type="paragraph" w:styleId="${id}"><w:name w:val="${n}"/><w:basedOn w:val="Normal"/><w:next w:val="${id.startsWith('List') ? id : 'Normal'}"/><w:qFormat/><w:pPr>${p}</w:pPr><w:rPr>${r}</w:rPr></w:style>`
const listi = (id: number, snid: (d: number) => [string, string]) => `<w:abstractNum w:abstractNumId="${id}"><w:multiLevelType w:val="hybridMultilevel"/>${Array.from({ length: DYPT + 1 }, (_, d) => { const [f, t] = snid(d); return `<w:lvl w:ilvl="${d}"><w:start w:val="1"/><w:numFmt w:val="${f}"/><w:lvlText w:val="${t}"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="${567 + d * 425}" w:hanging="340"/></w:pPr></w:lvl>` }).join('')}</w:abstractNum>`

export function docx(k: Kafli[]): Blob {
  // Hver númeraður listi fær eigið númer svo talningin byrji aftur á 1.
  const byrjun: number[] = []
  const lidur = (nuna: number[]) => (l: Lina) => {
    if (l.g === 'h' || l.g === 'u') return mgr(l.g === 'h' ? 'Heading2' : 'Heading3', l.x)
    if (l.g === 'l') return mgr('', l.x)
    if (l.g === 'n' && (l.n === 1 || !nuna[l.d])) { byrjun.push(l.d); nuna[l.d] = byrjun.length + 1 }
    return mgr(l.g === 'p' ? 'ListBullet' : 'ListNumber', l.x, `<w:numPr><w:ilvl w:val="${l.d}"/><w:numId w:val="${l.g === 'p' ? 1 : nuna[l.d]}"/></w:numPr>`)
  }
  const heiti = (n: string) => `<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t xml:space="preserve">${E(n)}</w:t></w:r></w:p>`
  const meginmal = k.map(({ nafn, x }) => heiti(nafn) + fyrirSkjal(x).map(lidur([])).join('')).join('')
  return zip([
    ['[Content_Types].xml', `${T}<Types xmlns="${P}/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/word/document.xml" ContentType="${M}document.main+xml"/><Override PartName="/word/styles.xml" ContentType="${M}styles+xml"/><Override PartName="/word/numbering.xml" ContentType="${M}numbering+xml"/><Override PartName="/word/footer1.xml" ContentType="${M}footer+xml"/></Types>`],
    ['_rels/.rels', `${T}<Relationships xmlns="${P}/relationships"><Relationship Id="rId1" Type="${O}/officeDocument" Target="word/document.xml"/></Relationships>`],
    ['word/_rels/document.xml.rels', `${T}<Relationships xmlns="${P}/relationships"><Relationship Id="rId1" Type="${O}/styles" Target="styles.xml"/><Relationship Id="rId2" Type="${O}/numbering" Target="numbering.xml"/><Relationship Id="rId3" Type="${O}/footer" Target="footer1.xml"/></Relationships>`],
    ['word/document.xml', `${T}<w:document ${W} xmlns:r="${O}"><w:body>${meginmal}<w:sectPr><w:footerReference w:type="default" r:id="rId3"/><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1417" w:right="1417" w:bottom="1417" w:left="1417" w:header="708" w:footer="708" w:gutter="0"/></w:sectPr></w:body></w:document>`],
    ['word/footer1.xml', `${T}<w:ftr ${W}><w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:fldChar w:fldCharType="begin"/></w:r><w:r><w:instrText xml:space="preserve"> PAGE </w:instrText></w:r><w:r><w:fldChar w:fldCharType="separate"/></w:r><w:r><w:t>1</w:t></w:r><w:r><w:fldChar w:fldCharType="end"/></w:r></w:p></w:ftr>`],
    ['word/styles.xml', `${T}<w:styles ${W}><w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Calibri" w:hAnsi="Calibri" w:cs="Calibri"/><w:sz w:val="22"/><w:lang w:val="is-IS"/></w:rPr></w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="140" w:line="276" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/><w:qFormat/></w:style>${still('Heading1', 'heading 1', '<w:keepNext/><w:pBdr><w:bottom w:val="single" w:sz="6" w:space="4" w:color="8C8C8C"/></w:pBdr><w:spacing w:before="480" w:after="200" w:line="240" w:lineRule="auto"/><w:outlineLvl w:val="0"/>', '<w:b/><w:sz w:val="36"/>')}${still('Heading2', 'heading 2', '<w:keepNext/><w:spacing w:before="280" w:after="100" w:line="240" w:lineRule="auto"/><w:outlineLvl w:val="1"/>', '<w:b/><w:sz w:val="28"/>')}${still('Heading3', 'heading 3', '<w:keepNext/><w:spacing w:before="200" w:after="80" w:line="240" w:lineRule="auto"/><w:outlineLvl w:val="2"/>', '<w:b/><w:color w:val="404040"/><w:sz w:val="24"/>')}${still('ListBullet', 'List Bullet', '<w:numPr><w:numId w:val="1"/></w:numPr><w:spacing w:after="60"/>', '')}${still('ListNumber', 'List Number', '<w:spacing w:after="60"/>', '')}</w:styles>`],
    ['word/numbering.xml', `${T}<w:numbering ${W}>${listi(0, (d) => ['bullet', d % 2 ? '–' : '•'])}${listi(1, (d) => [['decimal', 'lowerLetter', 'lowerRoman'][d % 3], `%${d + 1}.`])}<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num>${byrjun.map((d, i) => `<w:num w:numId="${i + 2}"><w:abstractNumId w:val="1"/><w:lvlOverride w:ilvl="${d}"><w:startOverride w:val="1"/></w:lvlOverride></w:num>`).join('')}</w:numbering>`],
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
