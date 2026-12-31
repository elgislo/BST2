import { ENNI, HOFUD, KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#dfe8ee', NYRU: [number, number, number] = [-0.82, 1.75, 0]
const DIGUR = ['botnristill', 'risristill', 'thverristill', 'fallristill']

export const magnesium: Lyfjagogn = {
  id: 'magnesium', n: 'Magnesíum', efni: 'Magnesíumhýdroxíð og magnesíumsúlfat', heiti: 'Magnesíum', flokkur: 'melting', lina: 'Hægðatregða, sýra og magnesíumskortur', litur: LYF,
  ferd: [
    { ...munnur('Tafla, mixtúra eða í æð', 'Magnesíum er gefið sem salt. Magnesíumhýdroxíð bindur sýru og magnesíumsúlfat er hægðalyf. Á sjúkrahúsi er magnesíumsúlfat líka gefið í æð.'), b: '462; RD 399, 404' },
    { id: 'tharmar', n: 'Þarmar', h: 'Lítið fer í blóðið', x: 'Þarmarnir taka magnesíumsölt illa upp. Það sem verður eftir heldur vatni inni í þörmunum og hægðirnar verða lausari.', b: 'RD 404; GG 1316', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    hjarta(),
    { id: 'bein', n: 'Bein og frumur', h: 'Nær allt er inni í beinum og frumum', x: 'Meira en helmingur magnesíums líkamans er í beinunum og mest af hinu inni í frumunum. Minna en 1% er í blóði og vökvanum milli frumna. Inni í frumunum þurfa mörg ensím magnesíum til að virka.', b: 'Gu 369, 370', vegur: 'laeri', merki: 'Bein', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Nýrun', h: 'Nýrun stilla magnið', x: 'Nýrun sía magnesíum og skila aðeins 10 til 15% af því út með þvagi. Þau stilla magnið í blóði með því hversu mikið þau taka upp aftur. Sum þvagræsilyf auka útskilnaðinn og geta lækkað magnesíum í blóði.', b: 'Gu 370; RD 390; GG 686', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.4, 0.85], hl: 90, lif: ['ristill'], d: 9, m: 'Hægðir innan nokkurra klukkustunda', med: { h: 'Vatnið helst í þörmunum', x: 'Magnesíumið sem ekki frásogast dregur vatn með sér. Nógu mikið magn gefur þunnar hægðir á innan við sex klukkustundum.', b: 'GG 1331; RD 404' } },
    { id: 'magi', n: 'Magi', p: MAGI, hl: 90, lif: ['magi'], m: 'Bindur sýru', med: { h: 'Magnesíumhýdroxíð gerir sýruna hlutlausa', x: 'Í maganum verður til magnesíumklóríð. Það frásogast illa og breytir því ekki sýrustigi blóðsins.', b: 'RD 399' } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], d: 7, m: 'Við hættulegri hjartsláttaróreglu', an: { h: 'Lágt magnesíum truflar rafleiðnina', x: 'Of lítið magnesíum tengist lengdu QT-bili og eykur hættu á hjartsláttaróreglu, sérstaklega hjá fólki á digoxíni.', b: 'Gu 147; GG 838' }, med: { h: 'Gefið í æð við torsades de pointes', x: 'Magnesíum í æð kemur oft í veg fyrir að þessi hjartsláttaróregla komi aftur, líka þegar magnesíum í blóði er eðlilegt. Ekki er vitað hvernig það virkar og stýrðar rannsóknir vantar.', b: 'GG 842, 1723' } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Í alvarlegu astmakasti', med: { h: 'Notað í mjög alvarlegu kasti', x: 'Magnesíumsúlfat í æð eða í úða getur hjálpað í mjög alvarlegu astmakasti.', b: 'GG 1046' } },
    { id: 'heili', n: 'Heili', p: HOFUD, hl: -90, lif: ['heili'], d: 9, m: 'Færri krampar í meðgöngueitrun', med: { h: 'Meira en helmingi færri krampar', x: 'Í sex rannsóknum með 11.444 konum með meðgöngueitrun fengu meira en helmingi færri krampa á magnesíumsúlfati en án þess. Um 100 konur þarf að meðhöndla til að ein sleppi við krampa.', r: ['mgeklam'] } },
  ],
  auka: [
    { id: 'nidur', n: 'Niðurgangur', p: KVID, tala: 'Fer eftir magni', h: 'Sama og hægðaáhrifin', x: 'Vatnið sem magnesíumið heldur í þörmunum getur orðið of mikið og hægðirnar of þunnar.', b: 'GG 1331; RD 404' },
    { id: 'rodi', n: 'Roði og hiti í andliti', p: ENNI, ley: 5, lyf: 24, hopur: 'Konur með meðgöngueitrun sem fengu magnesíumsúlfat eða ekkert krampalyf.', rh: ['mgeklam'], h: 'Algengast þegar það er gefið í æð', x: 'Fjórðungur kvenna fann fyrir aukaverkun, oftast roða.', r: ['mgeklam'] },
    { id: 'nyru', n: 'Of mikið magnesíum við nýrnabilun', p: NYRU, kort: 'nyru', alv: true, tala: 'Við nýrnabilun', h: 'Nýrun losa sig ekki við það', x: 'Þegar nýrun starfa eðlilega skiptir litla magnið sem frásogast ekki máli. Við nýrnabilun getur það safnast upp.', b: 'GG 1316' },
  ],
  spurn: [
    { q: 'Hvers vegna er magnesíumsúlfat hægðalyf?', o: ['Það frásogast illa og heldur vatni í þörmunum', 'Það ertir taugarnar í ristlinum', 'Það mýkir hægðirnar eins og olía', 'Það eykur gallseytingu'], x: 'Vatnið fylgir magnesíuminu sem verður eftir.', b: 'RD 404' },
    { q: 'Hvar er mest af magnesíum líkamans?', o: ['Í beinunum', 'Í blóðinu', 'Í lifrinni', 'Í þvaginu'], x: 'Meira en helmingur er í beinunum og mest af hinu í frumunum.', b: 'Gu 369' },
    { q: 'Við hvaða hjartsláttaróreglu er magnesíum gefið í æð?', o: ['Torsades de pointes', 'Gáttatif', 'Hægum hjartslætti', 'Gáttaflökti'], x: 'Það kemur oft í veg fyrir að hún komi aftur.', b: 'GG 842' },
  ],
}
