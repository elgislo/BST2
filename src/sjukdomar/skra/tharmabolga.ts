import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#dc8c84', 'Slímhúð'], ['#c23a3e', 'Sár'], ['#a8e87a', 'Baktería'], ['#7f8cf0', 'T-fruma'], ['#ffb03a', 'Bólguboð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 1, 14], a: [0.4, 0, 0] }
export const tharmabolga: Sjukdomur = {
  id: 'tharmabolga', n: 'Crohns og sáraristilbólga', flokkur: 'melting', lina: 'Ónæmiskerfið bregst of hart við í þarminum', litur: '#dc8c84', leit: 'IBD bólgusjúkdómur þarmar ristill colitis ulcerosa svæðisgarnabólga niðurgangur blóð',
  hvar: {
    h: 'Tveir skyldir sjúkdómar', x: 'Báðir eru langvinn bólga í meltingarvegi. Þeir leggjast á ólíka staði. Smelltu á stað.', b: 'Ro 587, 589, 590; 483',
    stadir: [
      { id: 'dausgorn', n: 'Dausgörn', p: [-0.7, 0.2, 0.7], hl: -90, lif: ['dausgorn'], d: 10, m: 'Crohns, oftast hér', an: { h: 'Tekur upp næringu', x: 'Síðasti hluti smáþarma tekur meðal annars upp B12 og gallsölt.', b: '471; Ro 590' }, med: { h: 'Blettir með heilu á milli', x: 'Crohns getur lagst á allan meltingarveginn. Algengast er að hann byrji þar sem smáþarmar og ristill mætast.', b: 'Ro 589' } },
      { id: 'ristill', n: 'Ristill', p: [0.95, 0.9, 0.6], hl: 90, lif: ['fallristill'], d: 10, m: 'Sáraristilbólga', med: { h: 'Samfelld bólga', x: 'Hún byrjar í endaþarmi og breiðist upp eftir ristlinum. Hún fer ekki í smáþarmana.', b: 'Ro 590' } },
      { id: 'lidir', n: 'Liðir', p: [0.82, -4.5, 0.2], hl: 90, sv: 'blettur', d: 9, m: 'Liðverkir', med: { h: 'Bólga utan þarmanna', x: 'Báðum sjúkdómum geta fylgt liðbólga, augnbólga og breytingar í húð.', b: 'Ro 590' } },
    ],
  },
  bilun: {
    sena: 'Tharmaveggir', horn: HORN, lykill: LYKILL,
    heil: { h: 'Bakteríur halda sig í holinu', x: 'Þekjan er þétt og ónæmiskerfið lætur þær í friði.', b: 'Ro 588, 589' },
    sjuk: { h: 'Bólgan nær misdjúpt', x: 'Sáraristilbólga er í slímhúðinni og rétt undir henni. Crohns fer í gegnum allan vegginn.', b: 'Ro 587, 589, 591; 483' },
  },
  framvinda: {
    sena: 'Tharmaveggir', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þétt þekja', x: 'Gífurlegt magn af bakteríum býr í þarminum án þess að valda bólgu.', b: 'Ro 588, 589' },
      { n: 'Leki', h: 'Bakteríur komast inn', x: 'Erfðir, bakteríur og veik þekja virðast leggjast á eitt. Orsökin er ekki fullþekkt.', b: 'Ro 588, 589' },
      { n: 'Bólga', h: 'TNF heldur hringnum gangandi', x: 'T-frumur losa boðefni sem gera þekjuna enn lekari. Þá komast fleiri bakteríur inn.', b: 'Ro 588, 589' },
      { n: 'Sár', h: 'Grunn eða djúp', x: 'Í sáraristilbólgu eru sárin breið og grunn. Í Crohns eru þau djúp eins og eftir hníf.', b: 'Ro 587, 589, 590' },
      { n: 'Fylgikvillar', h: 'Þrengsli, göng og blæðing', x: 'Í Crohns þykknar veggurinn, holið þrengist og göng geta myndast á milli þarma. Í sáraristilbólgu getur ristillinn lamast og þanist út.', b: 'Ro 589, 590, 591' },
    ],
    smatt: 'Báðir sjúkdómar koma í köstum með hléum á milli. Hjá allt að 10% er ekki hægt að greina á milli þeirra. Langvinn bólga í ristli eykur hættu á krabbameini.',
  },
  einkenni: [
    { id: 'nidur', n: 'Niðurgangur', p: [-0.1, 0.4, 0.8], x: 'Oft með verkjum og hita í köstum.', kedja: ['Slímhúðin tekur verr við.', 'Hún er bólgin og særð.', 'Ónæmiskerfið bregst við bakteríum.'], b: 'Ro 590, 591' },
    { id: 'blod', n: 'Blóð og slím í hægðum', p: [0.3, -0.7, 0.3], x: 'Dæmigert fyrir sáraristilbólgu.', kedja: ['Það blæðir úr opnum sárum.', 'Yfirborð slímhúðarinnar hefur losnað.'], b: 'Ro 591; 483' },
    { id: 'verkur', n: 'Verkur neðst til hægri', p: [-0.7, 0.1, 0.8], x: 'Getur líkst botnlangabólgu.', kedja: ['Síðasti hluti smáþarma er bólginn.', 'Crohns byrjar oft þar.'], b: 'Ro 589, 590' },
    { id: 'throng', n: 'Krampar eftir mat', p: [0.2, 1, 0.8], x: 'Matur kemst illa í gegn.', kedja: ['Holið er orðið þröngt.', 'Veggurinn er þykkur af bólgu og örvef.'], b: 'Ro 589, 590' },
    { id: 'threyta', n: 'Þreyta og fölvi', p: [0.25, 6.8, 0.7], x: 'Blóðleysi er algengur fylgifiskur.', kedja: ['Of lítið er af járni eða B12.', 'Það tapast með blóði eða nýtist ekki úr mat.'], b: 'Ro 590' },
  ],
  maeling: {
    h: 'Hvernig þekkjast þeir í sundur?', x: 'Speglun og vefjasýni sýna muninn.', b: 'Ro 587',
    lidir: [
      { id: 'dreif', n: 'Dreifing', heil: 'Slímhúðin er jöfn.', x: 'Sáraristilbólga er samfelld frá endaþarmi. Crohns er í blettum með heilum vef á milli.', b: 'Ro 587, 589, 590', s: 0.75 },
      { id: 'dypt', n: 'Dýpt', heil: 'Öll lögin eru heil.', x: 'Í Crohns nær bólgan í gegnum allan vegginn. Í sáraristilbólgu nær hún sjaldan niður í vöðva.', b: 'Ro 587, 591', s: 0.75 },
      { id: 'granulom', n: 'Hnúðar', heil: 'Engir hnúðar í vefjasýni.', x: 'Þyrpingar stórfrumna sjást í um 35% tilfella í Crohns en ekki í sáraristilbólgu.', b: 'Ro 587, 590, 591', s: 1 },
      { id: 'reykur', n: 'Reykingar', heil: 'Þekjan er þétt.', x: 'Þær auka hættu á Crohns en minnka hana á sáraristilbólgu. Ekki er vitað af hverju.', b: 'Ro 589', s: 0.5 },
    ],
  },
  kedja: ['Bakteríur leka í gegnum þekjuna', 'Ónæmisfrumur bregðast of hart við', 'TNF magnar bólguna', 'Sár, blæðing og ör'],
  lyf: [{ id: 'sulfasalasin', skref: 'Ristillinn', hlekkur: 1 }, { id: 'prednisolon', skref: 'Viðtakinn', hlekkur: 1 }, { id: 'adalimumab', skref: 'TNF', hlekkur: 2 }, { id: 'tofasitinib', skref: 'Boðið', hlekkur: 1 }],
  spurn: [
    { q: 'Hvor sjúkdómurinn nær í gegnum allan þarmavegginn?', o: ['Crohns', 'Sáraristilbólga', 'Hvorugur', 'Báðir alltaf'], x: 'Þess vegna geta þrengsli og göng myndast.', b: 'Ro 587, 589; 483' },
    { q: 'Hvar byrjar sáraristilbólga?', o: ['Í endaþarmi', 'Í maga', 'Í skeifugörn', 'Í munni'], x: 'Hún breiðist samfellt upp eftir ristlinum.', b: 'Ro 590' },
    { q: 'Hvernig dreifist Crohns?', o: ['Í blettum með heilum vef á milli', 'Alltaf í öllum ristlinum', 'Aðeins í endaþarmi', 'Aðeins í lifur'], x: 'Algengastur er hann þar sem smáþarmar og ristill mætast.', b: 'Ro 589' },
    { q: 'Hvaða boðefni gerir þekjuna lekari og magnar bólguna?', o: ['TNF', 'Insúlín', 'Gastrín', 'Melatónín'], x: 'Lyf sem binda það slá á bólguna hjá mörgum.', b: 'Ro 588, 589' },
  ],
  visb: ['Tvítug manneskja hefur lést og er alltaf þreytt.', 'Niðurgangur kemur í köstum með verkjum og hita.', 'Stundum er blóð í hægðunum og hnén bólgna.', 'Speglun sýnir sár í þarminum. Vefjasýni sýnir langvinna bólgu.'],
}
