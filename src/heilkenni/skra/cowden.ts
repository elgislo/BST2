import type { Heilkenni } from '../gerd'

export const cowden: Heilkenni = {
  id: 'cowden', n: 'Cowden', lina: 'Bremsan á frumuvöxt er veikari', litur: '#5ab890', leit: 'cowden pten hamartoma tumor syndrome phts krabbamein brjóst skjaldkirtill leg stórt höfuð húð hnúðar mtor',
  skref: [
    {
      t: 'Bremsan', h: 'PTEN heldur aftur af vexti', x: 'Vaxtarboð fara eftir keðju inni í frumunni: PI3K, AKT og mTOR. Próteinið PTEN bremsar keðjuna. Í Cowden er annað PTEN-genið óvirkt.', b: 'Ro 692, 751', r: ['cow_mynd'], vissa: 'stadfest', sena: 'Bremsan',
      lykill: [['#f0a040', 'Vaxtarboð'], ['#5ab890', 'PTEN'], ['#c88aa0', 'Frumur']],
      kostir: [
        { n: 'Tvö heil gen', x: 'Nóg er af PTEN og frumur skipta sér hóflega.', r: ['cow_mynd'] },
        { n: 'Eitt breytt gen', x: 'Minna er af PTEN. Fleiri boð komast í gegn og frumur skipta sér meira.', r: ['cow_mynd'] },
      ],
      smatt: 'Fjöldi agna og frumna er til skýringar.',
    },
    {
      t: 'Hamartoma', h: 'Rétt efni á rangan hátt', x: 'Hamartoma er góðkynja hnúður úr sömu frumum og eiga heima á staðnum. Þær raðast bara óreglulega. Slíkir hnúðar einkenna Cowden.', b: 'Ro 163, 257', r: ['cow_mynd'], vissa: 'stadfest', sena: 'Hamartoma',
      kostir: [
        { n: 'Vefur', x: 'Hver frumugerð er á sínum stað.', b: 'Ro 257' },
        { n: 'Hnúður', x: 'Frumurnar eru fullþroska en skipulagið er horfið.', b: 'Ro 163, 257' },
      ],
    },
    {
      t: 'Einkennin', h: 'Vöxturinn getur komið víða fram', x: 'Flest sem fylgir er góðkynja, en hætta á sumum krabbameinum er aukin. Smelltu á staðina.', b: 'Ro 593', r: ['cow_mynd'], vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Andlit og munnur', p: [-0.3, 6.4, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Litlir hnúðar', med: { h: 'Andlit og munnur', x: 'Þyrpingar af litlum hnúðum eru við augnlok, nef og munn.', r: ['cow_mynd'] } },
        { id: 'heili', n: 'Höfuð og litli heili', p: [0.2, 7.1, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Stórt höfuð', med: { h: 'Höfuð og litli heili', x: 'Höfuðið er oft stórt. Sumir fá góðkynja vöxt í litla heila sem heitir Lhermitte-Duclos.', r: ['cow_mynd'] } },
        { id: 'skjaldkirtill', n: 'Skjaldkirtill', p: [0.15, 5.4, 0.45], hl: 90, lif: ['skjaldkirtill'], d: 7, m: 'Hnútar', med: { h: 'Skjaldkirtill', x: 'Hnútar og stækkun eru algeng og oftast góðkynja. Hætta á krabbameini er aukin.', r: ['cow_mynd', 'cow_vefir'] } },
        { id: 'brjost', n: 'Brjóst', p: [-0.65, 3.9, 0.95], hl: -90, sv: 'blettur', d: 7, m: 'Aukin hætta', med: { h: 'Brjóst', x: 'Góðkynja hnútar eru algengir. Hætta á brjóstakrabbameini er mikið aukin.', b: 'Ro 709', r: ['cow_vefir'] } },
        { id: 'ristill', n: 'Ristill', p: [0.7, 1.4, 0.6], hl: 90, lif: ['risristill', 'thverristill', 'fallristill'], d: 7, m: 'Separ', med: { h: 'Ristill', x: 'Separ eru algengir og oftast hamartoma.', b: 'Ro 593', r: ['cow_leid'] } },
        { id: 'leg', n: 'Leg', p: [0.1, -0.1, 0.6], hl: 90, lif: ['leg'], d: 7, m: 'Aukin hætta', med: { h: 'Leg', x: 'Hætta á krabbameini í legslímu er aukin.', b: 'Ro 692' } },
      ],
    },
    {
      t: 'Höfuðið', h: 'Stórt höfuð getur verið fyrsta merkið', x: 'Í einni rannsókn voru 46 af 47 börnum með breytt PTEN-gen með óvenju stórt höfuð. Sum börn eru líka einhverf.', r: ['cow_yfirlit'], vissa: 'stadfest', sena: 'Hofudid', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      hlekkir: [['#/heilkenni/einhverfa', 'Einhverfa']],
      smatt: 'Stórt höfuð getur átt margar aðrar ástæður.',
    },
    {
      t: 'Húðin', h: 'Nær allir fá hnúða í húð', x: 'Um 99 af hverjum 100 eru komnir með breytingar í húð eða munni fyrir þrítugt.', r: ['cow_mynd'], vissa: 'stadfest', sena: 'Hudin',
      kostir: [
        { n: 'Í æsku', x: 'Breytingarnar geta byrjað fyrir 18 ára aldur.', r: ['cow_yfirlit'] },
        { n: 'Um þrítugt', x: 'Hnúðar við hárlínu geta verið trichilemmoma, góðkynja vöxtur úr hársekk.', r: ['cow_mynd', 'cow_yfirlit'] },
      ],
      smatt: 'Trichilemmoma þekkist ekki frá öðrum góðkynja hnúðum með berum augum. Það þarf að skoða í smásjá.',
    },
    {
      t: 'Hættan', h: 'Hve mikil er hættan á krabbameini?', x: 'Tölurnar eru á bili því heilkennið er sjaldgæft og rannsóknirnar litlar.', r: ['cow_vefir', 'cow_leid'], vissa: 'liklegt', sena: 'Ahaettan',
      kostir: [
        { n: 'Brjóst', x: 'Á milli 54 og 76 af hverjum 100 konum fyrir sextugt.', r: ['cow_vefir'], vissa: 'liklegt' },
        { n: 'Leg', x: 'Á milli 6 og 22 af hverjum 100 konum.', r: ['cow_vefir'], vissa: 'liklegt' },
        { n: 'Skjaldkirtill', x: 'Á milli 9 og 21 af hverjum 100.', r: ['cow_vefir'], vissa: 'liklegt' },
      ],
      smatt: 'Tölurnar eru líklega í hærri kantinum. Fólk sem fær krabbamein er frekar sent í genapróf en aðrir.',
    },
    {
      t: 'Eftirlit', h: 'Reglulegt eftirlit finnur mein snemma', x: 'Í einni rannsókn sást brjóstakrabbamein mun oftar á segulómun en á röntgenmynd af brjóstum.', r: ['cow_mri', 'cow_eftirlit'], vissa: 'liklegt', sena: 'Eftirlit',
      smatt: 'Aðeins voru skoðuð 17 mein, svo tölurnar eru óvissar.',
      hlekkir: [['#/heilkenni/lifraumeni', 'Li-Fraumeni'], ['#/heilkenni/lynch', 'Lynch'], ['#/heilkenni/peutzjeghers', 'Peutz-Jeghers']],
    },
    {
      t: 'Lyfið', h: 'Lyf neðar í keðjunni', x: 'Sírólímus hamlar mTOR. Þannig má draga úr boðunum þótt PTEN vanti.', b: 'GG 765', r: ['cow_sir'], vissa: 'ovist', sena: 'Lyfid',
      lykill: [['#d04a3c', 'Sírólímus'], ['#f0a040', 'Vaxtarboð'], ['#5ab890', 'PTEN']],
      kostir: [
        { n: 'Án lyfs', x: 'Boðin ná til mTOR og frumur vaxa.', r: ['cow_mynd'] },
        { n: 'Með lyfi', x: 'Fimm byrjuðu í tilraun og tveir luku henni. Sepum í ristli fækkaði hjá báðum, en aukaverkanir geta takmarkað notkun.', r: ['cow_sir'], vissa: 'ovist' },
      ],
    },
    {
      t: 'Erfðir', h: 'Eitt breytt gen dugar', x: 'Erfðirnar eru ríkjandi. Hjá sumum er breytingin ný og finnst hjá hvorugu foreldrinu.', b: 'Ro 692', r: ['cow_mynd'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Heilt gen', x: 'Barnið er ekki með heilkennið.', r: ['cow_mynd'] },
        { n: 'Breytt gen', x: 'Barnið er með heilkennið. Einkennin geta verið ólík innan sömu fjölskyldu.', r: ['cow_mynd'] },
      ],
      smatt: 'Ný breyting er talin skýra allt að 45 af hverjum 100 tilfellum.',
    },
    {
      t: 'Fjöldinn', h: 'Um einn af hverjum 200.000', x: 'Hver punktur er ein manneskja. Líklega eru fleiri með heilkennið en vitað er um.', r: ['cow_vefir'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Heilkennið heitir eftir fjölskyldunni sem því var fyrst lýst hjá, árið 1963.',
    },
  ],
  breytt: [
    { n: 'Orsökin', adur: 'Heilkenninu var lýst árið 1963 en orsökin var óþekkt.', nu: 'Árið 1997 fundust breytingar í geninu PTEN.', vissa: 'stadfest', r: ['cow_mynd'] },
    { n: 'Hættan á brjóstakrabbameini', adur: 'Hún var metin 25 til 50 af hverjum 100.', nu: 'Nýrra mat er hærra, en óvíst er hve mikið. Valið á þátttakendum hækkar líklega tölurnar.', vissa: 'liklegt', r: ['cow_yfirlit', 'cow_leid'] },
    { n: 'Greiningin', adur: 'Greiningin byggðist á einkennum.', nu: 'Aðeins um þriðjungur þeirra sem uppfylla þau skilmerki er með breytingu í PTEN sem finnst.', vissa: 'stadfest', r: ['cow_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvað gerir PTEN?', o: ['Bremsar vaxtarboð', 'Flytur súrefni', 'Myndar kollagen', 'Losar insúlín'], x: 'PTEN heldur aftur af keðjunni PI3K, AKT og mTOR.', r: ['cow_mynd'] },
    { q: 'Hvað er hamartoma?', o: ['Hnúður úr frumum sem eiga heima á staðnum', 'Illkynja æxli', 'Vökvafyllt blaðra', 'Sýking í húð'], x: 'Frumurnar eru fullþroska en raðast óreglulega.', b: 'Ro 163, 257' },
    { q: 'Hvað fá nær allir fyrir þrítugt?', o: ['Breytingar í húð eða munni', 'Heyrnartap', 'Sykursýki', 'Gulu'], x: 'Það á við um 99 af hverjum 100.', r: ['cow_mynd'] },
    { q: 'Hvers vegna eru áhættutölurnar líklega of háar?', o: ['Fólk með krabbamein fer frekar í genapróf', 'Allir voru yfir áttrætt', 'Mælitækin voru biluð', 'Aðeins karlar voru skoðaðir'], x: 'Þá vantar þau sem eru með breytinguna en fá ekki krabbamein.', r: ['cow_leid'] },
    { q: 'Hvar hamlar sírólímus keðjunni?', o: ['Við mTOR', 'Við viðtakann', 'Við PTEN', 'Í kjarnanum'], x: 'Lyfið virkar neðar en PTEN.', b: 'GG 765' },
    { q: 'Hverjar eru líkurnar ef annað foreldrið er með heilkennið?', o: ['50%', '0%', '25%', '100%'], x: 'Erfðirnar eru ríkjandi.', r: ['cow_mynd'] },
  ],
}
