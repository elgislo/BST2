import { hjarta, HJ, SMA } from '../gogn'
import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const salbutamol: Lyfjagogn = {
  id: 'salbutamol', n: 'Salbútamól', efni: 'Salbútamól', serheiti: ['Ventolin'], flokkur: 'ondun', lina: 'Astmi', litur: '#5ff0e0',
  systur: [['Terbútalín'], 'RD 199'],
  ferd: [
    { id: 'lungu', n: 'Lungu', h: 'Andað beint á staðinn', x: 'Lyfið fer með loftinu niður barkann og út í berkjurnar. Aðeins 10 til 20% af skammtinum komast alla leið. Mest af hinu lendir í hálsinum.', b: '435', r: ['lipworth'], vegur: 'loft', fra: 'virkt', til: 'virkt', lif: ['barki', 'lungu'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Hitt er gleypt', x: 'Um 60 til 80% lenda í hálsinum og eru gleypt. Sá hluti fer sömu leið og matur.', r: ['lipworth'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Sá hluti gerir lítið', x: 'Þarmaveggurinn og lifrin breyta gleypta lyfinu í óvirkt efni. Áhrifin koma því að mestu frá því sem fór í lungun.', b: '396', r: ['lipworth'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.75, lif: ['lifur'] },
    { ...hjarta(' Það sem kemst úr lungum í blóð getur valdið skjálfta í höndum.', ['fowler']), h: 'Dálítið fer í blóðið' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið kveikir á viðtakanum', x: 'Salbútamól sest í sama sæti og adrenalín. Viðtakinn breytir um lögun og kveikir á G-próteini inni í frumunni. Þá verður til boðefnið cAMP.', r: ['yang21', 'amrani'], an: ['Beta-2-viðtakinn bíður', 'Hann situr í himnu vöðvafrumna í berklingum. Adrenalín og noradrenalín kveikja á slíkum viðtökum og þá víkka öndunarvegirnir.', '272'], lykill: [['#ffe27a', 'cAMP'], ['#f0a94e', 'G-prótein']], smatt: 'Raunveruleg bygging viðtakans með salbútamóli, skorin í tvennt. Hreyfing G-próteinsins er einfölduð.' },
    { t: 'Berklingurinn', g: 'vefur', sena: 'Astmi', horn: { fra: [1.4, 1.6, 14], a: [0.1, 0.55, 0] }, ked: 'astmi', h: 'Loftið kemst aftur í gegn', x: 'Innöndun víkkar berkjurnar í nokkra tíma. Lyfið slakar á vöðvanum en læknar ekki bólguna sem býr að baki.', r: ['amrani', 'quebe'], an: ['Astmakast', 'Berklingar eru ekki með brjósk sem heldur þeim opnum. Þegar vöðvinn herpist getur loftvegurinn nær lokast.', '435'], smatt: 'Vídd berklingsins er einfölduð.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { astmi: [['Vöðvinn kringum berklinginn herpist.', 'Loftvegurinn þrengist.', 'Loftið blístrar og erfitt er að anda frá sér.'], ['Lyfið kveikir á beta-2-viðtökum á vöðvanum.', 'cAMP hækkar í vöðvafrumunum.', 'Vöðvinn slakar á.', 'Loftvegurinn víkkar.']] },
  mark: { skra: 'salbutamol', teg: 'orvi', skali: 0.86, y: 1.35, himna: 1.5, litir: ['#6fa8d8', '#2f5a8a', '#b8dcf5'], n: ['Beta-2-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Salbútamól', 130], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu' },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Berkjur víkka', an: { h: 'Þröngir loftvegir', x: 'Í astma herpist slétti vöðvinn í berklingunum og þeir þrengjast.', b: '435' }, med: { h: 'Auðveldara að anda', x: 'Vöðvinn slakar á og loftvegirnir víkka.', b: '272', r: ['amrani'] } },
    { id: 'hendur', n: 'Hendur', p: [2.9, -1.3, 0.5], hl: 40, sv: 'blettur', d: 12, m: 'Skjálfti', med: { h: 'Af hverju skjálfa hendurnar?', x: 'Í beinagrindarvöðvum eru líka beta-2-viðtakar. Því meira sem fer í blóðið, því meiri verður skjálftinn.', r: ['fowler'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Púls getur hækkað', an: { h: 'Venjulegur hjartsláttur', x: 'Driftaugar losa noradrenalín. Það sest á beta-viðtaka og lætur hjartað slá hraðar og fastar.', b: '272' }, med: { h: 'Hjartað getur slegið hraðar', x: 'Lyfið nær til viðtaka í hjartanu. Æðar víkka líka og þá bætir hjartað við sig.', r: ['fowler'] } },
    { id: 'kalium', n: 'Kalíum', p: [-0.85, -1.9, 0.35], hl: -80, sv: 'blettur', d: 10, m: 'Kalíum í blóði lækkar', med: { h: 'Kalíum fer inn í vöðvana', x: 'Beta-2-viðtakar í vöðvum láta frumurnar taka upp meira kalíum. Þá lækkar það í blóðinu. Þetta sést helst við stóra skammta.', r: ['fowler'] } },
  ],
  auka: [
    { id: 'hjarta', n: 'Hraður hjartsláttur', p: [0.25, 3.8, 0.9], lyf: 16, hopur: '58 rannsóknir með 12.961 manns á öllum formum lyfsins, líka í æð. Tölurnar eru því hærri en af innúða.', rh: ['ma23'], h: 'Hjartað er líka með beta-viðtaka', x: 'Lyfið er ætlað berkjunum en hluti þess fer í blóðið og nær til hjartans. Í rannsókn á innöndunarlyfi fengu 1% eða færri einkenni af þessu tagi, bæði á lyfi og lyfleysu.', b: '272', r: ['fowler', 'raphael'] },
    { id: 'skjalfti', n: 'Skjálfti', p: [2.85, -1.3, 0.5], lyf: 9, hopur: '58 rannsóknir með 12.961 manns á öllum formum lyfsins, líka í æð.', rh: ['ma23'], h: 'Vöðvarnir fá líka boð', x: 'Í beinagrindarvöðvum eru beta-2-viðtakar eins og í berkjunum. Því meira sem fer í blóðið, því meiri verður skjálftinn.', r: ['fowler'], yfir: 'Já, hann hverfur yfirleitt þegar lyfið er ekki lengur tekið.', ry: ['ma23'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 6, lyf: 4, hopur: '654 með astma á innöndunarlyfi, í 12 vikur.', rh: ['raphael'], h: 'Ekki algengari en á lyfleysu', x: 'Höfuðverkur var einn algengasti kvillinn í rannsókninni. Hann var samt aðeins fátíðari hjá þeim sem fengu lyfið.', r: ['raphael'] },
    { id: 'kalium', n: 'Lágt kalíum', kort: 'kalium', alv: true },
  ],
  spurn: [
    { q: 'Á hvaða viðtaka sest salbútamól?', o: ['Beta-2-viðtaka', 'Múskarínviðtaka', 'Histamínviðtaka', 'Insúlínviðtaka'], x: 'Hann situr á sléttum vöðva í berklingum.', r: ['yang21', 'amrani'] },
    { q: 'Hvað gerist í vöðvafrumunni þegar salbútamól sest á viðtakann?', o: ['cAMP hækkar og vöðvinn slakar á', 'Kalsíum streymir inn og vöðvinn herpist', 'Fruman skiptir sér', 'Fruman losar histamín'], x: 'G-prótein kveikir á ensími sem býr til cAMP.', r: ['amrani'] },
    { q: 'Hvað verður um mest af lyfinu sem andað er að sér?', o: ['Það lendir í hálsi og er gleypt', 'Það fer allt í berklingana', 'Það fer beint í heilann', 'Það er andað út aftur'], x: 'Um 60 til 80% lenda í hálsi. Aðeins 10 til 20% komast í lungun.', r: ['lipworth'] },
  ],
}
