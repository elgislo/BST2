import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ } from '../gogn'

const LYF = '#ff9ad0'

export const evolokumab: Lyfjagogn = {
  id: 'evolokumab', n: 'Evólókúmab', efni: 'Evólókúmab', serheiti: ['Repatha'], flokkur: 'hjarta', lina: 'Hátt kólesteról', litur: LYF,
  systur: [['Alírókúmab'], 'RD 312'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er mótefni, stórt prótein sem meltingin myndi brjóta niður. Því er það gefið með sprautu.', b: 'RD 315', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mótefnið grípur PCSK9 í blóðinu.'),
    { id: 'lifur', n: 'Lifur', h: 'LDL-viðtakarnir fá að lifa', x: 'Lifrin tekur um 75% af LDL-kólesterólinu úr blóðinu með LDL-viðtökum. Þegar PCSK9 er bundið mótefninu nær það ekki að eyða viðtökunum.', b: 'GG 883; RD 311, 315', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'PCSK9', g: 'mark', h: 'Mótefnið grípur PCSK9', x: 'Mótefnið sest á PCSK9 þar sem það á að festast á LDL-viðtakann. PCSK9 nær þá ekki taki á viðtakanum. Viðtakinn fer aftur upp á yfirborð lifrarfrumunnar og getur gripið fleiri LDL-agnir.', b: 'RD 315', r: ['evolbygg'], an: ['PCSK9 eyðir LDL-viðtökum', 'LDL-viðtakinn grípur LDL-ögn og fer með hana inn í frumuna. Ef PCSK9 hangir á honum er viðtakanum eytt í stað þess að fara aftur upp á yfirborðið. Færri viðtakar, meira LDL í blóði.', 'RD 311, 315'], smatt: [['Myndin sýnir ekki evólókúmab. Hún er raunveruleg bygging PCSK9 úr mönnum með Fab-armi annars mótefnis sem keppir líka við LDL-viðtakann um sama stað.', ['evolbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'evolokumab', teg: 'kyrr', mot: LYF, skali: 0.6, y: -0.3, litir: ['#c8a0d8', '#5a2e72', '#ecdcf6'], n: ['PCSK9', [1.1, -0.9, 0.4], 60], inn: ['#ffd24a', 'LDL-viðtaki'], lyf: ['Skylt mótefni, ekki evólókúmab', -120] },
  ahrif: [
    { id: 'ldl', n: 'Blóð', p: [0.4, 3.2, 0.7], hl: 90, lif: ['lifur'], d: 8, m: 'Minna LDL', an: { h: 'Of mikið LDL í blóði', x: 'LDL-kólesteról sest í æðaveggi og myndar skellur sem geta lokað æðum.', b: 'RD 310, 311' }, med: { h: '59% minna LDL', x: 'Í FOURIER fengu 27.564 manns með æðasjúkdóm lyfið ofan á statín. Eftir 48 vikur var LDL 59% lægra en á lyfleysu.', r: ['evolfourier'] } },
    { id: 'hjarta', n: 'Hjarta og heili', p: HJ, hl: -90, lif: ['hjarta'], d: 8, m: 'Færri áföll', med: { h: '5,9 af hverjum 100 í stað 7,4', x: 'Svo margir fengu hjartaáfall, heilablóðfall eða dóu úr hjartasjúkdómi á rúmum tveimur árum.', r: ['evolfourier'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Stungustaður', p: [0.3, 1.6, 0.85], tala: '2 af 100', h: 'Roði eða eymsli', x: 'Í FOURIER fengu 2,1% viðbrögð á stungustað en 1,6% á lyfleysu. Aðrar aukaverkanir, líka sykursýki og minnistruflanir, voru jafn algengar í báðum hópum.', r: ['evolfourier'] },
    { id: 'kvef', n: 'Nef og háls', p: [0, 5.9, 0.6], tala: 'Algengt', h: 'Kvefeinkenni', x: 'Nef- og hálsbólga og flensulík einkenni eru algeng.', b: 'RD 315' },
  ],
  spurn: [
    { q: 'Hvað gerir PCSK9?', o: ['Lætur eyða LDL-viðtökum', 'Býr til kólesteról', 'Flytur LDL í blóðinu', 'Brýtur niður statín'], x: 'Færri viðtakar, meira LDL í blóði.', b: 'RD 315' },
    { q: 'Hvers vegna er lyfið gefið með sprautu?', o: ['Það er prótein sem meltingin myndi brjóta niður', 'Það er of beiskt', 'Það fer of hratt út', 'Það verkar á húðina'], x: 'Mótefni eru stór prótein.', b: 'RD 315' },
    { q: 'Hvers vegna hjálpar fólki að hafa óvirkt PCSK9-gen?', o: ['Það hefur lágt LDL og færri æðasjúkdóma', 'Það hefur hátt LDL', 'Það skiptir engu', 'Það fær ekki sykursýki'], x: 'Þetta varð til þess að lyfin voru þróuð.', b: 'GG 6; RD 315' },
  ],
}
