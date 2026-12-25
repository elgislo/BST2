/** Hermun á hendi sem teygir sig í glas. Engin teikning hér, svo hana má keyra í node.
 * Lengdir eru í cm og tími í sekúndum. Tíminn 0 er ákvörðunin um að hreyfa sig.
 * Höndin er massi sem vöðvarnir toga í. Heill litli heili bætir upp töfina í skyninu og hemlar á réttum tíma.
 * Án hans koma hemlunin og leiðréttingin of seint, sjá Gu 687–689 og Hore 1991. Tölurnar eru valdar til að sýna mynstrið og eru ekki mælingar. */
export type Heili = 'heill' | 'litli' | 'dopamin'
export type P = [number, number, number]
export type Fasi = 'hvild' | 'teygja' | 'grip' | 'lyfta' | 'nidur' | 'til' | 'velt'
export interface Ferd {
  n: number; upphaf: P; glas: P; heili: Heili; gripa: boolean
  /** Staður handar, þrjár tölur á skref. */ p: Float32Array
  /** Hröðun sem vöðvarnir gefa í stefnuna að glasinu, frá −1 til 1. */ kraftur: Float32Array
  /** Fjarlægð frá upphafi í stefnuna að glasinu, 0 til 1. */ s: Float32Array
  /** Höndin: 0 í hvíld, 1 opin, 2 lokuð utan um glasið. */ grip: Float32Array
  /** Virkni: hreyfibörkur, litli heili, djúpkjarnar. */ virkni: Float32Array
  /** Hvenær gripið náðist, eða null. */ nad: number | null; /** Hvenær glasið valt, eða null. */ velt: number | null
  /** Hve langt höndin fór fram yfir, í cm. */ yfir: number; /** Hvenær höndin lagði af stað. */ byrjun: number; /** Hvenær höndin leggur af stað til baka og hvenær allt er búið. */ tilbaka: number; lok: number
  fasi: (t: number) => Fasi
}
export const DT = 1 / 240, FYRIR = 1.2, LENGD = 10
const N = Math.round((FYRIR + LENGD) / DT)
export const nr = (t: number) => Math.max(0, Math.min(N - 1, (t + FYRIR) / DT))
export const lesa = (a: Float32Array, t: number, k = 1, j = 0) => { const x = nr(t), i = Math.floor(x), f = x - i, m = Math.min(N - 1, i + 1); return a[i * k + j] * (1 - f) + a[m * k + j] * f }
const kl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x)), S = (a: number, b: number, x: number) => { const k = kl((x - a) / (b - a)); return k * k * (3 - 2 * k) }
/** Mjúk hreyfing milli tveggja punkta: hlutfall leiðar, hraði og hröðun. */
function mjuk(u: number, T: number): [number, number, number] { if (u <= 0) return [0, 0, 0]; if (u >= 1) return [1, 0, 0]; const u2 = u * u, u3 = u2 * u; return [u3 * (10 - 15 * u + 6 * u2), (30 * u2 - 60 * u3 + 30 * u2 * u2) / T, (60 * u - 180 * u2 + 120 * u3) / (T * T)] }
const slembi = (i: number, k: number) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x) }

/** Hve lengi heilbrigð hreyfing varir. hradi er 0 (hægt) til 1 (hratt). */
export const lengd = (hradi: number, cm: number) => (1.75 - 1.08 * hradi) * (0.6 + 0.4 * cm / 30)

