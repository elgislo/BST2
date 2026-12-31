import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, THVAG } from '../gogn'

const LYF = '#7ad8ff'

export const flekainid: Lyfjagogn = {
  id: 'flekainid', n: 'Flekaíníð', efni: 'Flekaíníð', serheiti: ['Tambocor'], flokkur: 'hjarta', lina: 'Hjartsláttartruflanir', litur: LYF,
  ferd: [
    { ...munnur('Tafla', 'Lyfið sogast vel upp úr görninni.'), b: 'GG 840' },
    hjarta(' Lyfið sest í natríumgöng hjartavöðvafrumna.'),
    { id: 'lifur', n: 'Lifur', h: 'CYP2D6 brýtur hluta niður', x: 'Ensímið CYP2D6 brýtur hluta lyfsins niður. Hjá sumum vantar ensímið vegna erfða. Þá skila nýrun lyfinu út í staðinn.', b: 'GG 130, 841', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.5, lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á 10 til 17 tímum', x: 'Nýrun skila hluta lyfsins óbreyttum. Ef bæði nýrun og CYP2D6 bregðast getur það safnast upp í eitrað magn.', b: 'GG 840, 841', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Göngin', g: 'mark', h: 'Natríum kemst hægar inn', x: 'Lyfið sest inni í natríumgöngunum og lokar þeim. Það losnar mjög hægt, á um 11 sekúndum, svo það situr líka á milli slaga. Rafboðið berst því hægar um hjartað, líka við eðlilegan hjartslátt.', b: 'GG 827, 829, 840', r: ['flekbygg'], an: ['Natríum kveikir slagið', 'Hvert hjartaslag byrjar á því að natríumgöng opnast og natríum streymir inn. Rafboðið berst þannig hratt frá frumu til frumu.', 'GG 827'], smatt: [['Raunveruleg bygging natríumganga hjartans (NaV1.5) úr rottu með flekaíníði.', ['flekbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'flekainid', teg: 'gong', skali: 0.92, himna: 3.1, litir: ['#7fb0d0', '#2e5a86', '#cce0f4'], n: ['Natríumgöng hjartans', [2.4, 0.9, 0.3], 60], inn: ['#6fb7ff', 'Natríum'], lyf: ['Flekaíníð', 130], uti: 'Utan frumu', inni: 'Inni í hjartavöðvafrumu', kol: '#5fe0c8' },
  ahrif: [
    { id: 'gattir', n: 'Gáttir', p: [-0.2, 4.45, 0.5], hl: -90, lif: ['hjarta'], d: 8, m: 'Eðlilegur taktur helst', an: { h: 'Gáttatif', x: 'Óregluleg rafboð í gáttunum láta þær titra í stað þess að dragast saman.', b: 'GG 824' }, med: { h: 'Heldur gáttunum í takti', x: 'Lyfið er notað til að halda eðlilegum takti hjá fólki með gáttatif sem hefur heilbrigðan hjartavöðva. Það lengir rafboðið í gáttunum mest þegar hjartað slær hratt.', b: 'GG 824, 840' } },
    { id: 'hvolf', n: 'Eftir hjartaáfall', p: HJ, hl: 90, lif: ['hjarta'], d: 9, m: 'Fleiri dóu', med: { h: '63 af 755 dóu, en 26 af 743', x: 'Í CAST fengu sjúklingar eftir hjartaáfall flekaíníð eða skylt lyf til að bæla aukaslög. Fleiri dóu af lyfinu en af lyfleysu, flestir úr hjartsláttartruflunum. Rannsókninni var hætt.', b: 'GG 832', r: ['flekcast'] } },
  ],
  auka: [
    { id: 'taktur', n: 'Hjarta', p: HJ, alv: true, tala: 'Hættulegast', h: 'Nýjar eða verri hjartsláttartruflanir', x: 'Hægara rafboð getur farið í hringi um skemmdan hjartavöðva. Þess vegna er lyfið ekki notað eftir hjartaáfall.', b: 'GG 830, 840' },
    { id: 'bilun', n: 'Hjartabilun', p: [-0.35, 4.3, 0.5], tala: 'Ef hjartað er veikt', h: 'Hjartabilun versnar', x: 'Lyfið getur veikt slagkraftinn hjá fólki sem hefur þegar veikan vinstri slegil.', b: 'GG 840' },
    { id: 'sjon', n: 'Augu', p: [0.2, 6.85, 0.75], tala: 'Algengast utan hjartans', h: 'Óskýr sjón', x: 'Algengasta aukaverkunin utan hjartans og eykst með skammtinum.', b: 'GG 840' },
  ],
  spurn: [
    { q: 'Hvers vegna hægir flekaíníð á rafboðum líka við eðlilegan hjartslátt?', o: ['Það losnar mjög hægt úr natríumgöngunum', 'Það stíflar kalíumdælur', 'Það hægir á gangráðnum', 'Það eykur kalsíum'], x: 'Um 11 sekúndur, svo það situr líka á milli slaga.', b: 'GG 827, 829' },
    { q: 'Hvað sýndi CAST-rannsóknin?', o: ['Fleiri dóu af lyfinu eftir hjartaáfall', 'Lyfið bjargaði lífum', 'Enginn munur', 'Lyfið læknaði gáttatif'], x: 'Rannsókninni var hætt.', r: ['flekcast'] },
    { q: 'Hverjir eru í mestri hættu á eitrun?', o: ['Fólk sem vantar CYP2D6 og hefur skert nýru', 'Ungt fólk', 'Fólk sem drekkur kaffi', 'Fólk með astma'], x: 'Báðar útskilnaðarleiðir bregðast.', b: 'GG 841' },
  ],
}
