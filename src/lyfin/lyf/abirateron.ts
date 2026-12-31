import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#a0c8ff'

export const abirateron: Lyfjagogn = {
  id: 'abirateron', n: 'Abíraterón', efni: 'Abíraterónasetat', flokkur: 'krabbi', lina: 'Krabbamein í blöðruhálskirtli', litur: LYF,
  systur: [['Ketókónazól'], 'GG 1767'],
  ferd: [
    { ...munnur('Töflur', 'Lyfið er tekið inn með prednisóni.'), b: '462; GG 1767', r: ['abicou'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast', x: 'Abíraterónasetat frásogast úr þörmunum og breytist í virka efnið abíraterón.', b: 'GG 1767', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það berst til nýrnahettna og eistna.'), b: '367; GG 1767' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'nyrnahettur', n: 'Nýrnahettur', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], m: 'Andrógen hætta að myndast', an: { h: 'Andrógen utan eistna', x: 'Þótt eistun hætti að mynda testósterón geta nýrnahetturnar og æxlið sjálft myndað andrógen. Þau næra krabbameinið áfram.', r: ['abicou'] }, med: { h: 'CYP17 lokast', x: 'Lyfið hemur ensímið CYP17 varanlega. Það er nauðsynlegt skref í smíði andrógena úr kólesteróli.', b: 'GG 1761, 1767' } },
    { id: 'kirtill', n: 'Blöðruhálskirtill', p: [0, -0.45, 0.6], hl: -90, lif: [], m: 'Lengra líf', an: { h: 'Krabbamein sem vex áfram', x: 'Hjá þessum körlum hafði krabbameinið dreift sér og vaxið áfram þrátt fyrir hormónameðferð og frumudrepandi lyf.', r: ['abicou'] }, med: { h: '1195 karlar', x: 'Þeir fengu abíraterón eða lyfleysu, allir með prednisóni. Helmingur var enn á lífi eftir 14,8 mánuði á abíraterón en 10,9 mánuði á lyfleysu.', r: ['abicou'] } },
  ],
  auka: [
    { id: 'saltsteri', n: 'Saltsterar', p: [0.25, 3.8, 0.6], alv: true, tala: 'Ef prednisón er ekki gefið með', h: 'Of mikið af saltsterum', x: 'Þegar kortisól myndast minna eykur heiladingullinn ACTH. Þá myndast of mikið af saltsterum. Prednisón er gefið með til að bæta upp kortisólið og halda ACTH niðri.', b: 'GG 1767' },
  ],
  spurn: [
    { q: 'Hvaða ensím hemur abíraterón?', o: ['CYP17', 'Arómatasa (CYP19)', '5-alfa-redúktasa', 'CYP3A4'], x: 'Smíði andrógena stöðvast.', b: 'GG 1767' },
    { q: 'Hvers vegna er prednisón gefið með abíraterón?', o: ['ACTH hækkar og veldur of miklu af saltsterum', 'Það eykur frásog', 'Það hemur ógleði', 'Það verkar á æxlið'], x: 'Prednisón kemur í stað kortisóls.', b: 'GG 1767' },
  ],
}
