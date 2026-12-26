import type { Heilkenni } from '../gerd'

export const klippel: Heilkenni = {
  id: 'klippel', n: 'Klippel-Trenaunay', lina: 'Blettur, víðar bláæðar og stærri útlimur', litur: '#b04a78', leit: 'klippel trenaunay kts pik3ca port-wine stain æðahnútar stór fótur blóðtappi sírólímus alpelisib parkes weber',
  skref: [
    {
      t: 'Fóturinn', h: 'Þrennt fer saman', x: 'Rauður blettur, víðar bláæðar og of mikill vöxtur, oftast í öðrum fætinum. Tvennt af þessu nægir til greiningar.', r: ['kli_yfirlit'], vissa: 'stadfest', sena: 'Faeturnir',
      lykill: [['#a03058', 'Port-wine stain'], ['#5a70b8', 'Víðar bláæðar']],
      kostir: [
        { n: 'Blettur', x: 'Port-wine stain er safn af víðum háræðum. Hann sést við fæðingu.', b: 'Ro 357', r: ['kli_yfirlit', 'kli_drengur'] },
        { n: 'Bláæðar', x: 'Stór bláæð liggur oft utan á fætinum. Hún sést stundum ekki fyrr en barnið eldist.', r: ['kli_barn', 'kli_blod'] },
        { n: 'Vöxtur', x: 'Bein og mjúkvefir stækka. Fóturinn verður gildari og stundum lengri.', r: ['kli_yfirlit', 'kli_blod'] },
      ],
      smatt: 'Tölurnar eru úr rannsókn á um 250 manns. Þar voru 63 af hverjum 100 með allt þrennt.',
    },
    {
      t: 'Breytingin', h: 'Hún verður eftir getnað', x: 'Ein fruma í fóstrinu fær breytingu, oftast í geninu PIK3CA. Aðeins afkomendur hennar bera hana. Þess vegna er oft bara einn útlimur með.', r: ['kli_blod', 'kli_alp'], vissa: 'stadfest', sena: 'Fosturvisir',
      lykill: [['#a03058', 'Með breytingu'], ['#c8a8b8', 'Án breytingar']],
      smatt: 'Heilkennið erfist yfirleitt ekki. Fáeinum fjölskyldum með fleiri en einn hefur þó verið lýst.',
    },
    {
      t: 'Boðin', h: 'Fruman fær stöðugt boð um að vaxa', x: 'PIK3CA geymir uppskrift að hluta af PI3K. Það ber vaxtarboð áfram til AKT og mTOR.', b: 'Al 555–558', r: ['kli_yfirlit', 'kli_alp'], vissa: 'stadfest', sena: 'Rofinn',
      lykill: [['#7ad8b0', 'Vaxtarþáttur'], ['#e8a04a', 'Boð']],
      kostir: [
        { n: 'Án breytingar', x: 'Vaxtarþáttur kveikir á PI3K í stutta stund.', b: 'Al 555' },
        { n: 'Með breytingu', x: 'PI3K er of virkt, líka án vaxtarþáttar. Æðar og vefir vaxa of mikið.', r: ['kli_alp', 'kli_blod'] },
      ],
      hlekkir: [['#/heilkenni/cowden', 'Cowden: sama boðleið']],
    },
    {
      t: 'Æðin', h: 'Lokurnar hætta að halda', x: 'Lokur í bláæðum beina blóðinu upp til hjartans. Víkki æðin ná þær ekki saman.', b: '373, 375; Gu 173–174', vissa: 'stadfest', sena: 'Blaaedin',
      kostir: [
        { n: 'Mjó æð', x: 'Vöðvarnir pumpa blóðinu upp og lokurnar stöðva það á leiðinni niður.', b: '375; Gu 173' },
        { n: 'Víð æð', x: 'Blóðið lekur niður aftur og safnast fyrir.', b: 'Gu 174' },
        { n: 'Tappi', x: 'Blóð sem stendur kyrrt storknar frekar. Milli 4 og 22 af hverjum 100 fá blóðtappa.', b: 'Ro 86', r: ['kli_drengur'] },
      ],
      hlekkir: [['#/sjukdomar/blodtappi', 'Blóðtappi'], ['#/sjukdomar/aedahnutar', 'Æðahnútar']],
    },
    {
      t: 'Fylgikvillar', h: 'Fleira en fóturinn getur átt í hlut', x: 'Smelltu á staðina.', r: ['kli_yfirlit', 'kli_blod'], vissa: 'stadfest',
      stadir: [
        { id: 'lungu', n: 'Lungu', p: [-0.55, 4.1, 0.7], hl: -90, lif: ['lungu'], d: 7, m: 'Blóðtappi', med: { h: 'Lungu', x: 'Tappi úr bláæð getur borist til lungna. Það hefur sést hjá um 4 af hverjum 100.', r: ['kli_drengur'] } },
        { id: 'ristill', n: 'Ristill', p: [0.7, 1.4, 0.6], hl: 90, lif: ['risristill', 'thverristill', 'fallristill'], d: 7, m: 'Blæðing', med: { h: 'Ristill', x: 'Víðar æðar í ristli geta blætt. Blæðingin getur valdið blóðleysi.', r: ['kli_yfirlit', 'kli_blod'] } },
        { id: 'mjodm', n: 'Bak', p: [-0.15, 2.3, 0.3], hl: -90, sv: 'blettur', d: 8, m: 'Skekkja', med: { h: 'Bak', x: 'Mislangir fætur geta skekkt hrygginn og breytt göngulagi.', r: ['kli_blod'] } },
        { id: 'hud', n: 'Húð', p: [0.75, -4.2, 0.35], hl: 90, sv: 'blettur', d: 10, m: 'Sár', med: { h: 'Húð', x: 'Blettinum getur blætt og sár gróa hægt.', r: ['kli_hud'] } },
        { id: 'sogaedar', n: 'Sogæðar', p: [-0.85, -5.2, 0.3], hl: -90, sv: 'blettur', d: 10, m: 'Bjúgur', med: { h: 'Sogæðar', x: 'Séu sogæðar líka gallaðar safnast vökvi í fótinn og sýkingar verða algengari.', r: ['kli_blod', 'kli_hud'] } },
      ],
    },
    {
      t: 'Húðin', h: 'Tæpur helmingur fær fylgikvilla í húð', x: 'Þetta sást í rannsókn á 410 manns. Hættan var mest þegar sogæðar voru líka gallaðar.', r: ['kli_hud'], vissa: 'stadfest', sena: 'Hudin',
      kostir: [
        { n: 'Allt saman', x: 'Blæðing, blöðrur, þykknun húðar, sýkingar og sár.', r: ['kli_hud'] },
        { n: 'Netjubólga', x: 'Bakteríur komast inn í húðina og valda sýkingu.', r: ['kli_hud'] },
        { n: 'Sár á húð', x: 'Húðin opnast og grær hægt.', r: ['kli_hud'] },
      ],
      smatt: 'Sumir fengu fleira en eitt.',
    },
    {
      t: 'Sokkurinn', h: 'Þrýstingur utan frá hjálpar æðinni', x: 'Þrýstisokkur þrengir æðina svo blóðið safnist síður fyrir. Það er algeng meðferð.', r: ['kli_drengur', 'kli_saga'], vissa: 'stadfest', sena: 'Sokkurinn',
      kostir: [
        { n: 'Án sokks', x: 'Blóðið stendur í víðri æðinni.', b: 'Gu 174' },
        { n: 'Með sokk', x: 'Æðin er þrengri og blóðið stendur síður kyrrt.', r: ['kli_drengur'] },
      ],
      smatt: 'Sokkurinn lagar ekki orsökina. Stundum er æðum lokað eða vöxtur í lengri fætinum stöðvaður með aðgerð.',
    },
    {
      t: 'Lyfin', h: 'Lyf geta hægt á boðunum', x: 'Tvö lyf sem voru þróuð í öðrum tilgangi stöðva boðin á ólíkum stöðum.', r: ['kli_yfirlit', 'kli_alp'], vissa: 'liklegt', sena: 'Lyfin',
      lykill: [['#5ab0d8', 'Lyfið'], ['#e8a04a', 'Boð']],
      kostir: [
        { n: 'Án lyfs', x: 'Vaxtarboðin eru stöðug.', r: ['kli_alp'] },
        { n: 'Sírólímus', x: 'Það sest á mTOR. Í 29 manna hópi með skyldar æðabreytingar lagaðist eitthvað hjá 86 af hverjum 100.', r: ['kli_yfirlit'] },
        { n: 'Alpelisib', x: 'Það sest á PI3K. Í samantekt lagaðist eitthvað hjá 111 af 114 með breytingu í PIK3CA.', r: ['kli_alp'] },
      ],
      smatt: 'Rannsóknirnar eru litlar og oft án samanburðarhóps. Alpelisib getur hækkað blóðsykur og valdið niðurgangi. Sírólímus getur dregið úr vörnum gegn sýkingum.',
    },
    {
      t: 'Fjöldinn', h: 'Sjaldgæft', x: 'Oft er talað um eitt af hverjum 100.000 börnum. Sumar tölur eru þó hærri.', r: ['kli_barn', 'kli_saga'], vissa: 'liklegt', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      hlekkir: [['#/heilkenni/sturgeweber', 'Sturge-Weber']],
    },
  ],
  breytt: [
    { n: 'Tvö heilkenni', adur: 'Klippel-Trenaunay og Parkes Weber voru oft höfð undir einu nafni.', nu: 'Í Parkes Weber tengjast slagæðar beint við bláæðar. Í Klippel-Trenaunay er gallinn í háræðum, bláæðum og sogæðum.', vissa: 'stadfest', r: ['kli_yfirlit', 'kli_saga'] },
    { n: 'Orsökin', adur: 'Læknarnir Klippel og Trenaunay lýstu heilkenninu árið 1900. Orsökin var óþekkt.', nu: 'Flestir eru með breytingu í PIK3CA í hluta frumnanna. Heilkennið er nú talið til hóps sem kallast PIK3CA-related overgrowth spectrum.', vissa: 'stadfest', r: ['kli_saga', 'kli_blod', 'kli_alp'] },
  ],
  spurn: [
    { q: 'Hvaða þrennt einkennir heilkennið?', o: ['Blettur, víðar bláæðar og of mikill vöxtur', 'Hiti, útbrot og hósti', 'Drer, gigt og gula', 'Skjálfti, stirðleiki og svimi'], x: 'Tvennt af þessu nægir til greiningar.', r: ['kli_yfirlit'] },
    { q: 'Hvenær verður genabreytingin?', o: ['Eftir getnað, í einni frumu', 'Í öllum frumum foreldra', 'Á unglingsárum', 'Við sýkingu'], x: 'Þess vegna ber aðeins hluti frumnanna hana.', r: ['kli_blod', 'kli_alp'] },
    { q: 'Hvað gerir PI3K?', o: ['Ber vaxtarboð áfram', 'Flytur súrefni', 'Meltir fitu', 'Myndar mótefni'], x: 'Það kveikir á AKT og svo mTOR.', b: 'Al 555–558' },
    { q: 'Hvers vegna leka lokur í víðri bláæð?', o: ['Þær ná ekki saman', 'Þær eru úr beini', 'Þær snúa öfugt', 'Blóðið er of heitt'], x: 'Blóðið safnast þá fyrir í fætinum.', b: 'Gu 174' },
    { q: 'Hvers vegna eykst hætta á blóðtappa?', o: ['Blóðið stendur kyrrt', 'Blóðið rennur of hratt', 'Hjartað er of stórt', 'Blóðflögur vantar'], x: 'Hægt blóðflæði er ein af þremur meginorsökum blóðtappa.', b: 'Ro 86' },
    { q: 'Hvar stöðvar sírólímus boðin?', o: ['Við mTOR', 'Við AKT', 'Í kjarnanum', 'Við viðtakann'], x: 'Alpelisib stöðvar þau ofar, við PI3K.', r: ['kli_yfirlit', 'kli_alp'] },
  ],
}
