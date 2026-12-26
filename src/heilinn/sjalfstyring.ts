/** Hvernig blóðflæði heilans svarar þrýstingi, koltvísýringi og virkni. Engin React hér.
 * Tölurnar eru úr Guyton bls. 743–745: 50–65 ml á 100 g á mínútu í hvíld, sjálfstýring milli 60 og 140 mmHg,
 * og 70% hækkun á koltvísýringi um það bil tvöfaldar flæðið, en lengra kemst það ekki.
 * Ferlarnir eru stilltir að myndum 61-2 og 61-4 í bókinni. Þeir eru ekki mæling og þættirnir þrír
 * eru margfaldaðir saman til skýringar; í líkamanum vinna þeir hver á annan. */

export const HVILD = 55 // ml á 100 g á mínútu
export const VENJA = { thrystingur: 90, pco2: 40 }

const klemma = (x: number, a: number, b: number) => Math.min(b, Math.max(a, x))

/** Sjálfstýringin: flæðið helst nánast óbreytt milli 60 og 140 mmHg meðalslagæðaþrýstings.
 * Undir 60 fellur það bratt, yfir 140 fer það að hækka af því að æðarnar ná ekki að þrengjast meira. */
export function sjalfstyring(thrystingur: number): number {
  if (thrystingur < 60) return klemma((thrystingur - 20) / 40, 0, 1)
  if (thrystingur > 140) return 1 + (thrystingur - 140) * 0.011
  return 1
}

/** Koltvísýringurinn. Vetnisjónirnar sem hann myndar víkka æðarnar; mest um tvöfalt flæði. */
export function kolt(pco2: number): number {
  if (pco2 <= 40) return klemma(1 - 0.022 * (40 - pco2), 0.34, 1)
  return Math.min(2.15, 1 + 1.17 * Math.tanh((pco2 - 40) / 24))
}

/** Staðbundin virkni: flæðið á svæðinu sem er að vinna eykst um tugi prósenta á sekúndum. */
export const virknithattur = (virkni: number) => 1 + 0.5 * klemma(virkni, 0, 1)

export interface Astand { thrystingur: number; pco2: number; virkni: number }

/** Flæði í ml á 100 g á mínútu. */
export const flaedi = (a: Astand) => HVILD * sjalfstyring(a.thrystingur) * kolt(a.pco2) * virknithattur(a.virkni)

/** Vídd æðlingsins miðað við hvíld. Leidd af lögmáli Poiseuille: flæðið er í hlutfalli við þrýstinginn
 * og fjórða veldi geislans, svo geislinn er fjórða rót af flæði á móti þrýstingi. Klemmt við það sem
 * vöðvahringirnir ráða við. */
export function vidd(a: Astand): number {
  // Undir 60 mmHg eru æðarnar þegar eins víðar og þær verða, svo víddin helst óbreytt þótt flæðið falli.
  const t = Math.max(a.thrystingur, 60)
  const q = flaedi({ ...a, thrystingur: t }) / HVILD, p = t / VENJA.thrystingur
  return klemma(Math.pow(q / p, 0.25), 0.72, 1.36)
}

/** Víddin ýkt svo munurinn sjáist á myndinni. Raunverulega talan er í `vidd`. */
export const syndVidd = (a: Astand) => 1 + (vidd(a) - 1) * 2.4

/** Súrefnið sem berst, miðað við hvíld. Heilinn notar um 3,5 ml af súrefni á 100 g á mínútu.
 * Undir um helmingi af venjulegu flæði fer hann að missa það sem hann þarf. */
export const SUREFNI = 3.5
export const surefni = (a: Astand) => (SUREFNI * flaedi(a)) / HVILD

/** Stutt lýsing á ástandinu, notuð í dóminn á spjaldinu. */
export function domur(a: Astand): string {
  const f = flaedi(a), v = vidd(a)
  if (f < HVILD * 0.45) return 'Flæðið er komið niður fyrir það sem heilinn þarf. Meðvitundin fer fyrst.'
  if (a.thrystingur < 60) return 'Undir 60 mmHg ræður sjálfstýringin ekki lengur við: æðarnar eru eins víðar og þær verða og flæðið fylgir þrýstingnum niður.'
  if (a.thrystingur > 140) return 'Yfir 140 mmHg ná æðarnar ekki að þrengjast meira og flæðið fer að hækka með þrýstingnum.'
  if (a.pco2 > 55) return 'Koltvísýringurinn víkkar æðarnar og flæðið eykst, þótt þrýstingurinn sé óbreyttur.'
  if (a.pco2 < 30) return 'Lítill koltvísýringur þrengir æðarnar. Þess vegna sortnar fyrir augum þegar fólk andar of hratt.'
  if (a.virkni > 0.5) return 'Svæðið sem er að vinna fær meira blóð á nokkrum sekúndum. Stjarnfrumurnar liggja bæði að taugamótunum og að æðaveggnum og bera boðin þangað.'
  if (v < 0.95) return 'Æðarnar hafa þrengt sig til að halda flæðinu óbreyttu þrátt fyrir hærri þrýsting.'
  if (v > 1.05) return 'Æðarnar hafa víkkað til að halda flæðinu óbreyttu þrátt fyrir lægri þrýsting.'
  return 'Flæðið er eins og í hvíld.'
}
