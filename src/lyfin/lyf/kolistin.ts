import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#b48cff'

export const kolistin: Lyfjagogn = {
  id: 'kolistin', n: 'Kólistín', efni: 'Kólistín (pólýmýxín E)', flokkur: 'syking', lina: 'Bakteríur sem eru ónæmar fyrir flestum lyfjum', litur: LYF,
  systur: [['Pólýmýxín B'], 'GG 1538'],
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið í æð', x: 'Kólistín frásogast ekki úr þörmunum. Við alvarlega sýkingu er það því gefið í æð, sem kólistímetat.', b: 'GG 1539', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'lungu', n: 'Lungu', h: 'Þar sem sýkingin er', x: 'Lyfið er helst notað við lungnabólgu og sýkingu í blóði hjá fólki á sjúkrahúsi. Þar eru bakteríur sem önnur lyf ráða ekki lengur við.', b: 'GG 1539', r: ['colaida'], vegur: 'lungu', merki: 'Lungun', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila því', x: 'Nýrun hreinsa lyfið úr blóðinu. Ef nýrun starfa illa safnast það upp, og þá þarf minna af því.', b: 'GG 1539', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Gram-neikvæðar bakteríur deyja', an: { h: 'Bakteríur sem standast flest lyf', x: 'Acinetobacter, Pseudomonas og Klebsiella geta orðið ónæmar fyrir nær öllum sýklalyfjum. Þá er gripið aftur til kólistíns, þótt það skaði nýrun.', b: 'GG 1539; RD 659' }, med: { h: 'Ytri himnan lekur', x: 'Kólistín er jákvætt hlaðið og festist við lípíð A í ytri himnu bakteríunnar. Það virkar eins og sápa: himnan opnast og innihaldið lekur út. Lyfið virkar aðeins á gram-neikvæðar bakteríur.', b: 'GG 1538, 1539' } },
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], m: 'Annað lyf með hjálpaði ekki', an: { h: 'Alvarleg sýking', x: 'Í rannsókn á 406 manns með sýkingu í blóði eða lungum gekk meðferðin ekki upp hjá 79 af 100 á kólistíni einu.', r: ['colaida'] }, med: { h: 'Meropenem bætti engu við', x: 'Þegar meropenemi var bætt við gekk meðferðin ekki upp hjá 73 af 100. Munurinn var ekki marktækur.', r: ['colaida'] } },
    { id: 'tharmar', n: 'Þarmar', p: [0.6, 1.1, 0.9], hl: -60, lif: ['ristill'], m: 'Ónæmi getur flust á milli baktería', an: { h: 'Gen sem bakteríur skiptast á', x: 'Árið 2016 var sagt frá geninu mcr-1 í E. coli úr svíni í Kína. Það situr á plasmíði sem bakteríur geta afhent hver annarri. Það fannst líka í 1 af 100 sýnum frá sjúklingum.', r: ['colmcr'] }, med: { h: 'Lyfið nær ekki taki', x: 'Ensímið sem genið býr til breytir lípíði A. Þá festist kólistín ekki og verkar ekki.', r: ['colmcr'] } },
  ],
  auka: [
    { id: 'nyru', n: 'Nýrnaskaði', p: [0.55, 2.35, 0.1], kort: 'nyru', alv: true, tala: '30 af 100', hopur: '124 manns á kólistíni einu í rannsókn á alvarlegum sýkingum. Með meropenemi líka voru það 20 af 100.', rh: ['colaida'], h: 'Nýrnapíplurnar skaðast', x: 'Kólistín getur valdið bráðum skaða á nýrnapíplum. Því er reynt að gefa það ekki með öðrum lyfjum sem skaða nýrun, eins og amínóglýkósíðum.', b: 'GG 1539; Go 392' },
    { id: 'vodvar', n: 'Vöðvamáttleysi', p: [-0.95, 3.9, 0.4], alv: true, tala: 'Tíðni óþekkt', h: 'Boð frá taugum ná ekki til vöðva', x: 'Lyfið truflar taugamót við vöðva. Vöðvar verða máttlausir og öndun getur stöðvast. Dofi, svimi og óskýrt tal geta líka komið.', b: 'GG 1539; Go 829' },
  ],
  spurn: [
    { q: 'Hvar festist kólistín?', o: ['Á lípíð A í ytri himnu baktería', 'Á ríbósóm baktería', 'Á frumuvegg gram-jákvæðra baktería', 'Á DNA-gýrasa'], x: 'Ytri himnan lekur og bakterían deyr.', b: 'GG 1539' },
    { q: 'Hvers vegna er kólistín ekki fyrsta val?', o: ['Það skaðar nýrun', 'Það virkar ekki á neinar bakteríur', 'Það er aðeins til sem tafla', 'Það brotnar niður í lifrinni'], x: 'Það er notað þegar önnur lyf duga ekki.', b: 'GG 1539' },
    { q: 'Hvað gerir genið mcr-1?', o: ['Bakterían verður ónæm fyrir kólistíni', 'Bakterían framleiðir kólistín', 'Lyfið kemst betur inn', 'Nýrun skila lyfinu hraðar'], x: 'Ensímið breytir lípíði A svo lyfið festist ekki.', r: ['colmcr'] },
  ],
}
