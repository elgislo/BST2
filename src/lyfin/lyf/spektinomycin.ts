import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#ffb27a'

export const spektinomycin: Lyfjagogn = {
  id: 'spektinomycin', n: 'Spektínómýcín', efni: 'Spektínómýcín', flokkur: 'syking', lina: 'Lekandi', litur: LYF,
  ferd: [
    { id: 'vodvi', n: 'Vöðvi', h: 'Ein sprauta djúpt í vöðva', x: 'Lyfið er gefið í einni sprautu. Það frásogast hratt úr vöðvanum og nær hámarki í blóði eftir um klukkustund.', b: 'GG 1538', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það binst lítið prótínum í blóðinu.'), b: '367; GG 1538' },
    { id: 'nyru', n: 'Út aftur', h: 'Allt fer út með þvaginu', x: 'Allur skammturinn er kominn út með þvaginu innan tveggja sólarhringa.', b: 'GG 1538', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lekandi', n: 'Þvagrás', p: [0, -0.45, 0.6], hl: 80, lif: ['thvagbladra'], d: 8, m: 'Lekandabakterían hættir að vaxa', an: { h: 'Lekandi sem stenst önnur lyf', x: 'Lyfið er aðeins notað við lekanda, þegar bakterían er ónæm fyrir fyrstu lyfjunum eða ekki má gefa þau. Það virkar ekki á klamydíu eða sárasótt sem getur fylgt.', b: 'GG 1538' }, med: { h: 'Ríbósómið stöðvast', x: 'Lyfið binst við smærri hluta ríbósómsins í bakteríunni og stöðvar prótínsmíðina. Ólíkt amínóglýkósíðum drepur það ekki bakteríuna, heldur hindrar vöxt hennar.', b: 'GG 1538; RD 653' } },
    { id: 'hals', n: 'Háls', p: [0, 6.0, 0.6], hl: 90, m: 'Virkar verr í hálsi', an: { h: 'Lekandi getur líka verið í kokinu', x: 'Bakterían getur sýkt kokið.', b: 'GG 1538' }, med: { h: 'Síðri árangur', x: 'Lyfið virkar verr á lekanda í kokinu. Því þarf að athuga hvort sýkingin sé farin.', b: 'GG 1538' } },
  ],
  auka: [
    { id: 'stunga', n: 'Sársauki við stungu', p: [0.85, -2.6, 0.5], tala: 'Fáar aukaverkanir', h: 'Sprautan getur verið sár', x: 'Ein sprauta veldur fáum aukaverkunum, en hún getur verið sár.', b: 'GG 1538' },
    { id: 'hofud', n: 'Svimi og svefnleysi', p: HOFUD, tala: 'Hefur sést', h: 'Svimi, ógleði eða svefnleysi', x: 'Eftir einn skammt hefur sést svimi, ógleði og svefnleysi.', b: 'GG 1538' },
    { id: 'hud', n: 'Ofsakláði og hrollur', p: [2.1, 0.2, 0.5], tala: 'Hefur sést', h: 'Ofsakláði, hrollur og hiti', x: 'Þetta hefur líka sést eftir einn skammt.', b: 'GG 1538' },
  ],
  spurn: [
    { q: 'Við hverju er spektínómýcín notað?', o: ['Lekanda', 'Klamydíu', 'Sárasótt', 'Blöðrubólgu'], x: 'Það virkar ekki á klamydíu eða sárasótt.', b: 'GG 1538' },
    { q: 'Hvar binst lyfið?', o: ['Á smærri hluta ríbósómsins', 'Á frumuvegginn', 'Á ytri himnuna', 'Á DNA-gýrasa'], x: 'Prótínsmíðin stöðvast.', b: 'GG 1538' },
    { q: 'Hvernig er spektínómýcín ólíkt amínóglýkósíðum?', o: ['Það drepur ekki bakteríuna heldur stöðvar vöxtinn', 'Það er gleypt', 'Það virkar á gram-jákvæðar bakteríur', 'Það fer ekki í þvagið'], x: 'Það veldur heldur ekki rangri lesningu á mRNA.', b: 'GG 1538' },
  ],
}
