import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8fe05a', 'Berklabaktería'], ['#f0a888', 'Stóræta'], ['#a88af0', 'T-fruma'], ['#f0e2b4', 'Ostkennt drep'], ['#dfe8f6', 'Bandvefur']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const berklar: Sjukdomur = {
  id: 'berklar', n: 'Berklar', flokkur: 'syking', lina: 'Baktería sem ónæmiskerfið múrar inni', litur: '#8fe05a', leit: 'tuberculosis tb berklabaktería mycobacterium lungu hósti blóðhráki hnúður granuloma',
  hvar: {
    h: 'Oftast í lungum', x: 'Bakterían getur þó sest að hvar sem er í líkamanum. Smelltu á stað.', b: 'Ro 493, 498',
    stadir: [
      { id: 'lungu', n: 'Lungu', p: [-0.95, 4.35, 0.45], hl: -80, lif: ['lungu'], m: 'Hnúðar og holrými', an: { h: 'Átfrumur á verði', x: 'Þær éta bakteríur sem berast niður í lungnablöðrurnar.', b: '435; Ro 494' }, med: { h: 'Hnúðar með drepi', x: 'Þegar gömul sýking vaknar er það oftast efst í lungunum.', b: 'Ro 496' } },
      { id: 'eitlar', n: 'Eitlar við lungun', p: [0.12, 3.75, 0.5], hl: 90, sv: 'blettur', d: 8, m: 'Stækka', med: { h: 'Fyrsti viðkomustaður', x: 'Bakteríur berast hingað með sogæðum. Eitlarnir bólgna.', b: 'Ro 496' } },
      { id: 'heili', n: 'Heilahimnur', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Sjaldgæft', med: { h: 'Heilahimnubólga', x: 'Hún getur valdið höfuðverk og truflun á taugum.', b: 'Ro 498' } },
      { id: 'hryggur', n: 'Hryggur', p: [0.02, 1.6, -0.3], hl: 80, sv: 'blettur', d: 9, m: 'Sjaldgæft', med: { h: 'Bakverkur og lömun', x: 'Berklar í hrygg skemma hryggjarliði og geta þrýst á mænuna.', b: 'Ro 498' } },
    ],
  },
  bilun: {
    sena: 'Hnudur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hreinar lungnablöðrur', x: 'Átfrumur vakta blöðrurnar og éta það sem kemur niður með loftinu.', b: '435' },
    sjuk: { h: 'Bakterían er múruð inni', x: 'Ónæmiskerfið nær ekki að drepa hana. Stórætur og T-frumur mynda þá vegg utan um hana.', b: 'Ja 461; Ro 494' },
  },
  framvinda: {
    sena: 'Hnudur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Átfruma á verði', x: 'Hún étur flestar bakteríur og eyðir þeim í leysikornum.', b: 'Ro 494' },
      { n: 'Smit', h: 'Bakterían lifir átið af', x: 'Hún berst með úða úr hósta. Í átfrumunni kemur hún í veg fyrir að leysikornin nái til hennar og fjölgar sér þar fyrstu þrjár vikurnar.', b: 'Ro 493, 494' },
      { n: 'Hnúður', h: 'T-frumur kalla á liðsauka', x: 'Boðefnið interferón-gamma styrkir stóræturnar. Þær raða sér utan um bakteríurnar og í miðjunni myndast ostkennt drep.', b: 'Ro 494; Ja 461' },
      { n: 'Dvali', h: 'Sýkingin sefur', x: 'Hjá um 95% nær ónæmiskerfið tökum á sýkingunni. Eftir stendur ör með kalki. Bakteríur geta legið þar í dvala áratugum saman.', b: 'Ro 493, 496' },
      { n: 'Endurvakning', h: 'Hnúðurinn opnast', x: 'Þegar varnirnar veikjast geta bakteríurnar vaknað. Drepið tæmist út í loftveg og eftir verður holrými. Þá er fólk smitandi.', b: 'Ro 496, 497' },
    ],
    smatt: 'Að smitast er ekki það sama og að veikjast. Flestir sem smitast fá aldrei einkenni.',
  },
  einkenni: [
    { id: 'hosti', n: 'Langvinnur hósti', p: [0.05, 4.9, 0.5], x: 'Honum fylgir uppgangur sem eykst með tímanum.', kedja: ['Drep og gröftur berast upp í loftveginn.', 'Hnúður hefur opnast.', 'Bakteríunum fjölgar aftur.'], b: 'Ro 497, 498' },
    { id: 'blod', n: 'Blóð í hráka', p: [0.05, 6.05, 0.75], x: 'Um þriðjungur fólks með smitandi lungnaberkla var með blóð í hráka við greiningu í rannsókn í Víetnam.', kedja: ['Æð í lungnavefnum rofnar.', 'Holrýmið étur sig inn í vefinn.'], b: 'Ro 497, 498', r: ['long02'] },
    { id: 'sviti', n: 'Nætursviti og hiti', p: [0.1, 7.5, 0.75], x: 'Hitinn er oft vægur, kemur síðdegis og hjaðnar svo.', kedja: ['Boðefni hækka líkamshitann.', 'Stórætur eru stöðugt virkar.', 'Bakterían lifir áfram í vefnum.'], b: 'Ro 498' },
    { id: 'thyngd', n: 'Lystarleysi og þyngdartap', p: [0.6, 2.5, 0.8], x: 'Oft með þreytu og slappleika.', kedja: ['Boðefnin TNF og IL-1 berast með blóðinu.', 'Virkar stórætur losa þau.'], b: 'Ro 498' },
  ],
  maeling: {
    h: 'Hvernig sést þetta?', x: 'Húðprófið sýnir hvort líkaminn þekki bakteríuna. Önnur próf sýna hvort sjúkdómurinn er virkur.', b: 'Ro 494, 498',
    lidir: [
      { id: 'hudprof', n: 'Húðpróf', heil: 'Engin bólga þar sem efninu var sprautað.', x: 'Harður hnútur myndast á 48 til 72 klukkustundum. T-frumur þekkja bakteríuna, en prófið greinir ekki smit frá virkum sjúkdómi.', b: 'Ro 494', s: 0.5 },
      { id: 'mynd', n: 'Röntgenmynd', heil: 'Lungun eru dökk og jöfn á myndinni.', x: 'Ljósir blettir eða holrými, oftast efst í lungunum.', b: 'Ro 496, 498', s: 1 },
      { id: 'hraki', n: 'Smásjárskoðun', heil: 'Engar berklabakteríur í hráka.', x: 'Bakterían heldur í litinn þótt sýnið sé skolað með sýru. Þannig þekkist hún.', b: 'Ro 493, 498', s: 1 },
      { id: 'raektun', n: 'Ræktun', heil: 'Ekkert vex.', x: 'Bakterían vex hægt og það getur tekið vikur að fá svar. Um leið sést hvaða lyf virka á hana.', b: 'Ro 498', s: 1 },
    ],
  },
  kedja: ['Bakterían berst með úða í lungun', 'Hún lifir inni í átfrumum', 'Ónæmiskerfið myndar hnúð og vefur deyr', 'Hnúðurinn opnast og bakteríur dreifast'],
  lyf: [{ id: 'berklalyf', skref: 'Hnúturinn', hlekkur: 1 }],
  inngrip: [
    { id: 'fyrri', n: 'Fyrstu tveir mánuðir', hlekkur: 1, an: 4, med: 3, h: 'Þrjú eða fjögur lyf saman', x: 'Ísóníasíð truflar smíði frumuveggjarins, rífampisín stöðvar RNA-smíði bakteríunnar og pýrasínamíð virkar í súru umhverfinu inni í átfrumum. Etambútóli er stundum bætt við.', b: 'RD 673, 674' },
    { id: 'seinni', n: 'Fjórir mánuðir í viðbót', hlekkur: 3, an: 3, med: 5, h: 'Þær síðustu upprættar', x: 'Ísóníasíð og rífampisín eru notuð áfram. Það þarf langan tíma og fleiri en eitt lyf því annars geta ónæmar bakteríur lifað af og fjölgað sér.', b: 'RD 673' },
  ],
  spurn: [
    { q: 'Hvar fjölgar berklabakterían sér fyrstu vikurnar?', o: ['Inni í átfrumum', 'Í rauðkornum', 'Í blóðvökva', 'Í taugafrumum'], x: 'Hún kemur í veg fyrir að leysikorn renni saman við bóluna sem hún er í.', b: 'Ro 494' },
    { q: 'Hvað er í miðju berklahnúðs?', o: ['Ostkennt drep', 'Heilbrigð lungnablaðra', 'Bein', 'Slagæð'], x: 'Frumurnar í miðjunni deyja, líklega vegna súrefnisskorts og áhrifa frá stórætunum.', b: 'Ja 461' },
    { q: 'Hvað segir jákvætt húðpróf?', o: ['T-frumur þekkja bakteríuna', 'Sjúkdómurinn er örugglega virkur', 'Lungun eru ónýt', 'Lyf virka ekki'], x: 'Prófið greinir ekki á milli smits og virks sjúkdóms.', b: 'Ro 494' },
    { q: 'Af hverju eru notuð fleiri en eitt lyf?', o: ['Til að ónæmar bakteríur lifi síður af', 'Til að lækka hita', 'Til að opna loftvegi', 'Til að örva hósta'], x: 'Þá minnka líkurnar á að ónæmar bakteríur nái yfirhöndinni.', b: 'RD 673' },
  ],
  visb: ['Manneskja hefur lést og svitnar á nóttunni.', 'Hún hefur hóstað vikum saman.', 'Blóð sést í hrákanum.', 'Röntgenmynd sýnir holrými efst í lunga.'],
}
