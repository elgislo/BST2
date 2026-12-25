import type { Heilkenni } from '../gerd'

export const serotonin: Heilkenni = {
  id: 'serotonin', n: 'Serótónínheilkenni', lina: 'Of mikið serótónín í einu', litur: '#f0b050', leit: 'serótónínheilkenni serótóníneitrun serotonin syndrome ssri maóí mdma lyf kippir hiti',
  skref: [
    {
      t: 'Taugamótin', h: 'Viðtakarnir fá aldrei hvíld', x: 'Serótónín ber boð á milli taugafrumna. Þegar of mikið er af því eru viðtakarnir sífellt örvaðir.', b: 'Go 218, 1058; GG 351', r: ['ser_yfir'], vissa: 'stadfest', sena: 'Taugamotin',
      lykill: [['#f0b050', 'Serótónín'], ['#5aaae0', 'Viðtakar'], ['#d8a058', 'Ferjur']],
      kostir: [
        { n: 'Venjulegt magn', x: 'Serótónín losnar, skilar boðum og er svo ferjað aftur upp í taugina.', b: 'RD 612' },
        { n: 'Of mikið', x: 'Serótónín safnast upp og örvar viðtaka í heila og mænu of mikið. 5-HT2A-viðtakar eru taldir skipta mestu.', b: 'Go 1058', r: ['ser_yfir'] },
      ],
      smatt: 'Þetta er líka kallað serótóníneitrun. Ekki er alveg vitað hvernig hún verður til.',
    },
    {
      t: 'Hvernig', h: 'Leiðir sem hækka serótónín', x: 'Þetta gerist nær alltaf vegna lyfja eða vímuefna. Hættan er mest þegar tvö eða fleiri koma saman.', b: 'Go 218, 1058', vissa: 'stadfest', sena: 'Leidir',
      lykill: [['#f0b050', 'Serótónín'], ['#e05a4a', 'Lyf']],
      kostir: [
        { n: 'Upptaka stöðvast', x: 'SSRI-lyf loka ferjunum. Það gera líka verkjalyfið tramadól og hóstalyfið dextrómetorfan.', b: 'Go 1058' },
        { n: 'Niðurbrot stöðvast', x: 'MAO-hemlar stöðva ensímið sem brýtur serótónín niður. Sýklalyfið línezólíð gerir það líka.', b: 'Go 218, 1058' },
        { n: 'Meira losnar', x: 'MDMA lætur taugina losa mikið serótónín í einu.', b: 'Go 1058' },
        { n: 'Tvennt saman', x: 'Þegar tvær leiðir lokast í einu hækkar serótónínið miklu meira en af öðru lyfinu einu.', b: 'GG 412; Go 1058' },
      ],
      smatt: 'Ekki hætta á lyfi upp á eigin spýtur. Spurðu lækni eða apótek hvort lyfin þín passi saman.',
    },
    {
      t: 'Merkin', h: 'Þrennt breytist í einu', x: 'Merkin koma frá vöðvum, ósjálfráða taugakerfinu og huganum. Þau geta verið væg eða lífshættuleg.', b: 'Go 218, 1059; GG 351', r: ['ser_yfir'], vissa: 'stadfest', sena: 'Merkin',
      kostir: [
        { n: 'Vöðvar', x: 'Skjálfti, kippir og sterk viðbrögð í sinum. Þetta er mest í fótunum.', b: 'Go 1059' },
        { n: 'Ósjálfráð merki', x: 'Sviti, hraður hjartsláttur, hrollur og niðurgangur.', b: 'Go 1059; GG 351' },
        { n: 'Hugurinn', x: 'Eirðarleysi, æsingur og ruglingur.', b: 'Go 1059; GG 351' },
      ],
      smatt: 'Kippir, hiti og ruglingur eftir nýtt lyf eða stærri skammt þarf að skoða strax. Hringdu í 112 ef ástandið er alvarlegt.',
    },
    {
      t: 'Hitinn', h: 'Hættan kemur frá vöðvunum', x: 'Vöðvar sem vinna án hvíldar búa til hita. Í alvarlegum tilvikum er það hitinn sem skaðar líffærin.', b: 'Go 1059', vissa: 'stadfest', sena: 'Hitinn',
      kostir: [
        { n: 'Hvíld', x: 'Vöðvi í hvíld býr til lítinn hita.' },
        { n: 'Kippir', x: 'Stöðugir kippir og stífni eru eins og áreynsla sem hættir ekki.', b: 'Go 1059' },
        { n: 'Ofhitnun', x: 'Mjög hár hiti skemmir prótein og ensím. Vöðvar, nýru, lifur og blóðstorknun geta þá bilað.', b: 'Go 1059' },
      ],
      smatt: 'Hitamælirinn sýnir hugmyndina en ekki ákveðnar gráður.',
    },
    {
      t: 'Tíminn', h: 'Oftast hratt', x: 'Þetta kemur yfirleitt miklu hraðar en illkynja sefunarheilkenni, sem líkist því.', b: 'Go 1059', r: ['ser_yfir'], vissa: 'liklegt', sena: 'Timinn',
      lykill: [['#f0b050', 'Serótónínheilkenni'], ['#9a8ae8', 'Illkynja sefunarheilkenni']],
      kostir: [
        { n: 'Serótónín', x: 'Kemur oft á nokkrum klukkustundum og gengur hjá flestum yfir innan sólarhrings frá því að lyfinu er hætt.', b: 'Go 1059' },
        { n: 'Illkynja sefunar', x: 'Kemur á dögum eða vikum og getur varað í allt að tvær vikur.', b: 'Go 1059' },
      ],
      smatt: 'Lyf sem eru lengi í líkamanum geta lengt þetta. Línurnar sýna dæmigerðan gang.',
    },
    {
      t: 'Meðferð', h: 'Að taka álagið af', x: 'Mikilvægast er að stöðva lyfin sem ollu þessu og kæla líkamann.', b: 'Go 1059', vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Lyfin stöðvuð', x: 'Þá lækkar serótónínið af sjálfu sér. Hjá flestum duga þá góð umönnun og eftirlit.', b: 'Go 218, 1059' },
        { n: 'Kæling og ró', x: 'Líkaminn er kældur og róandi lyf slaka á vöðvunum. Þá hætta þeir að búa til hita.', b: 'Go 1059' },
        { n: 'Viðtakar varðir', x: 'Sýpróheptadín er gamalt ofnæmislyf sem sest á serótónínviðtaka. Það er stundum gefið en gögnin eru fá.', b: 'Go 218, 1059' },
      ],
      smatt: 'Þetta er gert á sjúkrahúsi.',
    },
    {
      t: 'Hve margir', h: 'Sjaldgæft', x: 'Í bandarískri rannsókn fengu 1 til 2 af hverjum 1000 sem tóku serótónínlyf þetta á einu ári.', r: ['ser_yfir'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Væg tilvik eru líklega fleiri því þau eru oft ekki greind.',
    },
  ],
  breytt: [
    { n: 'Alltaf hiti', adur: 'Það er ekki serótónínheilkenni nema hitinn sé hár.', nu: 'Í safni 234 tilvika voru 36 af hverjum 100 aldrei með yfir 38 stiga hita. Það gilti líka um sum alvarleg tilvik.', vissa: 'liklegt', r: ['ser_yfir'] },
    { n: 'Aðeins MAO-hemlar', adur: 'Alvarleg tilvik verða nær eingöngu með MAO-hemlum.', nu: 'Þeir auka hættuna mikið en komu aðeins við sögu í 41 af hverjum 100 alvarlegum tilvikum.', vissa: 'liklegt', r: ['ser_yfir'] },
    { n: 'Alltaf á fáum klukkustundum', adur: 'Hröð byrjun er skilyrði.', nu: 'Eftir ofskömmtun kemur þetta oft innan sex klukkustunda. Við venjulega lyfjameðferð liðu oftar en ekki meira en 24.', vissa: 'liklegt', r: ['ser_yfir'] },
  ],
  spurn: [
    { q: 'Hvað veldur serótónínheilkenni?', o: ['Of mikil örvun serótónínviðtaka', 'Skortur á serótóníni', 'Of mikið dópamín', 'Bakteríusýking'], x: 'Oftast vegna tveggja eða fleiri lyfja saman.', b: 'Go 218, 1058' },
    { q: 'Hvar eru kippirnir oftast mestir?', o: ['Í fótunum', 'Í andlitinu', 'Í höndunum', 'Í hálsinum'], x: 'Þetta hjálpar til við að þekkja heilkennið.', b: 'Go 1059' },
    { q: 'Hvað gera MAO-hemlar?', o: ['Stöðva niðurbrot serótóníns', 'Loka serótónínviðtökum', 'Eyða serótóníni', 'Kæla líkamann'], x: 'Með SSRI-lyfi getur serótónínið þá orðið mjög mikið.', b: 'GG 412; Go 1058' },
    { q: 'Hvaðan kemur hitinn aðallega?', o: ['Frá vöðvum sem vinna án hvíldar', 'Frá sýkingu', 'Frá lifrinni', 'Frá húðinni'], x: 'Þess vegna hjálpar að slaka á vöðvunum.', b: 'Go 1059' },
    { q: 'Hve lengi varir þetta oftast eftir að lyfinu er hætt?', o: ['Innan við sólarhring', 'Tvær vikur', 'Þrjá mánuði', 'Alla ævi'], x: 'Lengur ef lyfið er lengi í líkamanum.', b: 'Go 1059' },
    { q: 'Hvað er mikilvægast í meðferðinni?', o: ['Að stöðva lyfin og kæla', 'Að gefa meira serótónín', 'Að gefa sýklalyf', 'Að bíða heima'], x: 'Þetta er bráðatilvik þegar það er alvarlegt.', b: 'Go 1059' },
  ],
}
