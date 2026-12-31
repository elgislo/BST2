import type { Lyfjagogn } from '../gerd'
import { munnur, SMA } from '../gogn'

const LYF = '#f4e0a0'

export const laktasi: Lyfjagogn = {
  id: 'laktasi', n: 'Laktasi', efni: 'Laktasi (beta-galaktósíðasi)', serheiti: ['Lactaid'], flokkur: 'melting', lina: 'Laktósaóþol', litur: LYF, stadbundid: 'Ensímið verkar í þörmunum og fer ekki í blóðið', ekkiBlod: true,
  ferd: [
    { ...munnur('Tafla með fyrsta sopanum', 'Taflan er ensím úr örverum. Hún kemur í stað ensíms sem vantar í þarmana. Hún er tekin með mjólkinni svo ensímið hitti sykurinn.'), b: '462', r: ['laktskammt'] },
    { id: 'tharmar', n: 'Smáþarmar', h: 'Klýfur mjólkursykurinn', x: 'Venjulega klýfur laktasi á yfirborði þarmafrumanna mjólkursykur í glúkósa og galaktósa, sem fara inn í blóðið. Ensímið úr töflunni vinnur sama verk inni í þörmunum. Það fer sjálft ekki inn í blóðið.', b: 'Gu 787, 790', r: ['laktskammt'], vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Ensímið klýfur sykurinn', x: 'Mjólkursykur er tveir sykrar fastir saman. Laktasi grípur hann og klýfur í glúkósa og galaktósa. Hér situr galaktósi, annar hluti sykursins, í virka setinu.', b: 'Gu 790', r: ['laktbygg'], an: ['Ensímið vantar', 'Hjá mörgum dregur úr laktasa í þörmunum eftir barnæsku. Þá fer mjólkursykurinn óklofinn áfram, dregur vatn með sér og veldur niðurgangi.', 'Ro 579, 580'], smatt: [['Raunveruleg bygging laktasa úr myglusveppnum Aspergillus oryzae með galaktósa, skorin í tvennt.', ['laktbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'laktasi', teg: 'kyrr', skali: 0.9, y: 0, litir: ['#b0904e', '#56401a', '#dcc690'], n: ['Laktasi', [1, 1.6, 0.4], 60], inn: ['#ffffff', 'Mjólkursykur'], lyf: ['Galaktósi', -120] },
  ahrif: [
    { id: 'kvidur', n: 'Kviðurinn', p: [0, 1, 0.9], hl: -80, lif: SMA, d: 8, m: 'Minni óþægindi eftir mjólk', an: { h: 'Laktósaóþol', x: 'Óklofinn mjólkursykur dregur vatn inn í þarmana og veldur niðurgangi og þembu eftir mjólk.', b: 'Ro 579' }, med: { h: 'Gagnast sumum, ekki öllum', x: 'Í einni rannsókn varð niðurstaða öndunarprófs eðlileg hjá um fimmtungi eftir töflu, en hjá um 60% breyttist lítið. Með glasi af mjólk dró taflan úr einkennum. Við mjög mikinn mjólkursykur hafði ensímið ekki undan.', b: 'Ro 579', r: ['laktbreyt', 'laktskammt'] } },
  ],
  auka: [
    { id: 'fatt', n: 'Kviðurinn', p: [0, 1, 0.9], tala: 'Sjaldgæft', h: 'Fáar aukaverkanir', x: 'Ensímið fer ekki inn í blóðið. Í sex vikna rannsókn á 128 manns þoldu nær allir töflurnar vel og engar alvarlegar aukaverkanir komu fram.', b: 'Gu 790', r: ['laktthol'] },
  ],
  spurn: [
    { q: 'Hvers vegna þarf að taka laktasatöflu með mjólkinni?', o: ['Ensímið vinnur í þörmunum á sama tíma og sykurinn kemur', 'Hún fer í blóðið og bíður þar', 'Hún verndar magann', 'Hún eykur matarlyst'], x: 'Ensímið verður að hitta sykurinn í þörmunum.', b: 'Gu 790', r: ['laktskammt'] },
    { q: 'Í hvað klýfur laktasi mjólkursykur?', o: ['Glúkósa og galaktósa', 'Tvo glúkósa', 'Glúkósa og frúktósa', 'Amínósýrur'], x: 'Þeir fara síðan inn í blóðið.', b: 'Gu 790' },
    { q: 'Hvers vegna veldur óklofinn mjólkursykur niðurgangi?', o: ['Hann dregur vatn inn í þarmana', 'Hann ertir magann', 'Hann drepur bakteríur', 'Hann lamar þarmana'], x: 'Hann kemst ekki inn í blóðið og heldur vatni í þörmunum.', b: 'Ro 579' },
  ],
}
