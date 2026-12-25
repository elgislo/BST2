import type { Heilkenni } from '../gerd'

export const fasd: Heilkenni = {
  id: 'fasd', n: 'FASD', lina: 'Áfengi á meðgöngu breytir þroska heilans', litur: '#ffb84a', leit: 'fasd fas áfengi á meðgöngu áfengisheilkenni fósturs fósturskaði alkóhól fylgja þungun drykkja kólín',
  skref: [
    {
      t: 'Fylgjan', h: 'Áfengi fer beint í gegn', x: 'FASD er safnheiti yfir áhrif áfengis á fóstur. Fylgjan skilur að blóð móður og fósturs en stöðvar ekki áfengi.', b: '571; Me 321', r: ['fas_yfir'], vissa: 'stadfest', sena: 'Fylgjan',
      lykill: [['#6fc4f0', 'Súrefni og næring'], ['#ffc84a', 'Áfengi']],
      kostir: [
        { n: 'Næring', x: 'Súrefni og næring fara yfir til fóstursins. Úrgangur fer til baka.', b: '571' },
        { n: 'Áfengi', x: 'Áfengið jafnast út báðum megin. Fóstrið er fljótt með jafn mikið áfengi í blóði og móðirin.', b: 'Me 321', r: ['fas_yfir'] },
      ],
      smatt: 'Fylgjan stöðvar flestar bakteríur en hvorki áfengi né mörg lyf.',
    },
    {
      t: 'Tíminn', h: 'Áhrifin fara eftir vikunni', x: 'Hvert líffæri er viðkvæmast þegar það vex hraðast. Heilinn vex alla meðgönguna.', b: 'Me 323', r: ['fas_yfir'], vissa: 'stadfest', sena: 'Fostrid',
      kostir: [
        { n: 'Fyrstu þrjár vikur', x: 'Líkaminn er rétt að taka á sig mynd. Í dýrum getur áfengi á þessum tíma breytt lögun andlitsins.', b: 'Me 323', r: ['fas_yfir'] },
        { n: 'Vika 4 til 9', x: 'Líffærin myndast. Skaði á þeim verður mestur á þessu tímabili.', b: 'Me 323' },
        { n: 'Seinna', x: 'Fóstrið vex hægar og heilinn er enn viðkvæmur. Það munar alltaf um að hætta.', b: 'Me 323' },
      ],
      smatt: 'Í Bandaríkjunum eru um 45 af hverjum 100 þungunum óskipulagðar. Margar vita því ekki af þunguninni þegar þær drekka.',
    },
    {
      t: 'Magnið', h: 'Toppurinn skiptir miklu', x: 'Bæði magnið og hraðinn skipta máli. Mikið á stuttum tíma gefur háan topp í blóðinu.', b: 'Me 322', r: ['fas_yfir'], vissa: 'stadfest', sena: 'Toppurinn',
      kostir: [
        { n: 'Dreift', x: 'Rottur fengu áfengi í tólf litlum skömmtum. Heilinn í ungunum óx eins og hjá öðrum.', b: 'Me 322' },
        { n: 'Allt í einu', x: 'Sama magn á stuttum tíma gaf háan topp og léttari heila.', b: 'Me 322' },
        { n: 'Hvað er öruggt?', x: 'Það veit enginn. Rannsóknir á litlu magni stangast á og því er ráðið að drekka ekkert á meðgöngu.', b: 'Me 322, 323', r: ['fas_yfir'], vissa: 'ovist' },
      ],
      smatt: 'Rottutilraunin sýnir ekki að dreifð drykkja sé örugg fyrir fólk. Súlurnar eru táknrænar.',
    },
    {
      t: 'Frumurnar', h: 'Taugafrumur villast og deyja', x: 'Taugafrumur verða til djúpt í heilanum og ferðast út í heilabörkinn. Áfengi truflar ferðina.', b: 'Me 323', r: ['fas_yfir', 'fas_kolin'], vissa: 'liklegt', sena: 'Ferdin',
      lykill: [['#8fb0ff', 'Taugafrumur'], ['#ff6a5a', 'Stýrður frumudauði'], ['#d8b050', 'Stoppa of snemma']],
      kostir: [
        { n: 'Ferðalagið', x: 'Frumurnar klifra eftir löngum þráðum og raða sér í lög.', r: ['fas_yfir'] },
        { n: 'Með áfengi', x: 'Sumar frumur deyja og aðrar stoppa á miðri leið. Boðefnin GABA og glútamat eiga þátt í því.', b: 'Me 323', r: ['fas_yfir'] },
      ],
      smatt: 'Asetaldehýð, minna blóðflæði og verri flutningur um fylgjuna gætu líka átt þátt. Mest af þessu er vitað úr dýratilraunum.',
    },
    {
      t: 'Heilinn', h: 'Munurinn er oftast lítill á mynd', x: 'Þegar margir heilar eru bornir saman sést munur. Hjá einni manneskju sést hann sjaldan á venjulegri heilamynd.', r: ['fas_yfir'], vissa: 'stadfest', sena: 'Heilinn',
      lykill: [['#ffb84a', 'Hvelatengsl'], ['#7ad8b0', 'Litli heili']],
      kostir: [
        { n: 'Algengur þroski', x: 'Hvelatengslin bera boð á milli heilahelminganna.', b: 'Me 77' },
        { n: 'FASD', x: 'Heilinn er að meðaltali minni. Hvelatengsl og litli heili eru oft minni eða öðruvísi í laginu.', r: ['fas_yfir', 'fas_kolin'] },
      ],
      smatt: 'Munurinn er ýktur á myndinni.',
    },
    {
      t: 'Daglegt líf', h: 'Að halda mörgu í huga í einu', x: 'Vinnsluminni, skipulag og stjórn á hvötum eru oft erfið. Það er ekki leti eða óþekkt.', r: ['fas_yfir', 'fas_throski'], vissa: 'stadfest', sena: 'Vinnsluminnid',
      kostir: [
        { n: 'Allt í einu', x: 'Mörg fyrirmæli í einu komast ekki öll fyrir. Sum detta út.', r: ['fas_yfir'] },
        { n: 'Eitt í einu', x: 'Fastur rammi og fyrirsjáanlegir dagar hjálpa mörgum.', r: ['fas_throski'] },
      ],
      smatt: 'Greind er mjög misjöfn. Mörg mælast yfir mörkum þroskahömlunar og fá þess vegna ekki aðstoð sem þau þurfa.',
    },
    {
      t: 'Hvar', h: 'Fleira en heilinn', x: 'Þetta er mjög misjafnt og flest fá aðeins sumt af þessu. Smelltu á stað.', b: 'Me 322', r: ['fas_yfir'], vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Andlit', p: [-0.28, 6.55, 0.6], hl: -90, sv: 'blettur', d: 7, m: 'Andlitið', med: { h: 'Andlitið', x: 'Stutt augnop, slétt húð undir nefi og þunn efri vör. Aðeins minnihluti ber þessi merki.', b: 'Me 322', r: ['fas_yfir'] } },
        { id: 'eyru', n: 'Heyrn', p: [0.55, 6.85, 0.05], hl: 90, sv: 'blettur', d: 7, m: 'Heyrn', med: { h: 'Heyrn', x: 'Heyrnarskerðing er mun algengari en hjá öðrum börnum. Það er því gott að mæla heyrnina.', b: 'Me 322', r: ['fas_yfir'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Hjartað', med: { h: 'Hjartað', x: 'Stundum er op á milli hólfa í hjartanu eða stóru æðarnar öðruvísi.', b: 'Me 322' } },
        { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 95, lif: ['nyru'], d: 7, m: 'Nýrun', med: { h: 'Nýrun', x: 'Nýrun ná stundum ekki fullum þroska.', b: 'Me 322' } },
      ],
    },
    {
      t: 'Kólín', h: 'Efni sem er enn í rannsókn', x: 'Kólín er næringarefni sem heilinn notar til að þroskast. Fáar og litlar rannsóknir hafa verið gerðar á börnum með FASD.', r: ['fas_kolin'], vissa: 'ovist', sena: 'Kolin',
      kostir: [
        { n: '2 til 5 ára', x: 'Í 60 barna rannsókn breyttist almenn geta ekki. Minnið batnaði meira hjá þeim yngstu sem fengu kólín.', r: ['fas_kolin'] },
        { n: '5 til 10 ára', x: 'Hér sást enginn munur eftir sex vikur.', r: ['fas_kolin'] },
      ],
      smatt: 'Þetta er ekki staðfest meðferð. Ekkert lyf er til við FASD sjálfu en lyf við ADHD eru stundum notuð. Greining fyrir sex ára aldur fylgir betri líðan.',
    },
    {
      t: 'Hve margir', h: 'Fæst fá greiningu', x: 'Talið er að 2 til 5 af hverjum 100 í Evrópu og Norður-Ameríku séu með FASD. Hér standa 100 börn.', r: ['fas_yfir'], vissa: 'liklegt', sena: 'Hundradid', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Áfengi á meðgöngu', x: 'Ef öll 100 komust í snertingu við áfengi í móðurkviði fá um 8 þeirra FASD.', r: ['fas_vidmid'] },
        { n: 'Með greiningu', x: 'Af 222 börnum sem fundust með FASD í bandarískum skólum höfðu aðeins 2 fengið greiningu áður.', r: ['fas_yfir'] },
        { n: 'Líka með ADHD', x: 'Á einni göngudeild voru um 48 af hverjum 100 börnum með FASD líka með ADHD. Í rannsókn utan göngudeilda voru þau um 9.', r: ['fas_yfir'] },
      ],
      smatt: 'Skömm er ein ástæða þess að fáir fá greiningu. Drykkja á meðgöngu á sér oft skýringar í óvæntri þungun, álagi, fíkn eða misvísandi upplýsingum.',
    },
  ],
  breytt: [
    { n: 'Andlitið', adur: 'FASD sést á andlitinu.', nu: 'Mörg eru án sýnilegra merkja. Heilinn getur orðið fyrir áhrifum þótt andlitið sýni ekkert.', vissa: 'stadfest', r: ['fas_yfir', 'fas_fjoldi'] },
    { n: 'Fullorðnir', adur: 'Börn vaxa upp úr þessu.', nu: 'FASD fylgir fólki alla ævi. Andlitseinkenni verða oft daufari en vandi með minni og skipulag helst.', vissa: 'stadfest', r: ['fas_yfir'] },
    { n: 'Eitt glas', adur: 'Lítið magn er skaðlaust.', nu: 'Örugg mörk hafa ekki fundist þrátt fyrir fjörutíu ára rannsóknir. Áhrif af litlu magni eru óljós.', vissa: 'ovist', b: 'Me 322, 323', r: ['fas_yfir'] },
  ],
  spurn: [
    { q: 'Hvað gerir fylgjan við áfengi?', o: ['Hleypir því í gegn', 'Stöðvar það alveg', 'Brýtur það niður í vatn', 'Geymir það fram að fæðingu'], x: 'Fóstrið fær jafn mikið áfengi í blóð og móðirin.', b: '571; Me 321' },
    { q: 'Hvenær á meðgöngu getur áfengi haft áhrif á heilann?', o: ['Alla meðgönguna', 'Aðeins fyrstu vikuna', 'Aðeins síðasta mánuðinn', 'Aldrei'], x: 'Heilinn byrjar snemma að þroskast og klárar síðastur.', b: 'Me 323' },
    { q: 'Hvenær verður skaði á líffærum mestur?', o: ['Í viku 4 til 9', 'Í viku 20 til 25', 'Í viku 30 til 35', 'Rétt fyrir fæðingu'], x: 'Þá eru líffærin að myndast.', b: 'Me 323' },
    { q: 'Hve mikið áfengi er öruggt á meðgöngu?', o: ['Það er ekki þekkt', 'Eitt glas á dag', 'Tvö glös á viku', 'Allt nema sterkt áfengi'], x: 'Þess vegna er ráðið að sleppa því alveg.', b: 'Me 323', r: ['fas_yfir'] },
    { q: 'Hvernig sést FASD á andliti?', o: ['Oftast alls ekki', 'Alltaf á augunum', 'Alltaf á vörunum', 'Á lit húðarinnar'], x: 'Minnihluti ber sýnileg merki.', r: ['fas_yfir'] },
    { q: 'Hvað er kólín?', o: ['Næringarefni sem er í rannsókn', 'Staðfest lyf við FASD', 'Tegund áfengis', 'Boð frá fylgjunni'], x: 'Rannsóknirnar eru fáar og litlar.', r: ['fas_kolin'] },
  ],
}
