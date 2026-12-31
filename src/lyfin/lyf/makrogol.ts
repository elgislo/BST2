import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, munnur, SMA } from '../gogn'

const LYF = '#f2f0e6', DIGUR = ['botnristill', 'risristill', 'thverristill', 'fallristill']

export const makrogol: Lyfjagogn = {
  id: 'makrogol', n: 'Makrógól', efni: 'Makrógól (pólýetýlen glýkól)', serheiti: ['Movicol', 'Laxoberal'], flokkur: 'melting', lina: 'Hægðatregða og tæming ristils', litur: LYF, stadbundid: 'Lyfið verkar inni í þörmunum', ekkiBlod: true,
  systur: [['Laktúlósi'], 'RD 404; GG 1332'],
  ferd: [
    { ...munnur('Duftið er leyst upp í vatni', 'Makrógól er löng keðja úr sömu einingunni, endurtekinni aftur og aftur. Sameindin er svo stór að nær ekkert af henni frásogast.'), b: '462; GG 1332; RD 404' },
    { id: 'tharmar', n: 'Smágirni', h: 'Fer í gegn óbreytt', x: 'Keðjan hvarfast ekki við neitt í þörmunum. Hún heldur í vatnið sem hún var gleypt með.', b: 'GG 1332; RD 404', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'ristill', n: 'Ristill', h: 'Vatnið verður eftir', x: 'Ristillinn tekur venjulega upp mest af vatninu sem eftir er. Makrógól heldur hluta þess eftir, svo hægðirnar verða mýkri og meiri. Lyfið fer svo út með þeim.', b: '479; GG 1329, 1332', vegur: 'ristill', fra: 'virkt', til: 'virkt', lif: DIGUR },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Þarmurinn', g: 'vefur', sena: 'Vatnid', horn: { fra: [1.6, 1.6, 14.5], a: [0.45, -0.1, 0] }, ked: 'vatn', rofi: ['Hægðatregða', 'Með makrógóli'], h: 'Vatnið verður eftir í þarminum', x: 'Löngu keðjurnar binda vatn, svo ristillinn nær ekki að taka það allt upp. Meira rúmmál þenur þarminn og bylgjurnar ýta hægðunum hraðar áfram.', b: 'GG 1332; RD 404', an: ['Hægðirnar harðna', 'Því lengur sem hægðirnar sitja í ristlinum, því meira vatn tekur hann úr þeim. Þær verða harðar og geta setið fastar.', '479; GG 1329'], lykill: [['#5fb8ff', 'Vatn'], ['#b98a4a', 'Hægðir'], [LYF, 'Makrógól', { medLyfi: true }]], smatt: 'Þarmurinn er sá sami og á síðu lóperamíðs, opnaður að framan og hraðinn ýktur. Keðjur lyfsins eru teiknaðar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    vatn: [['Hægðirnar sitja lengi í ristlinum.', 'Ristillinn tekur upp vatnið.', 'Hægðirnar harðna.', 'Erfitt er að losa þær.'], ['Lyfið bindur vatn í þarminum.', 'Minna vatn fer í blóðið.', 'Hægðirnar mýkjast og verða meiri.', 'Bylgjurnar ýta þeim áfram.']],
  },
  ahrif: [
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], d: 9, m: 'Fleiri hægðir á viku', an: { h: 'Hægðatregða er algeng', x: 'Fjórðungur fullorðinna í Bandaríkjunum kvartar undan henni, oftar konur og eldra fólk. Oftast finnst engin ein orsök.', b: 'GG 1329' }, med: { h: 'Um 2 fleiri hægðir á viku', x: '19 rannsóknir með 2.247 fullorðnum: miðað við lyfleysu fjölgaði hægðum um 1,8 á viku. Sölt með lyfinu bættu engu við.', r: ['pegnma'] } },
    { id: 'born', n: 'Börn', p: [-0.5, 0.15, 0.85], hl: -90, lif: ['ristill'], d: 8, m: 'Fyrsta val hjá börnum', an: { h: 'Hægðir geta setið fastar', x: 'Þegar hægðirnar harðna og safnast upp þarf fyrst að losa þær.', b: 'GG 1329' }, med: { h: 'Mælt með því fyrst', x: 'Alþjóðlegar leiðbeiningar mæla fyrst með makrógóli hjá börnum, bæði til að losa hægðirnar og til að halda þeim mjúkum á eftir. Aukaverkanir hafa verið vægar.', r: ['pegborn'] } },
    { id: 'medganga', n: 'Á meðgöngu', p: [0, -0.3, 0.9], hl: 90, d: 8, m: 'Jafn gott og laktúlósi', an: { h: 'Laktúlósi er annað hægðalyf', x: 'Hann er sykur sem þarmarnir brjóta ekki niður. Hann dregur líka vatn inn í þarminn.', b: 'GG 1332' }, med: { h: 'Svipaður árangur, minni niðurgangur', x: '247 þungaðar konur luku rannsókn þar sem lyfin tvö voru borin saman í 4 vikur. Árangurinn var svipaður, en niðurgangur sjaldgæfari á makrógóli.', r: ['pegmed'] } },
    { id: 'hreinsun', n: 'Fyrir ristilspeglun', p: [0.75, 1.1, 0.8], hl: 110, lif: DIGUR, d: 8, m: 'Tæmir ristilinn', an: { h: 'Ristillinn þarf að vera tómur', x: 'Fyrir speglun, myndatöku eða aðgerð þarf að hreinsa hann.', b: 'GG 1329' }, med: { h: 'Drukkið í miklu magni með söltum', x: 'Lausnin tæmir ristilinn. Söltin eru í sama styrk og í blóðinu, svo nær ekkert salt flyst milli þarms og blóðs.', b: 'GG 1332, 1333' } },
  ],
  auka: [
    { id: 'kvid', n: 'Kviðverkir og uppþemba', p: KVID, tala: 'Tíðni ekki gefin upp', h: 'Þarmurinn þenst', x: 'Meira rúmmál í þarminum getur valdið krömpum.', b: 'RD 404' },
    { id: 'nidurgangur', n: 'Niðurgangur', p: [0.6, 0.4, 0.85], tala: 'Tíðni ekki gefin upp', h: 'Of mikið vatn verður eftir', x: 'Hægðirnar verða þá of þunnar. Í samanburði á meðgöngu var hann sjaldgæfari en á laktúlósa.', b: 'RD 404', r: ['pegmed'] },
    { id: 'salt', n: 'Saltójafnvægi', p: HJ, alv: true, tala: 'Tíðni ekki gefin upp', h: 'Við mikla eða langa notkun', x: 'Duft án salta getur í miklu magni raskað söltum í blóðinu. Þess vegna eru sölt í sumum lausnum.', b: 'GG 1333; RD 404' },
    { id: 'vani', n: 'Þarmurinn venst lyfinu', p: [-0.6, 0.9, 0.85], tala: 'Tíðni ekki gefin upp', h: 'Við langa eða mikla notkun', x: 'Eins og með önnur hægðalyf getur þarmurinn farið að treysta á lyfið.', b: 'GG 1333' },
  ],
  spurn: [
    { q: 'Af hverju verða hægðirnar mýkri af makrógóli?', o: ['Lyfið heldur vatni í þarminum', 'Það ertir taugar þarmsins', 'Það drepur bakteríur', 'Það smyr hægðirnar með olíu'], x: 'Ristillinn nær ekki að taka allt vatnið upp í blóðið.', b: 'GG 1332; RD 404' },
    { q: 'Hvað verður um makrógól í þörmunum?', o: ['Það fer óbreytt í gegn', 'Það er brotið niður í sykur', 'Það fer í blóðið', 'Lifrin breytir því'], x: 'Sameindin er of stór til að frásogast.', b: 'GG 1332' },
    { q: 'Af hverju eru sölt í lausninni sem tæmir ristilinn?', o: ['Svo salt flytjist ekki milli þarms og blóðs', 'Svo hún bragðist betur', 'Til að drepa bakteríur', 'Til að hægja á þarminum'], x: 'Söltin eru í sama styrk og í blóðinu.', b: 'GG 1333' },
  ],
}
