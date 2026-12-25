import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e6d3aa', 'Bein'], ['#e86a72', 'Beinæta'], ['#7ac8d8', 'Beinmyndunarfruma'], ['#ffffff', 'Kalk'], ['#8a5a2a', 'Mergur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const beinthynning: Sjukdomur = {
  id: 'beinthynning', n: 'Beinþynning', flokkur: 'gigt', lina: 'Meira er brotið niður en byggt upp', litur: '#e6d3aa', leit: 'osteoporosis bein beinbrot kalk estrógen tíðahvörf mjaðmabrot samfall',
  hvar: {
    h: 'Þar sem frauðbeinið er mest', x: 'Hryggur og lærleggsháls verða verst úti. Beinið hverfur hljóðlega þar til eitthvað brotnar. Smelltu á stað.', b: 'Ro 768, 770',
    stadir: [
      { id: 'hryggur', n: 'Hryggur', p: [0.02, 1.6, -0.3], hl: -90, sv: 'blettur', d: 10, m: 'Liðir falla saman', an: { h: 'Bjálkar bera þungann', x: 'Inni í hryggjarliðum er net af beinbjálkum sem deilir álaginu.', b: 'Ro 768' }, med: { h: 'Samfallsbrot', x: 'Brot í brjóst- og lendarliðum eru mjög algeng. Fólk lækkar og bakið getur bognað.', b: 'Ro 770' } },
      { id: 'mjodm', n: 'Lærleggsháls', p: [0.95, -0.55, 0], hl: 90, sv: 'blettur', d: 9, m: 'Hætta á mjaðmabroti', an: { h: 'Ber allan efri hlutann', x: 'Þétt bein er yst en bjálkar inni í hálsinum.', b: 'Ro 768' }, med: { h: 'Brot við litla byltu', x: 'Lungnabólga og blóðrek til lungna eru algengir fylgikvillar eftir slíkt brot.', b: 'Ro 770' } },
      { id: 'eggjastokkar', n: 'Eggjastokkar', p: [-0.4, -0.05, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Minna estrógen', an: { h: 'Estrógen hemur beinæturnar', x: 'Kynhormón halda jafnvægi á milli niðurbrots og uppbyggingar.', b: '122, 149' }, med: { h: 'Tíðahvörf flýta tapinu', x: 'Þegar estrógen minnkar aukast bólguboð í beini. Þau örva beinæturnar.', b: 'Ro 769' } },
    ],
  },
  bilun: {
    sena: 'Beinskipti', horn: HORN, lykill: LYKILL,
    heil: { h: 'Beini er skipt út alla ævi', x: 'Beinæta grefur gryfju í gamla beinið. Beinmyndunarfrumur koma á eftir og fylla hana aftur.', b: '120, 149' },
    sjuk: { h: 'Gryfjurnar fyllast ekki', x: 'Eftir hverja umferð er aðeins minna bein. Bjálkarnir þynnast og missa tengslin.', b: 'Ro 768, 769' },
  },
  framvinda: {
    sena: 'Beinskipti', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Hámarkið', h: 'Sterkust á unga aldri', x: 'Beinmassinn nær hámarki á fyrstu fullorðinsárunum. Hátt hámark er góður varasjóður.', b: 'Ro 768' },
      { n: 'Hægt tap', h: 'Um hálft prósent á ári', x: 'Á fertugs- eða fimmtugsaldri fer niðurbrotið fram úr uppbyggingunni hjá öllum.', b: 'Ro 768' },
      { n: 'Tíðahvörf', h: 'Tapið verður hraðara', x: 'Á 30 til 40 árum getur horfið allt að helmingur af frauðbeininu og þriðjungur af þétta beininu.', b: 'Ro 769' },
      { n: 'Beinbrot', h: 'Fyrsta einkennið', x: 'Oft veit fólk ekki af beinþynningu fyrr en hryggjarliður fellur saman eða mjöðm brotnar.', b: 'Ro 770' },
      { n: 'Haldið í horfinu', h: 'Jafnvægið batnar', x: 'Hreyfing, kalk og D-vítamín hægja á tapinu. Brotinn liður réttir sig ekki aftur.', b: '122; Ro 770' },
    ],
    smatt: 'Beinið sjálft er eðlilegt en það er of lítið af því. Karlar geta líka fengið beinþynningu.',
  },
  einkenni: [
    { id: 'bak', n: 'Skyndilegur bakverkur', p: [0.02, 2.2, -0.3], x: 'Kemur eftir að lyfta einhverju léttu.', kedja: ['Hryggjarliður hefur fallið saman.', 'Bjálkarnir inni í honum voru orðnir þunnir.', 'Lengi hefur meira verið brotið niður en byggt.'], b: 'Ro 768, 770' },
    { id: 'haed', n: 'Fólk lækkar', p: [0.05, 5.2, -0.2], x: 'Buxurnar verða of síðar og bakið bognar.', kedja: ['Margir hryggjarliðir eru orðnir lægri.', 'Þeir falla mest saman að framan.', 'Frauðbeinið þoldi ekki þungann.'], b: 'Ro 769, 770; 149' },
    { id: 'mjodm', n: 'Mjaðmabrot', p: [0.95, -0.55, 0], x: 'Lítil bylta dugar til.', kedja: ['Lærleggshálsinn brotnar.', 'Þétta beinið yst er orðið þunnt.', 'Beinmyndunarfrumur vinna hægar með aldri.'], b: 'Ro 769' },
    { id: 'ekkert', n: 'Engin einkenni', p: [2.4, 0.4, 0.3], x: 'Beinþynning er ósýnileg fram að fyrsta broti.', kedja: ['Beinið gefur ekki frá sér verk þegar það þynnist.', 'Blóðprufur eru oftast eðlilegar.', 'Efnið í beininu er eðlilegt en magnið of lítið.'], b: 'Ro 768, 770' },
  ],
  maeling: {
    h: 'Hvernig finnst hún?', x: 'Venjuleg röntgenmynd sýnir hana seint. Betra er að mæla beinþéttnina.', b: 'Ro 770',
    lidir: [
      { id: 'dexa', n: 'Beinþéttnimæling', heil: 'Beinið dregur mikið í sig af geislunum.', x: 'Tveir daufir geislar sýna hve mikið steinefni er í beininu.', b: 'Ro 770', s: 0.5 },
      { id: 'rontgen', n: 'Röntgenmynd', heil: 'Hvít og þétt bein.', x: 'Breytingin sést ekki örugglega fyrr en 30 til 40% beinmassans eru horfin.', b: 'Ro 770', s: 0.75 },
      { id: 'blod', n: 'Blóðprufa', heil: 'Eðlilegt kalk og fosfat.', x: 'Kalk og fosfat mælast oftast eðlileg þótt beinið sé þunnt.', b: 'Ro 770', s: 0.5 },
      { id: 'orsok', n: 'Önnur orsök', heil: 'Engin undirliggjandi orsök.', x: 'Sterameðferð, reykingar, mikið áfengi og ofvirkur skjaldkirtill geta þynnt beinið.', b: 'Ro 769, 770', s: 0.5 },
    ],
  },
  kedja: ['Aldur, minna estrógen og kyrrseta', 'Beinæturnar brjóta meira niður en er byggt', 'Bjálkarnir þynnast og slitna', 'Bein brotnar við lítið álag'],
  lyf: [{ id: 'alendronat', skref: 'Beinætan', hlekkur: 1 }],
  inngrip: [
    { id: 'hreyfing', n: 'Hreyfing', hlekkur: 0, an: 2, med: 1, h: 'Álagið segir beininu að styrkjast', x: 'Þungi og tog örva beinmyndunarfrumur. Styrktaræfingar auka beinmassann meira en hlaup. Þetta gagnast líka á efri árum.', b: '122; Ro 770' },
    { id: 'kalk', n: 'Kalk og D-vítamín', hlekkur: 1, an: 2, med: 1, h: 'Efni í beinið', x: 'D-vítamín hjálpar þörmunum að taka upp kalk. Þá þarf líkaminn síður að sækja það í beinin.', b: '122; Ro 770; RD 472' },
    { id: 'hemja', n: 'Lyf á beinæturnar', hlekkur: 1, an: 3, med: 4, h: 'Beinæturnar hægja á sér', x: 'Bisfosfónöt draga úr niðurbroti beins. Denósúmab er mótefni sem grípur boðið sem kveikir á beinætunum.', b: 'Ro 770; RD 472' },
  ],
  spurn: [
    { q: 'Hvaða fruma brýtur niður bein?', o: ['Beinæta', 'Beinmyndunarfruma', 'Rauðkorn', 'Brjóskfruma'], x: 'Beinmyndunarfrumur byggja það upp aftur.', b: '120' },
    { q: 'Af hverju flýta tíðahvörf beinþynningu?', o: ['Estrógen minnkar og beinæturnar örvast', 'Kalk hættir að frásogast alveg', 'Beinmergurinn hverfur', 'Vöðvarnir harðna'], x: 'Bólguboð í beini aukast þegar estrógen minnkar.', b: 'Ro 769' },
    { q: 'Hvenær sést beinþynning örugglega á venjulegri röntgenmynd?', o: ['Þegar 30 til 40% beinmassans eru horfin', 'Strax fyrsta árið', 'Þegar 1% er horfið', 'Aldrei'], x: 'Beinþéttnimæling finnur hana fyrr.', b: 'Ro 770' },
    { q: 'Hvaða hreyfing styrkir bein mest?', o: ['Styrktaræfingar', 'Hvíld', 'Teygjur í rúmi', 'Sund án mótstöðu'], x: 'Það skiptir meira máli hve mikið álagið er en hve oft það kemur.', b: 'Ro 770' },
  ],
  visb: ['68 ára kona hefur lækkað um þrjá sentimetra.', 'Bakið er orðið bogið og blóðprufurnar eru eðlilegar.', 'Hún fékk skyndilegan verk í bakið þegar hún lyfti innkaupapoka.', 'Röntgenmynd sýnir hryggjarlið sem hefur fallið saman.'],
}
