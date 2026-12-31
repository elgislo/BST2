import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const LYF = '#9fc8f0', HEILI: [number, number, number] = [0.1, 7.6, 0.6]

export const mmr: Lyfjagogn = {
  id: 'mmr', n: 'MMR-bóluefni', efni: 'Lifandi veiklaðar mislinga-, hettusóttar- og rauðuhundaveirur', serheiti: ['Priorix', 'M-M-RvaxPro'], flokkur: 'syking', lina: 'Mislingar, hettusótt og rauðir hundar', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Lifandi en veiklaðar veirur', x: 'Í sprautunni eru veirur sem hafa verið veiklaðar svo þær valda ekki sjúkdómi hjá heilbrigðum. Ónæmiskerfið lærir samt að þekkja þær. Bóluefnið er yfirleitt gefið börnum á aldrinum eins til tveggja ára.', b: 'Ja 730, 733', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Líkaminn býr til mótefni', x: 'Veiklaðar veirurnar fjölga sér lítillega. B-frumur læra að búa til mótefni gegn yfirborðspróteinum þeirra og T-frumur hjálpa til. Lifandi bóluefni vekja yfirleitt sterkara svar en bóluefni úr dauðum veirum.', b: 'Ja 732, 733', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'minni', n: 'Minnið', h: 'Vörnin endist lengi', x: 'Eftir verða minnisfrumur sem endast árum saman. Komi mislingaveiran síðar eru mótefni tilbúin og hlutleysa hana áður en hún nær að breiðast út.', b: 'Ja 473, 731', vegur: 'frumur', merki: 'Minnisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefni hlutleysir veiruna', x: 'Hemagglútínín er prótein á yfirborði mislingaveirunnar. Mótefnið sest á það og hlutleysir veiruna, svo hún sýkir ekki frumur. Mótefni sem eru til staðar áður en smit verður skipta mestu, því þau stöðva veiruna áður en hún kemst inn í frumur.', b: 'Ja 731', r: ['mmrbygg'], an: ['Ekkert mótefni', 'Hjá óbólusettu barni sem hefur ekki fengið mislinga eru engin mótefni til. Veiran nær að sýkja frumur og breiðast út.', 'Ja 731'], smatt: [['Raunveruleg bygging hemagglútíníns mislingaveirunnar (tvö eintök) með Fab-hluta hlutleysandi mótefnis úr manni.', ['mmrbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'mmr', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#c8a0d8', '#4a2a5a', '#ecdcf2'], n: ['Hemagglútínín', [1.1, -0.9, 0.4], 60], inn: ['#c8a0d8', 'Veira'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'mislingar', n: 'Mislingar', p: [0.3, 4.6, 0.6], hl: -90, lif: ['lungu'], d: 9, m: '95% vörn', an: { h: 'Nær öll börn fengu mislinga', x: 'Áður en bólusett var fengu flest börn mislinga. Þeir geta verið hættulegir og sjaldan kemur heilabólga árum síðar. Mislingar eru enn meðal helstu dánarorsaka barna þar sem bólusetning nær ekki til.', b: 'Ja 33, 41, 473, 495' }, med: { h: '95% eftir eina sprautu, 96% eftir tvær', x: 'Í 7 hóprannsóknum á um 12.000 börnum kom ein sprauta í veg fyrir 95% mislingatilfella. Tvær sprautur komu í veg fyrir 96%.', r: ['mmrcoch'] } },
    { id: 'hettusott', n: 'Hettusótt', p: [0.35, 6.6, 0.6], hl: 90, d: 8, m: '86% eftir tvær', med: { h: '72% eftir eina sprautu, 86% eftir tvær', x: 'Vörnin gegn hettusótt er minni en gegn mislingum. Tölurnar eiga við algengasta hettusóttarstofninn í bóluefninu.', r: ['mmrcoch'] } },
    { id: 'raudir', n: 'Rauðir hundar', p: [0, 0.35, 0.7], hl: -90, d: 8, m: 'Verndar fóstur', an: { h: 'Hættulegir á meðgöngu', x: 'Smitist kona af rauðum hundum á meðgöngu getur fóstrið skaðast. Bólusetning hefur nær útrýmt því á Vesturlöndum.', b: 'Ro 248, 249' }, med: { h: '89% vörn í einni rannsókn', x: 'Eina rannsóknin á vörn gegn rauðum hundum sýndi 89% vörn. Hún var gerð með stofni sem er aðeins notaður í Kína.', r: ['mmrcoch'] } },
    { id: 'hjord', n: 'Hjarðónæmi', p: [0, 3.5, 0.6], hl: 90, d: 8, m: 'Verndar líka óbólusetta', med: { h: 'Þegar nógu margir eru bólusettir', x: 'Færri geta borið smit, svo óbólusettir verjast líka. Fyrir hettusótt þarf um 80% að vera bólusett. Í Bretlandi jókst hettusótt hjá ungu fólki 2004 til 2005, því sum börn höfðu fengið bóluefni án hettusóttar.', b: 'Ja 732' } },
  ],
  auka: [
    { id: 'krampi', n: 'Hitakrampi', p: HOFUD, tala: '1 af 1150 til 1700', h: 'Hitakrampi um tveimur vikum eftir', x: 'Hiti getur valdið krampa hjá ungum börnum. Áætlað er að einn hitakrampi komi á hverjar 1150 til 1700 sprautur.', r: ['mmrcoch'] },
    { id: 'einhverfa', n: 'Einhverfa', p: HEILI, tala: 'Engin tengsl', h: 'Engin tengsl fundust', x: 'Í rannsóknum á um 1,2 milljónum barna fundust engin tengsl milli MMR og einhverfu. Engin tengsl fundust heldur við heilabólgu.', r: ['mmrcoch'] },
    { id: 'onaemi', n: 'Bælt ónæmiskerfi', p: [0, 3.5, 0.6], alv: true, tala: 'Hjá fáum', h: 'Lifandi veira getur sýkt', x: 'Lifandi bóluefni geta valdið alvarlegri sýkingu hjá fólki með bælt ónæmiskerfi.', b: 'Ja 730, 733' },
  ],
  spurn: [
    { q: 'Hvað er í MMR-bóluefninu?', o: ['Lifandi veiklaðar veirur', 'Dauðar bakteríur', 'Tilbúin mótefni', 'Eitur úr bakteríum'], x: 'Þær fjölga sér lítillega en valda ekki sjúkdómi.', b: 'Ja 730' },
    { q: 'Hvað er hjarðónæmi?', o: ['Óbólusettir verjast af því að fáir bera smit', 'Allir fá sjúkdóminn í einu', 'Mótefni berast milli manna', 'Dýr bera bóluefnið'], x: 'Það sést aðeins þegar nógu margir eru bólusettir.', b: 'Ja 732' },
    { q: 'Hvernig stöðva mótefni mislingaveiruna?', o: ['Þau setjast á yfirborðsprótein hennar', 'Þau drepa sýktar frumur', 'Þau lækka hitann', 'Þau loka fyrir öndunarveginn'], x: 'Veiran er hlutleyst áður en hún sýkir frumur.', b: 'Ja 731' },
  ],
}
