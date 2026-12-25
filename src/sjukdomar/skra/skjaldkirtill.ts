import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e08a9a', 'Eggbúsfruma'], ['#f0a83a', 'Forði í eggbúi'], ['#ffd84a', 'Skjaldkirtilshormón'], ['#5fe0e8', 'TSH'], ['#8f7ae8', 'Eitilfruma'], ['#d8e8a8', 'Mótefni'], ['#a09480', 'Örvefur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }
export const skjaldkirtill: Sjukdomur = {
  id: 'skjaldkirtill', n: 'Vanvirkur skjaldkirtill', flokkur: 'efnaskipti', lina: 'Hægist á öllum líkamanum', litur: '#ffd84a', leit: 'hashimoto hypothyroidism skjaldvakabrestur týroxín tsh', iBlodi: true,
  hvar: {
    h: 'Lítill kirtill, áhrif um allt', x: 'Nær allar frumur líkamans taka við skjaldkirtilshormóni. Þegar það vantar hægir allt á sér. Smelltu á stað.', b: '314, 329',
    stadir: [
      { id: 'kirtill', n: 'Skjaldkirtill', p: [0.05, 5.25, 0.6], hl: 90, lif: ['skjaldkirtill'], m: 'Eggbúin skemmast', an: { h: 'Geymir forða', x: 'Kirtillinn er úr litlum blöðrum, eggbúum. Frumurnar í vegg þeirra búa til T₃ og T₄.', b: '314, 315' }, med: { h: 'Ónæmiskerfið ræðst á hann', x: 'Þar sem nóg er af joði er Hashimoto-bólga algengasta orsökin. Kirtillinn stækkar oft án þess að meiða.', b: 'Ro 724, 725; GG 1141' } },
      { id: 'dingull', n: 'Heiladingull', p: [0.05, 6.55, 0.2], hl: 80, lif: ['heiladingull'], m: 'Kallar hærra', an: { h: 'TSH stillir kirtilinn', x: 'Þegar hormónið í blóðinu er nægt minnkar TSH.', b: '314' }, med: { h: 'TSH hækkar', x: 'Lítið hormón þýðir engin bremsa. Heiladingullinn sendir sífellt meira TSH.', b: '314; Ro 724' } },
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: -90, lif: ['hjarta'], m: 'Slær hægar', an: { h: 'Fylgir efnaskiptunum', x: 'Hormónið hefur áhrif á hjartsláttinn og kraftinn í hjartanu.', b: '314; GG 1141' }, med: { h: 'Hægur púls', x: 'Hjartað dælir minna. Kólesteról hækkar líka og það eykur æðakölkun.', b: '329; Gu 917, 918' } },
      { id: 'hud', n: 'Húð', p: [-0.42, 6.3, 0.85], hl: -100, sv: 'blettur', d: 9, m: 'Þurr og þrútin', med: { h: 'Bjúgur í andliti', x: 'Efni sem binda vatn safnast í húðina. Þess vegna verður andlitið þrútið í alvarlegum tilfellum.', b: '329; Gu 917' } },
    ],
  },
  bilun: {
    sena: 'Eggbuin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Eggbúin framleiða og geyma', x: 'Frumur raðast utan um forða af hormóni. TSH segir þeim hve mikið á að fara út í blóðið.', b: '314, 315' },
    sjuk: { h: 'Færri frumur, meira kall', x: 'T-frumur og mótefni eyða eggbúsfrumunum. Hormónið lækkar og heiladingullinn svarar með meira TSH, en fáar frumur eru eftir til að hlýða.', b: 'Ro 724, 725; GG 1141' },
  },
  framvinda: {
    sena: 'Eggbuin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Full eggbú', x: 'T₃ og T₄ berast jafnt og þétt út í blóðið.', b: '314' },
      { n: 'Kveikjan', h: 'Kirtillinn er ekki lengur látinn í friði', x: 'Ónæmiskerfið hættir að þekkja prótein kirtilsins sem sín eigin. Erfðir eiga þátt en kveikjan er óþekkt.', b: 'Ro 724' },
      { n: 'Bólga', h: 'Eitilfrumur flykkjast að', x: 'Þær drepa eggbúsfrumur og losa bólguboð. Stundum lekur forðinn út og hormónið hækkar um tíma.', b: 'Ro 724, 725' },
      { n: 'Hormónið fellur', h: 'TSH hækkar', x: 'Þreyta, kulvísi og þyngdaraukning koma svo hægt að fólk tekur oft ekki eftir þeim.', b: '329; Ro 725; GG 1141' },
      { n: 'Langt gengið', h: 'Örvefur í stað eggbúa', x: 'Lítið sem ekkert hormón myndast. Bjúgur sest í húð og andlit.', b: '329; Gu 917' },
    ],
    smatt: 'Hér er Hashimoto-bólga sýnd. Á heimsvísu er joðskortur líka algeng orsök.',
  },
  einkenni: [
    { id: 'threyta', n: 'Þreyta og sljóleiki', p: [0.3, 7.25, 0.6], x: 'Fólk sefur meira og hugsar hægar. Þetta getur líkst þunglyndi.', kedja: ['Frumurnar brenna minna og fá minni orku.', 'Of lítið er af T₃ til að kveikja á genum þeirra.', 'Eggbúin í kirtlinum eru skemmd.', 'Ónæmiskerfið réðst á þau.'], b: 'Ro 724; Gu 910, 917' },
    { id: 'kuldi', n: 'Kulvísi', p: [2.88, -1.35, 0.45], x: 'Líkamshitinn er lágur og hendurnar kaldar.', kedja: ['Minni hiti myndast.', 'Grunnefnaskiptin eru hæg.', 'Skjaldkirtilshormón vantar.'], b: '314, 329' },
    { id: 'hjartsl', n: 'Hægur hjartsláttur', p: [0.2, 3.95, 0.8], x: 'Hjartað slær hægar og dælir minna.', kedja: ['Gangráður hjartans er hægari.', 'Hormónið sem ýtir undir hann vantar.', 'Kirtillinn getur ekki svarað kallinu frá heiladingli.'], b: '329; Gu 917; GG 1141' },
    { id: 'melting', n: 'Hægðatregða', p: [0, 1.2, 0.8], x: 'Þarmarnir hreyfast hægar.', kedja: ['Hægt er á starfsemi í þörmunum.', 'Skjaldkirtilshormón vantar.', 'Eggbúin framleiða of lítið.'], b: 'Ro 724; Gu 917' },
  ],
  maeling: {
    h: 'Hvað segir blóðprufan?', x: 'Einkennin eru almenn og geta átt við margt. Blóðprufan sker úr.', b: 'Ro 724; GG 1141',
    lidir: [
      { id: 'tsh', n: 'TSH', heil: 'Lágt og stöðugt kall.', x: 'Hátt þegar bilunin er í kirtlinum sjálfum. Þetta er næmasta prófið.', b: 'Ro 724', s: 0.75 },
      { id: 't4', n: 'T₄', heil: 'Nóg fyrir allan líkamann.', x: 'Lækkar þegar of fáar frumur eru eftir.', b: 'Ro 724, 725; Gu 918', s: 0.75 },
      { id: 'motefni', n: 'Mótefni', heil: 'Finnast ekki hjá flestum.', x: 'Mótefni gegn próteinum skjaldkirtilsins sýna að ónæmiskerfið er orsökin.', b: 'Ro 724; GG 1141', s: 0.5 },
      { id: 'dingull', n: 'Ef TSH er ekki hátt', heil: 'Heiladingullinn svarar lágu hormóni.', x: 'Lágt T₄ án þess að TSH hækki bendir til bilunar í heiladingli eða undirstúku. Það er sjaldgæfara.', b: 'Ro 724; GG 1141', s: 0 },
    ],
  },
  kedja: ['Ónæmiskerfið ræðst á eggbúsfrumur', 'Kirtillinn framleiðir minna', 'T₃ og T₄ vantar í blóðið', 'Hægist á frumum líkamans'],
  lyf: [{ id: 'levotyroxin', skref: 'Fruman', hlekkur: 2 }],
  spurn: [
    { q: 'Hvers vegna hækkar TSH þegar skjaldkirtillinn bilar?', o: ['Hormónið sem bremsar það vantar', 'Kirtillinn framleiðir TSH', 'Nýrun hætta að sía', 'Joð breytist í TSH'], x: 'Þetta er neikvæð afturvirkni. Heiladingullinn kallar hærra þegar enginn svarar.', b: '314; Ro 724' },
    { q: 'Hvað einkennir Hashimoto-bólgu?', o: ['Ónæmiskerfið eyðir skjaldkirtlinum', 'Veira sem gengur yfir', 'Æxli í heiladingli', 'Of mikið af joði í mat'], x: 'Hún er um tíu til tuttugu sinnum algengari hjá konum en körlum.', b: 'Ro 724' },
    { q: 'Hvaða einkenni passar við vanvirkan skjaldkirtil?', o: ['Kulvísi', 'Þyngdartap', 'Hraður hjartsláttur', 'Útstæð augu'], x: 'Hin þrjú fylgja ofvirkum skjaldkirtli.', b: '329; RD 451' },
    { q: 'Í hvað breytist mest af T₄ í vefjunum?', o: ['T₃', 'TSH', 'Kalsítónín', 'Kortisól'], x: 'Eitt joð er tekið af T₄. T₃ er virkara.', b: '314' },
  ],
  visb: ['Kona á sextugsaldri er alltaf þreytt og situr með teppi í sólinni.', 'Hún hefur þyngst og húðin er þurr.', 'Púlsinn er hægur.', 'TSH er hátt en T₄ lágt.'],
}
