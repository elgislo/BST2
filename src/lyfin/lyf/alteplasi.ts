import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ff8aa8'

export const alteplasi: Lyfjagogn = {
  id: 'alteplasi', n: 'Alteplasi', efni: 'Alteplasi (tPA)', serheiti: ['Actilyse'], flokkur: 'hjarta', lina: 'Segaleysandi lyf', litur: LYF,
  systur: [['Streptókínasi'], 'RD 331'],
  ferd: [
    { id: 'aed', n: 'Í æð', h: 'Gefið með dreypi', x: 'Alteplasi er prótein, sama efni og æðaþelið býr sjálft til, framleitt með erfðatækni. Það er gefið í æð.', b: 'GG 866; RD 331', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið berst að tappanum.'),
    { id: 'heili', n: 'Tappinn', h: 'Plasmínógen verður að plasmíni', x: 'Lyfið klippir plasmínógen í sundur og breytir því í plasmín. Plasmín klippir fíbrínþræði tappans og hann leysist upp. Lyfið virkar best á plasmínógen sem situr á fíbríni, inni í tappanum sjálfum.', b: 'GG 866; RD 331, 332', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'Horfið á mínútum', x: 'Lifrin hreinsar lyfið hratt úr blóðinu. Helmingur er horfinn eftir um 5 mínútur, svo það þarf að gefa það í dreypi.', b: 'GG 866; RD 331', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heilablóðfall', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Fleiri ná sér', an: { h: 'Tappi lokar æð í heilanum', x: 'Heilavefurinn fyrir aftan tappann fær ekki súrefni og byrjar að deyja. Því lengur sem æðin er lokuð, því meira tapast.', b: 'RD 333' }, med: { h: '33 af hverjum 100 í stað 23', x: 'Samantekt níu rannsókna á 6.756 manns: ef lyfið var gefið innan þriggja tíma náðu 32,9% sér vel, en 23,1% án lyfsins. Ávinningurinn minnkaði eftir því sem lengra leið.', r: ['altemb'] } },
    { id: 'hjarta', n: 'Hjartaáfall', p: [-0.35, 4.3, 0.5], hl: -90, lif: ['hjarta'], d: 8, m: 'Kransæðin opnast', med: { h: 'Því fyrr því betra', x: 'Lyfið leysir upp tappann í kransæðinni. Það er notað innan 12 tíma frá hjartaáfalli.', b: 'GG 866; RD 333' } },
  ],
  auka: [
    { id: 'blaeding', n: 'Heili', p: HOFUD, alv: true, tala: '27 af 1.000 í stað 4', h: 'Blæðing inn í heilann', x: 'Lyfið leysir líka upp storku sem á að stöðva blæðingu. Í samantektinni dóu 2,7% úr heilablæðingu innan viku, en 0,4% án lyfsins. Eftir 3 til 6 mánuði vó betri bati þyngra.', r: ['altemb'] },
    { id: 'blod', n: 'Aðrar blæðingar', p: [0, 1.5, 0.8], tala: 'Algengt', h: 'Blæðing annars staðar', x: 'Blæðing, til dæmis frá maga eða stungustöðum, er helsta hætta allra segaleysandi lyfja.', b: 'RD 331' },
  ],
  spurn: [
    { q: 'Hvað gerir alteplasi við plasmínógen?', o: ['Breytir því í plasmín', 'Stíflar það', 'Brýtur það niður í lifrinni', 'Bindur það við blóðflögur'], x: 'Plasmín klippir fíbrínþræðina.', b: 'GG 866' },
    { q: 'Hvers vegna er lyfið gefið í dreypi?', o: ['Helmingur er horfinn á um 5 mínútum', 'Það sogast ekki úr görninni', 'Það er of sterkt', 'Það verður að fara í heilann'], x: 'Lifrin hreinsar það hratt.', b: 'GG 866' },
    { q: 'Hver er helsta hættan?', o: ['Blæðing', 'Blóðtappi', 'Hár blóðþrýstingur', 'Ofnæmi fyrir penisillíni'], x: 'Lyfið leysir líka upp storku sem á að vera.', b: 'RD 331' },
  ],
}
