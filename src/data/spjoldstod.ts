import type { Spjald } from './prof'

const s = (efni: string, bls: string, sp: string, svar: string): Spjald => ({ efni, sp, svar, bls })
const B = 'Bein og liðir', V = 'Vöðvar og sinar'
/** Spjöld úr stoðkerfinu, samin fyrir þessa síðu. */
export const SPJOLD_STOD: Spjald[] = [
  s(B, 'Gu 900; Gr 18', 'Tíu ára barn brotnar þvert í gegnum vaxtarplötu. Hvers vegna þarf að fylgjast með beininu næstu árin?', 'Beinið lengist aðeins í vaxtarplötunum. Ef platan skemmist getur vöxturinn stöðvast þar og beinið orðið styttra eða skakkt.'),
  s(B, 'Gu 82, 960', 'Sjúklingur liggur hreyfingarlaus í rúmi í tvo mánuði. Hvað verður um bein og vöðva og hvers vegna?', 'Hvort tveggja rýrnar. Beini er eytt hraðar en það er byggt þegar álagið vantar. Vöðvinn brýtur niður meira prótein en hann myndar.'),
  s(B, 'Gu 963, 965, 967, 968', 'Æxli í kalkkirtli losar of mikið af PTH. Hvað verður um blóðkalkið og beinin?', 'Blóðkalkið hækkar en beinin veikjast. PTH fjölgar beinbrjótum í gegnum beinmyndunarfrumurnar og þeir leysa upp bein hraðar en nýtt myndast.'),
  s(B, 'Gu 959; Ro 768, 769', 'Kona borðar nóg af kalki en tapar samt beini eftir tíðahvörf. Hvernig getur það verið?', 'Vandinn er hraðinn á niðurbrotinu. Án estrógens er minna af OPG og meira af RANKL nær til forvera beinbrjótanna. Kalkið í matnum breytir ekki þeim boðum.'),
  s(B, 'Ro 299–301, 768, 769', 'Beinþynning og beinmeyra gera beinin veik. Hvernig sérðu muninn á beinsýni?', 'Í beinþynningu er of lítið bein en það er rétt kalkað. Í beinmeyru er nóg af grunni en þykkt lag af honum er ókalkað.'),
  s(B, '88, 160; Ro 772, 773', 'Hvers vegna grær brotið bein vel en rifið liðbrjósk illa?', 'Bein er fullt af æðum. Blóðkökkur myndast strax við brotið og frumur streyma að. Í liðbrjóski eru engar æðar og fáar frumur komast að skemmdinni.'),
  s(B, 'Gr 558–560, 707, 712', 'Öxl og mjöðm eru báðar kúluliðir. Hvað fær öxlin sem mjöðmin fær ekki og hvað kostar það?', 'Öxlin er með grunna skál og hreyfist því miklu meira. Hún treystir á vöðva til að halda kúlunni og fer þess vegna oftar úr lið.'),
  s(B, 'Ro 782–785', 'Tveir sjúklingar eru með auma og stirða fingur. Hvernig hjálpar staðsetningin þér að greina slitgigt frá iktsýki?', 'Slitgigt í höndum leggst oft á ystu liðina og er ekki endilega eins báðum megin. Iktsýki leggst á hnúa og miðliði, oftast á báðum höndum í einu.'),
  s(V, 'Gu 85–88', 'Rektu boðin frá taugaenda þar til vöðvinn togar.', 'Asetýlkólín losnar og binst viðtökum á vöðvanum. Boðspenna fer eftir himnunni og niður T-píplur. Ca²⁺ streymir úr frymisnetinu, binst trópóníni og mýósínið nær taki á aktíni.'),
  s(V, 'Gu 85–87', 'Kúrare, bótúlíneitur og vöðvaslensfár gera öll vöðva máttlausa. Hvar bilar boðið í hverju þeirra?', 'Bótúlíneitur stöðvar losun asetýlkólíns í taugaendanum. Kúrare sest í viðtakana á vöðvanum. Í vöðvaslensfári hafa mótefni fækkað viðtökunum.'),
  s(V, 'Gu 82', 'Líkstirðnun kemur og hverfur svo aftur eftir um það bil sólarhring. Hvers vegna?', 'ATP klárast og mýósínhausarnir festast við aktínið. Seinna brotna próteinin í vöðvanum sjálf niður og þá losnar takið.'),
  s(V, 'Gu 81; TG 165, 166', 'Hvers vegna er léttara að bera kassa þétt upp við líkamann en með útrétta handleggi?', 'Þá er stutt frá kassanum að hryggnum. Bakvöðvarnir toga alltaf í stuttan arm og þurfa því miklu minna afl þegar armur kassans styttist líka.'),
  s(V, 'TG 145, 159', 'Sjúklingur á að ganga á tám og svo á hælum. Hvaða vöðva og taugar ertu að prófa?', 'Á tám vinnur kálfinn sem sköflungstaugin stjórnar. Á hælum vinna vöðvarnir framan á leggnum sem dálkstaugin stjórnar.'),
  s(V, 'TG 117, 123', 'Maður getur ekki rétt úr einum fingri. Hvernig finnurðu hvort sin eða taug bilaði?', 'Slitin sin stöðvar aðeins þann fingur. Ef geislabeinstaugin er sködduð missa úlnliðurinn og hinir fingurnir líka afl.'),
  s(V, 'Ro 800–803', 'Drengur með Duchenne og kona með vöðvaslensfár eru bæði máttlaus. Hvernig ólíkt hegðar máttleysið sér?', 'Í Duchenne versnar það jafnt og þétt á mörgum árum því vöðvinn eyðist. Í vöðvaslensfári sveiflast það innan dags, versnar við notkun og lagast við hvíld.'),
  s(V, 'Gu 1033, 1036', 'Hvers vegna getur spretthlaupari ekki haldið hámarkshraða í eina mínútu?', 'Kreatínfosfatið klárast á 8 til 10 sekúndum og næsta leið, sykur án súrefnis, gefur ATP hægar. Hröðu þræðirnir þreytast líka fljótt.'),
]
