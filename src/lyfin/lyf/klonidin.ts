import { HOFUD, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, THVAG } from '../gogn'

const LYF = '#c0a0ff'

export const klonidin: Lyfjagogn = {
  id: 'klonidin', n: 'Klónidín', efni: 'Klónidín', serheiti: ['Catapres'], flokkur: 'hjarta', lina: 'Háþrýstingur og fráhvörf', litur: LYF,
  ferd: [
    { ...munnur('Tafla eða plástur', 'Nær allt lyfið sogast upp úr töflunni. Mest er í blóðinu eftir 1 til 3 tíma.'), b: 'GG 296' },
    hjarta(' Lyfið kemst inn í heilann.'),
    { id: 'heili', n: 'Heilastofninn', h: 'Hér verkar það', x: 'Lyfið sest á alfa-2-viðtaka neðst í heilastofninum. Þaðan berast færri boð eftir semjutaugum út í líkamann. Æðarnar slakna og hjartað hægir á sér.', b: 'GG 296, 309', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á um 12 tímum', x: 'Um helmingur fer óbreyttur út í þvagi. Ef nýrun starfa illa endist lyfið lengur.', b: 'GG 296', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið kveikir á bremsunni', x: 'Klónidín líkir eftir noradrenalíni á alfa-2-viðtökum. Þessir viðtakar draga úr boðum. Þegar kveikt er á þeim í heilastofninum minnka boð semjukerfisins til hjarta og æða. Klónidín kveikir aðeins að hluta á viðtakanum.', b: 'GG 296, 309; RD 13, 204', r: ['a2abygg'], an: ['Noradrenalín heldur blóðþrýstingnum uppi', 'Semjukerfið losar noradrenalín við æðar og hjarta. Æðarnar þrengjast og hjartað slær hraðar og fastar.', 'GG 309'], smatt: [['Myndin sýnir ekki klónidín. Hún er raunveruleg bygging alfa-2A-viðtaka úr mönnum með oxýmetazólíni, öðru lyfi sem kveikir á sama viðtaka.', ['a2abygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'xylometazolin', teg: 'orvi', skali: 0.78, y: 0.95, himna: 1.6, litir: ['#a890d8', '#4a3478', '#ddd0f6'], n: ['Alfa-2A-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#6fe3c4', 'Færri boð'], lyf: ['Oxýmetazólín, ekki klónidín', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'thrystingur', n: 'Æðar og hjarta', p: HJ, hl: -90, lif: ['hjarta'], d: 8, m: 'Lægri blóðþrýstingur', an: { h: 'Of mikil boð frá semjukerfinu', x: 'Æðarnar eru þrengri en þær þurfa að vera og blóðþrýstingurinn hár.', b: 'GG 309' }, med: { h: 'Æðarnar slakna og púlsinn hægist', x: 'Færri boð berast frá heilastofninum. Í æð getur blóðþrýstingur hækkað fyrst, því lyfið kveikir líka á viðtökum í æðaveggnum, en svo lækkar hann.', b: 'GG 295, 296' } },
    { id: 'frahvorf', n: 'Fráhvörf', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Minni sviti og órói', med: { h: 'Dregur úr líkamlegum einkennum', x: 'Í fráhvörfum frá ópíóíðum verður locus coeruleus í heilastofninum of virkur og veldur svita, ógleði, krömpum og hröðum hjartslætti. Klónidín dregur úr þessu en ekki úr verkjum eða löngun.', b: 'GG 661' } },
  ],
  auka: [
    { id: 'munnur', n: 'Munnur', p: MUNN, tala: 'Helmingur eða fleiri', h: 'Munnþurrkur', x: 'Ein af tveimur algengustu aukaverkununum. Hún getur minnkað eftir nokkrar vikur.', b: 'GG 296' },
    { id: 'syfja', n: 'Heili', p: HOFUD, tala: 'Helmingur eða fleiri', h: 'Syfja', x: 'Lyfið dregur úr virkni í heilanum líka. Syfjan getur minnkað eftir nokkrar vikur.', b: 'GG 296' },
    { id: 'haegur', n: 'Hjarta', p: [-0.35, 4.3, 0.5], tala: 'Hjá sumum', h: 'Mjög hægur hjartsláttur', x: 'Færri boð semjukerfisins hægja á hjartanu. Hjá sumum verður það of mikið.', b: 'GG 296, 775' },
    { id: 'baksl', n: 'Ef hætt er snögglega', p: [0.4, 4.6, 0.6], alv: true, tala: 'Hjá sumum', h: 'Blóðþrýstingurinn rýkur upp', x: 'Eftir 18 til 36 tíma koma höfuðverkur, skjálfti, sviti og hraður hjartsláttur. Blóðþrýstingurinn getur farið hærra en fyrir meðferð.', b: 'GG 775; RD 204' },
  ],
  spurn: [
    { q: 'Hvar verkar klónidín helst til að lækka blóðþrýsting?', o: ['Í heilastofninum', 'Í nýrunum', 'Í hjartavöðvanum', 'Í lifrinni'], x: 'Færri boð berast eftir semjutaugum.', b: 'GG 296' },
    { q: 'Hvaða viðtaka kveikir lyfið á?', o: ['Alfa-2-viðtaka', 'Beta-1-viðtaka', 'Alfa-1-viðtaka', 'Múskarínviðtaka'], x: 'Alfa-2-viðtakar draga úr boðum.', b: 'GG 309' },
    { q: 'Hvað getur gerst ef lyfinu er hætt snögglega?', o: ['Blóðþrýstingur hækkar mikið', 'Ekkert', 'Blóðþrýstingur fellur', 'Fólk sofnar'], x: 'Semjukerfið fer á fullt.', b: 'GG 775' },
  ],
}
