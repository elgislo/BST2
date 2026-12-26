import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffc23d', 'Nikótín'], ['#ff9d4a', 'Asetýlkólín'], ['#5fd0a0', 'Virkur viðtaki'], ['#5d5870', 'Viðtaki í dvala']]
export const nikotinfrahvorf: Roskun = {
  id: 'nikotinfrahvorf', n: 'Nikótínfíkn og fráhvörf', flokkur: 'fikn', lina: 'Lek tunna sem þarf sífellt að fylla á', litur: '#ffc23d', leit: 'nikótín nikótínfíkn reykingar tóbak sígarettur veip rafretta púðar nikótínpúðar hætta að reykja tóbaksfíkn fráhvörf nicotine tobacco use disorder', hjalp: 'fikn', tenglar: [['Nikótín', '#/vimuefni/nikotin'], ['Vareniklín', '#/lyf/vareniklin'], ['Búprópíón', '#/lyf/bupropion'], ['Vímuefnafíkn', '#/raskanir/fikn']],
  hvar: {
    h: 'Heilinn stillir sig á nikótín', x: 'Líkaminn losar sig við helming nikótínsins á um tveimur tímum. Smelltu á stað.', b: 'Me 432', r: ['rask_nfr_yfir'],
    stadir: [
      stad('umbun', 'Umbunin', { h: 'Asetýlkólín stillir hana', x: 'Það opnar göng á frumum í miðheila sem senda dópamín.', b: 'RD 630' }, { h: 'Þarf nikótín til að ná venjulegu marki', x: 'Þegar nikótínið hverfur losnar minna dópamín og fátt gleður í bili.', b: 'Me 442', vissa: 'liklegt' }, undefined, 110),
      stad('eyja', 'Löngunin', { h: 'Skynjar líkamann', x: 'Eyjarbörkurinn les merki innan úr líkamanum.', b: 'Me 295' }, { h: 'Verður áþreifanleg', x: 'Hluti fólks með skaða á eyjarberki hætti að reykja án fyrirhafnar og fann ekki fyrir löngun.', b: 'Me 295', r: ['rask_nfr_eyja'], vissa: 'liklegt' }, undefined, 55),
      stad('mandla', 'Pirringurinn', { h: 'Varar við hættu', x: 'Mandlan róast þegar hættan er liðin hjá.', b: 'Me 292' }, { h: 'Streituboð fara í gang', x: 'Í fráhvörfum losnar meira af streituboðefninu CRF í möndlunni.', b: 'Me 442', vissa: 'liklegt' }, undefined, -100),
      stad('hjarta', 'Hjartað', { h: 'Jafn sláttur', x: 'Taugakerfið stillir hraðann.' }, { h: 'Hægir á sér', x: 'Nikótín herðir á hjartanu. Þegar það hverfur slær hjartað hægar.', b: 'GG 658; RD 632', vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Tunnan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Jafnvægi án nikótíns', x: 'Asetýlkólín opnar viðtakana stutt í einu og það dugar.', b: 'RD 630' },
    sjuk: { h: 'Langt undir línunni', x: 'Heilinn hefur bætt við viðtökum. Þegar nikótínið er farið vakna þeir allir og vanlíðanin kemur.', b: 'Me 442, 443', r: ['rask_nfr_vidtakar'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Tunnan', horn: HORN, lykill: LYKILL, heiti: 'Tunnan fyllist og tæmist',
    stig: [
      { n: 'Án nikótíns', h: 'Engin þörf', x: 'Heilinn er í jafnvægi án þess.', b: 'RD 630' },
      { n: 'Fyrstu skiptin', h: 'Upp og fljótt niður', x: 'Viðtakarnir opnast og leggjast svo í dvala. Áhrifin dofna á fáum klukkustundum. Fíkn getur byrjað að þróast snemma.', b: 'Me 440; Ko 234' },
      { n: 'Daglegur vani', h: 'Fyllt á til að líða venjulega', x: 'Yfir daginn eru nær allir viðtakarnir uppteknir. Á nóttunni tæmist tunnan og þess vegna virkar fyrsta sígaretta dagsins best.', b: 'Me 440, 447', r: ['rask_nfr_mettun'], vissa: 'stadfest' },
      { n: 'Fyrsta vikan án', h: 'Erfiðasti kaflinn', x: 'Pirringur, kvíði, svefnleysi og einbeitingarleysi eru mest í fyrstu vikunni.', b: 'Ko 236', r: ['rask_nfr_timi'], vissa: 'stadfest' },
      { n: 'Tvær til fjórar vikur', h: 'Línan sígur', x: 'Flest einkennin ganga yfir á þessum tíma. Viðtökunum fækkar aftur á nokkrum vikum.', r: ['rask_nfr_timi', 'rask_nfr_vidtakar', 'rask_nfr_vidtakar2'], vissa: 'stadfest' },
      { n: 'Eftir þrjá mánuði', h: 'Jafnvægi á ný', x: 'Fjöldi viðtaka er orðinn eins og hjá þeim sem reykja ekki. Stök löngun getur þó komið mun síðar.', b: 'RD 632; Ko 236', r: ['rask_nfr_vidtakar'], vissa: 'stadfest' },
    ],
    smatt: 'Tunnan er líking. Blóðferillinn er reiknaður út frá tveggja tíma helmingunartíma. Viðtökunum fjölgar úr 12 í 15 á myndinni, eða um fjórðung eins og mældist í einni rannsókn.',
  },
  einkenni: [
    { id: 'pirr', n: 'Pirringur og eirðarleysi', p: pt('mandla'), x: 'Stuttur þráður og erfitt að sitja kyrr.', kedja: ['Nikótínið fer úr heilanum.', 'Streituboðefni aukast í möndlunni.'], b: 'Me 442; GG 658', r: ['rask_nfr_timi'] },
    { id: 'einb', n: 'Einbeitingarleysi', p: pt('framheili'), x: 'Verk sem voru auðveld taka lengri tíma.', kedja: ['Nikótínviðtakar taka þátt í athygli.', 'Þeir þurfa tíma til að stilla sig aftur.'], b: 'Me 443; GG 658', r: ['rask_nfr_timi'] },
    { id: 'svengd', n: 'Meiri matarlyst', p: pt('magi'), x: 'Þyngdin jókst að meðaltali um 4 til 5 kíló á einu ári, en 16% léttust.', kedja: ['Nikótín dró úr matarlyst.', 'Hún kemur aftur þegar það hverfur.'], b: 'RD 631', r: ['rask_nfr_thyngd'] },
    { id: 'longun', n: 'Löngun', p: pt('eyja'), x: 'Kemur í bylgjum, oft við kaffibolla eða í vinahópi.', kedja: ['Heilinn tengdi nikótínið við stað og stund.', 'Kveikjan vekur minninguna.'], b: 'RD 632; Me 295' },
  ],
  maeling: {
    h: 'Hvernig vani er metinn', x: 'Oftast er spurt um venjur. Mælingar sýna hvort nikótín eða reykur er í líkamanum.', b: 'Me 443',
    lidir: [
      { id: 'fyrsta', n: 'Hve fljótt á morgnana?', heil: 'Engin þörf eftir nóttina.', x: 'Eftir nóttina er lítið nikótín eftir. Sterk þörf strax við fótaferð bendir til mikils vana.', b: 'Me 440, 447', s: 0.4 },
      { id: 'kotinin', n: 'Kótínín', heil: 'Finnst varla.', x: 'Lifrin breytir nikótíni í kótínín, sem endist lengur og mælist í blóði, munnvatni eða þvagi.', b: 'RD 632; Me 432', s: 0.4 },
      { id: 'co', n: 'Kolmónoxíð í útöndun', heil: 'Mjög lítið.', x: 'Kemur af reyk og sýnir hvort reykt hefur verið nýlega. Púðar og veip sjást ekki á mælinum.', b: 'RD 633', s: 0.4 },
      { id: 'pet', n: 'Heilamynd', heil: 'Ekkert nikótín á viðtökunum.', x: 'Í rannsókn sást að ein sígaretta fyllti meira en 88% af algengustu gerð nikótínviðtaka í heila.', r: ['rask_nfr_mettun'], s: 0.4 },
    ],
  },
  kedja: ['Nikótín opnar viðtaka', 'Þeir leggjast í dvala og heilinn bætir við', 'Nikótínið lekur út', 'Vanlíðan og löngun'],
  lyf: [{ id: 'vareniklin', skref: 'Viðtakinn', hlekkur: 0 }, { id: 'bupropion', skref: 'Nikótínið', hlekkur: 3 }],
  inngrip: [
    { id: 'plastur', n: 'Nikótínlyf', hlekkur: 2, an: 3, med: 4, h: 'Jafnt magn í stað toppa', x: 'Plástrar og tyggjó gefa nikótín hægt og jafnt og draga úr fráhvörfum. Þau auka líkur á að hætta að reykja um 50 til 60%.', b: 'GG 658; RD 631', r: ['rask_nfr_nikotinlyf'], vissa: 'stadfest' },
    { id: 'lyf', n: 'Vareniklín og búprópíón', hlekkur: 0, an: 3, med: 4, h: 'Áhrif á viðtakann sjálfan', x: 'Fleiri hættu með báðum lyfjum en með lyfleysu í rannsókn á 8.144 manns. Alvarlegum geðrænum aukaverkunum fjölgaði ekki marktækt.', b: 'GG 272', r: ['rask_nfr_eagles'], vissa: 'stadfest' },
    { id: 'studningur', n: 'Stuðningur og ný viðbrögð', hlekkur: 3, an: 3, med: 5, h: 'Kveikjurnar missa máttinn', x: 'Bakslag kemur oftast eftir að líkamlegu fráhvörfin eru gengin yfir. Þess vegna skiptir máli að þekkja kveikjurnar.', b: 'RD 632', vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Nikótín róar', adur: 'Reykingar draga úr streitu og kvíða.', nu: 'Mikið af rónni er léttir frá fráhvörfum. Kvíði, depurð og streita minnkuðu hjá þeim sem hættu.', vissa: 'liklegt', b: 'Me 434', r: ['rask_nfr_lidan'] },
    { n: 'Ein tilraun dugar', adur: 'Flestir hætta í fyrstu eða annarri tilraun.', nu: 'Kanadísk rannsókn áætlaði að tilraunirnar gætu verið um 30 að meðaltali. Bakslag er hluti af leiðinni hjá mörgum.', vissa: 'liklegt', r: ['rask_nfr_tilraunir'] },
    { n: 'Fleiri viðtakar, meiri áhrif', adur: 'Fleiri viðtakar hljóta að gera heilann næmari.', nu: 'Óvíst. Viðbótin gæti verið viðtakar í dvala sem heilinn bætir upp.', vissa: 'ovist', b: 'RD 631; Me 443' },
    { n: 'Rafrettur', adur: 'Óþekkt hvort þær hjálpa fólki að hætta að reykja.', nu: 'Fleiri hættu að reykja með þeim en með nikótínlyfjum. Þær viðhalda þó nikótínfíkninni og áhrif eftir meira en tvö ár eru óþekkt.', vissa: 'stadfest', r: ['rask_nfr_rafrettur'] },
  ],
  spurn: [
    { q: 'Hvenær eru fráhvörf af nikótíni mest?', o: ['Í fyrstu vikunni', 'Eftir þrjá mánuði', 'Eftir eitt ár', 'Þau koma aldrei'], x: 'Flest einkennin ganga svo yfir á tveimur til fjórum vikum.', b: 'Ko 236', r: ['rask_nfr_timi'] },
    { q: 'Hvers vegna virkar fyrsta sígaretta dagsins sterkast?', o: ['Viðtakarnir vöknuðu úr dvala yfir nóttina', 'Hún er alltaf stærri', 'Lungun eru minni á morgnana', 'Lifrin er sofandi'], x: 'Yfir nóttina fellur nikótínið í blóðinu og viðtakarnir verða næmir á ný.', b: 'Me 440, 447' },
    { q: 'Hvað gerir heilinn við langvarandi nikótín?', o: ['Fjölgar nikótínviðtökum', 'Eyðir öllum nikótínviðtökum', 'Hættir að mynda blóð', 'Stækkar mænuna'], x: 'Líklega til að vega upp á móti því að margir þeirra eru í dvala.', b: 'Me 443', r: ['rask_nfr_vidtakar'] },
    { q: 'Hve lengi er líkaminn að losa sig við helming nikótínsins?', o: ['Um tvær klukkustundir', 'Um tvær sekúndur', 'Um tvær vikur', 'Um tvö ár'], x: 'Þess vegna þarf oft að fylla á yfir daginn.', b: 'Me 432' },
    { q: 'Hvers konar viðtaki er nikótínviðtakinn?', o: ['Jónagöng sem asetýlkólín opnar', 'Ferja fyrir dópamín', 'Ensím í lifur', 'Viðtaki fyrir insúlín'], x: 'Nikótín kemst í sama sæti og asetýlkólín.', b: 'Me 223; RD 630' },
  ],
  visb: ['Manneskja hætti að nota nikótín fyrir fjórum dögum.', 'Hún er pirruð, sefur illa og á erfitt með að einbeita sér.', 'Hún er sísvöng og hjartað slær hægar en áður.', 'Löngunin er sterkust með morgunkaffinu.'],
}
