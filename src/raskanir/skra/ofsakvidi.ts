import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff5a5a', 'Viðvörun'], ['#7ab8ff', 'Koltvísýringur'], ['#7ee0c0', 'Svæði sem finnst öruggt']]
export const ofsakvidi: Roskun = {
  id: 'ofsakvidi', n: 'Ofsakvíði og víðáttufælni', flokkur: 'kvidi', lina: 'Brunabjalla líkamans fer í gang án elds', litur: '#ff6b5c', leit: 'ofsakvíðaröskun ofsakvíðakast kvíðakast panikk panic attack disorder agoraphobia víðáttufælni köfnun', hjalp: 'lidan', tenglar: [['Kvíði', '#/raskanir/kvidi'], ['Fælni', '#/raskanir/faelni']],
  hvar: {
    h: 'Viðbragð við hættu sem er ekki til staðar', x: 'Kerfið sem á að bjarga lífi okkar fer af stað þótt ekkert sé að. Smelltu á stað.', b: 'Me 561, 581',
    stadir: [
      stad('stofn', 'Næm fyrir koltvísýringi', { h: 'Stýrir öndun', x: 'Heilastofninn nemur koltvísýring og sýrustig og stillir öndunina.', b: 'Gu 507' }, { h: 'Fer í gang of snemma', x: 'Loft með auknum koltvísýringi kallar oftar fram kast hjá fólki með ofsakvíða. Ein tilgáta er að köfnunarviðvörun sé of næm.', b: 'Me 581', r: ['rask_ofs_klein', 'rask_ofs_co2'], vissa: 'liklegt' }),
      stad('mandla', 'Ræsir allt kerfið', { h: 'Sameinar viðbrögðin', x: 'Mandlan sendir boð um árvekni, stirðnun og hraðan hjartslátt.', b: 'Me 561' }, { h: 'Svarar mun sterkar', x: 'Virkni jókst meira í möndlu, gyrðilberki og eyjarberki þegar kast var framkallað.', b: 'Me 581', vissa: 'liklegt' }),
      stad('hettur', 'Adrenalín', { h: 'Undirbúa átök', x: 'Adrenalín flýtir hjartslætti og færir blóð til vöðva.', b: 'Gu 739' }, { h: 'Mikið losnar', x: 'Bæði adrenalín og noradrenalín mælast hækkuð í kasti.', b: 'Me 581', vissa: 'stadfest' }),
      stad('hjarta', 'Hamast', { h: 'Fylgir þörf líkamans', x: 'Hjartað slær hraðar við áreynslu.', b: 'Gu 739' }, { h: 'Hraður sláttur í kyrrstöðu', x: 'Margir halda að þetta sé hjartaáfall. Fyrsta kast á því að láta skoða.', r: ['rask_ofs_yf'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Vidvorun', horn: HORN, lykill: LYKILL,
    heil: { h: 'Bjallan þegir', x: 'Koltvísýringur sveiflast örlítið með öndun án þess að neinn taki eftir því.', b: 'Gu 507' },
    sjuk: { h: 'Bjallan hringir af litlu tilefni', x: 'Ótti magnar líkamleg einkenni og einkennin magna óttann. Kastið nær hámarki á nokkrum mínútum og líður hjá.', b: 'Me 580', r: ['rask_ofs_yf'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Vidvorun', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Ró', h: 'Líkaminn malar í bakgrunni', x: 'Um 13% fólks fá kast einhvern tíma á ævinni. Aðeins um 2% fá ofsakvíðaröskun.', r: ['rask_ofs_tidni'], vissa: 'stadfest' },
      { n: 'Fyrstu merki', h: 'Byrjar áður en fólk tekur eftir því', x: 'Mælingar sýndu óróa í öndun og hjartslætti allt að 47 mínútum fyrir kast sem fólki fannst koma upp úr þurru.', r: ['rask_ofs_undan'], vissa: 'liklegt' },
      { n: 'Kastið', h: 'Óttinn nær hámarki', x: 'Köfnunartilfinning, hjartsláttur, svimi og hræðsla við að deyja. Það er mjög óþægilegt en ekki hættulegt.', b: 'Me 580', r: ['rask_ofs_yf'] },
      { n: 'Víðáttufælni', h: 'Heimurinn minnkar', x: 'Staðir þar sem erfitt er að komast út eru forðaðir, til dæmis strætó, lyftur og verslanir.', b: 'Me 580, 581' },
      { n: 'Meðferð', h: 'Óttast ekki lengur óttann', x: 'Fólk kallar fram einkennin viljandi og kemst að því að þau líða hjá.', r: ['rask_ofs_ham'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Kenningin um köfnunarviðvörun skýrir líklega aðeins hluta kasta. Brjóstverkur í fyrsta sinn er tilefni til að hringja í 112.',
  },
  einkenni: [
    { id: 'hjart', n: 'Hjartsláttur', p: pt('hjarta'), x: 'Hjartað hamast þótt setið sé kyrr.', kedja: ['Adrenalín og noradrenalín losna.', 'Undirstúkan ræsir driftaugakerfið.', 'Mandlan gaf merki um hættu.'], b: 'Me 561, 580; Gu 739' },
    { id: 'kofnun', n: 'Köfnunartilfinning', p: pt('lungu'), x: 'Fólki finnst það ekki ná andanum þótt nóg súrefni sé í blóði.', kedja: ['Öndunin verður hröð og grunn.', 'Heilastofninn er líklega næmur fyrir koltvísýringi.'], b: 'Me 580', r: ['rask_ofs_klein'] },
    { id: 'dofi', n: 'Doði í fingrum og svimi', p: pt('hond'), x: 'Náladofi í fingrum og kringum munn.', kedja: ['Of mikill koltvísýringur er andaður út.', 'Blóðið verður basískara.', 'Taugar verða þá ertanlegri.'], b: 'Gu 557' },
    { id: 'fordun', n: 'Ótti við næsta kast', p: pt('framheili'), x: 'Fólk hættir að fara á staði þar sem kast gæti komið.', kedja: ['Forðun gefur létti.', 'Léttirinn kennir heilanum að staðurinn sé hættulegur.'], b: 'Me 580, 581' },
  ],
  maeling: {
    h: 'Fyrst er líkaminn skoðaður', x: 'Hjartasjúkdómar, astmi og ofvirkur skjaldkirtill geta gefið svipuð einkenni.', r: ['rask_ofs_yf'],
    lidir: [
      { id: 'rit', n: 'Hjartalínurit', heil: 'Jafn taktur.', x: 'Sýnir hraðan en venjulegan takt í kasti.', r: ['rask_ofs_yf'], s: 0.5 },
      { id: 'saga', n: 'Saga um köst', heil: 'Engin eða stök köst.', x: 'Endurtekin, óvænt köst og viðvarandi ótti við fleiri í að minnsta kosti mánuð.', b: 'Me 580', r: ['rask_ofs_tidni'], s: 0.5 },
      { id: 'fordun', n: 'Forðun', heil: 'Fer allra sinna ferða.', x: 'Spurt er um staði sem fólk er hætt að fara á eða þorir aðeins með öðrum.', b: 'Me 580, 581', s: 0.75 },
    ],
  },
  kedja: ['Lítil breyting í líkamanum', 'Mandla og heilastofn vara við', 'Adrenalín og öndun magna einkennin', 'Forðun festir óttann'],
  lyf: [{ id: 'escitalopram', skref: 'Ferjan', hlekkur: 1 }, { id: 'venlafaxin', skref: 'Taugamótin', hlekkur: 1 }, { id: 'diazepam', skref: 'Viðtakinn', hlekkur: 1 }],
  inngrip: [
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 2, an: 2, med: 4, h: 'Einkennin missa merkinguna', x: 'Fólk hleypur á staðnum eða andar hratt til að kalla fram sömu tilfinningu án hættu. Þetta er mest rannsakaða samtalsmeðferðin.', r: ['rask_ofs_ham'], vissa: 'stadfest' },
    { id: 'ut', n: 'Berskjöldun', hlekkur: 3, an: 3, med: 4, h: 'Farið aftur á staðina', x: 'Byrjað er á því sem er auðveldast. Óttinn fær að rísa og hníga án þess að farið sé burt.', b: 'Me 582', r: ['rask_ofs_ham'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Upp úr þurru', adur: 'Köstin koma algerlega án fyrirvara.', nu: 'Líkaminn sýnir oft merki um óróa löngu áður en fólk finnur nokkuð.', vissa: 'liklegt', r: ['rask_ofs_undan'] },
    { n: 'Kast er röskun', adur: 'Sá sem fær kast er með ofsakvíðaröskun.', nu: 'Flestir sem fá kast fá aldrei röskunina.', vissa: 'stadfest', r: ['rask_ofs_tidni'] },
  ],
  spurn: [
    { q: 'Hvaða efni í lofti getur kallað fram kast hjá fólki með ofsakvíða?', o: ['Koltvísýringur', 'Nitur', 'Helíum', 'Vatnsgufa'], x: 'Heilastofninn er næmur fyrir því.', b: 'Me 581', r: ['rask_ofs_co2'] },
    { q: 'Hvers vegna dofna fingur í kasti?', o: ['Blóðið verður basískara við oföndun', 'Blóðið stöðvast í höndum', 'Taugarnar skemmast', 'Blóðsykur hækkar'], x: 'Of mikill koltvísýringur er andaður út.', b: 'Gu 557' },
    { q: 'Hvað er víðáttufælni?', o: ['Ótti við staði sem erfitt er að komast frá', 'Ótti við hæðir', 'Ótti við köngulær', 'Ótti við myrkur'], x: 'Hún þróast oft eftir ofsakvíðaköst.', b: 'Me 580, 581' },
    { q: 'Hve margir fá kast einhvern tíma á ævinni?', o: ['Um 13%', 'Um 0,1%', 'Um 60%', 'Um 90%'], x: 'Mun færri fá röskunina sjálfa.', r: ['rask_ofs_tidni'] },
  ],
  visb: ['Kona situr í strætó og fær skyndilega hraðan hjartslátt.', 'Henni finnst hún vera að kafna og heldur að hún deyi.', 'Hjartalínurit á bráðamóttöku er venjulegt.', 'Hún þorir ekki lengur í strætó.'],
}
