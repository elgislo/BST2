import type { Heilkenni } from '../gerd'

export const goodpasture: Heilkenni = {
  id: 'goodpasture', n: 'Goodpasture', lina: 'Mótefni ráðast á nýru og lungu', litur: '#a89af0', leit: 'goodpasture heilkenni anti-gbm mótefni nýru lungu grunnhimna kollagen sjálfsofnæmi blóð í hósta',
  skref: [
    {
      t: 'Líffærin', h: 'Tvö líffæri með sömu himnu', x: 'Ónæmiskerfið býr til mótefni gegn próteini í eigin himnum. Það er aðallega í nýrum og lungum.', b: 'Ja 663; Ro 485, 522', vissa: 'stadfest', sena: 'Liffaerin',
      kostir: [
        { n: 'Nýrun', x: 'Hér er himnan hluti af síunni sem hreinsar blóðið. Hún verður alltaf fyrir skaða.', b: 'Ja 663; Ro 485, 532' },
        { n: 'Lungnablaðran', x: 'Hér er sams konar himna á milli lofts og blóðs. Sum fá aðeins einkenni frá nýrum og þá er ekki talað um Goodpasture-heilkenni.', b: 'Ro 522, 532' },
      ],
      smatt: 'Próteinið er ein gerð af kollageni sem heitir kollagen IV.',
    },
    {
      t: 'Árásin', h: 'Himnan verður skotmark', x: 'Mótefnin raða sér í þétta línu á grunnhimnuna. Þá heldur ónæmiskerfið að hún sé óvinur.', b: 'Ja 663; Ro 522', vissa: 'stadfest', sena: 'Arasin',
      lykill: [['#a89af0', 'Mótefni'], ['#b8c0e8', 'Hvít blóðkorn'], ['#d0aa60', 'Grunnhimna']],
      kostir: [
        { n: 'Mótefnin', x: 'Þau bindast kollageni IV í himnunni. Línan sést í smásjá og hjálpar við greiningu.', b: 'Ja 663; Ro 522' },
        { n: 'Hvít blóðkorn', x: 'Mótefnin kalla á daufkyrninga og einkirninga. Þeir losa efni sem brjóta himnuna niður.', b: 'Ja 663; Ro 522' },
        { n: 'Rofið', x: 'Þegar himnan rofnar sleppa blóðkorn og prótein út í þvagið.', b: 'Ro 522, 532' },
      ],
    },
    {
      t: 'Hnoðrinn', h: 'Hálfmáni í nýranu', x: 'Nýrun geta bilað á nokkrum dögum eða vikum. Þess vegna liggur á að finna þetta.', b: 'Ro 518, 532', vissa: 'stadfest', sena: 'Hnodrinn',
      lykill: [['#d04850', 'Blóð'], ['#e08aa8', 'Prótein'], ['#c89060', 'Frumur í hálfmána']],
      kostir: [
        { n: 'Heill', x: 'Blóðið fer í gegnum háræðarnar og vökvi síast út.', b: 'Gu 312' },
        { n: 'Blæðing', x: 'Blóð og prótein koma í þvagið.', b: 'Ro 518, 532' },
        { n: 'Hálfmáni', x: 'Frumur fjölga sér í hylkinu utan um hnoðrann og þrengja að honum. Þá myndast lítið þvag.', b: 'Ro 532; Ja 664' },
      ],
    },
    {
      t: 'Lungun', h: 'Blóð í lungnablöðrum', x: 'Þegar himnan í lungunum skemmist blæðir inn í loftrýmið.', b: 'Ro 485; Ja 663', r: ['gbm_kveikja'], vissa: 'stadfest', sena: 'Lungun',
      kostir: [
        { n: 'Heilar blöðrur', x: 'Loft er öðrum megin við himnuna og blóð hinum megin.' },
        { n: 'Blæðing', x: 'Blóð fyllir blöðrurnar. Þá verður erfitt að anda og blóð getur komið með hósta.', b: 'Ro 485' },
        { n: 'Reykur', x: 'Lungnablæðing er algengari hjá þeim sem reykja. Gufur af leysiefnum og sumar sýkingar eru líka taldar geta ýtt þessu af stað.', b: 'Go 1414', r: ['gbm_kveikja'], vissa: 'liklegt' },
      ],
      smatt: 'Ekki er vitað hvers vegna mótefnin verða til. Blóð í hósta eða þvagi þarf alltaf að skoða strax.',
    },
    {
      t: 'Meðferð', h: 'Mótefnin burt', x: 'Áður voru horfurnar slæmar. Nú batnar mörgum ef meðferðin byrjar snemma.', b: 'Ro 486, 532', r: ['gbm_born'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'Blóðvökvaskipti', x: 'Blóðið fer í gegnum vél sem fjarlægir mótefnin.', b: 'Ro 486, 532' },
        { n: 'Ónæmisbæling', x: 'Lyf draga úr ónæmiskerfinu svo að færri ný mótefni verði til.', b: 'Ro 486' },
        { n: 'Skilun', x: 'Ef nýrun ná sér ekki tekur vél við verki þeirra. Seinna er stundum hægt að fá nýtt nýra.', b: 'Ro 486', r: ['gbm_ritux'] },
      ],
      smatt: 'Myndin af vélinni er einfölduð.',
    },
    {
      t: 'Hve margir', h: 'Mjög sjaldgæft', x: 'Um 1 af hverri milljón fær þetta á ári. Hér er hver punktur 1000 manneskjur.', r: ['gbm_born', 'gbm_kveikja'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Tölurnar eru á bilinu hálf til tvær af milljón. Þetta er mjög fátítt hjá börnum.',
    },
  ],
  breytt: [
    { n: 'Horfurnar', adur: 'Heilkennið var nær alltaf banvænt.', nu: 'Blóðvökvaskipti og ónæmisbælandi lyf hafa bætt horfurnar mikið.', vissa: 'stadfest', b: 'Ro 486' },
    { n: 'Rítúxímab', adur: 'Aðeins eldri ónæmisbælandi lyf voru notuð.', nu: 'Í rannsókn á fimm manneskjum hurfu mótefnin með rítúxímabi og blóðvökvaskiptum. Nýrun náðu sér þó ekki betur.', vissa: 'ovist', r: ['gbm_ritux'] },
  ],
  spurn: [
    { q: 'Hvað ræðst ónæmiskerfið á í Goodpasture?', o: ['Kollagen IV í grunnhimnum', 'Rauð blóðkorn', 'Insúlín', 'Mýelín'], x: 'Það er aðallega í nýrum og lungum.', b: 'Ja 663; Ro 485' },
    { q: 'Hvaða tvö líffæri verða fyrir skaða?', o: ['Nýru og lungu', 'Hjarta og heili', 'Lifur og bris', 'Húð og augu'], x: 'Þau eru með sams konar himnu.', b: 'Ro 485, 522' },
    { q: 'Hvernig raðast mótefnin á himnuna?', o: ['Í samfellda línu', 'Í stóra hnúða', 'Í hringi', 'Þau setjast ekki á hana'], x: 'Það sést í smásjá og hjálpar við greiningu.', b: 'Ro 522' },
    { q: 'Hvað er hálfmáni í nýranu?', o: ['Frumur sem fylla hylkið utan um æðahnoðrann', 'Nýrnasteinn', 'Blóðtappi í slagæð', 'Hluti af heilu nýra'], x: 'Hann þrengir að hnoðranum.', b: 'Ro 532' },
    { q: 'Hvað gera blóðvökvaskipti?', o: ['Fjarlægja mótefnin úr blóðinu', 'Bæta við mótefnum', 'Drepa bakteríur', 'Stækka nýrun'], x: 'Lyf eru gefin með svo að ný mótefni myndist síður.', b: 'Ro 486' },
    { q: 'Hvað eykur hættu á lungnablæðingu?', o: ['Reykingar', 'Hreyfing', 'Mjólk', 'Svefn'], x: 'Tengslin eru þekkt en orsökin er ekki að fullu skýrð.', r: ['gbm_kveikja'] },
  ],
}
