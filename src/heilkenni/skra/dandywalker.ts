import type { Heilkenni } from '../gerd'

export const dandywalker: Heilkenni = {
  id: 'dandywalker', n: 'Dandy-Walker', lina: 'Miðja litla heilans þroskast ekki öll', litur: '#4a90c8', leit: 'dandy walker syndrome malformation hnykilormur vermis litli heili hydrocephalus vatnshöfuð heilahólf cisterna magna blake pouch shunt',
  skref: [
    {
      t: 'Myndin', h: 'Vökvi þar sem litli heilinn ætti að vera', x: 'Miðhluti litla heilans heitir hnykilormur. Í Dandy-Walker er hann lítill eða vantar að hluta. Fjórða heilahólfið þenst út í staðinn og fyllir rýmið aftast í höfuðkúpunni.', b: 'Ro 823', r: ['dan_yfirlit'], vissa: 'stadfest', sena: 'Myndin',
      lykill: [['#e0a070', 'Hnykilormur'], ['#4a90c8', 'Heila- og mænuvökvi'], ['#c8b090', 'Heilastofn'], ['#9a8a98', 'Hjarni']],
      kostir: [
        { n: 'Flestir', x: 'Hnykilormurinn liggur þétt að heilastofninum. Aðeins mjó glufa er á milli.' },
        { n: 'Dandy-Walker', x: 'Hnykilormurinn er lítill, snúinn og ýttur upp á við.', r: ['dan_yfirlit'] },
      ],
      smatt: 'Einfölduð sneið eftir miðju höfuðsins. Andlitið snýr til vinstri.',
    },
    {
      t: 'Þroskinn', h: 'Helmingarnir ná ekki saman', x: 'Litli heilinn verður til úr tveimur helmingum sem byrja að vaxa saman um níundu viku meðgöngu, ofan frá og niður. Í Dandy-Walker þrýstir vökvi himnu út á milli þeirra og neðri hlutinn myndast ekki.', r: ['dan_yfirlit'], vissa: 'liklegt', sena: 'Throskinn',
      lykill: [['#e0a070', 'Hnykilormur'], ['#a898b0', 'Helmingar litla heilans'], ['#4a90c8', 'Vökvi']],
      kostir: [
        { n: 'Vaxa saman', x: 'Hnykilormurinn er fullmyndaður um 17. til 18. viku.', r: ['dan_yfirlit'] },
        { n: 'Bil á milli', x: 'Aðeins efri hluti hnykilormsins verður til.', r: ['dan_yfirlit'] },
      ],
      smatt: 'Séð aftan frá. Þess vegna er ekki hægt að greina þetta með vissu fyrr en eftir 18. viku.',
    },
    {
      t: 'Vökvinn', h: 'Vökvi safnast í heilahólfin', x: 'Heila- og mænuvökvi myndast inni í heilahólfunum og rennur út í kringum heilann. Komist hann ekki út þenjast hólfin og þrýstingur hækkar. Þetta heitir hydrocephalus.', b: '245, 247', r: ['dan_yfirlit', 'dan_tilfelli'], vissa: 'stadfest', sena: 'Vokvinn',
      lykill: [['#4a90c8', 'Heilahólf'], ['#a8dcf8', 'Rennsli']],
      kostir: [
        { n: 'Opin leið', x: 'Vökvinn rennur út um op á fjórða heilahólfinu.', b: '245, 247' },
        { n: 'Stífluð leið', x: 'Hólfin stækka. Hjá ungbörnum stækkar höfuðið því beinin eru ekki gróin saman.', r: ['dan_yfirlit'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Mjög misjafnt eftir fólki', x: 'Smelltu á staðina.', r: ['dan_yfirlit', 'dan_tilfelli'], vissa: 'stadfest',
      stadir: [
        { id: 'hofud', n: 'Höfuð', p: [-0.2, 7.3, 0.4], hl: -90, lif: ['heili'], d: 7, m: 'Stækkar hratt', med: { h: 'Höfuð', x: 'Höfuðmálið eykst hraðar en vænta má og mjúki bletturinn á kollinum bungar út.', r: ['dan_yfirlit'] } },
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Leita niður', med: { h: 'Augu', x: 'Hár þrýstingur getur ýtt augunum niður á við svo erfitt verður að horfa upp.', r: ['dan_yfirlit'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Hjartagalli hjá sumum', med: { h: 'Hjarta', x: 'Sum börn fæðast líka með galla í hjarta eða öðrum líffærum.', r: ['dan_yfirlit'] } },
        { id: 'vodvar', n: 'Vöðvar', p: [-1.65, 3, 0.1], hl: -90, sv: 'blettur', d: 8, m: 'Slakir', med: { h: 'Vöðvar', x: 'Ungbörn geta verið slök. Síðar geta hreyfingar verið óstöðugar eða stífar.', r: ['dan_yfirlit', 'dan_ryni'] } },
        { id: 'nyru', n: 'Nýru', p: [0.5, 1.95, 0.1], hl: 90, lif: ['nyru'], d: 7, m: 'Stundum samvaxin', med: { h: 'Nýru', x: 'Nýrun geta verið samvaxin að neðan eins og skeifa.', r: ['dan_yfirlit'] } },
      ],
      smatt: 'Mörg einkennanna stafa af hydrocephalus en ekki af hnykilorminum sjálfum.',
    },
    {
      t: 'Tölurnar', h: 'Hydrocephalus er algengasti fylgifiskurinn', x: 'Hydrocephalus fylgir oft en er ekki hluti af gallanum sjálfum.', r: ['dan_yfirlit'], vissa: 'stadfest', sena: 'Tolur',
      kostir: [
        { n: 'Hydrocephalus', x: 'Um 80 af hverjum 100, oftast fyrir þriggja mánaða aldur.', r: ['dan_yfirlit'] },
        { n: 'Aðrir gallar', x: 'Um 50 til 70 af hverjum 100 eru líka með galla annars staðar í heila eða líkama.', r: ['dan_yfirlit'] },
        { n: 'Krampar', x: 'Um 15 til 30 af hverjum 100 fá krampa.', r: ['dan_tilfelli'] },
      ],
      smatt: 'Myndin sýnir 80, 60 og 23 af 100.',
    },
    {
      t: 'Rófið', h: 'Þrjár myndir sem líkjast hver annarri', x: 'Aftast í höfuðkúpunni getur verið meiri vökvi en venjulega án þess að það sé Dandy-Walker. Það skiptir miklu fyrir horfurnar að greina á milli.', r: ['dan_yfirlit'], vissa: 'stadfest', sena: 'Rofid',
      kostir: [
        { n: 'Mega cisterna magna', x: 'Hnykilormurinn er heill en rýmið fyrir aftan hann stærra. Þetta veldur oftast engum einkennum.', r: ['dan_yfirlit'] },
        { n: 'Blake’s pouch', x: 'Hnykilormurinn er heill en poki með vökva ýtir honum aðeins upp. Hydrocephalus getur fylgt.', r: ['dan_yfirlit'] },
        { n: 'Dandy-Walker malformation', x: 'Hluta af hnykilorminum vantar og hann er mikið snúinn.', r: ['dan_yfirlit'] },
      ],
      hlekkir: [['#/heilkenni/joubert', 'Joubert: hnykilormurinn lítill af annarri orsök']],
    },
    {
      t: 'Meðferðin', h: 'Vökvanum er veitt burt', x: 'Aðgerðir breyta ekki hnykilorminum. Þær lækka þrýstinginn í höfðinu.', r: ['dan_yfirlit'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Slanga niður í kvið', x: 'Slanga undir húðinni leiðir vökvann niður í kviðarhol. Þar sogast hann upp.', r: ['dan_yfirlit', 'dan_ryni'] },
        { n: 'Nýtt op', x: 'Lítið gat er gert í botn þriðja heilahólfs með holsjá. Þá þarf enga slöngu en það hentar ekki öllum.', r: ['dan_yfirlit'] },
      ],
      smatt: 'Allt að 38 af hverjum 100 með eina slöngu hafa þurft aðra síðar.',
    },
    {
      t: 'Orsakir', h: 'Margar og oft óþekktar', x: 'Stundum finnst breyting á litningum eða í genum sem stýra þroska litla heilans. Áfengi, sykursýki og sumar sýkingar á meðgöngu auka líkurnar.', r: ['dan_yfirlit'], vissa: 'liklegt', sena: 'Genin',
      kostir: [
        { n: 'ZIC1 og ZIC4', x: 'Genin eru hlið við hlið á litningi 3. Í músum með galla í þeim fjölgar frumum í litla heila of lítið.', r: ['dan_yfirlit'] },
        { n: 'FOXC1', x: 'Genið er á enda litnings 6.', r: ['dan_yfirlit'] },
      ],
      smatt: 'Þetta eru dæmi. Oftast er ekki um eitt gen að ræða sem erfist með einföldum hætti.',
      hlekkir: [['#/heilkenni/fasd', 'FASD: áhrif áfengis á fóstur']],
    },
    {
      t: 'Fjöldinn', h: 'Einn af 10.000 til 35.000', x: 'Heimildum ber ekki alveg saman um tíðnina. Heldur fleiri stelpur en strákar eru með Dandy-Walker.', r: ['dan_yfirlit', 'dan_ryni'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Þegar aðeins hluta af hnykilorminum vantar og heilinn er annars heill lifa margir lífi sem er líkt og hjá öðrum.',
    },
  ],
  breytt: [
    { n: 'Heitin', adur: 'Vægari myndir voru kallaðar Dandy-Walker variant.', nu: 'Mælt er gegn því heiti af því að það náði yfir of ólíka hluti. Nú er hverri mynd lýst fyrir sig.', vissa: 'stadfest', r: ['dan_yfirlit'] },
    { n: 'Aðgerðin', adur: 'Himnurnar utan um vökvann voru skornar burt. Allt að 75 af hverjum 100 þurftu samt slöngu síðar.', nu: 'Nú er oftast lögð slanga eða gert op með holsjá.', vissa: 'stadfest', r: ['dan_yfirlit'] },
    { n: 'Greiningin', adur: 'Stórt rými aftast í höfuðkúpunni var talið skilyrði.', nu: 'Nú er fremur horft á lögun hnykilormsins og hve mikið hann er snúinn. Stærð rýmisins fer eftir því hve vel vökvinn kemst út.', vissa: 'stadfest', r: ['dan_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvaða hluti heilans þroskast ekki að fullu?', o: ['Hnykilormurinn í litla heila', 'Ennisblað', 'Hvelatengsl eingöngu', 'Sjóntaug'], x: 'Hann er í miðju litla heilans.', b: 'Ro 823' },
    { q: 'Hvaða heilahólf þenst út aftast í höfuðkúpunni?', o: ['Það fjórða', 'Það þriðja', 'Bara það hægra', 'Ekkert'], x: 'Það fyllir rýmið þar sem hnykilormurinn ætti að vera.', r: ['dan_yfirlit'] },
    { q: 'Hvað er hydrocephalus?', o: ['Vökvi safnast fyrir í heilahólfunum', 'Blæðing undir húð', 'Bólga í heilahimnum', 'Of lítið höfuð'], x: 'Það fylgir um 80 af hverjum 100.', r: ['dan_yfirlit'] },
    { q: 'Hvers vegna stækkar höfuðið hjá ungbörnum?', o: ['Höfuðbeinin eru ekki gróin saman', 'Hárið vex hraðar', 'Heilinn vex of hratt', 'Húðin þykknar'], x: 'Þrýstingurinn getur þá ýtt beinunum í sundur.', r: ['dan_yfirlit'] },
    { q: 'Hvers vegna er ekki greint með vissu fyrir 18. viku meðgöngu?', o: ['Hnykilormurinn er þá enn að myndast', 'Ómun er bönnuð', 'Höfuðið sést ekki', 'Hjartað slær of hratt'], x: 'Hann er fullmyndaður um 17. til 18. viku.', r: ['dan_yfirlit'] },
    { q: 'Að hverju miðar aðgerðin?', o: ['Að lækka þrýsting af vökva', 'Að búa til nýjan hnykilorm', 'Að minnka höfuðkúpuna', 'Að fjarlægja litla heilann'], x: 'Vökvinn er leiddur burt með slöngu eða nýju opi.', r: ['dan_yfirlit'] },
  ],
}
