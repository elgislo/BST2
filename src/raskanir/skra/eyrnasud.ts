import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#7ab8ff', 'Boð frá hárfrumum'], ['#ff9d5c', 'Virkni í heyrnarberki'], ['#ff5a7a', 'Suð og truflun']]
export const eyrnasud: Roskun = {
  id: 'eyrnasud', n: 'Eyrnasuð og hljóðóþol', flokkur: 'hugur-likami', lina: 'Heilinn hækkar í sér þegar boðin úr eyranu dofna', litur: '#7ab8ff', leit: 'eyrnasuð tinnitus suð í eyrum hljóðóþol misophonia misofónía heyrn hárfrumur', tenglar: [['Eyrað', '#/eyra'], ['Heilsukvíði', '#/raskanir/heilsukvidi']],
  hvar: {
    h: 'Hljóð sem heilinn býr til', x: 'Suðið byrjar oft í eyranu en það er heilinn sem viðheldur því. Smelltu á stað.', r: ['rask_sud_yfir'],
    stadir: [
      stad('eyra', 'Færri boð berast', { h: 'Hárfrumur nema hljóð', x: 'Hver staður í kuðungnum svarar sinni tíðni.', b: 'Gu 636, 637' }, { h: 'Hárfrumur eða taugar skemmast', x: 'Hávaði og aldur skaða eyrað. Taugin getur líka verið löskuð þótt heyrnarpróf komi vel út.', b: 'Gu 642', r: ['rask_sud_falin'], vissa: 'stadfest' }, undefined, 120),
      stad('heyrnarborkur', 'Magnar í þögn', { h: 'Kort af tíðnum', x: 'Háir og lágir tónar eiga hver sinn stað í heyrnarberki.', b: 'Gu 640' }, { h: 'Virkni án hljóðs', x: 'Frumur sem missa sín boð verða virkari og samstilltari. Það heyrist sem suð.', r: ['rask_sud_yfir'], vissa: 'liklegt' }),
      stad('mandla', 'Suðið verður hættumerki', { h: 'Metur hvort hljóð skipti máli', x: 'Flest bakgrunnshljóð hverfa úr athygli.', r: ['rask_sud_yfir'] }, { h: 'Heldur athyglinni', x: 'Kvíði og streita gera suðið meira áberandi.', r: ['rask_sud_yfir'], vissa: 'liklegt' }),
      stad('eyja', 'Hljóðóþol', { h: 'Velur það sem skiptir máli', x: 'Eyjarbörkurinn tengir hljóð við líkamlega líðan.', b: 'Me 295' }, { h: 'Svarar kjamsi mjög sterkt', x: 'Í hljóðóþoli vekja ákveðin hljóð reiði, hraðan hjartslátt og mikla virkni hér.', r: ['rask_sud_miso'], vissa: 'liklegt' }, undefined, 50),
    ],
  },
  bilun: {
    sena: 'Tonkort', horn: HORN, lykill: LYKILL,
    heil: { h: 'Öll tíðnisvið berast', x: 'Hver súla í berkinum fær boð frá sínum hárfrumum.', b: 'Gu 636, 640' },
    sjuk: { h: 'Þögn á einu sviði verður að suði', x: 'Hárfrumur fyrir háa tóna eru skemmdar. Börkurinn hækkar næmið og fer að senda boð sjálfur.', r: ['rask_sud_yfir'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Tonkort', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heil heyrn', h: 'Boð á öllum sviðum', x: 'Þögn er bara þögn.', b: 'Gu 636' },
      { n: 'Hávaði', h: 'Hárfrumur tapast', x: 'Þær vaxa ekki aftur hjá mönnum. Háu tónarnir fara oft fyrst.', b: 'Gu 642' },
      { n: 'Suðið kemur', h: 'Börkurinn hækkar í sér', x: 'Heilinn reynir að bæta upp það sem vantar. Um 14% fullorðinna hafa einhvern tíma fengið suð.', r: ['rask_sud_yfir', 'rask_sud_tidni'], vissa: 'liklegt' },
      { n: 'Athygli og streita', h: 'Suðið truflar', x: 'Flestir venjast suðinu. Hjá 1 til 2% spillir það lífsgæðum mikið.', r: ['rask_sud_yfir'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Suðið færist í bakgrunninn', x: 'Hugræn atferlismeðferð minnkar truflunina en ekki endilega styrk suðsins.', r: ['rask_sud_ham'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Ein súla stendur fyrir þúsundir frumna. Suð í öðru eyra eða í takt við púls þarf að skoða hjá lækni.',
  },
  einkenni: [
    { id: 'sud', n: 'Suð eða sónn', p: pt('eyra'), x: 'Heyrist best í þögn og á kvöldin.', kedja: ['Börkurinn sendir boð án hljóðs.', 'Boð vantar frá hluta kuðungsins.'], r: ['rask_sud_yfir'] },
    { id: 'svefn', n: 'Erfitt að sofna', p: pt('stofn'), x: 'Suðið tekur yfir þegar annað þagnar.', kedja: ['Athyglin leitar í suðið.', 'Streita heldur heilanum vakandi.'], r: ['rask_sud_yfir'] },
    { id: 'heyrn', n: 'Skert heyrn', p: pt('heyrnarborkur'), x: 'Margir hafa líka heyrnarskerðingu, stundum án þess að vita það.', kedja: ['Hárfrumur eða taugaþræðir hafa skemmst.'], r: ['rask_sud_yfir', 'rask_sud_falin'] },
    { id: 'reidi', n: 'Reiði yfir hljóðum', p: pt('eyja'), x: 'Kjams, smjatt eða andardráttur annarra verður óbærilegt í hljóðóþoli.', kedja: ['Eyjarbörkurinn svarar of sterkt.', 'Heyrnarsvæði tengjast líka hreyfisvæði munnsins meira en hjá öðrum.'], r: ['rask_sud_miso', 'rask_sud_hreyf'] },
  ],
  maeling: {
    h: 'Heyrnin er mæld', x: 'Suðið sjálft heyrir enginn annar. Spurt er hve mikið það truflar.', r: ['rask_sud_yfir'],
    lidir: [
      { id: 'heyrn', n: 'Heyrnarpróf', heil: 'Heyrir vel á öllum tíðnum.', x: 'Oft er dýfa við háa tóna, á sama sviði og suðið.', r: ['rask_sud_yfir'], s: 0.25 },
      { id: 'sidur', n: 'Annað eða bæði eyru', heil: 'Ekkert suð.', x: 'Suð í báðum eyrum er algengast. Suð öðrum megin eða í takt við púls er rannsakað frekar.', r: ['rask_sud_yfir'], s: 0.5 },
      { id: 'listi', n: 'Spurningalisti', heil: 'Truflar ekkert.', x: 'Metur áhrif á svefn, einbeitingu og líðan. Styrkur suðsins segir lítið um það.', r: ['rask_sud_yfir', 'rask_sud_ham'], s: 0.75 },
    ],
  },
  kedja: ['Hárfrumur eða taugar skemmast', 'Færri boð til heilans', 'Heyrnarbörkur hækkar næmið', 'Athygli og streita festa suðið'],
  lyf: [],
  inngrip: [
    { id: 'taeki', n: 'Heyrnartæki', hlekkur: 1, an: 2, med: 1, h: 'Fleiri boð berast heilanum', x: 'Þau hjálpa þegar heyrnin er skert því umhverfishljóð heyrast þá betur og suðið minna.', r: ['rask_sud_yfir'], vissa: 'liklegt' },
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 3, an: 3, med: 4, h: 'Suðið truflar minna', x: 'Lífsgæði bötnuðu miðað við enga meðferð. Þetta er best rannsakaða leiðin.', r: ['rask_sud_ham', 'rask_sud_yfir'], vissa: 'liklegt' },
    { id: 'miso', n: 'Meðferð við hljóðóþoli', hlekkur: 3, an: 3, med: 4, h: 'Vægari viðbrögð við hljóðum', x: 'Í fyrstu slembuðu rannsókninni dró hugræn atferlismeðferð úr einkennum hljóðóþols.', r: ['rask_sud_misoham'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Bara eyrað', adur: 'Suðið er eingöngu í eyranu.', nu: 'Skaðinn byrjar oft í eyranu en virkni í heilanum viðheldur suðinu.', vissa: 'liklegt', r: ['rask_sud_yfir'] },
    { n: 'Hljóðóþol', adur: 'Fólk með hljóðóþol er bara viðkvæmt og óþolinmótt.', nu: 'Svörunin sést í heila, hjartslætti og húð. Sameiginleg skilgreining kom árið 2022 en það er ekki enn í ICD-11.', vissa: 'liklegt', r: ['rask_sud_miso', 'rask_sud_skilgr'] },
  ],
  spurn: [
    { q: 'Hvers vegna kemur suð eftir heyrnarskaða?', o: ['Heilinn hækkar næmið þegar boð vantar', 'Vatn situr í eyranu', 'Heyrnarbeinin titra stöðugt', 'Hljóðhimnan myndar hljóð'], x: 'Þá verður virkni án hljóðs.', r: ['rask_sud_yfir'] },
    { q: 'Hvað gerir hugræn atferlismeðferð við eyrnasuði?', o: ['Minnkar truflunina', 'Þaggar suðið alveg', 'Lagar hárfrumur', 'Bætir heyrnina'], x: 'Suðið færist í bakgrunninn.', r: ['rask_sud_ham'] },
    { q: 'Hvaða svæði svarar of sterkt í hljóðóþoli?', o: ['Fremri eyjarbörkur', 'Litli heili', 'Heiladingull', 'Mænukylfa'], x: 'Hann tengir hljóð við tilfinningar.', r: ['rask_sud_miso'] },
    { q: 'Hvaða suð þarf sérstaklega að rannsaka?', o: ['Suð í öðru eyra eða í takt við púls', 'Suð sem heyrist í þögn', 'Suð í báðum eyrum', 'Suð eftir tónleika sem hverfur'], x: 'Þá getur önnur skýring legið að baki.', r: ['rask_sud_yfir'] },
  ],
  visb: ['Trommuleikari heyrir háan són þegar hann leggst á koddann.', 'Enginn annar heyrir hann.', 'Heyrnarpróf sýnir dýfu við háa tóna.', 'Sónninn versnar þegar mikið er að gera.'],
}
