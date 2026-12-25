import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff7a5a', 'Ofvirkt hreyfisvæði'], ['#8fd0ff', 'Hreyfiboð niður mænu'], ['#8fe0b0', 'Bremsuboð, GABA'], ['#ffb347', 'Hiti og ofkeyrt driftaugakerfi']]
export const stjarfi: Roskun = {
  id: 'stjarfi', n: 'Stjarfi', flokkur: 'vitund', lina: 'Líkaminn frýs þótt manneskjan heyri oft allt sem sagt er', litur: '#8fc8e8', leit: 'katatónía catatonia stjarfaröskun stjarfageðklofi stirðnar hreyfir sig ekki talar ekki vaxmýkt', hjalp: 'bradagedi', tenglar: [['Geðhvörf', '#/raskanir/gedhvorf'], ['Geðklofi', '#/raskanir/gedklofi'], ['Óráð', '#/raskanir/orad']],
  hvar: {
    h: 'Hreyfingin stöðvast á leiðinni út', x: 'Vöðvarnir eru í lagi. Það er kerfið sem ræsir hreyfingu og stöðvar hana sem festist. Smelltu á stað.', r: ['rask_stj_heili', 'rask_stj_leid'],
    stadir: [
      stad('hreyfibork', 'Undirbúningur hreyfinga á yfirsnúningi', { h: 'Undirbýr hreyfingu', x: 'Svæði framan við hreyfibörkinn velja og tímasetja hreyfingar.', r: ['rask_stj_heili'] }, { h: 'Meira blóðflæði en hjá öðrum', x: 'Myndgreining á fólki með geðklofa í stjarfa sýndi aukna virkni þarna.', r: ['rask_stj_heili'], vissa: 'liklegt' }),
      stad('djupkjarnar', 'Hringrásin sem ræsir og stöðvar', { h: 'Kveikir og slekkur', x: 'Djúpkjarnar hjálpa heilaberkinum að hleypa hreyfingum af stað.', b: 'Me 167' }, { h: 'Festist í annarri stöðunni', x: 'Fólk kemst ekki af stað eða getur ekki hætt. Hvort bremsan er of sterk eða of veik er óljóst.', r: ['rask_stj_heili'], vissa: 'ovist' }),
      stad('framheili', 'Bremsuboðin', { h: 'GABA heldur aftur af taugafrumum', x: 'Róandi lyf af flokki benzódíazepína magna áhrif GABA.', b: 'Me 257, 258' }, { h: 'Færri GABA-viðtakar', x: 'Lítil rannsókn fann færri GABA-A-viðtaka í vinstri hreyfi- og skynberki.', r: ['rask_stj_heili', 'rask_stj_leid'], vissa: 'ovist' }, undefined, -40),
      stad('hjarta', 'Driftaugakerfið', { h: 'Slær eftir þörfum', x: 'Driftaugakerfið stillir hjartslátt og blóðþrýsting.', b: 'Gu 736' }, { h: 'Hiti og hraður púls eru hættumerki', x: 'Í illkynja stjarfa hækka hiti, púls og blóðþrýstingur. Það er sjaldgæft en lífshættulegt.', r: ['rask_stj_leid'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Frosinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hugsun verður að hreyfingu', x: 'Boðin fara óhindrað niður mænuna.', b: 'Me 167' },
    sjuk: { h: 'Höndin helst þar sem hún er sett', x: 'Ef einhver lyftir hendinni hangir hún þar. Það er eitt af einkennum stjarfa.', r: ['rask_stj_heili', 'rask_stj_leid'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Frosinn', horn: HORN, lykill: LYKILL, heiti: 'Ólíkar birtingarmyndir',
    stig: [
      { n: 'Án stjarfa', h: 'Hreyfir sig að vild', x: 'Bremsa og ræsing vinna saman.', b: 'Me 167' },
      { n: 'Stjarfi', h: 'Þögn og kyrrstaða', x: 'Fólk hættir að tala, borða og hreyfa sig. Stellingar haldast lengi.', r: ['rask_stj_leid'], vissa: 'stadfest' },
      { n: 'Æsingur', h: 'Sama röskun, öfug mynd', x: 'Sumir geta ekki hætt. Þeir endurtaka orð eða hreyfingar aftur og aftur.', r: ['rask_stj_leid'], vissa: 'stadfest' },
      { n: 'Illkynja stjarfi', h: 'Lífshætta', x: 'Hár hiti, hraður púls og hár blóðþrýstingur. Þarf bráðaþjónustu strax.', r: ['rask_stj_leid'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Getur losnað fljótt', x: 'Einn skammtur af benzódíazepíni í æð dró úr einkennum hjá flestum í lítilli rannsókn.', r: ['rask_stj_bdz', 'rask_stj_leid'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Fólk í stjarfa skilur oft það sem sagt er. Talaðu við það eins og það heyri.',
  },
  einkenni: [
    { id: 'thogn', n: 'Þögn', p: pt('munnur'), x: 'Svarar ekki þótt manneskjan geti heyrt og skilið.', kedja: ['Boðin um að tala komast ekki af stað.', 'Ræsing hreyfinga er föst.'], r: ['rask_stj_leid'] },
    { id: 'vax', n: 'Vaxmýkt', p: pt('hond'), x: 'Útlimur veitir mjúka mótstöðu og helst í þeirri stellingu sem hann er settur í.', kedja: ['Stellingin losnar ekki af sjálfu sér.', 'Hringrás barkar og djúpkjarna festist.'], r: ['rask_stj_heili'] },
    { id: 'berg', n: 'Bergmál', p: pt('andlit'), x: 'Endurtekur orð eða hreyfingar annarra.', kedja: ['Það sem aðrir gera stýrir hreyfingunni.', 'Eigin hemlun nær ekki að stöðva hana.'], r: ['rask_stj_leid', 'rask_stj_heili'] },
    { id: 'naering', n: 'Hættir að borða', p: pt('magi'), x: 'Þurrkur, legusár og blóðtappi geta fylgt langri kyrrstöðu.', kedja: ['Líkaminn er kyrr dögum saman.', 'Þess vegna er fylgst með vökva, næringu og húð.'], r: ['rask_stj_leid'] },
  ],
  maeling: {
    h: 'Hvernig sést stjarfi?', x: 'Skoðun og staðlaður listi einkenna. Alltaf er leitað að líkamlegri orsök.', r: ['rask_stj_leid'],
    lidir: [
      { id: 'skodun', n: 'Skoðun', heil: 'Svarar og hreyfir sig.', x: 'Horft er á stellingar, tal og viðbrögð. Hönd er lyft til að prófa vaxmýkt.', r: ['rask_stj_leid'], s: 0.25 },
      { id: 'likami', n: 'Líkamleg orsök', heil: 'Ekkert finnst.', x: 'Hjá meira en helmingi þeirra sem fá stjarfa á bráðadeildum tengist hann öðrum veikindum, til dæmis heilabólgu.', r: ['rask_stj_leid'], s: 0.25 },
      { id: 'prof', n: 'Lyfjapróf', heil: 'Á ekki við.', x: 'Ef einkenni dofna eftir einn skammt af lórazepami styður það greininguna.', r: ['rask_stj_leid', 'rask_stj_bdz'], s: 1 },
    ],
  },
  kedja: ['Geðröskun, veikindi eða lyf', 'Hringrás hreyfinga festist', 'Hreyfing ræsist ekki eða stöðvast ekki', 'Kyrrstaða, þögn eða æsingur'],
  lyf: [{ id: 'diazepam', skref: 'Viðtakinn', hlekkur: 1 }],
  inngrip: [
    { id: 'benso', n: 'Benzódíazepín', hlekkur: 1, an: 1, med: 4, h: 'Fyrsta meðferð', x: 'Þau magna bremsuboð GABA. Lórazepam er mest notað og díazepam virtist virka álíka í lítilli rannsókn.', b: 'Me 257, 258', r: ['rask_stj_leid', 'rask_stj_bdz'], vissa: 'stadfest' },
    { id: 'raf', n: 'Raflækningar', hlekkur: 1, an: 3, med: 4, h: 'Þegar lyf duga ekki', x: 'Notaðar í svæfingu, líka við illkynja stjarfa. Einkennin minnkuðu mikið en rannsóknirnar eru veikar.', r: ['rask_stj_heili', 'rask_stj_leid'], vissa: 'liklegt' },
    { id: 'orsok', n: 'Orsökin og umönnun', hlekkur: 0, an: 1, med: 4, h: 'Vökvi, næring og eftirlit', x: 'Undirliggjandi veikindi eru meðhöndluð og fylgst með blóðtöppum og legusárum.', r: ['rask_stj_leid'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Aðeins geðklofi', adur: 'Stjarfi er undirgerð geðklofa.', nu: 'Hann getur fylgt þunglyndi, geðhvörfum, einhverfu, heilabólgu og lyfjum.', vissa: 'stadfest', r: ['rask_stj_leid', 'rask_stj_heili'] },
    { n: 'Horfinn', adur: 'Stjarfi tilheyrir gömlum tíma.', nu: 'Um 9% fólks í rannsóknum á sjúkrastofnunum voru með stjarfa. Tíðnin hefur ekki minnkað með árunum.', vissa: 'liklegt', r: ['rask_stj_algengi'] },
  ],
  spurn: [
    { q: 'Hvað er vaxmýkt?', o: ['Útlimur helst í þeirri stellingu sem hann er settur í', 'Vöðvar verða máttlausir', 'Húðin mýkist', 'Liðir bólgna'], x: 'Stellingin getur haldist lengi.', r: ['rask_stj_heili'] },
    { q: 'Hvernig virka benzódíazepín í stjarfa?', o: ['Þau magna áhrif GABA', 'Þau loka á dópamín', 'Þau auka adrenalín', 'Þau stöðva hjartað'], x: 'Þau eru fyrsta meðferð við stjarfa.', b: 'Me 257, 258', r: ['rask_stj_leid'] },
    { q: 'Hvaða merki benda á illkynja stjarfa?', o: ['Hár hiti og hraður púls', 'Hægur púls og kaldar hendur', 'Kláði', 'Hárlos'], x: 'Þá er manneskjan í lífshættu og þarf bráðaþjónustu.', r: ['rask_stj_leid'] },
    { q: 'Hvernig á að tala við manneskju í stjarfa?', o: ['Eins og hún heyri og skilji', 'Alls ekki', 'Aðeins með hrópum', 'Eins og hún sé sofandi'], x: 'Sumir muna skýrt eftir því sem gerðist.', r: ['rask_stj_leid'] },
  ],
  visb: ['Manneskja með þungt þunglyndi hættir að svara.', 'Hún situr kyrr klukkustundum saman og borðar ekki.', 'Læknir lyftir hendi hennar og höndin hangir í loftinu.', 'Eftir einn skammt af lórazepami fer hún að tala.'],
}
