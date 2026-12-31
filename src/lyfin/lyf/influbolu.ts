import type { Lyfjagogn } from '../gerd'

const LYF = '#a8d8b0'

export const influbolu: Lyfjagogn = {
  id: 'influbolu', n: 'Inflúensubóluefni', efni: 'Óvirkjaðar inflúensuveirur eða hlutar þeirra', serheiti: ['Vaxigrip', 'Influvac'], flokkur: 'syking', lina: 'Inflúensa', litur: LYF,
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Dauðar veirur, nýjar á hverju ári', x: 'Í sprautunni eru veirur sem geta ekki fjölgað sér, eða hlutar þeirra. Samsetningin er endurnýjuð á hverju ári eftir þeim stofnum sem eru á kreiki.', b: 'Ja 733, 734', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni gegn hemagglútíníni', x: 'B-frumur læra að búa til mótefni, einkum gegn hemagglútíníni, aðalpróteininu á yfirborði veirunnar. Mótefnin hlutleysa veiruna svo hún sýkir síður frumur.', b: 'Ja 567, 731', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
    { id: 'minni', n: 'Ár eftir ár', h: 'Veiran breytist', x: 'Stökkbreytingar breyta hemagglútíníni smám saman. Á tveggja til þriggja ára fresti kemur fram afbrigði sem mótefnin þekkja ekki lengur. Þess vegna þarf nýtt bóluefni á hverju ári.', b: 'Ja 567, 734', vegur: 'frumur', merki: 'Minnisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Mótefnið', g: 'mark', h: 'Mótefni á hemagglútíníni', x: 'Hemagglútínín er aðalpróteinið á yfirborði veirunnar og hlutleysandi mótefni beinast einkum gegn því. Mótefnið á myndinni sest á hluta sem breytist lítið milli stofna.', b: 'Ja 567, 734', r: ['influbygg'], an: ['Ný afbrigði sleppa', 'Mótefni frá fyrri árum þekkja ekki breytt hemagglútínín. Því getur sama manneskjan fengið inflúensu aftur og aftur.', 'Ja 567, 734'], smatt: [['Raunveruleg bygging einnar einingar hemagglútíníns úr inflúensuveirunni frá 1918 með Fab-hluta mótefnisins CR6261 úr manni.', ['influbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'influbolu', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.3, litir: ['#b8a0d0', '#40305a', '#e6dcf2'], n: ['Hemagglútínín', [1.1, -0.9, 0.4], 60], inn: ['#b8a0d0', 'Veira'], lyf: ['Mótefni', -120] },
  ahrif: [
    { id: 'inflensa', n: 'Inflúensa', p: [0.3, 4.6, 0.6], hl: -90, lif: ['lungu'], d: 9, m: '2,3% í 0,9%', an: { h: 'Inflúensa', x: 'Veiran sýkir öndunarfærin. Hún kemur aftur á hverjum vetri í nýrri mynd.', b: 'Ja 567' }, med: { h: 'Færri fengu staðfesta inflúensu', x: 'Hjá heilbrigðum fullorðnum fór hlutfall þeirra sem fengu staðfesta inflúensu úr 2,3% í 0,9%. Bólusetja þurfti 71 til að koma í veg fyrir eitt tilfelli. Gögnin koma úr 25 rannsóknum á yfir 71.000 manns.', r: ['flucoch'] } },
    { id: 'flensueinkenni', n: 'Flensulík einkenni', p: [0.1, 7.6, 0.6], hl: 90, d: 7, m: '21,5% í 18,1%', med: { h: 'Lítil fækkun', x: 'Margar aðrar veirur valda svipuðum einkennum. Því fækkaði flensulíkum veikindum aðeins úr 21,5% í 18,1%.', r: ['flucoch'] } },
    { id: 'innlogn', n: 'Sjúkrahús', p: [0, 3.5, 0.6], hl: 90, d: 6, m: 'Óljóst', med: { h: 'Ekki hægt að segja', x: 'Innlagnir fóru úr 14,7% í 14,1% hjá heilbrigðum fullorðnum. Óvissan er það mikil að hvorki er hægt að útiloka mikinn ávinning né engan.', r: ['flucoch'] } },
    { id: 'aldradir', n: 'Eldra fólk', p: [-0.3, 4.2, 0.6], hl: -90, d: 7, m: 'Færri dauðsföll', med: { h: 'Dregur úr dauðsföllum hjá eldra fólki', x: 'Bóluefnið verndar í meðallagi vel. Það fækkar dauðsföllum hjá eldra fólki og veikindum hjá heilbrigðum fullorðnum.', b: 'Ja 734' } },
  ],
  auka: [
    { id: 'hiti', n: 'Hiti', p: [0.1, 7.6, 0.6], tala: '2,3% á móti 1,5%', h: 'Aðeins oftar hiti', x: 'Hiti var aðeins algengari eftir bóluefnið en lyfleysu.', r: ['flucoch'] },
    { id: 'alvarlegt', n: 'Alvarleg atvik', p: [0, 3.5, 0.6], tala: 'Engin tengsl', h: 'Engin tengsl fundust', x: 'Í samanburðarrannsóknunum fundust engin tengsl milli bólusetningar og alvarlegra atvika.', r: ['flucoch'] },
  ],
  spurn: [
    { q: 'Af hverju þarf nýtt inflúensubóluefni á hverju ári?', o: ['Hemagglútínín veirunnar breytist', 'Bóluefnið skemmist', 'Mótefnin hverfa á einum mánuði', 'Það er ólöglegt að geyma það'], x: 'Ný afbrigði sleppa undan gömlu mótefnunum.', b: 'Ja 567, 734' },
    { q: 'Gegn hverju beinast flest mótefnin?', o: ['Hemagglútíníni', 'Erfðaefni veirunnar', 'Frumum lungnanna', 'Rauðum blóðkornum'], x: 'Það er aðalprótein á yfirborði veirunnar.', b: 'Ja 567' },
    { q: 'Hve marga þurfti að bólusetja til að koma í veg fyrir eitt tilfelli inflúensu hjá heilbrigðum fullorðnum?', o: ['71', '2', '10', '1000'], x: 'Inflúensa greindist hjá 2,3% óbólusettra.', r: ['flucoch'] },
  ],
}
