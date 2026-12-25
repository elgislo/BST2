/** Orð sem lesandi gæti stoppað á í texta. Hvert nafn á skýringu í ordabok.ts, svo texti og mynd segi það sama.
 *  Beygingarmyndirnar eru skrifaðar út, því kóði sem giskar á beygingar gæti merkt rangt orð. Lengri orðasambönd standa á undan styttri. */
const FRUMA = 'frum(?:a|u|ur|um|na|an|una|unni|unnar|urnar|unum|nanna)'
const EFNI = 'efn(?:i|a|is|um|ið|inu|isins|in|unum|anna)'
const SAMEIND = 'sameind(?:|ar|ir|a|um|in|ina|inni|arinnar|irnar|unum|anna)'
const MYNDIR: [nafn: string, myndir: string][] = [
  ['Meðfætt ónæmi', 'meðfædda ónæmiskerfi(?:ð|nu|sins)|meðfætt ónæmi'],
  ['Sérhæft ónæmi', 'sérhæfða ónæmis(?:svarið|kerfið)|sérhæft ónæmi'],
  ['Frumubundið ónæmi', 'frumubundið(?: ónæmi)?'],
  ['Mótefnabundið ónæmi', 'mótefnabundið(?: ónæmi)?'],
  ['Óvirkt ónæmi', 'óvirkt ónæmi'],
  ['Stýrður frumudauði', 'stýrð(?:ur|an|um|s) frumudauð(?:i|a)'],
  ['MHC II', `MHC II(?:-${SAMEIND})?`],
  ['MHC I', `MHC I(?:-${SAMEIND})?`],
  ['MHC', `MHC(?:-${SAMEIND})?`],
  ['T-drápsfruma', `(?:CD8 )?T-dráps${FRUMA}|dráps-T-${FRUMA}`],
  ['T-hjálparfruma', `(?:CD4 )?T-hjálpar${FRUMA}`],
  ['Minnisfruma', `minnis-B- og T-${FRUMA}|(?:T-)?minnis${FRUMA}|minnis-T-${FRUMA}`],
  ['NK-fruma', `NK-${FRUMA}`],
  ['T-fruma', `T-${FRUMA}`],
  ['B-fruma', `B-${FRUMA}`],
  ['Plasmafruma', `plasma${FRUMA}`],
  ['Sýnifruma', `sýni${FRUMA}`],
  ['Angafruma', `anga${FRUMA}`],
  ['Mastfruma', `mast${FRUMA}`],
  ['Átfruma', `át${FRUMA}`],
  ['Eitilfruma', `eitil${FRUMA}`],
  ['Stóræta', 'stóræt(?:a|u|ur|um|na|an|una|unni|unnar|urnar|unum|nanna)'],
  ['Daufkyrningur', 'daufkyrning(?:ur|i|s|ar|a|um|urinn|inn|num|sins|arnir|ana|unum|anna)'],
  ['Einkirningur', 'einkirning(?:ur|i|s|ar|a|um|urinn|inn|num|sins|arnir|ana|unum|anna)'],
  ['Basófíll', 'basófíl(?:l|i|s|ar|a|um|linn|inn|num|sins|arnir|ana|unum|anna)'],
  ['Mótefnavakaviðtaki', 'mótefnavakaviðtak(?:i|a|ar|um|inn|ann|anum|ans|arnir|ana|anna)'],
  ['FcRn-viðtaki', 'FcRn-viðtak(?:i|a)'],
  ['Viðtaki', 'viðtak(?:i|a|ar|um|inn|ann|anum|ans|arnir|ana|anna)|viðtök(?:um|unum)'],
  ['Mótefnavaki', 'mótefnavak(?:i|a|ar|inn|ann|anum|ans|arnir|ana|anna)|mótefnavök(?:um|unum)'],
  ['IgG', `IgG(?:-mót${EFNI})?`],
  ['IgA', `IgA(?:-mót${EFNI})?`],
  ['Mótefni', `mót${EFNI}`],
  ['Þáttakerfi', `þáttakerf(?:i|is|ið|inu|isins)|þáttaprótein(?:|s|i|a|um|ið|inu|sins|in|unum|anna)`],
  ['Bólguboðefni', 'IL-1β|IL-6|TNF-α'],
  ['Interleukin-2', 'IL-2'],
  ['Interferón', 'gerð I-interferón|interferón(?:|s|i|a|um|ið|inu|sins|in|unum|anna)'],
  ['Histamín', 'histamín(?:|s|i|ið|inu|sins)'],
  ['Kemókín', 'kemókín(?:|s|i|a|um|ið|inu|sins|in|unum|anna)'],
  ['Perforín', 'perforín(?:|s|i|ið|inu|sins)'],
  ['Gransým', 'gransým(?:|s|i|a|um|ið|inu|sins|in|unum|anna)'],
  ['Slímhimna', 'slímhimn(?:a|u|ur|um|an|una|unni|unnar|urnar|unum|anna)|slímhúð(?:|ar|ir|a|um|in|ina|inni|arinnar|irnar|unum|anna)'],
  ['Bifhár', 'bifhár(?:|s|i|a|um|ið|inu|sins|in|unum|anna)'],
  ['Þekja', 'þekj(?:a|u|ur|um|an|una|unni|unnar|urnar|unum)'],
  ['Eitill', 'eiti(?:ll|l|ls|llinn|linn|lnum|lsins)|eitl(?:i|ar|a|um|arnir|ana|unum|anna)'],
  ['Sogæð', 'sogæð(?:|ar|ir|a|um|in|ina|inni|arinnar|irnar|unum|anna)'],
  ['Vessi', 'vess(?:i|a|inn|ann|anum|ans)'],
  ['Klónn', 'klón(?:n|s|i|ar|a|um|ninn|inn|num|sins|arnir|ana|unum|anna)?'],
  ['Undirstúka', 'undirstúk(?:a|u|an|una|unni|unnar)'],
  // „fylgja“ vantar viljandi: það er oftast sögnin.
  ['Fylgja', 'fylgj(?:u|an|una|unni|unnar)'],
  ['Bindistaður', 'bindist(?:aður|að|aðar|aðir|aði|aða|öðum|aðurinn|aðinn|aðirnir|aðina)'],
  ['Óreynd fruma', `óreynd(?:|ar|um|ra|ri|a) ${FRUMA}`],
  ['Fimmstæða', 'fimmstæð(?:a|u|ur|um|an|una)'],
  ['Seyti', 'seyti(?:|s|ð|nu|sins)'],
]
// Hvert orð er einn hópur, svo númer hópsins segir hvaða orð fannst.
const LEIT = new RegExp(`(?:${MYNDIR.map((m) => `(${m[1]})`).join('|')})(?![\\p{L}\\d]|-\\p{L})`, 'giu')

/** Klýfur texta í venjulegan texta og orð með skýringu. Hvert orð er aðeins merkt í fyrsta sinn. */
export function finnaOrd(t: string): (string | { ord: string; nafn: string })[] {
  const ut: ReturnType<typeof finnaOrd> = [], sed = new Set<string>()
  let sidast = 0
  LEIT.lastIndex = 0
  for (let m = LEIT.exec(t); m; m = LEIT.exec(t)) {
    if (m.index && /[\p{L}\d-]/u.test(t[m.index - 1])) { LEIT.lastIndex = m.index + 1; continue }
    const nafn = MYNDIR[m.slice(1).findIndex((x) => x !== undefined)][0]
    if (sed.has(nafn)) continue
    sed.add(nafn)
    if (m.index > sidast) ut.push(t.slice(sidast, m.index))
    ut.push({ ord: m[0], nafn }); sidast = m.index + m[0].length
  }
  if (sidast < t.length) ut.push(t.slice(sidast))
  return ut
}
export const NOFN_I_TEXTA = MYNDIR.map((m) => m[0])
