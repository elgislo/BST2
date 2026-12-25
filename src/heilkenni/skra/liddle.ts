import type { Heilkenni } from '../gerd'

export const liddle: Heilkenni = {
  id: 'liddle', n: 'Liddle-heilkenni', lina: 'Göng í nýranu standa opin og þrýstingurinn hækkar', litur: '#d8806a', leit: 'liddle hár blóðþrýstingur kalíum enac amíloríð nýru arfgengt',
  skref: [
    {
      t: 'Göngin', h: 'Of mörg opin göng', x: 'Aftast í nýrnapípunni eru göng sem heita ENaC. Um þau fer natríum aftur inn í líkamann.', b: 'Gu 332, 409', r: ['lid_yfirlit'], vissa: 'stadfest', sena: 'Gongin',
      lykill: [['#e09a48', 'Natríum'], ['#4a9aa0', 'ENaC-göng']],
      kostir: [
        { n: 'Venjulega', x: 'Hormónið aldósterón stjórnar því hve mikið natríum er tekið upp.', b: 'Gu 332, 337' },
        { n: 'Í Liddle', x: 'Göngin eru of mörg og of virk. Natríum streymir inn þótt líkaminn þurfi það ekki.', b: 'Gu 409', r: ['lid_yfirlit'] },
      ],
    },
    {
      t: 'Halinn', h: 'Göngin eru ekki fjarlægð', x: 'Frumur skipta göngum út. Hali á göngunum segir til um hvenær þau eiga að fara.', r: ['lid_yfirlit'], vissa: 'stadfest', sena: 'Forgun',
      lykill: [['#4a9aa0', 'ENaC-göng'], ['#d8a858', 'Hali'], ['#e06050', 'Miði']],
      kostir: [
        { n: 'Heill hali', x: 'Ensím setur miða á halann. Þá dregur fruman göngin inn og brýtur þau niður.', r: ['lid_yfirlit'] },
        { n: 'Hala vantar', x: 'Í Liddle vantar bútinn sem ensímið þekkir. Göngin sitja áfram og hrannast upp.', r: ['lid_yfirlit'] },
      ],
    },
    {
      t: 'Þrýstingur', h: 'Saltið heldur í vatn', x: 'Vatn fylgir natríum. Þá verður meira blóð í æðunum og þrýstingurinn hækkar.', b: 'Gu 220, 409', vissa: 'stadfest', sena: 'Aedin',
      lykill: [['#e09a48', 'Natríum'], ['#5aa0d8', 'Vatn'], ['#d04850', 'Rauð blóðkorn']],
      kostir: [
        { n: 'Venjulega', x: 'Nýrun skila umframsalti út með þvagi.', b: 'Gu 332' },
        { n: 'Í Liddle', x: 'Saltið verður eftir. Blóðþrýstingur hækkar, oft þegar á unga aldri.', b: 'Gu 409', r: ['lid_yfirlit'] },
      ],
      smatt: 'Breytingin á æðinni er ýkt svo hún sjáist.',
    },
    {
      t: 'Líkt og ólíkt', h: 'Hormónið kemur upp um það', x: 'Þetta á allt sameiginlegt lágt kalíum. Blóðþrýstingur og aldósterón greina það að.', b: 'Gu 338, 409', r: ['lid_yfirlit'], vissa: 'stadfest', sena: 'Hormonin',
      kostir: [
        { n: 'Liddle', x: 'Hár þrýstingur en lítið aldósterón. Göngin þurfa ekki hormónið til að vera virk.', b: 'Gu 409', r: ['lid_yfirlit'] },
        { n: 'Conn', x: 'Hár þrýstingur og mikið aldósterón, til dæmis úr hnút í nýrnahettu.', b: 'Gu 220, 338' },
        { n: 'Bartter og Gitelman', x: 'Mikið aldósterón en þrýstingurinn er oftast lágur eða venjulegur því saltið tapast.', b: 'Gu 409', r: ['bar_flokkar'] },
      ],
      smatt: 'Súlurnar eru til skýringar og sýna ekki mældar tölur.',
    },
    {
      t: 'Meðferð', h: 'Að stífla göngin', x: 'Hér skiptir máli hvar lyfið virkar.', b: 'Gu 332, 409', r: ['lid_yfirlit'], vissa: 'stadfest', sena: 'Medferdin',
      lykill: [['#d04a3c', 'Amíloríð'], ['#e09a48', 'Natríum']],
      kostir: [
        { n: 'Amíloríð', x: 'Það sest beint í göngin. Minna natríum fer inn, þrýstingur lækkar og kalíum hækkar.', b: 'Gu 332, 409', r: ['lid_yfirlit'] },
        { n: 'Spírónólaktón', x: 'Það lokar viðtaka aldósteróns. Það hjálpar ekki hér því göngin eru opin án hormónsins.', b: 'Gu 332', r: ['lid_yfirlit'] },
      ],
      smatt: 'Tríamteren stíflar sömu göng og amíloríð.',
    },
    {
      t: 'Erfðir', h: 'Eitt breytt gen er nóg', x: 'Liddle erfist ríkjandi. Heilkennið er sjaldgæft.', r: ['lid_yfirlit', 'lid_kina'], vissa: 'liklegt', sena: 'Erfdir', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Barn foreldris', x: 'Helmingslíkur eru á að barn erfi breytta genið ef annað foreldrið hefur það.', r: ['lid_yfirlit'] },
        { n: 'Ungt fólk í Kína', x: 'Af 330 ungum með óútskýrðan háan blóðþrýsting voru 5 með Liddle.', r: ['lid_kina'] },
      ],
      smatt: 'Einkennin geta verið misjöfn. Í yfirliti frá 2018 höfðu 72 fjölskyldur fundist.',
    },
  ],
  breytt: [
    { n: 'Hormónið', adur: 'Hár þrýstingur með lágu kalíum minnti á of mikið aldósterón.', nu: 'Árið 1963 var lýst fjölskyldu með sömu merki en lítið aldósterón. Grunur beindist þá að nýranu sjálfu.', vissa: 'stadfest', r: ['lid_yfirlit'] },
    { n: 'Sönnunin', adur: 'Lengi var aðeins grunur um að bilunin væri í nýranu.', nu: 'Fyrsta konan sem var lýst fékk nýtt nýra 1989. Þá komust blóðþrýstingur og kalíum í lag. Genið fannst 1994.', vissa: 'stadfest', r: ['lid_yfirlit'] },
  ],
  spurn: [
    { q: 'Hvað er of virkt í Liddle-heilkenni?', o: ['ENaC-göng í nýranu', 'Skjaldkirtillinn', 'Insúlín', 'Ferjan í Henle-lykkjunni'], x: 'Natríum streymir inn um þau.', b: 'Gu 409' },
    { q: 'Hvers vegna eru göngin of mörg?', o: ['Þau eru ekki merkt til niðurbrots', 'Líkaminn fær of mikið kalíum', 'Aldósterón er of hátt', 'Nýrað er of stórt'], x: 'Bút vantar á hala ganganna.', r: ['lid_yfirlit'] },
    { q: 'Hvernig er aldósterón í Liddle?', o: ['Lágt', 'Mjög hátt', 'Það er ekki til', 'Sveiflast daglega'], x: 'Það greinir Liddle frá Conn-heilkenni.', b: 'Gu 409', r: ['lid_yfirlit'] },
    { q: 'Hvers vegna hækkar blóðþrýstingurinn?', o: ['Natríum heldur í vatn', 'Kalíum þykkir blóðið', 'Hjartað stækkar strax', 'Æðar rifna'], x: 'Meira blóð verður í æðunum.', b: 'Gu 220, 409' },
    { q: 'Hvers vegna hjálpar spírónólaktón ekki?', o: ['Göngin eru opin án aldósteróns', 'Það kemst ekki í blóðið', 'Það opnar göngin', 'Það er sýklalyf'], x: 'Amíloríð stíflar göngin sjálf.', b: 'Gu 332', r: ['lid_yfirlit'] },
    { q: 'Hvernig erfist Liddle?', o: ['Ríkjandi, eitt breytt gen er nóg', 'Víkjandi, tvö þarf til', 'Það erfist ekki', 'Aðeins með X-litningi'], x: 'Helmingslíkur eru hjá hverju barni.', r: ['lid_yfirlit'] },
  ],
}
