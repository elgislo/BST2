import type { Spurn } from '../svid/Prof'
import type { Efni, EnsimId } from './EnsimSenur'

export const SPURN: (Spurn & { e: EnsimId; f: Efni })[] = [
  { q: 'Hvaða ensím byrjar að melta prótein í maganum?', e: 'pepsin', f: 'protein', o: ['Pepsín', 'Trypsín', 'Amýlasi', 'Lípasi'], x: 'Pepsín vatnsrýfur peptíðtengi í súrum maga (pH 2–3) og brýtur m.a. niður kollagen í kjöti.', b: 'Gu 791' },
  { q: 'Hvað breytir pepsínógeni í virkt pepsín?', e: 'pepsin', f: 'protein', o: ['Saltsýra', 'Gall', 'Bíkarbónat', 'Trypsín'], x: 'Höfuðfrumur losa óvirkt pepsínógen sem klofnar samstundis í pepsín við snertingu við saltsýru úr veggfrumum.', b: 'Gu 777, 778' },
  { q: 'Hvaða ensím tekur fitusýrur af þríglýseríði í smáþörmum?', e: 'lipasi', f: 'fita', o: ['Brislípasi', 'Laktasi', 'Pepsín', 'Maltasi'], x: 'Gallsölt og lesitín sundra fitunni fyrst í smáa dropa svo brislípasi geti klofið hana í fitusýrur og einglýseríð.', b: 'Gu 781, 792' },
  { q: 'Hvað vantar í laktósaóþoli?', e: 'trypsin', f: 'mjolk', o: ['Laktasa', 'Lípasa', 'Súkrasa', 'Gall'], x: 'Laktasi á örtotum smáþarma klýfur laktósa í glúkósa og galaktósa; án hans gerja ristilbakteríur sykurinn.', b: 'Gu 790, 804; 473' },
  { q: 'Af hverju stöðvast pepsín í smáþörmum?', e: 'pepsin', f: 'protein', o: ['Brissafinn er basískur', 'Það klárast', 'Gall klýfur það', 'Hitinn er of hár'], x: 'Natríumbíkarbónat í brissafa lyftir pH upp í um 8,0 og pepsín óvirkjast yfir pH 5.', b: 'Gu 778, 782, 783' },
  { q: 'Hvað gerist þegar ensím eðlissviptist?', e: 'amylasi', f: 'sterkja', o: ['Það missir lögun sína og virkni', 'Það virkar hraðar', 'Það breytist í hvarfefni', 'Það skiptir um hvarfefni'], x: 'Próteinkeðjan raknar upp við rangan hita eða sýrustig svo hvarfstöðin eyðileggst.', b: 'Al 127' },
  { q: 'Hvaða ensím breytir maltósa í glúkósa?', e: 'amylasi', f: 'sterkja', o: ['Maltasi', 'Súkrasi', 'Amýlasi', 'Pepsín'], x: 'Maltasi á örtotum smáþarmafrumna klýfur maltósa í tvær glúkósasameindir.', b: 'Gu 790' },
  { q: 'Hvað gerir gall við fitu?', e: 'lipasi', f: 'fita', o: ['Dreifir henni í örsmáa dropa', 'Klýfur hana í fitusýrur', 'Flytur hana í blóðið', 'Breytir henni í sykur'], x: 'Gallsölt og lesitín minnka yfirborðsspennu og auka yfirborð fitunnar allt að þúsundfalt; gall er ekki ensím.', b: 'Gu 783, 792' },
]
