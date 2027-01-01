import { ENNI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ } from '../gogn'

const LYF = '#9fd86a'

export const permetrin: Lyfjagogn = {
  id: 'permetrin', n: 'Permetrín', efni: 'Permetrín', heiti: 'Permetrín', flokkur: 'syking', lina: 'Kláðamaur og lús', litur: LYF, stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  systur: [['Bensýlbensóat', 'Malaþíon'], 'RD 363'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Krem eða lausn á húð', x: 'Við kláðamaur er krem borið á húðina. Við lús er veikara krem eða lausn sett í hárið. Aðeins um 2% eða minna fara gegnum húðina í blóðið.', b: 'GG 1818; Go 1520', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'maur', n: 'Maurinn', h: 'Taugar skordýrsins lamast', x: 'Permetrín er smíðað eftir skordýraeitri úr krýsantemum. Það heldur natríumgöngum í taugum maursins eða lúsarinnar opnum, svo taugarnar senda boð í sífellu og lamast svo.', b: 'GG 1818; RD 568', vegur: 'hud', merki: 'Maurinn', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'vefir', n: 'Það sem fer inn', h: 'Líkaminn brýtur það hratt niður', x: 'Spendýr þola lyfið betur en skordýr. Ensím í líkamanum kljúfa það fljótt í óvirk efni.', b: 'Go 1520', vegur: 'vefir', fra: 'virkt', til: 'ovirkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húð', p: [2.1, 0.2, 0.5], hl: -70, sv: 'blettur', d: 9, m: 'Kláðamaur hverfur oftast', an: { h: 'Maurinn grefur göng í húðinni', x: 'Kláðamaur er örsmár áttfætlingur sem grefur sig í hornlag húðarinnar. Kláðinn getur orðið mjög mikill og sár sýkst.', b: 'GG 1818', r: ['ivklnat'] }, med: { h: '65 af 100 lausir eftir viku', x: 'Í sex rannsóknum með 613 manns voru 65 af 100 lausir við maurinn eftir viku með permetrínkremi en 43 af 100 með ívermektíntöflu. Eftir tvær vikur var munurinn lítill sem enginn.', r: ['ivcochrane'] } },
    { id: 'har', n: 'Hársvörður', p: [0, 7.9, 0], hl: -90, sv: 'har', m: 'Höfuðlús drepst', an: { h: 'Lús getur orðið ónæm', x: 'Breytingar í natríumgöngum skordýra geta gert þau ónæm fyrir lyfinu. Það hefur sést hjá veggjalús og fleiri skordýrum.', b: 'GG 1818' }, med: { h: 'Veikara krem eða hárlausn', x: 'Lyfið drepur lúsina á sama hátt og maurinn.', b: 'GG 1818' } },
    { id: 'blod', n: 'Moskítónet', p: HJ, hl: 90, lif: ['hjarta'], m: 'Færri moskítóbit', an: { h: 'Flugan ber malaríu á milli', x: 'Malaría smitast með biti moskítóflugu.', b: 'RD 699' }, med: { h: 'Net vætt í permetríni', x: 'Rúmnet með permetríni eru mjög áhrifarík og hornsteinn margra herferða gegn malaríu.', b: 'RD 699; GG 1411' } },
  ],
  auka: [
    { id: 'hud', n: 'Aukaverkun á húð eða annars staðar', p: [2.1, 0.2, 0.5], kort: 'hud', tala: '4 af 100', hopur: '502 manns með kláðamaur í fjórum rannsóknum. Með ívermektíni voru það 5 af 100.', rh: ['ivcochrane'], h: 'Fáir finna fyrir neinu', x: 'Enginn hætti á lyfinu vegna aukaverkana. Rannsóknirnar sögðu þó illa frá aukaverkunum.', r: ['ivcochrane'] },
    { id: 'nalar', n: 'Dofi eða stingir í andliti', p: ENNI, tala: 'Fer eftir magni á húð', h: 'Lyfið nær til tauga í húðinni', x: 'Efni af þessum flokki geta farið gegnum húðina beint í skyntaugar og valdið dofa eða stingjum.', b: 'Go 1521' },
  ],
  spurn: [
    { q: 'Á hvað verkar permetrín?', o: ['Natríumgöng í taugum skordýra', 'Frumuvegg baktería', 'Klóríðgöng orma', 'Ensím sveppa'], x: 'Göngin haldast opin og taugarnar lamast.', b: 'GG 1818' },
    { q: 'Hvers vegna þolir fólk permetrín vel?', o: ['Lítið fer inn og líkaminn brýtur það hratt niður', 'Það binst ekki við neitt í mönnum', 'Nýrun skila því strax', 'Það er gefið í svo litlu magni'], x: 'Um 2% eða minna fara í blóðið.', b: 'Go 1520' },
    { q: 'Hvaða lyf var með betri árangur eftir viku við kláðamaur?', o: ['Permetrínkrem', 'Ívermektíntafla', 'Enginn munur', 'Hvorugt virkaði'], x: '65 af 100 á móti 43 af 100.', r: ['ivcochrane'] },
  ],
}
