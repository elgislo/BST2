import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff9a5a', 'Net ákvarðana'], ['#8fd0ff', 'Mat framheila'], ['#c9a06a', 'Eigur']]
export const sofnunararatta: Roskun = {
  id: 'sofnunararatta', n: 'Söfnunarárátta', flokkur: 'aratta', lina: 'Að henda eigin hlut kveikir viðvörun í heilanum', litur: '#e0a868', leit: 'hoarding disorder söfnunarröskun safna drasl henda hlutir', hjalp: 'lidan', tenglar: [['Árátta og þráhyggja', '#/raskanir/aratta']],
  hvar: {
    h: 'Ákvörðunin er erfið, ekki tiltektin', x: 'Þetta er ekki leti. Net sem metur mikilvægi hluta bregst of sterkt við þegar hluturinn er manns eigin. Smelltu á stað.', r: ['rask_sof_heili'],
    stadir: [
      stad('gyrdill', 'Finnst eitthvað vera rangt', { h: 'Metur aðstæður', x: 'Gyrðilbörkurinn er hluti af brautum sem vega tilfinningar og aðstæður saman.', b: 'Me 561' }, { h: 'Ofvirkur við eigin hluti', x: 'Virknin var óvenjumikil þegar fólk átti að ákveða hvort eigin hlutum yrði hent.', r: ['rask_sof_heili'], vissa: 'liklegt' }),
      stad('eyja', 'Óþægindi í líkamanum', { h: 'Gefur hlutum tilfinningu', x: 'Eyjarbörkurinn tengir líðan í líkamanum við ákvarðanir.', b: 'Me 295' }, { h: 'Sterk við eigið, dauf við annað', x: 'Virknin var of lítil þegar hluturinn var annarra en of mikil þegar hann var eigin.', r: ['rask_sof_heili'], vissa: 'liklegt' }),
      stad('framheili', 'Flokkun og val', { h: 'Velur og raðar', x: 'Framheilinn ber saman kosti og tekur ákvörðun.', b: 'Me 78' }, { h: 'Óákveðni', x: 'Því meiri óákveðni sem fólk lýsti, því meiri var virknin í netinu.', r: ['rask_sof_heili'], vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Geymslan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Geyma eða henda', x: 'Hluturinn er metinn á augabragði og málið er dautt.', r: ['rask_sof_heili'] },
    sjuk: { h: 'Fer aftur í bunkann', x: 'Ákvörðunin kallar fram svo mikla vanlíðan að hluturinn er geymdur.', r: ['rask_sof_heili'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Geymslan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Pláss', h: 'Hlutir koma og fara', x: 'Margir eiga minjagripi og söfn. Söfnun er raðað og hún er til ánægju.', r: ['rask_sof_tidni'] },
      { n: 'Byrjar snemma', h: 'Erfitt að sleppa', x: 'Einkenni sjást oft á unglingsárum. Erfðir skýra hluta af því hvort þau haldast.', r: ['rask_sof_tvi'], vissa: 'liklegt' },
      { n: 'Röskunin', h: 'Herbergin missa hlutverk sitt', x: 'Um 2,5% fólks eru með söfnunaráráttu og hún er jafn algeng hjá konum og körlum.', r: ['rask_sof_tidni'], vissa: 'stadfest' },
      { n: 'Hætta', h: 'Dyr og gluggar lokast', x: 'Eldhætta, byltur og einangrun aukast. Að tæma heimilið í einu áhlaupi leysir ekki vandann.', r: ['rask_sof_ham'], vissa: 'liklegt' },
      { n: 'Meðferð', h: 'Eitt valið í einu', x: 'Fólk æfir ákvarðanir og að þola óþægindin. Einkenni minnka en hverfa sjaldan alveg.', r: ['rask_sof_ham'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Kassarnir eru táknmynd fyrir hluti sem ekki næst að ákveða um.',
  },
  einkenni: [
    { id: 'henda', n: 'Getur ekki hent', p: pt('gyrdill'), x: 'Gamlar kvittanir eru jafn erfiðar og erfðagripir.', kedja: ['Netið sem metur mikilvægi er ofvirkt.', 'Allt virðist skipta máli.'], r: ['rask_sof_heili'] },
    { id: 'fullt', n: 'Fullt heimili', p: pt('hond'), x: 'Ekki er hægt að elda, sofa eða setjast þar sem það á að vera hægt.', kedja: ['Meira kemur inn en fer út.', 'Hver ákvörðun er sett á bið.'], r: ['rask_sof_tidni'] },
    { id: 'tengsl', n: 'Tengsl við hluti', p: pt('hjarta'), x: 'Hluturinn geymir minningu eða gæti nýst einhverjum.', kedja: ['Hluturinn vekur sterka tilfinningu.', 'Að henda honum er eins og að missa eitthvað.'], r: ['rask_sof_heili'] },
    { id: 'skomm', n: 'Enginn fær að koma', p: pt('framheili'), x: 'Fólk hættir að bjóða heim vegna skammar.', kedja: ['Bunkarnir vaxa.', 'Einangrunin eykst.'], r: ['rask_sof_ham'] },
  ],
  maeling: {
    h: 'Safn eða söfnunarárátta?', x: 'Safnari raðar og sýnir. Í söfnunaráráttu ráða hlutirnir rýminu.', r: ['rask_sof_tidni'],
    lidir: [
      { id: 'henda', n: 'Að losa sig við hluti', heil: 'Stundum erfitt.', x: 'Alltaf erfitt, óháð verðmæti hlutarins.', r: ['rask_sof_heili'], s: 0.5 },
      { id: 'rymi', n: 'Rými', heil: 'Herbergi nýtast.', x: 'Rúm, eldavél eða bað er ekki nothæft vegna hluta.', r: ['rask_sof_tidni'], s: 0.5 },
      { id: 'annad', n: 'Aðrar skýringar', heil: 'Engar.', x: 'Heilaskaði, heilabilun, þunglyndi og árátta geta líka valdið söfnun.', r: ['rask_sof_heili'], s: 0.75 },
    ],
  },
  kedja: ['Hlutur sem þarf að velja um', 'Ákvarðananetið gefur sterkt merki', 'Vanlíðan og efi', 'Hluturinn er geymdur og léttirinn festir vanann'],
  lyf: [],
  inngrip: [
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 1, an: 2, med: 4, h: 'Ákvarðanir æfðar heima', x: 'Einkenni minnkuðu mikið í samantekt en flestir voru samt enn með talsverð einkenni eftir á.', r: ['rask_sof_ham'], vissa: 'stadfest' },
    { id: 'minna', n: 'Minna inn', hlekkur: 0, an: 1, med: 4, h: 'Færri hlutir til að velja um', x: 'Hluti meðferðar er að æfa sig í að taka ekki með heim.', r: ['rask_sof_ham'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Undirflokkur áráttu', adur: 'Söfnun var talin eitt einkenni áráttu- og þráhyggjuröskunar.', nu: 'Hún er sérstök röskun í DSM-5 og ICD-11. Virkni heilans er önnur en í áráttu- og þráhyggjuröskun.', vissa: 'stadfest', r: ['rask_sof_heili'] },
    { n: 'Allsherjartiltekt', adur: 'Best er að henda öllu fyrir manneskjuna.', nu: 'Ákvörðunin sjálf er vandinn og hana þarf að æfa.', vissa: 'liklegt', r: ['rask_sof_ham'] },
  ],
  spurn: [
    { q: 'Hvenær var netið ofvirkt hjá fólki með söfnunaráráttu?', o: ['Þegar það átti að henda eigin hlutum', 'Þegar það svaf', 'Þegar það sá hluti annarra', 'Þegar það borðaði'], x: 'Við hluti annarra var virknin minni en hjá öðrum.', r: ['rask_sof_heili'] },
    { q: 'Hvaða svæði voru þetta?', o: ['Gyrðilbörkur og eyjarbörkur', 'Litli heili og mæna', 'Hnakkablað og augu', 'Mænukylfa og brú'], x: 'Þau meta hve mikilvægt eitthvað er.', r: ['rask_sof_heili'] },
    { q: 'Hve algeng er söfnunarárátta?', o: ['Um 2,5%', 'Um 0,01%', 'Um 20%', 'Um 40%'], x: 'Hún er jafn algeng hjá konum og körlum.', r: ['rask_sof_tidni'] },
    { q: 'Hvers vegna dugar allsherjartiltekt ekki?', o: ['Ákvörðunin sjálf er enn jafn erfið', 'Kassarnir eru of þungir', 'Hún er bönnuð', 'Hún skemmir heilann'], x: 'Meðferðin þjálfar ákvarðanir.', r: ['rask_sof_ham'] },
  ],
  visb: ['Maður sefur í stofusófanum því rúmið er fullt af kössum.', 'Hann getur ekki hent gömlum dagblöðum.', 'Honum líður illa í líkamanum þegar aðrir reyna að taka til.', 'Hann segir að hvert blað gæti skipt máli.'],
}
