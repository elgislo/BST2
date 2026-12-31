import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ } from '../gogn'

const LYF = '#58c8d8'

export const erenumab: Lyfjagogn = {
  id: 'erenumab', n: 'Erenúmab', efni: 'Erenúmab', serheiti: ['Aimovig'], flokkur: 'heili', lina: 'Mígreni', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er mótefni úr mönnum, stórt prótein sem maginn myndi melta. Það er því gefið með sprautu einu sinni í mánuði.', b: 'RD 70', r: ['erestrive'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mótefnið síast hægt úr húðinni í blóðið.'),
    { id: 'hofud', n: 'Höfuð', h: 'Verkar utan heilans', x: 'Mótefnið kemst varla inn fyrir blóð-heilaþröskuldinn. Það verkar við enda skyntauga í kringum æðar heilahimnanna, þar sem CGRP losnar.', r: ['erecgrp'], vegur: 'heili', merki: 'Heilahimnur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nidur', n: 'Niðurbrot', h: 'Helmingast á um mánuði', x: 'Frumur melta mótefnið eins og önnur prótein. Lifrarensím koma ekki við sögu. Viðtaki á frumum sendir mótefnið aftur út í blóðið, og þess vegna endist það svona lengi.', r: ['erecgrp'], vegur: 'frumur', merki: 'Blóðrás', fra: 'virkt', til: 'ovirkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Mótefnið lokar viðtakanum', x: 'Fab-armur mótefnisins sest á utanfrumuhluta CGRP-viðtakans. Löng lykkja á honum stingst djúpt niður á milli tveggja hluta viðtakans, þar sem CGRP á að setjast. CGRP kemst þá ekki að.', r: ['erebygg'], an: ['CGRP losnar í mígreniskasti', 'Skyntaugar í kringum æðar heilans losa CGRP í kasti. Það víkkar æðar og ýtir undir verkinn. Viðtakinn er tvö prótein saman, CLR og RAMP1.', 'RD 40, 103, 223, 234'], smatt: [['Raunveruleg bygging CGRP-viðtaka úr mönnum. Fab-armur erenúmabs er lagður á hann eftir annarri byggingu þar sem hann situr á utanfrumuhlutanum.', ['erebygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'erenumab', teg: 'blokki', mot: LYF, skali: 0.6, x: -0.2, y: -0.5, himna: 1.5, litir: ['#d89a7f', '#7a3f2f', '#f4d8c8'], n: ['CGRP-viðtaki', [1.3, -0.4, 0.4], 60], inn: ['#ff6f8a', 'CGRP'], ut: ['#ffe27a', 'Boð'], lyf: ['Erenúmab', -120], uti: 'Utan frumu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'migreni', n: 'Mígreni', p: HOFUD, hl: 90, lif: [], d: 8, m: 'Færri dagar með mígreni', an: { h: 'Mígreni', x: 'Endurtekin köst með miklum höfuðverk. Taugar í kringum æðar heilans losa CGRP og önnur boðefni.', b: 'RD 223' }, med: { h: '1 til 2 dögum færri en á lyfleysu', x: 'Í rannsókn á 955 manns voru mígrenidagarnir um 8 á mánuði. Eftir hálft ár hafði þeim fækkað um 3 til 4 á lyfinu en um 2 á lyfleysu. Hjá um helmingi fækkaði þeim um helming eða meira.', r: ['erestrive'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Stungustaður', p: KVID, tala: 'Algengt', h: 'Roði eða verkur', x: 'Algengustu aukaverkanirnar eru á stungustaðnum.', r: ['erevig'] },
    { id: 'hard', n: 'Hægðatregða', p: [0.2, 1.6, 0.9], tala: 'Algengt', h: 'Hægðatregða', x: 'Hún kom oft fram eftir að lyfið kom á markað og er ein helsta ástæða þess að fólk hættir.', r: ['erevig'] },
    { id: 'bth', n: 'Blóðþrýstingur', p: HJ, tala: 'Óvíst', h: 'Getur hækkað', x: 'CGRP víkkar æðar. Í einni rannsókn án samanburðarhóps hækkaði blóðþrýstingur hjá um 20% sem fengu mótefni gegn CGRP.', r: ['erecgrp'] },
  ],
  spurn: [
    { q: 'Á hvað sest erenúmab?', o: ['CGRP-viðtakann', 'CGRP sjálft', 'Serótónínviðtaka', 'Natríumgöng'], x: 'Það lokar viðtakanum svo CGRP kemst ekki að.', r: ['erebygg'] },
    { q: 'Hvers vegna er erenúmab sprautað en ekki gleypt?', o: ['Það er prótein sem maginn myndi melta', 'Það ertir magann', 'Það frásogast of hratt', 'Lifrin brýtur það niður'], x: 'Mótefni eru stór prótein.', b: 'RD 70' },
    { q: 'Hvers vegna dugar ein sprauta í mánuð?', o: ['Mótefnið helmingast á um mánuði', 'Það safnast í heilanum', 'Það skilst ekki út', 'Það breytir genum'], x: 'Viðtaki á frumum sendir mótefnið aftur út í blóðið.', r: ['erecgrp'] },
  ],
}
