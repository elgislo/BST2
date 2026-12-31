import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ffd23a', NYRU: [number, number, number] = [-0.82, 1.75, 0]

export const dvitamin: Lyfjagogn = {
  id: 'dvitamin', n: 'D-vítamín', efni: 'D3- eða D2-vítamín', flokkur: 'gigt', lina: 'D-vítamínskortur', litur: LYF,
  ferd: [
    { ...munnur('Tafla eða dropar', 'D-vítamín leysist í fitu, ekki vatni. Gallsölt þurfa að vera í þörmunum svo það frásogist.'), b: 'RD 477' },
    { id: 'tharmar', n: 'Smáþarmar', h: 'Tekið upp með fitunni', x: 'Ef gall kemst ekki í þarmana, til dæmis við stíflu í gallgöngum, frásogast vítamínið illa.', b: 'RD 477', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Í blóðinu ber sérstakt prótein vítamínið.'), b: '367; RD 477' },
    { id: 'lifur', n: 'Lifur', h: 'Fyrsta breytingin', x: 'Lifrin breytir vítamíninu í geymsluform. Óbreytt D-vítamín getur geymst þar mánuðum saman, en geymsluformið aðeins í nokkrar vikur.', b: 'Gu 961', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Nýrun', h: 'Virka hormónið verður til', x: 'Í nýrnapíplunum verður virka formið til. Til þess þarf PTH, svo kalkið í blóðinu stýrir því hve mikið myndast.', b: 'Gu 961, 962', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Virka formið kveikir á genum', x: 'Virkt D-vítamín sest í vasa á viðtaka inni í frumunni. Viðtakinn binst þá DNA og kveikir á genum, til dæmis fyrir prótein sem flytur kalk inn í þarmafrumur.', b: 'Gu 962; GG 65; RD 474', r: ['dvitbygg'], an: ['Nýrun virkja vítamínið', 'Fyrri formin hafa innan við þúsundasta hluta virkninnar. Án nýrna missir D-vítamín því nær alla virkni.', 'Gu 961'], smatt: [['Raunveruleg bygging þess hluta viðtakans sem grípur hormónið, úr mönnum, með virku D-vítamíni í vasanum.', ['dvitbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'dvitamin', teg: 'kyrr', skali: 1, y: 0.1, litir: ['#9a8ac8', '#3e3268', '#e0d8f4'], n: ['D-vítamínviðtaki', [0.75, 1.35, 0.4], 60], inn: [LYF, 'Virkt D-vítamín'], lyf: ['Virkt D-vítamín', -110] },
  ahrif: [
    { id: 'tharmar', n: 'Þarmar', p: [0.3, 1.0, 0.8], hl: -90, d: 8, m: 'Meira kalk tekið upp', an: { h: 'Lítið kalk kemst inn', x: 'Án D-vítamíns myndast lítið af próteininu sem flytur kalk inn í þarmafrumurnar.', b: 'Gu 962' }, med: { h: 'Kalkupptakan eykst', x: 'Próteinið situr í frumunum vikum saman eftir að hormónið er farið, svo áhrifin endast.', b: 'Gu 962; RD 474' } },
    { id: 'bein', n: 'Bein', p: [0.5, -2.3, 0.6], hl: 90, d: 8, m: 'Beinin harðna', an: { h: 'Mjúk bein', x: 'Skortur veldur beinkröm hjá börnum og beinmeyru hjá fullorðnum. Of lítið kalk fer í beinin, oft vegna lítillar sólar eða nýrnasjúkdóms.', b: 'RD 475' }, med: { h: 'Beinmyndun fer aftur af stað', x: 'Þar sem skortur er kemur D-vítamín beinmynduninni aftur af stað. Hjá fólki án skorts fækkaði beinbrotum ekki: um 6 af 100 brotnuðu á 5 árum, bæði á D-vítamíni og lyfleysu.', b: 'RD 474', r: ['dvitvital'] } },
    { id: 'nyru', n: 'Nýru', p: NYRU, hl: -90, lif: ['nyru'], d: 8, m: 'Minna kalk tapast', an: { h: 'PTH stýrir virkjuninni', x: 'Þegar kalk í blóði lækkar losa kalkkirtlarnir PTH og nýrun virkja meira D-vítamín.', b: 'Gu 961, 962' }, med: { h: 'Nýrun halda í kalkið', x: 'Virka formið eykur endurupptöku kalks í nýrnapíplunum.', b: 'RD 474' } },
  ],
  auka: [
    { id: 'kalk', n: 'Of mikið kalk í blóði', p: NYRU, kort: 'nyru', alv: true, tala: 'Við of mikla inntöku', h: 'Kalk sest í nýrun', x: 'Of mikið D-vítamín hækkar kalk í blóði. Haldist það hátt getur kalk sest í nýrun og valdið nýrnasteinum og nýrnabilun.', b: 'RD 477' },
    { id: 'fita', n: 'Situr lengi í fitu', p: [0.3, 0.5, 0.9], tala: 'Á við alla', h: 'Geymist mánuðum saman', x: 'D-vítamín sem er tekið inn situr í fituvef mánuðum saman. Of mikil inntaka getur því haft áhrif lengi.', b: 'RD 477' },
  ],
  spurn: [
    { q: 'Hvar verður virka formið til?', o: ['Í nýrunum', 'Í maganum', 'Í beinmergnum', 'Í lungunum'], x: 'Lifrin gerir fyrstu breytinguna og nýrun þá síðustu.', b: 'Gu 961' },
    { q: 'Hvaða hormón eykur virkjun D-vítamíns?', o: ['PTH', 'Insúlín', 'Kortisól', 'Adrenalín'], x: 'Kalkkirtlarnir losa það þegar kalk í blóði lækkar.', b: 'Gu 961, 962' },
    { q: 'Hvað gerir virka formið í þörmunum?', o: ['Eykur upptöku kalks', 'Stöðvar upptöku kalks', 'Brýtur niður fitu', 'Eykur upptöku járns'], x: 'Það kveikir á geni fyrir prótein sem flytur kalk inn í þarmafrumur.', b: 'Gu 962' },
    { q: 'Af hverju þarf gall til að D-vítamín frásogist?', o: ['Það leysist í fitu', 'Gall virkjar það', 'Gall verndar það fyrir sýru', 'Það frásogast í gallblöðrunni'], x: 'Gallsölt hjálpa fituleysanlegum efnum inn.', b: 'RD 477' },
  ],
}
