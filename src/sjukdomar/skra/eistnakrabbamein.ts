import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#efe2da', 'Eista'], ['#eab49a', 'Sáðpíplur'], ['#e88a7a', 'Eistnalyppa'], ['#a878c0', 'Krabbamein'], ['#7aa06c', 'Eitill']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const eistnakrabbamein: Sjukdomur = {
  id: 'eistnakrabbamein', n: 'Eistnakrabbamein', flokkur: 'krabbi', lina: 'Algengast hjá ungum körlum og læknast oftast', litur: '#9a7ac0', leit: 'testicular cancer seminoma nonseminoma krabbamein í eistum hnútur í eista pungur hcg afp cisplatín launeista',
  hvar: {
    h: 'Í eistanu', x: 'Eitlarnir sem taka við eru ekki í náranum heldur uppi við ósæðina. Smelltu á stað.', b: 'Ro 662',
    stadir: [
      { id: 'eista', n: 'Eista', p: [0.02, -1.4, 0.55], hl: 90, sv: 'blettur', d: 9, m: 'Harður hnútur', an: { h: 'Sáðfrumur verða til', x: 'Það gerist í löngum og mjóum sáðpíplum. Þar er 2–3 °C kaldara en inni í líkamanum.', b: '537' }, med: { h: 'Kímfrumur fjölga sér', x: 'Um 95% æxlanna koma úr þeim.', b: 'Ro 659; 558' } },
      { id: 'eitlar', n: 'Eitlar við ósæð', p: [0.02, 1.1, -0.1], hl: -90, sv: 'blettur', d: 8, m: 'Fyrsti viðkomustaður', med: { h: 'Langt frá eistanu', x: 'Eistun myndast ofar í fóstrinu og færast niður. Sogæðarnar fylgja þeim.', b: 'Ro 662; 537' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 4.0, 0.7], hl: -90, lif: ['lungu'], m: 'Dreifing með blóði', med: { h: 'Algengara í hröðu gerðunum', x: 'Þær fara líka í lifur.', b: 'Ro 662' } },
      { id: 'bak', n: 'Mjóbak', p: [0.02, 0.4, -0.3], hl: 90, sv: 'blettur', d: 8, m: 'Stundum bakverkur', med: { h: 'Stórir eitlar þrýsta á', x: 'Bakverkur er samt oftast af öðrum orsökum.', r: ['eis_bak'] } },
    ],
  },
  bilun: {
    sena: 'Eistad', horn: HORN, lykill: LYKILL,
    heil: { h: 'Reglulegar sáðpíplur', x: 'Sáðfrumurnar þroskast frá veggnum og inn að miðju.', b: '537' },
    sjuk: { h: 'Þéttur hnútur', x: 'Afbrigðilegar kímfrumur fylla píplurnar og vaxa út úr þeim.', b: 'Ro 659–660' },
  },
  framvinda: {
    sena: 'Eistad', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Kímfrumur verða að sáðfrumum', x: 'Hver sáðpípla er með þykkan vegg af frumum á ólíku þroskastigi.', b: '537' },
      { n: 'Byrjun', h: 'Frumur sem þroskast ekki', x: 'Þær sitja við vegg píplunnar. Launeista þrefaldar til fimmfaldar hættuna.', b: 'Ro 659', r: ['florou23'] },
      { n: 'Hnútur', h: 'Hnúturinn finnst', x: 'Hann er oftast sársaukalaus. Þá er meinið aðeins í eistanu hjá 70–75%.', b: 'Ro 662', r: ['eis_jama'] },
      { n: 'Eitlar', h: 'Upp að ósæð', x: 'Um 20% eru með mein í eitlum aftan við kviðarholið þegar það greinist.', b: 'Ro 662', r: ['eis_jama'] },
      { n: 'Lungu', h: 'Út með blóðinu', x: 'Flestir læknast samt með lyfjum.', b: 'Ro 662–663', r: ['eis_jama'] },
    ],
    smatt: 'Um helmingur er seminoma, sem vex hægt og er lengi í eistanu. Hinar gerðirnar dreifa sér fyrr. Fimm ára lifun er 99% ef meinið er aðeins í eistanu og 85% ef það er komið víða.',
  },
  einkenni: [
    { id: 'hnutur', n: 'Hnútur í eista', p: [0.02, -1.4, 0.55], x: 'Harður og oftast sársaukalaus.', kedja: ['Frumur hrannast upp.', 'Kímfrumur skipta sér stjórnlaust.'], b: '558; Ro 662' },
    { id: 'thyngsli', n: 'Þyngsli í pung', p: [0.02, -1.55, 0.5], x: 'Stundum daufur seyðingur.', kedja: ['Eistað er stærra og þyngra.', 'Hnúturinn vex inni í því.'], b: '558' },
    { id: 'bak', n: 'Bakverkur', p: [0.02, 0.6, -0.3], x: 'Bakverkur er oftast af öðrum orsökum.', kedja: ['Eitlar við ósæð hafa stækkað.', 'Frumur bárust þangað með sogæðum.'], b: 'Ro 662', r: ['eis_bak'] },
    { id: 'andnaud', n: 'Mæði', p: [-0.95, 4.0, 0.7], x: 'Aðeins þegar meinið er komið í lungu.', kedja: ['Hnútar taka pláss í lungunum.', 'Frumur bárust þangað með blóði.'], b: 'Ro 662' },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Nál er ekki stungið í hnútinn því frumur gætu dreifst með henni.', b: 'Ro 662',
    lidir: [
      { id: 'omun', n: 'Ómskoðun', heil: 'Jöfn áferð í öllu eistanu.', x: 'Sýnir hvort hnúturinn er inni í eistanu eða utan á því.', r: ['eis_jama'], s: 0.5 },
      { id: 'merki', n: 'hCG og AFP í blóði', heil: 'Mælast varla hjá körlum.', x: 'Sum æxli búa þessi efni til. Þau lækka þegar meðferð virkar og hækka ef meinið kemur aftur.', b: 'Ro 662–663', s: 0.75 },
      { id: 'sneid', n: 'Tölvusneiðmynd', heil: 'Litlir eitlar og hrein lungu.', x: 'Tekin af kviði og brjóstholi til að sjá hvort meinið hefur dreift sér.', r: ['eis_jama'], s: 1 },
    ],
  },
  kedja: ['Kímfruma þroskast ekki', 'Hnútur vex í eistanu', 'Frumur berast í eitla við ósæð', 'Meinvörp í lungum'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 3 }],
  inngrip: [
    { id: 'adgerd', n: 'Skurðaðgerð', hlekkur: 1, an: 2, med: 5, h: 'Eistað er tekið', x: 'Það er tekið í gegnum skurð í náranum. Hitt eistað heldur oftast áfram að búa til sáðfrumur. Um 4 af 100 með góðar horfur verða ófrjóir eftir staðlaða meðferð.', r: ['eis_jama', 'eis_frjo'] },
    { id: 'cisplatin', n: 'Cisplatín', hlekkur: 3, an: 4, med: 6, h: 'Frumurnar þola ekki DNA-skemmdir', x: 'Lyfið límir DNA-þræðina saman og p53 kveikir á frumudauða. Áður lifðu innan við 10 af 100 með dreift mein, nú yfir 80. Heyrn og taugar geta skaðast og sæði er oft fryst áður.', r: ['eis_cis', 'eis_sidar', 'eis_jama', 'eis_frjo'] },
  ],
  spurn: [
    { q: 'Hvaða frumur mynda langflest eistnakrabbamein?', o: ['Kímfrumur', 'Vöðvafrumur', 'Rauð blóðkorn', 'Taugafrumur'], x: 'Það eru frumurnar sem eiga að verða sáðfrumur.', b: 'Ro 659; 558' },
    { q: 'Í hvaða eitla fer meinið fyrst?', o: ['Eitla við ósæðina', 'Eitla á hálsi', 'Eitla í handarkrika', 'Kokeitla'], x: 'Eistun mynduðust ofar í fóstrinu og sogæðarnar fylgdu þeim niður.', b: 'Ro 662; 537' },
    { q: 'Hvers vegna er ekki stungið nál í hnútinn?', o: ['Frumur gætu dreifst', 'Hnúturinn er of harður', 'Nálin sæist ekki', 'Sáðfrumur myndu frjósa'], x: 'Eistað er tekið í heilu lagi og svo skoðað.', b: 'Ro 662' },
    { q: 'Hvað eykur hættuna?', o: ['Eista sem gekk ekki niður', 'Heitur matur', 'Kvef í æsku', 'Þröngir skór'], x: 'Launeista eykur hana þrefalt til fimmfalt.', b: 'Ro 659', r: ['florou23'] },
  ],
  visb: ['Hann er 28 ára og fann þetta í sturtu.', 'Hann finnur ekkert til.', 'Læknirinn vill ekki stinga nál í hnútinn.', 'AFP og hCG eru há í blóðinu.'],
}
