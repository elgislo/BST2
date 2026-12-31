import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#c02a36', 'Slímhúð legsins'], ['#5e2418', 'Gamalt blóð'], ['#ffb04a', 'Prostaglandín'], ['#e8d8c4', 'Örvefur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.6, 14], a: [0.4, 0, 0] }
export const legslimuflakk: Sjukdomur = {
  id: 'legslimuflakk', n: 'Legslímuflakk', flokkur: 'aexlun', lina: 'Slímhúð úr leginu vex utan þess', litur: '#c02a36', leit: 'endómetríósa endometriosis leg tíðir túrverkir ófrjósemi eggjastokkar',
  hvar: {
    h: 'Slímhúð á röngum stað', x: 'Vefur eins og er innan í leginu festir rætur annars staðar, oftast í grindarholi. Smelltu á stað.', b: 'Ro 690, 691; 548',
    stadir: [
      { id: 'stokkur', n: 'Eggjastokkur', p: [0.5, -0.35, 0.3], hl: 90, lif: ['eggjastokkar'], d: 9, m: 'Blaðra með blóði', an: { h: 'Framleiðir hormón', x: 'Estrógen og prógesterón stýra slímhúðinni í leginu.', b: 'GG 1840' }, med: { h: 'Súkkulaðiblaðra', x: 'Blóðið kemst ekki burt. Það safnast í blöðru og verður brúnt með tímanum.', b: 'Ro 690' } },
      { id: 'leg', n: 'Leg', p: [0, -0.7, 0.35], hl: -90, lif: ['leg'], d: 9, m: 'Miklir tíðaverkir', an: { h: 'Slímhúðin endurnýjast', x: 'Hún þykknar í hverjum hring og fer svo burt með tíðablóðinu.', b: '548' }, med: { h: 'Blettir utan á leginu', x: 'Þeir liggja á himnunni utan um legið og blæða inn í grindarholið.', b: 'Ro 690' } },
      { id: 'tharmur', n: 'Þarmur', p: [-0.35, -0.2, 0.2], hl: -90, lif: ['fallristill'], d: 9, m: 'Verkur við hægðir', med: { h: 'Blettir við endaþarm', x: 'Þeir geta valdið verk þegar hægðir fara um.', b: 'Ro 690; 548' } },
      { id: 'blada', n: 'Þvagblaðra', p: [0.1, -1.05, 0.5], hl: 100, sv: 'blettur', d: 8, m: 'Verkur við þvaglát', med: { h: 'Blettir á blöðrunni', x: 'Þeir geta valdið sviða eða verk við þvaglát.', b: 'Ro 690; 548' } },
    ],
  },
  bilun: {
    sena: 'Flakk', horn: HORN, lykill: LYKILL,
    heil: { h: 'Slímhúðin fer út', x: 'Hún þykknar, brotnar niður og fer burt um leghálsinn.', b: '548' },
    sjuk: { h: 'Blettirnir fylgja sama hring', x: 'Þeir þykkna og blæða í takt við legið. Blóðið kemst ekki út og ertir vefinn í kring.', b: 'Ro 690, 691; 548' },
  },
  framvinda: {
    sena: 'Flakk', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Slímhúð aðeins í leginu', x: 'Hormón stýra því hvenær hún þykknar og hvenær hún fer.', b: '548; GG 1840' },
      { n: 'Bakflæði', h: 'Frumur fara öfuga leið', x: 'Ein tilgáta er að tíðablóð berist út um eggjaleiðara. Frumur gætu líka borist með sogæðum eða myndast á staðnum.', b: 'Ro 690; 548' },
      { n: 'Festing', h: 'Blettir lifa af', x: 'Í þeim er mikið prostaglandín og þeir búa sjálfir til estrógen. Það heldur þeim lifandi.', b: 'Ro 690' },
      { n: 'Blæðing', h: 'Bólga í hverjum hring', x: 'Blæðingin veldur ertingu og verk. Blettirnir eru rauðbrúnir og oftast 1 til 2 cm eða minni.', b: 'Ro 690' },
      { n: 'Örvefur', h: 'Líffæri festast saman', x: 'Ör myndast við gamla blóðið. Eggjastokkar og leiðarar geta orðið fastir og þá verður erfiðara að verða þunguð.', b: 'Ro 690; GG 1840' },
    ],
    smatt: 'Hringnum er flýtt. Magn blettanna segir ekki alltaf til um verkinn. Orsökin er ekki fullþekkt.',
  },
  einkenni: [
    { id: 'tidir', n: 'Miklir tíðaverkir', p: [0, -0.7, 0.35], x: 'Verkurinn getur hindrað fólk í daglegu lífi.', kedja: ['Prostaglandín og blóð erta vefinn.', 'Blettirnir brotna niður á sama tíma og slímhúðin.', 'Þeir svara sömu hormónum.'], b: 'Ro 690; 548' },
    { id: 'grind', n: 'Verkir í grindarholi', p: [0.5, -0.4, 0.3], x: 'Líka á milli tíða og við samfarir.', kedja: ['Líffærin toga hvert í annað.', 'Örvefur festir þau saman.', 'Blæðingar hafa endurtekið sig.'], b: 'Ro 690; GG 1840' },
    { id: 'ofrjo', n: 'Erfitt að verða þunguð', p: [-0.5, -0.35, 0.3], x: 'Sjúkdómurinn finnst hjá um 38% kvenna sem glíma við ófrjósemi. Tölur á milli rannsókna eru þó ólíkar.', kedja: ['Eggið kemst síður í leiðarann.', 'Leiðari eða eggjastokkur er fastur í örvef.'], b: 'GG 1840; Ro 690', r: ['wangendo25'] },
    { id: 'haegdir', n: 'Verkur við hægðir', p: [-0.3, -0.9, 0.1], x: 'Oft verstur í kringum tíðir.', kedja: ['Þarmurinn þrýstir á aumt svæði.', 'Blettir sitja á endaþarminum.'], b: 'Ro 690' },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Einkennin líkjast mörgu öðru. Oft þarf að skoða inn í kviðinn.', b: 'GG 1840; Ro 690',
    lidir: [
      { id: 'kvidsja', n: 'Kviðspeglun', heil: 'Himnan er slétt og glansandi.', x: 'Myndavél er sett inn um lítið gat. Blettirnir sjást sem rauðbrúnir hnútar.', b: 'GG 1840; Ro 690', s: 0.75 },
      { id: 'syni', n: 'Sýni', heil: 'Enginn slímhúðarvefur utan legsins.', x: 'Tvennt af þrennu þarf að finnast: kirtlar, stoðvefur úr slímhúð eða járn úr gömlu blóði.', b: 'Ro 690', s: 0.75 },
      { id: 'algengi', n: 'Hve algengt?', heil: 'Slímhúðin er aðeins í leginu.', x: 'Hjá um 5% kvenna, mest á þeim árum sem tíðir eru.', b: 'GG 1840', r: ['wangendo25'], s: 0.5 },
      { id: 'vodvi', n: 'Ekki það sama', heil: 'Mörkin við legvöðvann eru skýr.', x: 'Þegar slímhúð vex inn í sjálfan legvöðvann er það annar sjúkdómur. Þar er engin blæðing í takt við hringinn.', b: 'Ro 691', s: 0.25 },
    ],
  },
  kedja: ['Hormón láta slímhúðina vaxa', 'Blettir utan legsins vaxa líka', 'Prostaglandín veldur verk', 'Blóð og bólga mynda ör'],
  lyf: [{ id: 'pillan', skref: 'Hringurinn', hlekkur: 0 }, { id: 'ibufen', skref: 'Ensímið', hlekkur: 2 }],
  spurn: [
    { q: 'Hvað er legslímuflakk?', o: ['Slímhúð eins og í leginu vex utan þess', 'Legið sígur niður', 'Sýking í leghálsi', 'Æxli í legvöðva'], x: 'Oftast eru blettirnir í grindarholi.', b: 'Ro 691; 548' },
    { q: 'Af hverju versnar það oft við tíðir?', o: ['Blettirnir blæða í takt við hringinn', 'Legið þrýstir á lungun', 'Blóðið storknar ekki', 'Hormónin hverfa alveg'], x: 'Vefurinn svarar hormónum hvar sem hann er.', b: '548; Ro 691' },
    { q: 'Hvað er í svokallaðri súkkulaðiblöðru?', o: ['Gamalt blóð', 'Gröftur', 'Fita', 'Þvag'], x: 'Blóðið verður brúnt þegar það eldist.', b: 'Ro 690' },
    { q: 'Hvaða boðefni er óvenju mikið af í blettunum?', o: ['Prostaglandín E2', 'Insúlín', 'Dópamín', 'Histamín'], x: 'Blettirnir búa líka til meira estrógen en venjuleg slímhúð.', b: 'Ro 690' },
  ],
  visb: ['Ung kona er oft frá vinnu nokkra daga í mánuði.', 'Verkirnir eru verstir við tíðir en koma líka við samfarir og hægðir.', 'Hún hefur reynt að verða þunguð í tvö ár.', 'Kviðspeglun sýnir rauðbrúna bletti og blöðru með brúnu blóði á eggjastokki.'],
}
