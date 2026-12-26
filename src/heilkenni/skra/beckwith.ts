import type { Heilkenni } from '../gerd'

export const beckwith: Heilkenni = {
  id: 'beckwith', n: 'Beckwith-Wiedemann', lina: 'Líkaminn vex of hratt í móðurkviði og fyrstu árin', litur: '#f0a840', leit: 'beckwith wiedemann syndrome bws igf2 cdkn1c h19 erfðamerking imprinting wilms tumor macroglossia stór tunga omphalocele ofvöxtur 11p15',
  skref: [
    {
      t: 'Genin', h: 'Vaxtargen og bremsa', x: 'Á litningi 11 er gen sem örvar vöxt og annað sem heldur aftur af honum. Þau eru merkt eftir því frá hvoru foreldri þau koma. Í Beckwith-Wiedemann ruglast merkingin og jafnvægið raskast.', b: 'Ro 262', r: ['bec_yfirlit', 'bec_samkomulag'], vissa: 'stadfest', sena: 'Genin',
      lykill: [['#f0a840', 'IGF2: örvar vöxt'], ['#58b8a0', 'CDKN1C: bremsa'], ['#e86a5a', 'Þaggað gen']],
      kostir: [
        { n: 'Flestir', x: 'IGF2 er lesið af eintaki föður og CDKN1C af eintaki móður.', r: ['bec_yfirlit'] },
        { n: 'Engin bremsa', x: 'Merking móður á bremsunni tapast og hún þagnar. Þetta er algengast, um 50 af hverjum 100.', r: ['bec_yfirlit'] },
        { n: 'Tvöfaldur vöxtur', x: 'Vaxtargenið vaknar líka á eintaki móður. Þetta á við um 5 til 10 af hverjum 100.', r: ['bec_yfirlit'] },
        { n: 'Tvennt frá föður', x: 'Í hluta frumnanna koma báðir bútarnir frá föður. Þetta á við um 20 af hverjum 100.', r: ['bec_yfirlit'] },
      ],
      smatt: 'Myndin er einfölduð. Fleiri gen eru á svæðinu.',
      hlekkir: [['#/heilkenni/praderwilli', 'Prader-Willi: annað heilkenni þar sem erfðamerking skiptir máli']],
    },
    {
      t: 'Vöxturinn', h: 'Frumurnar skipta sér oftar', x: 'IGF2 er vaxtarefni og CDKN1C hægir á frumuskiptingu. Þegar annað eykst eða hitt minnkar vaxa vefirnir hraðar. Stundum stækka líffæri eins og lifur og nýru.', b: 'Ro 261–262', r: ['bec_yfirlit'], vissa: 'stadfest', sena: 'Voxtur',
      lykill: [['#f0a840', 'Vaxtarefni'], ['#d8a088', 'Frumur']],
      kostir: [
        { n: 'Jafnvægi', x: 'Bremsan heldur á móti vaxtarefninu.' },
        { n: 'Ójafnvægi', x: 'Meira verður til af frumum á sama tíma. Það hægir á vextinum þegar líður á æskuna.', r: ['bec_yfirlit'] },
      ],
    },
    {
      t: 'Blandan', h: 'Ekki allar frumur eru með breytinguna', x: 'Breytingin verður oftast snemma á fósturskeiði og fer þá aðeins í hluta frumnanna. Þess vegna eru einkennin svo misjöfn og blóðprufa getur verið neikvæð þó að heilkennið sé til staðar.', r: ['bec_yfirlit', 'bec_samkomulag'], vissa: 'stadfest', sena: 'Mosaik',
      lykill: [['#f0a840', 'Fruma með breytinguna'], ['#7a7098', 'Fruma án hennar']],
      kostir: [
        { n: 'Lítill hluti', x: 'Einkennin geta verið væg eða bundin við einn líkamshluta.', r: ['bec_yfirlit'] },
        { n: 'Stór hluti', x: 'Hlutfallið getur verið ólíkt eftir vefjum hjá sama barni.', r: ['bec_yfirlit'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Stór tunga er algengust', x: 'Smelltu á staðina.', b: 'Ro 261–262', r: ['bec_yfirlit', 'bec_samkomulag'], vissa: 'stadfest',
      stadir: [
        { id: 'eyru', n: 'Eyru', p: [-0.55, 6.75, 0], hl: -90, sv: 'blettur', d: 7, m: 'Litlar rákir', med: { h: 'Eyru', x: 'Sum börn eru með rákir eða litlar dældir í eyrunum.', r: ['bec_yfirlit'] } },
        { id: 'tunga', n: 'Tunga', p: [0.2, 6.3, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Stór tunga', med: { h: 'Tunga', x: 'Stór tunga getur þrengt að öndun og gert erfiðara að sjúga og tala. Um 40 af hverjum 100 fara í aðgerð til að minnka hana.', r: ['bec_yfirlit'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Galli hjá sumum', med: { h: 'Hjarta', x: 'Um 13 til 20 af hverjum 100 eru með hjartagalla, oft vægan.', r: ['bec_yfirlit'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Getur stækkað', med: { h: 'Lifur', x: 'Lifrin getur verið stór. Æxli í lifur er næstalgengasta æxlið í þessu heilkenni.', b: 'Ro 261–262', r: ['bec_yfirlit'] } },
        { id: 'bris', n: 'Bris', p: [0.2, 2.3, 0.6], hl: 90, lif: ['bris'], d: 7, m: 'Of mikið insúlín', med: { h: 'Bris', x: 'Nýburinn getur myndað of mikið insúlín og þá fellur blóðsykurinn.', r: ['bec_yfirlit'] } },
        { id: 'nyru', n: 'Nýru', p: [-0.5, 1.95, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Wilms-æxli', med: { h: 'Nýru', x: 'Nýrun geta stækkað. Wilms-æxli í nýra er algengasta æxlið.', b: 'Ro 261–262', r: ['bec_yfirlit'] } },
        { id: 'nafli', n: 'Nafli', p: [0.1, 1.2, 0.75], hl: 90, sv: 'blettur', d: 7, m: 'Op á kviðvegg', med: { h: 'Nafli', x: 'Kviðveggurinn lokast stundum ekki við naflann og hluti þarma liggur utan við í himnu. Það er lagað með aðgerð.', r: ['bec_yfirlit'] } },
      ],
      smatt: 'Fá börn eru með öll einkennin.',
    },
    {
      t: 'Blóðsykurinn', h: 'Getur fallið fyrstu dagana', x: 'Blóðsykur lækkar hjá um 30 til 60 af hverjum 100 nýburum með heilkennið. Ástæðan er of mikið insúlín.', r: ['bec_yfirlit'], vissa: 'stadfest', sena: 'Sykurinn',
      lykill: [['#f0a840', 'Blóðsykur'], ['#6a9ae0', 'Insúlín']],
      kostir: [
        { n: 'Flestir nýburar', x: 'Blóðsykurinn lækkar aðeins eftir fæðingu og jafnar sig.' },
        { n: 'Með heilkennið', x: 'Blóðsykurinn getur fallið mikið. Oftast lagast það á nokkrum dögum en sum börn þurfa lyf eða aðgerð.', r: ['bec_yfirlit'] },
      ],
      smatt: 'Línurnar eru teiknaðar til skýringar en ekki mældar.',
    },
    {
      t: 'Ójafn vöxtur', h: 'Önnur hlið líkamans getur vaxið meira', x: 'Þegar breyttu frumurnar eru fleiri öðrum megin verður sá helmingur stærri. Það sést helst á fótleggjunum.', r: ['bec_yfirlit', 'bec_samkomulag'], vissa: 'stadfest', sena: 'Fotleggir',
      kostir: [
        { n: 'Mislangir leggir', x: 'Mjaðmagrindin hallar og hryggurinn sveigist á móti.' },
        { n: 'Upphækkun í skó', x: 'Hækkun undir styttri fætinum getur dugað. Stundum þarf aðgerð.', r: ['bec_yfirlit'] },
      ],
      smatt: 'Munurinn er ýktur á myndinni.',
    },
    {
      t: 'Tölurnar', h: 'Flestir fá aldrei æxli', x: 'Hættan er mest fyrstu tvö árin og minnkar svo. Ekki er vitað til þess að fullorðnir með heilkennið séu í aukinni hættu.', r: ['bec_yfirlit'], vissa: 'stadfest', sena: 'Tolur',
      kostir: [
        { n: 'Stór tunga', x: 'Um 90 af hverjum 100.', r: ['bec_yfirlit'] },
        { n: 'Lágur blóðsykur', x: 'Um 30 til 60 af hverjum 100. Myndin sýnir 45.', r: ['bec_yfirlit'] },
        { n: 'Æxli', x: 'Um 8 af hverjum 100 fá æxli í æsku. Um helmingur þeirra er Wilms-æxli.', r: ['bec_yfirlit'] },
      ],
    },
    {
      t: 'Hættan', h: 'Orsökin segir til um hættuna', x: 'Það skiptir máli hvaða breyting veldur heilkenninu. Þess vegna er genið rannsakað þótt greiningin sé ljós.', r: ['bec_yfirlit'], vissa: 'stadfest', sena: 'Ahaettan',
      kostir: [
        { n: 'Vaxtargen lesið tvisvar', x: 'Hættan er mest, um 28 af hverjum 100. Næstum alltaf er það Wilms-æxli.', r: ['bec_yfirlit'] },
        { n: 'Tvöfalt frá föður', x: 'Um 16 af hverjum 100.', r: ['bec_yfirlit'] },
        { n: 'Bremsan þögnuð', x: 'Hættan er minnst, tæplega 3 af hverjum 100.', r: ['bec_yfirlit'] },
      ],
    },
    {
      t: 'Eftirlitið', h: 'Ómun finnur æxli snemma', x: 'Börnin fara reglulega í ómun af kvið fyrstu árin. Æxli sem finnst lítið er auðveldara að meðhöndla.', r: ['bec_yfirlit'], vissa: 'stadfest', sena: 'Omun',
      lykill: [['#8ad0f0', 'Hljóðbylgjur'], ['#c8609a', 'Æxli']],
      kostir: [
        { n: 'Ekkert finnst', x: 'Þannig er það oftast.' },
        { n: 'Hnútur finnst', x: 'Þá er reynt að fjarlægja hann og hlífa sem mestu af nýranu.', r: ['bec_yfirlit'] },
      ],
      smatt: 'Leiðbeiningum í Evrópu og Bandaríkjunum ber ekki saman um hvort öll börnin þurfi sama eftirlit.',
    },
    {
      t: 'Fjöldinn', h: 'Um eitt barn af 10.000', x: 'Oftast verður breytingin ný hjá barninu. Stundum erfist hún og þá skiptir máli hvort hún kemur frá móður eða föður.', r: ['bec_yfirlit'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Heilkennið er algengara eftir tæknifrjóvgun, um 1 af 1.100, en er sjaldgæft þar líka.',
    },
  ],
  breytt: [
    { n: 'Róf', adur: 'Barn þurfti að vera stórt við fæðingu og með stóra tungu og op á kviðvegg.', nu: 'Nú er talað um róf. Aðeins um helmingur þeirra sem eru með breytingu á litningi 11 er óvenjustór við fæðingu.', vissa: 'stadfest', r: ['bec_samkomulag'] },
    { n: 'Greining með stigum', adur: 'Ekki var samkomulag um hvernig ætti að greina heilkennið.', nu: 'Frá 2018 eru gefin stig fyrir hvert einkenni. Fjögur stig nægja til greiningar þótt genarannsókn sé neikvæð.', vissa: 'stadfest', r: ['bec_samkomulag', 'bec_yfirlit'] },
  ],
  spurn: [
    { q: 'Á hvaða litningi eru genin sem skipta máli?', o: ['Litningi 11', 'Litningi 21', 'X-litningi', 'Litningi 15'], x: 'Á litningi 15 eru genin sem tengjast Prader-Willi.', r: ['bec_yfirlit'] },
    { q: 'Hvað gerir CDKN1C?', o: ['Hægir á frumuskiptingu', 'Örvar vöxt', 'Flytur súrefni', 'Myndar insúlín'], x: 'Ef genið þagnar vantar bremsu.', r: ['bec_yfirlit'] },
    { q: 'Hvers vegna getur blóðprufa verið neikvæð?', o: ['Aðeins hluti frumna er með breytinguna', 'Genið er ekki til í blóði', 'Heilkennið er smitandi', 'Breytingin hverfur með aldri'], x: 'Hlutfallið er ólíkt eftir vefjum.', r: ['bec_yfirlit'] },
    { q: 'Hvers vegna fellur blóðsykur hjá sumum nýburum?', o: ['Brisið myndar of mikið insúlín', 'Lifrin er of lítil', 'Þarmarnir taka ekki upp sykur', 'Nýrun hætta að starfa'], x: 'Þetta lagast oftast á nokkrum dögum.', r: ['bec_yfirlit'] },
    { q: 'Hvaða æxli er algengast?', o: ['Wilms-æxli í nýra', 'Sortuæxli', 'Heilaæxli', 'Beinæxli'], x: 'Um helmingur æxlanna er af þeirri gerð.', b: 'Ro 261–262', r: ['bec_yfirlit'] },
    { q: 'Hvenær er hættan á æxli mest?', o: ['Fyrstu tvö árin', 'Á unglingsárum', 'Um þrítugt', 'Eftir sextugt'], x: 'Eftir það minnkar hún.', r: ['bec_yfirlit'] },
  ],
}
