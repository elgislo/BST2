import type { Heilkenni } from '../gerd'

export const myelodysplastic: Heilkenni = {
  id: 'myelodysplastic', n: 'Myelodysplastic syndrome', lina: 'Mergurinn vinnur en frumurnar þroskast ekki', litur: '#a058c0', leit: 'myelodysplastic syndrome neoplasm mds beinmergur blóðleysi hvítblæði stofnfruma klónn blóðflögur',
  skref: [
    {
      t: 'Mergurinn', h: 'Fullur mergur, fáar frumur í blóði', x: 'Blóðfrumur verða til í beinmerg. Hér fjölga frumurnar sér en þroskast illa og margar deyja áður en þær komast út.', b: 'Ro 445', r: ['mds_gen'], vissa: 'stadfest', sena: 'Mergurinn',
      lykill: [['#c8b8d8', 'Fruma að þroskast'], ['#a058c0', 'Breytt fruma']],
      kostir: [
        { n: 'Flestir', x: 'Frumurnar þroskast í mergnum og fara svo út í blóðið.', b: 'Ro 445' },
        { n: 'Með heilkennið', x: 'Mergurinn er oftast fullur af frumum en í blóðinu vantar eina gerð eða fleiri.', b: 'Ro 445' },
      ],
      smatt: 'Fjöldi frumna er skýringarmynd.',
    },
    {
      t: 'Klónninn', h: 'Allt byrjar í einni frumu', x: 'Stofnfruma í mergnum fær breytingu sem gefur henni forskot. Afkomendum hennar fjölgar á kostnað hinna.', b: 'Ro 445', r: ['mds_gen'], vissa: 'stadfest', sena: 'Klonninn',
      lykill: [['#c8b8d8', 'Aðrar stofnfrumur'], ['#a058c0', 'Klónninn']],
      kostir: [
        { n: 'Ein fruma', x: 'Slíkar breytingar safnast upp með aldrinum. Hjá flestum gerist ekkert meira.', r: ['mds_gen'] },
        { n: 'Hópur', x: 'Hjá 10 til 20 af hverjum 100 eldri en 65 ára finnst slíkur hópur í blóði. Fæstir þeirra fá heilkennið.', r: ['mds_gen'] },
        { n: 'Meirihluti', x: 'Fleiri breytingar bætast við og klónninn fyllir merginn.', b: 'Ro 445', r: ['mds_gen', 'mds_medferd'] },
      ],
    },
    {
      t: 'Skorturinn', h: 'Þrjár gerðir geta vantað', x: 'Einkennin ráðast af því hvaða frumur vantar í blóðið.', b: 'Ro 445', r: ['mds_jama'], vissa: 'stadfest', sena: 'Skorturinn',
      kostir: [
        { n: 'Rauð blóðkorn', x: 'Minna súrefni berst um líkamann. Það veldur þreytu og mæði.', b: 'Ro 408, 445' },
        { n: 'Hvít blóðkorn', x: 'Færri daufkyrningar verjast bakteríum og sýkingar verða tíðari.', b: 'Ro 445', r: ['mds_jama'] },
        { n: 'Blóðflögur', x: 'Tappar myndast hægar. Marblettir og blæðingar koma auðveldlega.', b: 'Ro 445', r: ['mds_jama'] },
      ],
      hlekkir: [['#/sjukdomar/blodleysi', 'Blóðleysi']],
    },
    {
      t: 'Einkennin', h: 'Fylgja því sem vantar', x: 'Of fáar blóðfrumur geta valdið þreytu, sýkingum og blæðingum. Smelltu á staðina.', b: 'Ro 445', r: ['mds_jama'], vissa: 'stadfest',
      stadir: [
        { id: 'andlit', n: 'Tannhold og nef', p: [-0.3, 6.4, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Blæðing', med: { h: 'Tannhold og nef', x: 'Þar getur blætt þegar blóðflögur eru fáar.', b: 'Ro 445' } },
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Þreyta og mæði', med: { h: 'Hjarta', x: 'Hjartað þarf að dæla meira þegar blóðið ber lítið súrefni.', b: 'Ro 408, 445' } },
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Sýkingar', med: { h: 'Lungu', x: 'Sýkingar koma oftar þegar hvítu blóðkornin eru fá.', b: 'Ro 445' } },
        { id: 'mergur', n: 'Beinmergur', p: [0.35, 0.6, 0.4], hl: 90, lif: ['beinmergur'], d: 7, m: 'Hér byrjar það', med: { h: 'Beinmergur', x: 'Sýni úr merg sýnir frumur með óvenjulegt útlit. Litningar og gen eru líka skoðuð.', b: 'Ro 445', r: ['mds_lagt'] } },
      ],
    },
    {
      t: 'Hvítblæði', h: 'Getur orðið að bráðahvítblæði', x: 'Klónninn er óstöðugur og getur safnað fleiri breytingum. Þá hætta frumurnar alveg að þroskast.', b: 'Ro 445', r: ['mds_jama'], vissa: 'stadfest', sena: 'Ahaettan', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Lægri mörk', x: 'Um 10 af hverjum 100 fá bráðahvítblæði.', b: 'Ro 445' },
        { n: 'Hærri mörk', x: 'Í sumum hópum eru það um 40 af hverjum 100.', b: 'Ro 445' },
      ],
      hlekkir: [['#/sjukdomar/hvitblaedi', 'Hvítblæði']],
      smatt: 'Áhættan er mjög misjöfn eftir gerð. Læknar meta hana út frá blóðgildum, litningum og genum.',
    },
    {
      t: 'Lyfin', h: 'Fleiri rauð blóðkorn', x: 'EPO er hormón sem örvar myndun rauðra blóðkorna. Það er til sem lyf og er notað við vægari gerðum. Sumir þurfa líka blóðgjafir.', b: 'RD 340', r: ['mds_jama', 'mds_lagt'], vissa: 'stadfest', sena: 'Lyfid',
      lykill: [['#70d0b8', 'EPO'], ['#c83a42', 'Rauð blóðkorn']],
      kostir: [
        { n: 'Án lyfs', x: 'Fá rauð blóðkorn ná fullum þroska.', b: 'Ro 445' },
        { n: 'Með lyfi', x: 'Fleiri frumur lifa af og verða að rauðum blóðkornum. Það gerist hjá 15 til 40 af hverjum 100.', r: ['mds_jama'] },
      ],
      smatt: 'Lyfið fækkar ekki breyttu frumunum. Önnur lyf, eins og luspatercept, hjálpa frumunum á síðari stigum þroskans.',
    },
    {
      t: 'Stofnfrumur', h: 'Nýr mergur frá gjafa', x: 'Ígræðsla stofnfrumna er eina meðferðin sem getur læknað heilkennið. Hún er áhættusöm og hentar ekki öllum.', r: ['mds_gen'], vissa: 'stadfest', sena: 'Gjafinn',
      lykill: [['#5aa8c8', 'Frumur frá gjafa']],
      smatt: 'Lyf gegn breyttu frumunum eru notuð við alvarlegri gerðum þegar ígræðsla kemur ekki til greina.',
    },
    {
      t: 'Fjöldinn', h: 'Algengara með aldrinum', x: 'Tölurnar eru frá Bandaríkjunum. Um helmingur er eldri en sjötugur við greiningu.', r: ['mds_jama'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Allir', x: 'Um 4 af hverjum 100.000 greinast á ári.', r: ['mds_jama'] },
        { n: '65 ára og eldri', x: 'Um 25 af hverjum 100.000 greinast á ári.', r: ['mds_jama'] },
      ],
      smatt: 'Sumir fá heilkennið nokkru eftir krabbameinslyf eða geislameðferð.',
    },
  ],
  breytt: [
    { n: 'Nafnið', adur: 'Þetta hét myelodysplastic syndrome, eða heilkenni.', nu: 'Árið 2022 breytti Alþjóðaheilbrigðismálastofnunin nafninu í myelodysplastic neoplasm. Það er nú flokkað með æxlum í blóði. Skammstöfunin MDS stendur.', vissa: 'stadfest', r: ['mds_who', 'mds_jama'] },
    { n: 'Flokkunin', adur: 'Útlit frumna í smásjá réð mestu um flokkunina.', nu: 'Nú eru tveir flokkar. Annar ræðst af genum og litningum, til dæmis breytingu í SF3B1, en hinn af útliti frumnanna.', vissa: 'stadfest', r: ['mds_who'] },
  ],
  spurn: [
    { q: 'Hvers vegna vantar frumur í blóðið þótt mergurinn sé fullur?', o: ['Frumurnar þroskast illa og deyja', 'Þær fara í beinið', 'Þær breytast í fitu', 'Miltað býr þær til'], x: 'Myndunin er mikil en skilar litlu.', b: 'Ro 445' },
    { q: 'Hvar verður fyrsta breytingin?', o: ['Í stofnfrumu í beinmerg', 'Í rauðu blóðkorni', 'Í taugafrumu', 'Í húðfrumu'], x: 'Afkomendur hennar mynda klón.', b: 'Ro 445' },
    { q: 'Hvað getur gerst þegar blóðflögur vantar?', o: ['Marblettir og blæðingar', 'Hárið vex hraðar', 'Blóðsykur hækkar', 'Beinin lengjast'], x: 'Flögurnar mynda fyrsta tappann þegar æð skemmist.', b: 'Ro 445' },
    { q: 'Í hvað getur heilkennið þróast?', o: ['Bráðahvítblæði', 'Sykursýki', 'Slitgigt', 'Gláku'], x: 'Það gerist hjá 10 til 40 af hverjum 100.', b: 'Ro 445' },
    { q: 'Hvað gerir EPO?', o: ['Örvar myndun rauðra blóðkorna', 'Drepur bakteríur', 'Lokar æðum', 'Brýtur niður fitu'], x: 'Hormónið er líka til sem lyf.', b: 'RD 340' },
    { q: 'Hvaða meðferð getur læknað heilkennið?', o: ['Stofnfrumur frá gjafa', 'Járntöflur', 'Vítamín', 'Sýklalyf'], x: 'Hún er áhættusöm og hentar ekki öllum.', r: ['mds_gen'] },
  ],
}
