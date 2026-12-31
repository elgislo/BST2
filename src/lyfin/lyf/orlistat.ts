import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { munnur, SMA } from '../gogn'

const LYF = '#e8d36a', BRIS: [number, number, number] = [-0.1, 2.2, 0.5]
const DIGUR = ['botnristill', 'risristill', 'thverristill', 'fallristill']

export const orlistat: Lyfjagogn = {
  id: 'orlistat', n: 'Orlistat', efni: 'Orlistat', heiti: 'Orlistat', flokkur: 'melting', lina: 'Offita', litur: LYF, stadbundid: 'Lyfið verkar inni í þörmunum', ekkiBlod: true,
  ferd: [
    { ...munnur('Hylki með mat', 'Lyfið er tekið með máltíðum, ásamt mataræði og hreyfingu. Það verkar aðeins á fituna í matnum.'), b: '462; RD 429, 430' },
    { id: 'tharmar', n: 'Magi og smágirni', h: 'Lyfið lokar fyrir lípasana', x: 'Lípasar úr maganum og brisinu kljúfa fitu í fitusýrur svo þarmurinn geti tekið hana upp. Orlistat festist í virka setinu og hemlar þá varanlega. Um 30% fitunnar í matnum verða því ekki tekin upp.', b: 'RD 429; Gu 781', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { id: 'ristill', n: 'Ristill', h: 'Lyfið og fitan fara út með hægðum', x: 'Nær allt lyfið, um 97%, fer út með hægðunum og aðeins hverfandi lítið berst í blóðið. Fitan sem ekki var klofin fer sömu leið.', b: 'RD 429', vegur: 'ristill', fra: 'virkt', til: 'virkt', lif: DIGUR },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lípasinn klýfur fitu', x: 'Fita í mat er að mestu þríglýseríð. Lípasi úr brisinu klýfur þau í fitusýrur sem þarmurinn tekur upp. Orlistat gengur í virka setið og situr þar fast, svo ensímið klýfur enga fitu.', b: 'RD 429; Gu 792', r: ['brisbygg'], an: ['Ensímið virkar', 'Lípasinn klýfur fitu í fitusýrur og mónóglýseríð sem þarmurinn tekur upp.', 'Gu 781'], smatt: [['Þetta er sama mynd og á síðu brisensíma. Hún sýnir raunverulega byggingu lípasa úr brisi manna með hemilsefni sem líkist fitu og situr í virka setinu, ekki orlistat. Orlistat situr á sama stað.', ['brisbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'brisensim', teg: 'kyrr', skali: 0.9, y: 0, litir: ['#c08a3e', '#5a3a14', '#ecc98e'], n: ['Lípasi', [1, 1.6, 0.4], 60], inn: ['#ffffff', 'Fita'], lyf: ['Hemilsefni, ekki orlistat', -120] },
  ahrif: [
    { id: 'thyngd', n: 'Þyngd', p: KVID, hl: -80, lif: SMA, d: 9, m: 'Hófleg þyngdarlækkun', med: { h: 'Um 3% meira af þyngdinni fór', x: 'Í 11 rannsóknum með yfir 6.000 manns léttist fólk um 2,9% meira af líkamsþyngd á orlistati en á lyfleysu. Í fjögurra ára rannsókn léttist fólk um 5,8 kg á lyfinu og 3,0 kg á lyfleysu. Aðeins um helmingur hélt út á lyfinu.', b: 'RD 429', r: ['orlxendos'] } },
    { id: 'bris', n: 'Sykursýki 2', p: BRIS, hl: 90, lif: ['bris'], d: 8, m: 'Færri fengu sykursýki', med: { h: '6 af 100 í stað 9 af 100', x: 'Í fjögurra ára rannsókn á 3.305 manns með offitu fengu 6,2% sykursýki 2 á lyfinu en 9,0% á lyfleysu. Munurinn sást aðeins hjá þeim sem höfðu þegar skert sykurþol.', r: ['orlxendos'] } },
  ],
  auka: [
    { id: 'feiti', n: 'Feitar hægðir og vindgangur', p: KVID, tala: 'Algengt', h: 'Fitan fer óbreytt út', x: 'Ómelt fita getur valdið vindgangi með útferð, olíublettum, kviðverkjum og stundum því að hægðir haldast ekki. Lyfið þolist samt yfirleitt vel.', b: 'RD 429' },
    { id: 'vitamin', n: 'Minna af fituleysanlegum vítamínum', p: [0, 1.6, 0.9], kort: 'thyngd', tala: 'Getur gerst', h: 'Vítamínin fylgja fitunni', x: 'A-, D-, E- og K-vítamín leysast í fitu. Þegar fitan fer út getur þurft að bæta þeim við.', b: 'RD 429' },
    { id: 'pilla', n: 'Minni upptaka annarra lyfja', p: [0.6, 1.1, 0.9], kort: 'thyngd', tala: 'Fer eftir lyfinu', h: 'Önnur lyf geta tapast', x: 'Orlistat getur minnkað upptöku getnaðarvarnarpillunnar og síklósporíns. Það er alvarlegra fyrir síklósporín.', b: 'RD 429' },
  ],
  spurn: [
    { q: 'Hvernig verkar orlistat?', o: ['Það hemlar lípasa svo fita er ekki klofin', 'Það minnkar matarlyst í heilanum', 'Það eykur brennslu', 'Það bindur sykur í þörmunum'], x: 'Um 30% fitunnar fara út með hægðum.', b: 'RD 429' },
    { q: 'Hversu mikið af lyfinu fer í blóðið?', o: ['Nær ekkert', 'Um helmingur', 'Nær allt', 'Fer eftir fæðunni'], x: 'Um 97% fara út með hægðum.', b: 'RD 429' },
    { q: 'Af hverju getur þurft að bæta við D-vítamíni?', o: ['Það leysist í fitu sem fer út', 'Lyfið brýtur það niður', 'Nýrun skila því', 'Lifrin hættir að búa það til'], x: 'Fituleysanlegu vítamínin fylgja fitunni.', b: 'RD 429' },
  ],
}
