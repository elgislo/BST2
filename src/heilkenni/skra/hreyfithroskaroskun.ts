import type { Heilkenni } from '../gerd'

export const hreyfithroskaroskun: Heilkenni = {
  id: 'hreyfithroskaroskun', n: 'Hreyfiþroskaröskun', lina: 'Þegar heilinn á erfiðara með að spá fyrir um hreyfingar', litur: '#ffb35a', leit: 'hreyfiþroskaröskun hreyfiþroski dcd developmental coordination disorder dyspraxía dyspraxia klaufska samhæfing fínhreyfingar grófhreyfingar',
  skref: [
    {
      t: 'Hvar', h: 'Hreyfingin lærist hægar', x: 'Vöðvarnir virka. Það er samhæfingin sem lærist hægar og það háir fólki í daglegu lífi. Oftast er talað um 5 til 6% barna, en aðeins 1,7% þegar skilmerkin eru ströng. Smelltu á stað.', r: ['hreyf_leid', 'hreyf_bresk'], vissa: 'stadfest',
      stadir: [
        { id: 'hvirfil', n: 'Hvirfilblað', p: [0.35, 7.55, -0.35], hl: 90, sv: 'blettur', d: 7, m: 'Tengir sjón og hreyfingu', med: { h: 'Tengir sjón og hreyfingu', x: 'Hér mætast boð frá augum, húð og liðum. Heilinn notar þau til að vita hvar líkaminn er miðað við hlutina í kring.', b: 'Gu 692, 699' } },
        { id: 'litli', n: 'Litli heili', p: [-0.3, 6.65, -0.6], hl: -90, sv: 'blettur', d: 7, m: 'Ber saman og leiðréttir', med: { h: 'Ber saman og leiðréttir', x: 'Litli heili ber hreyfinguna sem átti að verða saman við þá sem varð. Ef munur er á þeim sendir hann leiðréttingu.', b: '251; Gu 681' } },
        { id: 'lidir', n: 'Vöðvar og liðir', p: [1.9, 2.9, 0.1], hl: 90, sv: 'blettur', d: 9, m: 'Segja hvar líkaminn er', med: { h: 'Segja hvar líkaminn er', x: 'Skynjarar í vöðvum, sinum og liðum láta heilann vita um stöðu og hraða, líka þegar augun eru lokuð.', b: 'Gu 681, 687' } },
      ],
    },
    {
      t: 'Spáin', h: 'Heilinn er á undan boltanum', x: 'Boð frá líkamanum eru alltaf aðeins of sein. Heilinn spáir því fyrir um hvar hendur og bolti verða.', b: 'Gu 687', r: ['hreyf_likan'], vissa: 'liklegt', sena: 'Gripid',
      kostir: [
        { n: 'Með góðri spá', x: 'Hendurnar leggja af stað áður en boltinn kemur. Litli heili reiknar áfram frá hraða og stefnu.', b: 'Gu 687, 689', r: ['hreyf_likan'] },
        { n: 'Án spár', x: 'Ef heilinn biði eftir skynjuninni færu hendurnar of seint af stað. Svona virkar enginn alveg, þetta er til skýringar.', b: 'Gu 687' },
        { n: 'Með hreyfiþroskaröskun', x: 'Spáin er ónákvæmari. Í lítilli rannsókn gripu drengir með hreyfiþroskaröskun flesta léttu boltana, en hreyfingin var breytilegri og ójafnari milli handa.', r: ['hreyf_safn', 'hreyf_grip'] },
      ],
      smatt: 'Tímasetningin er ýkt svo munurinn sjáist.',
    },
    {
      t: 'Gríptu', h: 'Finndu spána í þér', x: 'Sendu boltann og ýttu þegar hann lendir í hringnum. Í annarri hverri umferð hverfur hann á bak við vegg og þá er spáin ein eftir.', b: 'Gu 687, 689', vissa: 'stadfest', sena: 'Boltinn', leikur: 'Boltaleikur',
      smatt: 'Leikurinn sýnir hvernig spá virkar. Hann segir ekkert um hvort einhver er með hreyfiþroskaröskun.',
    },
    {
      t: 'Æfingin', h: 'Litli heili lærir af villunni', x: 'Dragðu sleðann og fylgdu villuboðunum.', b: 'Gu 686', vissa: 'liklegt', sena: 'Aefing', sledi: 'Æfing',
      lykill: [['#8fb4ff', 'Purkinje-fruma'], ['#ff8a5a', 'Climbing fiber með villuboð']],
      kostir: [
        { n: 'Fyrst', x: 'Kastið fer annað en ætlað var. Climbing fibers bera boð um villuna til Purkinje-frumna í litla heila.', b: 'Gu 686' },
        { n: 'Eftir nokkur köst', x: 'Purkinje-frumur breyta því hve næmar þær eru og næsta kast verður nær. Stundum duga fá köst, stundum þarf hundruð.', b: 'Gu 686' },
        { n: 'Eftir mikla æfingu', x: 'Villuboðin þagna og hreyfingin verður sjálfvirk. Með hreyfiþroskaröskun gerist það síður og hreyfingin krefst áfram meiri athygli.', b: 'Gu 686', r: ['hreyf_yfirlit'] },
      ],
      smatt: 'Hvernig litli heili lærir er ekki vitað í smáatriðum. Myndin sýnir helstu kenninguna.',
    },
    {
      t: 'Heilinn', h: 'Net sem vinna saman', x: 'Litli heili, hvirfilblað og ennisblað mynda net fyrir hreyfingar. Þar hefur munur fundist, en ekki alltaf sá sami.', r: ['hreyf_yfirlit', 'hreyf_leid'], vissa: 'liklegt', sena: 'Heilinn',
      lykill: [['#ffb35a', 'Litli heili'], ['#6fd0c0', 'Hvirfilblað'], ['#a99cff', 'Ennisblað']],
      kostir: [
        { n: 'Aðrir', x: 'Boð fara í hring frá heilaberki til litla heila og aftur til baka um stúkuna. Þannig er næsta hreyfing tilbúin áður en þeirri fyrri lýkur.', b: 'Gu 681, 687' },
        { n: 'Með hreyfiþroskaröskun', x: 'Virknin er önnur í þessum netum. Í einni rannsókn á 34 börnum var minna af gráu efni í hlutum litla heila og heilastofns. Tveir þriðju þeirra voru líka með ADHD.', r: ['hreyf_yfirlit', 'hreyf_litli'] },
        { n: 'Eftir þjálfun', x: 'Þegar 47 börn höfðu æft verk sem þau völdu sjálf var grátt efni orðið meira á nokkrum stöðum í litla heila.', r: ['hreyf_coop'], vissa: 'ovist' },
      ],
      smatt: 'Birtan er til skýringar. Munurinn er meðaltal og ekki er hægt að greina röskunina með heilamynd.',
    },
    {
      t: 'Daglegt líf', h: 'Þar sem það finnst mest', x: 'Hreyfingar sem aðrir gera án þess að hugsa kosta tíma og athygli.', r: ['hreyf_leid', 'hreyf_yfirlit'], vissa: 'liklegt', sena: 'Dagur',
      kostir: [
        { n: 'Að skrifa', x: 'Í enskri rannsókn skrifuðu börnin færri orð. Penninn fór jafn hratt og hjá öðrum en stoppaði lengur.', r: ['hreyf_skrift'] },
        { n: 'Að leika', x: 'Börn með hreyfiþroskaröskun taka sjaldnar þátt í leikjum og íþróttum. Þol og styrkur mælast þá oft minni, sem gerir næsta leik enn erfiðari.', r: ['hreyf_leikur', 'hreyf_form'] },
        { n: 'Að keyra', x: 'Í aksturshermi gekk ungu fólki vel á beinum vegi en verr í beygjum. Viðbragð við gangandi fólki tók um 50% lengri tíma.', r: ['hreyf_akstur'] },
      ],
      smatt: 'Myndirnar eru til skýringar.',
    },
    {
      t: 'Hvaðan', h: 'Erfðir og upphaf lífsins', x: 'Orsökin er ekki þekkt. Tvennt eykur líkurnar.', r: ['hreyf_leid'], vissa: 'liklegt', sena: 'Hvadan',
      kostir: [
        { n: 'Erfðir', x: 'Í sænskri tvíburarannsókn skýrðu erfðir um 70% af breytileikanum. Óvissan er mikil, frá 35 til 83%. Hluti þeirra erfða er sameiginlegur með einhverfu og ADHD.', r: ['hreyf_tvib'] },
        { n: 'Fæðing fyrir tímann', x: 'Um 21% fyrirbura fá hreyfiþroskaröskun, um tvöfalt fleiri en önnur börn. Líkurnar aukast eftir því sem barnið fæðist fyrr.', r: ['hreyf_fyrir'], vissa: 'stadfest' },
      ],
      smatt: 'Fólkið á myndinni er tilbúið.',
    },
    {
      t: 'Í gegnum lífið', h: 'Eldist oft ekki af', x: 'Fylgdu tíu börnum með hreyfiþroskaröskun.', r: ['hreyf_leid'], vissa: 'stadfest', sena: 'Aldur', sledi: 'Aldur', horn: { fra: [0, 0.6, 13], a: [0, 0, 0] },
      lykill: [['#ffb35a', 'Hreyfingar eru erfiðar'], ['#5a7a88', 'Hreyfingar há ekki lengur']],
      kostir: [
        { n: '5 ára', x: 'Hreyfiþroski ungra barna er mjög misjafn. Þess vegna er röskunin yfirleitt ekki greind fyrir fimm ára aldur.', r: ['hreyf_leid'] },
        { n: 'Unglingsár', x: '50 til 70% eiga áfram erfitt með hreyfingar.', r: ['hreyf_leid'] },
        { n: 'Fullorðin', x: 'Margt er orðið æft, en ný færni getur tekið lengri tíma, til dæmis að læra á bíl. Í finnskri rannsókn gekk fólk í þessum hópi aðeins færri skref á dag við 25 ára aldur.', r: ['hreyf_leid', 'hreyf_skref'] },
      ],
      smatt: 'Fólkið á myndinni er tilbúið. Sex af tíu er miðjan í bilinu 50 til 70%.',
    },
    {
      t: 'Stuðningur', h: 'Að æfa það sem skiptir máli', x: 'Alþjóðlegar leiðbeiningar mæla með að æfa verkin sjálf. Rannsóknirnar eru þó margar litlar.', r: ['hreyf_leid', 'hreyf_cochrane'], vissa: 'liklegt', sena: 'Studningur',
      kostir: [
        { n: 'Verkið sjálft', x: 'Barn sem vill læra að hjóla æfir sig á hjóli. Safngreining fann sterk áhrif af slíkri þjálfun en veik af því að þjálfa undirstöður eins og skynjun. Cochrane-yfirferð taldi óvissuna mjög mikla.', r: ['hreyf_medferd', 'hreyf_cochrane'] },
        { n: 'Sjá það fyrir sér', x: 'Barnið horfir á hreyfinguna og ímyndar sér hana áður en það framkvæmir. Í rannsókn á 54 börnum gekk það jafn vel og hefðbundin hreyfiþjálfun.', r: ['hreyf_imynd', 'hreyf_spa'] },
        { n: 'Önnur leið', x: 'Þegar skriftin er erfið er lagt til að læra á lyklaborð samhliða. Þá kemst það til skila sem barnið kann.', r: ['hreyf_leid'] },
        { n: 'Líðan', x: 'Kvíði er algengari hjá börnum með hreyfiþroskaröskun, en mjög misjafn milli þeirra. Þess vegna skiptir líka máli að tala um líðanina.', r: ['hreyf_kvidi'] },
      ],
      hlekkir: [['#/heilkenni/malthroskaroskun', 'Málþroskaröskun'], ['#/heilkenni/lesroskun', 'Lesröskun']],
      smatt: 'Myndirnar eru til skýringar.',
    },
  ],
  breytt: [
    { n: 'Klaufska', adur: 'Barnið er klaufskt eða nennir ekki að vanda sig.', nu: 'Hreyfiþroskaröskun er taugaþroskaröskun. Munurinn kemur fram í því hvernig heilinn spáir fyrir um hreyfingar og gerir þær sjálfvirkar.', vissa: 'stadfest', r: ['hreyf_leid', 'hreyf_safn'] },
    { n: 'Aldurinn', adur: 'Þetta eldist af börnum.', nu: 'Hjá 50 til 70% halda erfiðleikarnir áfram fram á unglingsár.', vissa: 'stadfest', r: ['hreyf_leid'] },
    { n: 'Heitið', adur: 'Orðið dyspraxía var notað um margt, líka vanda sem tengist ekki hreyfingum.', nu: 'Sérfræðingar mæla með einu heiti, developmental coordination disorder. Á íslensku er það hreyfiþroskaröskun.', vissa: 'stadfest', r: ['hreyf_leid'] },
    { n: 'Þjálfunin', adur: 'Fyrst þurfti að þjálfa undirstöður eins og jafnvægi og skynjun og þá kæmi hitt af sjálfu sér.', nu: 'Áhrifin eru meiri þegar verkið sjálft er æft, til dæmis að reima eða hjóla.', vissa: 'liklegt', r: ['hreyf_medferd'] },
  ],
  spurn: [
    { q: 'Hvað gerir litli heili þegar við hreyfum okkur?', o: ['Ber saman ætlaða hreyfingu og þá sem varð', 'Framleiðir orku fyrir vöðvana', 'Geymir orðaforða', 'Stýrir líkamshita'], x: 'Ef munur er á þeim sendir hann leiðréttingu.', b: '251; Gu 681' },
    { q: 'Hvers vegna þarf heilinn að spá fyrir um hreyfingar?', o: ['Boð frá líkamanum berast of seint', 'Augun sjá aðeins kyrra hluti', 'Vöðvar geta aðeins hreyfst einu sinni á sekúndu', 'Heilinn fær engin boð frá fótunum'], x: 'Boð frá fótum eru 15 til 20 millisekúndur á leiðinni og á meðan er líkaminn kominn annað.', b: 'Gu 687' },
    { q: 'Hvað gera climbing fibers þegar við lærum nýja hreyfingu?', o: ['Bera villuboð til Purkinje-frumna', 'Draga saman vöðva', 'Flytja súrefni til litla heila', 'Mynda mýli'], x: 'Þegar hreyfingin er orðin nákvæm þarf ekki lengur að senda villuboð.', b: 'Gu 686' },
    { q: 'Hve mörg halda áfram að eiga erfitt með hreyfingar á unglingsárum?', o: ['50 til 70%', 'Um 5%', 'Enginn', 'Allir'], x: 'Hreyfiþroskaröskun eldist oft ekki af fólki.', r: ['hreyf_leid'] },
    { q: 'Hvernig tengist fæðing fyrir tímann hreyfiþroskaröskun?', o: ['Fyrirburar eru um tvöfalt líklegri til að fá hana', 'Allir fyrirburar fá hana', 'Fyrirburar fá hana aldrei', 'Aðeins fyrirburar fá hana'], x: 'Um 21% fyrirbura voru með hreyfiþroskaröskun í safngreiningu á 32 rannsóknum.', r: ['hreyf_fyrir'] },
    { q: 'Hvað einkennir verkefnamiðaða þjálfun?', o: ['Verkið sjálft er æft', 'Aðeins vöðvastyrkur er þjálfaður', 'Barnið hvílist í stað þess að æfa', 'Lyf er tekið fyrir æfingu'], x: 'Barn sem vill læra að hjóla æfir sig á hjóli.', r: ['hreyf_medferd'] },
  ],
}
