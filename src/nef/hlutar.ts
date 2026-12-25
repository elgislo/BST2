/** Hlutar sneiðarinnar. p er [z, y, x] í mm í hnitum höfuðsins og hl segir hvorum megin nafnið er. */
export interface Hlutinn { id: string; n: string; l: string; x: string; b: string; p: [number, number, number]; hl: -1 | 1 }
export const HLUTAR: Hlutinn[] = [
  { id: 'ennishola', n: 'Ennishola', l: 'Sinus frontalis', x: 'Loftfyllt hol í enninu, fóðrað slímhúð. Úr því rennur niður í ganginn undir miðju nefskelinni.', b: 'Gr 1074', p: [87, 33, -4], hl: -1 },
  { id: 'nefbein', n: 'Nefbein', l: 'Os nasale', x: 'Tvö lítil bein mynda nefrótina. Neðan við þau er nefið úr brjóski og þess vegna geturðu sveigt nefbroddinn.', b: 'Gr 1073, 1074', p: [97, 9, -1], hl: -1 },
  { id: 'ondyri', n: 'Nös', l: 'Vestibulum nasi', x: 'Fremsti hlutinn er klæddur húð með hárum. Hárin grípa stærstu agnirnar áður en þær komast lengra.', b: 'Gr 1071; Gu 474', p: [110, -27, -8], hl: -1 },
  { id: 'nedri', n: 'Neðsta nefskel', l: 'Concha nasalis inferior', x: 'Stærsta skelin og sérstakt bein. Slímhúðin á henni er full af æðum sem geta þanist út, og þá stíflast nefið.', b: 'Gr 1072, 1082', p: [78, -16, -5], hl: -1 },
  { id: 'gombein', n: 'Harði gómur', l: 'Palatum durum', x: 'Gólfið í nefinu er þakið í munninum. Beinplatan er aðeins fáeinir millimetrar á þykkt.', b: 'Gr 1077, 1105', p: [70, -31, 0], hl: -1 },
  { id: 'klumba', n: 'Lyktarklumba', l: 'Bulbus olfactorius', x: 'Fyrsti viðkomustaður lyktarinnar í heilanum. Hún liggur á beininu beint fyrir ofan nefið.', b: 'Gu 650', p: [66, 17.2, -1], hl: -1 },
  { id: 'lykt', n: 'Lyktarsvæði', l: 'Regio olfactoria', x: 'Efst í nefholinu er blettur með um 100 milljón lyktarnemum. Hann er um 2,4 fersentimetrar hvorum megin.', b: 'Gu 648; Gr 1071', p: [66, 8.6, -5], hl: 1 },
  { id: 'heiladingull', n: 'Heiladingull', l: 'Hypophysis', x: 'Hann situr í dæld ofan á holinu í fleygbeininu. Skurðlæknar komast að honum í gegnum nefið.', b: 'Gr 1076', p: [22.6, 17.6, 0], hl: 1 },
  { id: 'fleyghola', n: 'Sphenoidal sinus', l: 'Sinus sphenoidalis', x: 'Hol inni í fleygbeininu, aftast og efst. Þakið er þunnt og heiladingullinn liggur ofan á því.', b: 'Gr 1076', p: [31, 7, -4], hl: 1 },
  { id: 'efri', n: 'Efsta nefskel', l: 'Concha nasalis superior', x: 'Minnsta skelin. Hún er hluti af ethmoid-beininu og situr aftarlega og ofarlega.', b: 'Gr 1072, 1078', p: [52, 5.4, -4], hl: 1 },
  { id: 'mid', n: 'Miðja nefskelin', l: 'Concha nasalis media', x: 'Undir henni opnast ennisholan, kinnholan og fremri ethmoidal cells. Hún er líka hluti af ethmoid-beininu.', b: 'Gr 1072, 1078, 1079', p: [58, -5, -4], hl: 1 },
  { id: 'taragangur', n: 'Op táraganganna', l: 'Ductus nasolacrimalis', x: 'Tárin renna úr auganu og hingað, fremst undir neðstu skelina. Þess vegna rennur úr nefinu þegar þú grætur.', b: 'Gr 1078', p: [84, -20.5, -9], hl: -1 },
  { id: 'kok', n: 'Nefkok', l: 'Nasopharynx', x: 'Hér mætast nefholin tvö og loftið beygir niður. Opið í hliðarveggnum liggur upp í miðeyrað.', b: 'Gr 1046, 1081', p: [27, -20, -6], hl: 1 },
]
