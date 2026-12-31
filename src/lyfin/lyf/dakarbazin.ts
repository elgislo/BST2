import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffa0a0'

export const dakarbazin: Lyfjagogn = {
  id: 'dakarbazin', n: 'Dakarbasín', efni: 'Dakarbasín', flokkur: 'krabbi', lina: 'Hodgkin-eitilfrumukrabbamein og sortuæxli', litur: LYF, form: { forlyf: 'Dakarbasín', virkt: 'MTIC', ovirkt: 'Niðurbrotsefni' },
  systur: [['Temózólómíð', 'Prókarbasín'], 'RD 723; GG 1687'],
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Í æð', x: 'Lyfið er gefið í æð. Ef það lekur út í vefinn veldur það miklum verk og skemmdum.', b: 'GG 1686, 1687', vegur: 'handleggur', fra: 'forlyf', til: 'forlyf', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin virkjar það', x: 'Lyfið er forlyf. CYP-ensím í lifrinni breyta því í efnið MTIC. Það klofnar svo í frumunum og losar hóp sem binst DNA.', b: 'GG 1686; RD 723', vegur: 'lifur', fra: 'forlyf', til: 'virkt', lif: ['lifur'] },
    { ...hjarta(' Mest hverfur úr blóðinu á nokkrum klukkutímum.'), b: '367; GG 1686' },
    { id: 'nyru', n: 'Nýru', h: 'Helmingur út óbreyttur', x: 'Nærri helmingur fer óbreyttur út með þvagi.', b: 'GG 1687', vegur: 'nyru', fra: 'forlyf', til: 'forlyf', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'dna', n: 'DNA', p: [0.15, 2.2, 0.5], hl: 100, lif: [], m: 'Metýlhópur festist á DNA', an: { h: 'Gúanín í DNA', x: 'Krabbameinsfrumur þurfa heilt DNA til að skipta sér.', b: 'RD 721' }, med: { h: 'Fruman deyr', x: 'Virka efnið festir metýlhóp á gúanín. Það drepur frumur hvar sem þær eru í frumuhringnum. Ensímið MGMT getur fjarlægt hópinn aftur og þá verður fruman ónæm.', b: 'GG 1686' } },
    { id: 'eitlar', n: 'Eitlar', p: [-0.95, 3.9, 0.4], hl: -80, lif: [], m: 'Hluti af ABVD', an: { h: 'Hodgkin-eitilfrumukrabbamein', x: 'Þetta er helsta notkun lyfsins.', b: 'GG 1687' }, med: { h: 'Með þremur öðrum lyfjum', x: 'Lyfið er einkum notað með doxórúbisíni, bleómýcíni og vínblastíni. Það verkar líka nokkuð á sortuæxli.', b: 'GG 1687, 1706' } },
  ],
  auka: [
    { id: 'magi', n: 'Uppköst', p: KVID, alv: true, tala: 'Yfir 90 af 100', h: 'Mikil ógleði', x: 'Uppköstin byrja einni til þremur klukkustundum eftir lyfið og geta staðið í hálfan sólarhring.', b: 'GG 1687; RD 723' },
    { id: 'blod', n: 'Mergbæling', p: [0.25, 3.8, 0.6], tala: 'Væg', h: 'Gengur hratt til baka', x: 'Hvítum blóðkornum og blóðflögum fækkar lítillega. Þau ná sér á einni til tveimur vikum.', b: 'GG 1687' },
    { id: 'flensa', n: 'Flensulík einkenni', p: [0.1, 7.25, 0.7], tala: 'Kemur fyrir', h: 'Hrollur og hiti', x: 'Hrollur, hiti, slappleiki og vöðvaverkir.', b: 'GG 1687' },
  ],
  spurn: [
    { q: 'Hvar er dakarbasín virkjað?', o: ['Í lifrinni', 'Í nýrunum', 'Í blóðinu', 'Í maganum'], x: 'CYP-ensím breyta því í MTIC.', b: 'GG 1686' },
  ],
}
