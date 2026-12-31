import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d06a72', 'Slímhúð'], ['#c0c860', 'Slím'], ['#ff8a2a', 'Veira'], ['#c8b8d8', 'Daufkyrningur'], ['#ffe45a', 'Hóstaboð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const berkjubolga: Sjukdomur = {
  id: 'berkjubolga', n: 'Bráð berkjubólga', flokkur: 'syking', lina: 'Slímhúðin í berkjunum bólgnar og hóstinn situr eftir', litur: '#e0a860', leit: 'bronkítis bronchitis berkjukvef hósti lungnakvef uppgangur slím veira kvef sýklalyf',
  hvar: {
    h: 'Í stóru loftvegunum', x: 'Barkinn greinist í tvær aðalberkjur og þær svo áfram. Þar er bólgan. Smelltu á stað.', b: '433', r: ['ber_rev'],
    stadir: [
      { id: 'berkjur', n: 'Berkjur', p: [-0.55, 4.05, 0.5], hl: -90, lif: ['lungu', 'barki'], m: 'Bólga og slím', an: { h: 'Pípur með færibandi', x: 'Bifhárin flytja slím og ryk upp í kok allan sólarhringinn.', b: '433; Gu 473' }, med: { h: 'Slímhúðin er rauð og þrútin', x: 'Slímið eykst og bifhárin ná ekki að hreinsa það burt.', r: ['ber_rev'] } },
      { id: 'barki', n: 'Barki', p: [0.05, 4.9, 0.5], hl: 90, lif: ['barki'], m: 'Mjög næmur', med: { h: 'Hér kviknar hóstinn', x: 'Barkakýlið og staðurinn þar sem barkinn greinist eru næmust fyrir ertingu.', b: 'Gu 473' } },
      { id: 'heili', n: 'Mænukylfa', p: [0.05, 6.35, -0.15], hl: 90, lif: ['heili'], m: 'Stýrir hóstanum', med: { h: 'Boðin fara upp í heilastofn', x: 'Flökkutaugin ber boðin þangað. Mænukylfan ræsir hóstann án þess að maður ákveði það.', b: 'Gu 473' } },
      { id: 'blodrur', n: 'Lungnablöðrur', p: [0.95, 3.4, 0.45], hl: 90, lif: ['lungu'], m: 'Ekki sýktar', med: { h: 'Þetta er ekki lungnabólga', x: 'Í lungnabólgu er sýkingin í lungnablöðrunum og þær fyllast af vökva. Hér er hún ofar.', b: '451', r: ['ber_reg'] } },
    ],
  },
  bilun: {
    sena: 'Berkjan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Loftið rennur hljóðlaust', x: 'Veggurinn er með þunnt slímlag og brjósk sem heldur pípunni opinni.', b: '433' },
    sjuk: { h: 'Þrengra og fullt af slími', x: 'Slímhúðin er bólgin og hóstinn rífur slímið með sér upp.', b: 'Gu 473', r: ['ber_rev'] },
  },
  framvinda: {
    sena: 'Berkjan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Hreint og opið', x: 'Þekjan er með bifhærðar frumur og bikarfrumur. Bikarfrumurnar búa til slímið.', b: '433' },
      { n: 'Veiran sest að', h: 'Byrjar oft sem kvef', x: 'Í um 9 af hverjum 10 tilvikum er veira að verki, oft sama veiran og veldur kvefi eða inflúensu.', b: '452', r: ['ber_rev'] },
      { n: 'Bólga og slím', h: 'Nú er hóstað upp', x: 'Loftið þýtur út, að jafnaði á um 50 kílómetra hraða við munninn. Barkinn leggst þá saman í mjóa rifu og loftið tekur slímið með.', b: 'Gu 473', r: ['ber_rev', 'han21'] },
      { n: 'Eftir sýkinguna', h: 'Hóstinn heldur áfram', x: 'Bifhærðar frumur hafa losnað af og vegurinn er viðkvæmur. Lítil erting dugar þá til að koma hósta af stað.', r: ['ber_vei', 'ber_rev'] },
      { n: 'Bati', h: 'Þekjan grær', x: 'Hósti stendur að meðaltali í tæpar þrjár vikur. Eftir inflúensu getur þekjan verið allt að sex vikur að ná sér.', r: ['ber_hosti', 'ber_vei'] },
    ],
    smatt: 'Mæði, hár hiti, verkur við öndun, blóð í hráka eða hósti sem varir lengur en þrjár vikur getur bent til annars. Þá þarf að láta skoða sig.',
  },
  einkenni: [
    { id: 'hosti', n: 'Hósti', p: [0.05, 5.6, 0.65], x: 'Hann getur verið þurr eða með uppgangi.', kedja: ['Mænukylfan ræsir hóstaviðbragðið.', 'Flökkutaugin ber boð úr barka og berkjum.', 'Slím og bólga erta slímhúðina.', 'Veira sýkir þekjuna.'], b: 'Gu 473', r: ['ber_rev'] },
    { id: 'uppg', n: 'Gulur eða grænn uppgangur', p: [0.05, 6.05, 0.8], x: 'Liturinn segir ekki að bakteríur séu á ferð.', kedja: ['Slímið er fullt af varnarfrumum og dauðum frumum.', 'Bólgan kallar daufkyrninga að.', 'Veira sýkir þekjuna.'], r: ['ber_rev', 'ber_vei'] },
    { id: 'surg', n: 'Surg og þyngsli', p: [0.5, 4, 0.7], x: 'Það heyrist helst við útöndun eða áreynslu.', kedja: ['Loftið þrýstist um þrengri göng.', 'Slímhúðin er þykk og vegurinn viðkvæmur.', 'Veiran kveikti bólgu.'], r: ['ber_rev'] },
    { id: 'hiti', n: 'Vægur hiti og slappleiki', p: [0.05, 6.95, 0.85], x: 'Oft fylgja líka nefrennsli og særindi í hálsi.', kedja: ['Undirstúkan stillir líkamshitann hærra.', 'Varnarfrumur losa boðefni út í blóðið.', 'Ónæmiskerfið ræðst á veiruna.'], b: '500', r: ['ber_rev'] },
  ],
  maeling: {
    h: 'Er þetta lungnabólga?', x: 'Greiningin byggir á sögu og skoðun. Mest skiptir að útiloka annað.', r: ['ber_reg', 'ber_rev'],
    lidir: [
      { id: 'hlustun', n: 'Skoðun og hlustun', heil: 'Eðlilegur púls, hiti og öndun. Eins hljóð báðum megin.', x: 'Surg getur heyrst víða. Ef lífsmörk eru eðlileg og hljóðin eins báðum megin er lungnabólga ólíkleg hjá hraustu fólki sem er ekki aldrað.', r: ['ber_reg'], s: 0.7 },
      { id: 'mynd', n: 'Röntgenmynd', heil: 'Lungun eru dökk af lofti.', x: 'Hún er tekin til að leita að lungnabólgu. Hjá hraustu fólki er hún yfirleitt óþörf.', r: ['ber_reg'], s: 0.5 },
      { id: 'blastur', n: 'Blásturspróf', heil: 'Yfir 80% af því sem búist er við.', x: 'Í einni rannsókn var blásturinn undir því hjá 60% sjúklinga. Hann var orðinn eðlilegur eftir fimm vikur.', r: ['ber_rev'], s: 0.85 },
    ],
  },
  kedja: ['Veira fer niður í berkjurnar', 'Slímhúðin bólgnar og bifhærðar frumur losna', 'Slím safnast fyrir', 'Hósti og hiti'],
  lyf: [{ id: 'guaifenesin', skref: 'Slímið', hlekkur: 2 }, { id: 'parasetamol', skref: 'Hitinn', hlekkur: 3 }],
  inngrip: [
    { id: 'syklalyf', n: 'Sýklalyf', hlekkur: 0, an: 3, med: 5, h: 'Þau virka ekki á veirur', x: 'Í samantekt á 17 rannsóknum varð hóstinn um hálfum degi styttri. Aukaverkanir voru aftur á móti algengari.', r: ['ber_ab'] },
    { id: 'timi', n: 'Tíminn', hlekkur: 1, an: 3, med: 4, h: 'Nýjar frumur loka sárinu', x: 'Þekjan endurnýjast og bifhárin koma aftur. Þá hættir vegurinn að vera ofurnæmur.', r: ['ber_vei', 'ber_rev'] },
  ],
  spurn: [
    { q: 'Hvað veldur oftast bráðri berkjubólgu?', o: ['Veirur', 'Bakteríur', 'Sveppir', 'Frjókorn'], x: 'Þess vegna breyta sýklalyf litlu.', r: ['ber_rev', 'ber_ab'] },
    { q: 'Hve lengi stendur hóstinn að meðaltali?', o: ['Tæpar þrjár vikur', 'Tvo daga', 'Fimm daga', 'Hálft ár'], x: 'Flestir búast við viku. Það er miklu styttra en raunin er.', r: ['ber_hosti'] },
    { q: 'Hvaða taug ber hóstaboðin upp í mænukylfu?', o: ['Flökkutaugin', 'Sjóntaugin', 'Þindartaugin', 'Andlitstaugin'], x: 'Boðin koma einkum frá barkakýli, barka og stóru berkjunum.', b: 'Gu 473' },
    { q: 'Af hverju er enn hóstað þegar veiran er farin?', o: ['Þekjan er ekki gróin og vegurinn er ofurnæmur', 'Lungun eru full af vökva', 'Veiran felur sig í beinunum', 'Þindin er lömuð'], x: 'Bifhærðu frumurnar þurfa tíma til að vaxa aftur.', r: ['ber_vei', 'ber_rev'] },
  ],
  visb: ['Kemur oft í kjölfarið á kvefi.', 'Sýklalyf breyta litlu.', 'Einkennið varir lengur en flestir halda.', 'Slímhúðin fyrir neðan barkann er bólgin og það er hóstað.'],
}
