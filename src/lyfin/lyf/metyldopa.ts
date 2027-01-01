import { HOFUD, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffb8d8'

export const metyldopa: Lyfjagogn = {
  id: 'metyldopa', n: 'Metýldópa', efni: 'Metýldópa', flokkur: 'hjarta', lina: 'Háþrýstingur á meðgöngu', litur: LYF, form: { forlyf: 'Metýldópa', virkt: 'Alfa-metýlnoradrenalín', ovirkt: 'Niðurbrotsefni' },
  ferd: [
    { ...munnur('Töflur', 'Lyfið er forlyf. Það verkar ekki fyrr en heilinn hefur breytt því.'), b: '462; GG 773, 774' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast hratt', x: 'Mest er af lyfinu í blóði eftir 2 til 3 klukkutíma.', b: 'GG 774', vegur: 'tharmar', fra: 'tafla', til: 'forlyf', lif: SMA },
    { ...hjarta(' Það helmingast í blóðinu á um tveimur klukkutímum, en verkunin varir í um sólarhring.'), b: '367; GG 774', fra: 'forlyf', til: 'forlyf' },
    { id: 'heili', n: 'Heilastofninn', h: 'Heilinn virkjar það', x: 'Í taugafrumum heilans verður lyfið að alfa-metýlnoradrenalíni. Það sest á alfa-2-viðtaka í heilastofninum. Þaðan berast færri boð út í semjutaugarnar. Það tekur 6 til 8 tíma og því kemur verkunin seint.', b: 'GG 774', vegur: 'heili', fra: 'forlyf', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Mest fer út með þvagi, um fjórðungur óbreyttur.', b: 'GG 774', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heilastofninn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Færri boð til æðanna', an: { h: 'Semjutaugar þrengja æðar', x: 'Heilastofninn sendir stöðug boð eftir semjutaugum sem halda æðunum þröngum.', b: 'GG 774' }, med: { h: 'Fölsk boðefni', x: 'Alfa-metýlnoradrenalín er geymt í taugaendunum í stað noradrenalíns. Það virkjar alfa-2-viðtaka sem draga úr boðunum. Æðarnar slakna og þrýstingur lækkar.', b: 'GG 774; RD 206' } },
    { id: 'legid', n: 'Meðganga', p: [-0.1, -0.1, 0.25], hl: -90, lif: ['leg'], m: 'Öruggt fyrir móður og fóstur', an: { h: 'Háþrýstingur á meðgöngu', x: 'Þegar blóðþrýstingur er hár á meðgöngu þarf lyfið að vera öruggt bæði fyrir móður og fóstur.', b: 'GG 774' }, med: { h: 'Löng reynsla', x: 'Lyfið hefur verið notað lengi á meðgöngu og reynst öruggt fyrir bæði móður og barn. Vegna aukaverkana er það lítið notað utan meðgöngu. Í yfirliti yfir 31 rannsókn á 3.485 konum helmingaði blóðþrýstingslyf, meðal annars metýldópa, hættuna á alvarlegum háþrýstingi. Þau breyttu litlu um meðgöngueitrun.', b: 'GG 773, 774', r: ['hathcoch'] } },
  ],
  auka: [
    { id: 'syfja', n: 'Syfja', p: HOFUD, tala: 'Algeng', h: 'Gengur oftast yfir', x: 'Syfjan minnkar oftast með tímanum. Sumir finna fyrir orkuleysi og stöku fá þunglyndi.', b: 'GG 774' },
    { id: 'munnur', n: 'Munnþurrkur', p: MUNN, tala: 'Kemur fyrir', h: 'Þurr munnur', x: 'Minni semjutaugavirkni getur þurrkað munninn.', b: 'GG 774' },
    { id: 'coombs', n: 'Mótefni á rauðkornum', p: [0.15, 2.2, 0.5], alv: true, tala: 'Minnst 20 af 100 eftir ár', h: 'Jákvætt Coombs-próf', x: 'Líkaminn myndar mótefni gegn Rh-mótefnavaka á eigin rauðkornum. Hjá 1 til 5 af hundraði þeirra springa rauðkornin og blóðleysi kemur. Það lagast á nokkrum vikum eftir að lyfinu er hætt.', b: 'GG 774' },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.75], alv: true, tala: 'Sjaldgæft', h: 'Lifrarskaði', x: 'Lifrarskaði, stundum með hita, er sjaldgæfur en getur verið alvarlegur.', b: 'GG 774' },
    { id: 'hjarta', n: 'Hægur hjartsláttur', p: HJ, alv: true, tala: 'Sjaldgæft', h: 'Hjartað hægir á sér', x: 'Hjartslátturinn getur orðið mjög hægur.', b: 'GG 774' },
  ],
  spurn: [
    { q: 'Hvers vegna kemur verkun metýldópa seint þótt það frásogist hratt?', o: ['Heilinn þarf að breyta því í virka efnið', 'Það frásogast hægt', 'Lifrin geymir það', 'Það verkar aðeins á nóttunni'], x: 'Lyfið er forlyf.', b: 'GG 774' },
    { q: 'Hvenær er metýldópa einkum notað?', o: ['Við háþrýsting á meðgöngu', 'Við hjartabilun', 'Við hjartsláttartruflunum', 'Við hjartaöng'], x: 'Það er öruggt fyrir móður og fóstur.', b: 'GG 773, 774' },
  ],
}
