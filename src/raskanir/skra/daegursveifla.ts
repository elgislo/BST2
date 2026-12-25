import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffd24a', 'Birta'], ['#8fe0ff', 'Melatónín'], ['#6f8cff', 'Svefn'], ['#ff6a5a', 'Vekjaraklukka']]
export const daegursveifla: Roskun = {
  id: 'daegursveifla', n: 'Dægursveifluraskanir', flokkur: 'svefn', lina: 'Lífsklukkan er ekki í takti við daginn', litur: '#ffd24a', leit: 'seinkuð svefnþörf delayed sleep phase vaktavinna þotuþreyta jet lag social jetlag dægurklukka lífsklukka melatónín b-manneskja', hjalp: 'lidan', tenglar: [['Augað', '#/auga'], ['Svefnleysi', '#/raskanir/svefnleysi']],
  hvar: {
    h: 'Klukka á stærð við hrísgrjón', x: 'Í undirstúkunni er lífsklukkan. Birta stillir hana á hverjum degi. Smelltu á stað.', b: 'RD 509; Gu 623',
    stadir: [
      stad('auga', 'Nemur birtu', { h: 'Glugginn að klukkunni', x: 'Taugar úr sjónhimnunni fara beint í lífsklukkuna, framhjá sjóninni.', b: 'RD 509; Gu 623' }, { h: 'Birta á röngum tíma', x: 'Birta seint á kvöldin seinkar klukkunni. Yngri unglingar reyndust næmari fyrir kvöldbirtu en eldri.', r: ['rask_dag_ljos'] }, undefined, 210),
      stad('undirstuka', 'Klukkan er á eftir', { h: 'Gengur í um 24 tíma', x: 'Í myrkri er hringurinn að meðaltali 24 stundir og 11 mínútur. Birtan leiðréttir muninn.', r: ['rask_dag_period'] }, { h: 'Stillt á annan tíma', x: 'Klukkan gengur en er ekki í takti við skóla eða vinnu.', r: ['rask_dag_social'] }),
      stad('kongull', 'Melatónín losnar seint', { h: 'Losar melatónín', x: 'Mikið losnar á nóttunni og lítið á daginn.', b: 'RD 509' }, { h: 'Nóttin byrjar seinna', x: 'Hjá fólki með seinkaða svefnþörf hækkar melatónín síðar en háttatíminn á að vera.', r: ['rask_dag_mela'] }),
    ],
  },
  bilun: {
    sena: 'Klukkan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Melatónín og háttatími passa saman', x: 'Melatónín hækkar á kvöldin og svefninn kemur skömmu síðar.', b: 'RD 509' },
    sjuk: { h: 'Glaðvakandi á miðnætti', x: 'Klukkan er nokkrum tímum á eftir. Vekjaraklukkan hringir á miðri nóttu líkamans.', r: ['rask_dag_mela', 'rask_dag_social'], vissa: 'stadfest' },
  },
  framvinda: {
    sena: 'Klukkan', horn: HORN, lykill: LYKILL, heiti: 'Fimm myndir',
    stig: [
      { n: 'Í takti', h: 'Dagsbirtan stillir klukkuna', x: 'Birta að morgni ýtir klukkunni fram. Birta að kvöldi ýtir henni aftur.', b: 'RD 509', r: ['rask_dag_vakt'] },
      { n: 'Félagsþota', h: 'Eitt um helgar, annað á virkum dögum', x: 'Þá vantar svefn á virkum dögum og fólk sefur út um helgar. Þetta er algengast hjá unglingum og ungu fólki.', r: ['rask_dag_social'] },
      { n: 'Seinkuð svefnþörf', h: 'Svefninn er góður en kemur seint', x: 'Fólk sofnar seint og á mjög erfitt með að vakna. Í fríi hverfur vandinn að mestu.', r: ['rask_dag_mela'], vissa: 'stadfest' },
      { n: 'Vaktavinna', h: 'Vakað á móti klukkunni', x: 'Klukkan aðlagast sjaldan næturvöktum. Svefninn á daginn verður styttri og hætta á ýmsum sjúkdómum eykst.', r: ['rask_dag_vakt'], vissa: 'stadfest' },
      { n: 'Meðferð', h: 'Birta og melatónín á réttum tíma', x: 'Morgunbirta, dimmt kvöld og fastur háttatími færa klukkuna smám saman.', r: ['rask_dag_leid', 'rask_dag_mela'] },
    ],
    smatt: 'Skýringarmynd af einum sólarhring. Fólk er misjafnt og það er ekki röskun að vera kvöldmanneskja.',
  },
  einkenni: [
    { id: 'sofna', n: 'Sofnar seint', p: pt('auga'), x: 'Fólk liggur andvaka á kvöldin en sefur vel þegar svefninn kemur.', kedja: ['Melatónín hækkar ekki fyrr en seint.', 'Lífsklukkan er á eftir.', 'Birtan kom á röngum tíma eða klukkan er hæg að eðlisfari.'], r: ['rask_dag_mela'] },
    { id: 'vakna', n: 'Erfitt að vakna', p: pt('framheili'), x: 'Morgunninn er eins og mið nótt.', kedja: ['Melatónín er enn hátt.', 'Klukkan segir að það sé nótt.'], r: ['rask_dag_mela'] },
    { id: 'magi', n: 'Magaóþægindi á vöktum', p: pt('magi'), x: 'Matur um miðja nótt fer illa í marga.', kedja: ['Meltingin fylgir líka dægursveiflu.', 'Klukkan heldur að líkaminn sofi.'], r: ['rask_dag_vakt'] },
    { id: 'mistok', n: 'Dottar á vakt', p: pt('stofn'), x: 'Athyglin er minnst undir morgun.', kedja: ['Vökuboðin frá klukkunni eru veikust þá.', 'Svefnþörfin hefur safnast upp alla nóttina.'], r: ['rask_dag_vakt'] },
  ],
  maeling: {
    h: 'Hvernig sést þetta?', x: 'Aðalatriðið er hvort svefninn sé góður þegar fólk fær að ráða tímanum sjálft.', r: ['rask_dag_mela', 'rask_dag_social'],
    lidir: [
      { id: 'dagbok', n: 'Svefndagbók', heil: 'Svipaður háttatími alla daga.', x: 'Munurinn á virkum dögum og frídögum er mikill.', r: ['rask_dag_social'], s: 0.25 },
      { id: 'ur', n: 'Hreyfimælir', heil: 'Kyrrt frá um 23 til 7.', x: 'Armband sýnir að kyrrðin byrjar mörgum tímum síðar.', r: ['rask_dag_mela'], s: 0.5 },
      { id: 'mela', n: 'Melatónín í munnvatni', heil: 'Hækkar um kvöldið.', x: 'Hækkunin kemur seinna en óskaður háttatími.', r: ['rask_dag_mela'], s: 0.5 },
    ],
  },
  kedja: ['Birta á röngum tíma', 'Lífsklukkan færist til', 'Melatónín losnar á röngum tíma', 'Svefn og dagskrá rekast á'],
  lyf: [],
  inngrip: [
    { id: 'birta', n: 'Ljósameðferð', hlekkur: 0, an: 2, med: 4, h: 'Birta strax að morgni', x: 'Björt birta eftir að fólk vaknar færir klukkuna framar. Mælt er með henni fyrir börn og unglinga með seinkaða svefnþörf.', r: ['rask_dag_leid'], vissa: 'liklegt' },
    { id: 'melatonin', n: 'Melatónín', hlekkur: 2, an: 2, med: 4, h: 'Merki um að nóttin sé komin', x: 'Melatónín sest á viðtaka í lífsklukkunni. Í rannsókn sofnaði fólk um hálftíma fyrr með því og föstum háttatíma.', b: 'RD 509', r: ['rask_dag_mela'], vissa: 'stadfest' },
    { id: 'dagskra', n: 'Föst dagskrá', hlekkur: 3, an: 2, med: 4, h: 'Sami tími alla daga', x: 'Fastur háttatími heldur klukkunni á sínum stað. Hann var hluti af meðferðinni í rannsókninni á melatóníni.', r: ['rask_dag_mela'] },
  ],
  breytt: [
    { n: 'Letin í unglingum', adur: 'Unglingar vaka fram eftir af því þeir nenna ekki að sofa.', nu: 'Lífsklukkan seinkar sér á unglingsárum. Kvöldbirta getur ýtt enn frekar undir það.', vissa: 'stadfest', r: ['rask_dag_ljos'] },
    { n: '25 stunda klukka', adur: 'Lífsklukka fólks var sögð ganga í um 25 tíma.', nu: 'Nákvæmar mælingar í daufu ljósi sýndu 24,18 stundir að meðaltali. Eldri tilraunir voru truflaðar af ljósi.', vissa: 'stadfest', r: ['rask_dag_period'] },
  ],
  spurn: [
    { q: 'Hvað stillir lífsklukkuna á hverjum degi?', o: ['Birta í augun', 'Blóðsykur', 'Súrefni í blóði', 'Hljóð'], x: 'Taugar fara beint úr sjónhimnunni í klukkuna í undirstúkunni.', b: 'RD 509; Gu 623' },
    { q: 'Hvað gerir björt birta seint á kvöldin?', o: ['Seinkar klukkunni', 'Flýtir klukkunni', 'Stöðvar klukkuna', 'Hefur engin áhrif'], x: 'Morgunbirta hefur öfug áhrif.', r: ['rask_dag_vakt'] },
    { q: 'Hvernig er svefninn í seinkaðri svefnþörf þegar fólk ræður tímanum?', o: ['Yfirleitt góður', 'Mjög slitinn', 'Aðeins draumsvefn', 'Enginn djúpsvefn'], x: 'Vandinn er tímasetningin, ekki svefninn sjálfur.', r: ['rask_dag_mela'] },
    { q: 'Hvaðan losnar melatónín á nóttunni?', o: ['Úr heilakönglinum', 'Úr skjaldkirtlinum', 'Úr nýrnahettunum', 'Úr litla heila'], x: 'Lífsklukkan segir honum hvenær það er nótt.', b: 'RD 509' },
  ],
  visb: ['17 ára nemi mætir of seint nær alla morgna.', 'Í jólafríinu sefur hann vel og er hress.', 'Hann sofnar ekki fyrr en klukkan þrjú þótt hann leggist fyrr.', 'Melatónínið hækkar mörgum tímum seinna en hjá flestum.'],
}
