import type { Spurn } from '../svid/Prof'
import type { Efni, EnsimId } from './EnsimSenur'

export const SPURN: (Spurn & { e: EnsimId; f: Efni })[] = [
  { q: 'Hvaða ensím byrjar að melta prótein í maganum?', e: 'pepsin', f: 'protein', o: ['Pepsín', 'Trypsín', 'Amýlasi', 'Lípasi'], x: 'Pepsín rýfur peptíðtengi í súrum maga.', b: '467' },
  { q: 'Hvað hjálpar til við að breyta pepsínógeni í pepsín?', e: 'pepsin', f: 'protein', o: ['Saltsýra', 'Gall', 'Bíkarbónat', 'Trypsín'], x: 'Höfuðfrumur losa óvirkt pepsínógen. Saltsýra úr veggfrumum hjálpar til við að virkja það.', b: '464, 467' },
  { q: 'Hvaða ensím tekur fitusýrur af þríglýseríði í smáþörmum?', e: 'lipasi', f: 'fita', o: ['Brislípasi', 'Laktasi', 'Pepsín', 'Maltasi'], x: 'Gallsölt sundra fitunni fyrst í smáa dropa svo lípasinn komist að.', b: '469, 473, 474' },
  { q: 'Hvað vantar í laktósaóþoli?', e: 'trypsin', f: 'mjolk', o: ['Laktasa', 'Lípasa', 'Súkrasa', 'Gall'], x: 'Úr laktósa verða glúkósi og galaktósi þegar laktasi er til staðar. Án hans gerja bakteríur ristilsins sykurinn.', b: '473' },
  { q: 'Af hverju stöðvast pepsín í smáþörmum?', e: 'pepsin', f: 'protein', o: ['Brissafinn er basískur', 'Það klárast', 'Gall klýfur það', 'Hitinn er of hár'], x: 'Bíkarbónat gefur brissafa pH 7,1 til 8,2. Það stöðvar pepsín.', b: '467' },
  { q: 'Hvað gerist þegar ensím eðlissviptist?', e: 'amylasi', f: 'sterkja', o: ['Það missir lögun sína og virkni', 'Það virkar hraðar', 'Það breytist í hvarfefni', 'Það skiptir um hvarfefni'], x: 'Mikil breyting á hita, pH eða jónastyrk getur rakið próteinið upp.', b: '34' },
  { q: 'Hvaða ensím breytir maltósa í glúkósa?', e: 'amylasi', f: 'sterkja', o: ['Maltasi', 'Súkrasi', 'Amýlasi', 'Pepsín'], x: 'Ensímið situr á frásogsfrumum smáþarma. Úr hverjum maltósa koma tveir glúkósar.', b: '473' },
  { q: 'Hvað gerir gall við fitu?', e: 'lipasi', f: 'fita', o: ['Dreifir henni í örsmáa dropa', 'Klýfur hana í fitusýrur', 'Flytur hana í blóðið', 'Breytir henni í sykur'], x: 'Droparnir hafa stórt yfirborð svo brislípasi vinnur hratt. Gall er ekki ensím.', b: '469' },
]
