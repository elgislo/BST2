import type { Heilkenni } from '../gerd'

export const plummervinson: Heilkenni = {
  id: 'plummervinson', n: 'Plummer-Vinson', lina: 'Járnskortur og þunn himna í vélinda', litur: '#d8703a', leit: 'plummer vinson paterson brown kelly sideropenic dysphagia járnskortur blóðleysi kynging vélinda esophageal web',
  skref: [
    {
      t: 'Himnan', h: 'Þunn himna þrengir vélindað', x: 'Efst í vélindanu vex þunn himna inn í holið. Hún kallast esophageal web. Fastur matur festist þá frekar.', r: ['plu_yfirlit', 'plu_jarn'], vissa: 'stadfest', sena: 'Himnan',
      kostir: [
        { n: 'Opið vélinda', x: 'Bitinn rennur niður og vöðvar í veggnum ýta á eftir.', b: '462' },
        { n: 'Himna, vökvi', x: 'Vökvi og þunnur matur komast oft fram hjá.', r: ['plu_jarn'] },
        { n: 'Himna, biti', x: 'Fastur biti stöðvast. Þess vegna er erfitt að kyngja.', r: ['plu_yfirlit', 'plu_jarn'] },
      ],
      smatt: 'Þrennt fer saman: himnan, erfiðleikar við að kyngja og blóðleysi vegna járnskorts.',
    },
    {
      t: 'Blóðið', h: 'Járn vantar í blóðið', x: 'Járn þarf til að búa til hemóglóbín. Þegar það klárast verða rauðkornin smærri og fölari.', b: 'Ro 420–421', vissa: 'stadfest', sena: 'Raudkornin',
      kostir: [
        { n: 'Nægt járn', x: 'Mest af járninu í líkamanum er í hemóglóbíni í rauðkornum.', b: 'Ro 420' },
        { n: 'Járnskortur', x: 'Rauðkornin eru færri, smá og föl. Því geta fylgt slappleiki og fölvi.', b: 'Ro 421' },
      ],
      hlekkir: [['#/sjukdomar/blodleysi', 'Blóðleysi']],
    },
    {
      t: 'Slímhúðin', h: 'Af hverju myndast himnan?', x: 'Það er ekki vitað. Ein tilgáta er að slímhúðin þoli járnskort illa því hún endurnýjast svo hratt.', r: ['plu_yfirlit'], vissa: 'ovist', sena: 'Slimhudin',
      lykill: [['#d8703a', 'Ensím sem nota járn'], ['#d8a0a0', 'Slímhúðarfrumur']],
      kostir: [
        { n: 'Nægt járn', x: 'Nýjar frumur fá ensím sem þurfa járn.', r: ['plu_yfirlit'] },
        { n: 'Járnskortur', x: 'Ensímin hverfa fljótt. Slímhúðin gæti þá skemmst og himna myndast.', r: ['plu_yfirlit'], vissa: 'ovist' },
      ],
      smatt: 'Járnskortur virðist hvorki alltaf nauðsynlegur né nægja einn. Þykkt slímhúðar á myndinni er til skýringar.',
    },
    {
      t: 'Einkennin', h: 'Járnskorturinn sést víðar', x: 'Smelltu á staðina.', r: ['plu_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'tunga', n: 'Tunga', p: [0.2, 6.3, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Tunga', med: { h: 'Tunga', x: 'Bólga getur komið í tunguna.', r: ['plu_yfirlit'] } },
        { id: 'munnvik', n: 'Munnvik', p: [-0.3, 6.35, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Munnvik', med: { h: 'Munnvik', x: 'Munnvikin geta bólgnað og sprungið.', r: ['plu_yfirlit'] } },
        { id: 'velinda', n: 'Efri hluti vélinda', p: [0.1, 5, 0.5], hl: 90, lif: ['velinda'], d: 7, m: 'Himnan', med: { h: 'Efri hluti vélinda', x: 'Himnan er rétt neðan við kokið. Hún sést á röntgenmynd þegar skuggaefni er kyngt, og í speglun.', r: ['plu_yfirlit'] } },
        { id: 'skeifugorn', n: 'Skeifugörn', p: [-0.2, 2.2, 0.6], hl: -90, lif: ['skeifugorn'], d: 7, m: 'Járnið kemst inn', med: { h: 'Skeifugörn', x: 'Hér er járn úr mat tekið upp í blóðið.', b: 'Ro 420' } },
        { id: 'mergur', n: 'Beinmergur', p: [0.35, 0.6, 0.4], hl: 90, lif: ['beinmergur'], d: 7, m: 'Rauðkorn', med: { h: 'Beinmergur', x: 'Járnbirgðir tæmast fyrst. Svo verða nýju rauðkornin smá og föl.', b: 'Ro 421' } },
        { id: 'neglur', n: 'Neglur', p: [-2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 10, m: 'Skeiðlaga', med: { h: 'Neglur', x: 'Neglurnar þynnast og geta orðið íhvolfar eins og skeið.', b: 'Ro 421', r: ['plu_yfirlit'] } },
      ],
    },
    {
      t: 'Hverjir', h: 'Oftast konur á miðjum aldri', x: 'Í einni rannsókn voru 113 af 132 konur. Meðalaldurinn var um 44 ár.', r: ['plu_132'], vissa: 'stadfest', sena: 'Hverjir',
      smatt: 'Fólkið kom allt á sama spítalann á tíu árum. Hlutföllin geta verið önnur annars staðar.',
    },
    {
      t: 'Járn', h: 'Járngjöf er fyrsta skrefið', x: 'Járnið lagar blóðleysið. Hjá mörgum batnar kyngingin líka án annarrar meðferðar.', r: ['plu_yfirlit', 'plu_jarn'], vissa: 'liklegt', sena: 'Jarngjof',
      kostir: [
        { n: 'Án járngjafar', x: 'Járnskorturinn heldur áfram og bitinn festist.', r: ['plu_yfirlit'] },
        { n: 'Með járngjöf', x: 'Kona sem hafði átt erfitt með að kyngja í þrjú ár var miklu betri eftir tvo mánuði.', r: ['plu_jarn'], vissa: 'liklegt' },
      ],
      smatt: 'Líka þarf að finna hvers vegna járnið vantar. Það getur til dæmis verið blæðing í meltingarvegi.',
    },
    {
      t: 'Víkkun', h: 'Stundum þarf að víkka vélindað', x: 'Keilulaga tæki er þrætt niður. Þunn himnan rifnar og leiðin opnast.', r: ['plu_vikkun', 'plu_132'], vissa: 'stadfest', sena: 'Vikkun',
      kostir: [
        { n: 'Fyrir', x: 'Himnan stöðvar fastan mat.', r: ['plu_yfirlit'] },
        { n: 'Með víkkun', x: 'Ein víkkun dugði hjá um 91 af hverjum 100. Hinir þurftu fleiri.', r: ['plu_132'] },
      ],
    },
    {
      t: 'Hættan', h: 'Aukin hætta á krabbameini', x: 'Flöguþekjukrabbamein í vélinda eða koki er algengara. Þess vegna er fylgst með fólki áfram.', b: 'Ro 564', r: ['plu_132', 'plu_yfirlit'], vissa: 'liklegt', sena: 'Haettan',
      hlekkir: [['#/sjukdomar/velindakrabbamein', 'Vélindakrabbamein']],
      smatt: 'Fjórir af 132 voru með krabbamein við greiningu og tveir fengu það síðar. Í öðrum rannsóknum var hlutfallið 3 til 15 af hverjum 100.',
    },
  ],
  breytt: [
    { n: 'Hve algengt er það?', adur: 'Á fyrri hluta 20. aldar virtist það algengt meðal kvenna í norðlægum löndum.', nu: 'Nú er það mjög sjaldgæft. Betri næring og járnbætt matvæli skýra það líklega.', vissa: 'liklegt', r: ['plu_yfirlit', 'plu_vikkun', 'plu_132'] },
    { n: 'Orsökin', adur: 'Járnskortur var talinn helsta skýringin.', nu: 'Stórar rannsóknir benda til þess að hann sé hvorki alltaf til staðar né nægi einn. Erfðir og ónæmiskerfið gætu átt þátt.', vissa: 'ovist', r: ['plu_yfirlit'] },
    { n: 'Nafnið', adur: 'Plummer tók eftir tengslum blóðleysis og kyngingar árið 1914.', nu: 'Heilkennið heitir líka eftir Paterson og Brown-Kelly, sem lýstu því árið 1919.', vissa: 'stadfest', r: ['plu_saga', 'plu_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvað fer saman í Plummer-Vinson?', o: ['Járnskortur, himna í vélinda og erfið kynging', 'Hiti, útbrot og liðverkir', 'Gula, kláði og dökkt þvag', 'Hósti, mæði og brjóstverkur'], x: 'Þessi þrenning einkennir heilkennið.', r: ['plu_yfirlit'] },
    { q: 'Hvar er himnan?', o: ['Efst í vélindanu', 'Neðst í maganum', 'Í barkanum', 'Í ristlinum'], x: 'Hún er rétt neðan við kokið.', r: ['plu_yfirlit'] },
    { q: 'Hvernig verða rauðkornin við járnskort?', o: ['Smá og föl', 'Stór og dökk', 'Sigðlaga', 'Með kjarna'], x: 'Minna hemóglóbín kemst í hvert rauðkorn.', b: 'Ro 421' },
    { q: 'Hvernig geta neglurnar breyst?', o: ['Þær verða skeiðlaga', 'Þær verða bláar', 'Þær þykkna mikið', 'Þær breytast aldrei'], x: 'Þær þynnast og geta orðið íhvolfar.', b: 'Ro 421' },
    { q: 'Hvað er oftast reynt fyrst?', o: ['Járngjöf', 'Skurðaðgerð á maga', 'Sýklalyf', 'Geislameðferð'], x: 'Hjá mörgum dugar járnið. Annars er vélindað víkkað.', r: ['plu_yfirlit', 'plu_saga'] },
    { q: 'Hvers vegna er fylgst með fólki eftir meðferð?', o: ['Hætta á krabbameini er aukin', 'Himnan verður að beini', 'Járnið er smitandi', 'Lungun geta þanist út'], x: 'Hættan er á flöguþekjukrabbameini í vélinda og koki.', b: 'Ro 564', r: ['plu_132'] },
  ],
}
