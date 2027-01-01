import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#ff8fb0'

export const syklofosfamid: Lyfjagogn = {
  id: 'syklofosfamid', n: 'Sýklófosfamíð', efni: 'Sýklófosfamíð', flokkur: 'krabbi', lina: 'Eitilfrumukrabbamein, brjóstakrabbamein og sjálfsofnæmi', litur: LYF,
  systur: [['Ífosfamíð', 'Klórambúsíl', 'Melfalan', 'Bendamústín'], 'RD 722'],
  ferd: [
    { ...munnur('Töflur eða í æð', 'Lyfið er óvirkt eins og það er gefið. Þess vegna skaðar það ekki slímhúð meltingarvegarins á leiðinni.'), b: '462; RD 131, 722' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyfið frásogast vel úr þörmunum.', b: 'GG 1683', vegur: 'tharmar', fra: 'tafla', til: 'ovirkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin virkjar það', x: 'Ensím í lifrinni, einkum CYP2B6, breyta lyfinu í milliefni. Það berst með blóðinu til frumnanna og klofnar þar í virka efnið og akróleín.', b: 'GG 1683; RD 134, 722', vegur: 'lifur', fra: 'ovirkt', til: 'virkt', lif: ['lifur'] },
    { ...hjarta(' Mest er af lyfinu í blóði klukkutíma eftir töflu.'), b: '367; GG 1683' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'eitlar', n: 'Eitlar', p: [-0.95, 3.9, 0.4], hl: -80, lif: [], m: 'DNA krabbameinsfrumunnar límist saman', an: { h: 'Frumur sem skipta sér hratt', x: 'Krabbameinsfrumur þurfa að afrita DNA sitt aftur og aftur.', b: 'RD 721' }, med: { h: 'Þverbönd í DNA', x: 'Virka efnið hefur tvo arma sem festast hvor við sinn guanín-basann. DNA-strengirnir límast saman og fruman getur ekki afritað þá. Hún deyr í stýrðum frumudauða.', b: 'RD 721, 723' } },
    { id: 'brjost', n: 'Brjóst', p: [0.55, 3.6, 0.9], hl: 90, lif: [], m: 'Hluti af samsettri meðferð', an: { h: 'Mörg krabbamein', x: 'Lyfið verkar á eitilfrumukrabbamein, brjósta- og eggjastokkakrabbamein og æxli í börnum.', b: 'GG 1683' }, med: { h: 'Með öðrum lyfjum', x: 'Eftir skurðaðgerð við brjóstakrabbameini er það oft gefið með doxórúbisíni og taxani.', b: 'GG 1683' } },
    { id: 'nyru', n: 'Nýru', p: [-0.6, 1.95, 0.5], hl: -90, lif: ['nyru'], m: 'Nýrnabólgan hjaðnar', an: { h: 'Rauðir úlfar í nýrum', x: 'Í rauðum úlfum myndar ónæmiskerfið mótefni gegn eigin vef. Bólga í nýrum getur leitt til nýrnabilunar.', r: ['eurolupus'] }, med: { h: 'Ónæmisfrumum fækkar', x: 'Lyfið drepur eitilfrumur sem skipta sér og dregur úr bólgunni. Í evrópskri rannsókn komust 54 til 71% sjúklinga í bata í nýrunum.', r: ['eurolupus'] } },
    { id: 'onaemi', n: 'Ónæmiskerfið', p: [0.15, 2.2, 0.5], hl: 100, lif: ['milta'], m: 'Eitilfrumum fækkar', an: { h: 'Ónæmiskerfið ræðst á líkamann', x: 'Í sumum sjálfsofnæmissjúkdómum skaða eitilfrumur eigin vefi.', b: 'GG 1683' }, med: { h: 'Bælir ónæmiskerfið', x: 'Lyfið leggst einkum á eitilfrumur. Því er það líka notað við alvarlegum sjálfsofnæmissjúkdómum.', b: 'RD 722, 723; GG 1683' } },
  ],
  auka: [
    { id: 'blodra', n: 'Blæðing úr þvagblöðru', p: [0, -0.45, 0.6], alv: true, tala: 'Getur orðið alvarleg', h: 'Akróleín ertir blöðruna', x: 'Niðurbrotsefnið akróleín safnast í þvagið og veldur blæðandi blöðrubólgu. Mikill vökvi og lyfið mesna draga úr henni. Mesna bindur akróleín í skaðlaust efni án þess að draga úr áhrifum á krabbameinið.', b: 'RD 137, 722; GG 1683' },
    { id: 'mergur', n: 'Beinmergur', p: [0.25, 3.8, 0.6], alv: true, tala: 'Algengt', h: 'Færri hvít blóðkorn', x: 'Beinmergurinn bælist. Þá er meiri hætta á sýkingum.', b: 'RD 721, 722' },
    { id: 'magi', n: 'Ógleði og uppköst', p: KVID, tala: 'Algengt', h: 'Ógleði', x: 'Ógleði og uppköst eru meðal helstu aukaverkana. Hárlos og niðurgangur fylgja líka.', b: 'RD 721, 722' },
    { id: 'frjosemi', n: 'Frjósemi og nýtt krabbamein', p: [-0.1, -0.1, 0.25], alv: true, tala: 'Við langa notkun', h: 'Ófrjósemi og hvítblæði', x: 'Lyfið getur valdið ófrjósemi, skaðað fóstur og aukið hættu á hvítblæði síðar.', b: 'RD 721; GG 1683' },
  ],
  spurn: [
    { q: 'Hvers vegna skaðar sýklófosfamíð ekki slímhúð meltingarvegarins?', o: ['Það verður virkt fyrst í lifrinni', 'Það er gefið í æð', 'Það frásogast ekki', 'Magasýra óvirkjar það'], x: 'Það er forlyf.', b: 'RD 131' },
    { q: 'Hvað veldur blæðandi blöðrubólgu af sýklófosfamíði?', o: ['Akróleín', 'Kalsíum', 'Þvagsýra', 'Ammóníak'], x: 'Mesna bindur akróleín.', b: 'RD 722; GG 1683' },
    { q: 'Hvað gerir virka efnið við DNA?', o: ['Myndar þverbönd milli strengja', 'Klippir það í bita', 'Kemur í stað týmíns', 'Opnar það'], x: 'Fruman getur þá ekki afritað DNA.', b: 'RD 721' },
  ],
}
