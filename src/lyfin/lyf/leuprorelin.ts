import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#c9a0ff'

export const leuprorelin: Lyfjagogn = {
  id: 'leuprorelin', n: 'Leuprórelín', efni: 'Leuprórelín', serheiti: ['Lupron', 'Eligard'], flokkur: 'hormon', lina: 'GnRH-örvar', litur: LYF,
  systur: [['Góserelín', 'Tríptórelín'], 'RD 433'],
  ferd: [
    { id: 'hud', n: 'Húð eða vöðvi', h: 'Forðasprauta', x: 'Lyfið er stutt peptíð sem meltingin myndi brjóta niður. Það er gefið sem forðasprauta undir húð eða í vöðva sem losar lyfið hægt í einn til sex mánuði.', b: 'GG 1119, 1764', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið berst til heiladingulsins.'),
    { id: 'heili', n: 'Heiladingull', h: 'Á GnRH-viðtakana', x: 'Lyfið er GnRH með tveimur breytingum. Önnur amínósýran er í spegilmynd og endanum er breytt. Ensím brjóta það því hægar niður og það situr fastar á viðtakanum.', b: 'GG 1765; RD 463', r: ['gnrhbygg'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Of mikið af því góða', x: 'Lyfið kveikir á GnRH-viðtökunum eins og GnRH. Fyrst losnar meira LH og FSH. En það situr á þeim allan tímann, ekki í púlsum. Eftir um viku fækkar viðtökunum og heiladingullinn hættir að svara. Kynkirtlarnir fá þá engin boð.', b: 'GG 1764; RD 463', r: ['gnrhbygg'], an: ['GnRH kemur í púlsum', 'Undirstúkan losar GnRH í púlsum. Hver púls fær heiladingulinn til að losa LH og FSH, sem stýra kynkirtlunum.', 'RD 433, 463'], smatt: [['Raunveruleg bygging GnRH-viðtaka úr svíni með náttúrulegu GnRH og G-próteini. Þetta er ekki leuprórelín sjálft, heldur hormónið sem það líkir eftir.', ['gnrhbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'leuprorelin', teg: 'orvi', skali: 0.86, y: 0.9, himna: 1.5, litir: ['#b0a0d8', '#4a3a7a', '#dcd2f4'], n: ['GnRH-viðtaki úr svíni', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'Boð'], lyf: ['GnRH, ekki leuprórelín', -120], uti: 'Utan frumu', inni: 'Inni í frumu heiladinguls' },
  ahrif: [
    { id: 'blodruh', n: 'Blöðruhálskirtill', p: [0, -0.35, 0.55], hl: 90, lif: [], d: 9, m: 'Testósterón fellur', an: { h: 'Krabbamein sem nærist á testósteróni', x: 'Blöðruhálskirtilskrabbamein vex oft hraðar með testósteróni.', b: 'GG 1764' }, med: { h: 'Eins og að fjarlægja eistun', x: 'Testósterón fellur niður í gelt gildi á þremur til fjórum vikum. Í samantekt á slembirannsóknum lifðu karlar jafn lengi á lyfinu og eftir að eistun voru fjarlægð.', b: 'GG 1764' } },
    { id: 'leg', n: 'Leg', p: [0, 0.2, 0.55], hl: -90, lif: [], d: 8, m: 'Estrógen fellur', an: { h: 'Legslímuflakk', x: 'Legslímuvefur vex utan legsins og bregst við estrógeni.', b: 'GG 1840; RD 463' }, med: { h: 'Vefurinn fær ekki estrógen', x: 'Lyfið er notað við legslímuflakki, vöðvahnútum í legi og brjóstakrabbameini sem þarf hormón. Það er líka notað í frjósemismeðferð til að þagga niður í heiladinglinum.', b: 'GG 1840; RD 463' } },
  ],
  auka: [
    { id: 'blossi', n: 'Bein', p: [0.35, -1.6, 0.3], alv: true, tala: 'Fyrstu vikurnar', h: 'Verri einkenni í byrjun', x: 'Fyrst eykst testósterón. Hjá körlum með meinvörp getur beinverkur eða þvagtregða versnað í tvær til þrjár vikur. Því er oft gefið andandrógen með í byrjun.', b: 'GG 1764; RD 463' },
    { id: 'kof', n: 'Höfuð', p: [0, 6.6, 0.5], tala: 'Algengt', h: 'Hitakóf og beinþynning', x: 'Kynhormónin falla. Konur fá hitakóf, þurrk í leggöngum og missa bein. Því er stundum gefið smá estrógen með.', b: 'GG 1840; RD 463' },
  ],
  spurn: [
    { q: 'Hvers vegna lækkar testósterón þótt leuprórelín örvi GnRH-viðtakann?', o: ['Viðtakanum fækkar þegar hann er örvaður stöðugt', 'Lyfið lokar viðtakanum', 'Lyfið eyðir eistunum', 'Lyfið brýtur testósterón niður'], x: 'GnRH á að koma í púlsum.', b: 'GG 1764; RD 463' },
    { q: 'Hvað gerist fyrstu vikurnar?', o: ['Testósterón hækkar fyrst', 'Ekkert gerist', 'Testósterón hverfur strax', 'Blóðsykur fellur'], x: 'Einkenni geta versnað um tíma.', b: 'GG 1764' },
    { q: 'Hvers vegna endist leuprórelín lengur en GnRH?', o: ['Breytingar á amínósýrum hægja á niðurbroti', 'Það fer ekki í blóðið', 'Það festist í fitu', 'Nýrun skila því ekki'], x: 'Spegilmynd amínósýru í stöðu 6.', b: 'GG 1765' },
  ],
}
