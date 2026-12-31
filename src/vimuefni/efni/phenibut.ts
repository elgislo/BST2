/** Phenibut, selt sem fæðubótarefni. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, munnur, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4], MINNI: P3 = [-0.27, 6.95, 0.3], HJ: P3 = [0.25, 3.8, 0.6]

const ferd: Stod[] = [
  munnur('Selt sem „heilabætir“', 'Phenibut var búið til sem kvíðalyf í Sovétríkjunum. Á Vesturlöndum er það ekki skráð lyf en fæst á netinu sem fæðubótarefni.', ['phenfikn', 'phenahuja']),
  { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'Efnið fer úr meltingarveginum út í blóðið.', b: '470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { ...hjarta(), x: 'Efnið berst með blóðinu í öll líffæri.' },
  { id: 'heili', n: 'Heili', h: 'Líkist GABA', x: 'Phenibut er GABA með fenýlhring. Það er nær eins að lögun og baklófen, lyf við vöðvaspennu.', b: '245', r: ['bphengf', 'phenfikn'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'nyru', n: 'Út aftur', h: 'Út með þvagi', x: 'Leifarnar fara að lokum út með þvagi.', b: '470, 505', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
]
const ahrif: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Ró og syfja', an: { h: 'GABA heldur aftur af heilanum', x: 'GABA er eitt helsta hamlandi boðefni heilans.', b: '234' }, med: { h: 'Kvíðinn dofnar', x: 'Phenibut róar og dregur úr kvíða. Fólk hefur notað það sjálft við kvíða, svefnleysi og löngun í áfengi.', r: ['phenfikn', 'phenmartin'] } },
  { id: 'afengi', n: 'Með áfengi', p: MINNI, hl: -90, lif: ['heili'], m: 'Áhrifin leggjast saman', med: { h: 'Tvö efni sem bæla heilann', x: 'Áfengi og phenibut bæla bæði heilann. Fíkn í phenibut hefur sést samhliða áfengisneyslu.', r: ['phenahuja'] } },
]
const langt: Ahrif[] = [
  { id: 'thol', n: 'Þol', p: HOFUD, hl: 90, lif: ['heili'], m: 'Þarf sífellt meira', med: { h: 'Hjálpar fyrst, svo ekki', x: 'Í fyrstu getur fólki fundist efnið hjálpa. Svo myndast þol og fólk tekur sífellt meira.', r: ['phenfikn'] } },
  { id: 'frahvorf', n: 'Fráhvörf', p: MINNI, hl: -90, lif: ['heili'], m: 'Kvíði, órói, svefnleysi', med: { h: 'Fráhvörfin koma hratt', x: 'Fráhvörf geta byrjað 3 til 4 tímum eftir síðasta skammt. Þau geta orðið jafn slæm og fráhvörf af öðrum róandi efnum, með óráði. Það tók níu vikur að trappa einn sjúkling niður með baklófeni.', r: ['phenfikn', 'phenmartin'] } },
]
const brad: Ahrif[] = [
  { id: 'krampi', n: 'Krampar', p: MINNI, hl: -90, lif: ['heili'], sv: 'flogur', m: 'Krampi eftir að notkun er hætt', med: { h: 'Fráhvörf sem þarf að meðhöndla', x: 'Krampar hafa komið í fráhvörfum af phenibut. Sá sem hefur notað það daglega ætti ekki að hætta snögglega án læknishjálpar.', r: ['phenpatt'] } },
  { id: 'orad', n: 'Óráð', p: HOFUD, hl: 90, lif: ['heili'], m: 'Ruglaður, æstur eða sér ofsjónir', med: { h: 'Hringdu í 112', x: 'Bæði eitrun og fráhvörf geta valdið óráði, hröðum hjartslætti og háum blóðþrýstingi. Segðu frá phenibut svo rétt meðferð fáist.', r: ['phenmartin', 'phenpatt'] } },
  { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hraður púls í fráhvörfum', med: { h: 'Allt snýst við', x: 'Í fráhvörfum hækka púls og blóðþrýstingur og öndun verður hröð.', r: ['phenpatt'] } },
]
const vara: Vara = {
  id: 'phenibut', n: 'Phenibut', ferd, ahrif, langt, brad, tolur: [],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', lykill: [['#d8a86a', 'Baklófen']], smatt: 'Raunveruleg bygging af utanfrumuhluta GABA-B-viðtakans úr mönnum með baklófeni. Engin mæld bygging er til með phenibut, en það er baklófen án klórs.', st: [
      { n: AN, h: 'Bremsa heilans', x: 'GABA sest á þennan viðtaka og fruman róast.', b: '234', r: ['bphengf'] },
      { n: VIMA, h: 'Phenibut sest á sama stað', x: 'Phenibut kveikir á GABA-B-viðtakanum eins og baklófen. Það virðist líka hafa áhrif á sömu kalsíumgöng og gabapentín.', r: ['bphengf', 'phenmartin'] }] },
    { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' },
  ],
}

export const phenibut: Efni = {
  id: 'phenibut', n: 'Phenibut', virkt: 'Phenibut', flokkur: 'roandi', lina: 'GABA-líki selt sem fæðubót', leit: 'fenibút fenibut noofen anvifen nootropic heilabætir', litur: '#d8a86a', stadir: [AN, VIMA, LANGT], vorur: [vara],
  mark: { skra: 'baklofen', teg: 'kyrr', skali: 1, y: 0, litir: ['#d8a86a', '#6a4422', '#f4dcbc'], n: ['GABA-B-viðtaki', [0.9, 1.4, 0.4], 60], inn: ['#d8a86a', 'Baklófen'], lyf: ['Baklófen, ekki phenibut', 60] },
  spurn: [
    { q: 'Hvaða lyfi líkist phenibut mest?', o: ['Baklófeni', 'Morfíni', 'Koffíni', 'Parasetamóli'], x: 'Bæði eru GABA með fenýlhring og kveikja á GABA-B-viðtakanum.', r: ['bphengf'] },
    { q: 'Hvenær geta fráhvörf af phenibut byrjað?', o: ['3 til 4 tímum eftir síðasta skammt', 'Eftir mánuð', 'Eftir eitt ár', 'Aldrei'], x: 'Fráhvörfin koma hratt og geta orðið slæm.', r: ['phenfikn'] },
    { q: 'Hvers vegna ætti sá sem notar phenibut daglega ekki að hætta snögglega?', o: ['Fráhvörfin geta valdið óráði og krömpum', 'Blóðsykurinn hrynur', 'Lifrin hættir að starfa', 'Ekkert gerist'], x: 'Bremsur heilans hafa lagað sig að efninu.', r: ['phenpatt', 'phenmartin'] },
  ],
}
