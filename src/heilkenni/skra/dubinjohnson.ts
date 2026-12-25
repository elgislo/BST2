import type { Heilkenni } from '../gerd'

export const dubinjohnson: Heilkenni = {
  id: 'dubinjohnson', n: 'Dubin-Johnson', lina: 'Lifrina vantar dælu og hún verður dökk', litur: '#8ac05a', leit: 'dubin johnson rotor abcc2 mrp2 bilirúbín gula svört lifur gall samtengt',
  skref: [
    {
      t: 'Dælan', h: 'Dæluna út í gallið vantar', x: 'Lifrin gerir gula litarefnið bilirúbín vatnsleysanlegt og dælir því út í gall. Dælan heitir MRP2. Í Dubin-Johnson virkar hún ekki.', b: 'Ro 605–606; GG 93', r: ['dub_mrp3'], vissa: 'stadfest', sena: 'Daelan',
      lykill: [['#e8b030', 'Bilirúbín'], ['#8ac05a', 'Samtengt bilirúbín'], ['#4aa8b8', 'MRP2'], ['#e08048', 'MRP3']],
      kostir: [
        { n: 'Dælan virkar', x: 'Samtengt bilirúbín fer út í gallið og þaðan í þarmana.', b: 'Ro 605' },
        { n: 'Dæluna vantar', x: 'Önnur dæla, MRP3, tekur við og sendir efnið aftur út í blóðið. Þá hækkar bilirúbín í blóði.', r: ['dub_mrp3', 'dub_abcc2'] },
      ],
    },
    {
      t: 'Bilirúbínið', h: 'Önnur gerð gulu en í Gilbert', x: 'Í Gilbert er lifrin sein að binda bilirúbínið. Í Dubin-Johnson tekst það, en efnið kemst ekki út.', b: 'Ro 605–606', r: ['dub_ferli'], vissa: 'stadfest', sena: 'Gerdin',
      lykill: [['#e8b030', 'Ósamtengt bilirúbín'], ['#8ac05a', 'Samtengt bilirúbín']],
      kostir: [
        { n: 'Gilbert', x: 'Ósamtengt bilirúbín hækkar. Það er bundið próteini og kemst ekki í þvag.', b: 'Ro 606; Gu 840–841' },
        { n: 'Dubin-Johnson', x: 'Mest hækkar samtengt bilirúbín, sem leysist í vatni.', b: 'Ro 606', r: ['dub_ferli'] },
      ],
      hlekkir: [['#/heilkenni/gilbert', 'Gilbert og Crigler-Najjar']],
      smatt: 'Hæð súlnanna er til skýringar og sýnir ekki mældar tölur.',
    },
    {
      t: 'Lifrin', h: 'Lifrin verður dökk', x: 'Dökkt litarefni safnast í leysikorn lifrarfrumna. Lifrin getur orðið nærri svört en er samt byggð eins og aðrar lifrar.', r: ['dub_svart'], vissa: 'stadfest', sena: 'Lifrin',
      lykill: [['#241c20', 'Dökkt litarefni']],
      kostir: [
        { n: 'Flestir', x: 'Lifrin er rauðbrún.' },
        { n: 'Með heilkennið', x: 'Litarefnið er talið skylt melaníni. Það virðist ekki skaða lifrina.', r: ['dub_svart'], vissa: 'liklegt' },
      ],
    },
    {
      t: 'Gulan', h: 'Oft sést ekkert', x: 'Gulan er oftast væg og kemur og fer. Sumir finna fyrir þreytu eða óþægindum í maga.', r: ['dub_svart'], vissa: 'stadfest', sena: 'Gulan',
      kostir: [
        { n: 'Oftast', x: 'Gulan er lítil eða sést ekki.', r: ['dub_svart'] },
        { n: 'Undir álagi', x: 'Gulan getur orðið sýnileg í öðrum veikindum, á meðgöngu eða með getnaðarvarnartöflum.', r: ['dub_svart'] },
      ],
      smatt: 'Gula getur átt margar aðrar orsakir og þá þarf að finna þær.',
    },
    {
      t: 'Nýburar', h: 'Stundum byrjar það strax', x: 'Í rannsókn á 28 börnum með heilkennið kom gulan á fyrstu viku ævinnar. Börnin döfnuðu vel.', r: ['dub_nyburar'], vissa: 'stadfest', sena: 'Nyburar',
      kostir: [
        { n: 'Fyrsta árið', x: 'Gulan hvarf á 3 til 6 mánuðum.', r: ['dub_nyburar'] },
        { n: 'Seinna', x: 'Um 43 af hverjum 100 fengu gulu aftur síðar.', r: ['dub_nyburar'] },
      ],
      smatt: 'Ferlarnir sýna gang mála en ekki mældar tölur.',
    },
    {
      t: 'Þvagið', h: 'Þvagið gefur vísbendingu', x: 'Kóproporfýrín er aukaafurð þegar líkaminn býr til hem. Tvær gerðir fara í þvag. Í Dubin-Johnson er gerð I yfirgnæfandi.', r: ['dub_nyburar', 'dub_svart'], vissa: 'stadfest', sena: 'Thvagid',
      lykill: [['#d06a8a', 'Gerð I'], ['#7a7098', 'Gerð III']],
      smatt: 'Hlutfallið er úr rannsókninni á börnunum 28.',
    },
    {
      t: 'Lyfin', h: 'Dælan losar líka lyf', x: 'MRP2 flytur ýmis lyf út í gallið. Fræðilega gætu þau safnast upp þegar dæluna vantar.', b: 'GG 93', r: ['dub_yfirlit'], vissa: 'ovist', sena: 'Lyfin',
      lykill: [['#b070d0', 'Lyf'], ['#4aa8b8', 'MRP2']],
      kostir: [
        { n: 'Með dælu', x: 'Lyfið fer úr lifrarfrumunni út í gallið.', b: 'GG 93' },
        { n: 'Án dælu', x: 'Sum lyf gætu valdið meiri aukaverkunum. Það er lítið rannsakað.', r: ['dub_yfirlit'], vissa: 'ovist' },
      ],
      smatt: 'Heilkennið sjálft er góðkynja og þarf ekki meðferð.',
    },
    {
      t: 'Rotor', h: 'Líkt heilkenni með aðra ástæðu', x: 'Lifrin missir alltaf svolítið af samtengdu bilirúbíni út í blóðið og sækir það aftur. Í Rotor syndrome vantar ferjurnar sem sækja það.', r: ['dub_rotor', 'dub_ferli'], vissa: 'stadfest', sena: 'Rotor',
      lykill: [['#8ac05a', 'Samtengt bilirúbín'], ['#7a8ae0', 'OATP1B1 og OATP1B3'], ['#e08048', 'MRP3']],
      kostir: [
        { n: 'Ferjurnar virka', x: 'Næstu lifrarfrumur grípa það sem slapp út og koma því í gallið.', r: ['dub_rotor'] },
        { n: 'Ferjurnar vantar', x: 'Samtengt bilirúbín verður eftir í blóðinu. Bæði ferjugenin þurfa að vera óvirk.', r: ['dub_rotor'] },
      ],
      smatt: 'Myndin sýnir bæði skrefin í sömu frumu til einföldunar.',
    },
    {
      t: 'Erfðir', h: 'Tvö breytt gen þarf til', x: 'Uppskriftin að MRP2 er í geninu ABCC2. Barn þarf að fá breytt gen frá báðum foreldrum.', b: 'Ro 606; GG 93', r: ['dub_nyburar'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Tvö heil', x: 'Dælan virkar.', b: 'Ro 606' },
        { n: 'Arfberi', x: 'Annað genið er heilt og einstaklingurinn er ekki með heilkennið.', b: 'Ro 606' },
        { n: 'Tvö breytt', x: 'Barnið er með heilkennið.', b: 'Ro 606' },
      ],
    },
    {
      t: 'Fjöldinn', h: 'Mjög sjaldgæft, en ekki alls staðar', x: 'Hver punktur er ein manneskja.', r: ['dub_svart'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Víðast hvar', x: 'Færri en einn af hverjum 100.000.', r: ['dub_svart'] },
        { n: 'Gyðingar frá Íran', x: 'Um einn af hverjum 3.000.', r: ['dub_svart'] },
      ],
    },
  ],
  breytt: [
    { n: 'Greiningin', adur: 'Sýni úr lifur var tekið til að sjá dökka litarefnið.', nu: 'Nú er hægt að staðfesta heilkennið með genaprófi.', vissa: 'stadfest', r: ['dub_svart', 'dub_nyburar'] },
    { n: 'Rotor', adur: 'Lengi vissi enginn hvað olli Rotor syndrome.', nu: 'Árið 2012 fundust breytingar í tveimur ferjugenum í átta fjölskyldum.', vissa: 'stadfest', r: ['dub_rotor'] },
  ],
  spurn: [
    { q: 'Hvað vantar í Dubin-Johnson?', o: ['Dæluna MRP2', 'Ensímið UGT1A1', 'Albúmín', 'Gallblöðru'], x: 'MRP2 dælir samtengdu bilirúbíni út í gallið.', b: 'Ro 606; GG 93' },
    { q: 'Hvaða gerð bilirúbíns hækkar mest?', o: ['Samtengt', 'Ósamtengt', 'Hvorug', 'Bilíverdín'], x: 'Lifrin nær að binda það en kemur því ekki út.', b: 'Ro 606' },
    { q: 'Hvers vegna verður lifrin dökk?', o: ['Litarefni safnast í leysikorn', 'Hún fær ekki súrefni', 'Hún fyllist af járni', 'Hún fyllist af fitu'], x: 'Litarefnið er talið skylt melaníni.', r: ['dub_svart'] },
    { q: 'Hvað gerir dælan MRP3?', o: ['Sendir efnið aftur út í blóðið', 'Dælir því í gallið', 'Brýtur það niður', 'Flytur það í heilann'], x: 'Hún tekur við þegar MRP2 virkar ekki.', r: ['dub_mrp3'] },
    { q: 'Hvernig er Rotor syndrome ólíkt?', o: ['Ferjur sem sækja bilirúbín úr blóði vantar', 'Rauð blóðkorn springa', 'Gallgangar stíflast', 'Veira sýkir lifrina'], x: 'Það eru ferjurnar OATP1B1 og OATP1B3.', r: ['dub_rotor'] },
    { q: 'Hverjar eru líkurnar ef báðir foreldrar eru arfberar?', o: ['25%', '50%', '75%', '100%'], x: 'Barnið þarf að fá breytt gen frá báðum.', b: 'Ro 606' },
  ],
}
