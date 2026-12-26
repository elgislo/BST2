import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffc23d', 'Ópíóíði'], ['#8fc8ff', 'Mótvægi heilans'], ['#ff8a5a', 'Noradrenalín']]
export const opioidafikn: Roskun = {
  id: 'opioidafikn', n: 'Ópíóíðafíkn og fráhvörf', flokkur: 'fikn', lina: 'Lóð á gormi, og gormurinn þeytist upp þegar lóðið fer', litur: '#ffc45c', leit: 'ópíóíðar ópíumfíkn heróín fentanýl oxýkódon morfín kódein parkódín oxycontin contalgin tramadól metadón suboxone búprenorfín viðhaldsmeðferð opioid use disorder withdrawal fráhvörf afeitrun', hjalp: 'fikn', tenglar: [['Ópíóíðar í vímuefnakaflanum', '#/vimuefni/opioidar'], ['Vímuefnafíkn', '#/raskanir/fikn'], ['Áfengisfráhvörf', '#/raskanir/afengisfrahvorf']],
  hvar: {
    h: 'Allt sem efnið bældi snýst við', x: 'Ópíóíðar þrengja sjáöldur, hægja á þörmum og róa heilastofninn. Í fráhvörfum gerist hið gagnstæða. Smelltu á stað.', b: 'Ko 148; GG 660',
    stadir: [
      stad('stofn', 'Noradrenalín fer af stað', { h: 'Heldur okkur vakandi', x: 'Locus coeruleus sendir noradrenalín um nær allan heilann. Ópíóíðar hægja á honum.', b: 'Me 72, 382' }, { h: 'Kveikir miklu hraðar en áður', x: 'Þegar efnið hverfur er engin bremsa eftir. Úr þessu verða sviti, hraður púls og hár blóðþrýstingur.', b: 'Me 382; GG 661; Go 238' }, undefined, 100),
      stad('auga', 'Vítt sjáaldur', { h: 'Fylgir birtunni', x: 'Sjáaldrið þrengist í birtu og víkkar í myrkri.', b: 'Gu 632' }, { h: 'Galopið', x: 'Í vímu er sjáaldrið eins og títuprjónshaus. Í fráhvörfum er það vítt og augun renna.', b: 'Ko 148, 150; Go 29' }),
      stad('tharmar', 'Krampar og niðurgangur', { h: 'Róleg hreyfing', x: 'Ópíóíðar hægja á þörmunum og valda hægðatregðu.', b: 'RD 555' }, { h: 'Hreyfingin rýkur upp', x: 'Ógleði, magakrampar og niðurgangur. Fólk getur misst mikinn vökva.', b: 'Ko 150; GG 661', r: ['rask_opi_dauda'] }),
      stad('hud', 'Gæsahúð og sviti', { h: 'Hárin liggja', x: 'Litlir vöðvar við hárin eru slakir.' }, { h: 'Hárin rísa', x: 'Hita- og kuldahrollur skiptast á með svita og gæsahúð.', b: 'Ko 148, 150; Go 29' }),
      stad('mandla', 'Vanlíðan', { h: 'Kviknar við ógn', x: 'Mandlan og svæðin við hana vakta hættu.', b: 'Me 292' }, { h: 'Kvíði og depurð', x: 'Vanlíðanin og löngunin eru oft verri en verkirnir og vara lengur.', b: 'Ko 148, 149; GG 661', vissa: 'stadfest' }, undefined, -100),
    ],
  },
  bilun: {
    sena: 'Gormurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Gormurinn hvílir', x: 'Heilinn er í jafnvægi án efnisins.', b: 'Me 382' },
    sjuk: { h: 'Lóðið er tekið af', x: 'Heilinn hafði byggt upp mótvægi. Þegar efnið hverfur stendur mótvægið eitt eftir og skýst upp fyrir jafnvægið.', b: 'Me 382; Go 238', vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Gormurinn', horn: HORN, lykill: LYKILL, heiti: 'Frá vímu að viðhaldsmeðferð',
    stig: [
      { n: 'Án efnis', h: 'Jafnvægi', x: 'Líkaminn á sína eigin ópíóíða, til dæmis endorfín.', b: 'Gu 587' },
      { n: 'Víma', h: 'Lóðið leggst á', x: 'Efnið hægir á frumum í heilastofni. Sjáaldrið þrengist og öndunin hægist.', b: 'Me 382; GG 660' },
      { n: 'Þol', h: 'Gormurinn stífnar', x: 'Frumurnar framleiða meira cAMP til að vega á móti. Nú þarf efnið til að líða eins og áður. Fólk sveiflast milli vímu og veikinda oft á dag.', b: 'Me 382; Go 238; GG 660', vissa: 'stadfest' },
      { n: 'Fráhvörf', h: 'Gormurinn þeytist upp', x: 'Þau byrja 6 til 12 tímum eftir heróín og eru verst á öðrum og þriðja degi. Verstu einkennin ganga yfir á 5 til 10 dögum.', b: 'GG 660; Ko 149, 150', vissa: 'stadfest' },
      { n: 'Mánuði síðar', h: 'Þolið er farið', x: 'Svefn og líðan geta sveiflast í allt að sex mánuði. Fyrra magn getur nú stöðvað öndun.', b: 'GG 661', r: ['rask_opi_thol'], vissa: 'stadfest' },
      { n: 'Viðhaldsmeðferð', h: 'Jafnt og létt lóð', x: 'Metadón og búprenorfín endast lengi. Sveiflurnar hverfa án vímu og fólk getur lifað venjulegu lífi.', b: 'GG 660; Me 385', r: ['rask_opi_danar'], vissa: 'stadfest' },
    ],
    smatt: 'Gormurinn er líking. Línan sýnir líðan og er ekki mæling. Í ofskömmtun hægist öndunin: hringdu í 112.',
  },
  einkenni: [
    { id: 'longun', n: 'Löngun', p: pt('eyja'), x: 'Kemur fyrst, oft löngu áður en líkaminn fer að mótmæla.', kedja: ['Heilinn hefur lært að efnið stöðvar vanlíðan.', 'Löngunin nær hámarki á öðrum og þriðja degi.'], b: 'Ko 149, 150' },
    { id: 'kvef', n: 'Geispar, nefrennsli og tár', p: pt('andlit'), x: 'Fyrstu merkin líkjast kvefi eða flensu.', kedja: ['Ósjálfráða taugakerfið losnar undan bælingu.', 'Kirtlar og slímhúð fara að seyta.'], b: 'Ko 149, 150' },
    { id: 'verkir', n: 'Verkir í beinum og vöðvum', p: pt('laeri'), x: 'Fætur kippast til og verkir eru um allan líkamann.', kedja: ['Verkjakerfið er næmara eftir langa notkun.', 'Efnið sem dempaði það er farið.'], b: 'Ko 150; Go 238' },
    { id: 'magi', n: 'Uppköst og niðurgangur', p: pt('tharmar'), x: 'Líkaminn missir vökva og salt.', kedja: ['Þarmarnir losna undan hemlinum.', 'Of mikið vökvatap reynir á hjarta og nýru.'], b: 'Ko 150', r: ['rask_opi_dauda'] },
  ],
  maeling: {
    h: 'Saga og skoðun', x: 'Fráhvörf sjást á líkamanum. Fíkn er metin í samtali um stjórn, löngun og afleiðingar.', b: 'Me 271; Ko 150',
    lidir: [
      { id: 'auga', n: 'Sjáaldrið', heil: 'Miðlungs vítt í birtu.', x: 'Þröngt bendir til efnis í blóði en vítt til fráhvarfa.', b: 'Go 29; Ko 150', s: 0.6 },
      { id: 'vok', n: 'Er vitundin skýr?', heil: 'Vakandi og áttuð.', x: 'Í ópíóíðafráhvörfum er fólk kvíðið en ekki ruglað. Rugl bendir til annars, til dæmis áfengisfráhvarfa.', b: 'Go 29', s: 0.6 },
      { id: 'tid', n: 'Hvenær síðast?', heil: 'Engin fráhvörf.', x: 'Eftir metadón byrja þau seinna, eru vægari en vara lengur.', b: 'GG 660; RD 557', s: 0.4 },
      { id: 'prof', n: 'Þvagprufa', heil: 'Ekkert finnst.', x: 'Prófið sýnir nýlega notkun. Sum efni, til dæmis fentanýl, þarf að leita að sérstaklega.', r: ['rask_opi_yfir'], s: 0.2 },
    ],
  },
  kedja: ['Efnið bælir heilastofn', 'Heilinn byggir upp mótvægi', 'Efnið hverfur og mótvægið ræður', 'Notað til að losna við fráhvörf'],
  lyf: [{ id: 'naloxon', skref: 'Fráhvörfin', hlekkur: 0 }],
  inngrip: [
    { id: 'vidhald', n: 'Metadón og búprenorfín', hlekkur: 3, an: 2, med: 5, h: 'Dauðsföllum fækkar um helming', x: 'Lyfin halda viðtakanum jafnt virkum. Búprenorfín virkjar hann aðeins að hluta. Dánartíðni var rúmlega helmingi lægri á meðan á meðferð stóð.', b: 'Me 385, 386', r: ['rask_opi_danar', 'rask_opi_bupm'], vissa: 'stadfest' },
    { id: 'alfa', n: 'Lofexidín og klónidín', hlekkur: 2, an: 3, med: 4, h: 'Róa noradrenalínið beint', x: 'Þau virkja α2-viðtaka og hægja á sömu frumum og ópíóíðinn gerði. Sviti og krampar minnka en löngunin síður.', b: 'GG 661; Me 384; RD 209', r: ['rask_opi_alfa'], vissa: 'stadfest' },
    { id: 'nal', n: 'Naltrexón', hlekkur: 0, an: 1, med: 0, h: 'Lokar viðtakanum', x: 'Efnið nær þá ekki að virka. Fyrst þurfa fráhvörfin að vera yfirstaðin og margir ná ekki að byrja. Þeim sem byrjuðu gekk svipað og á búprenorfíni.', b: 'Me 387', r: ['rask_opi_xbot'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Afeitrun er meðferðin', adur: 'Þegar fráhvörfin eru yfirstaðin er málið leyst.', nu: 'Afeitrun ein og sér dugar sjaldan. Í stórri skráningu tengdust aðeins metadón og búprenorfín færri ofskömmtunum.', vissa: 'stadfest', b: 'GG 661', r: ['rask_opi_leidir', 'rask_opi_thol'] },
    { n: 'Fráhvörf eru sama og fíkn', adur: 'Sá sem fær fráhvörf er fíkinn.', nu: 'Þol og fráhvörf koma hjá öllum sem taka ópíóíða nógu lengi. Fíkn er missir á stjórn. Af fólki með langvinna verki sem fékk lyfin frá lækni voru um 8–12% með fíkn.', vissa: 'liklegt', b: 'GG 659', r: ['rask_opi_verkir'] },
    { n: 'Hættulaus fráhvörf', adur: 'Enginn deyr úr ópíóíðafráhvörfum.', nu: 'Það er sjaldgæft en getur gerst ef uppköst og niðurgangur valda ofþornun og enginn sinnir fólki, til dæmis í fangelsi.', vissa: 'stadfest', r: ['rask_opi_dauda'] },
    { n: 'Einn staður í heila', adur: 'Locus coeruleus skýrir öll fráhvörfin.', nu: 'Rannsóknir á rottum stangast á. Noradrenalín frá öðrum hópum í heilastofni virðist skipta meira máli fyrir vanlíðanina.', vissa: 'ovist', r: ['rask_opi_lcja', 'rask_opi_lcnei', 'rask_opi_bnst'] },
  ],
  spurn: [
    { q: 'Hvað gerist í frumunum þegar ópíóíði hverfur eftir langa notkun?', o: ['cAMP fer upp fyrir það sem var í byrjun', 'cAMP hverfur alveg', 'Viðtakarnir springa', 'Ekkert breytist'], x: 'Mótvægið er enn í gangi þótt efnið sé farið.', b: 'Me 382' },
    { q: 'Hvernig er sjáaldrið í ópíóíðafráhvörfum?', o: ['Vítt', 'Mjög þröngt', 'Misvítt á augunum tveimur', 'Óbreytt'], x: 'Í vímu er það þröngt. Fráhvörfin eru spegilmynd vímunnar.', b: 'Ko 150; Go 29' },
    { q: 'Hvenær eru fráhvörf af heróíni verst?', o: ['Á öðrum og þriðja degi', 'Á fyrsta klukkutímanum', 'Eftir þrjár vikur', 'Eftir hálft ár'], x: 'Þau byrja eftir 6 til 12 tíma og ganga yfir á 5 til 10 dögum.', b: 'GG 660; Ko 149' },
    { q: 'Hvers vegna er bakslag eftir afeitrun hættulegt?', o: ['Þolið er farið', 'Viðtökum hefur fjölgað tífalt', 'Lifrin er hætt að starfa', 'Blóðið er þykkara'], x: 'Magn sem þoldist áður getur stöðvað öndun.', r: ['rask_opi_thol'] },
    { q: 'Hvernig virka klónidín og lofexidín í fráhvörfum?', o: ['Þau draga úr losun noradrenalíns', 'Þau loka ópíóíðaviðtökum', 'Þau örva dópamínfrumur', 'Þau brjóta heróín niður'], x: 'Þau virkja α2-viðtaka á noradrenalínfrumunum.', b: 'GG 661; Me 384' },
  ],
  visb: ['Fertug manneskja situr á biðstofu, geispar og svitnar.', 'Sjáöldrin eru víð, hárin rísa á handleggjunum og nefið rennur.', 'Hún er með magakrampa en er alveg skýr.', 'Síðasta tafla af sterku verkjalyfi var tekin fyrir einum og hálfum sólarhring.'],
}
