import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e0a878', 'Vangakirtill'], ['#b04a48', 'Tyggivöðvi'], ['#6ac07a', 'Hettusóttarveira'], ['#d8d0f0', 'Hvít blóðkorn'], ['#7ac8ff', 'Munnvatn']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const hettusott: Sjukdomur = {
  id: 'hettusott', n: 'Hettusótt', flokkur: 'syking', lina: 'Veira sem fær munnvatnskirtlana til að bólgna', litur: '#7ab87a', leit: 'mumps parotitis bólgnir vangar kinnar munnvatnskirtlar veira mmr bólusetning eistnabólga',
  hvar: {
    h: 'Vangakirtlarnir', x: 'Þeir liggja neðan við eyrun og framan við þau. Veiran getur líka farið víðar. Smelltu á stað.', b: '460; Ro 555',
    stadir: [
      { id: 'vangi', n: 'Vangakirtill', p: [-0.5, 6.15, 0.35], hl: -90, sv: 'blettur', d: 8, m: 'Bólginn vangi', an: { h: 'Stærsti munnvatnskirtillinn', x: 'Hann situr á milli húðarinnar og tyggivöðvans.', b: '460' }, med: { h: 'Þroti við eyrað', x: 'Oftast bólgna báðir kirtlarnir, stundum aðeins annar.', b: 'Ro 555', r: ['het_veira'] } },
      { id: 'heili', n: 'Heilahimnur', p: [0.1, 7.6, 0.4], hl: 90, lif: ['heili'], m: 'Höfuðverkur', med: { h: 'Heilahimnubólga', x: 'Hún kemur hjá 5–10% og gengur oftast yfir.', r: ['het_veira'] } },
      { id: 'eistu', n: 'Eistu', p: [0.02, -1.4, 0.55], hl: 90, sv: 'blettur', d: 9, m: 'Bólga eftir kynþroska', med: { h: 'Kemur um viku síðar', x: 'Hún kemur hjá 10–20% óbólusettra eftir kynþroska, oftast öðrum megin.', b: 'Ro 555', r: ['het_eista', 'het_veira'] } },
      { id: 'bris', n: 'Bris', p: [0.1, 1.5, 0.35], hl: -90, lif: ['bris'], m: 'Stundum magaverkur', med: { h: 'Brisbólga', x: 'Hún kemur hjá um 4%.', b: 'Ro 555', r: ['het_veira'] } },
    ],
  },
  bilun: {
    sena: 'Vangar', horn: HORN, lykill: LYKILL,
    heil: { h: 'Munnvatn rennur fram', x: 'Kirtillinn sendir það eftir gangi inn í munninn.', b: '460' },
    sjuk: { h: 'Kirtillinn þrútnar', x: 'Vökvi og hvít blóðkorn safnast á milli kirtilblaðranna.', b: 'Ro 555' },
  },
  framvinda: {
    sena: 'Vangar', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Kirtlar í hvíld', x: 'Munnvatnið er tært og með amýlasa sem klýfur sterkju.', b: '460' },
      { n: 'Smit', h: 'Veiran sest að', x: 'Hún berst með munnvatni og dropum og festist á frumur í nefi og koki.', b: 'Ro 310, 318', r: ['het_veira'] },
      { n: 'Fjölgun', h: 'Tvær til fjórar vikur án einkenna', x: 'Veiran fjölgar sér og berst um líkamann. Fólk smitar áður en það bólgnar.', r: ['het_veira'] },
      { n: 'Bólga', h: 'Vangarnir bólgna', x: 'Ónæmiskerfið ræðst á sýktan kirtil. Það er sárt að tyggja.', b: 'Ro 555' },
      { n: 'Bati', h: 'Mótefnin ná yfirhöndinni', x: 'Kirtillinn jafnar sig. Ónæmið endist oftast lengi.', r: ['het_yfir', 'het_veira'] },
    ],
    smatt: 'Þriðjungur til helmingur þeirra sem smitast fær engin einkenni. Aðrar veirur geta líka látið kirtilinn bólgna.',
  },
  einkenni: [
    { id: 'vangi', n: 'Bólgnir vangar', p: [-0.5, 6.15, 0.35], x: 'Annar bólgnar oft á undan hinum.', kedja: ['Vökvi safnast í kirtilinn.', 'Hvít blóðkorn streyma þangað.', 'Veiran fjölgar sér í frumunum.'], b: 'Ro 555', r: ['het_veira'] },
    { id: 'tygg', n: 'Sárt að tyggja', p: [0.35, 5.95, 0.6], x: 'Verkurinn er við eyrað.', kedja: ['Kjálkinn þrýstir á kirtilinn.', 'Kirtillinn er þaninn og aumur.'], b: '460; Ro 555' },
    { id: 'hiti', n: 'Hiti og slappleiki', p: [0.05, 7.0, 0.7], x: 'Þetta kemur oft á undan bólgunni.', kedja: ['Boðefni ónæmiskerfisins berast um blóðið.', 'Veiran er komin í blóðið.'], r: ['het_veira'] },
    { id: 'eista', n: 'Aumt og bólgið eista', p: [0.02, -1.4, 0.55], x: 'Eistað getur rýrnað en ófrjósemi er sjaldgæf.', kedja: ['Bólgan þrýstir á sáðpíplurnar.', 'Veiran barst í eistað með blóði.'], b: 'Ro 555; Gu 977', r: ['het_eista', 'het_veira'] },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Bólgnir vangar og smit í kringum viðkomandi segja mikið. Sýni staðfestir það.', r: ['het_veira'],
    lidir: [
      { id: 'pcr', n: 'Strok úr munni', heil: 'Engin veira.', x: 'PCR finnur erfðaefni veirunnar í munnvatni. Hún er þar um viku fyrir og eftir að bólgan byrjar.', r: ['het_veira'], s: 0.5 },
      { id: 'motefni', n: 'Mótefni í blóði', heil: 'Engin ný mótefni.', x: 'IgM-mótefni benda til nýrrar sýkingar.', r: ['het_eista'], s: 0.75 },
      { id: 'amylasi', n: 'Amýlasi í blóði', heil: 'Lítið lekur út í blóðið.', x: 'Bólginn munnvatnskirtill eða bólgið bris lekur amýlasa.', r: ['het_veira'], s: 0.75 },
    ],
  },
  kedja: ['Veiran berst með munnvatni', 'Hún fjölgar sér og fer í blóðið', 'Vangakirtlarnir bólgna', 'Bólga víðar í líkamanum'],
  lyf: [{ id: 'parasetamol', skref: 'Hitinn', hlekkur: 2 }],
  inngrip: [
    { id: 'bolusetning', n: 'Bólusetning', hlekkur: 1, an: 2, med: 5, h: 'Mótefnin eru tilbúin', x: 'Lifandi en veikluð veira kennir ónæmiskerfinu. Hún er í MMR-sprautunni. Vörnin dvínar með árunum en bólusettir fá sjaldnar eistnabólgu og heilahimnubólgu.', b: 'Ja 732–733', r: ['het_bolu', 'het_yfir'] },
    { id: 'hvild', n: 'Líkaminn vinnur sjálfur', hlekkur: 2, an: 3, med: 4, h: 'Ekkert lyf drepur veiruna', x: 'Meðferðin er hvíld, vökvi og verkjastilling á meðan mótefnin vinna.', r: ['het_eista', 'het_veira'] },
  ],
  spurn: [
    { q: 'Hvaða kirtlar bólgna oftast?', o: ['Vangakirtlar', 'Nýrnahettur', 'Skjaldkirtill', 'Svitakirtlar'], x: 'Þeir liggja á milli húðar og tyggivöðva.', b: 'Ro 555; 460' },
    { q: 'Hvenær er veiran í munnvatninu?', o: ['Bæði áður en bólgan byrjar og eftir það', 'Aðeins eftir að bólgan hverfur', 'Aldrei', 'Aðeins hjá fullorðnum'], x: 'Þess vegna smitar fólk án þess að vita af því.', r: ['het_veira'] },
    { q: 'Hvað getur gerst eftir kynþroska?', o: ['Eistu bólgna', 'Tennur detta úr', 'Hárið gránar', 'Liðir gróa saman'], x: 'Það er oftast öðrum megin og veldur sjaldan ófrjósemi.', b: 'Ro 555', r: ['het_eista'] },
    { q: 'Hvað er í bóluefninu?', o: ['Lifandi veikluð veira', 'Sýklalyf', 'Munnvatn', 'Dauðar bakteríur'], x: 'Hún veldur ekki hettusótt en ónæmiskerfið lærir að þekkja hana.', b: 'Ja 732', r: ['het_yfir'] },
  ],
  visb: ['Það er sárt að tyggja.', 'Þrír í bekknum eru líka veikir.', 'Þrotinn er framan og neðan við eyrun.', 'Báðir vangarnir eru bólgnir.'],
}
