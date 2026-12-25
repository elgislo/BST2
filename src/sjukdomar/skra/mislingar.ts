import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f07c28', 'Mislingaveira'], ['#5a9cec', 'Minnisfruma'], ['#c0a0e0', 'Angafruma'], ['#d4daee', 'Minni gegn mislingum'], ['#8ce0c0', 'Mótefni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const mislingar: Sjukdomur = {
  id: 'mislingar', n: 'Mislingar', flokkur: 'syking', iBlodi: true, lina: 'Veiran eyðir minni ónæmiskerfisins', litur: '#d8702c', leit: 'measles rubeola morbilli veira útbrot barnasjúkdómur bólusetning MMR Koplik smitandi hiti hósti',
  hvar: {
    h: 'Frá öndunarvegi um allan líkamann', x: 'Einn smitaður getur smitað 12 til 18 aðra ef enginn er ónæmur. Smelltu á stað.', r: ['mis_ferd'],
    stadir: [
      { id: 'lungu', n: 'Öndunarvegur', p: [-0.95, 4.45, 0.45], hl: -90, lif: ['lungu'], m: 'Inn og út', med: { h: 'Kemur inn og fer aftur héðan', x: 'Veiran berst með lofti. Þegar þekjan sýkist losnar hún aftur út með hósta.', r: ['mis_ferd'] } },
      { id: 'eitlar', n: 'Eitlar', p: [0.5, 5.3, 0.45], hl: 90, sv: 'blettur', d: 9, m: 'Veiran fjölgar sér', an: { h: 'Geyma minnisfrumur', x: 'Þær þekkja sýkla sem líkaminn hefur mætt áður.', b: 'Ja 473' }, med: { h: 'Minnisfrumur sýkjast', x: 'Veiran festir sig við prótein sem er á eitilfrumum og angafrumum.', r: ['mis_ferd'] } },
      { id: 'hud', n: 'Húð', p: [0.25, 6.4, 0.85], hl: 90, sv: 'blettur', d: 9, m: 'Útbrot', med: { h: 'Byrja aftan við eyrun', x: 'Þau færast yfir andlit, bol og útlimi á nokkrum dögum.', r: ['mis_ferd'] } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: -90, lif: ['heili'], m: 'Sjaldgæfur fylgikvilli', med: { h: 'Bólga í heila', x: 'Hún er sjaldgæf en getur valdið dauða. Örsjaldan kemur banvænn heilasjúkdómur fram mörgum árum síðar.', r: ['mis_msm'] } },
    ],
  },
  bilun: {
    sena: 'Smitleidin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Eitillinn geymir minnið', x: 'Hver litur stendur fyrir sýkingu sem líkaminn hefur þegar mætt.', b: 'Ja 473' },
    sjuk: { h: 'Veiran ræðst á minnisfrumurnar', x: 'Hún smitar líka þekjuna neðan frá og losnar út í loftið.', r: ['mis_ferd'] },
  },
  framvinda: {
    sena: 'Smitleidin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Fjölbreytt minni', x: 'Bifhár sópa ryki burt og minnisfrumur bíða í eitlinum.', b: '411; Ja 473' },
      { n: 'Smit', h: 'Angafrumur bera veiruna inn', x: 'Þær taka hana upp í öndunarvegi og fara með hana í næsta eitil. Einkenni koma eftir 9 til 19 daga.', r: ['mis_ferd'] },
      { n: 'Fyrstu einkenni', h: 'Hiti, hósti og rauð augu', x: 'Sýktar eitilfrumur dreifa veirunni með blóði. Ljósir blettir geta sést innan á kinnum.', r: ['mis_ferd', 'mis_msm'] },
      { n: 'Útbrot', h: 'Frá eyrum og niður', x: 'T-frumur eyða sýktum frumum í húðinni og hún roðnar. Fólk smitar frá um 5 dögum áður en þau koma og í nokkra daga á eftir.', r: ['mis_ferd', 'mis_msm'] },
      { n: 'Eftirköst', h: 'Minnið er götótt', x: 'Ónæmi gegn mislingum endist ævilangt. Börn sem höfðu ekki verið bólusett misstu hins vegar 11 til 73% af öðrum mótefnum sínum.', r: ['mis_minni', 'mis_ferd'] },
    ],
    smatt: 'Mótefnin koma aftur þegar líkaminn mætir hinum sýklunum á ný. Á meðan er meiri hætta á öðrum sýkingum, jafnvel í allt að þrjú ár.',
  },
  einkenni: [
    { id: 'utbrot', n: 'Útbrot', p: [0.25, 6.4, 0.85], x: 'Rauðir flekkir og hnökrar sem renna saman.', kedja: ['T-frumur ráðast á sýktar frumur í húð.', 'Veiran barst þangað með blóði.', 'Hún fjölgaði sér í eitlum.'], r: ['mis_ferd'] },
    { id: 'augu', n: 'Rauð og vot augu', p: [0.27, 6.72, 0.85], x: 'Þau fylgja hósta og nefrennsli áður en útbrotin koma.', kedja: ['Slímhúðin bólgnar.', 'Veiran er komin um allan líkamann.'], r: ['mis_ferd'] },
    { id: 'hosti', n: 'Hósti', p: [0.05, 4.9, 0.5], x: 'Hver hósti þeytir veirum út í loftið.', kedja: ['Þekjan í berkjum skemmist.', 'Hún sýkist neðan frá.', 'Sýktar eitilfrumur báru veiruna þangað.'], r: ['mis_ferd'] },
    { id: 'lungnabolga', n: 'Lungnabólga', p: [-0.95, 4.2, 0.45], x: 'Hún er algengasta dánarorsök barna með mislinga.', kedja: ['Aðrir sýklar komast að.', 'Varnirnar eru veiktar.', 'Eitilfrumur hafa sýkst og drepist.'], r: ['mis_msm', 'mis_ferd'] },
  ],
  maeling: {
    h: 'Hvernig greinast mislingar?', x: 'Mörg útbrot líkjast mislingum. Þess vegna þarf að staðfesta grun með sýni.', r: ['mis_msm'],
    lidir: [
      { id: 'koplik', n: 'Koplik-blettir', heil: 'Slímhúðin í kinnunum er jafnbleik.', x: 'Örsmáir ljósir blettir á rauðum grunni innan á kinnum. Þeir sjást hjá 50 til 70% áður en útbrotin koma.', r: ['mis_msm'], s: 0.5 },
      { id: 'pcr', n: 'Erfðaefni veirunnar', heil: 'Finnst ekki.', x: 'PCR-próf leitar að RNA úr veirunni í sýni.', r: ['mis_msm'], s: 0.75 },
      { id: 'igm', n: 'Mótefni af gerð IgM', heil: 'Neikvætt.', x: 'Þessi gerð myndast fyrst í nýrri sýkingu.', b: 'Ja 192', r: ['mis_msm'], s: 0.75 },
    ],
  },
  kedja: ['Veiran berst með lofti', 'Eitilfrumur sýkjast', 'Þekja og húð sýkjast', 'Ónæmisminni tapast'],
  lyf: [],
  inngrip: [
    { id: 'bolusetning', n: 'Bólusetning', hlekkur: 0, an: 1, med: 5, h: 'Minnið verður til án sjúkdóms', x: 'Einn skammtur af MMR ver um 95 af hverjum 100 börnum. Bóluefnið eyðir ekki öðrum mótefnum og tengist ekki einhverfu.', r: ['mis_bol', 'mis_minni'] },
    { id: 'hjard', n: 'Hjarðónæmi', hlekkur: 0, an: 1, med: 5, h: 'Þeir ónæmu skýla hinum', x: 'Um 95% þurfa að vera bólusett til að veiran nái ekki að dreifast. Það ver ungbörn og fólk með veikar varnir.', r: ['mis_msm'] },
    { id: 'avitamin', n: 'A-vítamín', hlekkur: 3, an: 2, med: 4, h: 'Styður þekju og varnir', x: 'Skortur á A-vítamíni veikir þekjuna og ónæmisvarnir. Þá verða algengar sýkingar hættulegri börnum.', b: 'Ro 296–298' },
  ],
  spurn: [
    { q: 'Hvers vegna eru börn viðkvæmari fyrir öðrum sýkingum eftir mislinga?', o: ['Veiran eyðir minnisfrumum', 'Útbrotin skilja eftir sár', 'Bóluefnið veikir þau', 'Blóðsykurinn lækkar'], x: 'Hluti mótefnanna gegn öðrum sýklum hverfur.', r: ['mis_minni'] },
    { q: 'Hvar byrja útbrotin?', o: ['Aftan við eyrun', 'Á iljum', 'Á maga', 'Í lófum'], x: 'Síðan færast þau yfir andlit, bol og útlimi.', r: ['mis_ferd'] },
    { q: 'Hvernig kemst veiran inn í þekju öndunarvegar?', o: ['Neðan frá, með sýktum eitilfrumum', 'Hún borar sig ofan frá', 'Með mat', 'Í gegnum bifhárin'], x: 'Viðtakinn nectin-4 er á hliðum og botni frumnanna.', r: ['mis_ferd'] },
    { q: 'Hve hátt hlutfall þarf að vera bólusett til að stöðva dreifingu?', o: ['Um 95%', 'Um 20%', 'Um 50%', 'Um 70%'], x: 'Hlutfallið er svona hátt af því að veiran er svo smitandi.', r: ['mis_msm'] },
  ],
  visb: ['Barnið er með hita, hósta og rauð augu.', 'Það er ekki bólusett.', 'Ljósir blettir sjást innan á kinnunum.', 'Útbrotin byrjuðu aftan við eyrun og færast niður.'],
}
