import type { Lyfjagogn } from '../gerd'

const LYF = '#f4f0dc', ANDLIT: [number, number, number] = [0.3, 6.35, 0.95], KINN: [number, number, number] = [-0.3, 6.35, 0.95]

export const bensoylperoxid: Lyfjagogn = {
  id: 'bensoylperoxid', n: 'Bensóýlperoxíð', efni: 'Bensóýlperoxíð', serheiti: ['Basiron', 'Duac'], flokkur: 'hud', lina: 'Þrymlabólur', litur: LYF, stadbundid: 'Lyfið verkar þar sem það er borið á', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borið á húðina', x: 'Hlaup eða krem er borið á bólurnar og húðina í kring. Lyfið verkar í hársekkjunum þar sem bakteríurnar lifa.', b: 'GG 1817', r: ['bpoorv'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'sekkur', n: 'Í húðinni', h: 'Brotnar hratt niður', x: 'Í húðinni brotnar lyfið niður í bensósýru og losar sindurefni á leiðinni. Það eru þau sem vinna á bakteríunum.', r: ['bpoorv'], vegur: 'hud', merki: 'Í húðinni', fra: 'virkt', til: 'ovirkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Hársekkurinn', g: 'vefur', sena: 'Bakterian', horn: { fra: [0.4, 0.7, 14.5], a: [-0.05, 0, 0] }, ked: 'sekkur', h: 'Bakteríunum fækkar', x: 'Sindurefnin skemma vegg bakteríanna og drepa þær. Þau vinna líka á öðrum bakteríum og sveppum á húðinni. Með færri bakteríum dregur úr bólgunni.', b: 'GG 1817', r: ['bpoorv', 'bpohud'], an: ['Tappi, fita og bakteríur', 'Fitan kemst ekki út. Bakteríum fjölgar, daufkyrningar streyma að og gröftur myndast.', 'RD 364; Ro 311'], lykill: [['#f0c860', 'Fitukirtill'], ['#e0c090', 'Hornfrumur'], ['#8fe05a', 'Bakteríur'], ['#f4ecd0', 'Daufkyrningar']], smatt: 'Hársekkurinn er sá sami og á síðu ísótretínóíns. Lyfið sjálft er ekki teiknað.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    sekkur: [['Hársekkurinn stíflast.', 'Bakteríur fjölga sér á fitunni.', 'Daufkyrningar streyma að.', 'Graftarbóla myndast.'], ['Lyfið brotnar niður í húðinni.', 'Sindurefni losna.', 'Þau drepa bakteríurnar.', 'Bólgan hjaðnar.']],
  },
  ahrif: [
    { id: 'bolur', n: 'Bólur', p: ANDLIT, hl: 90, sv: 'blettur', d: 6, m: 'Færri bólur', an: { h: 'Bakteríur í stífluðum hársekk', x: 'Cutibacterium acnes lifir á húðfitunni. Þegar hársekkurinn stíflast fjölgar henni og bólga myndast. Bólunum fækkar þegar bakteríunum fækkar.', b: 'GG 1817; RD 364' }, med: { h: 'Bólum fækkaði á 12 vikum', x: '33 manns með bólur báru lyfið á sig í 12 vikur. Bólurnar minnkuðu og bakteríunni fækkaði á húðinni.', r: ['bpohud'] } },
    { id: 'onaemi', n: 'Með sýklalyfi', p: KINN, hl: -90, sv: 'blettur', d: 6, m: 'Ver sýklalyfið gegn ónæmi', an: { h: 'Bakterían verður ónæm', x: 'Hjá fólki sem bar sýklalyfið klindamýcín eitt á sig voru 47 af 100 bakteríustofnum ónæmir fyrir því.', r: ['bpokli'] }, med: { h: '23 af 100 í stað 47', x: 'Þegar bensóýlperoxíð var með voru helmingi færri stofnar ónæmir. Á tilraunastofu varð enginn stofn ónæmur þegar efnin voru saman.', r: ['bpokli'] } },
  ],
  auka: [
    { id: 'thurr', n: 'Þurr og ert húð', p: ANDLIT, tala: 'Tíðni ekki gefin upp', h: 'Varnarlag húðarinnar veikist', x: 'Eftir 12 vikur tapaði húðin meira vatni en áður. Lyfið fækkar líka öðrum bakteríum, svo færri tegundir lifa á húðinni.', r: ['bpohud'] },
    { id: 'tretinoin', n: 'Með tretínóíni', p: KINN, tala: 'Á við alla', h: 'Eyðir tretínóíni', x: 'Bensóýlperoxíð gerir tretínóín óvirkt. Þau eru því ekki borin á samtímis.', b: 'GG 1810' },
  ],
  spurn: [
    { q: 'Hvernig drepur bensóýlperoxíð bakteríur?', o: ['Það losar sindurefni sem skemma þær', 'Það stöðvar ríbósóm þeirra', 'Það stöðvar smíði DNA', 'Það sest á ensím sem byggja vegginn'], x: 'Lyfið brotnar niður í húðinni og sindurefnin skemma vegg bakteríanna.', r: ['bpoorv'] },
    { q: 'Af hverju er bensóýlperoxíð oft haft með sýklalyfi á bólur?', o: ['Þá verða færri bakteríur ónæmar', 'Það eykur frásog sýklalyfsins', 'Það kemur í stað sólarvarnar', 'Það dregur úr lykt'], x: 'Færri stofnar urðu ónæmir fyrir klindamýcíni þegar bensóýlperoxíð var með.', r: ['bpokli'] },
    { q: 'Af hverju eru bensóýlperoxíð og tretínóín ekki borin á samtímis?', o: ['Bensóýlperoxíð gerir tretínóín óvirkt', 'Þau mynda eitur saman', 'Tretínóín eyðir bensóýlperoxíði', 'Húðin tekur aðeins annað upp'], x: 'Þau eru borin á hvort á sínum tíma.', b: 'GG 1810' },
  ],
}
