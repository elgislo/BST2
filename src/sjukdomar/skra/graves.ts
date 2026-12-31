import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e08a9a', 'Eggbúsfruma'], ['#f0a83a', 'Forði í eggbúi'], ['#5fe0e8', 'TSH'], ['#a8e87a', 'Mótefni'], ['#ffd84a', 'Skjaldkirtilshormón'], ['#f2cf72', 'Fita við augað'], ['#c0504a', 'Augnvöðvi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }
export const graves: Sjukdomur = {
  id: 'graves', n: 'Ofvirkur skjaldkirtill', flokkur: 'efnaskipti', lina: 'Allt gengur of hratt', litur: '#a8e87a', leit: 'graves hyperthyroidism basedow skjaldvakaofseyting týroxín tsh útstæð augu', iBlodi: true,
  hvar: {
    h: 'Kirtillinn fær aldrei hvíld', x: 'Graves-sjúkdómur er algengasta orsökin. Mótefni líkja eftir boðinu frá heiladingli. Smelltu á stað.', b: 'Ro 726; Gu 916; 329',
    stadir: [
      { id: 'kirtill', n: 'Skjaldkirtill', p: [0.05, 5.25, 0.6], hl: 90, lif: ['skjaldkirtill'], m: 'Stækkar og er ofvirkur', an: { h: 'Hlýðir TSH', x: 'TSH frá heiladingli segir kirtlinum hve mikið hormón hann á að losa.', b: '314' }, med: { h: 'Tvöfalt til þrefalt stærri', x: 'Frumunum fjölgar og hver þeirra framleiðir miklu meira en áður.', b: 'Gu 916; Ro 727' } },
      { id: 'augu', n: 'Augu', p: [0.25, 6.65, 0.85], hl: 90, lif: ['augu'], d: 7, m: 'Þrýstast fram', med: { h: 'Bólga á bak við augun', x: 'Vöðvar og fita þrútna í augntóttinni. Þetta sást hjá um fjórðungi við greiningu í rannsókn á 346 manns.', b: 'Ro 726, 727; Gu 916', r: ['tanda13'] } },
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: -90, lif: ['hjarta'], m: 'Slær hraðar', an: { h: 'Fylgir efnaskiptunum', x: 'Skjaldkirtilshormón hefur áhrif á hraða og kraft hjartans.', b: '314; RD 451' }, med: { h: 'Hraður sláttur', x: 'Hjartað svarar adrenalíni meira en áður. Hætta á gáttatifi eykst.', b: 'RD 451; Ro 727' } },
      { id: 'dingull', n: 'Heiladingull', p: [0.05, 6.45, 0.2], hl: -90, lif: ['heiladingull'], d: 7, m: 'Þagnar', an: { h: 'Stillir kirtilinn', x: 'Hormónið í blóðinu hemur TSH þegar nóg er komið.', b: '314' }, med: { h: 'TSH fellur', x: 'Heiladingullinn bremsar eins og hann getur, en mótefnin hlusta ekki á hann.', b: 'Gu 916; Ro 727' } },
    ],
  },
  bilun: {
    sena: 'Ofvirkni', horn: HORN, lykill: LYKILL,
    heil: { h: 'Boðið kemur og fer', x: 'TSH sest stutt í viðtakann. Fruman losar hormón og hættir svo.', b: '314; Gu 916' },
    sjuk: { h: 'Mótefnið er fastur takki', x: 'Mótefni sest í sama viðtaka og TSH og kveikir á honum. Áhrif þess vara í allt að 12 tíma en TSH í rúman einn.', b: 'Gu 916; Ro 726' },
  },
  framvinda: {
    sena: 'Ofvirkni', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Heiladingullinn ræður', x: 'Þegar hormónið er nóg minnkar TSH.', b: '314' },
      { n: 'Mótefni', h: 'Ónæmiskerfið ruglast', x: 'B-frumur búa til mótefni gegn TSH-viðtakanum. Erfðir skipta máli. Konur fá þetta allt að sjö sinnum oftar en karlar.', b: 'Ro 726' },
      { n: 'Ofvirkni', h: 'Kirtillinn stoppar ekki', x: 'Frumurnar verða háar og taka hratt af forðanum. TSH hverfur nær alveg úr blóðinu.', b: 'Ro 727; Gu 916' },
      { n: 'Áhrifin', h: 'Líkaminn brennir hratt', x: 'Hjartsláttur, sviti, skjálfti og þyngdartap þótt matarlystin sé góð.', b: 'RD 451; Gu 916' },
      { n: 'Augun', h: 'Augun þrýstast fram', x: 'T-frumur, vatnsbindandi efni og fita safnast á bak við augað. Augnlokin ná ekki alltaf saman og hornhimnan þornar.', b: 'Ro 727; Gu 916' },
    ],
    smatt: 'Augnbreytingar fá ekki allir með Graves. Hnútar í kirtli geta líka valdið ofvirkni.',
  },
  einkenni: [
    { id: 'hjartsl', n: 'Hraður hjartsláttur', p: [0.2, 3.95, 0.8], x: 'Hjartað hamast líka í hvíld.', kedja: ['Hjartað slær hraðar og svarar adrenalíni meira.', 'Of mikið er af T₃ og T₄ í blóðinu.', 'Kirtillinn losar hormón án afláts.', 'Mótefni halda viðtakanum í gangi.'], b: 'RD 451; Ro 727' },
    { id: 'thyngd', n: 'Þyngdartap', p: [0, 1.4, 0.8], x: 'Þótt fólk borði meira en áður.', kedja: ['Líkaminn brennir meiru en kemur inn.', 'Grunnefnaskiptin eru hröð.', 'Skjaldkirtilshormón er of mikið.'], b: 'RD 451; Gu 916' },
    { id: 'hiti', n: 'Hitaóþol og sviti', p: [2.88, -1.35, 0.45], x: 'Hendurnar eru heitar, rakar og skjálfa.', kedja: ['Hröð efnaskipti gefa frá sér hita.', 'Frumurnar nota meira súrefni.', 'Hormónið kveikir á genum þeirra.'], b: 'RD 451; Gu 916' },
    { id: 'augu', n: 'Útstæð augu', p: [0.25, 6.65, 0.85], x: 'Augnaráðið virðist stara. Augun geta orðið þurr og sár.', kedja: ['Augað hefur minna pláss í tóttinni.', 'Vöðvar og fita á bak við það þrútna.', 'Ónæmisfrumur setjast þar að.', 'Vefurinn ber líklega sams konar viðtaka og kirtillinn.'], b: 'Ro 727; RD 451; Gu 916' },
  ],
  maeling: {
    h: 'Hvað segir blóðprufan?', x: 'TSH og T₄ sýna saman hvort kirtillinn hlýðir heiladinglinum.', b: 'Ro 727; Gu 916',
    lidir: [
      { id: 'tsh', n: 'TSH', heil: 'Mælanlegt og í jafnvægi við T₄.', x: 'Mjög lágt, oft nær ekkert. Heiladingullinn er að reyna að bremsa.', b: 'Gu 916; Ro 727', s: 0.5 },
      { id: 't4', n: 'T₄ og T₃', heil: 'Nóg fyrir líkamann.', x: 'Hækka bæði í blóðinu.', b: 'Ro 727, 728; Gu 916', s: 0.75 },
      { id: 'motefni', n: 'Mótefni gegn viðtakanum', heil: 'Finnast ekki.', x: 'Þau benda á Graves frekar en hnút sem framleiðir hormón upp á eigin spýtur.', b: 'Gu 916; Ro 726', s: 0.5 },
      { id: 'jod', n: 'Upptaka joðs', heil: 'Kirtillinn tekur hóflega upp.', x: 'Allur kirtillinn tekur upp mikið joð. Það sést á mynd eftir að geislavirkt joð er gefið.', b: 'Ro 727', s: 0.75 },
    ],
  },
  kedja: ['Mótefni kveikja á TSH-viðtakanum', 'Kirtillinn losar of mikið hormón', 'Líffærin svara adrenalíni meira', 'Hjartað slær hratt'],
  lyf: [{ id: 'metoprolol', skref: 'Hjartað', hlekkur: 3 }],
  spurn: [
    { q: 'Hvað gera mótefnin í Graves-sjúkdómi?', o: ['Kveikja á TSH-viðtakanum', 'Eyða skjaldkirtlinum', 'Bindast T₄ í blóði', 'Loka fyrir joð'], x: 'Þau líkja eftir TSH. Í Hashimoto-bólgu eyðileggst kirtillinn hins vegar.', b: 'Ro 726, 727' },
    { q: 'Hvernig eru TSH og T₄ í Graves?', o: ['TSH lágt og T₄ hátt', 'Bæði há', 'Bæði lág', 'TSH hátt og T₄ lágt'], x: 'Mikið hormón hemur heiladingulinn.', b: 'Ro 727; Gu 916' },
    { q: 'Hvers vegna þrýstast augun fram?', o: ['Vefurinn á bak við þau þrútnar', 'Augun sjálf stækka', 'Þrýstingur í heila hækkar', 'Augnlokin rýrna'], x: 'Augntóttin er úr beini svo augað getur aðeins færst fram.', b: 'Ro 727; Gu 916' },
    { q: 'Hvaða áhrif hafa betablokkar á ofvirkan skjaldkirtil?', o: ['Þeir milda hjartslátt en laga ekki kirtilinn', 'Þeir eyða mótefnum', 'Þeir stöðva framleiðslu TSH', 'Þeir auka joðupptöku'], x: 'Þeir loka fyrir boð noradrenalíns í hjartanu. Hormónið er áfram hátt.', b: 'RD 453' },
  ],
  visb: ['Kona um þrítugt sefur illa og er alltaf heitt.', 'Hún hefur lést þótt hún borði mikið.', 'Púlsinn er hraður og hendurnar skjálfa.', 'Augun virðast standa út og TSH er nær ekkert.'],
}
