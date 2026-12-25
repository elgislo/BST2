import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#eab8a6', 'Þekja vélinda'], ['#8a2018', 'Barrett-þekja'], ['#94508c', 'Æxli'], ['#d8a860', 'Matur'], ['#7cc4ec', 'Vökvi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const velindakrabbamein: Sjukdomur = {
  id: 'velindakrabbamein', n: 'Vélindakrabbamein', flokkur: 'krabbi', iBlodi: false, lina: 'Æxlið þrengir vélindað svo matur situr fastur', litur: '#94508c', leit: 'krabbamein í vélinda esophageal cancer oesophageal barrett bakflæði kyngingarörðugleikar flöguþekjukrabbamein kirtilkrabbamein stoðnet',
  hvar: {
    h: 'Í slímhúð vélindans', x: 'Tvær gerðir eru langalgengastar og þær vaxa yfirleitt á ólíkum stöðum. Smelltu á stað.', b: 'Ro 562',
    stadir: [
      { id: 'mid', n: 'Miðhluti vélinda', p: [0.05, 4.5, 0.3], hl: 90, lif: ['velinda'], m: 'Flöguþekjukrabbamein', an: { h: 'Lagskipt flöguþekja', x: 'Hún þolir vel núning frá mat.', b: '462; Ro 560' }, med: { h: 'Algengasta gerðin í heiminum', x: 'Um helmingur vex í miðjum þriðjungi. Reykingar og áfengi auka hættuna og magna hvort annað.', b: 'Ro 562–563' } },
      { id: 'nedri', n: 'Neðsti hluti', p: [0.1, 3.3, 0.35], hl: -90, sv: 'blettur', d: 8, m: 'Kirtilkrabbamein', an: { h: 'Mætir maganum', x: 'Hringvöðvi á að halda magasýru niðri.', b: '462' }, med: { h: 'Vex oftast úr Barrett-þekju', x: 'Það er sjö sinnum algengara hjá körlum. Offita og reykingar auka hættuna.', b: 'Ro 562' } },
      { id: 'eitlar', n: 'Eitlar', p: [0.05, 4.4, 0.4], hl: -90, sv: 'blettur', d: 9, m: 'Fyrsta dreifingin', med: { h: 'Þétt net sogæða', x: 'Það liggur í slímhúðarbeðnum og ber frumur upp og niður eftir vélindanu.', b: 'Ro 563' } },
    ],
  },
  bilun: {
    sena: 'Threngslin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Bitinn fer óhindrað niður', x: 'Vöðvabylgja ýtir honum niður í maga.', b: '462' },
    sjuk: { h: 'Matur stöðvast við æxlið', x: 'Vökvi kemst enn fram hjá. Margir færa sig smám saman yfir í fljótandi fæði án þess að taka eftir því.', b: 'Ro 563' },
  },
  framvinda: {
    sena: 'Threngslin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Slétt og ljós þekja', x: 'Mörkin við rauðleita magaslímhúð eru skýr.', b: 'Ro 561' },
      { n: 'Barrett', h: 'Rauðar tungur upp frá maga', x: 'Langvinnt bakflæði getur breytt þekjunni í gerð sem líkist þarmi. Flestir með Barrett fá aldrei krabbamein.', b: 'Ro 561' },
      { n: 'Breyting', h: 'Frumurnar verða óreglulegar', x: 'Galli í geninu TP53 kemur oft snemma. Af hverjum 100 með miklar frumubreytingar fá um 6 krabbamein á ári.', b: 'Ro 562', r: ['vel_barrett'] },
      { n: 'Æxli', h: 'Holið þrengist', x: 'Þegar erfitt verður að kyngja er æxlið oftast orðið stórt og komið niður í vegginn.', b: 'Ro 563' },
      { n: 'Dreifing', h: 'Í gegnum vegginn og í eitla', x: 'Æxlið getur vaxið inn í líffæri í kring, til dæmis barka og ósæð.', b: 'Ro 563' },
    ],
    smatt: 'Myndin sýnir kirtilkrabbamein sem vex úr Barrett-þekju. Flöguþekjukrabbamein byrjar sem lítil gráhvít þykknun og þarf ekki bakflæði til.',
  },
  einkenni: [
    { id: 'kynging', n: 'Erfitt að kyngja', p: [0.05, 4.9, 0.45], x: 'Algengasta fyrsta einkennið. Fyrst stendur þurr matur í fólki, síðar mýkri matur.', kedja: ['Maturinn kemst ekki niður.', 'Holið er orðið þröngt.', 'Æxlið vex inn í það.'], b: 'Ro 563', r: ['vel_kyng'] },
    { id: 'thyngd', n: 'Þyngdartap', p: [-0.1, 0.9, 0.85], x: 'Það getur orðið mikið á stuttum tíma.', kedja: ['Líkaminn fær of litla næringu.', 'Fólk borðar minna og mýkra.', 'Matur situr fastur.', 'Æxlið hefur líka áhrif á efnaskipti.'], b: 'Ro 563' },
    { id: 'verkur', n: 'Verkur í brjósti', p: [0.1, 3.8, 0.7], x: 'Hann getur líka komið þegar fólk kyngir.', kedja: ['Æxlið vex út í vegginn.', 'Slímhúðin er sár.'], b: 'Ro 562–563' },
    { id: 'hosti', n: 'Hósti eftir máltíð', p: [0.05, 5, 0.5], x: 'Stundum fyrsta merkið.', kedja: ['Matur og vökvi fara í lungun.', 'Göng hafa myndast milli vélinda og barka.', 'Æxlið óx í gegnum vegginn.'], b: 'Ro 563' },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Meira en helmingur greinist þegar meinið er langt gengið.', r: ['vel_kyng'],
    lidir: [
      { id: 'speglun', n: 'Speglun', heil: 'Ljós og slétt slímhúð.', x: 'Myndavél er þrædd niður vélindað. Æxli, sár og Barrett-tungur sjást beint.', b: 'Ro 561–562', s: 0.75 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Lagskipt flöguþekja.', x: 'Smásjá sýnir hvort frumurnar mynda kirtla eða líkjast flöguþekju.', b: 'Ro 562–563', s: 0.5 },
      { id: 'dypt', n: 'Dýpt í vegg', heil: 'Öll lög veggjarins eru skýr.', x: 'Sé kirtilkrabbameinið aðeins í slímhúð eða slímhúðarbeð lifa um 80% í fimm ár. Yfir allan hópinn er það innan við fjórðungur.', b: 'Ro 563', s: 1 },
    ],
  },
  kedja: ['Sýra eða eiturefni erta þekjuna', 'Þekjan breytir um gerð', 'Æxli vex og þrengir holið', 'Frumur berast í eitla og líffæri'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 2 }, { id: 'pembrolizumab', skref: 'Bremsan', hlekkur: 3 }],
  inngrip: [
    { id: 'brennsla', n: 'Barrett brennt burt', hlekkur: 1, an: 2, med: 7, h: 'Ljós þekja vex aftur', x: 'Hiti úr belg með rafskautum eyðir breyttu þekjunni. Hjá fólki með frumubreytingar verður krabbamein þá sjaldgæfara.', b: 'Ro 562', r: ['vel_barrett'] },
    { id: 'geislar', n: 'Lyf, geislar og aðgerð', hlekkur: 2, an: 3, med: 5, h: 'Meinið minnkað áður en það er tekið', x: 'Í einni rannsókn lifði helmingur í um 4 ár þegar lyf og geislar komu á undan aðgerð, en 2 ár eftir aðgerð eina.', r: ['vel_cross'] },
    { id: 'net', n: 'Stoðnet', hlekkur: 2, an: 4, med: 6, h: 'Maturinn kemst aftur niður', x: 'Netið þenst út og heldur æxlinu til hliðar. Það léttir kyngingu strax en læknar ekki meinið.', r: ['vel_kyng'] },
  ],
  spurn: [
    { q: 'Af hverju tekur fólk oft seint eftir æxlinu?', o: ['Það fer ómeðvitað að borða mýkri mat', 'Vélindað hefur engar taugar', 'Æxlið sést aðeins á nóttunni', 'Það veldur alltaf hita fyrst'], x: 'Fæðan færist smám saman úr fastri í fljótandi.', b: 'Ro 563' },
    { q: 'Hvar vex kirtilkrabbamein í vélinda oftast?', o: ['Neðst, næst maganum', 'Efst í koki', 'Í miðjum þriðjungi', 'Í barkalokinu'], x: 'Það vex yfirleitt úr Barrett-þekju, sem myndast þar sem sýran nær til.', b: 'Ro 562' },
    { q: 'Hvað tvennt magnar hvort annað þegar flöguþekjukrabbamein á í hlut?', o: ['Reykingar og áfengi', 'Kaffi og te', 'Salt og sykur', 'Svefnleysi og kuldi'], x: 'Saman auka þau hættuna meira en sem nemur summu þeirra.', b: 'Ro 563' },
    { q: 'Hvað gerir stoðnet í vélinda?', o: ['Heldur holinu opnu', 'Drepur krabbameinsfrumur', 'Minnkar magasýru', 'Síar matinn'], x: 'Það léttir kyngingu en meinið er enn til staðar.', r: ['vel_kyng'] },
  ],
  visb: ['Hann hefur lést mikið á fáum mánuðum.', 'Hann hafði lengi verið með brjóstsviða.', 'Súpan rennur niður en brauðið stendur í honum.', 'Speglun sýnir æxli rétt ofan við magann.'],
}
