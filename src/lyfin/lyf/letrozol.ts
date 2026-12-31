import { HOFUD, MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#4aa8ff'

export const letrozol: Lyfjagogn = {
  id: 'letrozol', n: 'Letrózól', efni: 'Letrózól', serheiti: ['Femar'], flokkur: 'krabbi', lina: 'Brjóstakrabbamein með estrógenviðtaka', litur: LYF, form: { virkt: 'Letrózól', ovirkt: 'Óvirkt niðurbrotsefni' },
  systur: [['Anastrózól', 'Exemestan'], 'RD 721, 727'],
  ferd: [
    { ...munnur('Tafla einu sinni á dag', 'Notað eftir tíðahvörf, oft í mörg ár eftir að meinið hefur verið fjarlægt.', undefined), b: '462; GG 1760, 1762' },
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt kemst í blóðið', x: 'Lyfið frásogast hratt og nær hæstu þéttni eftir um klukkustund. Aðgengið er nær 100%.', b: 'GG 1762', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Lyfið helmingast á um 41 klukkustund. Það tekur 2 til 6 vikur að ná jafnvægi.'), b: '367; GG 1762' },
    { id: 'vefir', n: 'Fita og brjóst', h: 'Þar verður estrógenið til', x: 'Eftir tíðahvörf búa eggjastokkarnir lítið til. Þá kemur estrógenið mest frá arómatasa í fitu undir húð, vöðvum, lifur og sjálfu meininu.', b: 'GG 1761', vegur: 'vefir', merki: 'Fita og brjóst', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Lifrin og nýrun', x: 'CYP2A6 og CYP3A4 í lifrinni breyta lyfinu í óvirkt efni sem fer út með þvagi.', b: 'GG 1762', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Estrógen verður ekki til', x: 'Letrózól sest á hemhópinn í arómatasa og keppir við karlhormónin um sætið. Ensímið breytir þeim þá ekki í estrógen. Estrógenmyndun í líkamanum minnkar um 99%.', b: 'GG 1761, 1762', r: ['letbygg'], an: ['Arómatasi býr til estrógen', 'Ensímið breytir andróstenedíóni og testósteróni í estrón og estradíól. Meinið fær þá estrógen til að vaxa.', 'GG 1761'], smatt: [['Myndin sýnir exemestan, ekki letrózól. Engin bygging er til með letrózóli, svo hér er raunveruleg bygging arómatasa úr fylgju manna með exemestani, skyldu lyfi, skorin í tvennt.', ['letbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'letrozol', teg: 'ensim', kol: LYF, skali: 0.86, y: 0.25, litir: ['#c0a060', '#6a5226', '#e8d6a8'], n: ['Arómatasi', [1.3, 1.1, 0.4], 50], inn: ['#9fe0a0', 'Karlhormón'], ut: ['#ffd24a', 'Estrógen'], lyf: ['Exemestan, ekki letrózól', -110], fra: [-3, -1.6, 0.9], til: [3.1, 1.2, 0.9] },
  ahrif: [
    { id: 'brjost', n: 'Brjóst', p: [0.55, 4.05, 0.95], hl: 90, sv: 'blettur', d: 8, m: 'Meinið kemur sjaldnar aftur', an: { h: 'Estrógen ýtir undir vöxtinn', x: 'Mein með estrógenviðtaka vaxa þegar estrógen nær til þeirra.', b: 'GG 1761' }, med: { h: 'Betra en tamoxífen eitt sér', x: 'Lengra leið þar til meinið kom aftur og færri fengu mein í hitt brjóstið. Þegar lyfið var tekið eftir fimm ár af tamoxífeni lifðu fleiri án sjúkdóms en á lyfleysu.', b: 'GG 1762' } },
    { id: 'bein', n: 'Bein', p: [0.02, 1.6, -0.3], hl: 90, sv: 'blettur', d: 9, m: 'Beinið þynnist', med: { h: 'Niðurbrotið eykst', x: 'Án estrógens brjóta beinin sig hraðar niður. Fleiri greindust með beinþynningu og brotnuðu en á tamoxífeni. Bisfosfónöt koma í veg fyrir beintapið.', b: 'GG 1176, 1762' } },
    { id: 'nyrnahettur', n: 'Önnur hormón', p: [-0.35, 2.75, -0.1], hl: -90, m: 'Óbreytt', med: { h: 'Aðeins estrógen minnkar', x: 'Lyfið hefur lítil áhrif á hormón nýrnahettnanna og skjaldkirtilsins.', b: 'GG 1762' } },
  ],
  auka: [
    { id: 'hitakof', n: 'Hitakóf', p: HOFUD, h: 'Algengasta aukaverkunin', x: 'Þegar estrógenið hverfur koma einkenni eins og við tíðahvörf. Hár getur líka þynnst.', b: 'GG 1762' },
    { id: 'lidir', n: 'Liðverkir og vöðvaverkir', p: [0.75, -2.6, 0.2], h: 'Algengara en á lyfleysu', x: 'Liðverkir, vöðvaverkir og liðbólga komu oftar fyrir. Samt hættu ekki fleiri á lyfinu en á lyfleysu.', b: 'GG 1762' },
    { id: 'ogledi', n: 'Ógleði', p: MAGI, h: 'Oftast væg', x: 'Lyfið þolist yfirleitt vel og hjarta- og æðaáhrif eru fátíð.', b: 'GG 1762' },
  ],
  spurn: [
    { q: 'Hvernig minnkar letrózól estrógen?', o: ['Það hindrar arómatasa', 'Það sest í estrógenviðtakann', 'Það stöðvar heiladingulinn', 'Það brýtur estrógen niður'], x: 'Arómatasi breytir karlhormónum í estrógen.', b: 'GG 1761' },
    { q: 'Af hverju er lyfið notað eftir tíðahvörf?', o: ['Þá kemur estrógenið mest frá arómatasa í vefjum', 'Þá eru engir estrógenviðtakar', 'Þá frásogast það betur', 'Þá vantar CYP2D6'], x: 'Fyrir tíðahvörf kemur estrógenið mest frá eggjastokkunum.', b: 'GG 1761' },
    { q: 'Hvaða aukaverkun er tengd beinum?', o: ['Beinþynning og brot', 'Beinin þykkna', 'Kalk safnast í liðum', 'Engin áhrif á bein'], x: 'Án estrógens eykst niðurbrot beina.', b: 'GG 1762' },
  ],
}
