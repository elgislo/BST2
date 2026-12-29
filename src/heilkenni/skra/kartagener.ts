import type { Heilkenni } from '../gerd'

export const kartagener: Heilkenni = {
  id: 'kartagener', n: 'Kartagener', lina: 'Bifhárin slá ekki og líffærin geta speglast', litur: '#e0a070', leit: 'kartagener syndrome bifhár cilia primary ciliary dyskinesia PCD umhverfuset situs inversus dextrocardia berkjuskúlk bronchiectasis dynein DNAH5 spegluð líffæri immotile cilia',
  skref: [
    {
      t: 'Bifhárin', h: 'Færibandið í öndunarveginum stöðvast', x: 'Örfín bifhár þekja öndunarveginn. Þau slá í takt og ýta slími með ryki og bakteríum upp í kok. Í Kartagener slá þau illa eða alls ekki.', b: 'Al 582; Ro 471', r: ['kar_yfirlit'], vissa: 'stadfest', sena: 'Harin',
      lykill: [['#f0c8a0', 'Bifhár'], ['#c8d880', 'Slím'], ['#6a5a50', 'Ryk'], ['#58b070', 'Bakteríur']],
      kostir: [
        { n: 'Flestir', x: 'Hárið slær beint fram og dregst bogið til baka. Þannig færist slímið í eina átt.', b: 'Al 582' },
        { n: 'Kartagener', x: 'Slímið situr kyrrt og bakteríur fá næði til að fjölga sér.', b: 'Ro 471' },
      ],
      smatt: 'Myndin er mikið hægð. Hvert slag tekur um 0,1 til 0,2 sekúndur.',
    },
    {
      t: 'Mótorinn', h: 'Prótein sem sveigir hárið', x: 'Inni í hverju bifhári eru níu pör af pípum utan um tvær í miðjunni. Dynein situr á pörunum, togar í næsta par og sveigir hárið.', b: 'Al 582–583', r: ['kar_yfirlit'], vissa: 'stadfest', sena: 'Motorinn',
      lykill: [['#7aa0d8', 'Pípur'], ['#f08a3c', 'Dynein'], ['#d8b8f0', 'Miðpípur']],
      kostir: [
        { n: 'Dynein á sínum stað', x: 'Pörin togast hvert eftir öðru og hárið bognar.', b: 'Al 582–583' },
        { n: 'Dynein vantar', x: 'Þetta er algeng gerð gallans. Hjá um 30 af hverjum 100 lítur hárið þó rétt út í smásjá.', r: ['kar_yfirlit'] },
      ],
    },
    {
      t: 'Fóstrið', h: 'Straumur sem velur hlið', x: 'Snemma á fósturskeiði snúast bifhár í lítilli dæld og búa til straum til vinstri. Hann segir líkamanum hvor hliðin er hvor.', r: ['kar_yfirlit'], vissa: 'stadfest', sena: 'Hnuturinn',
      kostir: [
        { n: 'Hárin snúast', x: 'Straumurinn liggur alltaf í sömu átt. Þess vegna er hjartað vinstra megin hjá flestum.', r: ['kar_yfirlit'] },
        { n: 'Hárin eru kyrr', x: 'Þá ræður tilviljun. Um helmingur fæðist með líffæri á öðrum stað en venjulega.', r: ['kar_yfirlit', 'kar_situs'] },
      ],
      smatt: 'Myndin sýnir fóstrið eins og það snúi að þér. Vinstri hlið þess er því hægra megin á skjánum.',
    },
    {
      t: 'Líffærin', h: 'Hjartað getur verið hægra megin', x: 'Þegar öll líffærin eru spegluð heitir það umhverfuset. Kartagener er nafnið á því þegar það fer saman við berkjuskúlk og langvinna skútabólgu.', r: ['kar_situs', 'kar_yfirlit'], vissa: 'stadfest', sena: 'Liffaerin',
      lykill: [['#b83c48', 'Hjarta'], ['#8a4a38', 'Lifur'], ['#d89a78', 'Magi'], ['#7a4a90', 'Milta']],
      kostir: [
        { n: 'Algengasta röðin', x: 'Hjartað vísar til vinstri. Lifrin er hægra megin og maginn vinstra megin.' },
        { n: 'Allt speglað', x: 'Þetta veldur sjaldan vanda eitt og sér. Það uppgötvast oft af tilviljun á röntgenmynd.', r: ['kar_situs'] },
        { n: 'Hluti speglaður', x: 'Þá geta hjartagallar fylgt.', r: ['kar_yfirlit'] },
      ],
      smatt: 'Þriðja myndin er eitt dæmi af mörgum.',
    },
    {
      t: 'Lungun', h: 'Berkjurnar víkka og ná sér ekki', x: 'Slím sem situr eftir veldur sýkingum aftur og aftur. Bólgan skemmir veggi berkjanna og þær víkka til frambúðar. Þetta heitir berkjuskúlk.', b: 'Ro 470–471', r: ['kar_yfirlit'], vissa: 'stadfest', sena: 'Lungun',
      lykill: [['#e08a80', 'Berkjur'], ['#c8d880', 'Slím'], ['#58b070', 'Bakteríur']],
      kostir: [
        { n: 'Slímið fer upp', x: 'Berkjurnar mjókka út og haldast hreinar.' },
        { n: 'Slímið situr eftir', x: 'Þetta sést hjá um helmingi barna fyrir tíu ára aldur og hjá nær öllum fullorðnum.', r: ['kar_yfirlit'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Byrja oft á fyrsta degi', x: 'Smelltu á staðina.', r: ['kar_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'nef', n: 'Nef', p: [-0.3, 6.6, 0.6], hl: -90, sv: 'blettur', d: 7, m: 'Stíflað allt árið', med: { h: 'Nef og skútar', x: 'Nefið er stíflað frá því snemma á ævinni. Um fjórðungur finnur minni lykt.', r: ['kar_yfirlit'] } },
        { id: 'eyru', n: 'Eyru', p: [0.55, 6.75, 0], hl: 90, sv: 'blettur', d: 7, m: 'Vökvi í miðeyra', med: { h: 'Eyru', x: 'Vökvi og sýkingar í miðeyra eru algengar hjá börnum og geta dregið úr heyrn.', r: ['kar_yfirlit'] } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Blautur hósti', med: { h: 'Lungu', x: 'Um 80 af hverjum 100 eiga erfitt með öndun strax eftir fæðingu. Blautur hósti er síðan daglegur, allt árið.', r: ['kar_yfirlit'] } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.7, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Stundum hægra megin', med: { h: 'Hjarta', x: 'Spegluð staða truflar sjaldan starfsemina. Sum fæðast þó með hjartagalla.', r: ['kar_yfirlit', 'kar_situs'] } },
        { id: 'frjosemi', n: 'Frjósemi', p: [0.1, -0.1, 0.6], hl: 90, sv: 'blettur', d: 8, m: 'Oft skert', med: { h: 'Frjósemi', x: 'Um 80 af hverjum 100 körlum og 60 af hverjum 100 konum eiga erfiðara með að geta barn.', r: ['kar_yfirlit'] } },
      ],
    },
    {
      t: 'Frjósemin', h: 'Halinn er byggður eins og bifhár', x: 'Hali sáðfrumu hefur sömu níu pörin og dynein. Þess vegna synda sáðfrumurnar oft illa. Í eggjaleiðurunum eru líka bifhár.', b: 'Al 582–583; Ro 471', r: ['kar_yfirlit'], vissa: 'stadfest', sena: 'Sadfrumur',
      kostir: [
        { n: 'Halinn slær', x: 'Bylgja fer aftur eftir halanum og ýtir frumunni fram.', b: 'Al 582' },
        { n: 'Halinn er kyrr', x: 'Sáðfruman kemst ekki að egginu. Tæknifrjóvgun getur hjálpað.', r: ['kar_yfirlit'] },
      ],
    },
    {
      t: 'Tölurnar', h: 'Um einn af hverjum 10.000 til 30.000', x: 'Það er fjöldi þeirra sem hafa bifhár sem slá illa af erfðafræðilegri orsök. Aðeins hluti þeirra hefur spegluð líffæri.', r: ['kar_yfirlit'], vissa: 'liklegt', sena: 'Tolur',
      kostir: [
        { n: 'Allt speglað', x: 'Um 40 af hverjum 100.', r: ['kar_yfirlit'] },
        { n: 'Blönduð staða', x: 'Um 10 af hverjum 100.', r: ['kar_yfirlit'] },
        { n: 'Hjartagalli', x: 'Allt að 17 af hverjum 100.', r: ['kar_yfirlit'] },
      ],
      smatt: 'Líklega eru þetta fleiri, því margir fá aldrei greiningu.',
    },
    {
      t: 'Erfðirnar', h: 'Oftast þarf tvö breytt gen', x: 'Yfir 50 gen eru þekkt. Algengast er DNAH5, sem geymir uppskrift að hluta af dyneini. Barnið fær oftast eitt breytt eintak frá hvoru foreldri.', b: 'Ro 471', r: ['kar_yfirlit'], vissa: 'stadfest', sena: 'Erfdir',
      kostir: [
        { n: 'Tvö heil', x: 'Barnið erfir enga breytingu.' },
        { n: 'Arfberi', x: 'Bifhárin slá því annað eintakið dugar.' },
        { n: 'Tvö breytt', x: 'Bifhárin slá illa eða ekki.' },
      ],
      smatt: 'Örfá genanna erfast á annan hátt.',
    },
    {
      t: 'Meðferðin', h: 'Lungunum er haldið hreinum', x: 'Engin samþykkt meðferð kemur bifhárunum af stað. Markmiðið er að losa slímið reglulega og bregðast hratt við sýkingum.', r: ['kar_yfirlit'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Slímið losað', x: 'Slímið er losað úr berkjunum svo hægt sé að hósta því upp.', r: ['kar_yfirlit'] },
        { n: 'Sýklalyf', x: 'Þau fækka bakteríum en hreinsa ekki slímið. Í rannsókn fækkaði versnunum hjá þeim sem tóku azítrómýsín að staðaldri.', r: ['kar_yfirlit'] },
      ],
      smatt: 'Víkkunin sjálf gengur ekki til baka. Verið er að prófa mRNA til innöndunar við ákveðnum genabreytingum.',
      hlekkir: [['#/heilkenni/joubert', 'Joubert: önnur gerð af bifhárum']],
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'Árið 1933 var þrennunni lýst: spegluð líffæri, berkjuskúlk og skútabólga. Ekki var vitað hvað tengdi þetta saman.', nu: 'Á áttunda áratugnum kom í ljós að bifhárin slá ekki rétt. Það skýrir allt þrennt.', vissa: 'stadfest', r: ['kar_tilfelli', 'kar_yfirlit'] },
    { n: 'Greiningin', adur: 'Bifhárin voru skoðuð í rafeindasmásjá. Þannig finnast um 70 af hverjum 100.', nu: 'Nú er fleiru beitt saman: mælingu á NO í nefi, erfðaprófi og smásjá. Ekkert eitt próf útilokar þetta.', vissa: 'stadfest', r: ['kar_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvað gera bifhárin í öndunarveginum?', o: ['Ýta slími og ryki upp í kok', 'Taka upp súrefni', 'Hita loftið', 'Búa til slím'], x: 'Þau slá í takt og færa slímið í eina átt.', b: 'Al 582' },
    { q: 'Hvaða prótein sveigir bifhárið?', o: ['Dynein', 'Mýósín', 'Kollagen', 'Hemóglóbín'], x: 'Það situr á pípupörunum og togar í næsta par.', b: 'Al 582–583' },
    { q: 'Hvers vegna geta líffærin speglast?', o: ['Straumurinn sem velur hlið verður ekki til í fóstrinu', 'Hjartað flyst eftir fæðingu', 'Lungun ýta hjartanu', 'Barnið snýr öfugt í móðurkviði'], x: 'Án straumsins ræður tilviljun.', r: ['kar_yfirlit'] },
    { q: 'Hvað er berkjuskúlk?', o: ['Varanleg víkkun á berkjum', 'Krampi í berkjum', 'Vökvi í brjóstholi', 'Of mörg bifhár'], x: 'Sýkingar og bólga skemma veggi berkjanna.', b: 'Ro 470–471' },
    { q: 'Hvers vegna synda sáðfrumur oft illa?', o: ['Halinn er byggður eins og bifhár', 'Þær eru of stórar', 'Þær vantar kjarna', 'Þær eru of margar'], x: 'Halinn notar líka dynein.', b: 'Ro 471' },
    { q: 'Hvernig erfist þetta oftast?', o: ['Tvö breytt gen, eitt frá hvoru foreldri', 'Eitt breytt gen frá öðru foreldri', 'Aðeins frá móður', 'Það erfist aldrei'], x: 'Foreldrarnir eru þá arfberar.', b: 'Ro 471' },
  ],
}
