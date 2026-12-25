import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e39a86', 'Heil fruma'], ['#7a5068', 'Deyjandi fruma'], ['#5aa8ff', 'DNA úr kjarna'], ['#a8e87a', 'Mótefni'], ['#e8dcf4', 'Hvítt blóðkorn']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const ulfar: Sjukdomur = {
  id: 'ulfar', n: 'Rauðir úlfar', flokkur: 'onaemi', lina: 'Mótefni gegn eigin kjarnaefni festast í litlum æðum', litur: '#e8607a', iBlodi: true, leit: 'lupus sle sjálfsofnæmi fiðrildaútbrot ana mótefni sólarljós',
  hvar: {
    h: 'Getur komið nánast hvar sem er', x: 'Rauðir úlfar koma og fara í köstum. Þeir leggjast oftast á húð, liði, nýru og himnur. Smelltu á stað.', b: '90, 426; Ro 125',
    stadir: [
      { id: 'hud', n: 'Húð í andliti', p: [0.25, 6.4, 0.85], hl: 90, sv: 'blettur', d: 7, m: 'Fiðrildi yfir nefið', an: { h: 'Þolir sólina', x: 'Frumur sem skemmast eru hreinsaðar burt jafnóðum.', b: 'Ro 126' }, med: { h: 'Fiðrildaútbrot', x: 'Roði kemur yfir nef og kinnar hjá um helmingi fólks. Sólarljós gerir hann verri.', b: 'Ro 130' } },
      { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 90, lif: ['nyru'], d: 9, m: 'Síurnar stíflast', an: { h: 'Blóðið fer í gegnum fínar síur', x: 'Þar er þrýstingurinn hár og æðarnar grannar.', b: '511' }, med: { h: 'Flækjur setjast í síuna', x: 'Mótefni og DNA festast í æðahnoðrunum og kveikja bólgu. Blóð og prótein geta farið í þvagið.', b: '426; Ro 128, 131' } },
      { id: 'lidir', n: 'Liðir', p: [2.88, -1.35, 0.45], hl: 90, sv: 'bolga', d: 8, m: 'Verkir og bólga', an: { h: 'Hreyfast án verkja', x: 'Slétt brjósk og liðvökvi minnka núning.', b: '160' }, med: { h: 'Bólga án skemmda', x: 'Liðirnir bólgna en eyðast sjaldan, ólíkt því sem gerist í liðagigt.', b: 'Ro 130' } },
      { id: 'himnur', n: 'Himnur um hjarta og lungu', p: [-0.95, 3.7, 0.45], hl: -90, lif: ['lungu', 'hjarta'], d: 9, m: 'Stingur við innöndun', an: { h: 'Renna mjúklega', x: 'Himnurnar eru rakar og sléttar.', b: '435' }, med: { h: 'Bólgin himna', x: 'Bólgan veldur sárum sting þegar andað er djúpt.', b: 'Ro 130, 131' } },
    ],
  },
  bilun: {
    sena: 'Fellingar', horn: HORN, lykill: LYKILL,
    heil: { h: 'Leifarnar eru hreinsaðar', x: 'Frumur deyja á hverjum degi. Átfrumur gleypa leifarnar áður en ónæmiskerfið bregst við þeim.', b: 'Ro 126' },
    sjuk: { h: 'Mótefni grípa DNA', x: 'Mótefnin festast við kjarnaefnið og mynda flækjur. Þær setjast í æðaveggi og kveikja bólgu.', b: 'Ro 126, 127' },
  },
  framvinda: {
    sena: 'Fellingar', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Í jafnvægi', h: 'Eigin efni látin í friði', x: 'Ónæmisfrumur sem ráðast á líkamann sjálfan eru yfirleitt stöðvaðar.', b: 'Ro 125, 126' },
      { n: 'Kveikjan', h: 'Fleiri frumur deyja', x: 'Útfjólublátt ljós getur skemmt húðfrumur. Þá losnar kjarnaefni sem illa gengur að hreinsa burt.', b: 'Ro 126' },
      { n: 'Mótefnin', h: 'Ráðist á eigið DNA', x: 'B-frumur mynda mótefni gegn kjarnaefninu. Boðefnið interferón herðir á og hringurinn viðhelst.', b: 'Ro 126, 127' },
      { n: 'Flækjurnar', h: 'Æðarnar bólgna', x: 'Flækjurnar festast í veggjum lítilla æða. Þær ræsa komplement og kalla á hvít blóðkorn.', b: 'Ro 127, 128' },
      { n: 'Hlé', h: 'Bólgan sest um tíma', x: 'Köstin ganga niður og meðferð fækkar þeim. Um 95% fólks eru á lífi fimm árum eftir greiningu.', b: '90; Ro 131' },
    ],
    smatt: 'Orsökin er ekki þekkt til fulls. Erfðir og umhverfi leggjast á eitt.',
  },
  einkenni: [
    { id: 'utbrot', n: 'Útbrot eftir sól', p: [0.25, 6.4, 0.85], x: 'Roðinn liggur yfir nefið eins og fiðrildi.', kedja: ['Bólga er á mörkum yfirhúðar og leðurhúðar.', 'Mótefni og komplement hafa sest þar.', 'Útfjólublátt ljós losaði kjarnaefni úr húðfrumum.'], b: 'Ro 126, 130' },
    { id: 'lidverkir', n: 'Liðverkir', p: [2.88, -1.35, 0.45], x: 'Oft í höndum og hnjám.', kedja: ['Liðhimnan er bólgin.', 'Hvít blóðkorn eru komin í hana.', 'Flækjur af mótefnum kveikja bólguna.'], b: '426; Ro 130, 131' },
    { id: 'threyta', n: 'Þreyta og vægur hiti', p: [0.05, 6.05, 0.75], x: 'Getur staðið vikum saman.', kedja: ['Bólguboð eru í öllu blóðinu.', 'Ónæmiskerfið er stöðugt í gangi.', 'Það ræðst á eigið kjarnaefni.'], b: '90, 426; Ro 126' },
    { id: 'thvag', n: 'Blóð eða prótein í þvagi', p: [0.1, -0.35, 0.5], x: 'Sést stundum aðeins í þvagprufu.', kedja: ['Síurnar í nýrunum leka.', 'Hnoðrarnir eru bólgnir.', 'Flækjur af mótefnum og DNA sitja í þeim.'], b: 'Ro 128, 131' },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Ekkert eitt próf sker úr. Einkenni, blóð og þvag eru metin saman.', b: 'Ro 125, 127',
    lidir: [
      { id: 'ana', n: 'Kjarnamótefni (ANA)', heil: 'Neikvætt hjá flestum. Um 5 til 15% heilbrigðra fá samt jákvætt svar.', x: 'Jákvætt hjá yfir 95% fólks með rauða úlfa. Það finnst líka í öðrum sjúkdómum.', b: 'Ro 127', s: 0.5 },
      { id: 'dsdna', n: 'Mótefni gegn DNA og Sm', heil: 'Finnast ekki.', x: 'Þessi mótefni eru sértæk fyrir rauða úlfa.', b: 'Ro 127', s: 0.5 },
      { id: 'kompl', n: 'Komplement', heil: 'Nóg er til í blóðinu.', x: 'Það lækkar í köstum hjá um 75% því það eyðist hraðar en það myndast.', b: 'Ro 127', s: 0.75 },
      { id: 'thvag', n: 'Þvagprufa', heil: 'Hvorki blóð né prótein að ráði.', x: 'Blóð eða prótein bendir til að nýrun séu með í köstunum.', b: 'Ro 125, 131', s: 0.75 },
    ],
  },
  kedja: ['Kjarnaefni úr dauðum frumum', 'Mótefni gegn því', 'Flækjur setjast í æðar', 'Bólga í mörgum líffærum'],
  lyf: [{ id: 'hydroxyklorokin', skref: 'Bólan', hlekkur: 1 }, { id: 'prednisolon', skref: 'Viðtakinn', hlekkur: 3 }],
  spurn: [
    { q: 'Gegn hverju beinast einkennandi mótefni í rauðum úlfum?', o: ['Efnum úr kjarna eigin frumna', 'Bakteríum í húð', 'Insúlíni', 'Fæðu'], x: 'Þau kallast kjarnamótefni, ANA.', b: 'Ro 125, 127' },
    { q: 'Hvernig skemmast nýrun oftast?', o: ['Flækjur af mótefnum og DNA setjast í hnoðrana', 'Steinar loka skjóðunni', 'Bakteríur éta píplurnar', 'Æðarnar springa'], x: 'Flækjurnar kveikja bólgu í síunum.', b: '426; Ro 128' },
    { q: 'Hvað segir jákvætt ANA-próf eitt og sér?', o: ['Það dugar ekki til greiningar', 'Það staðfestir rauða úlfa', 'Það útilokar rauða úlfa', 'Það sýnir sýkingu'], x: 'Um 5 til 15% heilbrigðra fá líka jákvætt svar.', b: 'Ro 127' },
    { q: 'Hverjir fá sjúkdóminn oftast?', o: ['Konur á barneignaraldri', 'Drengir undir fimm ára', 'Karlar yfir sjötugu', 'Allir jafnt'], x: 'Um níu konur veikjast fyrir hvern karl.', b: '426; Ro 125' },
  ],
  visb: ['24 ára kona hefur verið þreytt og með vægan hita í nokkrar vikur.', 'Hana verkjar í fingur og hné og það stingur þegar hún andar djúpt.', 'Eftir sólríka helgi kom roði yfir nef og kinnar.', 'Blóðprufa sýnir mótefni gegn eigin DNA og prótein er í þvaginu.'],
}