export function ferd({ heili, hradi, upphaf, glas, frae = 1, gripa = true }: { heili: Heili; hradi: number; upphaf: P; glas: P; frae?: number; /** false ef höndin hittir ekki á glasið og snýr við. */ gripa?: boolean }): Ferd {
  const p = new Float32Array(N * 3), kraftur = new Float32Array(N), s = new Float32Array(N), grip = new Float32Array(N), virkni = new Float32Array(N * 3)
  const d = [0, 1, 2].map((k) => glas[k] - upphaf[k]), cm = Math.hypot(...d), e = d.map((x) => x / cm), hl = [e[2] / Math.hypot(e[0], e[2]), 0, -e[0] / Math.hypot(e[0], e[2])]
  const T0 = lengd(hradi, cm), L = heili === 'litli', D = heili === 'dopamin'
  const byrjun = D ? 0.62 : L ? 0.34 : 0.24
  // Án dópamíns nær hvert skref aðeins hluta leiðarinnar og er hægara. Því þarf mörg.
  const skref: { t: number; T: number; a: number; b: number }[] = []
  if (D) { let a = 0, t = byrjun; const h = 0.5 + 0.1 * hradi; while (a < 0.985 && skref.length < 9) { const b = Math.min(1, a + Math.max(0.09, (1 - a) * h) * (0.9 + 0.2 * slembi(skref.length, frae))), T = Math.max(0.42, Math.min(1.1, T0 * (0.6 + 0.45 * (b - a)))); skref.push({ t, T, a, b: b > 0.97 ? 1 : b }); t += T * 0.86; a = b > 0.97 ? 1 : b } } else skref.push({ t: byrjun, T: T0 * (L ? 1.05 : 1), a: 0, b: 1 })
  // Áætlun handar: hlutfall leiðar að glasi og hæð yfir borði. Lok hreyfingarinnar ráðast af því hvenær gripið næst.
  let nad: number | null = null, velt: number | null = null, laus = D ? 1 : 0, tilbaka = 1e6, yfir = 0
  const x = [...upphaf], v = [0, 0, 0], a = [0, 0, 0], TAU = 0.045, B = 3
  const X = new Float32Array(N * 3), V = new Float32Array(N * 3), HR: P[] = [], HV: P[] = [], HA: P[] = []
  const aetlun = (t: number): [P, P, P] => {
    const r: P = [...upphaf], w: P = [0, 0, 0], q: P = [0, 0, 0]
    const baeta = (k: number, dk: number, ddk: number, st: ArrayLike<number>) => { for (let i = 0; i < 3; i++) { r[i] += k * st[i]; w[i] += dk * st[i]; q[i] += ddk * st[i] } }
    for (const z of skref) { const [m, dm, ddm] = mjuk((t - z.t) / z.T, z.T); baeta(m * (z.b - z.a), dm * (z.b - z.a), ddm * (z.b - z.a), d) }
    const hm = D ? 1.9 : L ? 1.25 : 1
    if (nad !== null) { const upp = [0, D ? 5 : 9, 0], a1 = mjuk((t - nad - 0.35) / (0.8 * hm), 0.8 * hm), a2 = mjuk((t - nad - 0.35 - 0.8 * hm - 0.8) / (0.8 * hm), 0.8 * hm); baeta(a1[0] - a2[0], a1[1] - a2[1], a1[2] - a2[2], upp) }
    if (t > tilbaka) { const T = 1.0 * hm, m = mjuk((t - tilbaka) / T, T); baeta(-m[0], -m[1], -m[2], d) }
    return [r, w, q]
  }
  const seinkad = (i: number, s: number) => Math.max(0, i - Math.round(s / DT))
  for (let i = 0; i < N; i++) {
    const t = i * DT - FYRIR, [r, w, q] = aetlun(t); HR.push(r); HV.push(w); HA.push(q)
    for (let k = 0; k < 3; k++) { X[i * 3 + k] = x[k]; V[i * 3 + k] = v[k] }
    const hradinn = Math.hypot(...v), naerri = S(0.55, 0.95, e.reduce((z, c, k) => z + c * (x[k] - upphaf[k]), 0) / cm) * (t < tilbaka ? 1 : 0.35)
    for (let k = 0; k < 3; k++) {
      let u: number
      if (L) {
        // Vöðvarnir sem toga af stað byggjast hægt upp og halda of lengi, og vöðvarnir sem hemla koma of seint.
        const j = seinkad(i, 0.05), jh = seinkad(i, 0.1), jb = seinkad(i, 0.075), st = HV[j][k] * HA[j][k] >= 0 ? HA[j][k] * 0.98 : 0, he = HV[jh][k] * HA[jh][k] < 0 ? HA[jh][k] * 0.55 : 0
        const Kp = 30 + 28 * naerri, Kd = 6 + 2 * naerri
        u = st + he + B * HV[j][k] + Kp * (HR[jb][k] - X[jb * 3 + k]) + Kd * (HV[jb][k] - V[jb * 3 + k])
        // Snúningskraftar milli liða sem enginn spáir fyrir um toga höndina af leið.
        u += hl[k] * hradinn * 2.1 * Math.sin(t * 7 + frae * 2) + (k === 1 ? hradinn * 0.9 * Math.sin(t * 9 + frae) : 0)
        if (t > byrjun) u += naerri * (t < tilbaka ? 1 : 0) * 270 * (Math.sin(t * 19.5 + frae + k * 2.1) * (0.6 + 0.4 * Math.sin(t * 5.3 + k))) * (k === 1 ? 0.4 : Math.abs(e[k])) * (0.35 + 0.65 * hradi)
      } else u = q[k] + B * v[k] + (D ? 60 : 110) * (r[k] - x[k]) + (D ? 13 : 19) * (w[k] - v[k])
      a[k] += ((u - a[k]) * DT) / TAU
      if (!L) a[k] = u
    }
    for (let k = 0; k < 3; k++) { v[k] += (a[k] - B * v[k]) * DT; x[k] += v[k] * DT }
    // Hvíldarskjálfti: um 5 sveiflur á sekúndu, dofnar þegar hreyfingin byrjar og kemur aftur í kyrrstöðu.
    laus += ((D && Math.hypot(...w) < 1.2 && (t < byrjun || nad !== null) ? 1 : 0) - laus) * DT * (Math.hypot(...w) < 1.2 ? 2.2 : 9)
    const sk = laus * (0.8 + 0.2 * Math.sin(t * 1.7)) * Math.sin(t * 2 * Math.PI * 4.9), ma = Math.min(1, laus * 1.4)
    const leid = e.reduce((z, c, k) => z + c * (x[k] - upphaf[k]), 0)
    for (let k = 0; k < 3; k++) p[i * 3 + k] = x[k] + (D ? ma * sk * [0.75, 0.35, 0.3][k] : 0)
    s[i] = nad !== null && t < tilbaka ? 1 : leid / cm; kraftur[i] = kl(e.reduce((z, c, k) => z + c * (a[k]), 0) / 260, -1, 1)
    if (t > byrjun && t < tilbaka && nad === null) yfir = Math.max(yfir, leid - cm)
    const fj = Math.hypot(...glas.map((g, k) => g - x[k]))
    if (!gripa) { if (tilbaka > 1e5 && fj < 0.6 && hradinn < 4) tilbaka = t + 0.45 }
    else if (nad === null && velt === null && t > byrjun + 0.1) {
      if (leid - cm > 3.4 || (fj < 5 && leid > cm - 2 && Math.abs(hl[0] * (x[0] - glas[0]) + hl[2] * (x[2] - glas[2])) > 3)) { velt = t; tilbaka = t + 1.3 }
      else if (fj < (L ? 1.15 : 0.5) && hradinn < (L ? 9 : 4) && (!L || t > byrjun + T0 + 0.55)) { nad = t; const hm = D ? 1.9 : L ? 1.25 : 1; tilbaka = t + 0.35 + 1.6 * hm + 0.8 + 0.5 }
    }
    const lok = nad !== null ? S(nad, nad + 0.3, t) * (1 - S(tilbaka - 0.35, tilbaka, t)) : 0, opna = S(byrjun, byrjun + 0.3, t) * (1 - S(tilbaka + (D ? 1.1 : 0.55), tilbaka + (D ? 1.9 : 1.05), t))
    grip[i] = opna + lok
    const h = kl(Math.hypot(...a) / 170 + hradinn / 90), und = S(-0.02, 0.1, t) * (1 - S(byrjun + 0.2, byrjun + 0.7, t))
    virkni[i * 3] = kl(S(byrjun - 0.16, byrjun, t) * 0.25 * (1 - S(tilbaka + 1, tilbaka + 1.6, t)) + h * (D ? 0.8 : 1)); virkni[i * 3 + 1] = L ? 0 : kl(0.12 + h + und * 0.4); virkni[i * 3 + 2] = kl(0.15 + und * 0.9 + 0.45 * h) * (D ? 0.35 : 1)
  }
  const fasi = (t: number): Fasi => t < byrjun ? 'hvild' : velt !== null && t > velt && t < tilbaka ? 'velt' : t > tilbaka ? 'til' : nad === null || t < nad ? 'teygja' : t < nad + 0.35 ? 'grip' : t < nad + 1.15 + (D ? 1.5 : 0.8) ? 'lyfta' : 'nidur'
  return { n: N, upphaf, glas, heili, gripa, p, kraftur, s, grip, virkni, nad, velt, yfir, byrjun, tilbaka, lok: Math.min(LENGD - 0.1, tilbaka + (D ? 2.2 : 1.7)), fasi }
}

