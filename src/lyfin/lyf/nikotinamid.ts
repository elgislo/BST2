import type { Lyfjagogn } from '../gerd'
import { munnur, hjarta } from '../gogn'

const LYF = '#d8a040'

export const nikotinamid: Lyfjagogn = {
  id: 'nikotinamid', n: 'B3-vítamín', efni: 'Nikótínamíð (B3-vítamín)', flokkur: 'melting', lina: 'Pellagra', litur: LYF,
  systur: [['Níasín (nikótínsýra)'], 'Gu 853; Go 664'],
  ferd: [
    { ...munnur('Tafla', 'Nikótínamíð og níasín eru tvö form B3-vítamíns.'), b: 'Gu 853' },
    hjarta(),
    { id: 'vefir', n: 'Frumurnar', h: 'Verður að NAD og NADP', x: 'Í frumunum verður vítamínið að NAD og NADP. Þau taka við vetni þegar orka er unnin úr fæðunni.', b: 'Gu 853; Go 664', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húðin', p: [0.6, 1.1, 0.9], hl: 90, lif: [], d: 8, m: 'Húðin grær', an: { h: 'Pellagra', x: 'Án B3 gerist orkuvinnsla hægt í öllum frumum. Húð sem verður fyrir sól eða núningi verður sprungin, dökk og hreistruð því hún getur ekki lagað sig.', b: 'Gu 854' }, med: { h: 'Frumurnar fá orku', x: 'NAD og NADP myndast aftur og frumurnar geta unnið orku og lagað skaða.', b: 'Gu 853' } },
    { id: 'tharmar', n: 'Meltingin', p: [0.2, 1.9, 0.9], hl: 90, lif: ['dausgorn'], m: 'Slímhúðin lagast', an: { h: 'Niðurgangur', x: 'Slímhúð í munni og þörmum bólgnar og getur blætt.', b: 'Gu 854' }, med: { h: 'Slímhúðin fær orku', x: 'Með NAD og NADP geta frumur slímhúðarinnar aftur unnið orku og lagað sig.', b: 'Gu 853, 854' } },
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Hugsunin skýrist', an: { h: 'Heilabilun', x: 'Í miklum skorti skemmist heilinn og varanleg heilabilun eða geðrof getur orðið. Maís hefur lítið trýptófan, sem líkaminn getur breytt í níasín, svo pellagra var algeng þar sem maís var aðalfæðan.', b: 'Gu 854; Go 664' }, med: { h: 'Heilafrumurnar fá orku', x: 'B3 bætir upp skortinn, en skaði sem er orðinn varanlegur lagast ekki.', b: 'Gu 854' } },
  ],
  auka: [
    { id: 'rodi', n: 'Roði í andliti', p: [0.05, 6.8, 0.7], tala: 'Algengt', h: 'Af níasíni, systurlyfinu', x: 'Níasín í miklu magni veldur hita og roða í andliti, hálsi og bol sem varir skemur en 1 til 2,5 tíma. Prostaglandín tengjast þessu.', b: 'Go 664', kort: 'hud' },
  ],
  spurn: [
    { q: 'Hvaða þrjú einkenni einkenna pellagru?', o: ['Húðbólga, niðurgangur og heilabilun', 'Blæðingar, bjúgur og þreyta', 'Náttblinda, þurr húð og sýkingar', 'Krampar, hiti og útbrot'], x: 'Skorturinn hægir á orkuvinnslu um allan líkamann.', b: 'Go 664; Gu 854' },
    { q: 'Af hverju var pellagra algeng þar sem maís var aðalfæðan?', o: ['Maís hefur lítið trýptófan', 'Maís hindrar frásog járns', 'Maís eyðir C-vítamíni', 'Maís er of sætur'], x: 'Líkaminn getur búið til níasín úr trýptófani.', b: 'Gu 854' },
  ],
}
