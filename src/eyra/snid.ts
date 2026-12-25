/** Mál hægra eyrans í mm. x vísar inn að miðju höfuðsins, y upp og z fram. Miðja hljóðhimnunnar er upphafspunkturinn.
 * Bæði scripts/build-eyra.mjs og kaflinn sjálfur lesa þessa skrá. */
export type P3 = [number, number, number]
const nm = (a: P3): P3 => { const l = Math.hypot(...a); return [a[0] / l, a[1] / l, a[2] / l] }
const kr = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
export const leggja = (a: P3, ...r: [P3, number][]): P3 => r.reduce<P3>((o, [v, k]) => [o[0] + v[0] * k, o[1] + v[1] * k, o[2] + v[2] * k], [...a])

/** Hljóðhimnan: HN vísar út í hlustina, HU upp og HF fram í fleti himnunnar. */
export const HN = nm([-0.74, -0.5, 0.42]), HU = nm(leggja([0, 1, 0], [HN, -HN[1]])), HF = kr(HN, HU).map((x) => -x) as P3
export const HR = 4.7, NAFLI = 1.6
export const UMBO = leggja([0, 0, 0], [HN, -NAFLI])

/** Pípur sem punktar með geisla: [x, y, z, r]. */
export type Pipa = [number, number, number, number][]
export const HLUST: Pipa = [[-28, -2.2, -0.2, 4.2], [-24.5, -1.8, -0.2, 3.9], [-20, 0.1, -0.7, 3.7], [-14, 0.9, -0.6, 3.5], [-8, 0.4, 0, 3.5], [-3, -0.4, 0.4, 4.2], [0, 0, 0, 4.5]]
export const KOKHLUST: Pipa = [[2.9, -1.6, 0.6, 1.9], [4.4, -4.6, 2.2, 1.3], [7, -8, 4.4, 0.85], [10.5, -11.6, 7, 0.8], [15, -15.6, 10, 1.4], [19, -19, 12.5, 2.3]]

const K1: P3 = [9.8, 7, -4.8]
export const FREMRI: Pipa = [[9.5, 4.2, -4.1, 0.62], [...K1, 0.55], [9.1, 9.2, -3.9, 0.55], [7.8, 10.1, -2.1, 0.55], [6.5, 9.2, -0.4, 0.55], [5.9, 7.3, 0.4, 0.6], [6.2, 5.6, 0.1, 1.05], [7.4, 4.2, -1.3, 0.8]]
export const AFTARI: Pipa = [[9.5, 4.2, -4.1, 0.62], [...K1, 0.55], [8.6, 7.7, -5.7, 0.55], [6.9, 7, -7, 0.55], [5.6, 5, -8, 0.55], [5.3, 2.7, -8.2, 0.55], [6.2, 0.7, -7.5, 0.6], [7.6, 0.1, -6.2, 1.05], [8.6, 1.2, -4.6, 0.8]]
export const HLIDLAEGU: Pipa = [[7.6, 3.6, -1.9, 0.8], [6.5, 4.1, -1.5, 1.05], [5.1, 3.8, -2, 0.6], [4, 3.1, -3.3, 0.55], [3.7, 2.4, -4.8, 0.55], [4.7, 1.9, -5.9, 0.55], [6.3, 1.9, -5.9, 0.55], [7.7, 2.3, -5, 0.6], [8.7, 2.9, -4, 0.7]]
/** Forgarðurinn og sekkirnir tveir sem sporbaugar: miðja og hálfásar. */
export const FORGARDUR = { m: [8.5, 2.1, -2.6] as P3, r: [2.1, 2.9, 2.3] as P3 }
export const SKJODA = { m: [8.7, 3.4, -3] as P3, r: [1.5, 1.05, 1.7] as P3 }, POSI = { m: [8.8, 0.9, -1.5] as P3, r: [0.95, 1.15, 0.95] as P3 }

/** Kuðungurinn: lógariþmískur spírall, 2,6 hringir og um 34 mm. KD vísar að toppnum, fram og út. */
export const KM: P3 = [9.9, -0.6, 1.3], KD = nm([-0.5, -0.2, 0.84]), KU = nm(leggja([0, 1, 0], [KD, -KD[1]])), KH = kr(KU, KD)
export const KR0 = 4.1, KR1 = 0.9, HRINGIR = 2.6, TH = HRINGIR * 2 * Math.PI, KK = Math.log(KR0 / KR1) / TH, KL = (KR0 - KR1) / KK, KHAED = 4
export const kgeisli = (s: number) => KR0 - (KR0 - KR1) * s
/** Hornið í spíralnum eftir hlutfalli lengdar frá grunni. */
export const khorn = (s: number) => -Math.log(kgeisli(s) / KR0) / KK
export const kvidd = (s: number) => 1.08 - 0.5 * s
export function kudungspunktur(s: number): P3 {
  const r = kgeisli(s), t = Math.PI + khorn(s)
  return leggja(KM, [KH, r * Math.cos(t)], [KU, r * Math.sin(t)], [KD, (KHAED * khorn(s)) / TH])
}
/** Bogagöngin liggja að forgarðinum og grunnur kuðungsins líka. */
export const KUDUNGUR: Pipa = [[8.2, 0.4, -2.2, 1.2], ...Array.from({ length: 90 }, (_, i): [number, number, number, number] => { const s = i / 89; return [...kudungspunktur(s), kvidd(s)] })]
export const EGGGLUGGI: P3 = [6.0, 1.75, -1.7], KRINGLUGLUGGI: P3 = [6.1, -1.6, -1.6]