/** Hvar höndin sést á tímanum t. Lófinn snýr inn á við, svo höndin sveigir aðeins út og kemur að glasinu frá hlið. Annars færu fingurnir í gegnum það. */
export function stadur(f: Ferd, t: number, ut: P): P {
  for (let k = 0; k < 3; k++) ut[k] = lesa(f.p, t, 3, k)
  const s = lesa(f.s, t), dz = Math.max(1, f.glas[2] - f.upphaf[2]), k = Math.max(0, 0.3 + (f.glas[0] - f.upphaf[0]) / dz), eftir = Math.max(0, (1 - s) * dz)
  ut[0] += k * 11 * (1 - Math.exp(-eftir / 11)) * S(0, 0.3, s); return ut
}
/** Hve langt höndin ýtir glasinu til hliðar og fram áður en hún grípur, í cm. */
export function ytt(f: Ferd, p: P): [number, number] { const d = p[2] - f.glas[2], fram = Math.max(0, d - 1.6), z = Math.abs(d - fram); return [z > 6 ? 0 : Math.min(0, p[0] - f.glas[0] + 0.3 - 0.32 * z), fram] }

/** Aðlögun að gleraugum sem hliðra sjóninni. Eftir hvert skipti lagfærir litli heili skipunina um hluta af villunni. */
export const HLIDRUN = 11
export function naestaLeidretting(leidretting: number, villa: number, heili: boolean) { return heili ? leidretting - 0.27 * villa : leidretting - 0.015 * villa }
