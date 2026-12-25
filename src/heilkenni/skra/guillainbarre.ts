import type { Heilkenni } from '../gerd'

export const guillainbarre: Heilkenni = {
  id: 'guillainbarre', n: 'Guillain-Barré', lina: 'Varnirnar ráðast á taugarnar eftir sýkingu', litur: '#ff9a5a', leit: 'guillain barre gbs lömun máttleysi mýelín mótefni kampýlóbakter úttaugar fjöltaugabólga miller fisher',
  skref: [
    {
      t: 'Boðin', h: 'Boðin stökkva eftir tauginni', x: 'Taugar til vöðva eru vafðar mýelíni. Í Guillain-Barré skemmist það eða síminn sjálfur og vöðvinn fær ekki boðin.', b: '231, 236; Gu 67, 68', r: ['gbs_yfir'], vissa: 'stadfest', sena: 'Bodin',
      lykill: [['#e0b860', 'Mýelín'], ['#fff08a', 'Taugaboð'], ['#c85048', 'Vöðvi']],
      kostir: [
        { n: 'Með mýelíni', x: 'Boðið stekkur á milli bilanna í mýelíninu. Það getur farið allt að 100 metra á sekúndu.', b: '231; Gu 68' },
        { n: 'Án mýelíns', x: 'Boðið hægir á sér eða stoppar alveg. Vöðvinn er í lagi en hreyfist ekki.', b: '236', r: ['gbs_yfir'] },
      ],
      smatt: 'Heilinn og mænan sleppa. Þetta gerist í taugunum út í líkamann.',
    },
    {
      t: 'Kveikjan', h: 'Baktería sem líkist taug', x: 'Um tveir af hverjum þremur fengu sýkingu á vikunum á undan. Kampýlóbakter er algengasta kveikjan.', b: 'Ro 799; Ja 680', r: ['gbs_tiu', 'gbs_yfir'], vissa: 'stadfest', sena: 'Likingin',
      lykill: [['#5ac8a0', 'Eins sykrur'], ['#ff9a5a', 'Mótefni']],
      kostir: [
        { n: 'Sýkingin', x: 'Líkaminn býr til mótefni sem festast við sykrur utan á bakteríunni.', r: ['gbs_yfir'] },
        { n: 'Ruglingurinn', x: 'Sumar taugar bera nauðalíkar sykrur sem heita gangliósíð. Sömu mótefnin festast þá þar.', b: 'Ja 680', r: ['gbs_yfir'] },
      ],
      smatt: 'Aðeins um 1 af hverjum 1000 sem sýkjast af kampýlóbakter fær Guillain-Barré. Ekki er vitað hvers vegna. Hjá minnst 40 af hverjum 100 finnast engin slík mótefni.',
    },
    {
      t: 'Árásin', h: 'Varnirnar skemma taugina', x: 'Bæði mótefni og frumur ónæmiskerfisins taka þátt. Skaðinn er mestur í taugarótum og taugum nálægt mænunni.', b: '236; Ro 799', r: ['gbs_yfir'], vissa: 'liklegt', sena: 'Arasin',
      lykill: [['#ff9a5a', 'Mótefni'], ['#e86a8a', 'Komplement'], ['#7ab0e0', 'Stórætur']],
      kostir: [
        { n: 'Mótefnin', x: 'Mótefnin setjast við bilin og ræsa komplement. Það gerir göt á himnuna og kalsíum flæðir inn.', r: ['gbs_yfir'] },
        { n: 'Stóræturnar', x: 'Stórætur rífa mýelínið utan af símanum.', b: '236' },
        { n: 'Síminn', x: 'Stundum slitnar síminn sjálfur. Þá tekur batinn miklu lengri tíma.', b: 'Ro 798', r: ['gbs_yfir'] },
      ],
      smatt: 'Göt af völdum komplements eru best þekkt úr dýratilraunum.',
    },
    {
      t: 'Ferillinn', h: 'Upp frá fótunum', x: 'Oftast byrjar þetta með dofa og máttleysi í fótum og færist upp. Dragðu sleðann.', r: ['gbs_tiu', 'gbs_yfir'], vissa: 'stadfest', sena: 'Ferillinn', sledi: 'Tími',
      lykill: [['#ff8a4a', 'Máttleysi']],
      kostir: [
        { n: 'Fyrstu dagar', x: 'Dofi eða náladofi í tám. Fæturnir verða máttlausir báðum megin.', r: ['gbs_tiu'] },
        { n: 'Vika 1', x: 'Máttleysið færist upp og í hendurnar. Viðbrögð í hnjám hverfa oftast.', r: ['gbs_tiu'] },
        { n: 'Vika 2', x: 'Flest eru verst innan tveggja vikna. Það versnar sjaldan eftir fjórar vikur.', r: ['gbs_tiu', 'gbs_yfir'] },
        { n: 'Stendur í stað', x: 'Ástandið helst óbreytt í daga, vikur eða mánuði.', r: ['gbs_tiu'] },
        { n: 'Hálft ár', x: 'Um 80 af hverjum 100 ganga án hjálpar. Sum finna áfram fyrir þreytu, verkjum eða máttleysi.', r: ['gbs_tiu'] },
      ],
      smatt: 'Máttleysi í báðum fótum sem versnar hratt þarf að skoða strax á sjúkrahúsi. Myndin sýnir algengasta mynstrið en þetta getur líka byrjað í höndum eða andliti.',
    },
    {
      t: 'Hvar', h: 'Fleira en fæturnir', x: 'Taugarnar ná um allan líkamann. Smelltu á stað.', r: ['gbs_tiu'], vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Andlit', p: [-0.28, 6.55, 0.6], hl: -90, sv: 'blettur', d: 7, m: 'Andlit og kyngin', med: { h: 'Andlit og kyngin', x: 'Um helmingur fær máttleysi í andlit, kok eða augnvöðva. Þá getur verið erfitt að kyngja eða loka augunum.', r: ['gbs_medferd', 'gbs_tiu'] } },
        { id: 'ondun', n: 'Öndun', p: [-0.75, 3.9, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Öndunin', med: { h: 'Öndunin', x: 'Lungun eru í lagi en vöðvarnir sem draga inn loftið missa mátt. Um 20 af hverjum 100 þurfa öndunarvél.', b: 'Ro 462', r: ['gbs_tiu'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Hjartsláttur', med: { h: 'Hjartsláttur og blóðþrýstingur', x: 'Taugar sem stjórna hjarta og æðum geta líka skemmst. Þá sveiflast púls og blóðþrýstingur og því er fylgst vel með.', r: ['gbs_tiu'] } },
        { id: 'fotur', n: 'Fætur', p: [1, -4.9, 0.3], hl: 80, sv: 'blettur', d: 10, m: 'Dofi og máttleysi', med: { h: 'Dofi og máttleysi', x: 'Hér byrjar þetta oftast. Verkir eru algengir og koma stundum á undan máttleysinu.', r: ['gbs_tiu'] } },
      ],
      smatt: 'Meðvitund, sjón og heyrn eru oftast óskert, líka þegar manneskjan getur ekki hreyft sig.',
    },
    {
      t: 'Meðferð', h: 'Að stöðva árásina', x: 'Tvær meðferðir hjálpa og virka jafn vel. Þær stöðva skaðann en laga ekki það sem er þegar skemmt.', b: 'Ro 799', r: ['gbs_yfir', 'gbs_medferd'], vissa: 'stadfest', sena: 'Medferdin',
      lykill: [['#ff9a5a', 'Skaðleg mótefni'], ['#7ab0ff', 'Mótefni úr gjöfum']],
      kostir: [
        { n: 'Án meðferðar', x: 'Mótefnin berast með blóðinu að tauginni. Árásin fjarar út af sjálfu sér en getur skemmt mikið áður.', r: ['gbs_medferd'] },
        { n: 'Mótefnagjöf', x: 'Mikið af mótefnum úr mörgum blóðgjöfum fer í æð. Það dempar árásina en ekki er alveg ljóst hvernig.', b: 'Ro 799; Ja 706', r: ['gbs_yfir'] },
        { n: 'Plasmaskipti', x: 'Blóðvökvinn er síaður frá og nýr vökvi settur í staðinn. Skaðlegu mótefnin fara með.', b: 'Ro 799', r: ['gbs_yfir'] },
        { n: 'Barksterar', x: 'Þeir hjálpa ekki hér. Teknir um munn gætu þeir jafnvel tafið batann.', r: ['gbs_yfir'] },
      ],
      smatt: 'Meðferð gerir mest gagn þegar hún byrjar snemma. Lyf sem hemja komplement eru í rannsókn: eitt skilaði betri bata í 241 manns rannsókn en annað gerði það ekki. Fjöldi mótefna á myndinni er táknrænn.',
    },
    {
      t: 'Batinn', h: 'Taugarnar vaxa aftur', x: 'Úttaugar geta gert við sig. Hve langan tíma það tekur fer eftir því hvað skemmdist.', b: 'Ro 798', r: ['gbs_yfir'], vissa: 'stadfest', sena: 'Batinn',
      kostir: [
        { n: 'Nýtt mýelín', x: 'Schwann-frumur vefja nýju mýelíni um símann. Bútarnir verða styttri og þynnri en áður en boðin komast aftur í gegn.', b: 'Ro 798' },
        { n: 'Nýr sími', x: 'Slitinn sími þarf að vaxa alla leið aftur. Það tekur langan tíma og tekst ekki alltaf til fulls.', b: 'Ro 798', r: ['gbs_yfir'] },
      ],
      smatt: 'Batinn heldur oft áfram lengi. Einkenni geta minnkað meira en fimm árum síðar.',
    },
    {
      t: 'Af hundrað', h: 'Flestum batnar mikið', x: 'Hér standa 100 sem hafa fengið Guillain-Barré.', r: ['gbs_tiu', 'gbs_yfir'], vissa: 'stadfest', sena: 'Hundradid', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Ganga eftir hálft ár', x: 'Um 80 ganga án hjálpar sex mánuðum síðar.', r: ['gbs_tiu'] },
        { n: 'Þurfa öndunarvél', x: 'Um 20 þurfa hjálp við að anda á meðan verst lætur.', r: ['gbs_tiu'] },
        { n: 'Lifa ekki af', x: 'Á milli 3 og 10 deyja, oftast vegna hjarta eða öndunar. Hér lýsa 5.', r: ['gbs_tiu'] },
        { n: 'Fá þetta aftur', x: 'Á milli 2 og 5 fá Guillain-Barré aftur síðar. Hér lýsa 4.', r: ['gbs_tiu'] },
      ],
      smatt: 'Á hverju ári fá 1 til 2 af hverjum 100.000 Guillain-Barré. Það verður algengara með aldri.',
    },
  ],
  breytt: [
    { n: 'Bólusetningar', adur: 'Bólusetning er ein helsta orsökin.', nu: 'Flensubóluefni fylgir um eitt tilvik á hverja milljón skammta. Örfá tilvik tengjast líka bóluefni við ristli og sumum gegn COVID-19. Ávinningurinn er talinn miklu meiri.', vissa: 'stadfest', r: ['gbs_yfir', 'gbs_tiu'] },
    { n: 'Tvær gerðir', adur: 'Annaðhvort skemmist mýelínið eða síminn.', nu: 'Skilin eru óskýrari en talið var. Nýjar evrópskar leiðbeiningar byggja ekki lengur á þessari skiptingu og meðferðin er sú sama.', vissa: 'liklegt', r: ['gbs_yfir'] },
    { n: 'Barksterar', adur: 'Barksterar hljóta að hjálpa af því að þetta er bólga.', nu: 'Rannsóknir sýna engan ávinning og ekki er mælt með þeim.', vissa: 'stadfest', r: ['gbs_yfir', 'gbs_medferd'] },
  ],
  spurn: [
    { q: 'Hvað skemmist í Guillain-Barré?', o: ['Taugar utan heila og mænu', 'Vöðvarnir sjálfir', 'Heilabörkurinn', 'Beinin'], x: 'Mýelín eða taugasími skemmist og boðin komast ekki til vöðvanna.', b: '236; Ro 798' },
    { q: 'Hvaða baktería er algengasta kveikjan?', o: ['Kampýlóbakter', 'Berklabakterían', 'Klamydía', 'Stífkrampabakterían'], x: 'Sykrur utan á henni líkjast sykrum á taugum.', b: 'Ro 799', r: ['gbs_yfir'] },
    { q: 'Hvar byrjar máttleysið oftast?', o: ['Í fótunum', 'Í hálsinum', 'Í annarri hendinni', 'Í bakinu'], x: 'Það færist svo upp og er báðum megin.', r: ['gbs_tiu'] },
    { q: 'Hvers vegna þurfa sum öndunarvél?', o: ['Öndunarvöðvarnir missa mátt', 'Lungun fyllast af mýelíni', 'Barkinn lokast', 'Blóðið hættir að binda súrefni'], x: 'Lungun sjálf eru í lagi.', b: 'Ro 462', r: ['gbs_tiu'] },
    { q: 'Hvað gera plasmaskipti?', o: ['Fjarlægja skaðleg mótefni úr blóðinu', 'Búa til nýtt mýelín', 'Drepa bakteríuna', 'Styrkja vöðvana'], x: 'Þau virka jafn vel og mótefnagjöf.', b: 'Ro 799', r: ['gbs_yfir'] },
    { q: 'Hvernig er nýja mýelínið eftir bata?', o: ['Bútarnir eru styttri og þynnri', 'Bútarnir eru lengri og þykkari', 'Það kemur aldrei aftur', 'Það er úr beini'], x: 'Boðin komast samt aftur í gegn.', b: 'Ro 798' },
  ],
}
