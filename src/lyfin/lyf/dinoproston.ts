import type { Lyfjagogn } from '../gerd'
import { HJ } from '../gogn'

const LYF = '#ffc48a'

export const dinoproston: Lyfjagogn = {
  id: 'dinoproston', n: 'Dínóprostón', efni: 'Dínóprostón (prostaglandín E2)', serheiti: ['Propess', 'Prostin E2'], flokkur: 'hormon', lina: 'Að koma fæðingu af stað', litur: LYF,
  systur: [['Karbóprost', 'Dínóprost'], 'RD 466'],
  ferd: [
    { id: 'legg', n: 'Leggöng', h: 'Hlaup eða tafla', x: 'Dínóprostón er tilbúið prostaglandín E2, sama efni og legið myndar sjálft. Það er sett í leggöngin sem hlaup eða tafla.', b: 'GG 952; RD 466', vegur: 'leg', fra: 'virkt', til: 'virkt', lif: ['leg'] },
    { id: 'legh', n: 'Leghálsinn', h: 'Verkar þar sem það er sett', x: 'Prostaglandín endast stutt í blóðinu og valda oft miklum aukaverkunum ef þau eru gefin um allan líkamann. Hér er efnið sett nálægt leghálsinum.', b: 'GG 952', vegur: 'leg', fra: 'virkt', til: 'ovirkt', lif: ['leg'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'legh', n: 'Leghálsinn', p: [0.35, -0.6, 0.4], hl: 90, lif: ['leg'], d: 8, m: 'Mýkist og opnast', an: { h: 'Stífur legháls', x: 'Ef leghálsinn er stífur og lokaður gengur illa að koma fæðingu af stað.', b: 'GG 952' }, med: { h: 'EP4-viðtakinn', x: 'Á EP4-viðtökum mýkir prostaglandín E2 leghálsinn svo hann getur opnast. Það gagnast oft betur til þess en til að hefja hríðir.', b: 'RD 238; GG 952' } },
    { id: 'leg', n: 'Legið', p: [-0.1, -0.1, 0.25], hl: -90, lif: ['leg'], m: 'Samdrættir', an: { h: 'Legið verður næmara', x: 'Legið svarar prostaglandínum betur eftir því sem líður á meðgönguna.', b: 'RD 466' }, med: { h: 'EP3-viðtakinn', x: 'Á EP3-viðtökum lætur efnið þungað leg dragast saman í takti.', b: 'RD 238, 466' } },
    { id: 'ductus', n: 'Ductus arteriosus', p: HJ, hl: 80, lif: ['hjarta'], m: 'Æðin helst opin hjá nýburum', an: { h: 'Æðin lokast eftir fæðingu', x: 'Í fóstri heldur prostaglandín E2 ductus arteriosus opinni. Eftir fæðingu minnkar það og æðin lokast. Hjá sumum börnum með hjartagalla kemst blóð þá ekki þangað sem það þarf.', b: 'GG 947' }, med: { h: 'Brú fram að aðgerð', x: 'Á EP4-viðtökum heldur efnið æðinni opinni, eins og alprostadíl. Það læknar ekki gallann en gefur tíma fram að aðgerð.', b: 'GG 947, 952' } },
  ],
  auka: [
    { id: 'verkir', n: 'Verkir og ógleði', p: [0, 1, 0.9], tala: 'Algengt', h: 'Prostaglandín verka líka á þarmana', x: 'Verkir í legi, ógleði, uppköst og niðurgangur.', b: 'RD 466' },
    { id: 'thryst', n: 'Blóðþrýstingur', p: HJ, tala: 'Kemur fyrir með dínóprosti', h: 'Æðar víkka', x: 'Skylda efnið dínóprost getur lækkað blóðþrýsting.', b: 'RD 466' },
  ],
  spurn: [
    { q: 'Hvað gerir prostaglandín E2 á EP3-viðtökum í þunguðu legi?', o: ['Lætur það dragast saman', 'Slakar á því', 'Stöðvar blæðingu', 'Lokar leghálsinum'], x: 'Á EP4-viðtökum mýkist leghálsinn.', b: 'RD 238' },
    { q: 'Hvað gerir lyfið við leghálsinn?', o: ['Mýkir hann og opnar', 'Herðir hann', 'Lokar honum', 'Ekkert'], x: 'Á EP4-viðtökum.', b: 'RD 238' },
  ],
}
