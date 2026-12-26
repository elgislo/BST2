/** Viðtakarnir: hvaða boðefni sest á hvaða viðtaka og hvað gerist á hverjum stað. Án React svo dulprof.mjs geti prófað það. */
export type Bod = 'NA' | 'A' | 'ACh'
export type Vid = 'a1' | 'a2' | 'b1' | 'b2' | 'b3' | 'm' | 'n'
export type Stadur = 'auga' | 'hjarta' | 'berkjur' | 'aedar' | 'taugaendi' | 'lifur' | 'magi' | 'bladra' | 'fita' | 'sviti' | 'hnod' | 'merg' | 'vodvi'
type P3 = [number, number, number]

export const BOD: Record<Bod, { n: string; thf: string; litur: string; s: string }> = {
  NA: { n: 'Noradrenalín', thf: 'noradrenalíni', litur: '#ffb52e', s: 'Úr driftaugum' },
  A: { n: 'Adrenalín', thf: 'adrenalíni', litur: '#ff6a3a', s: 'Úr nýrnahettumerg, berst með blóðinu' },
  ACh: { n: 'Asetýlkólín', thf: 'asetýlkólíni', litur: '#5fd0ff', s: 'Úr seftaugum og fyrri taugafrumu beggja kerfa' },
}
export const BODROD: Bod[] = ['NA', 'A', 'ACh']
/** Hversu vel hvert boðefni passar. Það sem vantar hrekkur af. */
export const PASSAR: Record<Vid, Partial<Record<Bod, 'vel' | 'laust'>>> = { a1: { NA: 'vel', A: 'vel' }, a2: { NA: 'vel', A: 'vel' }, b1: { NA: 'vel', A: 'vel' }, b2: { A: 'vel', NA: 'laust' }, b3: { NA: 'vel', A: 'vel' }, m: { ACh: 'vel' }, n: { ACh: 'vel' } }
/** Allar sjö færslurnar. */
export const VIDTAKAR: Record<Vid, { n: string; ef: string; bod: string; t: string; b: string; litur: string }> = {
  a1: { n: 'α1', ef: 'α1-viðtaka', bod: 'Noradrenalín og adrenalín', t: 'Dregur saman slétta vöðva. Æðar þrengjast, sjáaldrið víkkar, hringvöðvar í þörmum og þvagblöðru herpast og hárin rísa.', b: 'Gu 733; GG 178, 179', litur: '#ff9a4a' },
  a2: { n: 'α2', ef: 'α2-viðtaka', bod: 'Noradrenalín og adrenalín', t: 'Situr meðal annars á taugaendanum sjálfum og hemur frekari losun boðefnis. Þannig heldur taugin aftur af sér.', b: 'RD 197, 199; GG 180', litur: '#e8c04a' },
  b1: { n: 'β1', ef: 'β1-viðtaka', bod: 'Noradrenalín og adrenalín', t: 'Hraðar hjartslættinum og eykur kraft hjartavöðvans. Hann á líka þátt í að losa fitu úr fituvef.', b: 'Gu 733; GG 178, 179', litur: '#ff5a6a' },
  b2: { n: 'β2', ef: 'β2-viðtaka', bod: 'Adrenalín', t: 'Slakar á sléttum vöðvum. Berkjur og æðar í vöðvum víkka, þarmar og blöðruveggur slakna, og lifrin losar glúkósa úr glýkógeni.', b: 'Gu 733; RD 198', litur: '#ff7ab0' },
  b3: { n: 'β3', ef: 'β3-viðtaka', bod: 'Noradrenalín og adrenalín', t: 'Er einkum á fituvef. Þar losar hann fitu. Brún fita myndar líka varma, en fullorðnir hafa mjög lítið af henni.', b: 'Gu 733, 873; RD 199, 426', litur: '#d98aff' },
  m: { n: 'Múskarín', ef: 'múskarínviðtaka', bod: 'Asetýlkólín', t: 'Er á öllum líffærum sem eftirhnoðafrumur með asetýlkólín örva. Það er allt seftaugakerfið, líka munnvatnskirtlarnir, og svitakirtlarnir að auki. Þeim stjórna driftaugar með asetýlkólíni.', b: 'Gu 731, 733', litur: '#5fd0ff' },
  n: { n: 'Nikótín', ef: 'nikótínviðtaka', bod: 'Asetýlkólín', t: 'Er í öllum taugahnoðum dultaugakerfisins, á frumum nýrnahettumergsins og í taugavöðvamótum beinagrindarvöðva. Hann er jónagöng sem opnast.', b: 'Gu 733; GG 179, 189', litur: '#6fe0c0' },
}
export const VIDROD: Vid[] = ['a1', 'a2', 'b1', 'b2', 'b3', 'm', 'n']

