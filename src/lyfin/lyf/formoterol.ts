import { hjarta, HJ, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const formoterol: Lyfjagogn = {
  id: 'formoterol', n: 'Formóteról', efni: 'Formóteról', serheiti: ['Oxis', 'Symbicort'], flokkur: 'ondun', lina: 'Astmi og langvinn lungnateppa', litur: '#5fc8f0',
  systur: [['Salmeteról', 'Vílanteról'], 'RD 199', ['vilsummit']],
  ferd: [
    { id: 'lungu', n: 'Lungu', h: 'Andað beint á staðinn', x: 'Lyfið fer með loftinu niður í berkjurnar. Í astma er það gefið með barkstera í sama innöndunartæki.', b: '435; GG 1038', vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['barki', 'lungu'] },
    { id: 'himna', n: 'Frumuhimnan', h: 'Lyfið geymist í himnunni', x: 'Formóteról er fituleysanlegt og smýgur inn í himnu vöðvafrumunnar. Þaðan seytlar það hægt að viðtakanum. Þess vegna varir verkunin í um 12 tíma en ekki 3 til 6 eins og hjá salbútamóli.', b: 'GG 293, 1036', vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Hluti er gleyptur', x: 'Það sem lendir í hálsinum fer sömu leið og matur.', r: ['lipworth'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Hluti lyfsins fer úr lungunum út í blóðið.', ['lipworth']),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið kveikir fullt á viðtakanum', x: 'Formóteról sest í sama sæti og adrenalín og kveikir á G-próteininu Gs. Þá verður til cAMP og vöðvinn slakar á. Það er nær fullur örvi og virkar á fáeinum mínútum.', b: 'GG 293, 1036, 1038', r: ['forbygg'], an: ['Beta-2-viðtakinn bíður', 'Hann situr í himnu vöðvafrumna í berklingunum. Adrenalín kveikir á honum og þá víkka öndunarvegirnir.', '272'], lykill: [['#ffe27a', 'cAMP'], ['#f0a94e', 'G-prótein']], smatt: [['Raunveruleg bygging beta-2-viðtaka úr mönnum með formóteróli og Gs-próteini.', ['forbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'formoterol', teg: 'orvi', skali: 0.86, y: 0.9, himna: 1.5, litir: ['#6fa8d8', '#2f5a8a', '#b8dcf5'], n: ['Beta-2-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Formóteról', 130], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu' },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Berkjur víkka í 12 tíma', an: { h: 'Þröngir loftvegir', x: 'Í astma og lungnateppu herpist slétti vöðvinn í berklingunum.', b: '435' }, med: { h: 'Opið í hálfan sólarhring', x: 'Lyfið ver líka gegn þrengingu jafn lengi. Það hjálpar til dæmis í astma sem versnar á nóttunni.', b: 'GG 293, 1038' } },
    { id: 'bolga', n: 'Bólgan', p: [-0.6, 3.5, 0.8], hl: -90, m: 'Læknar ekki bólguna', med: { h: 'Þess vegna með barkstera', x: 'Lyfið slakar á vöðvanum en hefur ekki áhrif á bólguna sem liggur að baki astma. Í astma er það því alltaf gefið með barkstera til innöndunar.', b: 'GG 1038' } },
    { id: 'thol', n: 'Þol', p: [0.95, 3.9, 0.4], hl: 80, m: 'Áhrifin dvína lítillega', med: { h: 'Viðtakarnir venjast', x: 'Við stöðuga notkun minnkar verndin örlítið. Það virðist ekki versna með tímanum.', b: 'GG 1038' } },
  ],
  auka: [
    { id: 'hjarta', n: 'Hraður hjartsláttur', p: HJ, h: 'Hjartað er líka með beta-viðtaka', x: 'Það sem fer út í blóðið getur hraðað hjartslættinum.', b: '272; GG 294', r: ['fowler'] },
    { id: 'skjalfti', n: 'Skjálfti', p: [2.85, -1.3, 0.5], h: 'Vöðvarnir fá líka boð', x: 'Í beinagrindarvöðvum eru beta-2-viðtakar eins og í berkjunum.', b: 'GG 294', r: ['fowler'] },
  ],
  spurn: [
    { q: 'Af hverju verkar formóteról lengur en salbútamól?', o: ['Það geymist í frumuhimnunni og seytlar að viðtakanum', 'Það brotnar ekki niður í lifur', 'Það sest á annan viðtaka', 'Það er gefið í æð'], x: 'Lyfið er fituleysanlegt og situr í himnunni.', b: 'GG 293, 1036' },
    { q: 'Af hverju er formóteról gefið með barkstera í astma?', o: ['Það læknar ekki bólguna', 'Barksterinn eykur frásog', 'Það virkar ekki eitt og sér á vöðvann', 'Barksterinn ver hjartað'], x: 'Barksterinn tekur á bólgunni sem býr að baki.', b: 'GG 1038' },
  ],
}
