import type { Heilkenni } from '../gerd'

export const gardner: Heilkenni = {
  id: 'gardner', n: 'Gardner og Turcot', lina: 'Separ um allan ristilinn og æxli víðar', litur: '#c05a62', leit: 'gardner turcot fap familial adenomatous polyposis apc separ ristill ristilkrabbamein osteoma desmoid beta catenin wnt medulloblastoma aukatennur',
  skref: [
    {
      t: 'Separnir', h: 'Hundrað separ eða fleiri', x: 'Í ristlinum vaxa hundruð sepa, stundum þúsundir. Þeir eru góðkynja í byrjun en hver þeirra getur orðið að krabbameini.', b: 'Ro 593, 595–596', r: ['gar_yfirlit'], vissa: 'stadfest', sena: 'Separnir',
      kostir: [
        { n: 'Flestir', x: 'Slímhúðin í ristlinum er slétt á milli fellinganna.' },
        { n: 'Gardner og Turcot', x: 'Separ myndast um allan ristilinn, oft á unglingsárum.', b: 'Ro 593, 595', r: ['gar_yfirlit'] },
      ],
      smatt: 'Bæði heilkennin eru gerðir af FAP. Í Turcot geta separnir verið færri þegar annað gen en APC er breytt.',
    },
    {
      t: 'Hemillinn', h: 'APC heldur aftur af fjölgun frumna', x: 'APC er hluti af hópi próteina sem brýtur β-catenin niður. Þegar APC vantar safnast β-catenin upp og kjarninn fær stöðug boð um að fjölga frumum.', b: 'Ro 188–189', r: ['gar_yfirlit'], vissa: 'stadfest', sena: 'Hemillinn',
      lykill: [['#4fa8a0', 'APC og félagar'], ['#e8a840', 'β-catenin'], ['#6a4a98', 'Kjarni']],
      kostir: [
        { n: 'APC virkt', x: 'β-catenin er brotið niður jafnóðum. Lítið kemst í kjarnann.', b: 'Ro 188' },
        { n: 'APC vantar', x: 'β-catenin fer í kjarnann og kveikir á genum sem knýja vöxt.', b: 'Ro 188–189' },
      ],
    },
    {
      t: 'Höggin', h: 'Tvö eintök þurfa að bila', x: 'Hver fruma er með tvö eintök af APC-geninu. Annað er gallað frá fæðingu. Sepi myndast þar sem hitt bilar líka.', b: 'Ro 189, 595', r: ['gar_yfirlit'], vissa: 'stadfest', sena: 'Hoggin',
      kostir: [
        { n: 'Tvö heil', x: 'Þótt annað bili í einni frumu heldur hitt aftur af vextinum.' },
        { n: 'Eitt gallað', x: 'Eitt högg í viðbót dugar. Frumurnar í ristlinum eru mjög margar og því gerist það víða.', r: ['gar_yfirlit'] },
      ],
    },
    {
      t: 'Einkennin', h: 'Merki sem geta sést á undan sepunum', x: 'Smelltu á staðina.', b: 'Ro 596', r: ['gar_yfirlit'], vissa: 'stadfest',
      stadir: [
        { id: 'augu', n: 'Augnbotn', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Dökkir blettir', med: { h: 'Augnbotn', x: 'Blettirnir heita CHRPE. Þeir eru þar frá fæðingu, skaða ekki sjónina og sjást hjá stórum hluta fólks með FAP.', r: ['gar_yfirlit', 'gar_fjolskylda'] } },
        { id: 'kjalki', n: 'Kjálki og höfuðkúpa', p: [-0.3, 6.25, 0.55], hl: -90, sv: 'blettur', d: 7, m: 'Góðkynja æxli í beini', med: { h: 'Kjálki og höfuðkúpa', x: 'Æxlin heita osteoma og eru oftast í kjálkanum. Í einni fjölskyldu komu þau mörgum árum á undan greiningunni.', b: 'Ro 596', r: ['gar_yfirlit', 'gar_fjolskylda'] } },
        { id: 'tennur', n: 'Tennur', p: [0.12, 6.3, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Aukatennur', med: { h: 'Tennur', x: 'Aukatennur geta myndast og aðrar tennur komast ekki upp.', b: 'Ro 596', r: ['gar_yfirlit'] } },
        { id: 'skjald', n: 'Skjaldkirtill', p: [0.15, 5.4, 0.45], hl: 90, lif: ['skjaldkirtill'], d: 7, m: 'Meiri hætta á æxli', med: { h: 'Skjaldkirtill', x: 'Hætta á krabbameini í skjaldkirtli er meiri en hjá öðrum.', b: 'Ro 596', r: ['gar_yfirlit'] } },
        { id: 'hud', n: 'Húð', p: [-0.65, 3.9, 0.95], hl: -90, sv: 'blettur', d: 7, m: 'Blöðrur undir húð', med: { h: 'Húð', x: 'Mjúkar, góðkynja blöðrur myndast undir húðinni, oft í andliti og hársverði.', b: 'Ro 596', r: ['gar_yfirlit'] } },
        { id: 'skeif', n: 'Skeifugörn', p: [-0.2, 2.2, 0.6], hl: -90, lif: ['skeifugorn'], d: 7, m: 'Separ', med: { h: 'Skeifugörn', x: 'Separ vaxa þar hjá 30 til 70 af hverjum 100. Þeir geta líka orðið illkynja.', r: ['gar_yfirlit'] } },
      ],
    },
    {
      t: 'Bandvefsæxlið', h: 'Vex inn í vefinn en dreifir sér ekki', x: 'Desmoid er æxli úr bandvefsfrumum. Það meinvarpast ekki en getur þrengt að þörmum og æðum. Það kemur oft aftur eftir aðgerð.', b: 'Ro 793', r: ['gar_yfirlit'], vissa: 'stadfest', sena: 'Desmoid',
      kostir: [
        { n: 'Í vexti', x: 'Æxlisþræðirnir vaxa inn á milli vöðvaþráða. Skilin eru óskýr.', b: 'Ro 793' },
        { n: 'Án meðferðar', x: 'Um helmingur þessara æxla hættir að vaxa eða minnkar af sjálfu sér.', r: ['gar_desmoid'] },
      ],
      smatt: 'Talan um helminginn á við desmoid almennt, ekki aðeins í Gardner. Æxlið er sýnt í vöðva en í Gardner er það oft í kviðnum.',
    },
    {
      t: 'Heilaæxlin', h: 'Turcot: separ og æxli í heila', x: 'Í Turcot fylgir æxli í miðtaugakerfi. Það er sjaldgæfara en Gardner. Genið ræður miklu um hvaða æxli það er.', b: 'Ro 596', r: ['gar_yfirlit'], vissa: 'stadfest', sena: 'Heilinn',
      kostir: [
        { n: 'APC', x: 'Um tveir þriðju eru með breytt APC. Þá er æxlið oftast medulloblastoma í litla heila.', b: 'Ro 596, 844' },
        { n: 'DNA-viðgerð', x: 'Um þriðjungur er með galla í viðgerð á DNA. Þá er æxlið oftast glíóblastóma.', b: 'Ro 596' },
      ],
      smatt: 'Flestir með FAP fá aldrei æxli í heila. Staður og stærð æxlanna á myndinni eru dæmi.',
      hlekkir: [['#/heilkenni/lynch', 'Lynch: galli í viðgerð á DNA']],
    },
    {
      t: 'Aldurinn', h: 'Separnir koma snemma, krabbameinið síðar', x: 'Án meðferðar verður ristilkrabbamein hjá svo til öllum. Þess vegna er leitað að sepum strax á unglingsárum.', b: 'Ro 595', r: ['gar_yfirlit'], vissa: 'stadfest', sena: 'Aldurinn',
      kostir: [
        { n: 'Separ 15 ára', x: 'Um 50 af hverjum 100 eru komnir með sepa um 15 ára aldur.', r: ['gar_yfirlit'] },
        { n: 'Krabbamein án meðferðar', x: 'Svo til allir fá krabbamein. Það kemur oftast fyrir fertugt.', b: 'Ro 595', r: ['gar_yfirlit'] },
      ],
      smatt: 'Myndin sýnir 95 af 100 í seinna dæminu. Bókin segir að allir fái krabbamein án meðferðar.',
    },
    {
      t: 'Aðgerðin', h: 'Ristillinn er tekinn áður en krabbamein myndast', x: 'Separnir eru of margir til að taka einn og einn. Þegar ristillinn er farinn getur krabbamein ekki myndast þar.', b: 'Ro 595–596', vissa: 'stadfest', sena: 'Adgerdin',
      lykill: [['#c07a6a', 'Ristill'], ['#d8a088', 'Smáþarmar']],
      kostir: [
        { n: 'Fyrir', x: 'Þarminn þekja separ sem geta breyst.' },
        { n: 'Eftir', x: 'Smáþarmarnir eru tengdir niður. Áfram er fylgst með skeifugörn og öðrum líffærum.', b: 'Ro 595–596', r: ['gar_yfirlit'] },
      ],
      smatt: 'Myndin er einfölduð. Aðgerðirnar eru nokkrar og stundum er endaþarmurinn tekinn líka.',
    },
    {
      t: 'Erfðir', h: 'Eitt breytt gen nægir', x: 'APC-genið er á litningi 5. Erfðirnar eru ríkjandi. Hjá 20 til 30 af hverjum 100 er breytingin ný og foreldrarnir eru ekki með hana.', b: 'Ro 595', r: ['gar_yfirlit'], vissa: 'stadfest', sena: 'Erfdir',
      lykill: [['#f0a040', 'Breytt gen'], ['#e8dcf0', 'Heilt gen']],
      kostir: [
        { n: 'Fær heila genið', x: 'Barnið er ekki með heilkennið og ber það ekki áfram.' },
        { n: 'Fær breytta genið', x: 'Separ myndast hjá svo til öllum sem fá það.', r: ['gar_yfirlit'] },
      ],
    },
    {
      t: 'Fjöldinn', h: 'Einn af 7.000 til 30.000', x: 'Tölurnar eiga við FAP í heild. Yfir 70 af hverjum 100 fá einkenni utan ristilsins.', r: ['gar_yfirlit'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      hlekkir: [['#/heilkenni/peutzjeghers', 'Peutz-Jeghers: önnur gerð af sepum'], ['#/heilkenni/cowden', 'Cowden: separ og æxli víða']],
    },
  ],
  breytt: [
    { n: 'Heitin', adur: 'Gardner og Turcot voru talin sérstök heilkenni.', nu: 'Mælt hefur verið með að hætta að nota heitin. Bæði eru talin hluti af FAP.', vissa: 'stadfest', r: ['gar_yfirlit'] },
    { n: 'Desmoid', adur: 'Æxlið var yfirleitt skorið burt strax.', nu: 'Nú er oftast fylgst með því fyrst. Lyf eru til sem halda aftur af vextinum.', vissa: 'stadfest', r: ['gar_desmoid'] },
  ],
  spurn: [
    { q: 'Hvað gerir APC?', o: ['Hjálpar til við að brjóta β-catenin niður', 'Flytur súrefni', 'Gerir við brot í DNA', 'Býr til slím'], x: 'Þegar APC vantar safnast β-catenin upp.', b: 'Ro 188–189' },
    { q: 'Hvað fylgir Gardner fyrir utan sepa?', o: ['Osteoma, blöðrur undir húð og desmoid', 'Skert heyrn og nýrnabilun', 'Silfrað hár', 'Hröð öndun'], x: 'Aukatennur eru líka algengar.', b: 'Ro 596' },
    { q: 'Hvað einkennir Turcot?', o: ['Separ í ristli og æxli í miðtaugakerfi', 'Separ í maga og blettir á vörum', 'Æxli í nýrnahettum', 'Víðar æðar í nefi'], x: 'Æxlið er oftast medulloblastoma eða glíóblastóma.', b: 'Ro 596' },
    { q: 'Hvað gerist ef separnir eru ekki meðhöndlaðir?', o: ['Svo til allir fá ristilkrabbamein', 'Þeir hverfa um tvítugt', 'Þeir færast í lungun', 'Ekkert'], x: 'Það gerist oftast fyrir fertugt.', b: 'Ro 595', r: ['gar_yfirlit'] },
    { q: 'Hvernig hagar desmoid sér?', o: ['Vex inn í vefinn en meinvarpast ekki', 'Dreifir sér með blóðinu', 'Er alltaf í heila', 'Er sýking í beini'], x: 'Það getur þrengt að líffærum í kring.', b: 'Ro 793' },
    { q: 'Hvernig erfist FAP vegna breytinga í APC?', o: ['Ríkjandi', 'Víkjandi', 'Kynbundið', 'Aðeins frá móður'], x: 'Hvert barn hefur 50% líkur á að fá breytta genið.', b: 'Ro 595' },
  ],
}