/** o er staðurinn í líkamanum, l liðurinn sem hann fylgir, hl hvorum megin nafnið stendur og v viðtakarnir í forgangsröð. */
export const STADIR: Record<Stadur, { n: string; o: P3; l: number; hl: 1 | -1; v: Vid[] }> = {
  auga: { n: 'Sjáaldur', o: [0.33, 6.68, 0.9], l: 3, hl: 1, v: ['a1', 'm'] },
  hnod: { n: 'Taugahnoð', o: [0.36, 5.0, -0.1], l: 2, hl: 1, v: ['n'] },
  sviti: { n: 'Svitakirtlar', o: [-1.45, 4.92, 0.35], l: 2, hl: -1, v: ['m'] },
  berkjur: { n: 'Berkjur', o: [-0.62, 4.06, 0.5], l: 2, hl: -1, v: ['b2', 'm'] },
  hjarta: { n: 'Hjarta', o: [0.24, 4.02, 0.7], l: 2, hl: 1, v: ['b1', 'm'] },
  vodvi: { n: 'Beinagrindarvöðvi', o: [1.98, 3.14, 0.15], l: 4, hl: 1, v: ['n'] },
  lifur: { n: 'Lifur', o: [-0.62, 3.16, 0.75], l: 2, hl: -1, v: ['b2', 'a1'] },
  merg: { n: 'Nýrnahettumergur', o: [-0.46, 2.32, 0.3], l: 1, hl: -1, v: ['n'] },
  magi: { n: 'Magi og þarmar', o: [0.62, 2.28, 0.9], l: 2, hl: 1, v: ['m', 'b2', 'a1'] },
  aedar: { n: 'Æðar í kvið', o: [0.2, 1.35, 0.7], l: 1, hl: 1, v: ['a1'] },
  taugaendi: { n: 'Driftaugarendi', o: [-0.35, 1.46, 0.7], l: 1, hl: -1, v: ['a2'] },
  fita: { n: 'Fituvefur', o: [-1.05, 0.62, 0.35], l: 1, hl: -1, v: ['b3'] },
  bladra: { n: 'Þvagblaðra', o: [0.05, 0.02, 0.5], l: 0, hl: 1, v: ['m', 'b2', 'a1'] },
}
export const STADROD = Object.keys(STADIR) as Stadur[]
/** Svarið: h er fyrirsögnin, t skýringin, a hvort það eykur (1) eða hemur (-1) það sem líffærið gerir, og x hvernig líffærið er togað. */
export interface Svar { h: string; t: string; b: string; a: 1 | -1; x: number }
export const SVOR: Partial<Record<`${Stadur}:${Vid}`, Svar>> = {
  'auga:a1': { h: 'Sjáaldrið víkkar', t: 'Geislavöðvinn í lithimnunni dregst saman.', b: 'Gu 733, 735', a: 1, x: 1 },
  'auga:m': { h: 'Sjáaldrið þrengist', t: 'Hringvöðvinn í lithimnunni dregst saman.', b: 'Gu 735; GG 178', a: 1, x: -1 },
  'hjarta:b1': { h: 'Hjartað slær hraðar og fastar', t: 'Bæði tíðnin og krafturinn aukast.', b: 'Gu 733, 734', a: 1, x: 1 },
  'hjarta:m': { h: 'Hjartað hægir á sér', t: 'Sama asetýlkólín og örvar magann hemur hjartað.', b: 'Gu 734; GG 178', a: -1, x: -1 },
  'berkjur:b2': { h: 'Berkjurnar víkka', t: 'Slétti vöðvinn slaknar. Í æðum í kviðnum dregur sama adrenalín hann saman.', b: 'Gu 733; GG 178', a: -1, x: 1 },
  'berkjur:m': { h: 'Berkjurnar þrengjast', t: 'Slétti vöðvinn dregst saman.', b: 'Gu 473, 734', a: 1, x: -1 },
  'aedar:a1': { h: 'Æðarnar þrengjast', t: 'Slétti vöðvinn í veggnum dregst saman og minna blóð fer í þarmana.', b: 'Gu 733; GG 178', a: 1, x: 1 },
  'taugaendi:a2': { h: 'Losunin minnkar', t: 'Viðtakinn dregur úr losuninni. Venjulega er það noradrenalínið úr tauginni sjálfri sem sest hér.', b: 'RD 198, 201; GG 180', a: -1, x: 1 },
  'lifur:b2': { h: 'Lifrin losar glúkósa', t: 'Hún brýtur niður glýkógen og sykurinn fer út í blóðið.', b: 'Gu 733, 734', a: 1, x: 1 },
  'lifur:a1': { h: 'Lifrin losar glúkósa', t: 'Lifrin hefur bæði α1- og β2-viðtaka og báðir gera það sama hér.', b: 'GG 179', a: 1, x: 0.8 },
  'magi:m': { h: 'Meltingin herðir á sér', t: 'Hreyfingarnar aukast. Í hjartanu hemur sama asetýlkólín.', b: 'Gu 734; GG 178, 179', a: 1, x: -1 },
  'magi:b2': { h: 'Þarmarnir slakna', t: 'Hreyfingarnar minnka.', b: 'Gu 733; GG 179', a: -1, x: 1 },
  'magi:a1': { h: 'Meltingin hægir á sér', t: 'Hreyfingarnar minnka og hringvöðvarnir herpast.', b: 'RD 199; GG 178, 179', a: -1, x: 0.85 },
  'bladra:m': { h: 'Blaðran tæmist', t: 'Veggurinn dregst saman og hringvöðvinn slaknar.', b: 'Gu 734; GG 179', a: 1, x: -1 },
  'bladra:b2': { h: 'Blöðruveggurinn slaknar', t: 'Blaðran heldur í þvagið.', b: 'GG 179', a: -1, x: 0.8 },
  'bladra:a1': { h: 'Hringvöðvinn herpist', t: 'Útgangurinn lokast og þvagið situr kyrrt.', b: 'GG 179', a: 1, x: 0.8 },
  'fita:b3': { h: 'Fitan losnar', t: 'Fituvefurinn losar fitu. Brún fita myndar líka varma, en fullorðnir hafa mjög lítið af henni.', b: 'Gu 733, 873; RD 199, 426', a: 1, x: 1 },
  'sviti:m': { h: 'Svitinn sprettur fram', t: 'Taugin hingað er driftaug en hún losar samt asetýlkólín.', b: 'Gu 731, 733', a: 1, x: 1 },
  'hnod:n': { h: 'Boðið hoppar á næstu frumu', t: 'Göngin opnast og eftirhnoðafruman sendir boð til líffæranna. Þannig er þetta bæði í drifi og sefi.', b: 'Gu 731, 733', a: 1, x: 1 },
  'merg:n': { h: 'Adrenalín fer í blóðið', t: 'Frumurnar í mergnum losa hormónin sín um leið og göngin opnast.', b: 'Gu 733, 736; GG 179', a: 1, x: 1 },
  'vodvi:n': { h: 'Vöðvinn kippist við', t: 'Þetta er ekki dultaugakerfið, en taugavöðvamótin nota líka asetýlkólín og nikótínviðtaka.', b: 'Gu 733', a: 1, x: 1 },
}
export type Utkoma = 'vel' | 'laust' | 'hrekkur'
/** Hvert sest boðefnið? Fyrst það sem passar vel, svo það sem passar laust, annars hrekkur það af. */
export function leita(b: Bod, s: Stadur): { v: Vid | null; u: Utkoma } {
  const V = STADIR[s].v
  for (const u of ['vel', 'laust'] as const) { const v = V.find((x) => PASSAR[x][b] === u); if (v) return { v, u } }
  return { v: null, u: 'hrekkur' }
}
export interface Kast { b: Bod; s: Stadur; v: Vid | null; u: Utkoma; /** Tími síðan kastað var. */ t: number }
export interface Vidt { nu: Kast | null; fundnir: Vid[]; /** Síðustu svör hvers boðefnis, eitt sem eykur og eitt sem hemur. */ svor: Partial<Record<Bod, { p?: Stadur; m?: Stadur }>>; thversogn: Bod | null; kostud: number }
export const nyttVidt = (): Vidt => ({ nu: null, fundnir: [], svor: {}, thversogn: null, kostud: 0 })
/** Flugið inn að frumunni og svo tíminn þar til boðefnið er sest. */
export const FLUG = 0.45, SEST = 1.35, LENGD = 7
export function kasta(q: Vidt, b: Bod, s: Stadur): Kast {
  const r = leita(b, s); q.kostud++; q.thversogn = null; q.nu = { b, s, ...r, t: 0 }
  if (r.v && r.u === 'vel') {
    if (!q.fundnir.includes(r.v)) q.fundnir.push(r.v)
    const S = (q.svor[b] ??= {}), k = SVOR[`${s}:${r.v}`]!.a > 0 ? 'p' : 'm', var0 = !!(S.p && S.m); S[k] = s; if (!var0 && S.p && S.m) q.thversogn = b
  }
  return q.nu
}
/** Hve mikið staðurinn svarar núna, frá -1 (eins og sef) til 1 (eins og drif). */
export function svarar(q: Vidt, s: Stadur) {
  const k = q.nu; if (!k || k.s !== s || !k.v) return 0
  const inn = Math.min(1, Math.max(0, (k.t - SEST) / 0.35)), ut = Math.min(1, Math.max(0, ((k.u === 'laust' ? 3.2 : LENGD) - k.t) / 0.8))
  return SVOR[`${s}:${k.v}`]!.x * inn * ut * (k.u === 'laust' ? 0.35 : 1)
}
