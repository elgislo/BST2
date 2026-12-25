import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#eab0a0', 'Þvagfæraþekja'], ['#e4c4a4', 'Bandvefur'], ['#b04a46', 'Vöðvi'], ['#c88ab8', 'Æxli'], ['#d01c22', 'Rauð blóðkorn']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const blodrukrabbamein: Sjukdomur = {
  id: 'blodrukrabbamein', n: 'Blöðrukrabbamein', flokkur: 'krabbi', iBlodi: false, lina: 'Æxli vex úr þekjunni innan í þvagblöðrunni', litur: '#b0709c', leit: 'krabbamein í þvagblöðru bladder cancer blaðra blóð í þvagi reykingar BCG breytiþekja blöðruspeglun',
  hvar: {
    h: 'Í þekjunni sem snertir þvagið', x: 'Um 9 af hverjum 10 æxlum vaxa úr henni. Smelltu á stað.', b: 'Ro 669',
    stadir: [
      { id: 'bladra', n: 'Þvagblaðra', p: [0, -0.55, 0.6], hl: 95, lif: ['blaðra'], d: 8, m: 'Æxli í þekjunni', an: { h: 'Þekjan teygist', x: 'Blaðran tekur 700 til 800 ml. Frumurnar fletjast út þegar hún fyllist.', b: '516' }, med: { h: 'Oft á fleiri en einum stað', x: 'Þriðja hvert æxli er á mörgum stöðum í einu. Þekjan hefur öll verið í snertingu við sömu efni.', b: 'Gr 466' } },
      { id: 'leidari', n: 'Þvagleiðari', p: [-0.35, 0.6, 0.35], hl: -90, sv: 'blettur', d: 8, m: 'Getur stíflast', med: { h: 'Þvagið kemst ekki niður', x: 'Æxli við opið getur stíflað þvagleiðarann. Þá þenst hann út og nýrað skaðast.', b: 'Gr 466' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.7, 0.45], hl: -90, lif: ['lungu'], d: 9, m: 'Hér byrjar það oft', med: { h: 'Efni úr tóbaksreyk', x: 'Þau fara úr lungum í blóð, um nýrun og safnast í þvagið.', b: 'GG 138; Ro 280', r: ['blr_reyk'] } },
    ],
  },
  bilun: {
    sena: 'Blodruaexlid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Slétt og heil þekja', x: 'Blaðran er opnuð að framan. Innst er þekjan, svo bandvefur og yst þykkur vöðvi.', b: '516–517; Ro 668' },
    sjuk: { h: 'Æxli vex inn í vegginn', x: 'Æxlið líkist kóral. Hættan ræðst mest af því hve djúpt það nær.', b: 'Ro 669–670' },
  },
  framvinda: {
    sena: 'Blodruaexlid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þekjan er heil', x: 'Þvag kemur úr báðum þvagleiðurum og safnast í blöðruna.', b: '516' },
      { n: 'Efni í þvagi', h: 'DNA í þekjunni skemmist', x: 'Arómatísk amín úr tóbaksreyk skiljast út í þvagi. Þekjufrumurnar breyta þeim í efni sem bindast DNA.', b: 'GG 138; Ro 280' },
      { n: 'Kóralvöxtur', h: 'Æxlið vex inn í holið', x: 'Totur með eigin æðum vaxa út í þvagið og blæða auðveldlega. Um þrír af hverjum fjórum greinast áður en æxlið nær í vöðvann.', b: 'Ro 669–670', r: ['blr_tidni'] },
      { n: 'Í vöðvann', h: 'Æxlið fer í gegnum vegginn', x: 'Stökkbreytingar í TP53 og RB eru algengar þegar svo er komið.', b: 'Ro 669–670' },
      { n: 'Dreifing', h: 'Í eitla í mjaðmagrind', x: 'Æxlið getur líka lokað þvagleiðara. Þá þenst hann út.', b: 'Gr 466; Ro 670' },
    ],
    smatt: 'Önnur gerð vex flöt í þekjunni og sést illa. Án meðferðar fer hún í vöðvann hjá 50 til 75 af hverjum 100.',
  },
  einkenni: [
    { id: 'blod', n: 'Blóð í þvagi', p: [0, -0.9, 0.75], x: 'Um 8 af hverjum 10 byrja með það. Það er oftast sársaukalaust og kemur og fer.', kedja: ['Rauð blóðkorn lenda í þvaginu.', 'Fínar totur æxlisins rifna.', 'Æxlið vex inn í holið.'], b: 'Ro 670', r: ['blr_einkenni'] },
    { id: 'tid', n: 'Tíð og bráð þvaglát', p: [0.1, -0.55, 0.65], x: 'Um 2 af hverjum 10 finna fyrir þessu. Það líkist blöðrubólgu.', kedja: ['Blaðran kallar á tæmingu of snemma.', 'Æxlið ertir vegginn.'], r: ['blr_einkenni'] },
    { id: 'verkur', n: 'Verkur í síðu', p: [-0.7, 1.7, -0.3], x: 'Hann kemur ef þvag kemst ekki frá nýranu.', kedja: ['Þrýstingur vex í nýranu.', 'Þvagleiðarinn er stíflaður.', 'Æxlið er við opið á honum.'], b: 'Gr 466' },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Blóð í þvagi er oftast fyrsta merkið. Svo þarf að skoða blöðruna að innan.', b: 'Ro 670', r: ['blr_jama'],
    lidir: [
      { id: 'thvag', n: 'Blóð í þvagi', heil: 'Engin rauð blóðkorn.', x: 'Stundum sést blóðið með berum augum en stundum aðeins í smásjá.', b: 'Ro 670', r: ['blr_jama'], s: 0.5 },
      { id: 'speglun', n: 'Blöðruspeglun', heil: 'Slétt og bleik þekja.', x: 'Myndavél fer upp þvagrásina. Æxlið sést eins og kórall á veggnum.', b: 'Ro 669–670', s: 0.5 },
      { id: 'frumur', n: 'Frumur í þvagi', heil: 'Eðlilegar þekjufrumur.', x: 'Krabbameinsfrumur losna út í þvagið og sjást í smásjá, helst frá flötu gerðinni.', b: 'Ro 669, 671', s: 0.5 },
      { id: 'syni', n: 'Dýpt í sýni', heil: 'Vöðvinn er hreinn.', x: 'Sýnið sýnir hvort æxlið er komið í vöðvann. Það ræður mestu um meðferð og horfur.', b: 'Ro 670', s: 0.75 },
    ],
  },
  kedja: ['Krabbameinsvaldar safnast í þvagið', 'DNA í þekjunni skemmist', 'Æxli vex inn í holið', 'Það fer í vöðvann og dreifir sér'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 3 }],
  inngrip: [
    { id: 'reykleysi', n: 'Að hætta að reykja', hlekkur: 0, an: 1, med: 0, h: 'Færri krabbameinsvaldar í þvagi', x: 'Reykingafólk fær blöðrukrabbamein um fjórum sinnum oftar en þeir sem hafa aldrei reykt. Hjá þeim sem hættu er það rúmlega tvisvar sinnum oftar.', r: ['blr_reyk'] },
    { id: 'brottnam', n: 'Brottnám um þvagrás', hlekkur: 2, an: 2, med: 5, h: 'Lykkja sker æxlið burt', x: 'Tækið fer upp þvagrásina svo ekki þarf að opna kviðinn. Ný æxli koma oft síðar og því er fylgst með blöðrunni í mörg ár.', b: 'Ro 670–671' },
    { id: 'bcg', n: 'BCG í blöðruna', hlekkur: 2, an: 2, med: 6, h: 'Veikluð baktería vekur ónæmiskerfið', x: 'Hún er sett í blöðruna eftir brottnám, vikulega í sex skipti. Daufkyrningar, gleypifrumur og T-frumur ráðast þá á æxlisfrumur sem eru eftir.', b: 'Ro 670', r: ['blr_bcg'] },
  ],
  spurn: [
    { q: 'Hver er algengasta fyrsta vísbendingin?', o: ['Sársaukalaust blóð í þvagi', 'Hiti og hrollur', 'Gula', 'Bólgnir ökklar'], x: 'Blóðið kemur úr viðkvæmum totum æxlisins.', b: 'Ro 670' },
    { q: 'Af hverju valda reykingar krabbameini í blöðru?', o: ['Efni úr reyknum safnast í þvagið', 'Reykurinn fer beint í blöðruna', 'Nikótín stíflar þvagrásina', 'Þvagið verður of kalt'], x: 'Arómatísk amín fara úr blóði í þvag og liggja að þekjunni.', b: 'GG 138; Ro 280' },
    { q: 'Hvað ræður mestu um horfur?', o: ['Hve djúpt æxlið nær', 'Litur þvagsins', 'Hve oft maður pissar', 'Stærð nýrnanna'], x: 'Miklu munar hvort æxlið er komið í vöðvann.', b: 'Ro 670' },
    { q: 'Hvernig virkar BCG í blöðrunni?', o: ['Það vekur ónæmiskerfið', 'Það leysir æxlið upp með sýru', 'Það lokar æðum með hita', 'Það deyfir taugar'], x: 'Lifandi en veikluð baktería kallar ónæmisfrumur á staðinn.', b: 'Ro 670', r: ['blr_bcg'] },
  ],
  visb: ['Algengara hjá körlum og eldra fólki.', 'Reykingar eru stærsti áhættuþátturinn.', 'Æxlið líkist kóral í speglun.', 'Sársaukalaust blóð í þvagi er fyrsta merkið.'],
}
