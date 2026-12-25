import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#6fd06a', 'Nóróveira'], ['#5ac8ff', 'Vatn'], ['#ffd24a', 'Þétt tengi'], ['#eaa08e', 'Þekjufruma'], ['#ffffff', 'Sykur og salt']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const magakveisa: Sjukdomur = {
  id: 'magakveisa', n: 'Magakveisa', flokkur: 'syking', lina: 'Nóróveira opnar þarminn svo vatnið lekur öfuga leið', litur: '#8fcf6a', leit: 'nóróveira noro gubbupest ælupest magapest iðrakvef gastroenteritis uppköst niðurgangur ógleði ofþornun rótaveira veira',
  hvar: {
    h: 'Efst í smáþörmunum', x: 'Nóróveira er ein algengasta orsök magakveisu. Hún sýkir slímhúð smáþarmanna. Smelltu á stað.', b: 'Ro 585', r: ['nor_hlut', 'nor_totur'],
    stadir: [
      { id: 'smagirni', n: 'Smáþarmar', p: [0.1, 0.9, 0.75], hl: 90, sv: 'blettur', m: 'Vatnið lekur út', an: { h: 'Hér er vatnið tekið upp', x: 'Þarmatotur þekja vegginn og stækka yfirborðið.', b: '471' }, med: { h: 'Vatnið rennur í hina áttina', x: 'Þekjan verður lek og dælir auk þess jónum út í þarminn. Vatnið eltir.', r: ['nor_totur'] } },
      { id: 'magi', n: 'Magi', p: [0.6, 2.5, 0.8], hl: 90, lif: ['magi'], m: 'Tæmist upp', med: { h: 'Ógleði og uppköst', x: 'Uppköst koma oft skyndilega. Í fyrsta þekkta faraldrinum köstuðu 9 af hverjum 10 upp.', r: ['nor_yfir'] } },
      { id: 'heili', n: 'Uppkastastöðin', p: [0.05, 6.35, -0.15], hl: 90, lif: ['heili'], m: 'Ræsir uppköstin', med: { h: 'Boð frá þörmunum', x: 'Taugar bera boðin upp í heilastofn. Þaðan fara skipanir til magans, þindarinnar og kviðvöðvanna.', b: 'Gu 803' } },
      { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 90, lif: ['nyru'], m: 'Halda í vatnið', med: { h: 'Lítið og dökkt þvag', x: 'Þegar vatn vantar taka nýrun meira af því aftur inn í blóðið.', b: 'Gu 339, 346' } },
    ],
  },
  bilun: {
    sena: 'Totan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Vatnið fer inn í blóðið', x: 'Þetta er ein þarmatota, skorin langsum. Frumurnar eru festar saman með þéttum tengjum og æð liggur í miðjunni.', b: '471', r: ['nor_totur'] },
    sjuk: { h: 'Þekjan er lek', x: 'Færri tengi halda frumunum saman og fleiri frumur deyja. Vatn kemst út á milli þeirra.', r: ['nor_totur'] },
  },
  framvinda: {
    sena: 'Totan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þétt og há tota', x: 'Næring og vatn fara í gegnum frumurnar og inn í æðina.', b: '471' },
      { n: 'Smit', h: 'Innan við hundrað veirur duga', x: 'Þær koma af höndum, yfirborði eða mat. Þær geta líka svifið í lofti eftir uppköst.', r: ['nor_yfir', 'nor_born'] },
      { n: 'Meðganga', h: 'Hálfur til tveir sólarhringar', x: 'Veiran fjölgar sér án þess að maður finni fyrir því.', r: ['nor_born'] },
      { n: 'Veikindi', h: 'Uppköst og niðurgangur', x: 'Totan styttist og lekur. Þetta stendur oftast í hálfan til þrjá sólarhringa.', r: ['nor_born', 'nor_totur'] },
      { n: 'Bati', h: 'Nýjar frumur koma', x: 'Þetta gengur yfir af sjálfu sér. Veiran getur samt verið í hægðum í allt að þrjár vikur.', b: 'Ro 585', r: ['nor_skil'] },
    ],
    smatt: 'Ekki er fullljóst í hvaða frumum veiran fjölgar sér hjá fólki. Ofþornun er helsta hættan, einkum hjá ungbörnum og öldruðum. Blóð í hægðum á ekki við þessa mynd.',
  },
  einkenni: [
    { id: 'uppkost', n: 'Uppköst', p: [0.05, 6.02, 0.78], x: 'Þau byrja oft skyndilega.', kedja: ['Maginn og kviðvöðvarnir tæmast upp á við.', 'Uppkastastöðin í heilastofni sendir skipun.', 'Taugar í þörmunum láta vita af ertingu.', 'Veiran sýkir slímhúðina.'], b: 'Gu 803', r: ['nor_skil'] },
    { id: 'nidur', n: 'Vatnskenndur niðurgangur', p: [0.1, 0.5, 0.8], x: 'Hann er án blóðs.', kedja: ['Ristillinn nær ekki að taka við öllu vatninu.', 'Vatn og jónir leka út í smáþarmana.', 'Þéttu tengin gefa sig.', 'Veiran sýkir slímhúðina.'], r: ['nor_born', 'nor_totur'] },
    { id: 'thorsti', n: 'Þorsti og svimi', p: [0.1, 7.2, 0.7], x: 'Þetta eru merki um ofþornun.', kedja: ['Blóðrúmmálið minnkar.', 'Vatn og salt tapast með uppköstum og niðurgangi.', 'Meira fer út en kemst inn.'], b: 'GG 1336' },
    { id: 'hiti', n: 'Vægur hiti og beinverkir', p: [0.05, 6.9, 0.85], x: 'Hitinn er oftast lágur.', kedja: ['Undirstúkan stillir hitann hærra.', 'Varnarfrumur losa boðefni.', 'Ónæmiskerfið ræðst á veiruna.'], r: ['nor_born'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Sjaldnast þarf próf. Mestu skiptir hve mikill vökvi hefur tapast.', b: 'GG 1336', r: ['nor_born'],
    lidir: [
      { id: 'vokvi', n: 'Vökvatap', heil: 'Stöðug þyngd og eðlileg þvaglát.', x: 'Þyngdartap sýnir hve mikið er farið. Þvagið verður lítið og dökkt.', b: 'Gu 346', r: ['nor_born'], s: 0.75 },
      { id: 'pcr', n: 'Erfðaefni veirunnar í hægðum', heil: 'Finnst ekki.', x: 'Veiran getur fundist í hægðum í allt að þrjár vikur, þótt fólki sé batnað.', r: ['nor_skil'], s: 0.9 },
      { id: 'syni', n: 'Vefjasýni úr skeifugörn', heil: 'Háar totur og þétt þekja.', x: 'Þetta er aðeins gert í rannsóknum. Þar sáust færri tengiprótein og fleiri frumur í stýrðum dauða.', r: ['nor_totur'], s: 1 },
    ],
  },
  kedja: ['Veiran kemst í smáþarmana', 'Þekjan verður lek', 'Vatn og salt tapast', 'Ofþornun'],
  lyf: [{ id: 'ondansetron', skref: 'Uppköstin', hlekkur: 2 }, { id: 'loperamid', skref: 'Þarmurinn', hlekkur: 2 }],
  inngrip: [
    { id: 'drykkur', n: 'Vatn með sykri og salti', hlekkur: 2, an: 3, med: 5, h: 'Dyrnar fyrir sykur virka enn', x: 'Sykur og natríum fara saman um sömu flutningsprótein í þarminum og vatn eltir. Þess vegna er bæði í vökvadrykkjum úr apóteki.', b: 'Gu 55, 796; GG 1336', r: ['nor_born'] },
    { id: 'hendur', n: 'Handþvottur með sápu', hlekkur: 0, an: 1, med: 0, h: 'Veiran skolast burt', x: 'Sápa og rennandi vatn í 20 sekúndur fjarlægja veiruna. Handspritt vinnur illa á henni.', r: ['nor_born', 'nor_yfir'] },
  ],
  spurn: [
    { q: 'Af hverju kemur vatnskenndur niðurgangur?', o: ['Vatn lekur út um þekjuna og jónir fylgja', 'Maginn býr til of mikla sýru', 'Lifrin hættir að búa til gall', 'Ristillinn rofnar'], x: 'Bæði lekur á milli frumnanna og þær dæla jónum út.', r: ['nor_totur'] },
    { q: 'Hvers vegna er sykur í vökvadrykkjum?', o: ['Hann dregur natríum og vatn inn í frumurnar', 'Hann drepur veiruna', 'Hann stöðvar uppköst í heilanum', 'Hann er bara til bragðs'], x: 'Flutningspróteinið tekur sykur og natríum saman.', b: 'Gu 55, 796' },
    { q: 'Hvað er besta vörnin gegn smiti?', o: ['Handþvottur með sápu og vatni', 'Handspritt eitt og sér', 'Sýklalyf', 'Að fasta'], x: 'Handspritt fjarlægir minna af veirunni.', r: ['nor_born', 'nor_yfir'] },
    { q: 'Hve lengi standa veikindin oftast?', o: ['Hálfan til þrjá sólarhringa', 'Tvær vikur', 'Einn mánuð', 'Eina klukkustund'], x: 'Veiran getur þó verið í hægðum lengur en veikindin vara.', r: ['nor_born', 'nor_skil'] },
  ],
  visb: ['Þetta gengur yfir á fáeinum dögum.', 'Innan við hundrað veirur duga til að smita.', 'Handspritt dugar illa en sápa vel.', 'Uppköst og vatnskenndur niðurgangur vegna veiru.'],
}
