/** Slagæðar heilans sem net: hnútar, æðaleggir og reikningur á því hvert blóðið kemst þegar æð er stífluð.
 * Engin React hér, svo hægt sé að prófa reikninginn í node.
 * Hnitin eru úr heili.glb: 1 eining = 10 cm, hægri hlið líkamans við −x, framhliðin við +z.
 * Hringurinn liggur í sléttu um y = 6.8, undir undirstúkunni og milli gagnaugablaðanna. */

export type P3 = [number, number, number]
export type Svaedi = 'fram' | 'mid' | 'aftur' | 'djup' | 'stofn'

/** Barkarsvæðin sem æðarnar næra. Litirnir eru líka notaðir á börkinn sjálfan. */
export const SVAEDI: Record<Svaedi, { n: string; ef: string; litur: string; x: string }> = {
  fram: { n: 'Fremri heilaslagæð', ef: 'fremri heilaslagæðar', litur: '#4ea8ff', x: 'Innhliðin á ennis- og hvirfilblaði og efsta röndin, þar með talið fótasvæðið í hreyfiberkinum.' },
  mid: { n: 'Miðheilaslagæð', ef: 'miðheilaslagæðar', litur: '#ff5a1e', x: 'Hliðin á hvelinu: andlits- og handarsvæðin í hreyfi- og skynberki og málstöðvarnar í vinstra hveli.' },
  aftur: { n: 'Aftari heilaslagæð', ef: 'aftari heilaslagæðar', litur: '#b06ef0', x: 'Hnakkablaðið með sjónberkinum og neðri hluti gagnaugablaðsins.' },
  djup: { n: 'Djúpgreinarnar', ef: 'djúpgreinanna', litur: '#e0a93c', x: 'Mjóar greinar beint upp af miðheilaslagæðinni í djúpkjarnana, stúkuna og innra hylkið.' },
  stofn: { n: 'Greinar á stofninn', ef: 'greinanna á heilastofninn', litur: '#4fd3a0', x: 'Greinar af grunnslagæðinni og hryggslagæðunum í heilastofn og litla heila.' },
}

export interface Aed {
  id: string
  n: string
  fra: string
  til: string
  p: P3[]
  r: number
  /** Barkarsvæðið sem endinn nærir. Aðeins á endagreinum. */
  svaedi?: Svaedi
  /** Tengiæðarnar tvær: þær bera lítið sem ekkert blóð þegar allt er heilt. */
  tengi?: boolean
}

/** Þar sem blóðið kemur inn í höfuðið. */
export const UPPSPRETTUR = ['hals-v', 'hals-h', 'hrygg-v', 'hrygg-h']

export const HNUTAR: Record<string, P3> = {
  'hals-v': [0.2, 6.02, 0.2], 'hals-h': [-0.2, 6.02, 0.2],
  'hrygg-v': [0.1, 5.98, -0.16], 'hrygg-h': [-0.1, 5.98, -0.16],
  samruni: [0, 6.5, -0.02], 'grunn-m': [0, 6.64, 0.01], grunn: [0, 6.79, 0.01],
  'innri-v': [0.2, 6.8, 0.1], 'innri-h': [-0.2, 6.8, 0.1],
  'fram-v': [0.06, 6.82, 0.3], 'fram-h': [-0.06, 6.82, 0.3],
  'mid-v': [0.42, 6.82, 0.06], 'mid-h': [-0.42, 6.82, 0.06],
  'aftur-v': [0.14, 6.8, -0.12], 'aftur-h': [-0.14, 6.8, -0.12],
  'framut-v': [0.08, 7.3, -0.5], 'framut-h': [-0.08, 7.3, -0.5],
  'midut-v': [0.56, 7.48, -0.12], 'midut-h': [-0.56, 7.48, -0.12],
  'afturut-v': [0.14, 6.95, -0.86], 'afturut-h': [-0.14, 6.95, -0.86],
  'djup-v': [0.3, 7.12, 0.07], 'djup-h': [-0.3, 7.12, 0.07],
  stofnut: [0, 6.62, -0.3],
}

/** Spegilmynd um miðlínuna. */
const spegla = (p: P3[]): P3[] => p.map(([x, y, z]) => [-x, y, z])
const hlid = (a: Aed): Aed[] => [a, {
  ...a, id: a.id.replace('-v', '-h'), n: a.n.replace('vinstri', 'hægri').replace('Vinstri', 'Hægri'),
  fra: a.fra.replace('-v', '-h'), til: a.til.replace('-v', '-h'), p: spegla(a.p),
}]

