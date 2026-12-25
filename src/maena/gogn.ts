import { TAUGAR } from './likan'
/** Hvað hver mænutaug gerir. hud er húðsvæðið þar sem skynið er helst prófað og hreyf er hreyfingin sem hún ræður mestu um. */
export interface Taugagogn { hud: string; hreyf: string; b: string }
const G: Record<string, Taugagogn> = {
  C1: { hud: 'Hún þjónar nær engri húð og fær engan lit á kortinu hér.', hreyf: 'Smáir vöðvar undir hnakkanum sem hreyfa höfuðið.', b: 'Gr 37, 98' },
  C2: { hud: 'Aftanvert höfuðið.', hreyf: 'Vöðvar í hálsi.', b: 'Gr 37' },
  C3: { hud: 'Hálsinn.', hreyf: 'Þindin, ásamt C4 og C5.', b: 'Gr 37, 162' },
  C4: { hud: 'Neðri hluti hálsins og svæðið yfir viðbeini.', hreyf: 'Þindin, ásamt C3 og C5.', b: 'Gr 37, 162, 165' },
  C5: { hud: 'Utanverður upphandleggurinn, ofan til.', hreyf: 'Að lyfta handleggnum út frá líkamanum.', b: 'Gr 696' },
  C6: { hud: 'Þumalgómurinn og utanverður framhandleggurinn.', hreyf: 'Að beygja olnbogann.', b: 'Gr 35, 696' },
  C7: { hud: 'Vísifingurgómurinn.', hreyf: 'Að rétta úr olnboganum.', b: 'Gr 696' },
  C8: { hud: 'Gómur litlafingurs.', hreyf: 'Að beygja fingurna.', b: 'Gr 696' },
  T1: { hud: 'Innanverður olnboginn.', hreyf: 'Að glenna fingurna í sundur og setja þá saman.', b: 'Gr 696' },
  T6: { hud: 'Rétt neðan við bringubeinið.', hreyf: 'Vöðvar á milli rifja og í kviðvegg.', b: 'Gr 268' },
  T10: { hud: 'Kringum naflann.', hreyf: 'Vöðvar í kviðveggnum.', b: 'Gr 268, 290' },
  T11: { hud: 'Rétt neðan við naflann.', hreyf: 'Vöðvar í kviðveggnum.', b: 'Gr 290' },
  T12: { hud: 'Neðarlega á kviðnum.', hreyf: 'Vöðvar í kviðveggnum.', b: 'Gr 290' },
  L1: { hud: 'Nárinn.', hreyf: 'Að beygja mjöðmina, ásamt L2.', b: 'Gr 268, 547' },
  L2: { hud: 'Utanvert lærið.', hreyf: 'Að beygja mjöðmina, ásamt L1.', b: 'Gr 547' },
  L3: { hud: 'Innanvert lærið, neðan til.', hreyf: 'Að rétta úr hnénu, ásamt L4.', b: 'Gr 547' },
  L4: { hud: 'Innri hlið stórutáar.', hreyf: 'Að rétta úr hnénu. Hnéviðbragðið prófar L3 og L4.', b: 'Gr 547' },
  L5: { hud: 'Innri hlið annarrar táar.', hreyf: 'Að beygja hnéð, ásamt S1 og S2.', b: 'Gr 547' },
  S1: { hud: 'Litlatáin.', hreyf: 'Að stíga fram á tærnar. Hásinarviðbragðið prófar S1 og S2.', b: 'Gr 547' },
  S2: { hud: 'Aftanvert lærið.', hreyf: 'Að stíga fram á tærnar, ásamt S1.', b: 'Gr 547' },
  S3: { hud: 'Fellingin undir rasskinninni.', hreyf: 'Vöðvar í grindarbotni, ásamt S2 og S4.', b: 'Gr 502, 547' },
  S4: { hud: 'Húðin næst endaþarminum.', hreyf: 'Hringvöðvinn sem þú heldur í þér með.', b: 'Gr 502, 547' },
  S5: { hud: 'Húðin næst endaþarminum.', hreyf: 'Nær engin vöðvastjórn sem hægt er að prófa.', b: 'Gr 547' },
  Co: { hud: 'Örlítið svæði yfir rófubeininu.', hreyf: 'Þetta er neðsta og grennsta taugin.', b: 'Gr 109' },
}
export const gogn = (i: number): Taugagogn => G[TAUGAR[i].n] ?? (i < 13 ? { hud: 'Band þvert yfir brjóstkassann ofan til.', hreyf: 'Vöðvar á milli rifjanna.', b: 'Gr 37' } : { hud: 'Band á milli bringubeins og nafla.', hreyf: 'Vöðvar á milli rifja og í kviðvegg.', b: 'Gr 290' })
export const ANDLIT: Record<number, { n: string; hud: string }> = {
  32: { n: 'Augngreinin, V1', hud: 'Ennið, augað og nefhryggurinn.' }, 33: { n: 'Kinnkjálkagreinin, V2', hud: 'Neðra augnlokið, kinnin og efri vörin.' }, 34: { n: 'Kjálkagreinin, V3', hud: 'Neðri vörin, hakan og svæðið upp að eyranu.' },
}
