/** Vatnsbúskapur á dag, einfaldaður eftir Guyton (70 kg fullorðinn). Tap utan nýrna er fast, 0,9 l, og 0,2 l myndast við bruna.
 *  Um 600 mOsm af úrgangi og söltum þurfa út á dag. Heil nýru ná styrknum frá 50 upp í 1200 mOsm/L, skemmd nýru sitja föst nálægt 300. */
export const UTAN = 0.9, BRUNI = 0.2, UTSKILJA = 600
export function vatnslikan(drukkid: number, bilud: boolean) {
  const laust = drukkid + BRUNI - UTAN
  const magn = bilud ? UTSKILJA / 300 : Math.min(20, Math.max(UTSKILJA / 1200, laust))
  const styrkur = bilud ? 300 : Math.min(1200, Math.max(50, UTSKILJA / magn))
  return { magn, styrkur, halli: laust - magn, adh: adhUr(styrkur) }
}
/** ADH eftir styrk þvagsins, 0 til 1 á lógariþmískum kvarða frá 50 til 1200 mOsm/L. */
export const adhUr = (styrkur: number) => Math.min(1, Math.max(0.02, Math.log(styrkur / 50) / Math.log(24)))
export const styrkurUr = (adh: number) => 50 * 24 ** adh

