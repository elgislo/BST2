import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ } from '../gogn'

const LYF = '#ffa8c8'

export const alprostadil: Lyfjagogn = {
  id: 'alprostadil', n: 'Alprostadíl', efni: 'Alprostadíl (prostaglandín E1)', serheiti: ['Caverject', 'Prostin VR'], flokkur: 'hjarta', lina: 'Opin ductus arteriosus og ristruflun', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Bláæð', h: 'Dreypi í æð hjá nýburum', x: 'Alprostadíl er tilbúið prostaglandín E1. Hjá nýburum með hjartagalla er það gefið í æð. Við ristruflun er því sprautað í liminn eða það sett í þvagrásina.', b: 'GG 952; RD 467', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'ductus', n: 'Ductus arteriosus', p: HJ, hl: 90, lif: ['hjarta'], d: 8, m: 'Æðin helst opin', an: { h: 'Æðin lokast eftir fæðingu', x: 'Í fóstri tengir ductus arteriosus lungnaslagæðina við ósæðina. Hún lokast eftir fæðingu. Hjá sumum börnum með hjartagalla kemst blóð þá ekki þangað sem það þarf.', b: 'Gu 269; GG 952; RD 240' }, med: { h: 'Brú fram að aðgerð', x: 'Æðin er mjög næm fyrir prostaglandíni E1 og víkkar. Lyfið læknar ekki gallann, heldur heldur æðinni opinni þar til hægt er að gera aðgerð.', b: 'GG 952; RD 240' } },
    { id: 'limur', n: 'Getnaðarlimur', p: [0, 0.2, 0.75], hl: -90, lif: [], m: 'Stinning', an: { h: 'Of lítið blóð berst inn', x: 'Við ristruflun víkka æðarnar í limnum ekki nóg.', b: 'RD 467' }, med: { h: 'Æðar víkka beint', x: 'Lyfið víkkar æðarnar svo blóð fyllir liminn. Stinningin kemur óháð löngun. Töflur eins og síldenafíl hafa að mestu tekið við.', b: 'GG 952; RD 467' } },
  ],
  auka: [
    { id: 'andn', n: 'Öndunarhlé', p: [-0.95, 3.9, 0.4], alv: true, tala: 'Um 10 af 100 nýburum', h: 'Barnið hættir að anda', x: 'Algengast hjá börnum sem vega undir 2 kg við fæðingu.', b: 'GG 952' },
    { id: 'standp', n: 'Langvinn stinning', p: [0, 0.2, 0.75], alv: true, tala: 'Kemur fyrir', h: 'Blóðið kemst ekki út', x: 'Sársaukafull stinning sem hjaðnar ekki getur skaðað vefinn varanlega.', b: 'RD 467' },
  ],
  spurn: [
    { q: 'Hvers vegna fá sum nýfædd börn alprostadíl?', o: ['Til að halda ductus arteriosus opinni fram að aðgerð', 'Til að lækna hjartagallann', 'Til að lækka blóðþrýsting', 'Til að örva öndun'], x: 'Lyfið er brú, ekki lækning.', b: 'GG 952' },
    { q: 'Hver er hættulegasta aukaverkunin hjá nýburum?', o: ['Öndunarhlé', 'Útbrot', 'Hiti', 'Niðurgangur'], x: 'Einkum hjá léttum börnum.', b: 'GG 952' },
  ],
}
