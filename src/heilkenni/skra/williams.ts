import type { Heilkenni } from '../gerd'

export const williams: Heilkenni = {
  id: 'williams', n: 'Williams', lina: 'Lítinn bút vantar á litning 7', litur: '#7ab898', leit: 'williams beuren syndrome 7q11.23 elastín elastin ELN GTF2I litningur 7 úrfelling supravalvular aortic stenosis hypercalcemia',
  skref: [
    {
      t: 'Búturinn', h: 'Um 26 gen vantar', x: 'Við eigum tvö eintök af litningi 7. Í Williams vantar lítinn bút á annað þeirra. Genin þar eru þá aðeins til í einu eintaki.', r: ['wil_fish', 'wil_gtf2i'], vissa: 'stadfest', sena: 'Buturinn',
      lykill: [['#7ab898', 'Litningur 7'], ['#ffb84a', 'Búturinn']],
      kostir: [
        { n: 'Heill', x: 'Báðir litningar eru með allan bútinn.' },
        { n: 'Williams', x: 'Búturinn er um 1,5 til 1,8 milljónir basapara og situr á langa arminum.', r: ['wil_fish'] },
      ],
      smatt: 'Búturinn er sýndur mun stærri en hann er.',
    },
    {
      t: 'Orsökin', h: 'Röng pörun', x: 'Sitt hvorum megin við bútinn eru nær eins raðir. Þegar kynfrumur verða til geta litningarnir parast skakkt þar.', r: ['wil_gtf2i'], vissa: 'stadfest', sena: 'Skorin',
      lykill: [['#b080d8', 'Nær eins raðir'], ['#ffb84a', 'Gen á öðrum litningnum'], ['#e09a50', 'Gen á hinum']],
      kostir: [
        { n: 'Rétt pörun', x: 'Sömu raðir liggja saman og ekkert tapast.' },
        { n: 'Skökk pörun', x: 'Aftari röðin á öðrum litningnum parast við fremri röðina á hinum.', r: ['wil_gtf2i'] },
        { n: 'Útkoman', x: 'Á öðrum litningnum vantar bútinn og á hinum er hann tvöfaldur. Tvöföldun er annað heilkenni þar sem tal og félagsleg samskipti eru oft erfið.', r: ['wil_gtf2i'] },
      ],
      smatt: 'Genin eru um 26 en aðeins fjögur eru teiknuð.',
      hlekkir: [['#/heilkenni/digeorge', '22q11: annar bútur sem týnist']],
    },
    {
      t: 'Æðaveggurinn', h: 'Of lítið elastín', x: 'Eitt genanna er uppskrift að elastíni, sem lætur slagæðar þenjast og dragast saman. Með einu eintaki verður minna til af því.', b: 'Ro 64; Al 140', r: ['wil_frumur'], vissa: 'stadfest', sena: 'Veggurinn',
      lykill: [['#e0b04a', 'Elastín'], ['#c8607a', 'Vöðvafrumur'], ['#d04040', 'Blóð']],
      kostir: [
        { n: 'Flestir', x: 'Þykkir elastínþræðir gefa eftir við hvern hjartslátt.', b: 'Ro 64' },
        { n: 'Williams', x: 'Þræðirnir eru þynnri og vöðvafrumum fjölgar á móti. Veggurinn verður þykkur og stífur.', r: ['wil_frumur', 'wil_elastin'] },
      ],
      smatt: 'Myndin sýnir þversnið af ósæð. Fjöldi laga er einfaldaður.',
      hlekkir: [['#/heilkenni/marfan', 'Marfan: annar galli í teygjuþráðum']],
    },
    {
      t: 'Þrengslin', h: 'Rétt fyrir ofan ósæðarlokuna', x: 'Ósæðin þrengist oft eins og stundaglas þar sem hún kemur frá hjartanu. Lokan sjálf getur verið í lagi.', r: ['wil_hjarta'], vissa: 'stadfest', sena: 'Threngslin',
      kostir: [
        { n: 'Víð æð', x: 'Blóðið streymir óhindrað upp ósæðina.' },
        { n: 'Þrengsli', x: 'Blóðið þýtur í gegn og ókyrrist fyrir ofan. Vinstra hvolfið þykknar af álaginu.', r: ['wil_hjarta'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Hjartað, andlitið og skynjunin', x: 'Smelltu á staðina.', r: ['wil_fish'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.2, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Sterkt mál', med: { h: 'Heili', x: 'Þroski er hægari og flest eru með væga eða miðlungs þroskahömlun. Málið er oft sterkt en erfiðara að átta sig á formum og rými.', r: ['wil_frumur', 'wil_fish'] } },
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Stjörnumynstur', med: { h: 'Augu', x: 'Lithimnan er oft með stjörnulaga mynstri. Það sést best í ljósum augum. Margir eru líka rangeygir.', r: ['wil_augu'] } },
        { id: 'andlit', n: 'Andlit', p: [-0.3, 6.45, 0.6], hl: -90, sv: 'blettur', d: 7, m: 'Fullar varir', med: { h: 'Andlit', x: 'Munnurinn er breiður, varirnar fullar og bilið frá nefi að vör langt.', r: ['wil_fish'] } },
        { id: 'eyru', n: 'Heyrn', p: [-0.55, 6.95, 0], hl: -90, sv: 'blettur', d: 7, m: 'Næm fyrir hljóðum', med: { h: 'Heyrn', x: 'Hávaði sem aðrir taka varla eftir getur verið mjög óþægilegur.', r: ['wil_frumur', 'wil_hjarta'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Þröngar æðar', med: { h: 'Hjarta', x: 'Ósæðin er oftast þröng fyrir ofan lokuna. Lungnaslagæðar geta líka verið þröngar.', r: ['wil_fish', 'wil_hjarta'] } },
        { id: 'kalk', n: 'Kalk', p: [0.35, 0.6, 0.4], hl: 90, sv: 'blettur', d: 8, m: 'Stundum of hátt', med: { h: 'Kalk í blóði', x: 'Kalk í blóði getur hækkað, einkum á fyrstu árunum. Ástæðan er ekki þekkt.', r: ['wil_augu', 'wil_fish'] } },
      ],
    },
    {
      t: 'Samskiptin', h: 'Mikill áhugi á fólki', x: 'Mörg börn með Williams dragast að öllum, líka ókunnugum. Það þýðir ekki að samskiptin séu alltaf auðveld.', r: ['wil_frumur', 'wil_felag'], vissa: 'stadfest', sena: 'Samskiptin',
      kostir: [
        { n: 'Áhuginn', x: 'Þau sækja mikið í tengsl og sýna oft mikla samkennd.', r: ['wil_fish'] },
        { n: 'Samtalið', x: 'Orðaforðinn er góður. Erfiðara getur verið að lesa vísbendingar, skiptast á og halda þræði.', r: ['wil_felag'] },
      ],
      lykill: [['#7ad8b0', 'Orð'], ['#e87a70', 'Vísbendingar']],
    },
    {
      t: 'Genin', h: 'Hvert gen á sinn þátt', x: 'Sumir missa minni bút og fá þá aðeins hluta einkennanna. Þannig hefur verið hægt að giska á hvað hvert gen gerir.', r: ['wil_gtf2i', 'wil_frumur'], vissa: 'liklegt', sena: 'Genin',
      kostir: [
        { n: 'ELN', x: 'Uppskrift að elastíni. Skortur á því þrengir æðarnar.', r: ['wil_gtf2i'], vissa: 'stadfest' },
        { n: 'LIMK1', x: 'Tengist því að átta sig á formum og rými.', r: ['wil_fish'], vissa: 'liklegt' },
        { n: 'GTF2I', x: 'Tengist líklega félagslyndinu. Dæmin eru þó fá og ekki öll á sömu leið.', r: ['wil_gtf2i'], vissa: 'ovist' },
      ],
      smatt: 'Röðin er einfölduð en GTF2I er við annan enda bútsins.',
    },
    {
      t: 'Tölurnar', h: 'Hjarta og æðar oftast', x: 'Tölurnar eru úr samantekt á 205 manns með Williams.', r: ['wil_fish'], vissa: 'liklegt', sena: 'Tolur',
      kostir: [
        { n: 'Hjarta og æðar', x: 'Um 85 af hverjum 100 voru með breytingu þar.', r: ['wil_fish'] },
        { n: 'Þröng ósæð', x: 'Um 62 af hverjum 100.', r: ['wil_fish'] },
        { n: 'Þröng lungnaslagæð', x: 'Um 31 af hverjum 100.', r: ['wil_fish'] },
      ],
      smatt: 'Fólkið var valið úr birtum greinum svo hlutföllin geta verið önnur í heild.',
    },
    {
      t: 'Greiningin', h: 'Leitað að elastíngeninu', x: 'Búturinn er of lítill til að sjást vel í venjulegri smásjárskoðun. Þess vegna er leitað beint að honum.', r: ['wil_fish', 'wil_augu'], vissa: 'stadfest', sena: 'Greiningin',
      kostir: [
        { n: 'Litningarannsókn', x: 'Litningarnir geta litið eins út þótt bútinn vanti.', r: ['wil_augu'] },
        { n: 'FISH', x: 'Lýsandi merki sest á elastíngenið. Ef það vantar lýsir aðeins annar litningurinn þar.', r: ['wil_fish'] },
      ],
      smatt: 'Bláa merkið er til viðmiðunar og sést á báðum.',
    },
    {
      t: 'Fjöldinn', h: 'Einn af 7.500 til 25.000', x: 'Heimildum ber ekki saman um hve algengt þetta er.', r: ['wil_fish', 'wil_hjarta'], vissa: 'ovist', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'Árið 1961 var fjórum börnum lýst með sömu þrengslin og svipað andlit. Enginn vissi hvað tengdi það saman.', nu: 'Árið 1993 fannst að búturinn með elastíngeninu vantar.', vissa: 'stadfest', r: ['wil_hjarta', 'wil_fish'] },
    { n: 'Lýsingin', adur: 'Andlitinu var líkt við álfa.', nu: 'Mælt er með að lýsa hverju atriði fyrir sig. Orðið segir lítið og andlitin eru ólík.', vissa: 'stadfest', r: ['wil_fish'] },
    { n: 'Einhverfa', adur: 'Williams var talið andstæða einhverfu.', nu: 'Hluti fólks með Williams er líka með einkenni einhverfu.', vissa: 'liklegt', r: ['wil_felag', 'wil_gtf2i'] },
  ],
  spurn: [
    { q: 'Hvaða litning vantar bút á?', o: ['Litning 7', 'Litning 5', 'Litning 15', 'Litning 22'], x: 'Búturinn er á langa arminum.', r: ['wil_fish'] },
    { q: 'Hvaða prótein verður of lítið af í æðaveggnum?', o: ['Elastín', 'Keratín', 'Blóðrauði', 'Insúlín'], x: 'Það lætur æðar þenjast og dragast saman.', b: 'Ro 64', r: ['wil_frumur'] },
    { q: 'Hvar þrengist ósæðin oftast?', o: ['Rétt fyrir ofan ósæðarlokuna', 'Við nýrun', 'Í kviðnum', 'Inni í vinstra hvolfi'], x: 'Lokan sjálf getur verið í lagi.', r: ['wil_hjarta'] },
    { q: 'Hvernig týnist búturinn?', o: ['Litningarnir parast skakkt þegar kynfruma verður til', 'Við sýkingu', 'Af skorti á kalki', 'Hann eyðist með aldrinum'], x: 'Nær eins raðir sitt hvorum megin við bútinn ruglast saman.', r: ['wil_gtf2i'] },
    { q: 'Hvað lýsir samskiptum margra með Williams?', o: ['Þau sækja mikið í fólk', 'Þau forðast fólk', 'Þau tala aldrei', 'Þau þekkja ekki andlit'], x: 'Samtölin geta samt verið erfið.', r: ['wil_felag'] },
    { q: 'Hvað getur hækkað í blóði ungra barna með Williams?', o: ['Kalk', 'Járn', 'Þvagsýra', 'Testósterón'], x: 'Það er algengast á fyrstu árunum.', r: ['wil_augu'] },
  ],
}
