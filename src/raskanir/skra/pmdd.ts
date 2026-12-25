import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff9ab8', 'Estrógen'], ['#c98aff', 'Prógesterón'], ['#ff6a8a', 'Svörun möndlu'], ['#8fb0ff', 'Bremsa framheila']]
export const pmdd: Roskun = {
  id: 'pmdd', n: 'Fyrirtíðaröskun', flokkur: 'skap', lina: 'Venjuleg hormón en óvenjuleg svörun í heilanum', litur: '#d98aff', leit: 'pmdd pms fyrirtíðaspenna premenstrual dysphoric disorder tíðahringur prógesterón allópregnanólón', hjalp: 'sjalfsvig', tenglar: [['Æxlun og tíðahringur', '#/aexlun'], ['Þunglyndi', '#/raskanir/thunglyndi']],
  hvar: {
    h: 'Hormónin eru eins hjá öllum', x: 'Eggjastokkarnir vinna rétt. Munurinn liggur í því hvernig heilinn svarar. Smelltu á stað.', r: ['rask_pmdd_horm'],
    stadir: [
      stad('eggjastokkar', 'Vinna rétt', { h: 'Estrógen og prógesterón', x: 'Eftir egglos losar gulbúið mikið prógesterón. Það fellur aftur rétt fyrir blæðingar.', b: 'Gu 991' }, { h: 'Sömu hormón', x: 'Þegar slökkt var á eggjastokkunum dvínuðu einkennin. Þau komu aftur þegar hormónunum var bætt við, en aðeins hjá þeim sem höfðu haft einkenni áður.', r: ['rask_pmdd_horm'] }),
      stad('mandla', 'Svarar sterkt', { h: 'GABA róar', x: 'GABA-viðtakar bremsa taugafrumur. Allópregnanólón, sem verður til úr prógesteróni, styrkir venjulega bremsuna.', b: 'Me 571; GG 462' }, { h: 'Bremsan aðlagast illa', x: 'Viðtakarnir virðast ekki laga sig að sveiflum í allópregnanólóni. Þá verður fólk pirrað og kvíðið í stað þess að róast.', r: ['rask_pmdd_allo', 'rask_pmdd_dut'], vissa: 'liklegt' }),
      stad('framheili', 'Serótónín hjálpar', { h: 'Serótónín stillir skap', x: 'Serótónín tekur þátt í að tempra viðbrögð.', b: 'Me 203, 611' }, { h: 'Svarar SSRI hratt', x: 'Í fyrirtíðaröskun virka SSRI-lyf á klukkustundum eða dögum en ekki vikum eins og í þunglyndi.', r: ['rask_pmdd_def'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Hringurinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Fyrri hluti tíðahringsins', x: 'Lítið prógesterón er í blóði. Enginn munur er á hópunum.', b: 'Gu 988', r: ['rask_pmdd_def'] },
    sjuk: { h: 'Vikan fyrir blæðingar', x: 'Hormónaferlarnir eru eins hjá báðum. Aðeins annar heilinn svarar þeim með pirringi, depurð og kvíða.', r: ['rask_pmdd_horm', 'rask_pmdd_allo'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Hringurinn', horn: HORN, lykill: LYKILL, heiti: 'Einn tíðahringur',
    stig: [
      { n: 'Eftir blæðingar', h: 'Einkennalaus', x: 'Þessi góði tími er hluti af greiningunni. Án hans er líklega um annað að ræða.', r: ['rask_pmdd_def'] },
      { n: 'Egglos', h: 'Estrógen nær hámarki', x: 'Eftir egglos tekur prógesterón við.', b: 'Gu 988, 991' },
      { n: 'Síðasta vikan', h: 'Einkennin skella á', x: 'Skapið sveiflast, pirringur eykst og margt verður óyfirstíganlegt. Um 3% uppfylltu ströng greiningarskilmerki í samantekt á rannsóknum.', r: ['rask_pmdd_tidni', 'rask_pmdd_allo'], vissa: 'stadfest' },
      { n: 'Blæðingar', h: 'Léttir á nokkrum dögum', x: 'Hormónin eru komin niður og einkennin hverfa.', r: ['rask_pmdd_def'] },
      { n: 'Meðferð', h: 'Svörunin dempuð', x: 'Hægt er að dempa svörun heilans eða stöðva sveiflurnar sjálfar.', r: ['rask_pmdd_ssri', 'rask_pmdd_yf'] },
    ],
    smatt: 'Skýringarmynd. Ferlarnir eru einfaldaðir og tíðahringur er mislangur.',
  },
  einkenni: [
    { id: 'pirr', n: 'Pirringur og reiði', p: pt('mandla'), x: 'Smáatriði kalla fram sterk viðbrögð og samskipti líða fyrir það.', kedja: ['Mandlan svarar líklega sterkar en ella.', 'GABA-bremsan vinnur verr.', 'Viðtakar aðlagast ekki breytingum á allópregnanólóni.'], r: ['rask_pmdd_allo'] },
    { id: 'depurd', n: 'Depurð og vonleysi', p: pt('framheili'), x: 'Líðanin getur orðið mjög slæm í nokkra daga í hverjum mánuði.', kedja: ['Serótónínkerfið er líklega viðkvæmt.', 'Hormónasveiflan ýtir við því.'], r: ['rask_pmdd_def', 'rask_pmdd_yf'] },
    { id: 'streita', n: 'Þolir streitu verr', p: pt('hettur'), x: 'Sama álag virkar þyngra síðustu vikuna.', kedja: ['Streitukerfið fær minni hömlun.', 'Allópregnanólón og GABA halda því venjulega í skefjum.'], r: ['rask_pmdd_allo'] },
    { id: 'likami', n: 'Þemba og eymsli', p: pt('tharmar'), x: 'Líkamlegu einkennin eru þau sömu og í vægari fyrirtíðaspennu.', kedja: ['Líkaminn svarar hormónasveiflunni líka.', 'Prógesterón fellur fyrir blæðingar.'], b: 'Gu 991', r: ['rask_pmdd_yf'] },
  ],
  maeling: {
    h: 'Dagbók í tvo tíðahringi', x: 'Greiningin byggir á skráningu dag frá degi, ekki á minni eða hormónaprófi.', r: ['rask_pmdd_def', 'rask_pmdd_tidni'],
    lidir: [
      { id: 'dagbok', n: 'Dagbók', heil: 'Vægar sveiflur eða engar.', x: 'Einkenni safnast á síðustu vikuna og hverfa eftir að blæðingar byrja, tvo hringi í röð.', r: ['rask_pmdd_def'], s: 0.5 },
      { id: 'horm', n: 'Hormónapróf', heil: 'Venjuleg gildi.', x: 'Gildin eru líka venjuleg hér. Prófið greinir því ekki röskunina.', r: ['rask_pmdd_horm'], s: 0.5 },
      { id: 'annad', n: 'Aðrar skýringar', heil: 'Ekkert annað á ferð.', x: 'Þunglyndi eða kvíði sem er til staðar allan mánuðinn getur versnað fyrir blæðingar. Dagbókin greinir þar á milli.', r: ['rask_pmdd_def'], s: 0.25 },
    ],
  },
  kedja: ['Egglos og hormónasveifla', 'Allópregnanólón breytist hratt', 'GABA-viðtakar aðlagast illa', 'Skap og streita fara úr skorðum'],
  lyf: [{ id: 'zoloft', skref: 'Ferjan', hlekkur: 3 }, { id: 'pillan', skref: 'Hringurinn', hlekkur: 0 }],
  inngrip: [
    { id: 'stodva', n: 'Egglos stöðvað', hlekkur: 0, an: 2, med: 0, h: 'Engin sveifla, minni einkenni', x: 'GnRH-lík lyf slökkva á eggjastokkunum og einkennin dvína hjá mörgum. Þá vantar líka estrógen, eins og við tíðahvörf.', b: 'Gu 999', r: ['rask_pmdd_horm', 'rask_pmdd_yf'], vissa: 'stadfest' },
    { id: 'jafna', n: 'Jafna allópregnanólón', hlekkur: 1, an: 2, med: 4, h: 'Aðeins í rannsóknum', x: 'Þegar lyf hindraði að allópregnanólón hækkaði minnkaði pirringur, depurð og kvíði. Það styður kenninguna en er ekki almenn meðferð.', r: ['rask_pmdd_dut'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Of mikil hormón', adur: 'Hormónin eru í ójafnvægi.', nu: 'Hormónasveiflan er venjuleg. Heilinn svarar henni öðruvísi.', vissa: 'stadfest', r: ['rask_pmdd_horm'] },
    { n: 'Bara fyrirtíðaspenna', adur: 'Þetta er bara skapvonska sem fylgir blæðingum.', nu: 'Frumur úr fólki með röskunina svara estrógeni og prógesteróni á annan hátt í genum sínum. Röskunin fékk eigin greiningu í DSM-5.', vissa: 'liklegt', r: ['rask_pmdd_gen', 'rask_pmdd_def'] },
  ],
  spurn: [
    { q: 'Hvernig eru hormónagildi í fyrirtíðaröskun?', o: ['Venjuleg', 'Mjög há', 'Mjög lág', 'Engin'], x: 'Svörun heilans er ólík, ekki magn hormónanna.', r: ['rask_pmdd_horm'] },
    { q: 'Úr hverju verður allópregnanólón til?', o: ['Prógesteróni', 'Insúlíni', 'Adrenalíni', 'Melatóníni'], x: 'Það verkar á GABA-viðtaka í heila.', b: 'GG 462' },
    { q: 'Hvernig er röskunin greind?', o: ['Með dagbók yfir tvo tíðahringi', 'Með blóðprufu á degi 21', 'Með segulómun', 'Með erfðaprófi'], x: 'Einkennin þurfa að fylgja tíðahringnum.', r: ['rask_pmdd_def'] },
    { q: 'Hvað er sérstakt við SSRI-lyf í fyrirtíðaröskun?', o: ['Þau geta virkað á nokkrum dögum', 'Þau virka aldrei', 'Þau stöðva egglos', 'Þau auka prógesterón í blóði'], x: 'Í þunglyndi tekur það yfirleitt vikur.', r: ['rask_pmdd_def'] },
  ],
  visb: ['Kona á þrítugsaldri segist vera tvær manneskjur.', 'Í viku í hverjum mánuði er hún pirruð, döpur og kvíðin.', 'Hormónapróf er alveg venjulegt.', 'Allt lagast á öðrum degi blæðinga.'],
}
