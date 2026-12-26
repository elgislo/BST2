import type { Heilkenni } from '../gerd'

export const rett: Heilkenni = {
  id: 'rett', n: 'Rett', lina: 'Færni sem barn hefur lært tapast aftur', litur: '#b88ae0', leit: 'rett syndrome MECP2 MeCP2 X-litningur stúlkur afturför handahreyfingar regression trofinetide genameðferð',
  skref: [
    {
      t: 'Lesarinn', h: 'Prótein sem les merki á genum', x: 'Fruman setur metýlhópa á erfðaefnið til að stýra genunum. MeCP2 les merkin. Hjá um 95 af hverjum 100 með dæmigert Rett er genið fyrir það breytt.', r: ['ret_afturfor', 'ret_yfirlit'], vissa: 'stadfest', sena: 'Lesarinn',
      lykill: [['#ffc050', 'Metýlhópar'], ['#b88ae0', 'MeCP2'], ['#d07a80', 'Hjálparprótein'], ['#7ad8b0', 'Afrit af geni']],
      kostir: [
        { n: 'Með MeCP2', x: 'Það sest á merkin og kallar til prótein sem þagga genið niður.', r: ['ret_afturfor'] },
        { n: 'Án MeCP2', x: 'Þá stýrir enginn og röng gen eru í gangi í taugafrumunum.', r: ['ret_afturfor'] },
      ],
      smatt: 'MeCP2 getur líka kveikt á genum. Það er ekki sýnt hér.',
    },
    {
      t: 'Frumurnar', h: 'Tvær gerðir hlið við hlið', x: 'Genið er á X-litningnum. Stúlkur eru oftast með tvo X og hver fruma notar aðeins annan. Sumar frumur nota því heila genið og aðrar það breytta.', b: 'Ro 239', r: ['ret_medferd'], vissa: 'stadfest', sena: 'Mosaikin',
      lykill: [['#7a80c8', 'Nota heila genið'], ['#e08050', 'Nota breytta genið']],
      kostir: [
        { n: 'Jöfn skipting', x: 'Oftast er um helmingur frumna af hvorri gerð.', r: ['ret_medferd', 'ret_griplur'] },
        { n: 'Ójöfn skipting', x: 'Stundum nota fleiri frumur annan litninginn. Það er ein af ástæðum þess að einkennin eru misjöfn.', r: ['ret_yfirlit'] },
      ],
      smatt: 'Drengir eru oftast með einn X. Rett er því sjaldgæft hjá þeim og oftast alvarlegra.',
      hlekkir: [['#/heilkenni/turner', 'Turner: slökkt á X']],
    },
    {
      t: 'Taugafruman', h: 'Lifandi en með færri greinar', x: 'Taugafrumurnar deyja ekki. Þær eru minni og griplurnar greinast minna, svo tengingarnar verða færri.', r: ['ret_griplur', 'ret_afturfor'], vissa: 'stadfest', sena: 'Taugafruman',
      lykill: [['#8a7ad0', 'Taugafruma'], ['#6ab0e0', 'Griplunabbar']],
      kostir: [
        { n: 'Með MeCP2', x: 'Griplurnar greinast mikið og eru þaktar nöbbum þar sem boð berast.' },
        { n: 'Án MeCP2', x: 'Í músum voru griplurnar um 15 af hundraði styttri og með færri greinar.', r: ['ret_griplur'] },
      ],
      smatt: 'Munurinn er ýktur á myndinni.',
    },
    {
      t: 'Skeiðin', h: 'Fjögur skeið', x: 'Barnið þroskast fyrst án þess að neitt sjáist. Svo hægir á og færni sem það hafði náð tapast.', r: ['ret_afturfor', 'ret_medferd'], vissa: 'stadfest', sena: 'Skeidin',
      kostir: [
        { n: 'Fyrstu merki', x: 'Oftast á milli 6 og 18 mánaða. Það hægir á þroskanum.', r: ['ret_afturfor'] },
        { n: 'Afturför', x: 'Byrjar oftast á aldrinum 1 til 4 ára. Barnið hættir að nota hendurnar og missir orð. Þetta getur tekið mánuði eða ár.', r: ['ret_afturfor'] },
        { n: 'Jafnvægi', x: 'Byrjar á aldrinum 4 til 10 ára. Ástandið breytist lítið og sumt getur komið til baka.', r: ['ret_afturfor', 'ret_yfirlit'] },
        { n: 'Hreyfingin', x: 'Seinna verður oft erfiðara að hreyfa sig.', r: ['ret_afturfor'] },
      ],
      smatt: 'Línan sýnir gang mála en er ekki mæling. Skeiðin geta skarast.',
    },
    {
      t: 'Einkennin', h: 'Um allan líkamann', x: 'Smelltu á staðina.', r: ['ret_medferd'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.2, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Flog algeng', med: { h: 'Heili', x: 'Um 70 til 90 af hverjum 100 fá flogaveiki. Heilinn er minni en hjá öðrum.', r: ['ret_medferd', 'ret_afturfor'] } },
        { id: 'augu', n: 'Augu', p: [-0.25, 6.8, 0.6], hl: -90, lif: ['augu'], d: 7, m: 'Tjá sig með augum', med: { h: 'Augu', x: 'Augnsambandið er oft sterkt þótt orðin séu fá. Margar nota augun til að tjá sig.', r: ['ret_medferd'] } },
        { id: 'lungu', n: 'Öndun', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Óregluleg í vöku', med: { h: 'Öndun', x: 'Öndunin verður óregluleg, einkum í vöku.', r: ['ret_medferd'] } },
        { id: 'bak', n: 'Bak', p: [-0.15, 2.3, 0.3], hl: -90, sv: 'blettur', d: 8, m: 'Getur sveigst', med: { h: 'Bak', x: 'Hryggurinn sveigist oft til hliðar eða fram.', r: ['ret_medferd'] } },
        { id: 'melting', n: 'Melting', p: [0.35, 2.3, 0.6], hl: 90, lif: ['magi'], d: 7, m: 'Erfitt að nærast', med: { h: 'Melting', x: 'Erfitt getur verið að nærast og vöxturinn er hægur.', r: ['ret_yfirlit'] } },
        { id: 'hendur', n: 'Hendur', p: [2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Endurtaka hreyfingar', med: { h: 'Hendur', x: 'Hendurnar núast saman, kreistast eða klappa. Þær eru oft litlar og kaldar.', r: ['ret_yfirlit', 'ret_medferd'] } },
        { id: 'ganga', n: 'Ganga', p: [-0.85, -5.2, 0.3], hl: -90, sv: 'blettur', d: 10, m: 'Óstöðug', med: { h: 'Ganga', x: 'Gangan verður óstöðug eða hverfur alveg.', r: ['ret_yfirlit'] } },
      ],
    },
    {
      t: 'Tölurnar', h: 'Hvað tapast oftast?', x: 'Svona oft tapaðist hver færni í einni rannsókn.', r: ['ret_afturfor'], vissa: 'liklegt', sena: 'Tolur',
      kostir: [
        { n: 'Að nota hendurnar', x: 'Um 88 af hverjum 100.', r: ['ret_afturfor'] },
        { n: 'Hreyfifærni', x: 'Um 84 af hverjum 100.', r: ['ret_afturfor'] },
        { n: 'Tal', x: 'Um 84 af hverjum 100.', r: ['ret_afturfor'] },
      ],
    },
    {
      t: 'Öndunin', h: 'Takturinn ruglast', x: 'Taugafrumur í heilastofni stýra önduninni. Í Rett missa þær taktinn, einkum í vöku.', b: 'Gu 505', r: ['ret_medferd', 'ret_mus'], vissa: 'liklegt', sena: 'Ondunin',
      kostir: [
        { n: 'Jöfn öndun', x: 'Hver andardráttur er svipaður.' },
        { n: 'Rett', x: 'Á meðan barnið vakir skiptast oft á hröð öndun og hlé.', r: ['ret_ondun', 'ret_medferd'] },
      ],
      smatt: 'Bylgjan er dæmi um óreglulegan takt en ekki mæling.',
    },
    {
      t: 'Magnið', h: 'Of mikið er líka slæmt', x: 'Taugafrumur þola illa bæði of lítið og of mikið af MeCP2. Það gerir meðferð erfiða.', r: ['ret_yfirlit', 'ret_medferd'], vissa: 'stadfest', sena: 'Magnid',
      kostir: [
        { n: 'Of lítið', x: 'Þá kemur Rett fram.', r: ['ret_yfirlit'] },
        { n: 'Mátulegt', x: 'Magnið þarf að haldast innan þröngra marka.', r: ['ret_yfirlit'] },
        { n: 'Of mikið', x: 'Það gerist í MECP2-tvöföldun, sem er annað heilkenni með þroskahömlun og flogum.', r: ['ret_medferd'] },
      ],
    },
    {
      t: 'Meðferðin', h: 'Gæti þetta gengið til baka?', x: 'Af því að frumurnar lifa er von um að hægt sé að laga þær. Það hefur tekist í músum.', r: ['ret_mus', 'ret_medferd'], vissa: 'liklegt', sena: 'Afturkoman',
      kostir: [
        { n: 'Slökkt', x: 'Mýs án MeCP2 fá einkenni sem líkjast Rett.', r: ['ret_mus'] },
        { n: 'Kveikt aftur', x: 'Þegar kveikt var á geninu í fullorðnum músum stækkuðu frumurnar og greinarnar uxu. Öndun og hreyfing bötnuðu.', r: ['ret_mus'] },
        { n: 'Genaferja', x: 'Í tilraunum á fólki er geninu komið inn með tómri veiruskel. Fáir hafa fengið meðferðina. Sumir náðu færni á ný en einn lést eftir stóran skammt.', r: ['ret_medferd'], vissa: 'ovist' },
      ],
    },
    {
      t: 'Fjöldinn', h: 'Ein af 10.000 til 15.000 stúlkum', x: 'Breytingin er nær alltaf ný og erfist því sjaldan.', r: ['ret_medferd', 'ret_afturfor'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
    },
  ],
  breytt: [
    { n: 'Skemmdin', adur: 'Talið var að heilinn skemmdist varanlega.', nu: 'Frumurnar lifa og í músum hefur margt gengið til baka.', vissa: 'liklegt', r: ['ret_mus', 'ret_griplur'] },
    { n: 'Genaprófið', adur: 'Breyting í MECP2 átti að skera úr um greininguna.', nu: 'Einkennin ráða. Sumir eru með breytinguna án þess að fá Rett.', vissa: 'stadfest', r: ['ret_afturfor', 'ret_yfirlit'] },
    { n: 'Lyfið', adur: 'Aðeins var hægt að meðhöndla einstök einkenni.', nu: 'Trofinetide er fyrsta lyfið sem er samþykkt við Rett í Bandaríkjunum. Áhrifin eru hófleg og það lagar ekki genið.', vissa: 'stadfest', r: ['ret_medferd'] },
  ],
  spurn: [
    { q: 'Hvað gerir MeCP2?', o: ['Les metýlhópa á erfðaefninu', 'Flytur súrefni', 'Brýtur niður boðefni', 'Býr til mýli'], x: 'Þannig stillir það hvaða gen eru í gangi.', r: ['ret_afturfor'] },
    { q: 'Á hvaða litningi er genið?', o: ['X-litningnum', 'Y-litningnum', 'Litningi 7', 'Litningi 21'], x: 'Þess vegna er Rett mun algengara hjá stúlkum.', r: ['ret_yfirlit'] },
    { q: 'Hvað einkennir ganginn í Rett?', o: ['Færni sem var komin tapast', 'Einkennin sjást strax við fæðingu', 'Fyrstu einkenni koma á fullorðinsárum', 'Aðeins sjónin breytist'], x: 'Það gerist oftast á aldrinum 1 til 4 ára.', r: ['ret_afturfor'] },
    { q: 'Hvað verður um taugafrumurnar?', o: ['Þær lifa en greinast minna', 'Þær deyja flestar', 'Þær breytast í vöðvafrumur', 'Þeim fjölgar mikið'], x: 'Þess vegna er von um að hægt sé að laga þær.', r: ['ret_griplur'] },
    { q: 'Hvers vegna er erfitt að bæta geninu við?', o: ['Of mikið MeCP2 er líka skaðlegt', 'Genið er of lítið til að sjást', 'Genið er aðeins í húðinni', 'Líkaminn á ekkert erfðaefni'], x: 'Magnið þarf að vera mátulegt í hverri frumu.', r: ['ret_medferd'] },
    { q: 'Hvaða hreyfingar eru dæmigerðar?', o: ['Hendurnar núast eða klappa í sífellu', 'Snöggar axlayppingar', 'Skjálfti í fótum', 'Stöðug tyggihreyfing'], x: 'Þær koma þegar barnið hættir að nota hendurnar markvisst.', r: ['ret_yfirlit'] },
  ],
}
