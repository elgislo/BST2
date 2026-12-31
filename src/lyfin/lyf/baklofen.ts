import { HOFUD, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur } from '../gogn'

const LYF = '#9ae06a'

export const baklofen: Lyfjagogn = {
  id: 'baklofen', n: 'Baklófen', efni: 'Baklófen', flokkur: 'heili', lina: 'Síspenna', litur: LYF,
  ferd: [
    { ...munnur('Tafla', 'Baklófen er GABA með klórfenýlhópi. Hann gerir efnið fituleysanlegra svo það kemst inn í heila og mænu, sem GABA sjálft gerir ekki.'), b: 'RD 591' },
    hjarta(),
    { id: 'heili', n: 'Mæna og heili', h: 'Verkar mest í mænunni', x: 'Lyfið hemur hreyfitaugafrumur í mænunni. Það má líka gefa beint í mænuvökvann með dælu, og þá verða áhrifin á heilann minni.', b: 'RD 591, 128; GG 626', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Baklófen sest þar sem GABA sest', x: 'Viðtakinn virkjar þá G-prótein sem loka kalsíumgöngum og opna kalíumgöng. Taugafruman verður tregari til að senda boð.', b: 'RD 497, 498', r: ['bakbygg'], an: ['GABA hemur', 'GABA er helsta hamlandi boðefnið í heila og mænu. GABA-B-viðtakinn er úr tveimur hlutum sem vinna saman.', 'RD 498; GG 378'], smatt: [['Raunveruleg bygging utanfrumuhluta GABA-B-viðtakans úr mönnum með baklófeni. Himnuhlutinn er ekki í byggingunni.', ['bakbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'baklofen', teg: 'kyrr', skali: 1, y: 0, litir: ['#d8a86a', '#6a4422', '#f4dcbc'], n: ['GABA-B-viðtaki', [0.9, 1.4, 0.4], 60], inn: [LYF, 'Baklófen'], lyf: ['Baklófen', 60] },
  ahrif: [
    { id: 'vodvar', n: 'Vöðvar', p: LAERI, hl: 90, d: 8, m: 'Minni síspenna', an: { h: 'Vöðvarnir stífna', x: 'Í MS og eftir mænuskaða missa hreyfitaugafrumur í mænunni hömlun að ofan. Vöðvarnir verða stífir og fá krampa.', b: 'RD 591, 528; GG 625' }, med: { h: 'Hreyfitaugarnar róast', x: 'Lyfið hemur boðin til hreyfitauganna í mænunni. Það gagnast ekki við síspennu af heilaskaða við fæðingu.', b: 'RD 591' } },
  ],
  auka: [
    { id: 'syfja', n: 'Syfja og óstöðugleiki', p: HOFUD, tala: 'Algeng', h: 'Heilinn hægir líka á sér', x: 'Syfja, óstöðugar hreyfingar og ógleði eru algengustu aukaverkanirnar. Rugl getur líka komið.', b: 'RD 591' },
    { id: 'slappleiki', n: 'Vöðvaslappleiki', p: LAERI, kort: 'vodvar', tala: 'Tíðni ekki gefin upp', h: 'Of mikil slökun', x: 'Sumir þurfa hluta af vöðvaspennunni til að standa. Of mikil slökun getur valdið slappleika.', b: 'GG 626' },
    { id: 'frahvorf', n: 'Ef hætt er snögglega', p: HOFUD, alv: true, tala: 'Tíðni ekki gefin upp', h: 'Fráhvörf', x: 'Rugl, ofskynjanir, krampar og hiti geta komið og síspennan versnar. Eftir dælu í mænuvökva getur það orðið lífshættulegt.', b: 'GG 626', r: ['bakfrah'] },
  ],
  spurn: [
    { q: 'Á hvaða viðtaka verkar baklófen?', o: ['GABA-B', 'GABA-A', 'Glútamatviðtaka', 'μ-viðtaka'], x: 'Það var fyrsta efnið sem greindi þennan viðtaka frá GABA-A.', b: 'RD 497' },
    { q: 'Hvar verkar baklófen mest gegn síspennu?', o: ['Í mænunni', 'Í vöðvunum sjálfum', 'Í taugavöðvamótunum', 'Í litla heila'], x: 'Það hemur hreyfitaugafrumur þar.', b: 'RD 591' },
    { q: 'Af hverju er baklófen stundum gefið beint í mænuvökvann?', o: ['Til að minnka áhrifin á heilann', 'Af því taflan leysist ekki upp', 'Til að það verki á vöðvana', 'Af því lifrin eyðir því'], x: 'Syfjan verður minni.', b: 'GG 626' },
    { q: 'Hvað getur gerst ef baklófeni er hætt snögglega?', o: ['Fráhvörf með ofskynjunum og krömpum', 'Ekkert', 'Vöðvarnir slakna meira', 'Blóðsykur fellur'], x: 'Síspennan getur líka versnað.', b: 'GG 626' },
  ],
}
