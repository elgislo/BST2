import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur } from '../gogn'

const LYF = '#ffb36b'

export const ivabradin: Lyfjagogn = {
  id: 'ivabradin', n: 'Ívabradín', efni: 'Ívabradín', serheiti: ['Procoralan'], flokkur: 'hjarta', lina: 'Hjartabilun', litur: LYF,
  ferd: [
    { ...munnur('Tafla', 'Lyfið er tekið inn og berst með blóðinu til hjartans.'), b: 'RD 284' },
    hjarta(' Lyfið sest í HCN-göng gangráðsfrumna í sínushnútnum.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Göngin', g: 'mark', h: 'Gangráðurinn hleðst hægar', x: 'Lyfið fer inn í HCN-göngin þegar þau eru opin og situr þar. Minni straumur kemst inn á milli slaga. Fruman er því lengur að ná þröskuldi og hjartað slær hægar.', b: 'RD 272, 284; GG 817', r: ['ivabbygg'], an: ['Hjartað kveikir á sjálfu sér', 'Eftir hvert slag opnast HCN-göng í sínushnútnum. Natríum lekur inn og fruman hleðst hægt upp að þröskuldi. Þá kemur næsta slag.', 'Gu 116; GG 60, 817'], smatt: [['Raunveruleg bygging HCN4-ganga úr kanínu með ívabradíni inni í opnum göngunum.', ['ivabbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'ivabradin', teg: 'gong', skali: 0.92, himna: 3.1, litir: ['#d0a070', '#86522e', '#f4dcc4'], n: ['HCN4-göng úr kanínu', [2.4, 0.9, 0.3], 60], inn: ['#6fb7ff', 'Natríum'], lyf: ['Ívabradín', 130], uti: 'Utan frumu', inni: 'Inni í gangráðsfrumu', kol: '#5fe0c8' },
  ahrif: [
    { id: 'pulsi', n: 'Sínushnútur', p: [-0.2, 4.45, 0.5], hl: -90, lif: ['hjarta'], d: 8, m: 'Hægari púls', an: { h: 'Hjartaöng', x: 'Þegar hjartað slær hratt þarf það meira súrefni en kransæðarnar ná að flytja.', b: 'RD 284' }, med: { h: 'Hjartað þarf minna súrefni', x: 'Hægari hjartsláttur minnkar súrefnisþörfina. Lyfið er notað við hjartaöng þegar betablokkar henta ekki, eða með þeim.', b: 'RD 284' } },
    { id: 'bilun', n: 'Hjartabilun', p: HJ, hl: 90, lif: ['hjarta'], d: 9, m: 'Færri innlagnir', med: { h: '16% lögð inn, en 21% á lyfleysu', x: 'Í SHIFT fengu 6558 manns með hjartabilun og hraðan púls lyfið eða lyfleysu. Færri voru lagðir inn vegna hjartabilunar og færri dóu úr henni, 3% á móti 5%.', r: ['ivabshift'] } },
  ],
  auka: [
    { id: 'hagur', n: 'Hjarta', p: HJ, tala: '5% á móti 1%', h: 'Of hægur hjartsláttur með einkennum', x: 'Ef gangráðurinn hægir of mikið á sér kemst of lítið blóð um líkamann.', r: ['ivabshift'] },
    { id: 'sjon', n: 'Augu', p: [0.2, 6.85, 0.75], tala: '3% á móti 1%', h: 'Bjartir blettir í sjón', x: 'Í SHIFT sáu fleiri á lyfinu ljós sem var ekki til staðar.', r: ['ivabshift'] },
  ],
  spurn: [
    { q: 'Hvaða straum hindrar ívabradín?', o: ['Strauminn í HCN-göngum sínushnútsins', 'Kalsíum inn í vöðvafrumur', 'Natríum í sleglunum', 'Kalíum út úr frumum'], x: 'Gangráðurinn hleðst hægar á milli slaga.', b: 'RD 272' },
    { q: 'Hvers vegna hjálpar hægari púls við hjartaöng?', o: ['Hjartað þarf minna súrefni', 'Kransæðarnar víkka', 'Blóðið þynnist', 'Kólesteról lækkar'], x: 'Minni vinna, minni súrefnisþörf.', b: 'RD 284' },
    { q: 'Hvað sýndi SHIFT?', o: ['Færri innlagnir vegna hjartabilunar', 'Fleiri dauðsföll', 'Enginn munur', 'Lyfið læknaði gáttatif'], x: '16% á móti 21%.', r: ['ivabshift'] },
  ],
}
