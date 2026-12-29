import type { ReactNode } from 'react'
import { H } from '../../components/Smatt'
import type { Horn } from '../../svid/Leiksvid'
import { stada, type Drog, type Limir, type Vodvi } from './likan'
import type { Tog } from './Likami'

export type Hl = 'v' | 'h' | 'b'
export type Togar = [Vodvi[], Tog, Hl]
export interface Lykill { t: number; s: Float32Array; f: number }
/** `thett`: í lok skrefsins liggja vöðvarnir þétt á skjánum, svo nöfnin fara sitt hvorum megin. Talan segir hve mörg komast fyrir á síma. */
export interface Fasi { n: string; t: ReactNode; togar: Togar[]; thett?: 1 | 2 }
/** Hnappurinn er spurning og textinn svarar: hvað gerist, af hverju og hvenær það kemur fyrir fólk. */
export interface Bilun { hnappur: string; t: ReactNode; burt: Vodvi[]; lyk?: Lykill[]; hlid?: Hl; breyta?: boolean }
/** `sp` er spurningin sem hreyfingin svarar. Hún stendur kyrr á meðan skrefin líða. Seinni gerðin er á síma, þar sem ein lína sést. */
export interface Hreyfing { id: string; n: string; sp: [string, string]; lyk: Lykill[]; fasar: Fasi[]; bilanir: Bilun[]; horn: Horn; hlutur?: 'stoll' | 'hurd' | 'bolli' | 'kassi' | 'skrufa' | 'handfang'; jafnt?: boolean; ganga?: boolean }

export const FJOR: Vodvi[] = ['laer_beini', 'laer_ytri', 'laer_innri', 'laer_mid'], AFTANLAERIS: Vodvi[] = ['tvihofdi_langi', 'halfsin', 'halfhimna'], KALFI: Vodvi[] = ['kalf_innri', 'kalf_ytri', 'solavodvi'], MJADMARB: Vodvi[] = ['lendi', 'mjadmarskal'], HLIDARM: Vodvi[] = ['thjo_mid', 'thjo_litli'], RIST: Vodvi[] = ['skoflung_fr', 'taerettir', 'storuta_rettir']
export const HETTA: Vodvi[] = ['ofankamb', 'nedankamb', 'litli_sival', 'undirherda'], TVI: Vodvi[] = ['tvi_langi', 'tvi_stutti'], THRI: Vodvi[] = ['thri_langi', 'thri_ytri', 'thri_innri'], DJUPK: Vodvi[] = ['skoflung_aft', 'storuta_beygir', 'tabeygir'], RETTA: Vodvi[] = ['ulr_langi', 'ulr_stutti'], GRIP: Vodvi[] = ['fing_grunnur', 'fing_djupur', 'thumalbeygir'], SKA: Vodvi[] = ['skavodvi_ytri', 'skavodvi_innri']
/** Lyklar: [tími, staða, fasi fram að næsta lykli]. */
const L = (...r: [number, Drog, number][]): Lykill[] => r.map(([t, s, f]) => ({ t, s: stada(s), f }))

