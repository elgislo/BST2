/** Tíanepín utan læknismeðferðar. Engir skammtar og engar notkunaraðferðir. */
import { hjarta, munnur, SMA, THVAG, type Ahrif, type Stod } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni, type Vara } from '../gerd'

type P3 = [number, number, number]
const HOFUD: P3 = [0.1, 7.5, 0.4]

const ferd: Stod[] = [
  munnur('Selt sem fæðubótarefni', 'Tíanepín er þunglyndislyf í sumum löndum. Annars staðar hefur það verið selt á netinu og í búðum sem fæðubótarefni, án eftirlits.', ['tiankerf']),
  { id: 'tharmar', n: 'Smáþarmar', h: 'Út í blóðið', x: 'Efnið fer úr meltingarveginum út í blóðið.', b: '470', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
  { ...hjarta(), x: 'Efnið berst með blóðinu í öll líffæri.' },
  { id: 'heili', n: 'Heili', h: 'Þunglyndislyf sem er ópíóíði', x: 'Í þrjá áratugi var ekki vitað hvernig tíanepín virkar. Svo kom í ljós að það kveikir á μ-ópíóíðviðtakanum, sama viðtaka og morfín.', b: '245', r: ['tianmor'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  { id: 'lifur', n: 'Lifur', h: 'Niðurbrotsefnið virkar líka', x: 'Helsta niðurbrotsefnið endist lengur en tíanepín sjálft og virkar á sama hátt á μ-viðtakann.', b: '488', r: ['tianmus'], vegur: 'lifurslag', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  { id: 'nyru', n: 'Út aftur', h: 'Út með þvagi', x: 'Leifarnar fara að lokum út með þvagi.', b: '470, 505', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
]
const ahrif: Ahrif[] = [
  { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vellíðan og ró', an: { h: 'Endorfín stillir líðanina', x: 'Líkaminn býr til eigin efni sem setjast á ópíóíðviðtaka og draga úr sársauka.', b: '235' }, med: { h: 'Víma eins og af ópíóíðum', x: 'Í músum þurfti μ-viðtakann bæði fyrir verkjastillingu og umbun af tíanepíni. Fólk sem misnotar það lýsir vímu líkri þeirri af ópíóíðum.', r: ['tianmus', 'tiankerf'] } },
  { id: 'verkir', n: 'Verkir', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Minni verkir', med: { h: 'Verkjastillandi', x: 'Tíanepín dró úr verkjum í músum, en ekki í músum sem vantaði μ-viðtakann.', r: ['tianmus'] } },
]
const langt: Ahrif[] = [
  { id: 'thol', n: 'Þol', p: HOFUD, hl: 90, lif: ['heili'], m: 'Þarf sífellt meira', med: { h: 'Magnið eykst', x: 'Í yfirliti yfir 52 tilfelli misnotkunar jókst magnið hjá mörgum og notkunin varð að vana hjá meira en helmingi.', r: ['tiankerf'] } },
  { id: 'frahvorf', n: 'Fráhvörf', p: [-0.27, 6.95, 0.3], hl: -90, lif: ['heili'], m: 'Fráhvörf eins og af ópíóíðum', med: { h: 'Fráhvörf hjá mörgum', x: 'Fráhvörf komu fram í um 4 af hverjum 10 tilfellum. Sum voru meðhöndluð með búprenorfíni, lyfi við ópíóíðafíkn. Í músum sáust hvorki þol né fráhvörf, svo dýrin segja ekki alla söguna.', r: ['tiankerf', 'tianmus'] } },
]
const brad: Ahrif[] = [
  { id: 'ondun', n: 'Öndun', p: [-0.7, 4.3, 0.5], hl: -90, lif: ['lungu'], m: 'Andar hægt eða ekki', med: { h: 'Ofskömmtun eins og af ópíóíðum', x: 'Ofskömmtun var í um þriðjungi tilfellanna, oft með áfengi eða róandi töflum. Hringdu í 112, leggðu manneskjuna á hliðina og fylgstu með önduninni.', b: '446, 447', r: ['tiankerf'] } },
  { id: 'da', n: 'Meðvitundarleysi', p: HOFUD, hl: 90, lif: ['heili'], m: 'Vaknar ekki', med: { h: 'Naloxón getur hjálpað', x: 'Tíanepín virkar á sama viðtaka og morfín, svo naloxón getur ýtt því burt. Í yfirlitinu dró naloxón úr einkennum í 9 af 52 tilfellum. Það þarf samt alltaf að hringja í 112.', r: ['tiankerf', 'tianmor'] } },
]
const vara: Vara = {
  id: 'tianepin', n: 'Tíanepín', ferd, ahrif, langt, brad, tolur: [],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', lykill: [['#ffc23d', 'Tíanepín'], ['#ffe27a', 'cAMP']], smatt: 'Raunveruleg bygging μ-ópíóíðviðtaka úr mönnum með morfíni og G-próteini, skorin í tvennt. Engin mæld bygging er til með tíanepíni í viðtakanum, svo myndin sýnir morfín.', st: [
      { n: AN, h: 'Viðtaki fyrir endorfín', x: 'Endorfín setjast á þennan viðtaka og draga úr sársauka.', b: '235' },
      { n: VIMA, h: 'Fullur örvi á μ-viðtakann', x: 'Í frumutilraunum kveikti tíanepín að fullu á μ-viðtakanum og minna cAMP myndaðist. Það kveikti líka á δ-viðtakanum en aðeins við mun meira magn. Á κ-viðtakann hafði það engin áhrif.', r: ['tianmor'] }] },
    { t: 'Líkaminn', g: 'likami' }, { t: 'Bráð hætta', g: 'brad' },
  ],
}

export const tianepin: Efni = {
  id: 'tianepin', n: 'Tíanepín', virkt: 'Tíanepín', flokkur: 'opioidar', lina: 'Þunglyndislyf selt sem fæðubót', leit: 'tianeptine stablon gas station heroin zaza tianaa', litur: '#e0a85a', stadir: [AN, VIMA, LANGT], vorur: [vara],
  mark: { skra: 'morfin', teg: 'orvi', deyfir: true, skali: 0.72, y: 0.8, himna: 1.6, litir: ['#d8a86a', '#6a4422', '#f4dcbc'], n: ['μ-viðtaki', [1.1, 1.3, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Morfín, ekki tíanepín', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  spurn: [
    { q: 'Á hvaða viðtaka verkar tíanepín?', o: ['μ-ópíóíðviðtakann', 'GABA-A', 'Nikótínviðtaka', 'CB1'], x: 'Það kveikir á sama viðtaka og morfín.', r: ['tianmor'] },
    { q: 'Hvers vegna getur naloxón hjálpað við ofskömmtun af tíanepíni?', o: ['Tíanepín virkar á μ-viðtakann sem naloxón lokar', 'Naloxón brýtur tíanepín niður', 'Naloxón eykur útskilnað um nýrun', 'Það getur það ekki'], x: 'Naloxón ýtir efninu úr viðtakanum.', r: ['tianmor', 'tiankerf'] },
    { q: 'Hvað gerir ofskömmtun af tíanepíni hættulegri?', o: ['Áfengi eða róandi töflur', 'Kaffi', 'Matur', 'Vatn'], x: 'Efnin bæla öndunina saman.', r: ['tiankerf'] },
  ],
}