/** Heyrnarbeinin sem slétt samrunnar keilur. */
const HL = leggja([0, 0, 0], [HU, 3.6], [HF, 0.3]), HH = 0.35
export const HAMAR: Pipa[] = [[[...leggja(UMBO, [HN, -0.25]), 0.5], [...leggja(leggja(UMBO, [HN, -0.3]), [HU, 1.7]), 0.38], [...leggja(HL, [HN, -HH]), 0.52], [-0.4, 4.7, 0.6, 0.55], [0.4, 6.3, 0.45, 1.2], [0.5, 6.8, 0.4, 1.1]]]
export const STEDJI: Pipa[] = [[[0.9, 6.5, -1.4, 1.15], [0.9, 6.0, -2.1, 1.05], [0.8, 5.5, -3.4, 0.6], [0.7, 5.3, -4.5, 0.32]], [[0.9, 6.0, -1.9, 0.9], [1.3, 4.6, -2.1, 0.5], [1.6, 3, -2.05, 0.4], [1.8, 2, -1.9, 0.36], [2.5, 1.75, -1.75, 0.38]]]
export const ISTAD: Pipa[] = [[[3.1, 1.75, -1.7, 0.42], [3.5, 1.75, -1.7, 0.36]], [[3.5, 1.75, -1.6, 0.26], [4.3, 1.75, -0.85, 0.2], [5.7, 1.75, -0.6, 0.24]], [[3.5, 1.75, -1.8, 0.26], [4.3, 1.75, -2.5, 0.2], [5.7, 1.75, -2.8, 0.24]]]
export const FLOTUR = { m: [5.85, 1.75, -1.7] as P3, r: [0.2, 0.75, 1.5] as P3 }
export const TRUMBUSPENNIR: Pipa = [[8.2, -0.8, 9.5, 0.55], [6.2, 1.6, 6, 0.85], [4.6, 3.2, 3, 0.7], [4.1, 3.6, 1.5, 0.32], [2, 3.5, 1.1, 0.2], [-1.1, 3.3, 0.9, 0.2]]
export const ISTADSVODVI: Pipa = [[3.3, -1.6, -5.6, 0.5], [3.2, 0.2, -5.4, 0.7], [3.2, 1.4, -4.6, 0.45], [3.2, 1.75, -3.6, 0.18], [3.3, 1.75, -2.1, 0.16]]

export const TAUG8K: Pipa = [[...leggja(KM, [KD, 1.2]), 0.9], [...leggja(KM, [KD, -1.4]), 1.0], [13, 0.7, -2.4, 1.05], [17, 1.4, -4.4, 1.1], [24, 2.2, -7, 1.15]]
export const TAUG8J: Pipa[] = [[[9, 3.2, -3, 0.5], [11, 3, -3.6, 0.75], [14, 2.6, -4.6, 0.95], [18, 3, -5.8, 1.05], [24, 3.8, -8, 1.1]], [[6.4, 5.2, -0.3, 0.3], [8.6, 4.6, -2, 0.35], [11, 3.2, -3.6, 0.5]], [[7.7, 0.4, -6, 0.3], [9.6, 1.6, -4.8, 0.35], [11.5, 2.8, -3.9, 0.5]]]
export const TAUG7: Pipa = [[24, 4.8, -5.2, 0.8], [17, 4.4, -2.8, 0.8], [12.5, 4.6, -0.4, 0.75], [10, 5, 1.4, 0.8], [8.4, 4.2, 0.9, 0.7], [6.4, 3.25, -0.2, 0.5], [4.8, 2.95, -2.3, 0.45], [3.9, 1.5, -5, 0.5], [3.6, -2, -6.2, 0.6], [3.4, -9, -6.4, 0.65], [3, -17, -6, 0.65]]
/** Færsla ytra eyrans úr BodyParts3D svo hlustin opnist í skelinni. */
export const EYRAD: P3 = [38.5, -1507.6, -82.6]
