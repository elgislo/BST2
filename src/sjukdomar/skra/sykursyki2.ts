import type { Sjukdomur } from '../gerd'

export const sykursyki2: Sjukdomur = {
  id: 'sykursyki2', n: 'Sykursýki 2', flokkur: 'efnaskipti', lina: 'Frumurnar svara insúlíni illa', litur: '#f4f0d8', leit: 'diabetes blóðsykur insúlínviðnám', iBlodi: true,
  hvar: {
    h: 'Of mikill sykur alls staðar', x: 'Blóðsykurinn er of hár og blóðið ber hann um allan líkamann. Þess vegna getur sjúkdómurinn skemmt mörg líffæri í einu. Smelltu á stað.', b: 'Ro 739, 743',
    stadir: [
      { id: 'bris', n: 'Bris', p: [0.35, 2.05, 0.45], hl: 90, lif: ['bris'], m: 'Betafrumur örmagnast', an: { h: 'Betafrumur stilla sykurinn', x: 'Betafrumur í briseyjunum losa insúlín þegar blóðsykur hækkar eftir máltíð.', b: 'Ro 739, 740' }, med: { h: 'Brisið nær ekki að bæta upp', x: 'Fyrst losa betafrumurnar meira insúlín en venjulega. Það dugar oft árum saman. Svo gefa þær eftir og þeim fækkar.', b: 'Ro 743' } },
      { id: 'vodvar', n: 'Vöðvar', p: [-1.55, 3.7, 0.3], hl: -60, sv: 'blettur', d: 9, m: 'Taka illa við sykri', an: { h: 'Stór notandi sykurs', x: 'Insúlín lætur vöðvafrumur taka upp glúkósa. Þær brenna honum eða geyma hann sem glýkógen.', b: 'Ro 739, 740' }, med: { h: 'Insúlínviðnám', x: 'Vöðvafrumurnar svara insúlíni verr en áður og taka upp minni glúkósa.', b: 'Ro 742' } },
      { id: 'lifur', n: 'Lifur', p: [-1, 2.75, 0.6], hl: -80, lif: ['lifur'], m: 'Losar of mikinn sykur', an: { h: 'Lifrin geymir sykur', x: 'Insúlín fær lifrina til að geyma glúkósa og draga úr nýmyndun hans.', b: 'Ro 740' }, med: { h: 'Hlýðir insúlíni illa', x: 'Lifrin heldur áfram að losa glúkósa í blóðið þótt nóg sé þar fyrir.', b: 'Ro 740; Gu 950' } },
      { id: 'nyru', n: 'Nýru', p: [-0.75, 1.75, 0.1], hl: -80, lif: ['nyru'], m: 'Síurnar þykkna', an: { h: 'Sía sem heldur próteinum', x: 'Þunn himna í æðahnoðrum nýrnanna síar blóðið en heldur próteinum eftir í því.', b: '510' }, med: { h: 'Nýrnaskemmd', x: 'Grunnhimna háræðanna í hnoðrunum þykknar og svo safnast millivefur fyrir. Prótein leka þá út í þvagið.', b: 'Ro 746' } },
      { id: 'augu', n: 'Augu', p: [0.3, 6.85, 0.75], hl: 90, lif: ['augu'], d: 7, m: 'Æðar í sjónhimnu leka', an: { h: 'Fíngerðar æðar', x: 'Æðar liggja um yfirborð sjónhimnunnar. Læknir getur skoðað þær beint í gegnum sjáaldrið.', b: '287' }, med: { h: 'Sjónhimnuskemmd', x: 'Háræðarnar veikjast og bunga út. Þær geta lekið og nýjar, viðkvæmar æðar geta vaxið inn í augað.', b: 'Ro 747' } },
      { id: 'taugar', n: 'Fætur', p: [1.1, -8.4, 0.5], hl: 70, sv: 'blettur', d: 10, m: 'Taugarnar dofna', an: { h: 'Skynið er óskert', x: 'Taugar bera boð um snertingu, hita og sársauka frá fótum til heilans.' }, med: { h: 'Taugaskemmd', x: 'Oftast byrjar hún eins í báðum fótum. Tilfinningin dofnar meira en hreyfigetan.', b: 'Ro 747' } },
    ],
  },
  bilun: {
    sena: 'Vidnam', horn: { fra: [0.9, 0.9, 13.6], a: [0.4, 0.1, 0] }, lykill: [['#7df09a', 'Insúlín'], ['#f4f7ff', 'Glúkósi'], ['#4fd6e8', 'Sykurdyr, GLUT4'], ['#ffe08a', 'Fita']],
    heil: { h: 'Insúlín opnar dyrnar', x: 'Insúlín sest á viðtaka utan á vöðvafrumunni. Boðin færa sykurdyr úr blöðrum inni í frumunni út í himnuna og glúkósi streymir inn.', b: 'Ro 740; RD 410' },
    sjuk: { h: 'Boðin skila sér ekki', x: 'Insúlín sest enn á viðtakann en boðin innan við himnuna eru dauf. Fáar dyr komast út og sykurinn bíður í blóðinu. Fita sem safnast fyrir í frumunni á þátt í þessu.', b: 'Ro 742' },
  },
  framvinda: {
    sena: 'Briseyja', horn: { fra: [1, 0.9, 13], a: [0.45, 0, 0] }, lykill: [['#f0a45a', 'Betafruma'], ['#7a8fe0', 'Alfafruma'], ['#7df09a', 'Insúlín'], ['#f4f7ff', 'Glúkósi'], ['#e88ab0', 'Mýlildi']],
    stig: [
      { n: 'Heilbrigt', h: 'Eyjan svarar sykrinum', x: 'Betafrumur í briseyju losa mátulega mikið insúlín og blóðsykurinn helst stöðugur.', b: 'Ro 739, 740' },
      { n: 'Viðnám', h: 'Eyjan vinnur yfirvinnu', x: 'Vöðvar, lifur og fituvefur svara insúlíni illa. Betafrumum fjölgar og þær losa meira. Blóðsykurinn getur haldist eðlilegur árum saman.', b: 'Ro 742, 743' },
      { n: 'Þreyta', h: 'Insúlínið dugar ekki lengur', x: 'Betafrumurnar ná ekki lengur að bæta upp viðnámið. Blóðsykur hækkar fyrst eftir máltíðir.', b: 'Ro 742, 743; Gu 952' },
      { n: 'Sykursýki', h: 'Betafrumum fækkar', x: 'Fitusýrur, sykur og bólguboð skemma eyjuna. Blóðsykurinn er nú alltaf of hár.', b: 'Ro 743' },
      { n: 'Langt gengið', h: 'Mýlildi í eyjunni', x: 'Próteinið amýlín fellur út og myndar mýlildi á milli frumnanna. Það sést í yfir 90% eyja sem eru skoðaðar þegar sjúkdómurinn hefur staðið lengi.', b: 'Ro 743, 744' },
    ],
    smatt: 'Sumir með mikið insúlínviðnám fá aldrei sykursýki, því brisið þeirra heldur í við það.',
  },
  einkenni: [
    { id: 'thvag', n: 'Tíð þvaglát', p: [0.1, -0.35, 0.5], x: 'Meira þvag en venjulega.', kedja: ['Sykur í þvagvökvanum heldur vatni hjá sér.', 'Nýrun ná ekki að sækja allan sykurinn til baka.', 'Blóðsykurinn er of hár.', 'Frumurnar svara insúlíni illa og brisið nær ekki að bæta það upp.'], b: 'Ro 748; Gu 950; 513' },
    { id: 'thorsti', n: 'Þorsti', p: [0.05, 6, 0.75], x: 'Þorsti sem hverfur ekki þótt drukkið sé.', kedja: ['Þorstastöð heilans skynjar að frumur missa vatn.', 'Vatn tapast með þvagi og sykurríkt blóð dregur vatn úr frumum.', 'Blóðsykurinn er of hár.', 'Frumurnar svara insúlíni illa og brisið nær ekki að bæta það upp.'], b: 'Ro 748' },
    { id: 'threyta', n: 'Slappleiki', p: [-1.3, 2.6, 0.5], x: 'Stundum er óútskýrður slappleiki eða þyngdartap fyrsta merkið.', kedja: ['Vöðvarnir fá minni orku úr sykri.', 'Fáar sykurdyr opnast í frumuhimnunni.', 'Boðin frá insúlíni berast illa inn í frumuna.'], b: 'Ro 742, 748' },
    { id: 'dofi', n: 'Dofi í fótum', p: [1.1, -8.4, 0.5], x: 'Dofi, náladofi eða sviði sem byrjar í tám og færist upp.', kedja: ['Taugarnar skemmast.', 'Háræðarnar sem næra þær skemmast og sykurinn skaðar þær líka beint.', 'Blóðsykurinn hefur verið of hár lengi.'], b: 'Ro 744, 748; 321' },
    { id: 'sjon', n: 'Verri sjón', p: [0.3, 6.85, 0.75], x: 'Kemur oftast seint, eftir mörg ár með sjúkdóminn.', kedja: ['Æðar í sjónhimnunni leka, blæða eða vaxa inn í augað.', 'Veggir háræðanna veikjast.', 'Blóðsykurinn hefur verið of hár lengi.'], b: 'Ro 747, 749' },
    { id: 'ekkert', n: 'Engin einkenni', p: [0.25, 3.8, 0.7], x: 'Oftast finnst sjúkdómurinn í venjulegri blóð- eða þvagprufu hjá fólki sem finnur ekki fyrir neinu.', kedja: ['Blóðsykurinn hækkar hægt.', 'Brisið bætir viðnámið upp árum saman.', 'Viðnámið kemur löngu á undan sykursýkinni.'], b: 'Ro 743, 748' },
  ],
  maeling: {
    h: 'Fastandi blóðsykur', x: 'Mælt að morgni áður en borðað er. Dragðu sleðann og sjáðu hvað er að gerast í briseyjunni.', b: 'Gu 950, 952', heiti: 'Fastandi blóðsykur', eining: 'mmól/l', min: 3.5, max: 16, skref: 0.1, byrjun: 4.8, auka: (v) => `${Math.round(v * 18)} mg/dl`,
    bil: [
      { til: 6.2, n: 'Eðlilegt', litur: '#7fe0b0', x: 'Venjulega 4,4 til 5,0. Efri mörkin hjá Guyton eru 6,1.', s: 0 },
      { til: 10, n: 'Of hátt', litur: '#ffc45a', x: 'Bendir oft til sykursýki eða að minnsta kosti mikils insúlínviðnáms.', s: 0.5 },
      { til: 99, n: 'Sykur fer í þvag', litur: '#ff7a6a', x: 'Yfir um 10 mmól/l hafa nýrun ekki undan að sækja sykurinn og hann fer að sjást í þvagi.', s: 0.75 },
    ],
  },
  kedja: ['Vöðvar og lifur svara insúlíni illa', 'Lifrin losar of mikinn sykur', 'Brisið losar ekki nóg insúlín', 'Blóðsykur hækkar', 'Nýrun skila mestum hluta sykursins aftur í blóðið'],
  lyf: [{ id: 'metformin', skref: 'Lifrin', hlekkur: 1 }, { id: 'semaglutid', skref: 'Betafruman', hlekkur: 2 }, { id: 'insulin', skref: 'Vöðvafruman', hlekkur: 0 }, { id: 'empagliflozin', skref: 'Nýrungurinn', hlekkur: 4 }],
  spurn: [
    { q: 'Hvað einkennir sykursýki 2 í upphafi?', o: ['Vefir svara insúlíni illa', 'Ónæmiskerfið eyðir betafrumum', 'Ekkert insúlín er til', 'Lifrin hættir að geyma fitu'], x: 'Insúlínviðnám kemur á undan. Lengi vel losar brisið þá meira insúlín en venjulega.', b: 'Ro 742, 743' },
    { q: 'Af hverju er blóðsykur oft eðlilegur lengi þrátt fyrir insúlínviðnám?', o: ['Betafrumur losa meira insúlín', 'Nýrun skila sykrinum út', 'Vöðvar þurfa minni sykur', 'Lifrin hættir að losa sykur'], x: 'Betafrumurnar bæta viðnámið upp þar til þær gefa eftir.', b: 'Ro 743' },
    { q: 'Hvað safnast fyrir í briseyjum þegar sykursýki 2 hefur staðið lengi?', o: ['Mýlildi úr amýlíni', 'Kalk', 'Þvagsýrukristallar', 'Kólesteról'], x: 'Amýlín getur fallið út sem mýlildi á milli frumnanna.', b: 'Ro 743, 744' },
    { q: 'Hvers vegna veldur hár blóðsykur miklum þvaglátum?', o: ['Sykur í þvagvökva heldur vatni hjá sér', 'Blaðran dregst saman', 'Hjartað slær hraðar', 'Insúlín er þvagræsandi'], x: 'Sykurinn sem nýrun ná ekki að sækja dregur vatn með sér út.', b: 'Ro 748' },
    { q: 'Hver er algengasta dánarorsök fólks með sykursýki samkvæmt Robbins?', o: ['Hjartaáfall', 'Nýrnabilun', 'Blóðsykurfall', 'Lungnabólga'], x: 'Æðakölkun gengur hraðar fyrir sig. Nýrnabilun kemur næst á eftir.', b: 'Ro 744, 746' },
  ],
  visb: ['Venjuleg blóðprufa sýnir frávik hjá manneskju sem finnur ekki fyrir neinu.', 'Þegar hún er spurð kemur í ljós að hún er oft þyrst og pissar mikið.', 'Nóg insúlín er í blóðinu en vefirnir svara því illa.', 'Fastandi blóðsykur er 9 mmól/l.'],
}
