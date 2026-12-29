import type { Heilkenni } from '../gerd'

export const zollinger: Heilkenni = {
  id: 'zollinger', n: 'Zollinger-Ellison heilkenni', lina: 'Lítið æxli kallar stöðugt á meiri magasýru', litur: '#d89a50', leit: 'zollinger ellison gastrín gastrínæxli gastrinoma magasár sýra skeifugörn men1 niðurgangur',
  skref: [
    {
      t: 'Æxlið', h: 'Hormón á röngum stað', x: 'Gastrín er hormón sem segir maganum að búa til sýru. Hér kemur það úr æxli sem hættir ekki að senda boð.', b: 'Ro 752; Gu 778–779', vissa: 'stadfest', sena: 'Aexlid',
      lykill: [['#e8b04a', 'Gastrín'], ['#9a5fb0', 'Gastrínæxli']],
      kostir: [
        { n: 'Í skeifugörn', x: 'Æxlin eru jafn líkleg í skeifugörn og vefnum við brisið eins og í brisinu sjálfu.', b: 'Ro 752' },
        { n: 'Í brisi', x: 'Rúmlega helmingur æxlanna hefur vaxið inn í nálægan vef eða myndað meinvörp þegar þau finnast.', b: 'Ro 752' },
      ],
      smatt: 'Gastrínið fer með blóðinu. Hér er leiðin sýnd beint svo hún sjáist.',
    },
    {
      t: 'Sýran', h: 'Bremsan virkar ekki', x: 'Veggfrumur í maganum dæla út sýru. Gastrín örvar þær, mest með því að losa histamín úr ECL-frumum.', b: 'Gu 778', vissa: 'stadfest', sena: 'Syran',
      lykill: [['#e8b04a', 'Gastrín'], ['#6ab0c8', 'Histamín'], ['#d8e05a', 'Sýra']],
      kostir: [
        { n: 'Venjulega', x: 'G-frumur í maganum losa gastrín þegar matur kemur. Svo dregur úr því.', b: 'Gu 778–779' },
        { n: 'Með æxli', x: 'Gastrínið er alltaf mikið. Veggfrumurnar fá engan frið og sýran verður gríðarleg.', b: 'Ro 568, 752' },
      ],
    },
    {
      t: 'Þarmurinn', h: 'Sýran fer lengra en hún á að gera', x: 'Níu af hverjum tíu eða fleiri fá sár. Oft eru þau mörg og á óvenjulegum stöðum.', b: 'Ro 752', vissa: 'stadfest', sena: 'Sarin',
      lykill: [['#c03a3a', 'Sár'], ['#d8e05a', 'Sýra'], ['#f0d890', 'Fita']],
      kostir: [
        { n: 'Algengt sár', x: 'Venjulegt ætisár er oftast eitt og situr í maga eða efst í skeifugörn.', b: 'Ro 568' },
        { n: 'Mörg sár', x: 'Hér geta sárin náð niður í ásgörn og láta illa undan venjulegri meðferð.', b: 'Ro 568, 752' },
        { n: 'Niðurgangur', x: 'Meira en helmingur fær niðurgang. Sýran truflar flutning á fitu og hún fer ómelt áfram.', b: 'Ro 752', r: ['zes_yfirlit'] },
      ],
      smatt: 'Hjá um 30 af hverjum 100 er niðurgangur fyrsta merkið.',
    },
    {
      t: 'Stakt eða arfgengt', h: 'Fjórðungur er með MEN1', x: 'Flest æxlin koma stök án þekktrar ástæðu. Um 25 af hverjum 100 eru með arfgenga heilkennið MEN1.', b: 'Ro 752', r: ['zes_yfirlit'], vissa: 'stadfest', sena: 'Erfdir', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Með MEN1', x: 'Æxlin eru oft mörg og smá. Eitt breytt gen frá öðru foreldri er nóg.', b: 'Ro 752, 761' },
        { n: 'Stök', x: 'Oftast er eitt æxli. Þá er auðveldara að fjarlægja það allt.', b: 'Ro 752', r: ['zes_skurd'] },
      ],
    },
    {
      t: 'MEN1', h: 'Þrír kirtlar í einu', x: 'Smelltu á staðina. MEN1 getur valdið æxlum í fleiri en einum innkirtli.', b: 'Ro 761–762', vissa: 'stadfest',
      stadir: [
        { id: 'heiladingull', n: 'Heiladingull', p: [0.2, 6.75, 0.5], hl: 90, sv: 'blettur', d: 7, m: 'Of mikið prólaktín', med: { h: 'Heiladingull', x: 'Algengasta æxlið þar myndar hormónið prólaktín. Sum mynda vaxtarhormón.', b: 'Ro 762' } },
        { id: 'kalkkirtlar', n: 'Kalkkirtlar', p: [-0.15, 5.45, 0.35], hl: -90, sv: 'blettur', d: 7, m: 'Of hátt kalk', med: { h: 'Kalkkirtlar', x: 'Þeir gera oftast vart við sig fyrst. 80 til 95 af hverjum 100 með MEN1 fá of virka kalkkirtla.', b: 'Ro 762' } },
        { id: 'bris', n: 'Bris og skeifugörn', p: [0.2, 2.3, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Gastrín eða insúlín', med: { h: 'Bris og skeifugörn', x: 'Hér verða gastrínæxlin til. Í MEN1 eru þau miklu oftar í skeifugörn en í brisi. Önnur æxli mynda insúlín.', b: 'Ro 762' } },
      ],
    },
    {
      t: 'Meðferð', h: 'Að stöðva sýruna eða boðin', x: 'Lyfin loka dælunni en æxlið er áfram. Aðgerð er eina leiðin til að losna við orsökina.', b: 'GG 1321; RD 397–398', r: ['zes_yfirlit'], vissa: 'stadfest', sena: 'Medferdin',
      lykill: [['#d04a3c', 'Prótónudæluhemill'], ['#e8b04a', 'Gastrín'], ['#d8e05a', 'Sýra']],
      kostir: [
        { n: 'Án lyfs', x: 'Gastrínið rekur dælurnar áfram.', b: 'Ro 752' },
        { n: 'Með dæluhemli', x: 'Lyfið sest á prótónudælurnar. Gastrínið er enn mikið en sýran kemst ekki út.', b: 'GG 1321; RD 397' },
        { n: 'Eftir aðgerð', x: 'Ef allt æxlið næst hverfur boðið sjálft og dælurnar hægja á sér.', r: ['zes_yfirlit', 'zes_skurd'] },
      ],
    },
    {
      t: 'Árangur', h: 'Hve margir losna við æxlið?', x: 'Rannsókn fylgdi 151 manni sem fór í aðgerð. Súlurnar sýna hve margir voru lausir við æxlið eftir 10 ár.', r: ['zes_skurd'], vissa: 'liklegt', sena: 'Arangur',
      kostir: [
        { n: 'Stakt æxli', x: '34 af hverjum 100 voru lausir við það eftir 10 ár.', r: ['zes_skurd'] },
        { n: 'Með MEN1', x: 'Enginn var laus við það eftir 10 ár. Æxlin eru svo mörg.', r: ['zes_skurd'] },
        { n: 'Á lífi', x: '94 af hverjum 100 í öllum hópnum voru á lífi eftir 10 ár.', r: ['zes_skurd'] },
      ],
      smatt: 'Aðgerðirnar voru gerðar á árunum 1981 til 1998.',
    },
    {
      t: 'Hve margir', h: 'Sjaldgæf ástæða fyrir sári', x: 'Flest sár eiga sér aðra skýringu. Af þeim sem fá ætisár eru 0,1 til 1 af hverjum 100 með heilkennið.', r: ['zes_yfirlit'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Myndin sýnir efri mörkin, einn af hverjum 100. Læknar mæla gastrín á fastandi maga og sýrustig í maganum til að greina heilkennið.',
    },
  ],
  breytt: [
    { n: 'Staðurinn', adur: 'Zollinger og Ellison tengdu heilkennið við æxli í brisi.', nu: 'Í hópi sem fór í aðgerð var æxlið í skeifugörn hjá 49 af hverjum 100 en í brisi hjá 24.', vissa: 'stadfest', b: 'Ro 752', r: ['zes_skurd'] },
    { n: 'Aðgerðin', adur: 'Deilt var um hvort aðgerð ætti rétt á sér þegar lyf halda sýrunni niðri.', nu: 'Æxli fannst hjá 93 af hverjum 100 sem fóru í aðgerð. Þriðjungur þeirra sem voru með stakt æxli var laus við það eftir 10 ár.', vissa: 'liklegt', r: ['zes_skurd'] },
  ],
  spurn: [
    { q: 'Hvaða hormón myndar æxlið?', o: ['Gastrín', 'Insúlín', 'Adrenalín', 'Sekretín'], x: 'Gastrín segir maganum að mynda sýru.', b: 'Ro 752' },
    { q: 'Hvar er æxlið jafn oft og í brisi?', o: ['Í skeifugörn og vefnum þar við', 'Í ristli', 'Í lifur', 'Í vélinda'], x: 'Svæðið er stundum kallað gastrínþríhyrningurinn.', b: 'Ro 752' },
    { q: 'Hvernig örvar gastrín sýrumyndun mest?', o: ['Það losar histamín úr ECL-frumum', 'Það lokar prótónudælunni', 'Það leysir upp slímið', 'Það drepur G-frumur'], x: 'Histamínið örvar svo veggfrumurnar.', b: 'Gu 778' },
    { q: 'Hvað er óvenjulegt við sárin?', o: ['Þau eru oft mörg og geta náð í ásgörn', 'Þau eru aðeins í munni', 'Þau koma án sýru', 'Þau gróa alltaf sjálf'], x: 'Þau láta líka illa undan venjulegri meðferð.', b: 'Ro 568, 752' },
    { q: 'Hvaða heilkenni fylgir hjá um fjórðungi?', o: ['MEN1', 'Marfan', 'Alport', 'Reye'], x: 'Þá eru kalkkirtlar og heiladingull líka í hættu.', b: 'Ro 752, 762' },
    { q: 'Hvað gerir prótónudæluhemill hér?', o: ['Stöðvar sýruna en ekki gastrínið', 'Eyðir æxlinu', 'Lokar viðtaka gastríns', 'Eykur histamín'], x: 'Aðgerð er eina leiðin til að losna við orsökina.', b: 'GG 1321', r: ['zes_yfirlit'] },
  ],
}
