import type { Heilkenni } from '../gerd'

export const ards: Heilkenni = {
  id: 'ards', n: 'ARDS, brátt andnauðarheilkenni', lina: 'Lungun fyllast af vökva úr eigin æðum', litur: '#7ac0e8', leit: 'ards brátt andnauðarheilkenni andnauð bah acute respiratory distress syndrome lungnaskaði öndunarvél grúfulega hyaline membranes covid gjörgæsla',
  skref: [
    {
      t: 'Blaðran', h: 'Vökvi í stað lofts', x: 'Í lungnablöðrum fer súrefni úr lofti yfir í blóð. Veggurinn á milli er örþunnur og heldur vökva úti.', b: 'Gu 489; Ro 460, 461', vissa: 'stadfest', sena: 'Bladran',
      lykill: [['#7ac0e8', 'Súrefni'], ['#8ad0a0', 'Yfirborðsspennuefni'], ['#c8a060', 'Vökvi']],
      kostir: [
        { n: 'Venjulega', x: 'Súrefnið fer beint yfir í háræðina. Yfirborðsspennuefni heldur blöðrunni opinni.', b: 'Gu 467, 468, 489' },
        { n: 'Í ARDS', x: 'Veggurinn skemmist og lekur í báðum lungum. Blaðran fyllist af vökva og súrefnið kemst illa yfir.', b: 'Ro 460, 461' },
      ],
      smatt: 'Vökvinn kemur ekki af því að hjartað dæli illa, eins og í hjartabilun, heldur af því að veggurinn er skemmdur (Robbins 460).',
    },
    {
      t: 'Upphafið', h: 'Skaðinn á sér margar orsakir', x: 'ARDS er alltaf afleiðing af einhverju öðru. Það getur byrjað í lungunum eða langt frá þeim.', b: 'Ro 461', vissa: 'stadfest', sena: 'Orsakir',
      kostir: [
        { n: 'Í lungunum', x: 'Lungnabólga er algeng orsök. Magainnihald sem fer ofan í lungu getur líka valdið þessu.', b: 'Ro 461' },
        { n: 'Annars staðar', x: 'Sýklasótt og alvarlegir áverkar með losti eru algengustu dæmin. Bráð brisbólga er sjaldgæfari orsök.', b: 'Ro 96, 461' },
      ],
      smatt: 'Um 85% veikjast innan 72 klukkustunda frá upphaflega skaðanum (Robbins 461).',
      hlekkir: [['#/sjukdomar/brisbolga', 'Brisbólga'], ['#/sjukdomar/inflensa', 'Inflúensa']],
    },
    {
      t: 'Bólgan', h: 'Varnirnar skemma vegginn', x: 'Daufkyrningar eiga að drepa sýkla. Hér losa þeir efni sem skemma líka vegg lungnablöðrunnar.', b: 'Ro 461, 462', vissa: 'stadfest', sena: 'Bolgan',
      lykill: [['#f0a040', 'Boðefni, t.d. IL-8'], ['#b8a0e0', 'Daufkyrningar'], ['#d86a8a', 'Hyaline membranes']],
      kostir: [
        { n: 'Fyrsti hálftíminn', x: 'Átfrumur í lungunum senda boðefnið IL-8. Það kallar á daufkyrninga úr blóðinu.', b: 'Ro 461' },
        { n: 'Daufkyrningar', x: 'Þeir losa ensím og hvarfgjörn súrefnisefni. Æðaveggurinn og þekjan skemmast og lekinn eykst.', b: 'Ro 461' },
        { n: 'Himnur', x: 'Fíbrín og leifar dauðra frumna klæða blöðruna að innan. Lagið heitir hyaline membranes á ensku.', b: 'Ro 461' },
      ],
    },
    {
      t: 'Einkennin', h: 'Mæði sem versnar hratt', x: 'Þetta er lífshættulegt ástand sem er meðhöndlað á gjörgæslu. Smelltu á staðina.', b: 'Ro 460, 461', vissa: 'stadfest',
      stadir: [
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Þung og stíf', med: { h: 'Lungu', x: 'Þau verða þung og loftlítil. Hver andardráttur kostar mikið erfiði og skuggar sjást í báðum lungum á röntgenmynd.', b: 'Ro 460, 461' } },
        { id: 'varir', n: 'Varir og húð', p: [-0.2, 6.35, 0.65], hl: -90, sv: 'blettur', d: 7, m: 'Blámi', med: { h: 'Varir og húð', x: 'Blóð með litlu súrefni er dekkra. Húð og varir geta því fengið bláleitan blæ.', b: 'Ro 461' } },
        { id: 'blod', n: 'Blóðið', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Súrefnið lækkar', med: { h: 'Blóðið', x: 'Súrefnið í slagæðablóði lækkar. Ástandið getur haldist slæmt þótt viðbótarsúrefni sé gefið.', b: 'Ro 460, 461' } },
        { id: 'vodvar', n: 'Vöðvar', p: [-0.85, -1.9, 0.4], hl: -90, sv: 'blettur', d: 7, m: 'Minna þrek eftir á', med: { h: 'Vöðvar', x: 'Fimm árum eftir ARDS náðu margir ekki fyrra þreki, þótt lungun hefðu jafnað sig vel.', r: ['ards_fimm'] } },
      ],
    },
    {
      t: 'Vélin', h: 'Lítil andartök hlífa', x: 'Öndunarvél heldur fólki á lífi meðan lungun gróa. Loftið fer þó aðeins í blöðrurnar sem eru enn opnar.', r: ['ards_andartok', 'ards_yfirlit'], vissa: 'stadfest', sena: 'Velin',
      kostir: [
        { n: 'Stór andartök', x: 'Opnu blöðrurnar þenjast of mikið og skemmast. Í stórri rannsókn létust um 40 af hverjum 100.', r: ['ards_andartok', 'ards_yfirlit'] },
        { n: 'Lítil andartök', x: 'Minna loft í hvert sinn hlífir þeim. Þá létust um 31 af hverjum 100.', r: ['ards_andartok', 'ards_yfirlit'] },
      ],
      smatt: 'Rannsóknin birtist árið 2000 og breytti gjörgæslu um allan heim. Hreyfingin er ýkt á myndinni.',
    },
    {
      t: 'Grúfan', h: 'Að liggja á maganum', x: 'Í alvarlegu ARDS er fólki í öndunarvél stundum snúið á grúfu í margar klukkustundir á dag.', r: ['ards_grufa', 'ards_yfirlit'], vissa: 'stadfest', sena: 'Grufan',
      kostir: [
        { n: 'Á baki', x: 'Hluti lungnanna fellur saman. Blóð rennur þar um án þess að taka upp súrefni. Í rannsókn frá 2013 létust 33 af hverjum 100 á fjórum vikum.', r: ['ards_grufa', 'ards_yfirlit'] },
        { n: 'Á grúfu', x: 'Samanfallnar blöðrur opnast og blóðið dreifist jafnar. Þá létust 16 af hverjum 100.', r: ['ards_grufa', 'ards_yfirlit'] },
      ],
      smatt: 'Tölurnar eiga aðeins við um fólk með alvarlegt ARDS. Stærð dökka svæðisins er teiknuð til skýringar.',
    },
    {
      t: 'Batinn', h: 'Lungun geta gróið', x: 'Frumur í veggnum fjölga sér og klæða blöðruna upp á nýtt. Það tekst misvel.', b: 'Ro 461', r: ['ards_fimm'], vissa: 'stadfest', sena: 'Batinn',
      lykill: [['#d86a8a', 'Hyaline membranes'], ['#8ad0a0', 'Yfirborðsspennuefni'], ['#c8b088', 'Örvefur']],
      kostir: [
        { n: 'Fyrstu dagarnir', x: 'Vökvi og himnur fylla blöðrurnar.', b: 'Ro 461' },
        { n: 'Gróið', x: 'Hjá flestum sem lifa af verður lungnastarfsemin aftur eðlileg á 6 til 12 mánuðum.', b: 'Ro 461' },
        { n: 'Örvefur', x: 'Stundum myndast bandvefur í staðinn. Lungun verða þá stíf og anda verr.', b: 'Ro 461, 462' },
      ],
      smatt: 'Þrekleysi, kvíði og depurð geta varað miklu lengur en skaðinn í lungunum.',
    },
    {
      t: 'Horfur', h: 'Hve margir deyja?', x: 'Í rannsókn frá 50 löndum var ARDS skipt í þrjú stig eftir súrefni í blóði. Upplýst fólk sýnir þau sem létust á sjúkrahúsi.', r: ['ards_lungsafe'], vissa: 'stadfest', sena: 'Horfur', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Vægt', x: 'Um 35 af hverjum 100.', r: ['ards_lungsafe'] },
        { n: 'Miðlungs', x: 'Um 40 af hverjum 100.', r: ['ards_lungsafe'] },
        { n: 'Alvarlegt', x: 'Um 46 af hverjum 100.', r: ['ards_lungsafe'] },
      ],
      smatt: 'Margir deyja úr því sem olli ARDS í byrjun. Hár aldur og sýklasótt auka hættuna (Robbins 461).',
    },
    {
      t: 'Fjöldinn', h: 'Einn af hverjum tíu á gjörgæslu', x: 'Um 10 af hverjum 100 sem lögðust inn á gjörgæslu fengu ARDS. Þetta er því alls ekki sjaldgæft þar.', r: ['ards_lungsafe'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Læknar misstu af greiningunni hjá um helmingi þeirra sem voru með vægt ARDS.',
    },
  ],
  breytt: [
    { n: 'Stór andartök', adur: 'Öndunarvélin á að gefa stór andartök svo blóðgildin verði sem best.', nu: 'Stór andartök skemma opnu blöðrurnar. Lítil andartök fækka dauðsföllum.', vissa: 'stadfest', r: ['ards_andartok'] },
    { n: 'Grúfulega', adur: 'Hún bætir súrefnið en breytir engu um lífslíkur.', nu: 'Í alvarlegu ARDS fækkaði hún dauðsföllum um helming í stórri rannsókn. Nauðsynlegt er að byrja snemma og liggja lengi í einu.', vissa: 'liklegt', r: ['ards_grufa', 'ards_yfirlit'] },
    { n: 'Skilgreiningin', adur: 'Aðeins fólk í öndunarvél getur fengið greininguna.', nu: 'Síðan 2024 nær skilgreiningin líka til fólks á háflæðisúrefni. Mæla má með fingurnema og ómskoðun þar sem annað vantar.', vissa: 'stadfest', r: ['ards_skilgreining'] },
  ],
  spurn: [
    { q: 'Af hverju fyllast lungun af vökva í ARDS?', o: ['Veggur háræða og lungnablaðra skemmist og lekur', 'Vinstri slegill dælir illa', 'Of mikið er drukkið', 'Nýrun hætta að starfa'], x: 'Hjartað getur verið í góðu lagi.', b: 'Ro 460' },
    { q: 'Hvaða frumur gegna lykilhlutverki í skaðanum?', o: ['Daufkyrningar', 'Rauð blóðkorn', 'Blóðflögur', 'B-frumur'], x: 'Þeir losa ensím og hvarfgjörn súrefnisefni.', b: 'Ro 461, 462' },
    { q: 'Úr hverju eru hyaline membranes?', o: ['Fíbríni og leifum dauðra frumna', 'Yfirborðsspennuefni', 'Brjóski', 'Bakteríum'], x: 'Þær klæða lungnablöðrurnar að innan.', b: 'Ro 461' },
    { q: 'Hvað er ólíkt með ARDS og andnauð fyrirbura?', o: ['Hjá fyrirburum vantar yfirborðsspennuefni frá byrjun', 'Fyrirburar fá aldrei himnur', 'ARDS er arfgengt', 'ARDS er aðeins í öðru lunganu'], x: 'Í ARDS tapast efnið vegna þess að frumurnar sem búa það til skemmast.', b: 'Ro 461; Gu 468' },
    { q: 'Hvers vegna eru notuð lítil andartök í öndunarvél?', o: ['Til að ofþenja ekki blöðrurnar sem eru opnar', 'Til að spara súrefni', 'Til að fólk vakni fyrr', 'Til að kæla lungun'], x: 'Loftið fer aðeins í þann hluta sem er enn opinn.', r: ['ards_andartok', 'ards_yfirlit'] },
    { q: 'Hve fljótt eftir skaðann kemur ARDS oftast fram?', o: ['Innan 72 klukkustunda', 'Eftir um mánuð', 'Eftir hálft ár', 'Á fyrstu mínútunni'], x: 'Það á við um 85% tilfella.', b: 'Ro 461' },
  ],
}
