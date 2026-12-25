import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#cc7a7c', 'Bifhærð fruma'], ['#5cb488', 'Kíghóstabaktería'], ['#f0503c', 'Eitur'], ['#b4bc68', 'Slím'], ['#ffe45a', 'Hóstaboð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const kighosti: Sjukdomur = {
  id: 'kighosti', n: 'Kíghósti', flokkur: 'syking', lina: 'Hóstaköst sem vara löngu eftir að bakterían er farin', litur: '#5cb488', leit: 'pertussis whooping cough Bordetella hóstakast soghljóð bólusetning ungbarn hundrað daga hósti',
  hvar: {
    h: 'Í öndunarveginum', x: 'Bakterían sest á bifhárin í öndunarveginum. Smelltu á stað.', b: 'Ro 317', r: ['kig_yfir'],
    stadir: [
      { id: 'barki', n: 'Barki og berkjur', p: [0.05, 4.9, 0.5], hl: 90, lif: ['barki'], m: 'Bakterían situr hér', an: { h: 'Bifhár flytja slím upp', x: 'Þau slá 10 til 20 sinnum á sekúndu í átt að kokinu.', b: 'Gu 473' }, med: { h: 'Bifhærðar frumur losna', x: 'Slímið situr eftir og hóstinn þarf að hreinsa það.', b: 'Ja 427', r: ['kig_bifhar'] } },
      { id: 'heili', n: 'Mænukylfa', p: [0.05, 6.35, -0.15], hl: 90, lif: ['heili'], m: 'Stýrir hóstanum', med: { h: 'Köst sem erfitt er að stöðva', x: 'Boð frá öndunarveginum kveikja hóstann. Grátur, hlátur eða matur nægir.', b: 'Gu 473', r: ['kig_yfir'] } },
      { id: 'blod', n: 'Blóð', p: [0.9, 1.5, 0.5], hl: 90, sv: 'aedar', d: 9, m: 'Hvítum blóðkornum fjölgar', med: { h: 'Eitrið berst með blóðinu', x: 'Hvítum blóðkornum getur fjölgað mikið hjá ungbörnum sem veikjast alvarlega.', r: ['kig_eitur'] } },
    ],
  },
  bilun: {
    sena: 'Kighostinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Bifhárin hreinsa öndunarveginn', x: 'Slím grípur ryk og sýkla. Bifhárin ýta því upp í kok.', b: '73; Gu 473' },
    sjuk: { h: 'Hreinsunin bilar', x: 'Eitur frá bakteríunni skemmir bifhærðu frumurnar. Slímið hleðst upp og hóstinn tekur við.', b: 'Ja 427; Ro 317', r: ['kig_bifhar'] },
  },
  framvinda: {
    sena: 'Kighostinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Bifhárin slá í takt', x: 'Lag af slími rennur hægt upp á við allan sólarhringinn.', b: 'Gu 473' },
      { n: 'Kvefstig', h: 'Eins og venjulegt kvef', x: 'Það byrjar oftast 7 til 10 dögum eftir smit. Nefrennsli og vægur hósti standa í eina til þrjár vikur.', r: ['kig_yfir'] },
      { n: 'Hóstaköst', h: 'Fimm til tíu hóstar í röð', x: 'Loftið þeytist úr lungunum. Svo sogast það hratt inn aftur með hljóði. Sumir kasta upp.', r: ['kig_yfir'] },
      { n: 'Hóstinn situr eftir', h: 'Bakterían er farin', x: 'Flestir losna við hana á þremur til fjórum vikum. Áhrif eitursins vara lengur.', r: ['kig_yfir', 'kig_eitur'] },
      { n: 'Bati', h: 'Köstin fjara út', x: 'Það tekur oft tvo til þrjá mánuði að jafna sig að fullu.', r: ['kig_yfir'] },
    ],
    smatt: 'Hættan er mest fyrir ungbörn undir þriggja mánaða. Þau geta fengið öndunarhlé og þurfa oft innlögn. Unglingar og fullorðnir fá yfirleitt vægari einkenni og smita því oft án þess að vita af því.',
  },
  einkenni: [
    { id: 'kast', n: 'Hóstaköst', p: [0.05, 4.9, 0.5], x: 'Þau koma oft á nóttunni.', kedja: ['Hver hósti kemur beint á eftir öðrum.', 'Seigt slím situr fast í öndunarveginum.', 'Eitrið ýtir undir hóstann.'], r: ['kig_yfir', 'kig_eitur'] },
    { id: 'sog', n: 'Soghljóð', p: [0.15, 5.4, 0.45], x: 'Hljóðið er einkennismerki kíghósta en heyrist ekki hjá öllum.', kedja: ['Loftið sogast hratt inn.', 'Mikið loft fór úr lungunum í kastinu.'], r: ['kig_yfir'] },
    { id: 'uppkost', n: 'Uppköst eftir hósta', p: [0.85, 2.6, 0.5], x: 'Þau koma í lok kastsins.', kedja: ['Magainnihaldið þrýstist upp.', 'Kviðvöðvarnir spennast hvað eftir annað.'], b: 'Gu 473', r: ['kig_yfir'] },
    { id: 'hle', n: 'Öndunarhlé hjá ungbarni', p: [-0.55, 3.75, 0.45], x: 'Barnið hættir að anda um stund og getur blánað. Það er bráðatilvik.', kedja: ['Súrefni í blóði fellur.', 'Barnið nær ekki andanum.'], r: ['kig_yfir', 'kig_eitur'] },
  ],
  maeling: {
    h: 'Hvernig finnst hann?', x: 'Hósti sem varir lengur en þrjár vikur vekur grun, líka án soghljóðs.', r: ['kig_yfir'],
    lidir: [
      { id: 'pcr', n: 'PCR úr nefkoki', heil: 'Engin baktería.', x: 'Strok er tekið djúpt úr nefi. Prófið finnur erfðaefni bakteríunnar.', r: ['kig_yfir'], s: 0.5 },
      { id: 'raektun', n: 'Ræktun', heil: 'Ekkert vex.', x: 'Bakterían er ræktuð úr sams konar stroki. Þannig er greiningin staðfest í faröldrum.', r: ['kig_yfir'], s: 0.25 },
      { id: 'blod', n: 'Hvít blóðkorn', heil: 'Eðlilegur fjöldi.', x: 'Mjög mikil fjölgun hjá ungbarni er merki um alvarleg veikindi.', r: ['kig_eitur'], s: 0.5 },
    ],
  },
  kedja: ['Bakterían festist á bifhárin', 'Eitur skemmir bifhærðar frumur', 'Slím safnast fyrir', 'Hóstaköst í margar vikur'],
  lyf: [{ id: 'azitromycin', skref: 'Netkornið', hlekkur: 0 }],
  inngrip: [
    { id: 'syklalyf', n: 'Sýklalyf', hlekkur: 0, an: 2, med: 5, h: 'Bakterían hverfur en hóstinn ekki', x: 'Lyfin eyða bakteríunni úr nefkokinu. Þau breyta litlu um köstin eftir að þau eru byrjuð.', b: 'GG 1533', r: ['kig_lyf'] },
    { id: 'bolusetning', n: 'Bólusetning', hlekkur: 1, an: 2, med: 6, h: 'Mótefni grípa eitrið', x: 'Bóluefnið inniheldur óvirkt eitur og fleiri hluta bakteríunnar. Sé móðir bólusett á meðgöngu ver það barnið fyrstu mánuðina. Vörnin mældist um 90%.', b: 'Ja 736–737', r: ['kig_modir'] },
  ],
  spurn: [
    { q: 'Hvar sest kíghóstabakterían að?', o: ['Á bifhárum í öndunarvegi', 'Í lungnablöðrum', 'Í blóðinu', 'Í maganum'], x: 'Þar gefur hún frá sér eitur sem skemmir frumurnar.', b: 'Ro 317; Ja 427' },
    { q: 'Af hverju heyrist soghljóð?', o: ['Loft sogast hratt inn eftir langt kast', 'Slím lokar nefinu', 'Hjartað slær hraðar', 'Maginn dregst saman'], x: 'Mikið loft fer úr lungunum í kastinu.', r: ['kig_yfir'] },
    { q: 'Hvað gera sýklalyf eftir að köstin eru byrjuð?', o: ['Þau eyða bakteríunni en hóstinn varir', 'Þau stöðva hóstann strax', 'Þau eyða eitrinu', 'Þau mynda ný bifhár'], x: 'Gangur veikindanna breytist lítið.', b: 'GG 1533', r: ['kig_lyf'] },
    { q: 'Hverjir veikjast alvarlegast?', o: ['Ungbörn undir þriggja mánaða', 'Unglingar', 'Fólk um þrítugt', 'Skólabörn'], x: 'Þess vegna er bólusett á meðgöngu.', r: ['kig_eitur', 'kig_modir'] },
  ],
  visb: ['Þetta byrjar eins og venjulegt kvef.', 'Hóstinn kemur oft á nóttunni og varir í margar vikur.', 'Sjúklingurinn kastar upp eftir hóstann.', 'Hvert kast endar með löngu soghljóði.'],
}