export const AEDAR: Aed[] = [
  ...hlid({ id: 'innri-hals-v', n: 'Innri hálsslagæð, vinstri', fra: 'hals-v', til: 'innri-v', r: 0.022, p: [[0.2, 6.02, 0.2], [0.23, 6.3, 0.22], [0.25, 6.55, 0.2], [0.22, 6.72, 0.15], [0.2, 6.8, 0.1]] }),
  ...hlid({ id: 'hryggsl-v', n: 'Hryggslagæð, vinstri', fra: 'hrygg-v', til: 'samruni', r: 0.016, p: [[0.1, 5.98, -0.16], [0.1, 6.2, -0.14], [0.08, 6.38, -0.08], [0.03, 6.47, -0.04], [0, 6.5, -0.02]] }),
  { id: 'grunnsl-n', n: 'Grunnslagæð, neðri hluti', fra: 'samruni', til: 'grunn-m', r: 0.02, p: [[0, 6.5, -0.02], [0, 6.57, 0], [0, 6.64, 0.01]] },
  { id: 'grunnsl', n: 'Grunnslagæð, efri hluti', fra: 'grunn-m', til: 'grunn', r: 0.02, p: [[0, 6.64, 0.01], [0, 6.72, 0.02], [0, 6.79, 0.01]] },
  { id: 'stofngrein', n: 'Greinar á stofninn', fra: 'grunn-m', til: 'stofnut', r: 0.009, svaedi: 'stofn', p: [[0, 6.64, 0.01], [0.03, 6.63, -0.1], [0.02, 6.62, -0.22], [0, 6.62, -0.3]] },
  ...hlid({ id: 'aftari-v', n: 'Aftari heilaslagæð, vinstri (fyrsti hluti)', fra: 'grunn', til: 'aftur-v', r: 0.015, p: [[0, 6.79, 0.01], [0.07, 6.79, -0.05], [0.14, 6.8, -0.12]] }),
  ...hlid({ id: 'aftengi-v', n: 'Aftari tengiæð, vinstri', fra: 'innri-v', til: 'aftur-v', r: 0.009, tengi: true, p: [[0.2, 6.8, 0.1], [0.2, 6.79, 0.0], [0.17, 6.79, -0.08], [0.14, 6.8, -0.12]] }),
  ...hlid({ id: 'fremri-v', n: 'Fremri heilaslagæð, vinstri (fyrsti hluti)', fra: 'innri-v', til: 'fram-v', r: 0.015, p: [[0.2, 6.8, 0.1], [0.16, 6.81, 0.2], [0.1, 6.82, 0.27], [0.06, 6.82, 0.3]] }),
  { id: 'framtengi', n: 'Fremri tengiæð', fra: 'fram-v', til: 'fram-h', r: 0.009, tengi: true, p: [[0.06, 6.82, 0.3], [0, 6.83, 0.32], [-0.06, 6.82, 0.3]] },
  ...hlid({ id: 'midsl-v', n: 'Miðheilaslagæð, vinstri (fyrsti hluti)', fra: 'innri-v', til: 'mid-v', r: 0.018, p: [[0.2, 6.8, 0.1], [0.3, 6.81, 0.08], [0.42, 6.82, 0.06]] }),
  ...hlid({ id: 'framut-v', n: 'Fremri heilaslagæð, vinstri', fra: 'fram-v', til: 'framut-v', r: 0.012, svaedi: 'fram', p: [[0.06, 6.82, 0.3], [0.07, 7.05, 0.45], [0.07, 7.28, 0.36], [0.08, 7.42, 0.1], [0.08, 7.42, -0.2], [0.08, 7.3, -0.5]] }),
  ...hlid({ id: 'midut-v', n: 'Miðheilaslagæð, vinstri', fra: 'mid-v', til: 'midut-v', r: 0.013, svaedi: 'mid', p: [[0.42, 6.82, 0.06], [0.54, 6.92, 0.0], [0.6, 7.1, -0.06], [0.6, 7.3, -0.1], [0.56, 7.48, -0.12]] }),
  ...hlid({ id: 'afturut-v', n: 'Aftari heilaslagæð, vinstri', fra: 'aftur-v', til: 'afturut-v', r: 0.012, svaedi: 'aftur', p: [[0.14, 6.8, -0.12], [0.22, 6.78, -0.32], [0.26, 6.8, -0.54], [0.22, 6.9, -0.74], [0.14, 6.95, -0.86]] }),
  ...hlid({ id: 'djup-v', n: 'Djúpgreinar, vinstri', fra: 'mid-v', til: 'djup-v', r: 0.007, svaedi: 'djup', p: [[0.36, 6.82, 0.07], [0.33, 6.95, 0.07], [0.3, 7.05, 0.07], [0.3, 7.12, 0.07]] }),
]

