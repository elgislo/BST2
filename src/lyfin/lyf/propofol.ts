import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

export const propofol: Lyfjagogn = {
  id: 'propofol', n: 'Própófól', efni: 'Própófól', serheiti: ['Diprivan'], flokkur: 'heili', lina: 'Svæfing', litur: '#f2f2e8',
  systur: [['Þíópental'], 'RD 124'],
  ferd: [
    { id: 'aed', n: 'Bláæð', h: 'Hvítur vökvi í æð', x: 'Própófól leysist illa í vatni. Það er því blandað í olíu sem gerir vökvann hvítan eins og mjólk. Olían getur sviðið í æðinni.', b: 'RD 534; GG 534', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Nær allt lyfið, um 98%, er bundið próteinum í blóðinu.'), b: '367; GG 534' },
    { id: 'heili', n: 'Heili', h: 'Sofnar á hálfri mínútu', x: 'Lyfið leysist vel í fitu og fer hratt inn í heilann. Fólk missir meðvitund á um 30 sekúndum.', b: 'RD 534', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'vefir', n: 'Vöðvar og fita', h: 'Fer úr heilanum í aðra vefi', x: 'Á 2 til 4 mínútum færist lyfið úr heilanum út í vöðva og fitu. Þess vegna vaknar fólk fljótt eftir eina gjöf.', b: 'RD 534', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'Hratt niðurbrot', x: 'Lifrin tengir lyfið við súlfat og glúkúrónsýru. Lungu og nýru brjóta það líka niður, svo líkaminn hreinsar það hraðar en blóðið berst um lifrina.', b: 'GG 537; RD 534', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Óvirk efni með þvagi', x: 'Eftir 3 tíma í æð helmingast magnið á um 10 mínútum þegar gjöfinni er hætt. Eftir 8 tíma tekur það um 40 mínútur.', b: 'GG 537', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'GABA fær meiri áhrif', x: 'Própófól sest inni í himnunni, á milli beta- og alfa-einingar viðtakans. Göngin opnast þá auðveldar þegar GABA kemur og meira klóríð streymir inn. Taugafrumurnar róast og fólk missir meðvitund.', b: 'GG 531, 537; RD 532', r: ['diabygg'], an: ['GABA opnar klóríðgöng', 'GABA er helsta boðefnið sem róar taugafrumur. Þegar það sest á viðtakann opnast göng í miðjunni og klóríð streymir inn.', '234'], lykill: [['#6fe08a', 'Klóríð'], ['#ff8ad0', 'GABA'], ['#ffd24a', 'Própófól']], smatt: [['Raunveruleg bygging GABA-A-viðtaka úr mönnum með GABA og própófóli, skorin í tvennt. Própófól situr á tveimur stöðum, annar er sýndur.', ['diabygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'propofol', teg: 'klorid', skali: 0.74, y: -1.5, himna: 1.35, litir: ['#9a8fd6', '#41377f', '#c4bce8'], n: ['GABA-A-viðtaki', [1.5, 1.7, 0.3], 60], inn: ['#6fe08a', 'Klóríð'], ut: ['#ff8ad0', 'GABA'], lyf: ['Própófól', -45], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'svaefing', n: 'Meðvitund', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Fólk sofnar', med: { h: 'Svæfing á hálfri mínútu', x: 'Própófól er notað til að svæfa fólk og stundum til að halda því sofandi alla aðgerðina. Það hægir líka á efnaskiptum heilans og blóðflæði þangað.', b: 'RD 534, 536, 540; GG 537' } },
    { id: 'vakna', n: 'Vaknað', p: [-0.35, 7.3, 0.6], hl: -90, lif: ['heili'], m: 'Vaknar fljótt', med: { h: 'Minni ógleði', x: 'Fólk vaknar fyrr en eftir eldri svæfingarlyf og er síður með timburmenn. Það fær líka sjaldnar ógleði en eftir svæfingu með gasi.', b: 'RD 534; GG 537' } },
  ],
  auka: [
    { id: 'thryst', n: 'Blóðþrýstingur', p: HJ, tala: 'Algengt', h: 'Lægri þrýstingur, hægari púls', x: 'Lyfið dregur úr starfi hjartans og víkkar æðar. Blóðþrýstingurinn fellur og hjartað getur slegið hægar.', b: 'RD 299, 534' },
    { id: 'ondun', n: 'Öndun', p: [0, 4.6, 0.7], tala: 'Algengt', h: 'Öndunin hægist', x: 'Lyfið getur dregið úr öndun eða stöðvað hana um stund.', b: 'RD 534' },
    { id: 'verkur', n: 'Stungustaður', p: [0.9, 3.4, 0.4], tala: 'Algengt', h: 'Sviði í æðinni', x: 'Olían sem lyfið er leyst í getur valdið verk þegar því er sprautað inn.', b: 'RD 534' },
    { id: 'pris', n: 'Langvinn gjöf', p: [0.05, 2.6, 0.8], tala: '1 af 300', h: 'Propofol infusion syndrome', x: 'Eftir langa gjöf á gjörgæslu getur komið mikil sýring í blóðið, vöðvar brotnað niður og nýru og hjarta bilað. Hættan er mest hjá veikum börnum.', b: 'RD 534' },
  ],
  spurn: [
    { q: 'Hvers vegna vaknar fólk fljótt eftir eina gjöf af própófóli?', o: ['Lyfið færist úr heilanum í vöðva og fitu', 'Nýrun skila því strax út', 'Það brotnar niður í blóðinu', 'Það kemst ekki inn í heilann'], x: 'Á 2 til 4 mínútum er mest farið úr heilanum.', b: 'RD 534' },
    { q: 'Hvar sest própófól á GABA-A-viðtakann?', o: ['Í himnunni milli beta- og alfa-einingar', 'Á sama stað og GABA', 'Á sama stað og díazepam', 'Inni í göngunum'], x: 'Díazepam sest utan himnunnar, milli alfa- og gamma-einingar.', r: ['diabygg'] },
    { q: 'Hvers vegna er própófól hvítt?', o: ['Það er leyst í olíu', 'Það er blandað kalki', 'Það er prótein', 'Það er duft'], x: 'Lyfið leysist illa í vatni.', b: 'RD 534' },
  ],
}
