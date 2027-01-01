import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ } from '../gogn'

const LUNGU: [number, number, number] = [0, 4.6, 0.7], VODVI: [number, number, number] = [0.6, 5.6, 0.4]

export const sevofluran: Lyfjagogn = {
  id: 'sevofluran', n: 'Sevóflúran', efni: 'Sevóflúran', serheiti: [], flokkur: 'heili', lina: 'Svæfing', litur: '#bfe8ff',
  systur: [['Desflúran', 'Ísóflúran'], 'RD 536'],
  ferd: [
    { id: 'loft', n: 'Öndunarvegur', h: 'Andað að sér', x: 'Sevóflúran er vökvi sem gufar upp. Gufunni er blandað í loftið sem andað er að sér. Hún ertir ekki öndunarveginn, svo hægt er að svæfa með grímu, til dæmis börn.', b: 'GG 546; RD 539', vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['barki', 'lungu'] },
    { id: 'lungu', n: 'Lungu', h: 'Blóðið mettast fljótt', x: 'Lyfið leysist illa í blóði. Blóðið mettast því fljótt og magnið í heilanum hækkar hratt.', b: 'GG 546; RD 537, 538', vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'heili', n: 'Heili', h: 'Fólk sofnar á nokkrum mínútum', x: 'Lyfið leysist vel í fitu og fer inn í heilann. Dýpt svæfingarinnar fylgir styrknum í loftinu og breytist fljótt.', b: 'GG 546', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'ut', n: 'Út aftur', h: 'Andað frá sér', x: 'Þegar gjöfinni er hætt fer lyfið aftur út um lungun og fólk vaknar fljótt. Lifrin brýtur aðeins um 3% niður.', b: 'GG 546', vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['lungu', 'barki'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'GABA fær meiri áhrif', x: 'Sevóflúran gerir GABA-A-viðtakann næmari. Göngin opnast auðveldar þegar GABA kemur, meira klóríð streymir inn og taugafrumurnar róast. Tilraunir með breytta viðtaka benda til að gufulyf sitji á milli alfa- og beta-einingar.', b: 'RD 532', an: ['GABA opnar klóríðgöng', 'GABA er helsta boðefnið sem róar taugafrumur. Þegar það sest á viðtakann opnast göng í miðjunni og klóríð streymir inn.', '234'], lykill: [['#6fe08a', 'Klóríð'], ['#ff8ad0', 'GABA'], ['#ffd24a', 'Própófól, ekki sevóflúran']], smatt: [['Myndin sýnir própófól, ekki sevóflúran. Engin bygging er til af sevóflúrani á GABA-A-viðtaka, svo hér er raunveruleg bygging viðtakans úr mönnum með GABA og própófóli, skorin í tvennt. Sevóflúran situr líklega á öðrum stað á viðtakanum.', ['diabygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'propofol', teg: 'klorid', skali: 0.74, y: -1.5, himna: 1.35, litir: ['#9a8fd6', '#41377f', '#c4bce8'], n: ['GABA-A-viðtaki', [1.5, 1.7, 0.3], 60], inn: ['#6fe08a', 'Klóríð'], ut: ['#ff8ad0', 'GABA'], lyf: ['Própófól, ekki sevóflúran', -45], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'svefn', n: 'Meðvitund', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Fólk sofnar', med: { h: 'Svæfing sem hægt er að stýra', x: 'Þegar meira er í loftinu dýpkar svæfingin, og hún grynnkar fljótt þegar minna er gefið.', b: 'GG 546' } },
    { id: 'berkjur', n: 'Berkjur', p: LUNGU, hl: -90, lif: ['lungu'], m: 'Berkjurnar víkka', med: { h: 'Berkjurnar slakna', x: 'Sevóflúran víkkar berkjurnar meira en hin gufulyfin.', b: 'GG 546' } },
    { id: 'vodvar', n: 'Vöðvar', p: VODVI, hl: 90, lif: [], m: 'Vöðvarnir slakna', med: { h: 'Vöðvarnir slakna', x: 'Lyfið slakar sjálft á vöðvum og eykur áhrif vöðvaslakandi lyfja.', b: 'GG 267, 546' } },
  ],
  auka: [
    { id: 'thrystingur', n: 'Lágur blóðþrýstingur', p: HJ, tala: 'Eykst með styrknum', h: 'Æðarnar víkka', x: 'Æðarnar víkka og hjartað dælir minna. Blóðþrýstingurinn fellur meira eftir því sem meira er gefið.', b: 'GG 546' },
    { id: 'ondun', n: 'Grunn öndun', p: LUNGU, tala: 'Eykst með styrknum', h: 'Minna loft í hverjum andardrætti', x: 'Fólk andar hraðar en grynnra. Það dugar ekki til og koltvísýringur hækkar í blóðinu.', b: 'GG 546' },
    { id: 'orad', n: 'Óráð við vöknun', p: HOFUD, tala: 'Hjá börnum', h: 'Skammvinnt', x: 'Börn geta verið óróleg og rugluð þegar þau vakna. Orsökin er óljós og engin langtímaáhrif hafa verið skráð. Í yfirliti yfir 158 rannsóknir á 14.045 börnum var óróinn sjaldnar eftir própófól, ketamín, ópíóíða eða alfa-2-örva en eftir sevóflúran eitt og sér.', b: 'GG 546', r: ['sevoea'] },
    { id: 'hiti', n: 'Malignant hyperthermia', p: VODVI, alv: true, tala: 'Mjög sjaldgæft, erfðir', h: 'Vöðvarnir herpast og hitinn rýkur upp', x: 'Hjá fólki með ákveðinn erfðagalla í kalsíumgöngum vöðvanna geta gufulyf kveikt á miklum vöðvasamdrætti. Hitinn og efnaskiptin rjúka upp. Þetta getur verið banvænt.', b: 'GG 542, 543; RD 55, 540' },
  ],
  spurn: [
    { q: 'Hvernig berst sevóflúran inn í líkamann?', o: ['Með andardrættinum', 'Í töflu', 'Í æð', 'Gegnum húðina'], x: 'Gufunni er blandað í loftið sem andað er að sér.', b: 'GG 546' },
    { q: 'Af hverju vaknar fólk fljótt eftir sevóflúran?', o: ['Lyfið leysist illa í blóði og fer út um lungun', 'Lifrin brýtur það strax niður', 'Nýrun skila því hratt', 'Það binst ekki í heilanum'], x: 'Aðeins um 3% eru brotin niður í lifrinni.', b: 'GG 546' },
    { q: 'Á hvaða viðtaka verkar sevóflúran mest?', o: ['GABA-A-viðtakann', 'μ-viðtakann', 'D2-viðtakann', 'H1-viðtakann'], x: 'Það gerir viðtakann næmari fyrir GABA.', b: 'RD 532' },
  ],
}
