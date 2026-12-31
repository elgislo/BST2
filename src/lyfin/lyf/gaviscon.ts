import { KVID, MUNN } from '../aukaverkanir'
import { munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LITUR = '#bcd4ff', HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }
export const gaviscon: Lyfjagogn = {
  id: 'gaviscon', n: 'Gaviscon', efni: 'Natríumalgínat', flokkur: 'melting', lina: 'Brjóstsviði og bakflæði', litur: LITUR, stadbundid: 'Algínatið verkar í maganum og fer ekki í blóðið', ekkiBlod: true,
  ferd: [
    { ...munnur('Mixtúra eða tuggutafla', 'Virka efnið er algínat, löng sykurkeðja úr brúnþörungum. Með því eru matarsódi og oft kalk.', ['gavvasi']) },
    { id: 'magi', n: 'Magi', h: 'Hér á lyfið að verka', x: 'Í sýrunni verður það að hlaupi á nokkrum sekúndum til mínútum. Hlaupið flýtur og getur setið í maganum í nokkra tíma.', r: ['gavyfir', 'gavvasi'], vegur: 'magi', fra: 'virkt', til: 'virkt', lif: ['magi'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer í gegn eins og trefjar', x: 'Sameindirnar eru of stórar til að frásogast. Verkunin er því ekki háð því að lyfið komist í blóðið.', r: ['gavvasi'], vegur: 'tharmar', fra: 'virkt', til: 'ovirkt', lif: SMA },
    { id: 'ristill', n: 'Ristill', h: 'Bakteríur geta melt það', x: 'Í tilraunaglasi brutu þarmabakteríur úr fólki algínat niður í stuttar fitusýrur. Afgangurinn fer út með hægðum.', r: ['gavbakt'], vegur: 'ristill', fra: 'ovirkt', til: 'ovirkt', lif: ['risristill', 'thverristill', 'fallristill'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Hlaupið', g: 'vefur', sena: 'Hlaupid', horn: HORN, ked: 'hlaup', rofi: ['Í flöskunni', 'Í magasýru'], h: 'Vökvi verður að hlaupi', x: 'Sýran losar kalsíum úr kalkinu. Það sest í holur á milli keðjanna og læsir þeim saman. Sýran breytir líka matarsóda í koltvísýring, sem festist í hlaupinu sem loftbólur.', r: ['gavhlaup', 'gaveggja', 'gavvasi'], an: ['Langar sykurkeðjur í vatni', 'Keðjurnar eru hlaðnar og ýta hver annarri frá sér. Natríum er á sveimi í kring og lyfið er fljótandi.', undefined, ['gavhlaup']], lykill: [[LITUR, 'Algínat'], ['#ffb45a', 'Natríum'], ['#6fe0a0', 'Kalsíum'], ['#e6ff4a', 'Sýra']], smatt: [['Keðjurnar eru reiknaðar atóm fyrir atóm eftir mældum málum. Uppröðunin er kölluð eggjabakkinn, því kalsíumið situr eins og egg í bakka.', ['gaveggja']]] },
    { t: 'Flekinn', g: 'vefur', sena: 'Flekinn', horn: HORN, ked: 'fleki', h: 'Hlaupið flýtur upp og leggst yfir', x: 'Loftbólurnar gera hlaupið létt. Það flýtur efst í maganum, þar sem sýran er næst vélindanu, og ýtir henni neðar.', r: ['gavyfir', 'gavvasi', 'gavstad'], an: ['Sýran liggur ofan á matnum', 'Matur dregur úr sýrunni í kringum sig. Eftir máltíð kemur ný sýra og leggst ofan á. Þetta lag heitir sýruvasi og er rétt undir vélindanu.', undefined, ['gavvasi']], lykill: [['#b98a54', 'Matur'], ['#e6ff4a', 'Sýra'], [LITUR, 'Lyfið', { medLyfi: true }]], smatt: [['Hjá tíu manns með bakflæði var sýruvasinn um 2,5 cm djúpur eftir fituríka máltíð.', ['gavvasi']], ['Lögin eru skýrari hér en í raun.', ['gavvasi']]] },
    { t: 'Bakflæðið', g: 'vefur', sena: 'Skvettan', hluti: 'Fjoldi', horn: HORN, h: 'Flekinn er fyrir', x: 'Lyfið lokar ekki hringvöðvanum. Þegar hann slaknar er það flekinn sem þrýstist að opinu en ekki sýran.', r: ['gavyfir', 'gavvasi'], an: ['Sýra skvettist upp', 'Hringvöðvinn neðst í vélindanu slaknar stundum þegar hann á ekki að gera það. Sýran fer þá upp og brennir slímhúðina.', '462'], lykill: [['#b98a54', 'Matur'], ['#e6ff4a', 'Sýra'], [LITUR, 'Lyfið', { medLyfi: true }]], smatt: [['Línuritið sýnir hve oft sýra fór upp á tveimur tímum eftir mat, að miðgildi. Aðeins 16 manns tóku þátt, öll með þindarslit. Báðir hópar fengu sýrubindandi lyf en annar líka algínat.', ['gavstad']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    hlaup: [['Keðjurnar eru lausar í vatni.', 'Natríum er á sveimi í kring.', 'Lyfið rennur auðveldlega.'], ['Sýran losar kalsíum.', 'Kalsíum læsir keðjunum saman.', 'Loftbólur verða til.', 'Þær festast í hlaupinu.']],
    fleki: [['Matur fyllir magann.', 'Hann dregur úr sýrunni.', 'Ný sýra leggst ofan á.', 'Hún er rétt undir vélindanu.'], ['Mixtúran lendir í sýrunni.', 'Hún verður að hlaupi.', 'Loftbólur lyfta því.', 'Flekinn ýtir sýrunni neðar.']],
  },
  ahrif: [
    { id: 'velinda', n: 'Brjóstsviði', p: [0.1, 4.2, 0.1], hl: -100, lif: ['velinda'], d: 48 - 33, m: 'Skárri hjá 48%', an: { h: '33 af 100 skánaði nokkuð', x: 'Svo margir fundu greinilegan mun á brjóstsviða og nábít eftir viku á lyfleysu.', b: '462', r: ['gavtafla'] }, med: { h: '48 af 100 skánaði nokkuð', x: 'Þetta var vikulöng rannsókn á 424 manns sem tóku tuggutöflur með algínati og sýrubindandi efnum.', r: ['gavtafla'] } },
    { id: 'magi', n: 'Sýruvasinn', p: [0.85, 2.6, 0.5], hl: 100, lif: ['magi'], m: 'Færist neðar', an: { h: 'Sýran nær upp að lokunni', x: 'Hjá 8 af 10 með bakflæði náði sýran alveg upp í hringvöðvann eftir máltíð.', r: ['gavvasi'] }, med: { h: 'Fjær vélindanu hjá 6 af 8', x: 'Hringvöðvinn sjálfur breyttist lítið. Flekinn ýtti sýrunni frá.', r: ['gavvasi'] } },
    { id: 'ppi', n: 'Með sýruhemjandi lyfi', p: [0.35, 2.15, 0.6], hl: -90, lif: ['magi'], m: 'Ólíkar niðurstöður', med: { h: 'Óvíst hvort það bætir við', x: 'Í rannsókn á 262 manns sem fundu enn fyrir einkennum skánaði 51 af 100 með lyfinu og 48 af 100 með lyfleysu. Í annarri, með 136 manns, hafði lyfið aðeins vinninginn.', r: ['gavppi', 'gavppi2'] } },
    { id: 'pepsin', n: 'Pepsín og gall', p: [0.08, 5.1, 0.2], hl: 100, lif: ['velinda'], m: 'Festist í hlaupinu', an: { h: 'Fleira en sýra getur skaðað', x: 'Ensímið pepsín og gallsýrur geta borist upp með sýrunni og ert vélindað.', r: ['gavpepsin'] }, med: { h: 'Hlaupið fangar hluta þeirra', x: 'Þetta sást í tilraunaglasi. Ekki er vitað hve mikið það skiptir í fólki.', r: ['gavpepsin'] } },
    { id: 'lyf', n: 'Önnur lyf', p: [0.2, 1.75, 0.9], hl: 100, lif: SMA, m: 'Geta nýst verr', med: { h: 'Kalsíum getur bundið önnur lyf', x: 'Tetrasýklín binst kalsíum og verður að torleystu efni. Þá kemst minna af sýklalyfinu í blóðið.', b: 'GG 1523' } },
  ],
  auka: [
    { id: 'einhver', n: 'Aukaverkanir í heild', p: KVID, tala: 'Enginn marktækur munur', hopur: '424 manns í viku, borið saman við lyfleysu.', rh: ['gavtafla'], h: 'Lyfið þolist yfirleitt vel', x: 'Lyfið verkar í meltingarveginum og óþægindin eru helst þar.', r: ['gavtafla'] },
    { id: 'haegd', n: 'Hægðatregða', kort: 'einhver', tala: '20 af 100', hopur: '50 barnshafandi konur á algínati í tvær vikur. Með öðru sýrubindandi lyfi voru það 26 af 100.', rh: ['gavmed'], h: 'Hægðirnar verða harðari', x: 'Enginn hópur fékk lyfleysu. Hægðatregða er algeng á meðgöngu og því óvíst hvað lyfið á mikinn þátt í henni.', r: ['gavmed'] },
    { id: 'bragd', n: 'Kalkbragð', p: MUNN, tala: '22 af 100', hopur: '50 barnshafandi konur á algínati í tvær vikur. Með öðru sýrubindandi lyfi voru það 14 af 100.', rh: ['gavmed'], h: 'Bragð eins og af krít', x: 'Þetta var algengasta kvörtunin í rannsókninni.', r: ['gavmed'] },
    { id: 'loft', n: 'Uppþemba og ógleði', kort: 'einhver', tala: 'Tíðni ekki gefin upp', hopur: 'Samantekt á rannsóknum á meðgöngu.', rh: ['gavmedg'], h: 'Koltvísýringur losnar í maganum', x: 'Loftið heldur flekanum á floti en getur líka valdið þembu.', r: ['gavmedg', 'gavyfir'] },
    { id: 'salt', n: 'Mikið natríum', p: [0.25, 4.3, 0.6], alv: true, tala: 'Um 0,2 g í 20 ml af einni gerð', hopur: 'Reiknað úr magni algínats og matarsóda í mixtúrunni.', rh: ['gavvasi'], h: 'Natríumið fer í blóðið', x: 'Í breskri rannsókn höfðu önnur lyf sem innihalda mikið natríum tengsl við háan blóðþrýsting og heilablóðfall. Gaviscon var ekki skoðað sérstaklega.', b: 'RD 399', r: ['gavsalt'] },
  ],
  spurn: [
    { q: 'Hvernig dregur Gaviscon úr bakflæði?', o: ['Það myndar fljótandi fleka ofan á magainnihaldinu', 'Það slekkur á prótónudælunni', 'Það lokar H2-viðtökum', 'Það herðir hringvöðvann'], x: 'Hringvöðvinn breytist lítið. Flekinn er fyrir þegar hann slaknar.', r: ['gavyfir', 'gavvasi'] },
    { q: 'Hvað heldur algínatkeðjunum saman í hlaupinu?', o: ['Kalsíum', 'Natríum', 'Klóríð', 'Járn'], x: 'Kalsíumið situr í holum á milli keðjanna eins og egg í bakka.', r: ['gaveggja'] },
    { q: 'Af hverju flýtur flekinn?', o: ['Koltvísýringur lokast inni í honum', 'Hann er úr fitu', 'Maginn blæs hann upp', 'Hann er heitari en maturinn'], x: 'Loftið verður til þegar sýran hittir matarsódann.', r: ['gavyfir', 'gavvasi'] },
    { q: 'Hvað er sýruvasi?', o: ['Lag af sýru ofan á matnum', 'Poki utan á maganum', 'Blaðra með dælum í sýrufrumu', 'Sár í skeifugörn'], x: 'Hann er rétt undir vélindanu og myndast eftir máltíð.', r: ['gavvasi'] },
  ],
}
