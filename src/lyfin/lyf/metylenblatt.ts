import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#2f6fd6'

export const metylenblatt: Lyfjagogn = {
  id: 'metylenblatt', n: 'Metýlenblátt', efni: 'Metýlenblátt', flokkur: 'verkir', lina: 'Methemoglobin í blóði', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Dreypi í æð', x: 'Metýlenblátt er blár litur. Það er gefið í æð þegar of mikið af blóðrauðanum hefur breyst í methemoglobin.', b: 'Go 1713', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'raudkorn', n: 'Rauðkornin', h: 'Breytist í litlaust efni', x: 'Inni í rauðkornunum breytir ensím litnum í litlaust efni, leukometýlenblátt. Ensímið þarf NADPH til þess.', b: 'Go 1713', vegur: 'hjarta', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'nyru', n: 'Nýrun', h: 'Þvagið verður blágrænt', x: 'Hluti litarins fer út með þvaginu og litar það blágrænt.', b: 'Go 1714', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóðið', p: HJ, hl: 90, lif: ['hjarta', 'lungu'], d: 8, m: 'Blóðrauðinn ber súrefni aftur', an: { h: 'Járnið er oxað', x: 'Í methemoglobini er járnið í blóðrauðanum oxað. Þá getur blóðrauðinn ekki tekið súrefni og vefirnir fá of lítið. Sum lyf, til dæmis bensókaín og dapsón, geta valdið þessu.', b: 'RD 263; Gu 498; GG 138' }, med: { h: 'Litlausa efnið gefur rafeind', x: 'Leukometýlenblátt skilar járninu aftur í venjulegt form. Blóðrauðinn getur þá borið súrefni á ný.', b: 'Go 1713' } },
    { id: 'aedar', n: 'Æðarnar', p: [0.6, 1.1, 0.9], hl: 90, lif: [], m: 'Hækkar blóðþrýsting', an: { h: 'Köfnunarefnisoxíð víkkar æðar', x: 'Í losti getur of mikið köfnunarefnisoxíð haldið æðunum víðum svo blóðþrýstingurinn fellur.', b: 'Go 1713' }, med: { h: 'Lokar fyrir köfnunarefnisoxíð', x: 'Lyfið hamlar ensímunum sem búa til köfnunarefnisoxíð og svara því. Þess vegna er það stundum reynt þegar blóðþrýstingur hækkar ekki með öðru.', b: 'Go 1713' } },
  ],
  auka: [
    { id: 'thvag', n: 'Blágrænt þvag og húð', p: [0.05, 1.3, 0.75], tala: 'Algengt', h: 'Liturinn sést', x: 'Þvagið verður blágrænt og húðin getur litast. Lyfið truflar líka súrefnismæla á fingri svo talan verður röng.', b: 'Go 1714', kort: 'hud' },
    { id: 'g6pd', n: 'Blóðrof', p: HJ, alv: true, tala: 'Sjaldgæft', h: 'Hjá fólki með G6PD-skort', x: 'Þar vantar NADPH. Lyfið verkar þá síður og getur sprengt rauðkorn.', b: 'Go 1714' },
    { id: 'serot', n: 'Serótónínheilkenni', p: [0.05, 7.4, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Með sumum þunglyndislyfjum', x: 'Lyfið hamlar MAO. Með SSRI, SNRI eða MAO-hemlum getur serótónín safnast upp í heilanum.', b: 'Go 1714' },
    { id: 'of', n: 'Of mikið lyf', p: HJ, alv: true, tala: 'Sjaldgæft', h: 'Veldur sjálft methemoglobini', x: 'Í miklu magni oxar liturinn járnið sjálfur og gerir ástandið verra.', b: 'Go 1714' },
  ],
  spurn: [
    { q: 'Hvað gerir metýlenblátt við methemoglobin?', o: ['Breytir því aftur í blóðrauða sem ber súrefni', 'Bindur það og skilar út í þvagi', 'Eyðir rauðkornunum', 'Stöðvar myndun nýrra rauðkorna'], x: 'Járnið fær aftur rafeind.', b: 'Go 1713' },
    { q: 'Af hverju verkar lyfið síður við G6PD-skort?', o: ['Þar vantar NADPH sem ensímið þarf', 'Lyfið kemst ekki í blóðið', 'Nýrun skila því strax út', 'Rauðkornin eru of mörg'], x: 'Án NADPH breytist liturinn ekki í litlausa efnið.', b: 'Go 1714' },
  ],
}
