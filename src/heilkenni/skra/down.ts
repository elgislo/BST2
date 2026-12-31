import type { Heilkenni } from '../gerd'

export const down: Heilkenni = {
  id: 'down', n: 'Down', lina: 'Þrjú eintök af litningi 21', litur: '#ffb84a', leit: 'down downs heilkenni þrístæða 21 trisomy litningur litningar',
  skref: [
    {
      t: 'Litningarnir', h: 'Einn litningur í viðbót', x: 'Flestir eru með 46 litninga í hverri frumu. Fólk með Down er með þrjú eintök af litningi 21 í stað tveggja. Um 1 af hverjum 800 börnum fæðist með það.', b: 'Ro 237', r: ['down_aevi'], vissa: 'stadfest', sena: 'Litningarnir',
      kostir: [
        { n: 'Heill litningur', x: 'Um 97% eru með heilan aukalitning. Litningarnir eru þá 47.', b: 'Ro 237', r: ['down_gerd'] },
        { n: 'Fluttur bútur', x: 'Hjá um 3% er langi armur litnings 21 fastur á öðrum litningi, oft nr. 14. Þetta getur erfst frá foreldri.', b: 'Ro 237', r: ['down_gerd'] },
        { n: 'Blandaðar frumur', x: 'Hjá um 1% er aukalitningurinn aðeins í sumum frumum. Áhrifin eru þá oft minni.', b: 'Ro 237', r: ['down_gerd'] },
      ],
    },
    {
      t: 'Hvernig', h: 'Litningar skiljast ekki að', x: 'Þegar eggfruma eða sáðfruma verður til á hún að fá eitt eintak af hverjum litningi. Stundum fara tvö saman.', b: 'Al 656', vissa: 'stadfest', sena: 'Skiptingin',
      kostir: [
        { n: 'Rétt skipting', x: 'Fyrst skiljast litningar parsins að og svo afritin tvö. Hver kynfruma fær eitt eintak.', b: 'Al 650, 656' },
        { n: 'Fyrri skipting', x: 'Báðir litningar parsins fara sömu leið. Þetta er algengasta leiðin, um 66% tilvika hjá móður.', b: 'Al 656', r: ['down_nrdp'] },
        { n: 'Seinni skipting', x: 'Afritin tvö fara sömu leið. Þetta gerist hjá móður í um 21% tilvika.', b: 'Al 656', r: ['down_nrdp'] },
      ],
      smatt: 'Líkurnar aukast með aldri móður: um 1 af 1.550 undir tvítugu en 1 af 25 eftir 45 ára (Robbins 237). Enginn getur stýrt þessu.',
    },
    {
      t: 'Genin', h: 'Þrjú eintök, meira prótein', x: 'Á litningi 21 eru yfir 200 gen sem geyma uppskrift að próteini. Með þremur eintökum verður oft til meira af þeim.', r: ['down_nrdp'], vissa: 'liklegt', sena: 'Genin',
      lykill: [['#ffd84a', 'mRNA'], ['#6fc4f0', 'Prótein']],
      kostir: [
        { n: 'Tvö eintök', x: 'Frumurnar eru stilltar á skammtinn sem fæst úr tveimur eintökum.', b: 'Al 780' },
        { n: 'Þrjú eintök', x: 'Sum prótein verða um helmingi meiri en annars. Það raskar jafnvæginu á mörgum stöðum í einu.', b: 'Al 780', r: ['down_nrdp'] },
      ],
      smatt: 'Myndin er einfölduð. Ekki er vitað hvaða gen veldur hverju.',
    },
    {
      t: 'Hvar', h: 'Áhrif víða um líkamann', x: 'Fólk er mjög ólíkt og enginn er með allt sem hér er nefnt. Smelltu á stað.', r: ['down_nrdp'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.25, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Lengur að læra', med: { h: 'Lengur að læra', x: 'Þroskahömlun er oftast væg til miðlungs. Sjónrænt nám er oft styrkur en tal og skammtímaminni erfiðara.', r: ['down_nrdp'] } },
        { id: 'eyru', n: 'Eyru', p: [-0.68, 6.75, 0.05], hl: -90, sv: 'blettur', d: 7, m: 'Vökvi í miðeyra', med: { h: 'Vökvi í miðeyra', x: 'Þá heyrist verr og tal getur komið seinna. Heyrnin er því mæld reglulega.', r: ['down_nrdp'] } },
        { id: 'skjald', n: 'Skjaldkirtill', p: [0.12, 5.45, 0.42], hl: 90, sv: 'blettur', d: 7, m: 'Vinnur stundum of lítið', med: { h: 'Vinnur stundum of lítið', x: 'Ónæmiskerfið ræðst stundum á hann og þá hægist á efnaskiptum.', b: 'Ro 237', r: ['down_nrdp'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Op á milli hólfa', med: { h: 'Op á milli hólfa', x: 'Um helmingur fæðist með hjartagalla. Næsta skref sýnir hann.', r: ['down_nrdp'] } },
        { id: 'blod', n: 'Blóð og varnir', p: [-1.75, 2.9, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Fleiri sýkingar', med: { h: 'Fleiri sýkingar', x: 'Varnirnar svara öðruvísi. Hvítblæði í æsku er líka algengara, þótt það sé sjaldgæft.', b: 'Ro 237' } },
      ],
    },
    {
      t: 'Hjartað', h: 'Op í miðju hjartans', x: 'Algengasti hjartagallinn er op þar sem veggir og lokur eiga að mætast í miðju hjartans.', r: ['down_nrdp'], b: 'Ro 237', vissa: 'stadfest', sena: 'Hjartad',
      lykill: [['#ff6a5a', 'Súrefnisríkt blóð'], ['#6f8cf0', 'Súrefnissnautt blóð']],
      kostir: [
        { n: 'Án ops', x: 'Veggurinn heldur blóðinu aðskildu. Hægra megin fer það til lungna og vinstra megin út í líkamann.', b: 'Gu 269' },
        { n: 'Með opi', x: 'Þrýstingurinn er hærri vinstra megin. Blóð fer því aftur yfir til hægri og of mikið rennur til lungnanna.', b: 'Gu 269; Ro 370' },
        { n: 'Eftir aðgerð', x: 'Bót er saumuð yfir opið. Slíkar aðgerðir eru stærsta ástæða þess að ævin hefur lengst.', r: ['down_aevi'] },
      ],
      smatt: 'Hjartað er teiknað einfaldað og opið að framan. Hægri hlið þess er vinstra megin á myndinni.',
    },
    {
      t: 'Ævin', h: 'Úr 5 árum í um 60', x: 'Færðu sleðann og sjáðu hve langt ævin náði að meðaltali.', r: ['down_aevi'], vissa: 'stadfest', sena: 'Aevin', sledi: 'Ár', horn: { fra: [1.2, 3.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Um 1950', x: 'Ævin var um 5 ár að meðaltali. Hjartagallar áttu stóran þátt í því.', r: ['down_aevi'] },
        { n: '1983', x: 'Helmingur þeirra sem létust var yngri en 25 ára.', b: 'Ro 237' },
        { n: 'Um 2020', x: 'Fólk lifir að meðaltali í um 60 ár. Það er samt um 20 árum styttra en hjá öðrum.', r: ['down_aevi'] },
      ],
    },
    {
      t: 'Efri árin', h: 'Alzheimer kemur fyrr', x: 'Genið APP er á litningi 21. Úr próteini þess verður til beta-amýlóíð sem safnast í skellur í heilanum.', b: 'Gu 728; Me 681, 682', r: ['down_aevi'], vissa: 'stadfest', sena: 'Skellur', sledi: 'Aldur',
      kostir: [
        { n: '20 ára', x: 'Lítið sést enn, þótt meira verði til af próteininu alla ævi.', r: ['down_nrdp'] },
        { n: '40 ára', x: 'Næstum allir eru komnir með skellur. Flestir finna samt ekkert fyrir þeim enn.', b: 'Me 681, 682', r: ['down_nrdp'] },
        { n: '65 ára', x: 'Um 77% á aldrinum 60 til 69 ára finna fyrir hrakandi minni eða færni.', r: ['down_nrdp'] },
      ],
      hlekkir: [['#/sjukdomar/alzheimer', 'Alzheimer-sjúkdómur']],
      smatt: 'Fjöldi skellna er teiknaður til skýringar.',
    },
    {
      t: 'Lífið', h: 'Hvað segja þau sjálf?', x: 'Árið 2011 svöruðu 284 manns með Down, 12 ára og eldri, spurningum um líf sitt.', r: ['down_sjalf'], vissa: 'liklegt', sena: 'Lifid', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Ánægð með lífið', x: 'Það sögðu nær 99 af hverjum 100.', r: ['down_sjalf'] },
        { n: 'Ánægð með sig', x: 'Það sögðu 97 af hverjum 100.', r: ['down_sjalf'] },
        { n: 'Eignast auðveldlega vini', x: 'Það sögðu 86 af hverjum 100. Hin bjuggu oft við einangrun.', r: ['down_sjalf'] },
      ],
      smatt: 'Fólkið var í samtökum í Bandaríkjunum. Svörin eiga því ekki endilega við um alla.',
    },
  ],
  breytt: [
    { n: 'Skólinn', adur: 'Börn með Down geta ekki lært með öðrum börnum.', nu: 'Mörg eru nú í almennum skóla með stuðningi. Sum ná betri tökum á máli og lestri í blönduðum bekk.', vissa: 'liklegt', r: ['down_nrdp'] },
    { n: 'Erfist það?', adur: 'Down erfist alltaf frá foreldrum.', nu: 'Oftast eru litningar foreldranna dæmigerðir og breytingin ný. Undantekningin er þegar bútur hefur flust á annan litning.', vissa: 'stadfest', b: 'Ro 236, 237' },
    { n: 'Krabbamein', adur: 'Fólk með Down fær oftar öll krabbamein.', nu: 'Hvítblæði í æsku er algengara, en flest æxli í líffærum, eins og í brjósti, eru sjaldgæfari en hjá öðrum.', vissa: 'liklegt', r: ['down_nrdp'] },
    { n: 'Vinnan', adur: 'Fullorðið fólk með Down vill ekki eða getur ekki unnið.', nu: 'Fleiri vilja vinna en fá vinnu. Viðhorf og of lítil aðlögun á vinnustað standa oft í vegi.', vissa: 'liklegt', r: ['down_nrdp'] },
  ],
  spurn: [
    { q: 'Hvað einkennir litninga flestra með Down?', o: ['Þrjú eintök af litningi 21', 'Eitt eintak af litningi 21', 'Auka X-litningur', 'Það vantar bút á litning 22'], x: 'Litningarnir eru þá 47 í stað 46.', b: 'Ro 237' },
    { q: 'Hvað kallast það þegar litningar skiljast ekki að í rýriskiptingu?', o: ['Aðskilnaðarbrestur', 'Víxlun', 'Umritun', 'Frjóvgun'], x: 'Kynfruman fær þá tvö eintök eða ekkert.', b: 'Al 656' },
    { q: 'Af hverju rennur blóð frá vinstri til hægri um op á milli hjartahólfa?', o: ['Þrýstingurinn er hærri vinstra megin', 'Þrýstingurinn er hærri hægra megin', 'Hægri slegillinn er sterkari', 'Lungun soga blóðið til sín'], x: 'Þess vegna fær lungnahringrásin of mikið blóð.', b: 'Gu 269; Ro 370' },
    { q: 'Hvaða gen á litningi 21 tengist Alzheimer-sjúkdómi?', o: ['APP', 'SRY', 'CFTR', 'BRCA1'], x: 'Úr próteini þess verður til beta-amýlóíð.', b: 'Gu 728; Me 682' },
    { q: 'Hvað er átt við með blönduðum frumum hjá hluta fólks með Down?', o: ['Aðeins sumar frumur eru með aukalitninginn', 'Blóð úr tveimur manneskjum', 'Allar frumur eru með 48 litninga', 'Frumurnar skipta sér ekki'], x: 'Þetta verður til við skiptingu eftir frjóvgun.', b: 'Ro 237' },
    { q: 'Hvað hefur lengt ævi fólks með Down mest?', o: ['Betri heilbrigðisþjónusta, einkum hjartaaðgerðir', 'Lyf sem fjarlægir aukalitninginn', 'Sérstakt mataræði', 'Bóluefni við Down'], x: 'Ævin var um 5 ár um 1950 en er nú um 60 ár.', r: ['down_aevi'] },
  ],
}
