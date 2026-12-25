import { ALLIR_KAFLAR } from '../heim/kaflar'
import { FLOKKAR, flokkurKafla } from '../forsida/skipan'

/** Staður sem notandinn stökk frá, svo til baka skili honum þangað aftur. */
interface Upphaf { hash: string; heiti: string; /** Síðan sem var opin, fyrir kafla sem hafa hana ekki í slóðinni. */ ham?: string; /** Byrjun slóðarinnar sem stokkið var á. Fari notandinn þaðan sjálfur gleymist staðurinn. */ til: string }
const STAFLI: Upphaf[] = []
let endurkoma: Upphaf | null = null
const hlutar = (h: string) => h.replace(/^[^#]*#?\/?/, '').split('/'), kafli = (s: string) => ALLIR_KAFLAR.find((k) => k.slod === s)
const passar = (u: Upphaf) => `${hlutar(location.hash).join('/')}/`.startsWith(`${u.til}/`)
/** Leiksvid merkir staðinn á rammann: heiti hlutarins sem er skoðaður og síðuna sem er opin. */
const stadur = () => { const e = document.querySelector<HTMLElement>('.leiksvid'); return { heiti: e?.dataset.stadur, ham: e?.dataset.ham } }

/** Stökk innan kafla á aðra síðu, t.d. úr Golgi-kerfinu í leið próteinsins. Stökk á milli kafla eru skráð sjálf. */
export function stokkva(til: string) {
  const { heiti, ham } = stadur()
  STAFLI.push({ hash: location.hash, heiti: heiti ?? 'Til baka', ham, til: hlutar(`#${til}`).slice(0, 2).join('/') })
  location.hash = til
}
addEventListener('hashchange', (e) => {
  const fra = hlutar(e.oldURL.includes('#') ? e.oldURL : ''), nu = hlutar(location.hash), efst = STAFLI.at(-1)
  endurkoma = null
  if (efst?.hash === location.hash) { endurkoma = STAFLI.pop()!; return }
  const k = kafli(fra[0])
  if (!kafli(nu[0])) STAFLI.length = 0
  else if (k && fra[0] !== nu[0]) { const { heiti, ham } = stadur(); STAFLI.push({ hash: `#/${fra.join('/')}`, heiti: heiti ?? k.nafn, ham, til: nu[0] }) }
  else while (STAFLI.length && !passar(STAFLI.at(-1)!)) STAFLI.pop()
})
/** Síðan sem var opin þegar farið var úr kaflanum, ef notandinn er að koma þangað aftur. */
export const komidAftur = (slod: string) => (endurkoma && hlutar(endurkoma.hash)[0] === slod ? endurkoma.ham : undefined)

export interface Bak { heiti: string; fara: () => void }
/** Til baka: þangað sem notandinn stökk frá, annars eitt þrep upp: yfirlit kaflans, flokkurinn og loks líkaminn. */
export function tilBaka(heim: () => void, yfirlit?: () => void): Bak {
  const u = STAFLI.at(-1)
  if (u && passar(u)) return { heiti: u.heiti, fara: () => { location.hash = u.hash } }
  if (yfirlit) return { heiti: 'Yfirlit', fara: yfirlit }
  const s = hlutar(location.hash)[0], f = FLOKKAR.find((x) => x.id === flokkurKafla(s))
  return { heiti: (f?.nafn === kafli(s)?.nafn ? f?.heiti : f?.nafn) ?? 'Líkaminn', fara: heim }
}