// ---- Stellingar
const SEST: Drog = { rot: [2, 0, 0], b: { mx: -88, hne: 88, flatt: true, ox: -28, olnb: 42, velta: 90 } }
const HALLA: Drog = { rot: [32, 0, 0], bak: [12, 0, 0], hofud: [-22, 0, 0], b: { mx: -119, hne: 102, flatt: true, ox: -30, olnb: 30, velta: 80 } }
const HALFA: Drog = { rot: [30, 0, 0], bak: [8, 0, 0], hofud: [-18, 0, 0], b: { mx: -86, hne: 74, flatt: true, ox: -34, olnb: 24, velta: 80 } }
const KROPP: Drog = { rot: [34, 0, 0], bak: [8, 0, 0], hofud: [-18, 0, 0], b: { mx: -124, hne: 116, mz: 10, flatt: true, ox: -52, olnb: 18, velta: 70, fi: 30, kj: 40 } }
const LOFT: Drog = { rot: [3, 0, 0], b: { ox: -32, olnb: 62, velta: 70, fi: 30, kj: 40 } }
const BEINF: Drog = { rot: [66, 0, 0], bak: [34, 0, 0], hofud: [-22, 0, 0], b: { mx: -72, hne: 6, flatt: true, ox: -84, olnb: 8, velta: 70, fi: 30, kj: 40 } }
const HALFB: Drog = { rot: [36, 0, 0], bak: [20, 0, 0], hofud: [-16, 0, 0], b: { mx: -40, hne: 4, flatt: true, ox: -56, olnb: 30, velta: 70, fi: 30, kj: 40 } }
const LIGG: Drog = { rot: [-90, 0, 0], lagt: 1, b: { mx: -38, hne: 74, okkli: 26, ox: -18, olnb: 40, velta: 60 } }
const LYFTH: Drog = { rot: [-90, 0, 0], hofud: [34, 0, 0], bak: [8, 0, 0], lagt: 1, b: { mx: -38, hne: 74, okkli: 26, ox: -24, olnb: 40, velta: 60 } }
const UPPI: Drog = { rot: [-22, 0, 0], hofud: [6, 0, 0], bak: [32, 0, 0], lagt: 1, b: { mx: -106, hne: 74, okkli: 26, ox: -58, olnb: 30, velta: 60 } }
// Gangur: mjöðm, hné, ökkli og tær vinstri fótar á átta stöðum í skrefinu.
const GP = [0, 0.12, 0.3, 0.5, 0.62, 0.75, 0.88, 1], GM = [28, 24, 4, -12, 0, 22, 30, 28], GH = [4, 18, 7, 10, 42, 62, 30, 4], GO = [0, 6, -5, -4, 20, 4, -1, 0], GT = [0, 0, 0, 18, 12, 0, 6, 0]
const urGangi = (A: number[], u: number) => { const x = ((u % 1) + 1) % 1; let i = 0; while (GP[i + 1] < x) i++; const k = (x - GP[i]) / (GP[i + 1] - GP[i]), s = k * k * (3 - 2 * k); return A[i] + (A[i + 1] - A[i]) * (k * 0.5 + s * 0.5) }
export const fasiGangs = (u: number) => { const x = ((u % 1) + 1) % 1; return x < 0.4 ? 0 : x < 0.62 ? 1 : 2 }
function gangur(gerd: '' | 'grind' | 'rist'): Lykill[] {
  const n = 24, ut: Lykill[] = []
  for (let i = 0; i <= n; i++) {
    const u = i / n, fotur = (x: number, vinstri: boolean): Limir => ({ mx: -urGangi(GM, x), hne: urGangi(GH, x) + (gerd === 'rist' && vinstri ? 16 * (fasiGangs(x) === 2 ? Math.sin(((x - 0.62) / 0.38) * Math.PI) : 0) : 0), okkli: gerd === 'rist' && vinstri && (x % 1) > 0.6 ? 34 : urGangi(GO, x), ta: urGangi(GT, x), ox: urGangi(GM, x + 0.5) * -0.75 + 6, olnb: 22, velta: 80 })
    const st = Math.sin(Math.min(1, u / 0.6) * Math.PI) * (u < 0.6 ? 1 : 0), halli = gerd === 'grind' ? -13 * st : -2 * st + 2 * (u > 0.5 ? Math.sin(Math.min(1, (u - 0.5) / 0.5) * Math.PI) : 0), v = fotur(u, true), h = fotur(u + 0.5, false)
    // Þegar grindin sígur hægra megin hallast lærið sem staðið er á inn á við.
    v.mz = -halli; h.mz = gerd === 'grind' ? halli * 0.4 : 0
    ut.push({ t: u * 2.6, s: stada({ rot: [3, 6 * Math.cos(u * 6.283), halli], bak: [0, -9 * Math.cos(u * 6.283), gerd === 'grind' ? 15 * st : -halli], hofud: [0, 3 * Math.cos(u * 6.283), 0], laust: 3, v, h }), f: fasiGangs(u) })
  }
  return ut
}
const h = (fra: [number, number, number], a: [number, number, number]): Horn => ({ fra, a })
const HEILL = h([5.6, 1.1, 9.4], [0, 0.05, 0])

