import type { Lyfjagogn } from '../gerd'

const LYF = '#c8b0e0', LIFUR: [number, number, number] = [-0.6, 3, 0.7]

export const hepb: Lyfjagogn = {
  id: 'hepb', n: 'Bóluefni gegn lifrarbólgu B', efni: 'Yfirborðsprótein lifrarbólguveiru B (HBsAg)', serheiti: ['Engerix-B', 'HBVAXPRO'], flokkur: 'syking', lina: 'Lifrarbólga B', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Aðeins eitt prótein veirunnar', x: 'Í sprautunni er aðeins yfirborðsprótein veirunnar, HBsAg, en engin veira. Þetta prótein er í hjúpnum utan um veiruna.', b: 'Ja 701; Ro 616', r: ['hepbbygg'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni gegn hjúpnum', x: 'B-frumur læra að búa til mótefni gegn HBsAg. Mótefnin setjast á veiruna og hlutleysa hana áður en hún nær að sýkja lifrarfrumur.', r: ['hepbbygg'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'lifur', n: 'Lifrin', h: 'Lifrin sleppur', x: 'Veiran sýkir lifrarfrumur. Flestir fullorðnir losna við hana, en ungbörn ráða illa við hana og sýkingin verður þá oft langvinn.', b: 'Ro 615', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefni á HBsAg', x: 'HBsAg er eina próteinið í hjúpi veirunnar og hún notar það til að festa sig á frumur. Hlutleysandi mótefni setjast á lykkju sem stendur út úr því.', r: ['hepbbygg'], an: ['Ekkert mótefni', 'Veiran sýkir lifrarfrumur. Hjá ungbörnum verður sýkingin oft langvinn og getur valdið skorpulifur og krabbameini í lifur.', 'Ro 608, 615'], smatt: [['Raunveruleg bygging tveggja eintaka af HBsAg með Fab-hluta hlutleysandi mótefnis.', ['hepbbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'hepb', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#d8c070', '#5a4a1a', '#f2ead0'], n: ['HBsAg', [1.1, -0.9, 0.4], 60], inn: ['#d8c070', 'Veira'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'beri', n: 'Langvinn sýking', p: LIFUR, hl: -80, lif: ['lifur'], d: 9, m: '9,8% í 1,3%', an: { h: '400 milljónir bera veiruna', x: 'Um 400 milljónir manna bera veiruna, flestir í Asíu. Smit frá móður til barns í fæðingu verður oft að langvinnri sýkingu.', b: 'Ro 615' }, med: { h: 'Færri börn bera veiruna', x: 'Eftir að öll nýfædd börn í Taívan voru bólusett fækkaði börnum undir 10 ára sem báru veiruna úr 9,8% í 1,3%.', r: ['hepbber'] } },
    { id: 'krabbamein', n: 'Krabbamein í lifur', p: [-0.4, 2.4, 0.7], hl: 90, d: 8, m: '0,52 í 0,13', an: { h: 'Langvinn sýking veldur krabbameini', x: 'Fólk með langvinna sýkingu fær mun oftar krabbamein í lifur. Þess vegna er það algengt í Asíu.', b: 'Ro 615' }, med: { h: 'Bóluefni sem kemur í veg fyrir krabbamein', x: 'Í Taívan fækkaði krabbameini í lifur hjá 6 til 9 ára börnum úr 0,52 í 0,13 á hver 100.000 börn eftir að bólusetning hófst.', b: 'Ja 726', r: ['hepbkrabb'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Verkur á stungustað', p: [0.85, -2.6, 0.5], tala: '3 til 29 af 100', h: 'Verkur, roði og bólga', x: 'Algengast er verkur á stungustað, hjá 3 til 29 af hverjum 100 sprautum. Roði og bólga koma hjá um 3 af 100. Þetta kemur oftast innan sólarhrings og gengur yfir.', r: ['hepbauk'] },
  ],
  spurn: [
    { q: 'Hvað er í bóluefninu gegn lifrarbólgu B?', o: ['Yfirborðsprótein veirunnar', 'Lifandi veiklaðar veirur', 'Erfðaefni veirunnar', 'Óvirkt eitur'], x: 'Það er HBsAg, próteinið í hjúpi veirunnar.', b: 'Ja 701; Ro 616' },
    { q: 'Af hverju skiptir bólusetning ungbarna mestu?', o: ['Sýking í ungbörnum verður oft langvinn', 'Fullorðnir smitast aldrei', 'Bóluefnið virkar ekki á fullorðna', 'Veiran berst aðeins með mat'], x: 'Flestir fullorðnir losna við veiruna en ungbörn síður.', b: 'Ro 615' },
    { q: 'Hvaða krabbameini fækkaði eftir bólusetningu í Taívan?', o: ['Krabbameini í lifur', 'Leghálskrabbameini', 'Lungnakrabbameini', 'Hvítblæði'], x: 'Langvinn lifrarbólga B getur valdið krabbameini í lifur.', r: ['hepbkrabb'] },
  ],
}
