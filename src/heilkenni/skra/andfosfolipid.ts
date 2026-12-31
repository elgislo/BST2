import type { Heilkenni } from '../gerd'

export const andfosfolipid: Heilkenni = {
  id: 'andfosfolipid', n: 'Andfosfólípíð-heilkenni', lina: 'Mótefni sem láta blóð storkna', litur: '#8a7ae0', leit: 'andfosfólípíð antifosfólípíð antiphospholipid syndrome aps hughes blóðtappi fósturlát lupus rauðir úlfar warfarín mótefni sjálfsofnæmi',
  skref: [
    {
      t: 'Mótefnin', h: 'Ónæmiskerfið grípur eigin prótein', x: 'Próteinið β2-glýkóprótein I er í blóði okkar allra. Hér myndast mótefni gegn því.', r: ['and_ferli'], b: 'Ro 87', vissa: 'stadfest', sena: 'Binding',
      lykill: [['#e0a050', 'β2-glýkóprótein I'], ['#8a7ae0', 'Mótefni'], ['#6a90b0', 'Fosfólípíð í himnu']],
      kostir: [
        { n: 'Venjulega', x: 'Próteinið flýtur um í blóðvökva og truflar engan.', r: ['and_ferli'] },
        { n: 'Með mótefnum', x: 'Mótefnin festa próteinið við fosfólípíð á æðaþeli, blóðflögum og einkirningum. Frumurnar virkjast og ýta undir storknun.', r: ['and_ferli', 'and_yfirlit'] },
      ],
      smatt: 'Nafnið er því villandi. Mótefnin beinast sjaldnast að fosfólípíðunum sjálfum.',
    },
    {
      t: 'Blóðtappinn', h: 'Tvö högg þarf til', x: 'Mótefnin gera blóðið tilbúið að storkna. Oft þarf þó eitthvað annað til að hleypa tappanum af stað.', r: ['and_ferli'], vissa: 'liklegt', sena: 'Tappinn',
      lykill: [['#8a7ae0', 'Mótefni'], ['#d8c090', 'Fíbrín'], ['#b03440', 'Rauð blóðkorn']],
      kostir: [
        { n: 'Fyrra höggið', x: 'Mótefnin sitja á æðaþelinu. Blóðið rennur enn.', r: ['and_ferli'] },
        { n: 'Seinna höggið', x: 'Skurðaðgerð, sýking eða meðganga getur ýtt storknuninni af stað. Reykingar auka hættuna enn.', r: ['and_ferli'] },
      ],
      smatt: 'Oft finnst engin skýring á því hvers vegna tappinn kom einmitt þá.',
    },
    {
      t: 'Öfugmælið', h: 'Seinna í glasi, fyrr í líkama', x: 'Mótefnin fundust fyrst af því að blóðsýni storknuðu óvenju seint. Í líkamanum gera þau þveröfugt.', b: 'Ro 88', r: ['and_yfirlit'], vissa: 'stadfest', sena: 'Ofugmaelid',
      kostir: [
        { n: 'Í glasi', x: 'Mótefnin sitja á fosfólípíðunum sem storknunin þarf að nota. Prófið tefst.', b: 'Ro 88' },
        { n: 'Í líkama', x: 'Þar eru líka æðaþel, blóðflögur og magnakerfið. Mótefnin virkja þau og blóðið storknar frekar.', b: 'Ro 88', r: ['and_ferli'] },
      ],
      smatt: 'Þess vegna heita þau „lupus anticoagulant“, þó að þau valdi blóðtöppum og margir með þau séu ekki með rauða úlfa.',
    },
    {
      t: 'Staðirnir', h: 'Tappar hvar sem er', x: 'Bláæðar, slagæðar og smáæðar geta allar stíflast. Smelltu á staðina.', b: 'Ro 87, 88', r: ['and_ferli'], vissa: 'stadfest',
      stadir: [
        { id: 'fotur', n: 'Fótleggur', p: [-0.85, -5.2, 0.3], hl: -90, sv: 'blettur', d: 7, m: 'Algengast í bláæðum', med: { h: 'Fótleggur', x: 'Djúpu bláæðarnar í fótum stíflast oftast. Leggurinn bólgnar og verkjar.', r: ['and_ferli', 'and_yfirlit'] } },
        { id: 'heili', n: 'Heili', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Heilaslag', med: { h: 'Heili', x: 'Af slagæðum stíflast heilaæðar oftast. Ungt fólk getur því fengið heilaslag. Hættan eykst mikið með reykingum.', r: ['and_ferli'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Tappi sem berst þangað', med: { h: 'Lungu', x: 'Tappi úr fæti getur losnað, borist með blóði og stíflað lungnaslagæð.', r: ['and_yfirlit'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Lokur þykkna', med: { h: 'Hjarta', x: 'Útfellingar geta sest á hjartalokur, helst míturloku og ósæðarloku.', b: 'Ro 87', r: ['and_yfirlit'] } },
        { id: 'hud', n: 'Húð', p: [0.85, -1.9, 0.4], hl: 90, sv: 'blettur', d: 7, m: 'Netmynstur', med: { h: 'Húð', x: 'Bláleitt net getur sést á húð, einkum á fótleggjum. Það heitir livedo á latínu.', r: ['and_ferli'] } },
        { id: 'leg', n: 'Leg', p: [-0.2, 0.3, 0.6], hl: -90, lif: ['leg'], d: 7, m: 'Meðganga', med: { h: 'Leg', x: 'Fósturlát, meðgöngueitrun og fæðing fyrir tímann eru algengari.', r: ['and_ferli', 'and_medganga'] } },
      ],
      smatt: 'Hjá um 1 af hverjum 100 stíflast margar smáæðar á fáeinum dögum. Það er lífshættulegt og heitir catastrophic antiphospholipid syndrome.',
    },
    {
      t: 'Meðgangan', h: 'Fylgjan á undir högg að sækja', x: 'Fylgjan er full af æðum og mótefnin setjast á frumur hennar.', r: ['and_medganga'], vissa: 'liklegt', sena: 'Fylgjan',
      lykill: [['#c88090', 'Greinar fylgjunnar'], ['#7ac0e8', 'Súrefni'], ['#8a7ae0', 'Mótefni']],
      kostir: [
        { n: 'Venjulega', x: 'Greinarnar vaxa þétt og sækja súrefni og næringu í blóð móðurinnar.', b: 'Gu 1005, 1006' },
        { n: 'Með mótefnum', x: 'Bólga kviknar, frumurnar grafa sig verr inn í legið og tappar geta myndast. Fóstrið fær þá minna.', r: ['and_medganga'] },
      ],
      smatt: 'Blóðtappar skýra ekki allt. Bólga og magnakerfið virðast ráða miklu. Aspirín og heparín eru oftast notuð saman á meðgöngu.',
    },
    {
      t: 'Greiningin', h: 'Tvö próf með löngu bili', x: 'Mótefnin ein duga ekki. Fólk þarf líka að hafa fengið blóðtappa eða ákveðin vandamál á meðgöngu.', r: ['and_ferli'], vissa: 'stadfest', sena: 'Profin',
      kostir: [
        { n: 'Eitt próf', x: 'Mótefni finnast hjá 1 til 5 af hverjum 100 sem virðast alveg hraustir. Þau ein duga því ekki til að valda heilkenninu.', r: ['and_tidni'] },
        { n: 'Tvö próf', x: 'Mótefnin þurfa að finnast aftur eftir að minnsta kosti 12 vikur.', r: ['and_ferli'] },
      ],
      smatt: 'Leitað er að þremur gerðum: lupus anticoagulant, mótefnum gegn cardiolipin og mótefnum gegn β2-glýkóprótein I.',
    },
    {
      t: 'Lyfin', h: 'Tvær leiðir, ólík útkoma', x: 'Blóðþynning fækkar nýjum töppum. Í rannsókn frá 2018 voru tvö lyf borin saman hjá fólki með allar þrjár gerðir mótefna.', r: ['and_traps'], vissa: 'stadfest', sena: 'Rannsoknin',
      kostir: [
        { n: 'Warfarín', x: 'Það hindrar K-vítamín og þar með nokkra storkuþætti í einu. Enginn fékk blóðtappa.', b: 'GG 861', r: ['and_traps'] },
        { n: 'Rivaroxaban', x: 'Það hindrar aðeins einn storkuþátt, Xa. Sjö af 59 fengu heilaslag eða hjartaáfall og rannsókninni var hætt.', r: ['and_traps'] },
      ],
      smatt: 'Lituðu punktarnir eru þeir sem fengu blóðtappa. Niðurstaðan á við um þennan áhættumikla hóp.',
      hlekkir: [['#/lyf/warfarin', 'Warfarín'], ['#/lyf/apixaban', 'Apixaban'], ['#/lyf/hydroxyklorokin', 'Hýdroxýklórókín']],
    },
    {
      t: 'Fjöldinn', h: 'Um 1 af hverjum 2000', x: 'Heilkennið getur staðið eitt og sér. Það fylgir líka stundum öðrum sjálfsofnæmissjúkdómum.', b: 'Ro 88', r: ['and_bmj', 'and_ferli'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Allt að þriðjungur fólks með rauða úlfa er líka með andfosfólípíð-heilkenni. Einn punktur af 2000 lýsir.',
    },
  ],
  breytt: [
    { n: 'Skotmarkið', adur: 'Mótefnin ráðast á fosfólípíð.', nu: 'Þau beinast aðallega að próteinum sem sitja á fosfólípíðum, mest að β2-glýkóprótein I.', vissa: 'stadfest', b: 'Ro 87', r: ['and_ferli'] },
    { n: 'Bara storknun', adur: 'Heilkennið snýst eingöngu um storkuþætti.', nu: 'Æðaþel, hvít blóðkorn og magnakerfið taka líka þátt. Blóðþynning lagar því ekki öll einkennin.', vissa: 'liklegt', r: ['and_ferli', 'and_bmj'] },
    { n: 'Nýju blóðþynningarlyfin', adur: 'Þau ættu að virka jafn vel og warfarín.', nu: 'Rivaroxaban varði verr en warfarín hjá fólki með allar þrjár gerðir mótefna.', vissa: 'stadfest', r: ['and_traps', 'and_bmj'] },
  ],
  spurn: [
    { q: 'Að hverju beinast mótefnin helst?', o: ['β2-glýkóprótein I', 'Hemóglóbíni', 'Insúlíni', 'Kollageni'], x: 'Próteinið situr á fosfólípíðum í himnum.', r: ['and_ferli'] },
    { q: 'Hvað gerist í tilraunaglasi með „lupus anticoagulant“?', o: ['Blóðið storknar seinna', 'Blóðið storknar strax', 'Blóðkornin springa', 'Ekkert breytist'], x: 'Í líkamanum er þessu öfugt farið.', b: 'Ro 88' },
    { q: 'Hvers vegna þarf tvö próf?', o: ['Mótefnin þurfa að vera viðvarandi', 'Fyrra prófið er alltaf rangt', 'Það þarf að mæla báða handleggi', 'Blóðið þarf að frjósa á milli'], x: 'Að minnsta kosti 12 vikur eiga að líða á milli.', r: ['and_ferli'] },
    { q: 'Hvar myndast tappar í bláæðum oftast?', o: ['Í fótleggjum', 'Í fingrum', 'Í hálsi', 'Í lifur'], x: 'Af slagæðum stíflast heilaæðar oftast.', r: ['and_ferli'] },
    { q: 'Hvað er átt við með tveimur höggum?', o: ['Mótefnin undirbúa og annað áreiti kveikir á storknun', 'Tveir tappar koma alltaf saman', 'Báðir foreldrar bera genið', 'Tvö lyf þarf að taka'], x: 'Aðgerð, sýking og meðganga eru dæmi um seinna höggið.', r: ['and_ferli'] },
    { q: 'Hvað sýndi rannsóknin á rivaroxaban og warfaríni?', o: ['Fleiri fengu blóðtappa af þeim sem tóku rivaroxaban', 'Lyfin vörðu jafn vel', 'Fleiri fengu blóðtappa af þeim sem tóku warfarín', 'Hvorugt lyfið þynnti blóð'], x: 'Þátttakendur höfðu allar þrjár gerðir mótefna.', r: ['and_traps'] },
  ],
}
