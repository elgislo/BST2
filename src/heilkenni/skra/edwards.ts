import type { Heilkenni } from '../gerd'

export const edwards: Heilkenni = {
  id: 'edwards', n: 'Edwards og Patau', lina: 'Þrjú eintök af litningi 18 eða 13', litur: '#7a9ad8', leit: 'edwards patau þrístæða 18 þrístæða 13 trisomy 18 trisomy 13 litningur litningar fósturskimun nipt',
  skref: [
    {
      t: 'Litningarnir', h: 'Heill litningur í viðbót', x: 'Í Edwards-heilkenni eru þrjú eintök af litningi 18. Í Patau-heilkenni eru þrjú eintök af litningi 13.', b: 'Ro 237, 238', vissa: 'stadfest', sena: 'Litningarnir',
      kostir: [
        { n: 'Edwards', x: 'Litningur 18 er til í þremur eintökum og litningarnir eru 47. Þetta er algengasta þrístæðan á eftir Down.', b: 'Ro 238', r: ['t18_yfirlit'] },
        { n: 'Patau', x: 'Litningur 13 er til í þremur eintökum. Stundum er aukaeintakið fast við annan litning, oftast nr. 14.', b: 'Ro 238' },
        { n: 'Blandaðar frumur', x: 'Hjá fáum er aukalitningurinn aðeins í hluta frumnanna. Áhrifin eru þá oft minni.', b: 'Ro 238', r: ['t18_tigla'] },
      ],
      hlekkir: [['#/heilkenni/down', 'Down-heilkenni']],
    },
    {
      t: 'Hvernig', h: 'Litningar skiljast ekki að', x: 'Þegar kynfruma verður til á hún að fá eitt eintak af hverjum litningi. Stundum fara tvö saman. Enginn getur stýrt þessu.', b: 'Al 656; Ro 237', vissa: 'stadfest', r: ['t18_yfirlit'], sena: 'Skiptingin',
      kostir: [
        { n: 'Rétt skipting', x: 'Litningar parsins skiljast að og svo afritin tvö. Hver kynfruma fær eitt eintak.', b: 'Al 650, 656' },
        { n: 'Fyrri skipting', x: 'Báðir litningar parsins fara sömu leið.', b: 'Al 656' },
        { n: 'Seinni skipting', x: 'Afritin tvö fara sömu leið.', b: 'Al 656' },
      ],
      smatt: 'Líkurnar aukast með aldri móður. Eftir barn með heila þrístæðu 18 eru líkur á að það gerist aftur um 1%.',
    },
    {
      t: 'Hvar', h: 'Áhrif víða um líkamann', x: 'Aukalitningurinn er til staðar frá upphafi og breytir því hvernig líffærin myndast. Smelltu á stað.', b: 'Ro 238', r: ['t18_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.25, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Mikil þroskahömlun', med: { h: 'Heili', x: 'Þroskahömlun er mikil í báðum heilkennum.', b: 'Ro 238', r: ['t18_yfirlit'] } },
        { id: 'andlit', n: 'Andlit', p: [-0.3, 6.4, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Haka, eyru og vör', med: { h: 'Andlit', x: 'Lítil haka og lágt sett eyru fylgja oft Edwards. Klofin vör og gómur og lítil augu fylgja oft Patau.', b: 'Ro 238' } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Hjartagalli', med: { h: 'Hjarta', x: 'Hjartagalli er algengur í báðum heilkennum. Næsta skref sýnir op á milli hólfa.', b: 'Ro 238', r: ['t18_yfirlit'] } },
        { id: 'ondun', n: 'Öndun', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Hlé á öndun', med: { h: 'Öndun', x: 'Heilinn getur gleymt að senda boð um að anda. Loftvegir geta líka verið þröngir. Þetta er algeng dánarorsök.', r: ['t18_yfirlit'] } },
        { id: 'nyru', n: 'Nýru', p: [0.5, 1.95, 0.1], hl: 90, lif: ['nyru'], d: 7, m: 'Önnur lögun', med: { h: 'Nýru', x: 'Nýrun geta myndast öðruvísi en venjulega í báðum heilkennum.', b: 'Ro 238' } },
        { id: 'hendur', n: 'Hendur', p: [-2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Fingur', med: { h: 'Hendur', x: 'Í Edwards eru hendur oft krepptar og fingur liggja hver yfir öðrum. Í Patau eru fingur stundum fleiri en fimm.', b: 'Ro 238', r: ['t18_yfirlit'] } },
      ],
    },
    {
      t: 'Hjartað', h: 'Op á milli hólfa', x: 'Op í vegg hjartans er algeng gerð hjartagalla. Hér sést hvernig blóðið fer þá ranga leið.', b: 'Ro 238, 370', r: ['t18_yfirlit'], vissa: 'stadfest', sena: 'Hjartad',
      lykill: [['#ff6a5a', 'Súrefnisríkt blóð'], ['#6f8cf0', 'Súrefnissnautt blóð']],
      kostir: [
        { n: 'Án ops', x: 'Veggurinn heldur blóðinu aðskildu.', b: 'Gu 269' },
        { n: 'Með opi', x: 'Þrýstingurinn er hærri vinstra megin. Blóð fer yfir til hægri og of mikið rennur til lungnanna.', b: 'Gu 269; Ro 370' },
        { n: 'Eftir aðgerð', x: 'Hluti barna fer í hjartaaðgerð. Um 7 af hverjum 10 voru á lífi ári eftir aðgerð í kanadískri rannsókn.', r: ['t18_ontario'] },
      ],
      smatt: 'Hjartað er teiknað einfaldað og opið að framan. Gallarnir eru margs konar og staður opsins er ólíkur milli barna. Kanadíska talan nær yfir alls konar aðgerðir.',
    },
    {
      t: 'Ævin', h: 'Hve lengi lifa börnin?', x: 'Flest deyja á fyrstu vikunum en ekki öll. Upplýstar myndir sýna börn með Edwards sem voru á lífi. Tölurnar ná yfir 854 börn í Evrópu.', r: ['t18_evropa'], vissa: 'stadfest', sena: 'Lifun', sledi: 'Aldur', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Við fæðingu', x: 'Hér eru talin börn sem fæddust lifandi. Mörg fóstur deyja á meðgöngu.', r: ['t18_evropa', 't18_yfirlit'] },
        { n: '4 vikna', x: 'Um 38 af hverjum 100 með Edwards og 34 með Patau.', r: ['t18_evropa'] },
        { n: 'Eins árs', x: 'Um 13 af hverjum 100 með Edwards og 17 með Patau.', r: ['t18_evropa'] },
        { n: 'Tíu ára', x: 'Um 8 af hverjum 100 með Edwards og 11 með Patau.', r: ['t18_evropa'] },
      ],
      smatt: 'Af börnum sem náðu fjögurra vikna aldri urðu um 2 til 3 af hverjum 10 tíu ára. Ekkert eitt barn fylgir meðaltali.',
    },
    {
      t: 'Gerðirnar', h: 'Færri frumur, lengra líf', x: 'Súlurnar sýna hve mörg af hverjum 100 börnum urðu tíu ára eftir því hvort allar eða aðeins sumar frumur voru með aukaeintakið.', r: ['t18_tigla'], vissa: 'liklegt', sena: 'Gerdirnar',
      kostir: [
        { n: 'Edwards', x: 'Um 7 af hverjum 100 með aukalitning í öllum frumum. Um 44 með aukaefnið í hluta frumna eða aðeins bút.', r: ['t18_tigla'] },
        { n: 'Patau', x: 'Um 5 af hverjum 100 með aukalitning í öllum frumum. Um 25 með aukaefnið í hluta frumna eða aðeins bút.', r: ['t18_tigla'] },
      ],
      smatt: 'Fá börn eru með blönduðu gerðina og tölurnar því óvissari. Rannsóknin er bandarísk.',
    },
    {
      t: 'Lífið', h: 'Engin ein rétt leið', x: 'Foreldrar og læknar ákveða saman hvað er barninu fyrir bestu.', r: ['t18_yfirlit', 't18_lifsgaedi'], vissa: 'liklegt', sena: 'Fjolskyldan',
      kostir: [
        { n: 'Líknandi leið', x: 'Þá er lögð áhersla á að barninu líði vel og að fjölskyldan fái tíma saman.', r: ['t18_yfirlit'] },
        { n: 'Meiri meðferð', x: 'Sum börn fá næringu um slöngu, hjálp við öndun eða fara í aðgerð. Foreldrar tíu barna gáfu lífsgæðum þeirra að meðaltali 80 af 100 eftir hjartaaðgerð.', r: ['t18_lifsgaedi', 't18_yfirlit'] },
      ],
      smatt: 'Rannsóknin á lífsgæðum var mjög lítil og foreldrar svöruðu fyrir börnin.',
    },
    {
      t: 'Fjöldinn', h: 'Algengara á meðgöngu', x: 'Tölurnar eru um Edwards-heilkenni. Patau er sjaldgæfara.', b: 'Ro 238', r: ['t18_yfirlit', 't18_fjoldi'], vissa: 'stadfest', sena: 'Fjoldinn',
      kostir: [
        { n: 'Á meðgöngu', x: 'Um 1 af 2.500 þungunum. Flest tilfelli finnast nú við fósturskimun, með blóðprufu og ómskoðun.', r: ['t18_yfirlit'] },
        { n: 'Fædd börn', x: 'Um 1 af 6.000 til 8.000 er með Edwards. Um 1 af 12.000 til 15.000 er með Patau.', b: 'Ro 238', r: ['t18_yfirlit', 't18_fjoldi'] },
      ],
      smatt: 'Á myndinni eru 1000 punktar og einn lýsir þótt hlutfallið sé lægra. Skimun sýnir aðeins líkur. Litningarannsókn á fylgju eða legvatni þarf til að staðfesta.',
    },
  ],
  breytt: [
    { n: 'Lífslíkur', adur: 'Öll börn með þessi heilkenni deyja á fyrstu vikunum.', nu: 'Um eitt af hverjum tíu verður tíu ára.', vissa: 'stadfest', r: ['t18_evropa', 't18_ontario'] },
    { n: 'Aðgerðir', adur: 'Hjartaaðgerð kemur aldrei til greina.', nu: 'Sum börn fara í aðgerð og meirihluti þeirra lifir að minnsta kosti ár í viðbót. Óvíst er hve mikið af því er aðgerðinni sjálfri að þakka.', vissa: 'ovist', r: ['t18_ontario'] },
    { n: 'Lífsgæði', adur: 'Lífið er aðeins þjáning.', nu: 'Foreldrar í lítilli rannsókn mátu lífsgæði barna sinna góð. Reynsla fjölskyldna er samt ólík.', vissa: 'ovist', r: ['t18_lifsgaedi'] },
  ],
  spurn: [
    { q: 'Hvaða litningur er í þremur eintökum í Edwards-heilkenni?', o: ['Litningur 18', 'Litningur 13', 'Litningur 21', 'X-litningur'], x: 'Litningur 13 á við um Patau og litningur 21 um Down.', b: 'Ro 237, 238' },
    { q: 'Hvaða litningur er í þremur eintökum í Patau-heilkenni?', o: ['Litningur 13', 'Litningur 18', 'Litningur 22', 'Litningur 5'], x: 'Hann er stundum fastur við annan litning.', b: 'Ro 238' },
    { q: 'Hver er algengasta ástæða þrístæðu?', o: ['Litningar skiljast ekki að í rýriskiptingu', 'Veirusýking á meðgöngu', 'Tvær sáðfrumur frjóvga eggið', 'Litningur rofnar eftir fæðingu'], x: 'Þetta heitir aðskilnaðarbrestur.', b: 'Ro 237; Al 656' },
    { q: 'Hvað er oftar tengt Patau en Edwards?', o: ['Klofin vör og fleiri fingur', 'Lítil haka', 'Fingur sem liggja hver yfir öðrum', 'Áberandi hnakki'], x: 'Hin þrjú einkennin eru algengari í Edwards.', b: 'Ro 238' },
    { q: 'Af hverju er heilkennið oft vægara þegar aðeins sumar frumur eru með aukalitninginn?', o: ['Hinar frumurnar eru með tvö eintök', 'Aukalitningurinn er styttri', 'Frumurnar skipta sér ekki', 'Aukalitningurinn hverfur alltaf'], x: 'Hlutfall frumnanna ræður miklu.', b: 'Ro 238', r: ['t18_tigla'] },
    { q: 'Hvað þarf til að staðfesta greiningu á meðgöngu?', o: ['Litningarannsókn á fylgju eða legvatni', 'Blóðþrýstingsmælingu', 'Aðeins blóðprufu móður', 'Hjartalínurit'], x: 'Blóðprufa og ómskoðun sýna aðeins líkur.', b: 'Ro 264, 267' },
  ],
}
