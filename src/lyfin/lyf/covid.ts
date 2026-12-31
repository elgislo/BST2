import { HOFUD } from '../aukaverkanir'
import { HJ } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#f0c890'

export const covid: Lyfjagogn = {
  id: 'covid', n: 'COVID-19-bóluefni', efni: 'mRNA sem segir til um gaddaprótein SARS-CoV-2, í fituögnum', serheiti: ['Comirnaty', 'Spikevax'], flokkur: 'syking', lina: 'COVID-19', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Uppskrift, ekki veira', x: 'Í sprautunni er engin veira. Þar er mRNA, uppskrift að gaddapróteini veirunnar, pakkað í örsmáar fituagnir. Fituagnirnar verja mRNA svo það brotnar ekki niður áður en það kemst inn í frumur.', r: ['polack', 'covmrna'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmisfrumur', h: 'Frumurnar búa til gaddaprótein', x: 'Ónæmisfrumur við stungustaðinn taka fituagnirnar inn, lesa mRNA og búa til gaddaprótein. Þær bera það til eitla á nokkrum klukkustundum eða dögum. Þar læra B-frumur að búa til mótefni gegn því.', r: ['covmrna'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefni lokar festingunni', x: 'Veiran festir sig á ACE2 á frumum með bindihluta gaddapróteinsins. Mótefnið á myndinni sest á nánast sama blett og ACE2 notar. Þá getur veiran ekki fest sig og kemst ekki inn.', r: ['covbygg', 'hoffmann'], an: ['Ekkert mótefni', 'Án mótefna festir gaddapróteinið sig á ACE2 og veiran kemst inn í frumuna.', undefined, ['hoffmann']], smatt: [['Raunveruleg bygging bindihluta gaddapróteinsins með Fab-hluta mótefnisins B38. Mótefnið kemur úr manni sem hafði náð sér af COVID-19, ekki úr bólusettum.', ['covbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'covid', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#e0b070', '#5a3a1a', '#f4e4cc'], n: ['Gaddaprótein', [1.1, -0.9, 0.4], 60], inn: ['#e0b070', 'Veira'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'covid19', n: 'COVID-19', p: [0.3, 4.6, 0.6], hl: -90, lif: ['lungu'], d: 9, m: '95% vörn', an: { h: 'COVID-19', x: 'SARS-CoV-2 festir sig á ACE2 og sýkir frumur í öndunarvegi.', r: ['hoffmann'] }, med: { h: '8 tilfelli á móti 162', x: 'Í rannsókn á um 43.500 manns 16 ára og eldri fengu 8 COVID-19 eftir bóluefnið en 162 eftir lyfleysu. Það er 95% vörn.', r: ['polack'] } },
    { id: 'alvarlegt', n: 'Alvarlegt COVID-19', p: [0, 3.5, 0.6], hl: 90, d: 8, m: '1 á móti 9', med: { h: 'Færri alvarleg veikindi', x: 'Af 10 sem urðu alvarlega veikir í rannsókninni hafði 1 fengið bóluefnið og 9 lyfleysu.', r: ['polack'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Verkur og þreyta', p: HOFUD, tala: 'Algengt, stutt', h: 'Verkur, þreyta og höfuðverkur', x: 'Algengast var verkur á stungustað, þreyta og höfuðverkur. Þetta var vægt til miðlungs og gekk fljótt yfir. Alvarleg atvik voru jafn fá og eftir lyfleysu.', r: ['polack'] },
    { id: 'hjarta', n: 'Hjartavöðvabólga', p: HJ, tala: '2 af 100.000', h: 'Sjaldgæf, mest hjá ungum körlum', x: 'Hjá 2,5 milljónum bólusettra fengu um 2 af hverjum 100.000 hjartavöðvabólgu. Hjá körlum 16 til 29 ára voru það um 11 af 100.000. Þrjú af hverjum fjórum tilfellum voru væg.', r: ['covmyo'] },
  ],
  spurn: [
    { q: 'Hvað er í mRNA-bóluefninu gegn COVID-19?', o: ['Uppskrift að gaddapróteini', 'Lifandi veiklaðar veirur', 'Dauðar veirur', 'Tilbúin mótefni'], x: 'Frumurnar búa sjálfar til gaddapróteinið.', r: ['polack'] },
    { q: 'Hvernig stöðvar mótefnið á myndinni veiruna?', o: ['Það lokar blettinum sem festist á ACE2', 'Það brýtur niður mRNA veirunnar', 'Það drepur lungnafrumur', 'Það stíflar próteasa veirunnar'], x: 'Veiran getur þá ekki fest sig á frumuna.', r: ['covbygg'] },
    { q: 'Hjá hverjum var hjartavöðvabólga algengust eftir bólusetningu?', o: ['Ungum körlum', 'Eldri konum', 'Börnum undir 5 ára', 'Jafnalgeng hjá öllum'], x: 'Um 11 af hverjum 100.000 körlum 16 til 29 ára.', r: ['covmyo'] },
  ],
}
