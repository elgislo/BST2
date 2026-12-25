import type { Heilkenni } from '../gerd'

export const compartment: Heilkenni = {
  id: 'compartment', n: 'Compartment syndrome', lina: 'Þrýstingur í lokuðu vöðvahólfi kæfir vöðvann', litur: '#c05a60', leit: 'compartment syndrome acs hólf vöðvi fascia fasciotomy beinbrot sköflungur þrýstingur gifs',
  skref: [
    {
      t: 'Hólfin', h: 'Vöðvar í þröngum umbúðum', x: 'Sterk himna, fascia, skiptir vöðvum útlima í hólf. Hún gefur lítið eftir ef eitthvað bólgnar þar inni.', b: '204; Gr 590', vissa: 'stadfest', sena: 'Holfin',
      lykill: [['#a04850', 'Vöðvar'], ['#d8d0c0', 'Fascia'], ['#c8bca0', 'Bein'], ['#e05058', 'Blóðflæði']],
      kostir: [
        { n: 'Venjulega', x: 'Vöðvarnir hafa pláss og blóðið rennur um þá.', b: '204' },
        { n: 'Bólga', x: 'Blóð eða vökvi safnast í hólfið. Þrýstingurinn hækkar því himnan stækkar ekki með.', b: '204; Gr 590' },
      ],
      smatt: 'Myndin er einfaldað þversnið af fótlegg.',
    },
    {
      t: 'Háræðin', h: 'Minnstu æðarnar lokast fyrst', x: 'Þrýstingurinn þarf ekki að loka slagæðinni. Nóg er að hann fari yfir þrýstinginn í minnstu æðunum.', r: ['comp_yfirlit'], b: '204', vissa: 'stadfest', sena: 'Haraedin',
      lykill: [['#a04850', 'Vöðvi'], ['#b03440', 'Rauð blóðkorn'], ['#d8c878', 'Bjúgur']],
      kostir: [
        { n: 'Venjulega', x: 'Rauð blóðkorn renna hjá og skila súrefni.', b: '204' },
        { n: 'Undir þrýstingi', x: 'Æðin leggst saman og vöðvinn fær ekki súrefni. Meiri vökvi lekur út og þrýstingurinn hækkar enn.', b: 'Gr 590', r: ['comp_yfirlit'] },
      ],
    },
    {
      t: 'Tíminn', h: 'Klukkan ræður miklu', x: 'Því lengur sem blóðið vantar, því meira deyr af vöðvanum.', r: ['comp_yfirlit'], vissa: 'stadfest', sena: 'Klukkan',
      lykill: [['#a04850', 'Lifandi vöðvi'], ['#5a5460', 'Dauður vöðvi'], ['#e8c860', 'Taug']],
      kostir: [
        { n: '1 klukkutími', x: 'Taugin fer að dofna en getur jafnað sig að fullu.', r: ['comp_greining'] },
        { n: '3 klukkutímar', x: 'Vöðvaþræðir geta byrjað að deyja.', r: ['comp_greining'] },
        { n: '12 klukkutímar', x: 'Taugaskaði var orðinn varanlegur í tilraunum. Eftir fjóra tíma var hann það ekki.', r: ['comp_yfirlit'] },
      ],
      smatt: 'Tímarnir eru til viðmiðunar. Þrýstingur, hiti og blóðflæði breyta þeim. Hlutföllin á myndinni eru til skýringar.',
    },
    {
      t: 'Einkennin', h: 'Verkur sem passar ekki við áverkann', x: 'Fótleggur er algengasti staðurinn og framhandleggur kemur næst. Hólfið verður hart viðkomu.', r: ['comp_yfirlit'], vissa: 'stadfest', sena: 'Leggurinn',
      lykill: [['#e0503a', 'Vöðvar í fremra hólfi'], ['#f0d070', 'Taugaboð frá fætinum']],
      kostir: [
        { n: 'Verkur', x: 'Hann er mun meiri en búast mætti við og versnar þegar teygt er á vöðvanum.', r: ['comp_yfirlit'] },
        { n: 'Dofi', x: 'Náladofi og dofi eru fyrstu merkin um að taug fái ekki nægt súrefni.', r: ['comp_yfirlit'] },
        { n: 'Lömun', x: 'Þetta er seint merki og skaðinn getur verið orðinn varanlegur. Verkurinn getur þá jafnvel horfið.', r: ['comp_yfirlit'] },
      ],
      smatt: 'Grunur um þetta er bráðatilvik.',
    },
    {
      t: 'Orsakirnar', h: 'Oftast eftir beinbrot', x: 'Brotinn sköflungur er að baki um 40% tilfella, mar án brots 23% og brot á framhandlegg 18%. Blæðing og bólga fylla þá hólfið.', b: 'Gr 590', r: ['comp_greining'], vissa: 'stadfest', sena: 'Orsakir',
      smatt: 'Þröngt gifs, brunasár og mikil áreynsla geta líka valdið þessu. Einnig þegar blóð kemur aftur í útlim eftir stíflu.',
    },
    {
      t: 'Mælingin', h: 'Munurinn skiptir máli', x: 'Nál í hólfinu mælir þrýstinginn. Hann er dreginn frá neðri mörkum blóðþrýstings. Sé munurinn 30 mmHg eða minni er blóðflæðið í hættu.', r: ['comp_yfirlit', 'comp_greining'], vissa: 'liklegt', sena: 'Maelingin',
      kostir: [
        { n: 'Nægur munur', x: 'Blóðþrýstingurinn hefur betur og blóðið kemst í gegnum háræðarnar.', r: ['comp_greining'] },
        { n: 'Of lítill munur', x: 'Munurinn er kominn niður fyrir 30 mmHg.', r: ['comp_greining'] },
      ],
      smatt: 'Tölurnar á myndinni eru tilbúið dæmi. Ein mæling gaf falska viðvörun í um 35% tilvika.',
    },
    {
      t: 'Aðgerðin', h: 'Himnan er opnuð', x: 'Skorið er á húð og himnu svo vöðvinn fái pláss. Aðgerðin heitir fasciotomy.', b: '204; Gr 590', r: ['comp_yfirlit'], vissa: 'stadfest', sena: 'Adgerdin',
      lykill: [['#a04850', 'Vöðvar'], ['#d8d0c0', 'Fascia'], ['#e05058', 'Blóðflæði']],
      kostir: [
        { n: 'Lokað hólf', x: 'Þrýstingurinn heldur háræðunum lokuðum.', b: '204' },
        { n: 'Opið hólf', x: 'Vöðvinn bungar út og blóðið rennur á ný. Sárinu er lokað síðar.', b: '204', r: ['comp_yfirlit'] },
      ],
      smatt: 'Í hópi 41 manns sem fór fljótt í aðgerð var færnin um fimm árum síðar svipuð og hjá öðrum með sama brot. Ánægjan var þó minni.',
    },
    {
      t: 'Fjöldinn', h: '7 af hverjum 100 sköflungsbrotum', x: 'Af 559 manns með brotinn sköflung þurfti 41 þessa aðgerð. Körlum er um tífalt hættara og ungu fólki hættara en eldra.', r: ['comp_lang', 'comp_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Tölurnar eru frá einu sjúkrahúsi. Þær segja til um brot á miðjum sköflungi.',
    },
  ],
  breytt: [
    { n: 'Púlsinn', adur: 'Horfinn púls var talinn eitt af aðalmerkjunum.', nu: 'Púlsinn finnst yfirleitt áfram. Hverfi hann er það seint merki eða vísbending um skaddaða slagæð.', vissa: 'stadfest', r: ['comp_yfirlit'] },
    { n: 'Ein mæling', adur: 'Ein mæling á þrýstingi var látin ráða.', nu: 'Þrýstingur sem er mældur áfram í nokkra tíma segir meira en ein tala.', vissa: 'liklegt', r: ['comp_greining'] },
  ],
  spurn: [
    { q: 'Hvers vegna hækkar þrýstingurinn í hólfinu?', o: ['Fascían gefur lítið eftir', 'Beinið stækkar', 'Hjartað slær hraðar', 'Húðin þornar'], x: 'Blóð og vökvi komast ekki burt og plássið er fast.', b: '204' },
    { q: 'Hvaða æðar lokast fyrst?', o: ['Þær minnstu', 'Ósæðin', 'Stóra slagæðin í læri', 'Kransæðarnar'], x: 'Í þeim er þrýstingurinn lægstur.', r: ['comp_yfirlit'] },
    { q: 'Hvert er aðalmerkið?', o: ['Verkur langt umfram áverkann', 'Horfinn púls', 'Hiti', 'Kláði'], x: 'Púlsinn finnst yfirleitt áfram.', r: ['comp_yfirlit'] },
    { q: 'Hvar er þetta algengast?', o: ['Í fótlegg', 'Í hendi', 'Í rassvöðva', 'Í upphandlegg'], x: 'Framhandleggur kemur næst.', r: ['comp_yfirlit'] },
    { q: 'Hvaða áverki er algengasta orsökin?', o: ['Brotinn sköflungur', 'Brotinn fingur', 'Brotið nef', 'Tognaður ökkli'], x: 'Hann er að baki um 40% tilfella.', r: ['comp_greining'] },
    { q: 'Hvað er gert í fasciotomy?', o: ['Skorið á himnuna utan um vöðvann', 'Vöðvinn er tekinn', 'Beinið er neglt', 'Taugin er deyfð'], x: 'Þá fellur þrýstingurinn og blóðið kemst að.', b: '204' },
  ],
}
