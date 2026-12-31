import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { munnur, SMA } from '../gogn'

const LYF = '#ffcf4a', DIGUR = ['botnristill', 'risristill', 'thverristill', 'fallristill']

export const bisakodyl: Lyfjagogn = {
  id: 'bisakodyl', n: 'Bisakódýl', efni: 'Bisakódýl', serheiti: ['Dulcolax'], flokkur: 'melting', lina: 'Hægðatregða', litur: LYF, stadbundid: 'Lyfið verkar í ristlinum',
  systur: [['Natríumpíkósúlfat', 'Senna'], 'RD 404'],
  ferd: [
    { ...munnur('Tafla eða stíll', 'Taflan er húðuð svo hún leysist ekki upp í maganum. Lyfið er líka til sem stíll sem er settur í endaþarm.'), b: '462; GG 1333; RD 404' },
    { id: 'tharmar', n: 'Smágirni', h: 'Lyfið þarf að virkjast fyrst', x: 'Ensím í þörmunum kljúfa lyfið og þá fyrst getur það verkað. Því líða yfirleitt sex klukkustundir eða meira frá því taflan er tekin.', b: 'GG 1333', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { id: 'ristill', n: 'Ristill', h: 'Ristillinn tekur við sér', x: 'Lyfið verkar á slímhúðina og taugarnar í ristilveggnum. Stíll verkar beint á endaþarminn og hægðir koma oft á 15 til 60 mínútum.', b: 'GG 1333; RD 404', vegur: 'ristill', fra: 'virkt', til: 'virkt', lif: DIGUR },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Þarmurinn', g: 'vefur', sena: 'Orvun', horn: { fra: [1.6, 1.6, 14.5], a: [0.45, -0.1, 0] }, rofi: ['Hægðatregða', 'Með bisakódýli'], h: 'Slímhúðin seytir og taugarnar ýta', x: 'Bisakódýl fær slímhúðina til að seyta söltum inn í þarminn og vatn fylgir með. Það örvar líka taugarnar í veggnum svo bylgjurnar verða kröftugri. Hægðirnar mýkjast og berast hraðar áfram.', b: 'RD 404; GG 1333', an: ['Hægðirnar harðna', 'Því lengur sem hægðirnar sitja í ristlinum, því meira vatn tekur hann úr þeim. Þær verða harðar og geta setið fastar.', '479; GG 1329'], lykill: [['#5fb8ff', 'Vatn'], ['#b98a4a', 'Hægðir'], ['#ffcf4a', 'Taugar í veggnum']], smatt: 'Þarmurinn er sá sami og á síðum lóperamíðs og makrógóls, opnaður að framan og hraðinn ýktur.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], d: 9, m: 'Hægðir innan sólarhrings', an: { h: 'Hægðatregða er algeng', x: 'Fjórðungur fullorðinna í Bandaríkjunum kvartar undan henni, oftar konur og eldra fólk.', b: 'GG 1329' }, med: { h: 'Áhrifaríkast eftir 4 vikur', x: 'Í samanburði á lyfjum við langvinnri hægðatregðu voru bisakódýl og natríumpíkósúlfat áhrifaríkust eftir fjórar vikur. Fólkið í þeim rannsóknum gæti þó hafa haft vægari tregðu en í öðrum.', r: ['hgdnma'] } },
    { id: 'hreinsun', n: 'Fyrir ristilspeglun', p: [0.75, 1.1, 0.8], hl: 110, lif: DIGUR, d: 8, m: 'Tæmir ristilinn', an: { h: 'Ristillinn þarf að vera tómur', x: 'Fyrir speglun eða aðgerð þarf að hreinsa hann.', b: 'GG 1329' }, med: { h: 'Náskylt lyf er notað', x: 'Natríumpíkósúlfat verkar eins og er oft notað til að tæma ristilinn fyrir speglun eða aðgerð.', b: 'RD 404' } },
  ],
  auka: [
    { id: 'kvid', n: 'Kviðverkir og krampar', p: KVID, tala: 'Algengari en af öðrum lyfjum í samanburðinum', h: 'Þarmurinn herðir á sér', x: 'Kröftugri bylgjur geta valdið krömpum. Í samanburðinum ollu þessi lyf oftast kviðverkjum.', b: 'RD 404', r: ['hgdnma'] },
    { id: 'slappur', n: 'Ristillinn', p: [0.6, 0.4, 0.85], tala: 'Við langa notkun', h: 'Ristillinn gæti orðið slappur', x: 'Talið er að löng samfelld notkun geti gert ristilinn latan til að hreyfa sig sjálfur.', b: 'GG 1333' },
  ],
  spurn: [
    { q: 'Hvers vegna verkar bisakódýltafla ekki strax?', o: ['Ensím í þörmunum þurfa fyrst að virkja hana', 'Hún leysist upp í maganum', 'Lifrin þarf að breyta henni', 'Hún fer fyrst í blóðið'], x: 'Því líða sex klukkustundir eða meira.', b: 'GG 1333' },
    { q: 'Hvað gerir bisakódýl í ristlinum?', o: ['Fær slímhúðina til að seyta vatni og örvar taugarnar', 'Bindur vatn eins og makrógól', 'Hægir á bylgjunum', 'Drepur bakteríur'], x: 'Hægðirnar mýkjast og berast hraðar.', b: 'RD 404' },
    { q: 'Hvers vegna verkar stíll hraðar en tafla?', o: ['Hann verkar beint á endaþarminn', 'Hann er sterkari', 'Hann fer í blóðið', 'Hann er ekki sama lyf'], x: 'Hægðir koma oft á 15 til 60 mínútum.', b: 'GG 1333; RD 404' },
  ],
}