export const AED = Object.fromEntries(AEDAR.map((a) => [a.id, a])) as Record<string, Aed>

/** Lengd leggjar, notuð sem viðnám í reikningnum. */
const lengd = (p: P3[]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1], q[2] - p[i][2]), 0)

/** Stysta leið frá uppsprettunum að hverjum hnút eftir opnum æðum. */
function fjarlaegdir(opnar: Aed[]): Record<string, number> {
  const d: Record<string, number> = {}
  for (const k of Object.keys(HNUTAR)) d[k] = Infinity
  for (const u of UPPSPRETTUR) d[u] = 0
  for (let i = 0; i < AEDAR.length; i++) {
    let breyting = false
    for (const a of opnar) {
      const l = lengd(a.p)
      if (d[a.fra] + l < d[a.til]) { d[a.til] = d[a.fra] + l; breyting = true }
      if (d[a.til] + l < d[a.fra]) { d[a.fra] = d[a.til] + l; breyting = true }
    }
    if (!breyting) break
  }
  return d
}

export interface Flaedi {
  /** Fjarlægð frá næstu uppsprettu eftir opnum æðum. Óendanlegt ef blóðið kemst ekki. */
  fjarlaegd: Record<string, number>
  /** Hver æð: 0 ef ekkert flæði, annars 1. Stefnan er +1 frá `fra` til `til`, −1 á móti. */
  flaedi: Record<string, { magn: number; stefna: 1 | -1 }>
  /** Barkarsvæði sem fá blóð. */
  naerd: Record<Svaedi, boolean>
}

/** Hvert blóðið kemst þegar `stiflad` er lokað. Dijkstra frá uppsprettunum fjórum.
 * Þetta segir aðeins hvort leið er opin, ekki hversu mikið blóð fer um hana: það ræðst af vídd tengiæðanna,
 * sem er ólík milli fólks. Tengiæð milli tveggja punkta í sömu fjarlægð frá uppsprettu ber nánast ekkert blóð. */
export function reikna(stiflad: Set<string>): Flaedi {
  const opnar = AEDAR.filter((a) => !stiflad.has(a.id))
  const d = fjarlaegdir(opnar)
  const flaedi: Record<string, { magn: number; stefna: 1 | -1 }> = {}
  for (const a of AEDAR) {
    if (stiflad.has(a.id) || !isFinite(Math.min(d[a.fra], d[a.til]))) { flaedi[a.id] = { magn: 0, stefna: 1 }; continue }
    const munur = d[a.til] - d[a.fra], stefna = munur >= 0 ? 1 : -1
    // Tengiæð ber aðeins blóð að ráði þegar hún er eina leiðin, eða miklu styttri en hin. Annars er þrýstingurinn
    // svipaður beggja vegna og hún liggur nánast kyrr. Prófað með því að loka henni og sjá hvað leiðin lengist.
    let magn = 1
    if (a.tengi) {
      const an = fjarlaegdir(opnar.filter((b) => b.id !== a.id))
      const nedri = stefna > 0 ? a.til : a.fra
      magn = an[nedri] - d[nedri] > 0.15 ? 1 : 0.06
    }
    flaedi[a.id] = { magn, stefna }
  }
  const naerd = { fram: false, mid: false, aftur: false, djup: false, stofn: false }
  for (const a of AEDAR) if (a.svaedi && flaedi[a.id].magn > 0.5) naerd[a.svaedi] = true
  return { fjarlaegd: d, flaedi, naerd }
}

/** Svæðin sem detta út hvoru megin. Notað í textann. */
export function daud(f: Flaedi): { id: string; n: string; svaedi: Svaedi }[] {
  return AEDAR.filter((a) => a.svaedi && f.flaedi[a.id].magn < 0.5).map((a) => ({ id: a.id, n: a.n, svaedi: a.svaedi! }))
}
