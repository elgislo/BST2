import { ALLIR_KAFLAR } from '../heim/kaflar'
import { heimaKafla, heitiStadar } from '../forsida/skipan'

/** Staður sem notandinn stökk frá, svo til baka skili honum þangað aftur. */
interface Upphaf { hash: string; heiti: string; /** Síðan sem var opin, fyrir kafla sem hafa hana ekki í slóðinni. */ ham?: string; /** Byrjun slóðarinnar sem stokkið var á. Fari notandinn þaðan sjálfur gleymist staðurinn. */ til: string; /** Opnað beint af forsíðunni. Gildir á öllum síðum kaflans þar til yfirlit hans er opnað. */ forsida?: true }
const STAFLI: Upphaf[] = []
let endurkoma: Upphaf | null = null
/** Staðurinn á forsíðunni sem kaflinn var opnaður úr, t.d. liffaeri/meltingarfaeri. */
let forstadur: string | null = null
const hlutar = (h: string) => h.replace(/^[^#]*#?\/?/, '').split('/'), kafli = (s: string) => ALLIR_KAFLAR.find((k) => k.slod === s)
const passar = (u: Upphaf) => `${hlutar(location.hash).join('/')}/`.startsWith(`${u.til}/`)
/** Leiðin geymist í vafraflipanum svo til baka skili á sama stað þótt síðan sé endurhlaðin. Hún gildir aðeins ef flipinn er enn á slóðinni sem hún var skráð á. */
const LEID = 'leid'
try { const g = JSON.parse(sessionStorage.getItem(LEID) ?? 'null') as { nu: string; stafli: Upphaf[]; forstadur: string | null } | null; if (g?.nu === location.hash) { STAFLI.push(...g.stafli); forstadur = g.forstadur } } catch { /* geymsla lokuð */ }
const muna = () => { try { sessionStorage.setItem(LEID, JSON.stringify({ nu: location.hash, stafli: STAFLI, forstadur })) } catch { /* geymsla lokuð */ } }
/** Leiksvid merkir staðinn á rammann: heiti hlutarins sem er skoðaður og síðuna sem er opin. */
const stadur = () => { const e = document.querySelector<HTMLElement>('.leiksvid'); return { heiti: e?.dataset.stadur, ham: e?.dataset.ham } }

/** Stökk innan kafla á aðra síðu, t.d. úr Golgi-kerfinu í leið próteinsins. Stökk á milli kafla eru skráð sjálf. */
export function stokkva(til: string) {
  const { heiti, ham } = stadur()
  STAFLI.push({ hash: location.hash, heiti: heiti ?? 'Til baka', ham, til: hlutar(`#${til}`).slice(0, 2).join('/') })
  location.hash = til
}
addEventListener('hashchange', (e) => {
  // Beðið er þar til aðrir hafa brugðist við, því gömul slóð getur vísað á nýja.
  setTimeout(muna)
  const fra = hlutar(e.oldURL.includes('#') ? e.oldURL : ''), nu = hlutar(location.hash), efst = STAFLI.at(-1)
  endurkoma = null
  if (efst?.hash === location.hash) { endurkoma = STAFLI.pop()!; if (!kafli(nu[0])) forstadur = null; return }
  const k = kafli(fra[0])
  if (!kafli(nu[0])) forstadur = null
  else if (!k && fra[0] !== 'heimildir') forstadur = fra.join('/')
  if (!kafli(nu[0])) STAFLI.length = 0
  else if (k && fra[0] !== nu[0]) { const { heiti, ham } = stadur(); STAFLI.push({ hash: `#/${fra.join('/')}`, heiti: heiti ?? k.nafn, ham, til: nu[0] }) }
  // Síða sem var opnuð beint af forsíðunni, t.d. nýrnahettan úr Kirtlum, skilar beint þangað en ekki á yfirlit kaflans, líka eftir að skipt er um síðu.
  else if (!k && forstadur !== null && nu[1]) STAFLI.push({ hash: `#/${forstadur}`, heiti: heitiStadar(forstadur), til: nu[0], forsida: true })
  else while (STAFLI.length && (!passar(STAFLI.at(-1)!) || (STAFLI.at(-1)!.forsida && !nu[1]))) STAFLI.pop()
})
/** Síðan sem var opin þegar farið var úr kaflanum, ef notandinn er að koma þangað aftur. */
export const komidAftur = (slod: string) => (endurkoma && hlutar(endurkoma.hash)[0] === slod ? endurkoma.ham : undefined)

/** Slóðin á forsíðunni sem kaflinn skilar á. */
export const forsidustadur = (slod: string) => forstadur ?? heimaKafla(slod)

export interface Bak { heiti: string; fara: () => void }
/** Til baka: þangað sem notandinn stökk frá, annars eitt þrep upp: yfirlit kaflans, flokkurinn og loks líkaminn. */
export function tilBaka(heim: () => void, yfirlit?: () => void): Bak {
  const u = STAFLI.at(-1)
  if (u && passar(u)) return { heiti: u.heiti, fara: () => { location.hash = u.hash } }
  if (yfirlit) return { heiti: 'Yfirlit', fara: yfirlit }
  const s = hlutar(location.hash)[0]
  return { heiti: heitiStadar(forsidustadur(s), kafli(s)?.nafn), fara: heim }
}
