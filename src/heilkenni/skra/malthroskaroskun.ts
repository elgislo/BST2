import type { Heilkenni } from '../gerd'

export const malthroskaroskun: Heilkenni = {
  id: 'malthroskaroskun', n: 'Málþroskaröskun', lina: 'Þegar málið lærist hægar og erfiðleikarnir fylgja áfram', litur: '#7fe0a0', leit: 'málþroskaröskun málþroski dld developmental language disorder sértæk málþroskaröskun sli málhömlun seint til máls orðaforði',
  skref: [
    {
      t: 'Hvar', h: 'Málið sjálft er erfitt', x: 'Málþroskaröskun er taugaþroskaröskun. Erfitt er að læra, skilja eða nota mál og það háir fólki í daglegu lífi. Um 7,6% barna við upphaf skóla eru með hana, um tvö í hverjum 30 barna bekk. Smelltu á stað.', r: ['malt_heiti', 'malt_algengi'], vissa: 'stadfest',
      stadir: [
        { id: 'broca', n: 'Broca-svæði', p: [0.4, 7.4, 0.5], hl: 90, sv: 'blettur', d: 7, m: 'Mótar setningar', med: { h: 'Mótar setningar', x: 'Hér verður til áætlun um orð og stuttar setningar.', b: '255; Gu 700' } },
        { id: 'djup', n: 'Djúpkjarnar', p: [-0.3, 7.15, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Læra mynstur', med: { h: 'Læra mynstur', x: 'Djúpkjarnar hjálpa heilanum að læra runur og venjur. Þar finnst skýrasti munurinn í málþroskaröskun.', b: 'Gu 691', r: ['malt_safn', 'malt_myli'] } },
        { id: 'wernicke', n: 'Wernicke-svæði', p: [0.5, 6.85, -0.2], hl: 90, sv: 'blettur', d: 7, m: 'Túlkar mál', med: { h: 'Túlkar mál', x: 'Hér fá orðin merkingu, hvort sem þau eru heyrð eða lesin.', b: '255; Gu 699, 701' } },
      ],
    },
    {
      t: 'Setningin', h: 'Merkingin er á þremur stöðum', x: 'Til að skilja setningu þarf að þekkja orðin, endingarnar og röðina.', vissa: 'stadfest', r: ['malt_heiti'], sena: 'Setningin',
      kostir: [
        { n: 'Orðin', x: 'Börn með málþroskaröskun læra ný orð að jafnaði hægar en jafnaldrar og þurfa að heyra þau oftar.', r: ['malt_ord'] },
        { n: 'Endingarnar', x: 'Í ensku eru endingar mjög erfiðar. Í íslenskri rannsókn voru börn með málþroskaröskun með aðeins fleiri beygingarvillur en hóparnir sköruðust mikið.', r: ['malt_island', 'malt_island2'] },
        { n: 'Röðin', x: 'Horfðu á hvernig sömu orðin segja aðra sögu. Flóknar setningar reyna meira á börn með málþroskaröskun en einfaldar.', r: ['malt_flokid'] },
      ],
    },
    {
      t: 'Fyrirmælin', h: 'Að geyma setninguna á meðan', x: 'Löng setning þarf pláss í vinnsluminni þangað til merkingin er komin. Finndu muninn á stuttum og flóknum fyrirmælum.', r: ['malt_flokid'], vissa: 'stadfest', sena: 'Fyrirmaeli', leikur: 'Fyrirmaelaleikur',
      smatt: 'Leikurinn sýnir hvað gerir fyrirmæli erfið. Hann segir ekkert um hvort einhver er með málþroskaröskun.',
    },
    {
      t: 'Bullorð', h: 'Hópar sem skarast', x: 'Að herma eftir bullorði, eins og „perlogan“, reynir á minni fyrir hljóð. Meðaltal barna með málþroskaröskun er mun lægra, en sum þeirra ná jafn langt og önnur börn.', r: ['malt_bull'], vissa: 'stadfest', sena: 'sam/Dreifing', stilling: { d: 1.27, a: 'Með málþroskaröskun', b: 'Aðrir', m: 'Bullorð rétt' }, leikur: 'sam/Giskad',
      smatt: 'Kúlurnar eru tilbúnar eftir mældum meðalmun í 23 rannsóknum. Eitt próf dugar ekki til greiningar.',
    },
    {
      t: 'Heilinn', h: 'Hringrásin sem lærir mynstur', x: 'Mál er fullt af mynstrum sem við lærum án þess að taka eftir því. Djúpkjarnar vinna með heilaberkinum að því.', b: 'Gu 691', r: ['malt_kenning'], vissa: 'liklegt', sena: 'Hringrasin',
      lykill: [['#7fe0a0', 'Frá Broca-svæði'], ['#8fa4ff', 'Um djúpkjarna og til baka']],
      kostir: [
        { n: 'Aðrir', x: 'Mýli einangrar taugasímana og boðin berast hratt um hringrásina.', b: '228; Gu 67, 68' },
        { n: 'Með málþroskaröskun', x: 'Safngreining á 22 rannsóknum fann mun á djúpkjörnum í öllum hópum þar sem þeir voru skoðaðir. Nákvæmari myndir af 33 börnum bentu til að minna væri af mýli í rófukjarna.', r: ['malt_safn', 'malt_myli'] },
      ],
      smatt: 'Þykktin og hraðinn eru ýkt til skýringar. Munurinn er meðaltal og sést ekki hjá öllum.',
    },
    {
      t: 'Erfðirnar', h: 'Oftast mörg gen saman', x: 'Tvíburarannsókn sýndi að erfiðleikar með hljóðaminni og sagnbeygingu erfast, og að mestu óháð hvort öðru.', r: ['malt_tvib'], vissa: 'stadfest', sena: 'sam/Genin', stilling: { n: 80, merki: 'Margir staðir saman' },
      kostir: [
        { n: 'Eitt gen', x: 'Breyting í FOXP2 veldur alvarlegri tal- og málröskun sem erfist ríkjandi. Hún fannst í einni fjölskyldu og er mjög sjaldgæf.', r: ['malt_foxp2'] },
        { n: 'Mörg gen', vissa: 'liklegt', x: 'Í danskri rannsókn á rúmlega 25.000 manns skýrðu algengar breytingar í erfðamenginu um 27 til 52% af muninum.', r: ['malt_erfdir'] },
      ],
      smatt: 'Fjöldi punkta og hæð súlunnar eru til skýringar, ekki mæld gildi.',
    },
    {
      t: 'Í gegnum lífið', h: 'Seint til máls er ekki það sama', x: 'Um 13% tveggja ára barna eru sein til máls. Fylgdu tíu þeirra eftir.', r: ['malt_seint'], vissa: 'stadfest', sena: 'Aldur', sledi: 'Aldur', horn: { fra: [0, 0.6, 13], a: [0, 0, 0] },
      lykill: [['#7fc9a0', 'Málið er seint'], ['#5a7a88', 'Málið er innan marka']],
      kostir: [
        { n: '2 ára', x: 'Öll tíu eru sein til máls. Ekki er hægt að sjá með vissu hver þeirra ná hinum.', r: ['malt_seint', 'malt_spa'] },
        { n: '7 ára', x: 'Flest hafa náð jafnöldrum. Um 20% voru undir viðmiðum í máli, en 11% þeirra sem byrjuðu að tala á venjulegum tíma.', r: ['malt_sjo'] },
        { n: 'Fullorðin', x: 'Málþroskaröskun fylgir oftast áfram. Í kanadískri rannsókn var skólagangan styttri að meðaltali við 25 ára aldur, en fólk mat lífsgæði sín jafn góð og aðrir.', r: ['malt_25'] },
      ],
      smatt: 'Fólkið á myndinni er tilbúið.',
    },
    {
      t: 'Stuðningur', h: 'Málið má styrkja', x: 'Þjálfun bætir oftar það sem barn segir en það sem það skilur. Rannsóknirnar eru misjafnar að gæðum.', r: ['malt_medferd'], vissa: 'liklegt', sena: 'Studningur',
      kostir: [
        { n: 'Endurtaka rétt', x: 'Fullorðinn endurtekur það sem barnið sagði, í réttri mynd, án þess að leiðrétta. Safngreining fann góð áhrif á málfræði hjá börnum með málerfiðleika.', r: ['malt_recast'] },
        { n: 'Í skólanum', x: 'Í enskri rannsókn fengu 8 til 9 ára börn með veika málfærni þjálfun í 20 vikur. Þau tóku meiri framförum en samanburðarhópurinn, líka í ritun. Málerfiðleikar geta líka komið fram í lesskilningi.', r: ['malt_skoli', 'malt_les'] },
        { n: 'Líðan', x: 'Unglingar með málþroskaröskun finna oftar fyrir kvíða og depurð en aðrir. Þá skiptir stuðningur við líðan líka máli.', r: ['malt_kvidi'] },
      ],
      hlekkir: [['#/heilkenni/lesroskun', 'Lesröskun fylgir oft'], ['#/heilkenni/stam', 'Stam']],
      smatt: 'Myndirnar eru til skýringar.',
    },
  ],
  breytt: [
    { n: 'Greind', adur: 'Greindin varð að mælast í meðallagi til að barn fengi greininguna.', nu: 'Sú krafa er farin. Málið er jafn erfitt og stuðningurinn jafn þarfur hvort sem greind mælist í meðallagi eða aðeins neðar.', vissa: 'stadfest', r: ['malt_heiti', 'malt_algengi'] },
    { n: 'Heitið', adur: 'Röskunin hét mörgum nöfnum, til dæmis sértæk málröskun.', nu: 'Árið 2017 sammæltust 57 sérfræðingar um heitið developmental language disorder. Á íslensku er það málþroskaröskun.', vissa: 'stadfest', r: ['malt_heiti', 'malt_heiti2'] },
    { n: 'Heimilið', adur: 'Barnið er seint til máls af því að foreldrarnir tala ekki nóg við það.', nu: 'Í rannsókn á 1.766 tveggja ára börnum tengdist seinkunin hvorki uppeldisháttum né menntun foreldra. Ættarsaga skipti máli.', vissa: 'liklegt', r: ['malt_seint'] },
    { n: 'Tvö tungumál', adur: 'Börn með málþroskaröskun ættu aðeins að læra eitt mál.', nu: 'Í lítilli rannsókn gekk tvítyngdum börnum með málþroskaröskun jafn vel í málfræði og eintyngdum börnum með sömu röskun.', vissa: 'liklegt', r: ['malt_tvitunga'] },
  ],
  spurn: [
    { q: 'Hvar í heilanum er munurinn skýrastur í málþroskaröskun?', o: ['Í djúpkjörnum', 'Í heilaköngli', 'Í mænukylfu', 'Í sjónberki'], x: 'Safngreining frá 2024 fann mun í djúpkjörnum í öllum hópum þar sem þeir voru skoðaðir.', r: ['malt_safn'] },
    { q: 'Hvers vegna eru löng og flókin fyrirmæli erfið?', o: ['Þau reyna á vinnsluminnið', 'Þau reyna á sjónina', 'Þau eru sögð of hátt', 'Þau reyna á fínhreyfingar'], x: 'Setninguna þarf að geyma þangað til merkingin er komin.', r: ['malt_flokid'] },
    { q: 'Hvað er rétt um börn sem eru sein til máls við tveggja ára aldur?', o: ['Flest ná jafnöldrum fyrir skólaaldur', 'Þau fá öll málþroskaröskun', 'Þau læra aldrei að lesa', 'Foreldrar þeirra tala of lítið'], x: 'Við 7 ára aldur var meðaltal hópsins innan marka, en fleiri voru þó undir viðmiðum en hjá öðrum.', r: ['malt_sjo'] },
    { q: 'Hvað gerir mýli?', o: ['Einangrar taugasíma svo boðin berast hraðar', 'Geymir orðaforða', 'Myndar taugaboðefni', 'Verndar heilann gegn sýkingum'], x: 'Mýlið er vafið utan um símann og boðin stökkva á milli bútanna.', b: '228; Gu 67, 68' },
    { q: 'Hvað er að endurtaka rétt, eins og gert er í málþjálfun?', o: ['Að segja setningu barnsins aftur í réttri mynd', 'Að láta barnið segja orðið tíu sinnum', 'Að benda á villuna', 'Að skrifa orðið niður'], x: 'Barn segir „hann hlaupti“ og fullorðinn svarar „já, hann hljóp hratt“.', r: ['malt_recast'] },
    { q: 'Hvaða gen tengist sjaldgæfri og alvarlegri tal- og málröskun?', o: ['FOXP2', 'BRCA1', 'CFTR', 'HTT'], x: 'Breytingin fannst í þremur kynslóðum sömu fjölskyldu.', r: ['malt_foxp2'] },
  ],
}
