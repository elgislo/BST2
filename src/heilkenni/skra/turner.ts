import type { Heilkenni } from '../gerd'

export const turner: Heilkenni = {
  id: 'turner', n: 'Turner', lina: 'Einn X-litningur í stað tveggja', litur: '#ff8ac0', leit: 'turner turners heilkenni 45x x-litningur eggjastokkar lágvaxin',
  skref: [
    {
      t: 'Litningarnir', h: 'Einn X í stað tveggja', x: 'Flestar konur eru með tvo X-litninga. Í Turner vantar annan þeirra, allan eða hluta af honum. Um 1 af hverjum 2.000 til 2.500 stúlkum fæðist með það.', b: 'Ro 240', r: ['turn_best'], vissa: 'stadfest', sena: 'Litningarnir',
      kostir: [
        { n: 'Annan X vantar', x: 'Þannig er það hjá 40 til 50 af hverjum 100. Litningarnir eru 45 í stað 46.', r: ['turn_leid'] },
        { n: 'Blandaðar frumur', x: 'Sumar frumur eru með einn X og aðrar með tvo. Einkennin eru þá oft færri.', b: 'Ro 240' },
        { n: 'Bút vantar', x: 'Báðir X eru til staðar en stutta arminn vantar á annan þeirra.', b: 'Ro 240' },
      ],
    },
    {
      t: 'Slökkt á X', h: 'Af hverju skiptir hinn X máli?', x: 'Í frumum með tvo X er slökkt á flestum genum annars þeirra. Sum sleppa þó og eru virk á báðum.', b: 'Ro 239', vissa: 'stadfest', sena: 'Slokkt',
      lykill: [['#ffe066', 'Virkt gen'], ['#a884d8', 'RNA sem slekkur']],
      kostir: [
        { n: 'Tveir X', x: 'SHOX er eitt þeirra gena sem sleppa. Þess vegna eru tvö virk eintök af því.', b: 'Ro 239, 240' },
        { n: 'Einn X', x: 'Nú er aðeins eitt eintak af SHOX og hæðin verður minni. Önnur gen skipta líka máli en þau eru ekki öll þekkt.', b: 'Ro 240, 241' },
      ],
      smatt: 'Genin á myndinni eru miklu færri en í raun.',
    },
    {
      t: 'Eggin', h: 'Eggin hverfa snemma', x: 'Eggjastokkarnir byrja að þroskast á venjulegan hátt. Án annars X eyðast eggin mun hraðar.', b: 'Ro 240', vissa: 'stadfest', sena: 'Eggin', sledi: 'Aldur',
      kostir: [
        { n: 'Á fósturskeiði', x: 'Eggin skipta milljónum. Munurinn er lítill í byrjun.', b: 'Ro 240' },
        { n: 'Um 2 ára', x: 'Hjá mörgum með Turner eru eggin þá búin og bandvefur kominn í staðinn.', b: 'Ro 240' },
        { n: 'Við kynþroska', x: 'Eggjastokkar með tvo X eiga enn um 400.000 egg. Sumar með Turner eiga líka einhver eftir.', b: 'Ro 240', r: ['turn_best'] },
      ],
      smatt: 'Kynþroski byrjar af sjálfu sér hjá um 14% með einn X og allt að þriðjungi með blandaðar frumur.',
    },
    {
      t: 'Hormónin', h: 'Boðin fá ekkert svar', x: 'Heiladingull biður eggjastokkana um estrógen. Þegar lítið kemur til baka hækkar hann róminn.', b: 'Gu 991, 997', r: ['turn_best'], vissa: 'stadfest', sena: 'Hormonin',
      kostir: [
        { n: 'Virkir eggjastokkar', x: 'Estrógen heldur aftur af heiladinglinum. Hringurinn er í jafnvægi.', b: 'Gu 991, 997' },
        { n: 'Turner', x: 'Lítið estrógen myndast og FSH hækkar. Kynþroskinn byrjar þá oft ekki sjálfur.', b: 'Ro 240', r: ['turn_best'] },
        { n: 'Með estrógeni', x: 'Estrógen er gefið í litlum skrefum á 2 til 3 árum. Brjóst og leg þroskast og beinin styrkjast.', r: ['turn_best'] },
      ],
    },
    {
      t: 'Hæðin', h: 'Nokkrir sentimetrar í viðbót', x: 'Bein lengjast í vaxtarlínum við endana. Nær allar með Turner verða lágvaxnar þótt líkaminn búi til vaxtarhormón.', b: '119, 122', r: ['turn_best'], vissa: 'stadfest', sena: 'Haedin',
      kostir: [
        { n: 'Án meðferðar', x: 'Beinin lengjast hægar því það vantar eintak af SHOX.', b: 'Ro 240', r: ['turn_best'] },
        { n: 'Með vaxtarhormóni', x: 'Aukalegt vaxtarhormón í æsku bætti 5 til 8 sentimetrum við fullorðinshæð í rannsóknum.', r: ['turn_best'] },
      ],
      smatt: 'Beinið lengist um sama hlutfall á myndinni. Hæð foreldra og aldur við upphaf meðferðar skipta líka máli.',
    },
    {
      t: 'Hjartað', h: 'Loka með tveimur blöðkum', x: 'Ósæðarlokan er milli hjartans og ósæðar. Hún er oftast úr þremur blöðkum en stundum aðeins tveimur í Turner.', b: '356; Ro 240', r: ['turn_yfirlit'], vissa: 'stadfest', sena: 'Hjartad',
      kostir: [
        { n: 'Þrjár blöðkur', x: 'Lokan opnast vel og lokast þétt í hverju slagi.', b: '356' },
        { n: 'Tvær blöðkur', x: 'Þannig er lokan hjá allt að 30%. Tvær blöðkur hafa vaxið saman og hún getur orðið þröng eða lekið.', r: ['turn_yfirlit'] },
        { n: 'Þröng ósæð', x: 'Stundum er ósæðin þröng á einum stað. Þrýstingur verður hár ofan við og lægri neðan við.', b: 'Ro 240; Gu 224, 269; Gr 217' },
      ],
      smatt: 'Ósæðin getur víkkað og rifnað. Þess vegna er fylgst með henni alla ævi.',
    },
    {
      t: 'Hvar', h: 'Fleiri staðir', x: 'Fáar eru með allt þetta. Smelltu á stað.', b: 'Ro 240', r: ['turn_best'], vissa: 'stadfest',
      stadir: [
        { id: 'heili', n: 'Heili', p: [0.25, 7.35, 0.5], hl: 90, lif: ['heili'], d: 7, m: 'Styrkur í máli', med: { h: 'Styrkur í máli', x: 'Greind er oftast dæmigerð. Mál er oft styrkur en rúmskynjun og stærðfræði geta verið erfiðari.', b: 'Ro 240', r: ['turn_best'] } },
        { id: 'eyru', n: 'Eyru', p: [-0.68, 6.75, 0.05], hl: -90, sv: 'blettur', d: 7, m: 'Heyrn dofnar fyrr', med: { h: 'Heyrn dofnar fyrr', x: 'Eyrnabólgur eru algengar og heyrnin getur minnkað með aldri.', r: ['turn_best'] } },
        { id: 'hals', n: 'Háls', p: [-0.42, 5.55, 0.1], hl: -90, sv: 'blettur', d: 7, m: 'Vökvi á fósturskeiði', med: { h: 'Vökvi á fósturskeiði', x: 'Sogæðar geta þanist út í hálsinum fyrir fæðingu. Þá verður hálsinn stundum breiður með húðfellingum.', b: 'Ro 240' } },
        { id: 'skjald', n: 'Skjaldkirtill', p: [0.12, 5.45, 0.42], hl: 90, lif: ['skjaldkirtill'], d: 7, m: 'Vinnur stundum of lítið', med: { h: 'Vinnur stundum of lítið', x: 'Ónæmiskerfið ræðst á hann hjá sumum. Þá hægist á efnaskiptum.', b: 'Ro 240', r: ['turn_best'] } },
        { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 95, lif: ['nyru'], d: 9, m: 'Stundum samvaxin', med: { h: 'Stundum samvaxin', x: 'Nýrun geta vaxið saman að neðan eins og skeifa. Þau geta samt unnið vel.', b: 'Ro 240', r: ['turn_best'] } },
      ],
    },
  ],
  breytt: [
    { n: 'Greiningin', adur: 'Turner sést alltaf við fæðingu.', nu: 'Mörg einkenni eru væg. Miðgildi aldurs við greiningu er um 15 ár og allt að 38% greinast á fullorðinsárum.', vissa: 'liklegt', r: ['turn_yfirlit', 'turn_best'] },
    { n: 'Greindin', adur: 'Turner fylgir þroskahömlun.', nu: 'Greind er oftast dæmigerð. Um 10% eru með þroskahömlun, oftast þegar X-litningurinn myndar lítinn hring.', vissa: 'liklegt', b: 'Ro 240', r: ['turn_best'] },
    { n: 'Meðganga', adur: 'Konur með Turner geta aldrei gengið með barn.', nu: 'Um 4 til 7% verða þunguð án aðstoðar og fleiri með gjafaeggi. Meðganga reynir á ósæðina og því þarf að skoða hjartað fyrst.', vissa: 'liklegt', r: ['turn_medganga'] },
    { n: 'Lífsgæðin', adur: 'Lágur vöxtur gerir lífið verra.', nu: 'Í lítilli rannsókn á ungum konum voru lífsgæðin svipuð og hjá öðrum og tengdust ekki hæð.', vissa: 'ovist', r: ['turn_lif'] },
  ],
  spurn: [
    { q: 'Hvaða litningagerð er algengust í Turner?', o: ['45,X', '47,XXY', '46,XX', '47,XX,+21'], x: 'Annan X-litninginn vantar alveg hjá 40 til 50%.', r: ['turn_leid'] },
    { q: 'Af hverju veldur eitt eintak af SHOX minni hæð, þótt slökkt sé á öðrum X hjá flestum konum?', o: ['SHOX sleppur og er virkt á báðum X', 'SHOX er á litningi 21', 'SHOX er aðeins á Y', 'SHOX er virkt í einni frumu af tíu'], x: 'Tvö virk eintök eru því venjulegi skammturinn.', b: 'Ro 240' },
    { q: 'Hvað verður um eggin í Turner?', o: ['Þau eyðast mun hraðar en venjulega', 'Þau myndast aldrei', 'Þau verða of mörg', 'Þau myndast fyrst við kynþroska'], x: 'Eggjastokkarnir byrja að þroskast á venjulegan hátt.', b: 'Ro 240' },
    { q: 'Hvernig er FSH þegar eggjastokkarnir gefa lítið estrógen?', o: ['Hátt', 'Lágt', 'Ekkert', 'Óbreytt'], x: 'Hemillinn á heiladinglinum er þá farinn.', b: 'Gu 991, 997', r: ['turn_best'] },
    { q: 'Hvaða breyting á hjartanu er algengust í Turner?', o: ['Ósæðarloka með tveimur blöðkum', 'Engin gáttaskil', 'Hjartað er hægra megin', 'Þríblöðkulokan vantar'], x: 'Hún finnst hjá allt að 30%.', r: ['turn_yfirlit'] },
    { q: 'Hvar er blóðþrýstingur hár þegar ósæðin er þröng á einum stað?', o: ['Ofan við þrenginguna', 'Neðan við þrenginguna', 'Aðeins í bláæðum', 'Aðeins í lungum'], x: 'Hann er þá hærri í handleggjum en fótleggjum.', b: 'Gu 224, 269' },
  ],
}
