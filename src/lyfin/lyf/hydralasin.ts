import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, munnur } from '../gogn'

const LYF = '#9fd8a0'

export const hydralasin: Lyfjagogn = {
  id: 'hydralasin', n: 'Hýdralasín', efni: 'Hýdralasín', serheiti: ['Apresoline'], flokkur: 'hjarta', lina: 'Háþrýstingur', litur: LYF,
  ferd: [
    { ...munnur('Tafla', 'Lyfið sogast vel upp úr görninni.'), b: 'GG 780' },
    { id: 'lifur', n: 'Görn og lifur', h: 'Hraðir og hægir', x: 'Ensímið NAT2 í görn og lifur gerir lyfið óvirkt. Erfðir ráða hve hratt það gerist. Hjá þeim sem gera það hægt kemst meira í blóðið. Þá getur blóðþrýstingurinn fallið mikið og púlsinn rokið upp.', b: 'GG 138, 780', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.6, lif: ['lifur'] },
    { id: 'hjarta', n: 'Slagæðarnar', h: 'Víkkar slagæðar, ekki bláæðar', x: 'Blóðið ber lyfið út í slagæðarnar. Þar slakar það á sléttum vöðvum í veggjum smárra slagæða. Það verkar ekki á bláæðar. Hvernig það slakar á vöðvanum er ekki að fullu þekkt.', b: 'GG 779, 780; RD 298', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'thrystingur', n: 'Slagæðar', p: [0.9, 3.2, 0.3], hl: -90, lif: [], d: 8, m: 'Blóðþrýstingur lækkar', an: { h: 'Háþrýstingur', x: 'Þröngar slagæðar auka viðnámið sem hjartað þarf að dæla á móti.', b: 'GG 780' }, med: { h: 'Lítill svimi við að standa upp', x: 'Viðnámið minnkar mest í æðum hjarta, heila og nýrna. Bláæðarnar víkka ekki og blóð safnast því ekki í fótunum. Þrýstingurinn lækkar því jafnt liggjandi og standandi.', b: 'GG 780' } },
    { id: 'vidbragd', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], d: 8, m: 'Hjartað svarar á móti', med: { h: 'Púlsinn hækkar', x: 'Þrýstinemar skynja lægri þrýsting og örva driftaugakerfið. Hjartað slær hraðar og kröftugar, renín eykst og líkaminn heldur í salt og vatn. Þetta vinnur á móti lyfinu, svo það er oft gefið með betablokka og þvagræsilyfi.', b: 'GG 780' } },
    { id: 'bilun', n: 'Hjartabilun', p: [-0.35, 4.3, 0.5], hl: -90, lif: ['hjarta'], d: 9, m: 'Með nítrati', med: { h: '6,2% dóu, en 10,2% á lyfleysu', x: 'Hýdralasín minnkar mótstöðuna sem hjartað dælir á móti og nítrat minnkar blóðið sem kemur að því. Í A-HeFT fengu 1050 svartir sjúklingar með hjartabilun bæði lyfin eða lyfleysu. Rannsókninni var hætt snemma vegna þess að fleiri dóu á lyfleysu.', b: 'RD 306', r: ['hydraheft'] } },
  ],
  auka: [
    { id: 'hofud', n: 'Höfuð', p: HOFUD, tala: 'Algengt', h: 'Höfuðverkur, roði og hjartsláttur', x: 'Víðar æðar og hraður púls valda höfuðverk, roða í andliti og hjartslætti. Höfuðverkurinn getur verið svo slæmur að hætta þarf á lyfinu.', b: 'GG 780' },
    { id: 'hjarta', n: 'Hjarta', p: HJ, alv: true, tala: 'Ef kransæðar eru þröngar', h: 'Hjartaöng', x: 'Hraðari hjartsláttur eykur súrefnisþörf hjartans. Hjá fólki með þröngar kransæðar getur það valdið hjartaöng eða hjartaáfalli.', b: 'GG 780' },
    { id: 'ulfar', n: 'Liðir og húð', p: [0.55, 2.2, 0.3], tala: 'Algengast hjá hægum', h: 'Lyfjatengdir rauðir úlfar', x: 'Ónæmiskerfið fer að ráðast á eigin vef, í liðum, húð og víðar. Þetta er algengast hjá þeim sem gera lyfið hægt óvirkt.', b: 'GG 159, 780; RD 158, 743' },
  ],
  spurn: [
    { q: 'Hvers vegna hækkar púlsinn af hýdralasíni?', o: ['Þrýstinemar skynja lægri þrýsting og örva hjartað', 'Lyfið örvar beta-1-viðtaka', 'Lyfið lokar kalíumgöngum', 'Lyfið veldur blóðleysi'], x: 'Þetta vinnur á móti lyfinu.', b: 'GG 780' },
    { q: 'Hvers vegna veldur hýdralasín sjaldan svima þegar staðið er upp?', o: ['Það víkkar ekki bláæðar', 'Það hækkar púlsinn', 'Það fer ekki í heilann', 'Það eykur blóðmagnið'], x: 'Blóð safnast ekki í fótunum.', b: 'GG 780' },
    { q: 'Hvaða erfðaþáttur skiptir máli fyrir hýdralasín?', o: ['Hve hratt NAT2 gerir lyfið óvirkt', 'Blóðflokkur', 'Fjöldi beta-viðtaka', 'Litblinda'], x: 'Hægir fá meira lyf í blóðið og oftar rauða úlfa.', b: 'GG 138, 780' },
  ],
}
