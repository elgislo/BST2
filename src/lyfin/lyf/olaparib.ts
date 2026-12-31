import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur } from '../gogn'

const LYF = '#ffb02e'

export const olaparib: Lyfjagogn = {
  id: 'olaparib', n: 'Ólaparíb', efni: 'Ólaparíb', serheiti: ['Lynparza'], flokkur: 'krabbi', lina: 'Krabbamein með BRCA-stökkbreytingu', litur: LYF,
  ferd: [
    munnur('Tafla', 'Lyfið er gefið eftir lyfjameðferð með platínu, til að halda meininu niðri.', ['egs_ola']),
    { id: 'lifur', n: 'Lifur', h: 'CYP3A4 brýtur það niður', x: 'Lyf sem hamla CYP3A4 auka magn ólaparíbs. Ítrakónasól nær þrefaldaði það.', r: ['olacyp'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    hjarta(' Lyfið þarf að komast inn í kjarna frumunnar, þar sem DNA er.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Tvær viðgerðarleiðir lokast', x: 'PARP1 sest á brot í DNA. Það notar NAD+ til að búa til keðjur úr ADP-ríbósa, sem kalla á viðgerðarprótein. Ólaparíb sest þar sem NAD+ á að sitja og keðjurnar verða ekki til. Þá sitja eftir skemmdir sem fruman þarf BRCA til að laga. Fruma án BRCA getur það ekki og deyr.', r: ['olapar', 'olanad', 'olabrca', 'olabygg'], an: ['Æxli án BRCA', 'BRCA1 og BRCA2 gera við DNA. Þegar bæði eintök annars gensins bila eykst hætta á krabbameini í brjóstum og eggjastokkum. Heilbrigðar frumur hafa enn eitt virkt eintak.', 'Ro 697, 709'], smatt: [['Raunveruleg bygging hvatahluta PARP1 úr mönnum með ólaparíbi. DNA og aðrir hlutar PARP1 eru ekki með.', ['olabygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'olaparib', teg: 'ensim', skali: 0.9, y: 0, litir: ['#6fb0c8', '#1e4a5a', '#c8e6f0'], n: ['PARP1', [-1.3, 1.6, 0.4], -60], inn: ['#ffd24a', 'NAD+'], ut: ['#7fe3c0', 'ADP-ríbósakeðja'], lyf: ['Ólaparíb', 40], fra: [-3, -1.3, 1.4], til: [3, -1.2, 1.4] },
  ahrif: [
    { id: 'eggjastokkar', n: 'Eggjastokkar', p: [0.41, -0.14, 0.2], hl: 70, lif: ['eggjastokkar'], d: 8, m: 'Meinið kemur síður aftur', an: { h: '27 af 100', x: 'Svo margar voru án nýs vaxtar eftir þrjú ár á lyfleysu. Þær höfðu nýgreint útbreitt krabbamein og BRCA-stökkbreytingu.', r: ['egs_ola'] }, med: { h: '60 af 100', x: 'Með ólaparíbi. Hættan á að meinið versnaði eða konan dæi var 70% minni.', r: ['egs_ola'] } },
  ],
  auka: [
    { id: 'blod', n: 'Blóðleysi', p: [0.95, -2.3, 0.2], tala: 'Algengast í blóðinu', h: 'Kemur oftast snemma', x: 'Blóðleysi er algengasta áhrif ólaparíbs á blóðið. Flestar aukaverkanir PARP-hemla koma á fyrstu þremur mánuðunum.', r: ['olablod'] },
    { id: 'ogledi', n: 'Ógleði og þreyta', p: KVID, tala: 'Algengt', h: 'Oftast væg', x: 'Ógleði, uppköst, þreyta og blóðleysi eru algengustu aukaverkanirnar. Oftast eru þær vægar og ganga yfir.', r: ['olaauka'] },
    { id: 'lifur', n: 'Önnur lyf', p: [-0.55, 2.7, 0.8], tala: 'Milliverkun', h: 'CYP3A4 ræður magninu', x: 'Lyf sem hamla CYP3A4 auka magn ólaparíbs og lyf sem örva það minnka það.', r: ['olacyp'] },
  ],
  spurn: [
    { q: 'Hvaða efni notar PARP1 til að búa til keðjurnar?', o: ['NAD+', 'ATP', 'GTP', 'Glúkósa'], x: 'Ólaparíb sest þar sem NAD+ á að sitja.', r: ['olanad'] },
    { q: 'Af hverju deyja frumur án BRCA frekar en heilbrigðar frumur?', o: ['Þær geta ekki lagað skemmdirnar eftir annarri leið', 'Þær taka meira lyf inn', 'Þær hafa meira PARP1', 'Lyfið binst BRCA'], x: 'Heilbrigðar frumur nota BRCA sem varaleið.', r: ['olabrca'] },
    { q: 'Hve margar voru án nýs vaxtar eftir þrjú ár á ólaparíbi í SOLO-1?', o: ['60 af 100', '27 af 100', '90 af 100', '10 af 100'], x: 'Á lyfleysu voru það 27 af 100.', r: ['egs_ola'] },
  ],
}
