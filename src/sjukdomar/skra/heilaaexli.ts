import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#b89088', 'Heilabörkur'], ['#e0ccb4', 'Hvítt efni'], ['#3f6f9c', 'Heilahólf'], ['#8a4088', 'Æxli'], ['#c8b48c', 'Höfuðkúpa']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const heilaaexli: Sjukdomur = {
  id: 'heilaaexli', n: 'Heilaæxli', flokkur: 'heili', iBlodi: false, lina: 'Æxli vex inni í höfuðkúpu sem gefur ekkert eftir', litur: '#a060b0', leit: 'brain tumor tumour glioma glioblastoma gbm heilakrabbamein glíóblastóma heilahimnuæxli meningioma krabbamein í heila meinvörp stjarnfrumuæxli',
  hvar: {
    h: 'Einkennin fara eftir staðnum', x: 'Sama æxlið getur truflað mál, hreyfingu eða sjón, allt eftir því hvar það vex. Smelltu á stað.', b: 'Ro 842', r: ['hae_jama'],
    stadir: [
      { id: 'hvel', n: 'Heilahvel', p: [0.4, 7.4, 0.3], hl: 90, lif: ['heili'], m: 'Algengasti staður hjá fullorðnum', an: { h: 'Taugafrumur og stoðfrumur', x: 'Stoðfrumurnar geta skipt sér alla ævi.', b: '227' }, med: { h: 'Glíóma', x: 'Æxli úr frumum sem líkjast stoðfrumum. Það algengasta og alvarlegasta heitir glíóblastóma.', b: '227; Ro 842–843' } },
      { id: 'himna', n: 'Heilahimnur', p: [-0.3, 7.62, 0.25], hl: -90, sv: 'blettur', d: 7, m: 'Oftast góðkynja', an: { h: 'Umlykja heilann', x: 'Þær liggja milli heilans og höfuðkúpunnar.', b: '238' }, med: { h: 'Heilahimnuæxli', x: 'Það vex oftast hægt og ýtir á heilann án þess að vaxa inn í hann.', b: 'Ro 846', r: ['hae_jama'] } },
      { id: 'litli', n: 'Litli heili', p: [0.15, 6.55, -0.5], hl: 90, sv: 'heilastofn', m: 'Algengari staður hjá börnum', med: { h: 'Medulloblastoma', x: 'Um fimmtungur heilaæxla hjá börnum. Það vex hratt en svarar vel geislum.', b: 'Ro 844–845' } },
      { id: 'lungu', n: 'Lungu og brjóst', p: [-0.95, 4.45, 0.45], hl: -90, lif: ['lungu'], m: 'Þaðan koma oft meinvörp', med: { h: 'Krabbamein annars staðar frá', x: 'Fjórðungur til helmingur æxla í höfðinu er meinvörp.', b: 'Ro 842, 846' } },
    ],
  },
  bilun: {
    sena: 'Fyrirferdin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Allt passar í höfuðkúpuna', x: 'Heili, blóð og heila- og mænuvökvi fylla plássið.', b: 'Ro 812–813' },
    sjuk: { h: 'Æxlið tekur pláss af heilanum', x: 'Fyrst víkja vökvi og bláæðar. Þegar það dugar ekki lengur hækkar þrýstingurinn.', b: 'Ro 813; Gu 748' },
  },
  framvinda: {
    sena: 'Fyrirferdin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Heilahvelin eru jafnstór', x: 'Heilahólfin eru full af vökva og miðlínan er bein.', b: 'Ro 812–813' },
      { n: 'Byrjun', h: 'Ein fruma fer að skipta sér', x: 'Stökkbreytingar slökkva á bremsum frumunnar.', b: 'Ro 842–843' },
      { n: 'Innvöxtur', h: 'Frumur skríða út fyrir æxlið', x: 'Þær fara marga sentimetra eftir hvíta efninu. Þess vegna eru mörkin óskýr.', b: 'Ro 842–843' },
      { n: 'Glíóblastóma', h: 'Miðjan deyr en jaðarinn vex', x: 'Æxlið vex hraðar en blóðið ræður við. Nýjar æðar leka og bjúgur myndast í kring.', b: 'Ro 842–843' },
      { n: 'Þrýstingur', h: 'Heilinn ýtist yfir miðlínu', x: 'Þrýstingurinn getur orðið um fjórfaldur. Heilavefur getur þrýst undir himnur og niður úr höfuðkúpunni.', b: 'Gu 748; Ro 813' },
    ],
    smatt: 'Myndin sýnir glíóblastóma. Mörg heilaæxli vaxa miklu hægar og sum breytast lítið árum saman.',
  },
  einkenni: [
    { id: 'verkur', n: 'Höfuðverkur', p: [0.35, 7.3, 0.7], x: 'Um helmingur fólks með illkynja heilaæxli fær höfuðverk. Mjög fáir með höfuðverk eru þó með æxli.', kedja: ['Togað er í heilahimnur og æðar.', 'Æxli og bjúgur taka pláss.', 'Höfuðkúpan gefur ekki eftir.'], b: 'Gu 591', r: ['hae_jama'] },
    { id: 'flog', n: 'Flog', p: [2.35, -0.6, 0.35], x: 'Fyrsta merkið hjá mörgum, líka fólki sem hefur aldrei fengið flog.', kedja: ['Taugafrumur senda boð allar í einu.', 'Æxlið ertir börkinn í kring.'], b: 'Ro 842', r: ['hae_jama', 'hae_einkenni'] },
    { id: 'mattur', n: 'Máttleysi eða máltruflun', p: [-1.75, 1.6, 0.3], x: 'Kemur oftast smátt og smátt.', kedja: ['Boðin komast ekki áfram.', 'Æxlið þrýstir á svæðið eða vex inn í það.', 'Einkennið ræðst af staðnum.'], b: 'Ro 842', r: ['hae_jama'] },
    { id: 'hugur', n: 'Breytt minni og hugsun', p: [0.1, 6.95, 0.85], x: 'Oft taka aðrir eftir því á undan.', kedja: ['Tengingar milli svæða truflast.', 'Frumur vaxa eftir hvíta efninu.'], r: ['hae_jama', 'hae_einkenni'] },
    { id: 'ogledi', n: 'Ógleði og syfja', p: [0.05, 6.1, 0.8], x: 'Merki um háan þrýsting. Þá þarf hjálp strax.', kedja: ['Þrýstingur í höfðinu hækkar.', 'Æxlið vex hratt eða lokar leið vökvans.'], b: 'Gu 748; Ro 813', r: ['hae_jama'] },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Mynd sýnir hvar æxlið er. Vefjasýni segir hvaða gerð það er.', r: ['hae_jama'],
    lidir: [
      { id: 'mri', n: 'Segulómun', heil: 'Miðlínan er bein og hólfin jafnstór.', x: 'Skuggaefni lekur úr æðum æxlisins og jaðarinn lýsist upp. Dauð miðjan er dökk.', r: ['hae_jama'], s: 0.75 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Stoðfrumur með jöfnu bili.', x: 'Smásjá sýnir hvað frumurnar eru þéttar og hvort vefur er dáinn.', b: 'Ro 842–843', r: ['hae_jama'], s: 0.5 },
      { id: 'idh', n: 'Genapróf', heil: 'Engin breyting í IDH.', x: 'Glíóma með breytingu í IDH-geni svarar oftast betur meðferð.', b: 'Ro 842–843', r: ['hae_jama'], s: 0.5 },
    ],
  },
  kedja: ['Stökkbreytingar í stoðfrumu', 'Frumur skipta sér og skríða um heilann', 'Bjúgur og æxli taka pláss', 'Þrýstingur hækkar'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 1 }],
  inngrip: [
    { id: 'adgerd', n: 'Skurðaðgerð', hlekkur: 2, an: 3, med: 5, h: 'Plássið kemur aftur', x: 'Eins mikið er tekið og hægt er án þess að skaða mál eða hreyfingu. Frumur sem hafa skriðið burt verða eftir.', r: ['hae_jama'] },
    { id: 'geislar', n: 'Geislar og temózólómíð', hlekkur: 1, an: 5, med: 6, h: 'DNA frumnanna skemmist', x: 'Eftir tvö ár voru 27 af 100 með glíóblastóma á lífi, en 11 af 100 eftir geisla eina. Hvort tveggja er veitt eftir aðgerð.', r: ['hae_stupp', 'hae_jama'] },
    { id: 'sterar', n: 'Barksterar', hlekkur: 3, an: 4, med: 7, h: 'Bjúgurinn minnkar', x: 'Æðarnar í æxlinu leka minna og þrýstingurinn lækkar. Æxlið sjálft er áfram.', r: ['hae_jama'] },
  ],
  spurn: [
    { q: 'Hvers vegna getur góðkynja heilaæxli verið hættulegt?', o: ['Það tekur pláss og getur þrýst á lífsnauðsynleg svæði', 'Það breytist alltaf í krabbamein', 'Það dreifir sér í lungu', 'Það eyðir höfuðkúpunni'], x: 'Staðsetningin getur skipt eins miklu og gerðin.', b: 'Ro 842' },
    { q: 'Hvers vegna næst glíóblastóma sjaldan allt í aðgerð?', o: ['Frumur hafa skriðið langt út í heilann', 'Það er of hart', 'Það er of kalt', 'Það liggur utan á kúpunni'], x: 'Æxlisfrumur finnast marga sentimetra frá sjálfu æxlinu.', b: 'Ro 842–843' },
    { q: 'Hvaða frumur líkjast glíóma mest?', o: ['Stoðfrumur', 'Taugafrumur', 'Beinfrumur', 'Rauð blóðkorn'], x: 'Stoðfrumur geta skipt sér en taugafrumur gera það yfirleitt ekki.', b: '227; Ro 842' },
    { q: 'Hvað víkur fyrst þegar æxli stækkar í höfðinu?', o: ['Heila- og mænuvökvi og bláæðar', 'Höfuðkúpan', 'Slagæðar', 'Augun'], x: 'Þegar það dugar ekki lengur hækkar þrýstingurinn hratt.', b: 'Ro 813' },
  ],
  visb: ['Hún hefur verið lengur að finna orðin undanfarið.', 'Hún fékk flog í fyrsta skipti á ævinni.', 'Segulómun sýnir að miðlínan hefur færst til.', 'Æxlið er með dauða miðju og óskýra jaðra.'],
}
