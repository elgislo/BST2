import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e8a08c', 'Yfirhúð'], ['#d8c4a0', 'Hornlag'], ['#4ad0c0', 'HPV'], ['#d8504a', 'Háræðar'], ['#6aa0e0', 'T-fruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const vortur: Sjukdomur = {
  id: 'vortur', n: 'Vörtur', flokkur: 'syking', lina: 'Veira lætur húðina vaxa upp í hrjúfa toppa', litur: '#d8b48a', leit: 'varta HPV verruca iljavarta vörtuveira fótavarta húð hyrni salisýlsýra frysting',
  hvar: {
    h: 'Þar sem húðin rispast', x: 'Vörtuveiran þarf litla rispu til að komast inn. Smelltu á stað.', b: 'Ro 857–858', r: ['vor_smit'],
    stadir: [
      { id: 'hond', n: 'Handarbak', p: [2.88, -1.35, 0.45], hl: 90, sv: 'blettur', m: 'Algengasti staðurinn', an: { h: 'Heil húð', x: 'Veiran kemst ekki í gegnum heilt hornlag.', r: ['vor_smit'] }, med: { h: 'Hrjúfur hnúður', x: 'Algengar vörtur eru oft á handarbaki og við neglur. Þær eru 0,1 til 1 cm.', b: 'Ro 858' } },
      { id: 'il', n: 'Il', p: [1.05, -8.95, 0.7], hl: 90, sv: 'blettur', m: 'Líkist siggi', med: { h: 'Iljavarta', x: 'Þær verða 1 til 2 cm, geta runnið saman og líkst siggi.', b: 'Ro 858' } },
      { id: 'andlit', n: 'Andlit', p: [0.05, 6.35, 0.85], hl: -90, sv: 'blettur', m: 'Flatar vörtur', med: { h: 'Flöt varta', x: 'Þær eru sléttari og lægri en vörtur á höndum. Ólíkar gerðir veirunnar sækja á ólíka staði.', b: 'Ro 858; RD 366' } },
    ],
  },
  bilun: {
    sena: 'Vartan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Húðin endurnýjar sig jafnt', x: 'Frumur fæðast neðst, færast upp, fyllast af keratíni og flagna af.', b: '95–96' },
    sjuk: { h: 'Húðin vex í toppa', x: 'Veiran rekur frumurnar áfram. Yfirhúðin rís eins og kóróna og hornlagið þykknar.', b: 'Ro 858; RD 366' },
  },
  framvinda: {
    sena: 'Vartan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Heil yfirhúð', x: 'Hornlagið er þykkur skjöldur úr dauðum frumum.', b: '96' },
      { n: 'Smit', h: 'Veiran fer í rispu', x: 'Hún berst með snertingu og með húðflögum. Hún sýkir frumurnar í neðsta laginu.', b: 'Ro 858', r: ['vor_smit'] },
      { n: 'Vöxtur', h: 'Yfirhúðin þykknar', x: 'Sýktar frumur fjölga sér. Ofar fá þær ljósan baug um kjarnann.', b: 'Ro 858' },
      { n: 'Varta', h: 'Hrjúfir toppar', x: 'Æðar teygja sig upp í toppana. Nýjar veirur verða til efst og losna með dauðum frumum.', b: 'Ro 858', r: ['vor_smit', 'vor_punktar'] },
      { n: 'Bati', h: 'Ónæmiskerfið tekur eftir', x: 'Um helmingur barna með vörtur er laus við þær innan árs, líka án meðferðar.', b: 'Ro 858', r: ['vor_born'] },
    ],
    smatt: 'Þessar gerðir veirunnar eru ekki þær sömu og valda leghálskrabbameini. Blettur sem blæðir, stækkar hratt eða breytir um lit er ekki endilega varta og þarf skoðun.',
  },
  einkenni: [
    { id: 'hrjuft', n: 'Hrjúfur hnúður', p: [2.88, -1.35, 0.6], x: 'Yfirborðið er eins og lítið blómkál.', kedja: ['Hornlagið er orðið þykkt og ójafnt.', 'Yfirhúðin vex upp í marga toppa.', 'Veiran lætur húðfrumur fjölga sér.', 'HPV komst í neðsta lagið um rispu.'], b: 'Ro 858; RD 366', r: ['vor_smit'] },
    { id: 'punktar', n: 'Dökkir punktar', p: [1.05, -8.95, 0.8], x: 'Þeir greina iljavörtu frá siggi og líkþorni.', kedja: ['Blóð storknar í örsmáum æðum.', 'Æðarnar teygja sig með toppunum upp undir yfirborðið.', 'Yfirhúðin vex í toppa.'], b: 'Ro 858', r: ['vor_punktar'] },
    { id: 'dreifa', n: 'Fleiri vörtur í kring', p: [2.7, -0.9, 0.5], x: 'Fólk getur smitað sjálft sig.', kedja: ['Veiran kemst í nýja rispu.', 'Dauðar frumur með veirum flagna af vörtunni.', 'Nýjar veirur verða til í efstu lögunum.'], b: 'Ro 858', r: ['vor_smit'] },
  ],
  maeling: {
    h: 'Hvernig þekkist hún?', x: 'Oftast nægir að horfa á hana.', b: 'Ro 858',
    lidir: [
      { id: 'lina', n: 'Húðlínurnar', heil: 'Línurnar liggja óslitnar yfir húðina.', x: 'Línurnar rofna í vörtunni. Í siggi eru þær heilar.', r: ['vor_punktar'], s: 0.75 },
      { id: 'punktar', n: 'Punktarnir', heil: 'Engir punktar.', x: 'Svartir eða rauðir punktar sáust í öllum vörtum í lítilli rannsókn en ekki í siggi eða líkþorni.', r: ['vor_punktar'], s: 0.75 },
      { id: 'smasja', n: 'Smásjá', heil: 'Jöfn yfirhúð.', x: 'Yfirhúðin rís eins og kóróna og frumur í efri lögum hafa ljósan baug. Þetta er sjaldan nauðsynlegt.', b: 'Ro 858', s: 0.75 },
    ],
  },
  kedja: ['HPV fer í rispu', 'Húðfrumur fjölga sér', 'Hornlagið þykknar', 'Veirur losna með húðflögum'],
  lyf: [],
  inngrip: [
    { id: 'salisyl', n: 'Salisýlsýra á húðina', hlekkur: 2, an: 3, med: 5, h: 'Hornlagið leysist upp', x: 'Sýran mýkir hornlagið svo það flagnar af, lag fyrir lag. Hún drepur ekki veiruna sjálfa.', b: 'GG 979; RD 369' },
    { id: 'frysting', n: 'Frysting', hlekkur: 1, an: 3, med: 6, h: 'Vefurinn er frystur', x: 'Fljótandi nitur frystir vörtuna. Í rannsókn á iljavörtum voru 14% laus eftir 12 vikur, jafnt með frystingu og salisýlsýru.', r: ['vor_evert'] },
  ],
  spurn: [
    { q: 'Hvar sýkir vörtuveiran fyrst?', o: ['Í neðsta lagi yfirhúðar', 'Í hornlaginu', 'Í fitulaginu', 'Í svitakirtlum'], x: 'Hún þarf rispu til að komast þangað.', r: ['vor_smit'] },
    { q: 'Hvers vegna er vartan hrjúf?', o: ['Hornlagið er þykkt og yfirhúðin í toppum', 'Kalk sest í húðina', 'Hún er full af grefti', 'Bein vex undir henni'], x: 'Veiran örvar vöxt húðfrumnanna.', b: 'Ro 858; RD 366' },
    { q: 'Hvað gerist oftast ef ekkert er gert?', o: ['Hún hverfur á endanum', 'Hún verður að krabbameini', 'Hún fer í blóðið', 'Hún breytist í sortuæxli'], x: 'Um helmingur barna er laus við vörtur innan árs.', b: 'Ro 858', r: ['vor_born'] },
    { q: 'Hvað gerir salisýlsýra?', o: ['Leysir upp hornlagið', 'Drepur veiruna', 'Lokar æðum', 'Lætur T-frumur fjölga sér'], x: 'Vefurinn bólgnar, mýkist og flagnar.', b: 'GG 979' },
  ],
  visb: ['Hún fer oft af sjálfu sér, en það tekur tíma.', 'Veira komst inn um rispu.', 'Hrjúfur lítill hnúður, oft á höndum barna.', 'HPV lætur húðina vaxa í toppa.'],
}
