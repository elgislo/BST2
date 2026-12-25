import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#f0cc3a', 'Þvag'], ['#c98a72', 'Blöðruhálskirtill'], ['#f0c8a0', 'Hnútar'], ['#ff9a3a', 'DHT']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const blodruhals: Sjukdomur = {
  id: 'blodruhals', n: 'Stækkaður blöðruhálskirtill', flokkur: 'nyru', lina: 'Góðkynja hnútar þrengja þvagrásina', litur: '#e8a870', leit: 'bph prostate hyperplasia góðkynja stækkun blöðruhálskirtils hvekkur þvaglát prostata',
  hvar: {
    h: 'Undir þvagblöðrunni', x: 'Kirtillinn liggur utan um þvagrásina. Þegar hann stækkar þrengir hann að henni. Smelltu á stað.', b: '542, 558; Ro 664',
    stadir: [
      { id: 'kirtill', n: 'Blöðruhálskirtill', p: [0.05, -0.75, 0.4], hl: 95, sv: 'blettur', d: 8, m: 'Hnútar vaxa', an: { h: 'Bætir vökva í sæðið', x: 'Kirtillinn er á stærð við golfkúlu.', b: '542' }, med: { h: 'Tvöfalt til fjórfalt stærri', x: 'Þetta gerist hjá um þriðjungi karla yfir sextugu.', b: '558' } },
      { id: 'bladra', n: 'Þvagblaðra', p: [0.1, -0.3, 0.55], hl: -90, lif: ['thvagbladra'], d: 8, m: 'Tæmist illa', an: { h: 'Geymir þvagið', x: 'Vöðvinn dregst saman og tæmir blöðruna.', b: '518' }, med: { h: 'Þvag verður eftir', x: 'Þá aukast líkur á þvagfærasýkingu.', b: 'Ro 665' } },
      { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 95, lif: ['nyru'], d: 10, m: 'Fylgikvilli', med: { h: 'Þrýstingur upp í nýru', x: 'Ef algjör stífla er látin eiga sig getur þvag þanið út nýrun.', b: 'Ro 665' } },
    ],
  },
  bilun: {
    sena: 'Hvekkur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Greið leið út', x: 'Blaðran fyllist og tæmist.', b: '518' },
    sjuk: { h: 'Þvagrásin er klemmd', x: 'Hnútar þrýsta á hana frá báðum hliðum og sléttir vöðvar herpast. Bunan verður mjó og þvag verður eftir.', b: 'Ro 664, 665; GG 305' },
  },
  framvinda: {
    sena: 'Hvekkur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Ungur karl', h: 'Lítill kirtill', x: 'Þvagrásin liggur opin í gegnum miðjuna.', b: '542' },
      { n: 'Fyrstu hnútar', h: 'Byrjar við miðjuna', x: 'Hormónið DHT örvar vöxtinn. Hnútarnir koma í innsta hlutann, næst þvagrásinni.', b: 'Ro 664, 665' },
      { n: 'Þrengsli', h: 'Bunan hikar', x: 'Það tekur lengri tíma að byrja og bunan slitnar.', b: 'Ro 664' },
      { n: 'Þvag eftir', h: 'Tíðar klósettferðir', x: 'Blaðran tæmist ekki. Þá þarf að fara oftar, líka á nóttunni.', b: '558; Ro 665' },
      { n: 'Þvagteppa', h: 'Ekkert kemst út', x: 'Blaðran þenst út og það er sárt. Þetta þarf að leysa strax.', b: 'Ro 665; 520' },
    ],
    smatt: 'Kirtillinn stækkar hjá mjög mörgum körlum með aldri en aðeins hluti þeirra fær einkenni. Stækkunin er góðkynja og er ekki krabbamein. Sá sem getur alls ekki pissað þarf hjálp strax.',
  },
  einkenni: [
    { id: 'hik', n: 'Þvagið lætur bíða eftir sér', p: [0.05, -0.75, 0.4], x: 'Bunan er mjó og slitrótt.', kedja: ['Þvagrásin er þröng.', 'Hnútar þrýsta á hana.', 'DHT örvar vöxt í kirtlinum.'], b: 'Ro 664, 665' },
    { id: 'nott', n: 'Vaknar til að pissa', p: [0.1, -0.3, 0.55], x: 'Oft nokkrum sinnum á nóttu.', kedja: ['Blaðran er fljótt full aftur.', 'Þvag varð eftir í henni.', 'Þvagrásin er þröng.'], b: 'Ro 665; 558' },
    { id: 'syking', n: 'Þvagfærasýkingar', p: [0.15, -0.45, 0.6], x: 'Koma aftur og aftur.', kedja: ['Bakteríur ná að setjast að.', 'Þvag stendur kyrrt í blöðrunni.', 'Hún nær ekki að tæma sig.'], b: 'Ro 665' },
  ],
  maeling: {
    h: 'Hvað er kannað?', x: 'Skoðunin sýnir hvort kirtillinn er stór og hvort hann þrengir að.', b: '558; Ro 664, 665',
    lidir: [
      { id: 'threifing', n: 'Þreifing', heil: 'Lítill kirtill.', x: 'Læknir finnur stækkun með fingri um endaþarm.', b: '558', s: 0.5 },
      { id: 'omun', n: 'Skoðun á þvagrás', heil: 'Opin leið.', x: 'Skoðun getur sýnt hve mikil þrengslin eru.', b: '518', s: 1 },
      { id: 'thyngd', n: 'Þyngd kirtilsins', heil: 'Á stærð við golfkúlu.', x: 'Stækkaður kirtill vegur oft 60 til 100 grömm.', b: 'Ro 664; 542', s: 1 },
    ],
  },
  kedja: ['DHT örvar frumur í kirtlinum', 'Hnútar vaxa við þvagrásina', 'Þvagrásin þrengist', 'Blaðran tæmist illa'],
  lyf: [{ id: 'finasterid', skref: 'Kirtillinn', hlekkur: 0 }, { id: 'tamsulosin', skref: 'Vöðvinn', hlekkur: 2 }],
  inngrip: [
    { id: 'alfa', n: 'Alfablokkar', hlekkur: 2, an: 3, med: 5, h: 'Sléttir vöðvar slakna', x: 'Tamsúlósín og skyld lyf loka á α₁-viðtaka í kirtlinum og blöðruhálsinum. Hnútarnir eru jafn stórir en klemman linast.', b: 'GG 305; RD 207' },
    { id: 'fin', n: '5-alfa-redúktasahemlar', hlekkur: 0, an: 3, med: 6, h: 'Minna verður til af DHT', x: 'Fínasteríð stöðvar ensímið sem breytir testósteróni í DHT. Kirtillinn skreppur saman.', b: 'GG 1205; RD 462' },
    { id: 'adgerd', n: 'Aðgerð', hlekkur: 1, an: 3, med: 7, h: 'Rýmt til í miðjunni', x: 'Hún er gerð þegar einkennin eru mikil og lyf duga ekki. Myndin sýnir vef tekinn næst þvagrásinni.', b: 'Ro 665' },
  ],
  spurn: [
    { q: 'Hvaða hormón örvar vöxtinn mest?', o: ['DHT', 'Insúlín', 'Kortisól', 'Týroxín'], x: 'DHT er um tíu sinnum öflugra en testósterón í kirtlinum.', b: 'Ro 664' },
    { q: 'Hvers vegna er erfitt að pissa?', o: ['Hnútar klemma þvagrásina sem fer í gegnum kirtilinn', 'Nýrun hætta að búa til þvag', 'Þvagið storknar', 'Þvagblaðran hverfur'], x: 'Hnútarnir vaxa í innsta hlutanum, næst þvagrásinni.', b: 'Ro 664, 665' },
    { q: 'Er þetta krabbamein?', o: ['Nei, vöxturinn er góðkynja', 'Já, alltaf', 'Já, eftir sextugt', 'Aðeins ef það er sárt'], x: 'Góðkynja stækkun og krabbamein eru tveir ólíkir sjúkdómar.', b: 'Ro 664, 665; 558' },
    { q: 'Hvernig hjálpa alfablokkar?', o: ['Þeir slaka á sléttum vöðvum', 'Þeir eyða hnútunum', 'Þeir auka þvagið', 'Þeir drepa bakteríur'], x: 'Þá minnkar mótstaðan gegn þvagflæðinu.', b: 'GG 305' },
  ],
  visb: ['Sjötugur maður vaknar þrisvar á nóttu.', 'Bunan er mjó og hikar í byrjun.', 'Honum finnst blaðran aldrei tæmast.', 'Kirtillinn undir blöðrunni er stækkaður.'],
}
