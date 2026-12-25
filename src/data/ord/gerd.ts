/** Orðaskrárnar í þessari möppu gera fræðiorð í texta smellanleg. Hver kafli á sína skrá og nýjar skrár koma sjálfkrafa inn.
 *  Prófa með: node scripts/ordaprof.mjs <mappa í src> */
export interface Ordfaersla { n: string; m: string; x: string; b?: string; r?: string[]; merki?: string[] }

/** n = fyrirsögn búbblunnar, m = orðmyndir í texta, x = ein eða tvær setningar á mannamáli, b = bls. í bókum, r = greinar,
 *  merki = önnur heiti sem standa á merkjum í myndum.
 *  m er listi með kommum. „slímhimn:va“ er stofn og beygingarflokkur úr BEYGING, „IL-6“ er orðið sjálft óbreytt. */
export const w = (n: string, m: string, x: string, b?: string, r?: string[], merki?: string[]): Ordfaersla => ({ n, m, x, b, r, merki })

/** Endingar án og með greini. Beygingar eru taldar upp svo kóðinn giski aldrei. */
export const BEYGING: Record<string, string> = {
  va: 'a u ur um na an una unni unnar urnar unum nanna anna', // slímhimn-a, stóræt-a, frum-a
  ki: 'i a ar um inn ann anum ans arnir ana unum anna', // viðtak-i, hvatber-i
  ur: 'ur _ i s ar a um urinn inn num inum sins arnir ana unum anna', // daufkyrning-ur, vef-ur, ristil-l er skrifað út
  hk: '_ i s a um ið inu sins in unum anna', // histamín, prótein, hormón
  efni: 'i is a um ið inu isins in unum anna', // mótefn-i, þáttakerf-i
  kv: '_ ar ir a u um in ina inni arinnar irnar arnar unum anna', // sogæð, sameind
  ing: 'ing ingu ingar inga ingum ingin inguna ingunni ingarinnar ingarnar ingunum inganna', // sey-ting er seyt:ing
  un: 'un unar unin unina uninni unarinnar anir ana unum anirnar ananna', // afskaut-un
  asi: 'asi asa asar ösum asinn asann asanum asans asarnir asana asanna', // lip-asi
  lo: 'ur _ t an a um s u ri rar ra ir ar i ast astur', // lýsingarorð: einlitna er skrifað út
}
