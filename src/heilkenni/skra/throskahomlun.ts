import type { Heilkenni } from '../gerd'

export const throskahomlun: Heilkenni = {
  id: 'throskahomlun', n: 'Þroskahömlun', lina: 'Lengur að læra, og réttur stuðningur breytir miklu', litur: '#8fc4ff', leit: 'þroskahömlun intellectual disability id þroskaraskanir greindarvísitala greind iq aðlögunarfærni nýburaskimun pku fenílketónúría joðskortur griplunabbar stuðningsþörf',
  skref: [
    {
      t: 'Hvar', h: 'Upptökin eru ekki alltaf í heilanum', x: 'Þroskahömlun er taugaþroskaröskun. Það tekur lengri tíma að læra og skilja og fólk þarf aðstoð í daglegu lífi. Orsakirnar eru margar. Smelltu á stað.', b: 'Me 50', r: ['throsk_faerni', 'throsk_gerd'], vissa: 'stadfest',
      stadir: [
        { id: 'ennisblad', n: 'Ennisblað', p: [0.3, 7.3, 0.7], hl: -90, sv: 'blettur', d: 7, m: 'Skipulag og ákvarðanir', med: { h: 'Skipulag og ákvarðanir', x: 'Fremsti hluti framheilans er lykilstaður fyrir ákvarðanir og skipulag. Hvort tveggja er oft erfiðara með þroskahömlun.', b: 'Me 78', r: ['throsk_faerni'] } },
        { id: 'dreki', n: 'Dreki', p: [0.36, 6.95, 0.05], hl: 90, sv: 'blettur', d: 7, m: 'Nýjar minningar', med: { h: 'Nýjar minningar', x: 'Drekinn býr til nýjar minningar. Nám tekur oft lengri tíma með þroskahömlun.', b: 'Me 75' } },
        { id: 'skjald', n: 'Skjaldkirtill', p: [0.12, 5.45, 0.42], hl: 90, sv: 'blettur', d: 7, m: 'Hormón sem heilinn þarf', med: { h: 'Hormón sem heilinn þarf', x: 'Heilinn þroskast ekki rétt án T4 á fyrstu mánuðum ævinnar. Þess vegna er leitað að skorti í blóði nýbura.', b: 'GG 1139, 1145' } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Ensím sem vantar í PKU', med: { h: 'Ensím sem vantar í PKU', x: 'Lifrin breytir amínósýrunni fenýlalaníni. Ef ensímið vantar safnast hún upp og skaðar heila sem er að þroskast.', b: 'GG 351; Ro 227' } },
      ],
      hlekkir: [['#/heilkenni/down', 'Down-heilkenni'], ['#/heilkenni/brotgjarnx', 'Heilkenni brotgjarns X']],
    },
    {
      t: 'Þrjú skilyrði', h: 'Talan ein dugar ekki', x: 'Þrennt þarf að eiga við í einu: greindin er mun lægri en hjá flestum, dagleg færni er líka minni og hvort tveggja kom fram í æsku.', r: ['throsk_faerni'], vissa: 'stadfest', sena: 'Skilyrdi',
      lykill: [['#8fc4ff', 'Uppfyllir skilyrðið']],
      kostir: [
        { n: 'Greind', x: 'Flestir eru nálægt meðaltalinu 100. Mörkin eru um 70, tveimur staðalfrávikum neðar.', r: ['throsk_gerd'] },
        { n: 'Aðlögunarfærni', x: 'Það sem þarf til að bjarga sér: hugtök eins og lestur og peningar, samskipti við aðra og dagleg verk.', r: ['throsk_faerni'] },
        { n: 'Frá æsku', x: 'Þroskahömlun byrjar á þroskaárunum. Ef færni tapast á fullorðinsárum heitir það öðru nafni.', r: ['throsk_faerni'] },
      ],
      smatt: 'Kúlurnar sýna dreifinguna í grófum dráttum.',
    },
    {
      t: 'Stuðningur', h: 'Bilið er það sem skiptir máli', x: 'Verkefnin í umhverfinu gera kröfur. Stuðningur brúar bilið á milli þeirra og þess sem manneskjan getur ein.', r: ['throsk_studn'], vissa: 'stadfest', sena: 'Bruin',
      kostir: [
        { n: 'Án stuðnings', x: 'Bilið stoppar manneskjuna, jafnvel þótt hún geti flest annað.', r: ['throsk_studn'] },
        { n: 'Réttur stuðningur', x: 'Aðstoðin er sniðin að hverjum og einum. Sumir þurfa hjálp með peninga, aðrir allan sólarhringinn. Stuðningsþörfin spáir fyrir um lífsgæði.', r: ['throsk_studn'] },
        { n: 'Minna bil', x: 'Líka má breyta umhverfinu, til dæmis með skýrum myndum, einföldum texta og meiri tíma.', r: ['throsk_lesid'], vissa: 'liklegt' },
      ],
      smatt: 'Brúin er til skýringar.',
    },
    {
      t: 'Griplunabbar', h: 'Nám breytir lögun taugafrumna', x: 'Á griplunum eru örsmáir nabbar sem taka við boðum. Þeir stækka og breyta um lögun þegar við lærum.', b: 'Me 50', r: ['throsk_gripl'], vissa: 'stadfest', sena: 'Nabbarnir',
      lykill: [['#ffb070', 'Griplunabbar'], ['#8fc4ff', 'Boð berst']],
      kostir: [
        { n: 'Algengur þroski', x: 'Mjóir nabbar verða að breiðum sveppum. Stórir nabbar halda því sem lærðist.', b: 'Me 50' },
        { n: 'Með þroskahömlun', x: 'Nabbarnir eru oft smáir og óþroskaðir. Annaðhvort ná þeir ekki að stækka eða þeir haldast ekki stórir.', b: 'Me 50', r: ['throsk_gripl'] },
      ],
      smatt: 'Þetta hefur helst sést í vissum heilkennum, svo sem Down-heilkenni, Rett-heilkenni og heilkenni brotgjarns X. Það er ekki víst að það eigi við um alla.',
    },
    {
      t: 'Orsakir', h: 'Oftar finnst skýring en áður', x: 'Mörg gen koma við sögu en líka umhverfið. Stundum finnst engin orsök.', r: ['throsk_gerd', 'throsk_gen'], vissa: 'stadfest', sena: 'Hundrad',
      kostir: [
        { n: 'Hve margir', x: 'Um 1 af hverjum 100 er með þroskahömlun, samkvæmt 52 rannsóknum. Hún er algengari þar sem fátækt er meiri.', r: ['throsk_algengi'] },
        { n: 'Mikil þroskahömlun', x: 'Áætlað er að orsök í erfðaefninu finnist hjá um 62 af hverjum 100. Oftast er breytingin ný og foreldrarnir eru ekki með hana.', r: ['throsk_gen', 'throsk_denovo'] },
        { n: 'Allur hópurinn', x: 'Í rannsókn á 371 manns með þroskahömlun eða seinkaðan þroska fannst orsök í erfðaefninu hjá 27 af hverjum 100.', r: ['throsk_gen2'] },
      ],
      smatt: 'Væg þroskahömlun fer meira eftir umhverfinu, svo sem menntun móður og aðgangi að skóla og heilsugæslu.',
      hlekkir: [['#/heilkenni/fasd', 'FASD, áfengi á meðgöngu']],
    },
    {
      t: 'Fyrirbyggt', h: 'Nokkrir blóðdropar', x: 'Sumar orsakir má finna strax eftir fæðingu. Þá er hægt að grípa inn í áður en heilinn verður fyrir skaða.', b: 'GG 1145; Ro 227', r: ['throsk_skimun'], vissa: 'stadfest', sena: 'Skimunin',
      kostir: [
        { n: 'Blóðprufa', x: 'Dropar úr hæl barnsins fara á pappírsspjald. Í mörgum löndum er þetta gert við alla nýbura.', b: 'GG 1145; Ro 227', r: ['throsk_skimun'] },
        { n: 'T4 vantar', x: 'Ef barnið fær hormónið á fyrstu tveimur vikunum getur þroskinn orðið eins og hjá öðrum. Of seint er ekki hægt að snúa skaðanum við.', b: 'GG 1145' },
        { n: 'PKU', x: 'Fenýlalanín úr mat safnast upp og truflar þroska heilans. Sérstakt mataræði frá byrjun kemur í veg fyrir það.', b: 'Ro 227' },
        { n: 'Joð', x: 'Skjaldkirtillinn býr til T4 úr joði. Joðskortur er algengasta orsökin í heiminum sem hægt er að fyrirbyggja.', b: 'GG 1129', r: ['throsk_jod'] },
      ],
    },
    {
      t: 'Heilsan', h: 'Veikindi sem gleymast', x: 'Fólk með þroskahömlun deyr að meðaltali um 20 árum fyrr en aðrir. Sum dauðsföllin hefði mátt koma í veg fyrir.', r: ['throsk_aevi'], vissa: 'stadfest', sena: 'Heilsan',
      kostir: [
        { n: 'Flogaveiki', x: 'Um 22 af hverjum 100 eru með flogaveiki, og fleiri eftir því sem þroskahömlunin er meiri.', r: ['throsk_flog'] },
        { n: 'Geðraskanir', x: 'Um þriðjungur er líka með geðröskun, svo sem þunglyndi eða kvíða. Tölurnar eru þó mjög misjafnar milli rannsókna.', r: ['throsk_ged'] },
        { n: 'Falin einkenni', x: 'Stundum er breytt hegðun skrifuð á þroskahömlunina þegar hún stafar af verk eða öðrum veikindum. Regluleg læknisskoðun finnur oft það sem annars færi fram hjá fólki.', r: ['throsk_heilsa', 'throsk_skuggi'], vissa: 'liklegt' },
      ],
      smatt: 'Rannsóknirnar á ævilengd eru allar úr tekjuháum löndum.',
    },
  ],
  breytt: [
    { n: 'Stigin', adur: 'Greindarvísitalan ræður því hvort þroskahömlun er væg eða mikil.', nu: 'Í DSM-5 fer stigið eftir daglegri færni, ekki tölunni. Greind og dagleg færni fylgjast aðeins að hluta að.', vissa: 'stadfest', r: ['throsk_faerni'] },
    { n: 'Heitið', adur: 'Mental retardation var fræðiheitið á ensku.', nu: 'Nú er það intellectual disability. Gamla heitið sést enn í eldri bókum og í nöfnum gena.', vissa: 'stadfest', b: 'Me 239' },
    { n: 'Lyf við hegðun', adur: 'Geðrofslyf eru eðlilegt svar við erfiðri hegðun.', nu: 'Í breskri rannsókn á 33.016 manns höfðu 49% fengið geðlyf en aðeins 21% voru með skráða geðröskun. Margir geta minnkað geðrofslyf eða hætt á þeim, en sumum versnar við það.', vissa: 'liklegt', r: ['throsk_lyf', 'throsk_haetta'] },
    { n: 'Skuggi greiningar', adur: 'Þroskahömlun felur alltaf önnur vandamál fyrir læknum.', nu: 'Það gerist, en þriðjungur 25 rannsókna á geðröskunum fann það ekki. Gæði rannsóknanna eru lítil.', vissa: 'ovist', r: ['throsk_skuggi'] },
    { n: 'Auðlesinn texti', adur: 'Einn einfaldur bæklingur hentar öllum.', nu: 'Lítið er vitað um hve mikið slíkir bæklingar hjálpa. Upplýsingar sem eru sniðnar að manneskjunni sjálfri virðast gagnast betur.', vissa: 'ovist', r: ['throsk_lesid'] },
  ],
  spurn: [
    { q: 'Hvað þarf til að um þroskahömlun sé að ræða?', o: ['Minni greind og minni dagleg færni, hvort tveggja frá æsku', 'Aðeins greindarvísitölu undir 70', 'Aðeins erfiðleika í skóla', 'Minnistap á fullorðinsárum'], x: 'Skilyrðin þrjú þurfa öll að eiga við.', r: ['throsk_faerni'] },
    { q: 'Hvað er aðlögunarfærni?', o: ['Færni í hugtökum, samskiptum og daglegum verkum', 'Hæfni augans til að stilla fjarlægð', 'Hraði taugaboða', 'Fjöldi taugafrumna í heilaberki'], x: 'Hún segir hve vel gengur að bjarga sér í daglegu lífi.', r: ['throsk_faerni'] },
    { q: 'Hvernig eru griplunabbar oft með þroskahömlun?', o: ['Smáir og óþroskaðir', 'Stærri og breiðari en hjá öðrum', 'Úr beini', 'Nákvæmlega eins hjá öllum'], x: 'Stóra nabba þarf til að halda því sem lærðist.', b: 'Me 50' },
    { q: 'Barn fæðist án þess að skjaldkirtillinn vinni. Hvenær þarf T4 að koma?', o: ['Á fyrstu tveimur vikunum', 'Við tveggja ára aldur', 'Þegar skólinn byrjar', 'Tíminn skiptir ekki máli'], x: 'Síðar getur skaðinn verið varanlegur.', b: 'GG 1145' },
    { q: 'Hvað safnast upp í PKU?', o: ['Fenýlalanín', 'Joð', 'T4', 'Glúkósi'], x: 'Ensím í lifrinni vantar. Rétt mataræði frá byrjun ver heilann.', b: 'Ro 227' },
    { q: 'Hvað er algengast þegar orsök mikillar þroskahömlunar finnst í erfðaefninu?', o: ['Ný stökkbreyting sem foreldrarnir eru ekki með', 'Breyting sem báðir foreldrar eru með', 'Smit á barnsaldri', 'Of mörg gen fyrir vöðva'], x: 'Slíkar breytingar verða til í eggfrumu, sæðisfrumu eða skömmu eftir frjóvgun.', r: ['throsk_gen', 'throsk_denovo'] },
  ],
}