export const HREYFINGAR: Hreyfing[] = [
  { id: 'standa', n: 'Standa upp', sp: ['Hvaða vöðvar koma þér upp úr stólnum?', 'Hvað reisir þig upp?'], hlutur: 'stoll', horn: h([8.8, 0.9, 5.2], [0, -0.1, -0.2]),
    lyk: L([0, SEST, 0], [1.5, HALLA, 1], [2.1, HALFA, 1], [3.4, { rot: [2, 0, 0] }, 2], [4.8, { rot: [2, 0, 0] }, 3], [6.2, HALFA, 3], [6.9, HALLA, 3], [7.9, SEST, 3], [8.4, SEST, 0]),
    fasar: [
      { n: 'Halla sér fram', togar: [[MJADMARB, 's', 'b']], t: <>Þunginn þarf að komast yfir fæturna. Vöðvarnir framan á mjöðminni toga bolinn fram. <H b="TG 141" /></> },
      { n: 'Rísa', togar: [[['thjo_stori'], 's', 'b'], [FJOR, 's', 'b'], [AFTANLAERIS, 's', 'b']], t: <>Stóri rassvöðvinn réttir úr mjöðminni og fjórhöfðinn úr hnénu. <H b="TG 142–144" /></> },
      { n: 'Standa', togar: [[['reifarstrekkir', 'laerisreif'], 'k', 'b']], t: <>Nú vinna vöðvarnir lítið. Liðbönd og lærisreifin utan á lærinu halda mjöðm og hné réttum. <H b="TG 137" /></> },
      { n: 'Setjast', thett: 2, togar: [[FJOR, 'l', 'b'], [['thjo_stori'], 'l', 'b']], t: <>Sömu vöðvar halda nú aftur af þyngdaraflinu. Þeir toga og lengjast um leið. <H b="TG 30, 143" /></> },
    ],
    bilanir: [{ hnappur: 'Hvað ef fjórhöfðinn virkar ekki?', burt: FJOR, lyk: L([0, SEST, 0], [1.5, HALLA, 1], [2.2, { ...HALLA, rot: [38, 0, 0], b: { ...HALLA.b, mx: -118, hne: 96 } }, 1], [3.2, HALLA, 1], [4.6, SEST, 1], [5.2, SEST, 0]), t: <>Þú kemst ekki upp. Hnéð réttist ekki undir þunganum, svo hendurnar þurfa að ýta á stólarmana. Fjórhöfðinn rýrnar mjög hratt eftir meiðsli í hné eða langa rúmlegu. <H b="TG 131, 143–144" /></> }] },
  { id: 'ganga', n: 'Ganga', sp: ['Hvaða vöðvar koma þér áfram?', 'Hvað ber þig áfram?'], horn: h([8.6, 0.6, 5.6], [0, -0.55, 0]), lyk: gangur(''), jafnt: true, ganga: true,
    fasar: [
      { n: 'Vinstri fótur ber þig', togar: [[HLIDARM, 'k', 'v'], [['langi_adf', 'stori_adf'], 'k', 'v'], [FJOR, 'k', 'v']], t: <>Rassvöðvarnir utan á mjöðminni halda grindinni láréttri á meðan hinn fóturinn er á lofti. <H b="TG 138–139" /></> },
      { n: 'Spyrna', togar: [[KALFI, 's', 'v'], [['hasin'], 's', 'v']], t: <>Kálfinn lyftir hælnum og ýtir þér áfram. <H b="TG 144–145" /></> },
      { n: 'Sveifla', togar: [[MJADMARB, 's', 'v'], [AFTANLAERIS, 's', 'v'], [RIST, 's', 'v']], t: <>Lærið fer fram, hnéð beygist og ristin lyftist svo tærnar rekist ekki í gólfið. <H b="TG 140–142" /></> },
    ],
    bilanir: [
      { hnappur: 'Hvað ef miðlægi rassvöðvinn virkar ekki?', burt: HLIDARM, hlid: 'v', lyk: gangur('grind'), t: <>Grindin sígur hægra megin þegar þú stígur í vinstri fótinn, því ekkert heldur henni láréttri. Þetta heitir teikn Trendelenburgs og sést til dæmis eftir brot á lærleggshálsi. <H b="TG 138" /></> },
      { hnappur: 'Hvað ef dálkstaugin skaddast?', burt: [...RIST, 'dalk_langi', 'dalk_stutti'], hlid: 'v', lyk: gangur('rist'), t: <>Fóturinn lafir og tærnar dragast, því vöðvarnir sem lyfta ristinni fá engin boð. Taugin liggur rétt undir húðinni utan á hnénu og skaddast þar auðveldlega. <H b="TG 159" /></> },
    ] },
  { id: 'taer', n: 'Upp á tær', sp: ['Hvaða vöðvar lyfta þér upp á tær?', 'Hvað lyftir hælunum?'], horn: h([5.4, -0.9, -6.2], [0, -1.35, 0]),
    lyk: L([0, {}, 0], [1.3, { rot: [2, 0, 0], b: { okkli: 32, ta: 34, mx: -2 } }, 1], [2.6, { rot: [2, 0, 0], b: { okkli: 32, ta: 34, mx: -2 } }, 2], [4.2, {}, 2], [4.9, {}, 0]),
    fasar: [
      { n: 'Lyfta hælunum', togar: [[KALFI, 's', 'b'], [['hasin'], 's', 'b'], [DJUPK, 's', 'b']], t: <>Kálfatvíhöfði og sólavöðvi toga saman í hásinina. Hælbeinið virkar eins og vogarstöng. <H b="TG 145" /></> },
      { n: 'Halda', togar: [[KALFI, 'k', 'b'], [['hasin'], 'k', 'b'], [DJUPK, 'k', 'b']], t: <>Vöðvarnir toga áfram en lengdin breytist ekki. <H b="TG 30" /></> },
      { n: 'Síga niður', togar: [[KALFI, 'l', 'b'], [['hasin'], 'l', 'b']], t: <>Kálfinn hemlar á leiðinni niður og lengist á meðan. <H b="TG 145" /></> },
    ],
    bilanir: [{ hnappur: 'Hvað ef hásinin slitnar?', burt: ['hasin', ...KALFI], lyk: L([0, {}, 0], [1.3, { rot: [3, 0, 0], b: { okkli: 4, ta: 3, mx: -3 } }, 0], [2.2, {}, 0], [3, {}, 0]), t: <>Hælarnir fara hvergi, því togið frá kálfanum nær ekki lengur í hælbeinið. Fólk finnur eins og högg rétt ofan við hælinn. Þetta kemur fyrir í tennis og öðrum íþróttum þar sem spyrnt er fast, og stundum á miðjum aldri þegar sinin hefur veikst. <H b="TG 145" /></> }] },
  { id: 'lyfta', n: 'Lyfta handlegg', sp: ['Hvaða vöðvar lyfta hendinni upp fyrir höfuð?', 'Hvað lyftir hendinni?'], horn: h([3.8, 2.6, -8.2], [0.3, 1.75, 0]),
    lyk: L([0, { b: { oz: 4 } }, 0], [0.7, { v: { oz: 26, olnb: 4 } }, 1], [2.2, { v: { oz: 168, olnb: 6, oy: 30 } }, 2], [3.3, { v: { oz: 168, olnb: 6, oy: 30 } }, 3], [5, { b: { oz: 4 } }, 3], [5.6, { b: { oz: 4 } }, 0]),
    fasar: [
      { n: 'Af stað', togar: [[['ofankamb'], 's', 'v'], [['nedankamb', 'litli_sival', 'undirherda'], 'k', 'v']], t: <>Ofankambsvöðvinn byrjar. Hinir þrír í snúningshettunni halda kúlunni kyrri í skálinni. <H b="TG 87" /></> },
      { n: 'Upp fyrir höfuð', togar: [[['axl_mid', 'axl_fram', 'axl_aftur'], 's', 'v'], [['sjal_efri', 'sjal_nedri', 'sag'], 's', 'v'], [HETTA, 'k', 'v']], t: <>Axlarvöðvinn lyftir. Sjalvöðvi og sagvöðvi snúa herðablaðinu, annars stoppar höndin of snemma. <H b="TG 83–85, 89" /></> },
      { n: 'Halda uppi', togar: [[['axl_mid', 'axl_fram', 'axl_aftur'], 'k', 'v'], [['sjal_efri', 'sjal_nedri', 'sag'], 'k', 'v'], [HETTA, 'k', 'v']], t: <>Vöðvarnir toga án þess að styttast. <H b="TG 30" /></> },
      { n: 'Síga niður', togar: [[['axl_mid', 'axl_fram', 'axl_aftur'], 'l', 'v'], [['sjal_efri', 'sjal_nedri', 'sag'], 'l', 'v']], t: <>Axlarvöðvinn hemlar alla leið. Ef hann sleppti dytti handleggurinn. <H b="TG 88–89" /></> },
    ],
    bilanir: [{ hnappur: 'Hvað ef holhandartaugin skaddast?', burt: ['axl_mid', 'axl_fram', 'axl_aftur', 'litli_sival'], hlid: 'v', lyk: L([0, { b: { oz: 4 } }, 0], [0.8, { v: { oz: 22, hl: 22 }, bak: [0, 0, 5] }, 1], [1.8, { v: { oz: 24, hl: 24 }, bak: [0, 0, 6] }, 1], [2.8, { b: { oz: 4 } }, 1], [3.4, { b: { oz: 4 } }, 0]), t: <>Höndin lyftist varla frá síðunni, því axlarvöðvinn fær engin boð. Taugin liggur þétt um hálsinn á upphandleggnum og getur skaddast þegar hann brotnar eða öxlin fer úr lið. <H b="TG 123" /></> }] },
  { id: 'yta', n: 'Ýta hurð', sp: ['Hvaða vöðvar ýta á hurðina?', 'Hvað ýtir á hurðina?'], hlutur: 'hurd', horn: h([8.2, 2.6, 0.6], [0, 0.85, 0.5]),
    lyk: L([0, { rot: [3, 0, 0], v: { ox: -28, oz: 12, olnb: 118, velta: 90, ux: 62, fi: 4, kj: 6, hf: -8 }, h: {} }, 0], [1.5, { rot: [8, 0, 0], v: { ox: -86, oz: 4, olnb: 8, velta: 90, ux: 66, fi: 4, kj: 6, hf: 20 } }, 1], [2.6, { rot: [8, 0, 0], v: { ox: -86, oz: 4, olnb: 8, velta: 90, ux: 66, fi: 4, kj: 6, hf: 20 } }, 2], [4, { rot: [3, 0, 0], v: { ox: -28, oz: 12, olnb: 118, velta: 90, ux: 62, fi: 4, kj: 6, hf: -8 } }, 2], [4.4, { rot: [3, 0, 0], v: { ox: -28, oz: 12, olnb: 118, velta: 90, ux: 62, fi: 4, kj: 6, hf: -8 } }, 0]),
    fasar: [
      { n: 'Ýta', togar: [[['sag', 'brjost_litli'], 's', 'v'], [['axl_fram', 'brjost_efri', 'krummi'], 's', 'v'], [THRI, 's', 'v']], t: <>Þrír liðir vinna saman. Sagvöðvinn dregur herðablaðið fram, öxlin beygist og þríhöfðinn réttir olnbogann. <H b="TG 85, 97" /></> },
      { n: 'Halda á móti', togar: [[['sag', 'brjost_litli'], 'k', 'v'], [['axl_fram', 'brjost_efri', 'krummi'], 'k', 'v'], [THRI, 'k', 'v']], t: <>Hurðin stendur kyrr og lengd vöðvanna breytist ekki. <H b="TG 30" /></> },
      { n: 'Slaka', togar: [], t: <>Höndin kemur til baka án þess að ýta.</> },
    ],
    bilanir: [{ hnappur: 'Hvað ef sagvöðvinn virkar ekki?', burt: ['sag'], hlid: 'v', lyk: L([0, { rot: [3, 0, 0], v: { ox: -28, oz: 12, olnb: 118, velta: 90, ux: 62, fi: 4, kj: 6, hf: -8 } }, 0], [1.5, { rot: [6, 0, 0], v: { ox: -80, oz: 4, olnb: 14, velta: 90, ux: 62, fi: 4, kj: 6, hf: -34 } }, 1], [3, { rot: [6, 0, 0], v: { ox: -80, oz: 4, olnb: 14, velta: 90, ux: 62, fi: 4, kj: 6, hf: -34 } }, 1], [4.2, { rot: [3, 0, 0], v: { ox: -28, oz: 12, olnb: 118, velta: 90, ux: 62, fi: 4, kj: 6, hf: -8 } }, 0]), t: <>Herðablaðið stendur út eins og vængur, því ekkert heldur innri brún þess að rifjunum. Taugin í vöðvann liggur grunnt undir húðinni á síðunni og getur því skaddast. <H b="Gr 727" /></> }] },
  { id: 'toga', n: 'Toga að sér', sp: ['Hvaða vöðvar toga handfangið að þér?', 'Hvað togar að þér?'], hlutur: 'handfang', horn: h([5.4, 2.4, -6.8], [0.1, 1.05, 0.2]),
    lyk: L([0, { rot: [6, 0, 0], v: { ox: -84, oz: 2, olnb: 8, velta: 80, fi: 62, kj: 74, th: 40, hf: 18 } }, 0], [1.5, { rot: [0, 0, 0], v: { ox: 24, oz: 10, olnb: 112, velta: 80, fi: 62, kj: 74, th: 40, hf: -20 } }, 1], [3.4, { rot: [6, 0, 0], v: { ox: -84, oz: 2, olnb: 8, velta: 80, fi: 62, kj: 74, th: 40, hf: 18 } }, 1], [3.9, { rot: [6, 0, 0], v: { ox: -84, oz: 2, olnb: 8, velta: 80, fi: 62, kj: 74, th: 40, hf: 18 } }, 0]),
    fasar: [
      { n: 'Toga', togar: [[['tigul', 'sjal_mid'], 's', 'v'], [['breidi', 'axl_aftur'], 's', 'v'], [[...TVI, 'armbeygir'], 's', 'v']], t: <>Herðablaðið fer að hryggnum, breiði bakvöðvinn dregur handlegginn aftur og olnboginn beygist. <H b="TG 97" /></> },
      { n: 'Gefa eftir', togar: [[['tigul', 'sjal_mid'], 'l', 'v'], [['breidi', 'axl_aftur'], 'l', 'v'], [[...TVI, 'armbeygir'], 'l', 'v']], t: <>Handfangið togar á móti. Sömu vöðvar halda aftur af því og lengjast. <H b="TG 30" /></> },
    ], bilanir: [] },
  { id: 'bolli', n: 'Fá sér sopa', sp: ['Hvaða vöðvar koma bollanum að munninum?', 'Hvað lyftir bollanum?'], hlutur: 'bolli', horn: h([3.6, 2.1, 4.9], [0.3, 1.5, 0.35]),
    lyk: L([0, { v: { ox: -8, oz: 6, olnb: 88, velta: 88, ux: 16, fi: 52, kj: 62, th: 44 } }, 0], [1.6, { hofud: [-6, 6, 0], v: { ox: -44, oz: 16, oy: -29, olnb: 128, velta: 88, ux: 14, fi: 52, kj: 62, th: 44 } }, 1], [2.8, { hofud: [-16, 6, 0], v: { ox: -50, oz: 20, oy: -27, olnb: 130, velta: 88, ux: 14, fi: 52, kj: 62, th: 44 } }, 2], [4.6, { v: { ox: -8, oz: 6, olnb: 88, velta: 88, ux: 16, fi: 52, kj: 62, th: 44 } }, 2], [5, { v: { ox: -8, oz: 6, olnb: 88, velta: 88, ux: 16, fi: 52, kj: 62, th: 44 } }, 0]),
    fasar: [
      { n: 'Lyfta bollanum', togar: [[[...TVI, 'armbeygir', 'sveifar'], 's', 'v'], [[...RETTA, 'ulr_oln'], 'k', 'v'], [GRIP, 'k', 'v']], t: <>Beygivöðvarnir lyfta. Úlnliðsréttirnir halda hendinni stöðugri svo ekkert hellist niður. <H b="TG 30, 95, 104" /></> },
      { n: 'Halda kyrru', togar: [[[...TVI, 'armbeygir', 'sveifar'], 'k', 'v'], [[...RETTA, 'ulr_oln'], 'k', 'v'], [GRIP, 'k', 'v']], t: <>Vöðvarnir toga en lengdin er sú sama. <H b="TG 30" /></> },
      { n: 'Leggja frá sér', togar: [[[...TVI, 'armbeygir', 'sveifar'], 'l', 'v'], [[...RETTA, 'ulr_oln'], 'k', 'v'], [GRIP, 'k', 'v']], t: <>Þyngdaraflið gæti séð um þetta en þá skylli bollinn í borðið. Tvíhöfðinn hemlar. <H b="TG 30, 94" /></> },
    ],
    bilanir: [{ hnappur: 'Hvað ef geislabeinstaugin skaddast?', burt: [...RETTA, 'ulr_oln', 'fingrettir', 'sveifar'], hlid: 'v', lyk: L([0, { v: { ox: -8, oz: 6, olnb: 88, velta: 128, ux: -58, fi: 26, kj: 30, th: 20 } }, 0], [1.8, { v: { ox: -26, oz: 10, olnb: 108, velta: 128, ux: -62, fi: 26, kj: 30, th: 20 } }, 1], [3.4, { v: { ox: -8, oz: 6, olnb: 88, velta: 128, ux: -58, fi: 26, kj: 30, th: 20 } }, 0], [3.8, { v: { ox: -8, oz: 6, olnb: 88, velta: 128, ux: -58, fi: 26, kj: 30, th: 20 } }, 0]), t: <>Höndin hangir, því vöðvarnir sem rétta úlnliðinn fá engin boð. Þá verður gripið líka máttlítið. Taugin liggur í gróf á miðjum upphandlegg og skaddast oftast þegar hann brotnar. <H b="TG 104, 123" /></> }] },
  { id: 'skrufa', n: 'Skrúfa', sp: ['Hvaða vöðvar snúa skrúfjárninu?', 'Hvað snýr hendinni?'], hlutur: 'skrufa', horn: h([3.4, 1.6, 4.3], [0.45, 1.05, 0.6]),
    lyk: L([0, { v: { ox: -6, oz: 6, olnb: 92, velta: 150, fi: 62, kj: 74, th: 40 } }, 0], [1.4, { v: { ox: -6, oz: 6, olnb: 92, velta: 8, fi: 62, kj: 74, th: 40 } }, 1], [2.8, { v: { ox: -6, oz: 6, olnb: 92, velta: 150, fi: 62, kj: 74, th: 40 } }, 1], [3.1, { v: { ox: -6, oz: 6, olnb: 92, velta: 150, fi: 62, kj: 74, th: 40 } }, 0]),
    fasar: [
      { n: 'Lófinn upp', togar: [[TVI, 's', 'v'], [['retthverfir'], 's', 'v'], [GRIP, 'k', 'v']], t: <>Sin tvíhöfðans er vafin um geislabeinið og snýr því til baka. Hann er sterkastur með beygðan olnboga. <H b="TG 94, 101; Gr 754" /></> },
      { n: 'Lófinn niður', togar: [[['sivali_rang', 'ferkant_rang'], 's', 'v'], [GRIP, 'k', 'v']], t: <>Þessi stefna er veikari. Þess vegna eru flestar skrúfur hertar með því að snúa lófanum upp með hægri hendi. <H b="TG 100–101" /></> },
    ], bilanir: [] },
  { id: 'setjast', n: 'Setjast upp', sp: ['Hvaða vöðvar koma þér upp úr legu?', 'Hvað reisir bolinn?'], horn: h([9.6, 1.4, 3.2], [0, -1.35, 0]),
    lyk: L([0, LIGG, 0], [0.9, LYFTH, 1], [2.4, UPPI, 2], [3.2, UPPI, 2], [5, LYFTH, 2], [5.6, LIGG, 2], [6.1, LIGG, 0]),
    fasar: [
      { n: 'Höfuðið fyrst', thett: 2, togar: [[['langi_kvid'], 'k', 'b'], [['hofudvendir'], 's', 'b']], t: <>Höfuðvendirnir lyfta höfðinu. Langi kviðvöðvinn heldur brjóstkassanum föstum á meðan. <H b="TG 168–169" /></> },
      { n: 'Bolurinn upp', togar: [[['langi_kvid', ...SKA], 's', 'b'], [MJADMARB, 's', 'b']], t: <>Kviðvöðvarnir beygja hrygginn og vöðvarnir framan á mjöðminni toga grindina upp. <H b="TG 141, 166" /></> },
      { n: 'Leggjast', togar: [[['langi_kvid', ...SKA], 'l', 'b'], [MJADMARB, 'l', 'b']], t: <>Sömu vöðvar hemla niður á gólf. <H b="TG 30" /></> },
    ],
    bilanir: [{ hnappur: 'Hvað ef kviðvöðvarnir virka ekki?', burt: ['langi_kvid', ...SKA], lyk: L([0, LIGG, 0], [1, { ...LYFTH, bak: [2, 0, 0], hofud: [22, 0, 0] }, 0], [2, LIGG, 0], [2.6, LIGG, 0]), t: <>Aðeins höfuðið lyftist, því ekkert togar bringubeinið að grindinni. Eftir kviðaðgerð eða seint á meðgöngu eru vöðvarnir máttlitlir og erfitt að setjast beint upp. Þá er léttara að velta sér á hliðina og ýta sér upp með hendinni. <H b="TG 166, 168" /></> }] },
  { id: 'hofud', n: 'Snúa höfðinu', sp: ['Hvaða vöðvar snúa höfðinu?', 'Hvað snýr höfðinu?'], horn: h([1.6, 2.7, 5.4], [0.05, 2.1, 0]),
    lyk: L([0, {}, 0], [1.2, { hofud: [0, 58, 0], bak: [0, 4, 0] }, 1], [3.6, { hofud: [0, -58, 0], bak: [0, -4, 0] }, 0], [4.8, {}, 0]),
    fasar: [
      { n: 'Til vinstri', togar: [[['hofudvendir'], 's', 'h'], [['reimavodvi'], 's', 'v']], t: <>Hægri höfuðvendir togar höfuðið til vinstri. Vinstri reimarvöðvi aftan á hálsinum hjálpar til. <H b="TG 169" /></> },
      { n: 'Til hægri', togar: [[['hofudvendir'], 's', 'v'], [['reimavodvi'], 's', 'h']], t: <>Nú skipta þeir um hlutverk. Höfuðvendirinn snýr alltaf í gagnstæða átt við sjálfan sig. <H b="TG 169" /></> },
    ], bilanir: [] },
  { id: 'snua', n: 'Snúa bolnum', sp: ['Hvaða vöðvar snúa bolnum?', 'Hvað snýr bolnum?'], horn: h([3, 1.4, 8], [0, 0.35, 0]),
    lyk: L([0, { b: { ox: -30, olnb: 88, velta: 60 } }, 0], [1.3, { bak: [0, 38, 0], hofud: [0, 14, 0], b: { ox: -30, olnb: 88, velta: 60 } }, 1], [3.9, { bak: [0, -38, 0], hofud: [0, -14, 0], b: { ox: -30, olnb: 88, velta: 60 } }, 0], [5.2, { b: { ox: -30, olnb: 88, velta: 60 } }, 0]),
    fasar: [
      { n: 'Til vinstri', togar: [[['skavodvi_ytri'], 's', 'h'], [['skavodvi_innri'], 's', 'v']], t: <>Ytri skávöðvinn hægra megin og innri skávöðvinn vinstra megin mynda eina samfellda ól yfir kviðinn. <H b="TG 166" /></> },
      { n: 'Til hægri', togar: [[['skavodvi_ytri'], 's', 'v'], [['skavodvi_innri'], 's', 'h']], t: <>Bolurinn snýst alltaf í átt að innri skávöðvanum sem togar. <H b="TG 166" /></> },
    ], bilanir: [] },
  { id: 'kassi', n: 'Lyfta kassa', sp: ['Hvaða vöðvar lyfta kassanum?', 'Hvað lyftir kassanum?'], hlutur: 'kassi', horn: h([9, 1, 4.6], [0, -0.35, 0.3]),
    lyk: L([0, KROPP, 0], [1.8, LOFT, 1], [2.8, LOFT, 2], [4.8, KROPP, 2], [5.3, KROPP, 0]),
    fasar: [
      { n: 'Lyfta með fótunum', togar: [[['thjo_stori'], 's', 'b'], [FJOR, 's', 'b'], [['hryggrettir'], 's', 'b'], [['thvervodvi', ...SKA], 'k', 'b']], t: <>Rassvöðvar og læri gera mest. Spenntur kviður hækkar þrýstinginn innan í sér og léttir á hryggnum. <H b="TG 166, 168" /></> },
      { n: 'Halda', togar: [[['hryggrettir'], 'k', 'b'], [[...TVI, 'armbeygir'], 'k', 'b']], t: <>Kassinn togar bolinn fram. Hryggréttirnir halda á móti. <H b="TG 165" /></> },
      { n: 'Setja niður', thett: 1, togar: [[['thjo_stori'], 'l', 'b'], [FJOR, 'l', 'b'], [['hryggrettir'], 'l', 'b']], t: <>Sömu vöðvar hemla á leiðinni niður. <H b="TG 30" /></> },
    ],
    bilanir: [{ hnappur: 'Hvað ef þú lyftir með beina fætur?', burt: [], breyta: true, lyk: L([0, BEINF, 0], [1, HALFB, 0], [2, LOFT, 0], [2.8, LOFT, 0], [4.4, BEINF, 0], [5, BEINF, 0]), t: <>Álagið lendir á bakinu. Kassinn er langt frá hryggnum, svo hryggréttirnir þurfa að toga miklu fastar. Togið þrýstir á þófana í mjóbakinu og þá getur brjósklos orðið. <H b="TG 165–166" /></> }] },
]
/** Hvenær hvert skref byrjar og endar. Gangur er samfelldur, þar skiptir fasinn í fætinum. */
export const skref = (h: Hreyfing): [number, number][] => h.ganga ? [[0, 1.03], [1.04, 1.6], [1.62, 2.58]] : h.fasar.map((_, j) => {
  const a = h.lyk.findIndex((l) => l.f === j); let b = a; while (b + 1 < h.lyk.length - 1 && h.lyk[b + 1].f === j) b++
  return [h.lyk[a].t, h.lyk[b + 1].t - 0.02]
})
export const HEILMYND = HEILL
