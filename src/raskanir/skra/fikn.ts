import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffb347', 'Umbun'], ['#ff6a8a', 'Streita og vanlíðan'], ['#8fd0ff', 'Bremsa framheila'], ['#c98aff', 'Löngun']]
export const fikn: Roskun = {
  id: 'fikn', n: 'Vímuefnafíkn', flokkur: 'fikn', lina: 'Umbunin dofnar en löngunin vex', litur: '#ff9d5c', leit: 'fíkn vímuefnaröskun áfengi alkóhólismi áfengisfíkn substance use disorder addiction ópíóíðar kókaín nikótín bakslag fráhvörf löngun', hjalp: 'fikn', tenglar: [['Vímuefni', '#/vimuefni'], ['Hegðunarfíkn', '#/raskanir/hegdunarfikn']],
  hvar: {
    h: 'Þrjú kerfi heilans færast til', x: 'Umbun, streita og sjálfstjórn breytast smám saman við endurtekna notkun. Smelltu á stað.', b: 'Me 289', r: ['rask_fik_yfir'],
    stadir: [
      stad('umbun', 'Umbunin dofnar', { h: 'Merkir það sem skiptir máli', x: 'Dópamín frá miðheila segir umbunarkjarnanum að muna hvað var gott, til dæmis matur og samvera.', b: 'Me 289, 290' }, { h: 'Svarar minna', x: 'Nær öll vímuefni auka dópamín hér. Eftir langa notkun eru D2-viðtakar færri og hversdagsleg gleði nær síður í gegn.', b: 'Me 291; Ko 125', r: ['rask_fik_yfir'], vissa: 'stadfest' }, undefined, 110),
      stad('mandla', 'Streitan tekur við', { h: 'Varar við hættu', x: 'Mandlan kveikir á streitu þegar þörf er á og róast svo aftur.', b: 'Me 292' }, { h: 'Viðvörun án efnisins', x: 'Þegar efnið fer úr líkamanum losna streituboðefnin CRH og noradrenalín. Þá er efnið notað til að losna við vanlíðan.', b: 'Me 292, 293', r: ['rask_fik_yfir'], vissa: 'stadfest' }),
      stad('framheili', 'Bremsan slappast', { h: 'Metur og stöðvar', x: 'Framheilinn vegur afleiðingar og stöðvar hvatir.', b: 'Me 294' }, { h: 'Nær síður að stöðva', x: 'Starfsemin er minni og þess vegna er erfitt að hætta þótt viljinn sé til staðar.', b: 'Me 294, 295', r: ['rask_fik_yfir'], vissa: 'stadfest' }),
      stad('eyja', 'Löngunin skynjast', { h: 'Skynjar líkamann', x: 'Eyjarbörkurinn les merki innan úr líkamanum.', b: 'Me 295' }, { h: 'Löngun verður áþreifanleg', x: 'Reykingafólk sem fékk skaða á eyjarbörk átti mun auðveldara með að hætta.', b: 'Me 295', vissa: 'liklegt' }, undefined, 55),
    ],
  },
  bilun: {
    sena: 'Hringurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Efnið gefur umbun', x: 'Í fyrstu er það vellíðanin sem dregur fólk að. Framheilinn hefur enn góða stjórn.', b: 'Me 289, 291' },
    sjuk: { h: 'Efnið er tekið til að losna við vanlíðan', x: 'Þrepin þrjú ýta hvert undir annað: umbun, fráhvörf og löngun. Hver umferð styrkir þá næstu.', b: 'Me 289, 292, 294', r: ['rask_fik_yfir'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Hringurinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Fyrstu skiptin', h: 'Sterk umbun', x: 'Aðeins minnihluti þeirra sem prófa vímuefni þróar með sér fíkn. Erfðir, umhverfi og aldur við fyrstu notkun skipta máli.', b: 'Ko 20', r: ['rask_fik_yfir'], vissa: 'stadfest' },
      { n: 'Þol', h: 'Sama magn gefur minna', x: 'Heilinn vegur á móti efninu og umbunin dofnar.', b: 'Me 291, 292' },
      { n: 'Fráhvörf', h: 'Vanlíðan kallar á meira', x: 'Streitukerfið er í gangi og notkunin færist frá vali yfir í vana.', b: 'Me 292, 295', r: ['rask_fik_yfir'] },
      { n: 'Bakslag', h: 'Kveikjan lifir lengi', x: 'Staður, lykt eða félagsskapur getur vakið löngun löngu síðar. Þolið er þá farið og hættan á ofskömmtun meiri en áður.', b: 'Me 295; Go 551', r: ['rask_fik_langv'] },
      { n: 'Bati', h: 'Bremsan styrkist', x: 'Margir ná bata, bæði með meðferð og án hennar. Bakslag er ekki merki um að meðferð hafi mistekist.', b: 'Me 300', r: ['rask_fik_langv'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Fíkn þróast ekki í föstum þrepum og ferlið er ólíkt milli efna og fólks.',
  },
  einkenni: [
    { id: 'longun', n: 'Sterk löngun', p: pt('eyja'), x: 'Hugurinn leitar aftur og aftur í efnið.', kedja: ['Kveikjur virkja framheila, rákakjarna og eyjarbörk.', 'Dópamín hefur kennt heilanum að þær boði umbun.'], b: 'Me 291, 295' },
    { id: 'stjorn', n: 'Meira en til stóð', p: pt('framheili'), x: 'Erfitt er að hætta eða minnka þrátt fyrir vandræði.', kedja: ['Bremsa framheilans er veikari.', 'Vaninn stýrist úr öðrum hluta rákakjarnans en áður.'], b: 'Me 294, 295' },
    { id: 'gledi', n: 'Annað gleður minna', p: pt('umbun'), x: 'Matur, tónlist og vinir vekja minni ánægju.', kedja: ['Umbunarbrautin svarar minna.', 'D2-viðtakar eru færri eftir mikla notkun.'], b: 'Ko 125', r: ['rask_fik_yfir'] },
    { id: 'frahvorf', n: 'Fráhvörf', p: pt('mandla'), x: 'Kvíði, pirringur og svefnleysi, og líkamleg einkenni eftir því hvert efnið er.', kedja: ['Streituboðefni losna í möndlu.', 'Líkaminn hafði stillt sig á að efnið væri til staðar.'], b: 'Me 292' },
  ],
  maeling: {
    h: 'Samtal, ekki heilamynd', x: 'Greiningin byggir á hegðun og líðan síðustu mánuði.', b: 'Me 271, 300',
    lidir: [
      { id: 'saga', n: 'Viðtal', heil: 'Notkun veldur ekki vanda.', x: 'Spurt er um stjórn, löngun, þol, fráhvörf og áhrif á líf og samskipti. Alvarleikinn fer eftir fjölda atriða.', b: 'Me 271', r: ['rask_fik_yfir'], s: 0.5 },
      { id: 'mynd', n: 'Heilamynd', heil: 'Venjulegur fjöldi D2-viðtaka.', x: 'Í hópum sést munur. Hann nægir ekki til að greina einn einstakling.', b: 'Ko 125; Me 300', s: 0.5 },
      { id: 'blod', n: 'Mæling á efni', heil: 'Ekkert efni finnst.', x: 'Prófið sýnir nýlega notkun. Það segir ekkert um hvort um fíkn sé að ræða.', b: 'Me 300', s: 0.25 },
    ],
  },
  kedja: ['Efnið losar dópamín', 'Umbunin dofnar og streitan vex', 'Vani og kveikjur taka við', 'Framheilinn nær ekki að stöðva'],
  lyf: [{ id: 'bupropion', skref: 'Nikótínið', hlekkur: 0 }],
  inngrip: [
    { id: 'vidhald', n: 'Viðhaldsmeðferð', hlekkur: 1, an: 2, med: 4, h: 'Fráhvörfin hverfa, dauðsföllum fækkar', x: 'Metadón og búprenorfín halda ópíóíðaviðtökum jafnt virkum. Dánartíðni var um þrefalt lægri hjá fólki í metadónmeðferð en utan hennar.', b: 'Me 386', r: ['rask_fik_vidh'], vissa: 'stadfest' },
    { id: 'naltrexon', n: 'Naltrexón', hlekkur: 0, an: 0, med: 4, h: 'Dregur úr umbun áfengis', x: 'Naltrexón lokar ópíóíðaviðtökum. Það dró úr mikilli drykkju þegar stuðningsviðtöl fylgdu með.', b: 'Me 333', r: ['rask_fik_afeng'], vissa: 'stadfest' },
    { id: 'samtal', n: 'Samtalsmeðferð', hlekkur: 3, an: 3, med: 4, h: 'Þekkja kveikjur og velja annað', x: 'Fólk lærir að sjá kveikjur fyrir og bregðast við á annan hátt. Umbun fyrir hreint próf getur líka hjálpað.', b: 'Me 300', r: ['rask_fik_yfir'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Skortur á vilja', adur: 'Fíkn er veikleiki og fólk getur bara hætt.', nu: 'Umbun, streita og sjálfstjórn breytast í heilanum. Erfðir skýra um 40% af áhættunni.', vissa: 'stadfest', b: 'Ko 20', r: ['rask_fik_yfir'] },
    { n: 'Aldrei aftur frjáls', adur: 'Sá sem verður háður er það alla ævi.', nu: 'Margir ná bata. Fæstir hermenn sem urðu háðir heróíni í Víetnam héldu notkuninni áfram heima.', vissa: 'stadfest', b: 'Me 300' },
  ],
  spurn: [
    { q: 'Hver eru þrepin þrjú í hringrás fíknar?', o: ['Umbun, fráhvörf og löngun', 'Svefn, matur og streita', 'Kvíði, geðrof og gleði', 'Þorsti, hungur og þreyta'], x: 'Þau tengjast rákakjarna, möndlu og framheila.', b: 'Me 289' },
    { q: 'Hvað knýr notkunina helst þegar fíkn er orðin föst?', o: ['Að losna við vanlíðan', 'Sterkari víma en í fyrstu', 'Meira dópamín í hvíld', 'Fleiri D2-viðtakar'], x: 'Umbunin dofnar en streitukerfið vaknar.', b: 'Me 292, 293' },
    { q: 'Hvers vegna er bakslag eftir langt hlé hættulegt?', o: ['Þolið er horfið', 'Viðtakar eru horfnir', 'Lifrin er hætt að starfa', 'Efnið er lengur í blóði'], x: 'Magn sem þoldist áður getur orðið of mikið.', b: 'Go 551' },
    { q: 'Hvað gerðu metadón og búprenorfín í rannsóknum?', o: ['Fækkuðu dauðsföllum', 'Fjölguðu dauðsföllum', 'Læknuðu fíkn á viku', 'Höfðu engin áhrif'], x: 'Dánartíðni var mun lægri á meðan á meðferð stóð.', r: ['rask_fik_vidh'] },
  ],
  visb: ['Kona var allsgáð í tvö ár.', 'Hún gengur fram hjá gömlum bar og löngunin skellur á.', 'Heilinn man kveikjuna þótt langt sé um liðið.', 'Hún fékk ekki lengur vellíðan af efninu undir lokin.'],
}
