import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#a6e05a', 'THC'], ['#5fd0ff', 'CB1-viðtaki'], ['#ffe2a0', 'Fitufruma'], ['#ff8a7a', 'Vanlíðan']]
export const kannabisfrahvorf: Roskun = {
  id: 'kannabisfrahvorf', n: 'Kannabisfíkn og fráhvörf', flokkur: 'fikn', lina: 'Forði í fitunni sem tæmist hægt', litur: '#a6e05a', leit: 'kannabis gras hass maríjúana THC kannabisfíkn kannabisröskun fráhvörf draumar svefnleysi hætta uppköst cannabis use disorder withdrawal hyperemesis', hjalp: 'fikn', tenglar: [['Kannabis', '#/vimuefni/kannabis'], ['Vímuefnafíkn', '#/raskanir/fikn'], ['Geðrof af völdum efna', '#/raskanir/efnagedrof'], ['Svefnleysi', '#/raskanir/svefnleysi']],
  hvar: {
    h: 'Fráhvörf sem lengi var efast um', x: 'Þau eru vægari en af áfengi og ópíóíðum en raunveruleg. Smelltu á stað.', b: 'RD 254; Ko 279', r: ['rask_knf_yfir'],
    stadir: [
      stad('framheili', 'Viðtökum fækkar', { h: 'Margir CB1-viðtakar', x: 'Heilinn býr sjálfur til efni sem setjast á þá og draga úr boðum.', b: 'RD 255, 258' }, { h: 'Um 15% færri', x: 'Viðtakarnir mældust færri hjá fólki sem notaði kannabis daglega. Eftir fjórar vikur var munurinn horfinn.', b: 'Me 487', r: ['rask_knf_dagar', 'rask_knf_vikur'], vissa: 'stadfest' }),
      stad('mandla', 'Pirringur og kvíði', { h: 'Róast eftir álag', x: 'Endókannabínóíð hjálpa til við að dempa streitu.', b: 'Me 476' }, { h: 'Streituboð aukast', x: 'Í dýrum losnaði meira af streituboðefninu CRF í möndlunni þegar THC hætti að virka.', b: 'Me 488', vissa: 'liklegt' }, undefined, -100),
      stad('undirstuka', 'Svefn og matarlyst', { h: 'Stýrir hvoru tveggja', x: 'Undirstúkan ræður bæði svengd og svefni.', b: 'Gu 716, 722' }, { h: 'Andvaka og lystarleysi', x: 'Svefninn versnar, draumar verða óþægilegir og matarlystin minnkar.', b: 'Ko 280', vissa: 'stadfest' }, undefined, 100),
      stad('magi', 'Maginn', { h: 'Rólegur', x: 'Endókannabínóíð í meltingarveginum taka þátt í að stýra því sem við borðum.', b: 'Me 477' }, { h: 'Verkir í kvið', x: 'Kviðverkir, skjálfti, sviti eða hrollur geta fylgt.', b: 'Ko 280; Me 488', vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Fordinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Engin THC-geymsla', x: 'Heilinn notar eigin endókannabínóíð og svefninn er rólegur.', b: 'RD 255, 258' },
    sjuk: { h: 'Fitan lekur en heilinn saknar', x: 'THC leysist í fitu og seytlar þaðan út í blóðið. Magnið er samt of lítið fyrir heila sem hefur vanist því.', b: 'Me 471, 487; Ko 280', vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Fordinn', horn: HORN, lykill: LYKILL, heiti: 'Forðinn tæmist',
    stig: [
      { n: 'Án efnis', h: 'Rólegur svefn', x: 'Ekkert THC er í fitunni og allir viðtakarnir eru á sínum stað.', b: 'RD 255' },
      { n: 'Víma', h: 'THC sest í fituna', x: 'Magnið í blóði fellur hratt en hluti efnisins fer í fituvef.', b: 'Me 471' },
      { n: 'Dagleg notkun', h: 'Fitan fyllist og viðtökum fækkar', x: 'Sama magn gefur minna en áður. Um 22% þeirra sem nota kannabis eru með kannabisröskun.', b: 'Ko 278; Me 487', r: ['rask_knf_dagar', 'rask_knf_algengi'], vissa: 'stadfest' },
      { n: 'Dagar 2 til 6', h: 'Fráhvörfin ná hámarki', x: 'Pirringur, kvíði, andvaka og skrýtnir draumar. Þau byrja seinna en af mörgum öðrum efnum því THC hverfur hægt.', b: 'Ko 280', r: ['rask_knf_timi'], vissa: 'stadfest' },
      { n: 'Tvær vikur', h: 'Flest gengur yfir', x: 'Flest einkennin standa í 4 til 14 daga. Svefninn getur þó verið lengur að lagast.', b: 'Ko 280; Me 488', r: ['rask_knf_timi'], vissa: 'stadfest' },
      { n: 'Fjórar vikur', h: 'Viðtakarnir komnir aftur', x: 'Fjöldi þeirra mældist eins og hjá öðrum. Leifar af THC geta samt enn fundist í þvagi hjá sumum.', b: 'Me 471, 487', r: ['rask_knf_vikur', 'rask_knf_dagar'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Punktarnir í heilanum eru 100 og 15 þeirra hverfa eins og mældist. Línurnar eru einfaldaðar og hjá mörgum eru fráhvörfin vægari.',
  },
  einkenni: [
    { id: 'svefn', n: 'Andvaka og draumar', p: pt('undirstuka'), x: 'Erfitt er að sofna og draumar geta verið óþægilegir.', kedja: ['Heilinn hafði vanist THC á kvöldin.', 'Svefninn var styttri og grynnri fyrstu næturnar í mælingum.'], b: 'Ko 280', r: ['rask_knf_svefn'] },
    { id: 'pirr', n: 'Pirringur og reiði', p: pt('mandla'), x: 'Aðrir taka stundum eftir þessu á undan manneskjunni sjálfri.', kedja: ['CB1-viðtakar eru færri og THC lítið.', 'Streituboð eru ekki dempuð eins vel.'], b: 'Ko 279; Me 488' },
    { id: 'lyst', n: 'Lystarleysi', p: pt('magi'), x: 'Matur freistar lítið og fólk getur lést í nokkra daga.', kedja: ['THC jók matarlystina.', 'Hún dettur niður þegar það hverfur.'], b: 'Ko 279, 280; Me 477', r: ['rask_knf_timi'] },
    { id: 'likami', n: 'Sviti og hrollur', p: pt('bak'), x: 'Höfuðverkur, skjálfti, sviti eða hrollur geta fylgt hjá sumum.', kedja: ['Líkaminn stillir sig aftur.', 'Óvíst er nákvæmlega hvað veldur.'], b: 'Ko 280; Me 488' },
  ],
  maeling: {
    h: 'Hvað er spurt um?', x: 'Fráhvörf eru metin ef þrjú einkenni eða fleiri koma innan viku eftir mikla og langvarandi notkun.', b: 'Ko 280',
    lidir: [
      { id: 'notkun', n: 'Hve oft og lengi?', heil: 'Sjaldan eða aldrei.', x: 'Fráhvörf koma helst eftir daglega eða næstum daglega notkun í nokkra mánuði.', b: 'Ko 280', s: 0.4 },
      { id: 'hopur', n: 'Hver er spurður?', heil: 'Fá einkenni.', x: 'Um 17% fengu fráhvörf í almennum könnunum en 87% þeirra sem lágu á meðferðardeild.', r: ['rask_knf_hlutfall'], s: 0.6 },
      { id: 'thvag', n: 'Þvagprufa', heil: 'Ekkert finnst.', x: 'Niðurbrotsefni THC geta fundist í meira en tvær vikur. Prófið sýnir því ekki hvort manneskjan er í vímu núna.', b: 'Me 471', s: 0.8 },
      { id: 'pet', n: 'PET-mynd', heil: 'Margir CB1-viðtakar.', x: 'Fráhvörfin voru verst hjá þeim sem voru með fæsta viðtaka á öðrum degi. Aðeins notað í rannsóknum.', b: 'Me 488', r: ['rask_knf_dagar'], s: 0.4 },
    ],
  },
  kedja: ['THC sest á CB1-viðtaka aftur og aftur', 'Viðtökum fækkar og fitan fyllist', 'THC seytlar út á dögum og vikum', 'Pirringur, andvaka og lystarleysi'],
  lyf: [],
  inngrip: [
    { id: 'samtal', n: 'Samtalsmeðferð', hlekkur: 3, an: 3, med: 4, h: 'Hugræn atferlismeðferð og áhugahvöt', x: 'Saman drógu þær mest úr notkun. Um fjórðungur var alveg hættur við síðustu eftirfylgd.', b: 'Me 489', r: ['rask_knf_samtal'], vissa: 'stadfest' },
    { id: 'timi', n: 'Tími án efnis', hlekkur: 1, an: 2, med: 5, h: 'Viðtakarnir ná sér', x: 'Þeim byrjar að fjölga á fyrstu tveimur dögunum. Það hjálpar mörgum að vita að versti kaflinn er stuttur.', b: 'Me 487', r: ['rask_knf_dagar', 'rask_knf_vikur'], vissa: 'stadfest' },
    { id: 'verdlaun', n: 'Umbunarmeðferð', hlekkur: 0, an: 2, med: 4, h: 'Viðbót við samtöl', x: 'Hrein þvagprufa gefur inneign. Bakslag er þó algengt eins og af öðrum efnum.', b: 'Me 489', vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Engin fráhvörf', adur: 'Kannabis veldur hvorki vana né fráhvörfum.', nu: 'Fráhvörf af kannabis eru nú viðurkennd greining. Dýr sýndu þau varla í fyrstu því THC hvarf svo hægt úr líkamanum.', vissa: 'stadfest', b: 'Me 488; Ko 279' },
    { n: 'Hjálpar við svefn', adur: 'Kannabis bætir svefn.', nu: 'THC getur stytt tímann sem tekur að sofna en gæti spillt gæðum svefnsins til lengri tíma. Rannsóknum ber ekki saman.', vissa: 'ovist', r: ['rask_knf_svefnyfirlit'] },
    { n: 'Stillir alltaf ógleði', adur: 'Kannabis dregur bara úr ógleði.', nu: 'Hjá sumum veldur regluleg notkun uppköstum í lotum. Nær öllum batnaði þegar þeir hættu. Ástæðan er óþekkt.', vissa: 'liklegt', b: 'Go 291', r: ['rask_knf_uppkost'] },
    { n: 'Lyf við fíkninni', adur: 'Þunglyndislyf ættu að hjálpa fólki að hætta.', nu: 'Þau gera líklega lítið gagn. Lyf með THC eru enn á rannsóknarstigi og ekkert lyf hefur sannað sig.', vissa: 'ovist', b: 'Me 489', r: ['rask_knf_lyf'] },
  ],
  spurn: [
    { q: 'Hvers vegna koma fráhvörf af kannabis hægt fram?', o: ['THC geymist í fitu og hverfur hægt', 'THC fer aldrei í heilann', 'Lifrin býr til THC', 'Viðtakarnir hverfa alveg'], x: 'Þess vegna ná þau hámarki á öðrum til sjötta degi.', b: 'Me 471; Ko 280' },
    { q: 'Hvað gerist við CB1-viðtaka við daglega notkun?', o: ['Þeim fækkar en þeir ná sér aftur', 'Þeim fjölgar varanlega', 'Þeir breytast í dópamínviðtaka', 'Ekkert'], x: 'Eftir um fjórar vikur mældist enginn munur.', b: 'Me 487', r: ['rask_knf_vikur', 'rask_knf_dagar'] },
    { q: 'Hvað einkennir fráhvörf af kannabis?', o: ['Pirringur, andvaka og lystarleysi', 'Mikil svengd og djúpur svefn', 'Þröng sjáöldur', 'Hægur andardráttur'], x: 'Matarlystin minnkar, öfugt við fráhvörf af nikótíni og örvandi efnum.', b: 'Ko 280' },
    { q: 'Hvað segir jákvæð þvagprufa fyrir kannabis?', o: ['Að efnið hafi verið notað undanfarna daga eða vikur', 'Að manneskjan sé í vímu núna', 'Að hún sé með fíkn', 'Hve mikið hún notaði'], x: 'Niðurbrotsefnin geta fundist löngu eftir að víman er horfin.', b: 'Me 471' },
    { q: 'Hvað heita efnin sem líkaminn býr sjálfur til og setjast á CB1-viðtaka?', o: ['Endókannabínóíð', 'Endorfín', 'Ensím', 'Mótefni'], x: 'Taugafrumur nota þau til að draga úr boðum til sín.', b: 'RD 255, 258' },
  ],
  visb: ['Tvítug manneskja hætti fyrir fjórum dögum eftir daglega notkun í tvö ár.', 'Hún er uppstökk og liggur andvaka fram á nótt.', 'Draumarnir eru óvenju skýrir og matur freistar lítið.', 'Þvagprufan er enn jákvæð þótt engin víma sé.'],
}
