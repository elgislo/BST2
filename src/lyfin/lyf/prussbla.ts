import type { Lyfjagogn } from '../gerd'
import { munnur } from '../gogn'

const LYF = '#1c3f94'

export const prussbla: Lyfjagogn = {
  id: 'prussbla', n: 'Prússneskt blátt', efni: 'Prússneskt blátt (járnhexasýanóferrat)', serheiti: ['Radiogardase'], flokkur: 'verkir', lina: 'Þallíum- og sesíumeitrun', litur: LYF,
  ferd: [
    { ...munnur('Hylki', 'Prússneskt blátt er gamalt litarefni. Það er tekið inn í hylkjum.'), b: 'Go 1357' },
    { id: 'tharmar', n: 'Þarmar', h: 'Grípur málminn í görninni', x: 'Litarefnið frásogast ekki. Í þörmunum tekur það til sín þallíum og sesíum.', b: 'Go 1357', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: ['dausgorn'] },
    { id: 'ristill', n: 'Út með hægðum', h: 'Málmurinn fer með', x: 'Nær allt litarefnið fer óbreytt út með hægðum og tekur málminn með sér.', b: 'Go 1357', vegur: 'ristill', fra: 'virkt', til: 'ovirkt', lif: ['ristill'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'tharmar', n: 'Þarmarnir', p: [0.2, 1.9, 0.9], hl: 90, lif: ['dausgorn', 'ristill'], d: 8, m: 'Dregur málminn úr líkamanum', an: { h: 'Málmurinn hringsólar', x: 'Þallíum og sesíum fara úr blóðinu í görnina og frásogast þaðan aftur. Sesíum hegðar sér líkt og kalíum í líkamanum.', b: 'Go 1357, 1359' }, med: { h: 'Kristallinn heldur stórum jónum', x: 'Í kristallinum situr venjulega kalíum. Þallíum og sesíum eru stærri jónir og festast betur. Málmurinn sem fer í görnina kemst þá ekki til baka.', b: 'Go 1357' } },
    { id: 'geisli', n: 'Geislavirkt sesíum', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Styttir geislunina', an: { h: 'Sesíum helst lengi í líkamanum', x: 'Geislavirkt sesíum losnar við kjarnorkuslys. Það helst í líkamanum mánuðum saman.', b: 'Go 1359' }, med: { h: 'Fer hraðar út', x: 'Eftir slysið í Goiânia í Brasilíu styttist tíminn sem sesíum var í líkamanum um þriðjung að meðaltali.', b: 'Go 1359' } },
  ],
  auka: [
    { id: 'blatt', n: 'Blár litur', p: [0.05, 6.4, 0.75], tala: 'Kemur fyrir', h: 'Skaðlaust', x: 'Munnur og tennur geta orðið blá ef hylkin eru opnuð. Sviti og tár geta blánað. Liturinn hverfur þegar hætt er.', b: 'Go 1357, 1358' },
    { id: 'haegdir', n: 'Hægðatregða', p: [0.2, 1.9, 0.9], tala: 'Kemur fyrir', h: 'Af eitruninni, ekki lyfinu', x: 'Hægðatregða er nær alltaf til staðar í þallíumeitrun. Þá fer lyfið hægar út.', b: 'Go 1358' },
  ],
  spurn: [
    { q: 'Hvar verkar prússneskt blátt?', o: ['Í þörmunum, það frásogast ekki', 'Í nýrunum', 'Í beinunum', 'Í lifrinni'], x: 'Það fer út með hægðum.', b: 'Go 1357' },
    { q: 'Af hverju heldur kristallinn þallíum frekar en kalíum?', o: ['Þallíumjónin er stærri og festist betur', 'Kalíum er ekki til í görninni', 'Þallíum er neikvætt hlaðið', 'Kristallinn brotnar í kalíum'], x: 'Stærri jónir festast betur.', b: 'Go 1357' },
  ],
}
