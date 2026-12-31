import { LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, THVAG } from '../gogn'

const LYF = '#ff9ad0'

export const lenalidomid: Lyfjagogn = {
  id: 'lenalidomid', n: 'Lenalídómíð', efni: 'Lenalídómíð', serheiti: ['Revlimid'], flokkur: 'krabbi', lina: 'Mergæxli', litur: LYF,
  systur: [['Talídómíð'], 'RD 729; GG 1022'],
  ferd: [
    { ...munnur('Hylki', 'Lenalídómíð er skylt talídómíði. Það frásogast hratt og nær hámarki í blóði á um einum og hálfum tíma.'), b: '462; GG 1741, 1742' },
    hjarta(' Lyfið berst í beinmerginn og aðra vefi.'),
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila því óbreyttu', x: 'Um 70% fara óbreytt út með þvagi. Ef nýrun starfa illa safnast lyfið fyrir í blóðinu.', b: 'GG 1742', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Cereblon', g: 'mark', h: 'Lyfið velur ný prótein til niðurbrots', x: 'Lenalídómíð sest í vasa á cereblon. Saman mynda þau nýjan flöt sem grípur prótein sem cereblon þekkir annars ekki, til dæmis CK1α, IKZF1 og IKZF3. Ensímið merkir þau með úbíkvítíni og próteasómið brýtur þau niður. Mergæxlisfrumur þurfa IKZF1 og IKZF3 til að lifa.', r: ['lenbygg', 'lenikzf'], an: ['Cereblon velur hvað er brotið niður', 'Cereblon er sá hluti ensímflóka sem grípur prótein og merkir þau með úbíkvítíni. Án lyfsins grípur það ekki CK1α.', undefined, ['lenbygg']], smatt: [['Raunveruleg bygging af cereblon úr mönnum með lenalídómíði og CK1α. CK1α er sýnt sem hluti próteinsins.', ['lenbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'lenalidomid', teg: 'kyrr', skali: 0.9, y: 0, litir: ['#b06e94', '#4a1e3a', '#dcb0c8'], n: ['Cereblon', [-1.3, 1.6, 0.4], -60], inn: ['#ffd24a', 'CK1α'], lyf: ['Lenalídómíð', 40] },
  ahrif: [
    { id: 'mergur', n: 'Beinmergur', p: [0, 3.4, 0.8], hl: 80, lif: [], d: 8, m: 'Mergæxlisfrumur deyja', an: { h: 'Mergæxli', x: 'Í mergæxli skipta plasmafrumur sér stjórnlaust í beinmergnum. Þær reiða sig á IKZF1 og IKZF3.', b: 'GG 1741', r: ['lenikzf'] }, med: { h: 'Æxlisfrumurnar missa prótein sem þær þurfa', x: 'Þegar IKZF1 og IKZF3 hverfa hætta mergæxlisfrumurnar að vaxa. T-frumur verða líka virkari og mynda meira IL-2.', b: 'GG 1742', r: ['lenikzf'] } },
    { id: 'blod', n: 'Blóðið', p: [0.25, 3.8, 0.6], hl: -80, lif: [], m: 'Minna blóðleysi', med: { h: 'Myelodysplastic syndrome með 5q-úrfellingu', x: 'Í þessu heilkenni vantar annað eintakið af geninu fyrir CK1α. Frumurnar hafa því lítið af því og þola illa að missa meira, svo lyfið hittir þær frekar en heilbrigðar frumur.', b: 'GG 1022, 1741', r: ['lenck1'] } },
  ],
  auka: [
    { id: 'blodkorn', n: 'Beinmergur', p: [0, 3.4, 0.8], tala: '20 af 100', h: 'Færri hvít blóðkorn', x: 'Beinmergurinn býr til færri hvít blóðkorn og blóðflögur. Hjá fólki með myelodysplastic syndrome gerist það hjá nær öllum.', b: 'GG 1022, 1742' },
    { id: 'blodtappi', n: 'Fótleggur', p: LAERI, tala: 'Áhætta', h: 'Blóðtappar í djúpum bláæðum', x: 'Hættan á blóðtappa í bláæðum fótleggja eykst verulega.', b: 'GG 1022' },
    { id: 'fostur', n: 'Meðganga', p: [-0.1, -0.1, 0.25], tala: 'Áhætta', h: 'Getur skaðað fóstur', x: 'Lyfið er skylt talídómíði, sem veldur alvarlegum fósturgöllum. Þungun þarf því að forðast.', b: 'GG 1022' },
  ],
  spurn: [
    { q: 'Á hvaða prótein sest lenalídómíð?', o: ['Cereblon', 'CK1α', 'Próteasómið', 'DNA'], x: 'Saman mynda þau flöt sem grípur ný prótein.', r: ['lenbygg'] },
    { q: 'Hvað gerist við CK1α, IKZF1 og IKZF3?', o: ['Þau eru brotin niður', 'Þau verða virkari', 'Þau fara inn í kjarnann', 'Þau festast við DNA'], x: 'Ensímið merkir þau með úbíkvítíni.', r: ['lenbygg', 'lenikzf'] },
    { q: 'Hvernig fer lyfið úr líkamanum?', o: ['Að mestu óbreytt með þvagi', 'Með gallinu', 'Lifrin brýtur það allt niður', 'Með andardrætti'], x: 'Um 70% fara óbreytt út.', b: 'GG 1742' },
  ],
}
