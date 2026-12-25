import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffc24a', 'Serótónín'], ['#6fc4f0', 'Noradrenalín'], ['#ff5f8f', 'Kortisól'], ['#6fd08a', 'Dreki'], ['#e07a6a', 'Mandla'], ['#e8a0c8', 'Undirstúka og heiladingull']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.8, 0.8, 14], a: [0.45, 0, 0] }
export const thunglyndi: Sjukdomur = {
  id: 'thunglyndi', n: 'Þunglyndi', flokkur: 'gedheilsa', lina: 'Mörg kerfi heilans raskast í einu', litur: '#ffc24a', leit: 'depurð depression geðlægð serótónín kortisól',
  hvar: {
    h: 'Ekki á einum stað', x: 'Engin ein heilastöð skýrir þunglyndi. Tengingar á milli svæða virðast raskast og streitukerfið líka. Smelltu á stað.', b: 'RD 603; Me 605',
    stadir: [
      { id: 'ennis', n: 'Framheilabörkur', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Minni virkni', an: { h: 'Yfirsýn og ákvarðanir', x: 'Framheilabörkurinn vegur og metur og tekur þátt í að stilla tilfinningar.', b: '255' }, med: { h: 'Erfitt að byrja', x: 'Myndir sýna minni virkni og rýrnun hjá hluta fólks. Einbeiting og ákvarðanir þyngjast.', b: 'RD 605; Me 603' } },
      { id: 'dreki', n: 'Dreki og mandla', p: [0.25, 6.86, 0.1], hl: -90, lif: ['mandla', 'dreki'], m: 'Tilfinningar og minni', an: { h: 'Randkerfið', x: 'Hér tengjast tilfinningar, minni og hegðun.', b: '253' }, med: { h: 'Það neikvæða vegur þyngra', x: 'Fólk tekur frekar eftir því neikvæða og man það betur. Drekinn mælist líka oft minni.', b: 'RD 604, 605' } },
      { id: 'nyrna', n: 'Nýrnahettur', p: [0.55, 2, 0.1], hl: 80, lif: ['nyrnahettur'], m: 'Mikið kortisól', an: { h: 'Stutt svörun við streitu', x: 'Kortisól hjálpar líkamanum að bregðast við álagi. Það slekkur svo sjálft á kallinu frá heilanum.', b: '323; Me 605' }, med: { h: 'Slökkvarinn virkar illa', x: 'Hjá mörgum er kortisól hátt og dagsveiflan flatari. Bilunin virðist vera í stjórninni í heilanum.', b: 'Me 605, 606' } },
    ],
  },
  bilun: {
    sena: 'Skapnet', horn: HORN, lykill: LYKILL,
    heil: { h: 'Brautir um allan heilann', x: 'Fáar frumur í heilastofni senda serótónín og noradrenalín upp í randkerfið og börkinn. Þau stilla meðal annars skap, svefn og matarlyst.', b: '234, 235; Gu 727' },
    sjuk: { h: 'Boðefnin eru aðeins hluti sögunnar', x: 'Boð með þessum efnum virðast raskast, kortisól er oft hátt og taugafrumur í drekanum missa næringu. Engin ein kenning skýrir allt.', b: 'RD 603–606' },
  },
  framvinda: {
    sena: 'Skapnet', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Jafnvægi', h: 'Skapið sveiflast og jafnar sig', x: 'Depurð eftir áfall er eðlileg. Hún er ekki það sama og þunglyndi.', b: 'Me 602' },
      { n: 'Álag', h: 'Streitukerfið í gangi', x: 'Langvarandi streita kemur oft á undan fyrstu lotunum. Erfðir hafa áhrif á hve vel fólk þolir hana.', b: 'RD 603; Me 604, 605' },
      { n: 'Lota', h: 'Lotan stendur vikum saman', x: 'Depurð eða áhugaleysi er til staðar nær alla daga í tvær vikur eða lengur. Svefn, orka og matarlyst breytast líka.', b: 'Me 603' },
      { n: 'Lotur endurtaka sig', h: 'Drekinn fær minni næringu', x: 'Talið er að streita minnki vaxtarþáttinn BDNF sem heldur taugafrumum við. Tilgátan er ekki sönnuð.', b: 'RD 605, 606' },
      { n: 'Bati', h: 'Tengingar styrkjast á ný', x: 'Batinn tekur oftast vikur. Í dýrum örvar bæði hreyfing og lyfjameðferð myndun nýrra taugafrumna í drekanum.', b: 'RD 604–606' },
    ],
    smatt: 'Orsökin er ekki þekkt að fullu og myndin sýnir helstu tilgáturnar. Ef þér líður illa er Hjálparsími Rauða krossins, 1717, opinn allan sólarhringinn.',
  },
  einkenni: [
    { id: 'ahugi', n: 'Ekkert gleður', p: [0.3, 7.25, 0.6], x: 'Það sem áður var skemmtilegt vekur engan áhuga.', kedja: ['Umbun vekur minni viðbrögð.', 'Tengingar á milli framheila og randkerfis raskast.', 'Boðefni, streita og erfðir eiga líklega öll þátt.'], b: 'RD 603; Me 603, 604' },
    { id: 'svefn', n: 'Svefninn fer úr lagi', p: [0, 6.95, -0.6], x: 'Fólk vaknar oft of snemma eða sefur óvenju mikið.', kedja: ['Dægursveiflan raskast.', 'Kortisól lækkar minna á kvöldin en venjulega.', 'Undirstúkan heldur streitukerfinu gangandi.'], b: 'Me 603, 605, 606' },
    { id: 'matur', n: 'Matarlyst breytist', p: [0.38, 2.48, 0.8], x: 'Hún minnkar oft en getur líka aukist.', kedja: ['Undirstúkan stýrir hungri og seddu.', 'Hún fær serótónín og noradrenalín frá heilastofni.', 'Þau boð virðast raskast.'], b: '235, 251; Me 603' },
    { id: 'hugsun', n: 'Þung hugsun', p: [-0.3, 7.6, 0.4], x: 'Erfitt er að einbeita sér, muna og taka ákvarðanir.', kedja: ['Virkni í framheilaberki og dreka minnkar.', 'Mikið kortisól til lengdar skaðar frumur í drekanum.', 'Streitukerfið slekkur illa á sér.'], b: 'RD 605; Me 603, 606' },
  ],
  maeling: {
    h: 'Er hægt að mæla það?', x: 'Engin blóðprufa eða mynd sker úr. Greining byggist á samtali við fagmann.', b: 'RD 604; Me 603',
    lidir: [
      { id: 'samtal', n: 'Samtal', heil: 'Skapið sveiflast eftir aðstæðum.', x: 'Spurt er um skap, áhuga, svefn, orku og fleira, hve lengi það hefur varað og hvort það raskar daglegu lífi.', b: 'Me 603', s: 0.5 },
      { id: 'kortisol', n: 'Kortisól', heil: 'Hæst á morgnana og lágt á kvöldin.', x: 'Hærra og flatara hjá mörgum, en ekki öllum. Þess vegna dugar það ekki til greiningar.', b: 'Me 605, 606', s: 0.5 },
      { id: 'mynd', n: 'Heilamyndir', heil: 'Drekinn er af eðlilegri stærð.', x: 'Drekinn og framheilabörkurinn eru að meðaltali minni í hópum fólks með þunglyndi. Það segir lítið um einn einstakling.', b: 'RD 605', s: 0.75 },
    ],
  },
  kedja: ['Streita og erfðir auka næmi', 'Boð með serótóníni og noradrenalíni raskast', 'Tengingar í dreka og framheila veikjast', 'Skap, svefn og áhugi breytast'],
  lyf: [{ id: 'bupropion', skref: 'Taugamótin', hlekkur: 1 }, { id: 'mirtazapin', skref: 'Bremsan', hlekkur: 1 }, { id: 'venlafaxin', skref: 'Taugamótin', hlekkur: 1 }, { id: 'zoloft', skref: 'Taugamótin', hlekkur: 1 }],
  spurn: [
    { q: 'Hvaðan koma flestar serótónínbrautir heilans?', o: ['Úr heilastofni', 'Úr litla heila', 'Úr hnakkablaði', 'Úr mænunni'], x: 'Frumurnar eru í miðlínukjörnum heilastofns og símarnir ná um stóran hluta heilans.', b: 'Gu 727; Me 72' },
    { q: 'Hvað mælir helst gegn því að skortur á boðefni skýri allt?', o: ['Lyfin breyta boðefnunum strax en batinn tekur vikur', 'Lyfin ná ekki til heilans', 'Serótónín er ekki til í heilanum', 'Allir með þunglyndi mælast með lágt serótónín'], x: 'Hægar breytingar í tengingum heilans virðast skipta máli.', b: 'RD 604' },
    { q: 'Hvaða hormón er oft hátt í þunglyndi?', o: ['Kortisól', 'Insúlín', 'Týroxín', 'Gastrín'], x: 'Undirstúkan losar of mikið CRF og því berst stöðugt kall til nýrnahettna.', b: 'RD 604; Me 605' },
    { q: 'Hvað sýna tvíburarannsóknir?', o: ['Erfðir skipta máli en ráða ekki öllu', 'Eitt gen veldur þunglyndi', 'Erfðir skipta engu', 'Aðeins umhverfið ræður'], x: 'Ef erfðir réðu öllu fengju báðir eineggja tvíburar alltaf sjúkdóminn.', b: 'Me 604, 605' },
  ],
  visb: ['Manneskja hættir að svara vinum sínum og vaknar klukkan fjögur á nóttunni.', 'Hún nýtur einskis sem áður gladdi hana.', 'Þetta hefur staðið nær alla daga í meira en tvær vikur.', 'Kortisól er hátt og lækkar lítið á kvöldin.'],
}
