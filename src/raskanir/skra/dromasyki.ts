import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'
import { HORN } from '../horn'

const LYKILL: Lykill = [['#ffb04a', 'Órexín'], ['#ffb45a', 'Vaka'], ['#ff7ad0', 'Draumsvefn (REM)']]
export const dromasyki: Roskun = {
  id: 'dromasyki', n: 'Drómasýki', flokkur: 'svefn', lina: 'Rofinn milli vöku og drauma er laus', litur: '#ff9ad8', leit: 'narcolepsy narkólepsía órexín hýpókretín cataplexy kataplexía slekjukast svefnflog dagsyfja', hjalp: 'lidan', tenglar: [['Svefnleysi', '#/raskanir/svefnleysi'], ['Heilinn', '#/heili']],
  hvar: {
    h: 'Örfáar frumur halda okkur vakandi', x: 'Í drómasýki af gerð 1 hverfa frumur í undirstúkunni sem losa órexín. Smelltu á stað.', b: 'Me 88', r: ['rask_dro_tap'],
    stadir: [
      stad('undirstuka', 'Órexínfrumur hverfa', { h: 'Losar órexín', x: 'Frumurnar senda örvandi boð til allra helstu vökustöðva heilans.', b: 'Me 88' }, { h: 'Frumurnar vantar', x: 'Í heilum fólks með drómasýki voru 85–95% færri órexínfrumur en hjá öðrum.', r: ['rask_dro_tap'] }),
      stad('stofn', 'Slekkur á vöðvum', { h: 'Lamar vöðvana í draumum', x: 'Í draumsvefni slokknar á flestum vöðvum svo við leikum ekki draumana.', b: 'Gu 721', r: ['rask_sve_gaba'] }, { h: 'Slekkur í vöku', x: 'Sama lömun getur komið í vakandi manneskju. Það heitir slekjukast.', b: 'Me 88' }),
      stad('mandla', 'Hlátur kveikir', { h: 'Metur tilfinningar', x: 'Hún svarar bæði því sem er fyndið og því sem er ógnandi.', b: 'Me 76', r: ['rask_dro_hlatur'] }, { h: 'Kveikjan', x: 'Hlátur eða reiði getur komið slekjukasti af stað. Virkni möndlu og undirstúku var óvenjuleg þegar fólk skoðaði fyndnar myndir.', b: 'Me 88', r: ['rask_dro_hlatur'] }),
    ],
  },
  bilun: {
    sena: 'Rofinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Órexín heldur rofanum föstum', x: 'Heilinn er annaðhvort vakandi eða sofandi. Órexín sér til þess að hann skipti ekki að óþörfu.', b: 'Me 88', vissa: 'stadfest' },
    sjuk: { h: 'Rofinn hrekkur til', x: 'Órexín vantar og draumsvefn brýst inn í vökuna. Þá geta vöðvarnir slaknað þótt manneskjan sé vakandi.', b: 'Me 88', r: ['rask_dro_tap'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Rofinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Áður', h: 'Rofinn er stöðugur', x: 'Órexínfrumurnar eru virkastar þegar við vökum.', b: 'Me 88' },
      { n: 'Frumunum fækkar', h: 'Líklega ónæmiskerfið', x: 'T-frumur sem þekkja prótein úr órexínfrumum fundust í fólki með drómasýki. Það bendir til sjálfsofnæmis.', b: 'Me 88', r: ['rask_dro_tfr'], vissa: 'liklegt' },
      { n: 'Syfjan', h: 'Syfja sem hvíld lagar ekki', x: 'Fólk sofnar við ólíklegustu aðstæður. Nætursvefninn slitnar líka.', b: 'RD 626', r: ['rask_dro_ovep'], vissa: 'stadfest' },
      { n: 'Slekjuköst', h: 'Hnén gefa sig við hlátur', x: 'Kastið varir frá sekúndum upp í nokkrar mínútur. Manneskjan er með fulla meðvitund.', b: 'Me 88', vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Einkennin dvína', x: 'Frumurnar koma ekki aftur. Lyf geta haldið fólki vakandi eða hermt eftir órexíni.', b: 'Me 88, 89', r: ['rask_dro_ovep'] },
    ],
    smatt: 'Skýringarmynd. Í drómasýki af gerð 2 eru engin slekjuköst og orsökin er óþekkt.',
  },
  einkenni: [
    { id: 'syfja', n: 'Dagsyfja', p: pt('auga'), x: 'Fólk sofnar í kennslustund eða yfir matnum.', kedja: ['Vökustöðvarnar fá ójöfn boð.', 'Órexín vantar til að halda þeim virkum.', 'Órexínfrumurnar eru horfnar.'], b: 'Me 88; RD 626' },
    { id: 'slekju', n: 'Slekjukast', p: pt('laeri'), x: 'Hnén bogna, höfuðið sígur eða málið verður þvoglulegt við hlátur.', kedja: ['Vöðvarnir missa spennu.', 'Lömunin úr draumsvefni kviknar í vöku.', 'Rofinn er óstöðugur án órexíns.'], b: 'Me 88' },
    { id: 'lomun', n: 'Svefnlömun', p: pt('hals'), x: 'Fólk vaknar eða er að sofna en getur ekki hreyft sig um stund.', kedja: ['Vöðvarnir eru enn lamaðir.', 'Draumsvefninn endar ekki á sama tíma og heilinn vaknar.'], b: 'Me 88' },
    { id: 'ofskyn', n: 'Skynjanir við svefn', p: pt('hnakki'), x: 'Draumar blandast við herbergið þegar fólk er að sofna.', kedja: ['Draumur byrjar áður en vökunni lýkur.', 'Heilinn fer beint í draumsvefn.'], b: 'Me 88' },
  ],
  maeling: {
    h: 'Hvað er kannað?', x: 'Greining dregst oft lengi því einkennin líkjast þreytu. Svefnrannsókn sýnir hvernig heilinn skiptir á milli.', r: ['rask_dro_eink'],
    lidir: [
      { id: 'saga', n: 'Sagan', heil: 'Syfja eftir stutta nótt.', x: 'Spurt er um syfju, slekjuköst, svefnlömun og hvernig nóttin er.', b: 'Me 88', r: ['rask_dro_eink'], s: 0.5 },
      { id: 'blund', n: 'Blundapróf', heil: 'Fólk er nokkra stund að sofna og fer fyrst í léttan svefn.', x: 'Fólk sofnar hratt og fer fljótt í draumsvefn í dagsblundum.', r: ['rask_dro_yfl'], s: 0.75 },
      { id: 'orexin', n: 'Órexín í mænuvökva', heil: 'Órexín mælist.', x: 'Í gerð 1 er það mjög lágt.', r: ['rask_dro_csf'], s: 0.5 },
    ],
  },
  kedja: ['Órexínfrumur hverfa', 'Vökustöðvar fá ójöfn boð', 'Rofinn verður óstöðugur', 'Draumsvefn brýst inn í vöku'],
  inngrip: [
    { id: 'blundar', n: 'Stuttir blundar', hlekkur: 3, an: 3, med: 4, h: 'Svefn á föstum tímum', x: 'Skipulagðir blundar á daginn eru hluti af meðferðinni ásamt lyfjum. Evrópskar leiðbeiningar mæla með þeim.', r: ['rask_dro_leid'] },
    { id: 'orexinlyf', n: 'Órexínlíkir', hlekkur: 1, an: 3, med: 4, h: 'Lykill í sama skrá', x: 'Lyfið sest á órexínviðtaka 2 og kveikir á vökustöðvunum þótt frumurnar vanti. Í rannsókn héldu þátttakendur með gerð 1 sér lengur vakandi og fengu færri slekjuköst.', r: ['rask_dro_ovep'], vissa: 'stadfest' },
  ],
  lyf: [{ id: 'concerta', skref: 'Ferjan', hlekkur: 1 }],
  breytt: [
    { n: 'Leti eða flog', adur: 'Syfjan var oft talin leti og slekjuköstin yfirlið eða flog.', nu: 'Í gerð 1 vantar nær allar órexínfrumur í undirstúkuna. Það sést í heilavef og í mænuvökva.', vissa: 'stadfest', b: 'Me 88', r: ['rask_dro_tap', 'rask_dro_csf', 'rask_dro_eink'] },
    { n: 'Gölluð gen', adur: 'Hundar og mýs með drómasýki eru með stökkbreytt gen og sama var talið eiga við um fólk.', nu: 'Hjá fólki er genið sjálft nær alltaf heilt. Frumurnar deyja, líklega vegna árásar ónæmiskerfisins.', vissa: 'liklegt', b: 'Me 88', r: ['rask_dro_tfr'] },
  ],
  spurn: [
    { q: 'Hvaða boðefni vantar í drómasýki af gerð 1?', o: ['Órexín', 'Melatónín', 'Insúlín', 'Adrenalín'], x: 'Frumurnar sem losa það eru í undirstúkunni.', b: 'Me 88' },
    { q: 'Hvað er slekjukast?', o: ['Vöðvar missa spennu í vöku', 'Flog með meðvitundarleysi', 'Yfirlið vegna lágs blóðþrýstings', 'Krampi í kálfa'], x: 'Manneskjan er með fulla meðvitund allan tímann.', b: 'Me 88' },
    { q: 'Hvað kveikir oftast á slekjukasti?', o: ['Sterk tilfinning eins og hlátur', 'Kalt vatn', 'Mikil saltneysla', 'Bjart ljós'], x: 'Reiði og gremja geta líka gert það.', b: 'Me 88' },
    { q: 'Úr hvaða svefnstigi kemur lömunin?', o: ['Draumsvefni (REM)', 'Djúpsvefni', 'Léttum svefni', 'Engu, hún er úr mænunni'], x: 'Lömunin er eðlileg í draumum en kemur hér í vöku.', b: 'Me 88; Gu 721' },
  ],
  visb: ['19 ára nemi hefur verið syfjaður í tvö ár þótt hann sofi á hverri nóttu.', 'Hann sofnaði í miðju prófi og fór strax að dreyma.', 'Stundum vaknar hann og getur ekki hreyft sig.', 'Þegar vinur sagði brandara gáfu hnén sig en hann heyrði allt.'],
}
