import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e6c078', 'Kláðamaur'], ['#f0e2b8', 'Egg'], ['#d8a070', 'Hornlag'], ['#8a62d0', 'Hvítt blóðkorn'], ['#e8c04a', 'Taug']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const kladamaur: Sjukdomur = {
  id: 'kladamaur', n: 'Kláðamaur', flokkur: 'syking', iBlodi: false, lina: 'Örsmár maur grefur göng í húðina og verpir', litur: '#d8a050', leit: 'scabies sarcoptes scabiei kláði maurakláði útbrot göng permetrín krem ívermektín nætur',
  hvar: {
    h: 'Þar sem húðin er þunn og hlý', x: 'Á fullorðnum er höfuðið yfirleitt laust við maurinn. Smelltu á stað.', r: ['ivklar', 'kla_leidb'],
    stadir: [
      { id: 'hendur', n: 'Hendur og úlnliðir', p: [2.35, -0.6, 0.35], hl: 90, sv: 'blettur', d: 8, m: 'Algengasti staðurinn', med: { h: 'Göng milli fingra', x: 'Þau sjást sem mjóar, bognar línur, um 1 cm á lengd.', r: ['kla_leidb', 'ivklar'] } },
      { id: 'holhond', n: 'Handarkrikar', p: [-1.35, 4.2, 0.2], hl: -90, sv: 'blettur', d: 9, m: 'Rauðar bólur', med: { h: 'Kláðinn nær víðar en maurinn', x: 'Bólurnar eru viðbragð ónæmiskerfisins og koma líka þar sem enginn maur er.', r: ['kla_leidb', 'ivklvef'] } },
      { id: 'mitti', n: 'Mitti og nafli', p: [0.1, 1.6, 0.95], hl: 90, sv: 'blettur', d: 9, m: 'Líka rass og kynfæri', med: { h: 'Hnútar geta setið eftir', x: 'Þeir klæja vikum eða mánuðum saman þótt maurinn sé dauður.', r: ['kla_leidb', 'ivklvef'] } },
      { id: 'faetur', n: 'Fætur', p: [1.1, -8.4, 0.5], hl: 90, sv: 'blettur', d: 8, m: 'Iljar hjá ungbörnum', med: { h: 'Ungbörn fá hann víðar', x: 'Hjá þeim getur hann líka verið í andliti og hársverði.', r: ['kla_leidb'] } },
    ],
  },
  bilun: {
    sena: 'Gongin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hornlagið er heill skjöldur', x: 'Dauðar, flatar frumur verja lifandi húðina undir.', b: '95–96' },
    sjuk: { h: 'Maur í göngum veldur kláða', x: 'Saur, egg og munnvatn maursins vekja ofnæmisviðbragð í húðinni.', r: ['kla_leidb', 'ivklvef'] },
  },
  framvinda: {
    sena: 'Gongin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Hornlagið er heilt', x: 'Það er gert úr 25–30 lögum af dauðum frumum.', b: '96' },
      { n: 'Smit', h: 'Maurinn grefur sig inn', x: 'Hann berst oftast með langri snertingu húðar við húð. Hann er kominn á kaf innan klukkustundar.', r: ['ivklar', 'kla_leidb'] },
      { n: 'Varp', h: 'Tvö til fjögur egg á dag', x: 'Kvendýrið lifir í göngunum í 4–6 vikur. Lirfur klekjast út á 2–4 dögum og skríða upp á húðina.', r: ['ivklvef'] },
      { n: 'Kláði', h: 'Ónæmiskerfið tekur við sér', x: 'Í fyrsta smiti líða oft um fjórar vikur. Næst getur kláðinn komið á 1–3 dögum.', r: ['kla_leidb'] },
      { n: 'Sár', h: 'Bakteríur komast inn', x: 'Klór rífur húðina. Sýking með keðjukokkum getur seinna skaðað nýru og hjarta.', r: ['ivklnat', 'ivklvef'] },
    ],
    smatt: 'Oftast eru aðeins 6–15 göng á líkamanum. Í sjaldgæfri mynd með þykku hrúðri geta maurarnir orðið þúsundir eða milljónir.',
  },
  einkenni: [
    { id: 'kladi', n: 'Kláði, verstur á nóttunni', p: [-1.75, 1.6, 0.3], x: 'Hann heldur vöku fyrir mörgum.', kedja: ['Taugaendar í húðinni ertast.', 'Hvít blóðkorn losa boðefni.', 'Þau bregðast við saur og eggjum maursins.'], r: ['kla_leidb', 'ivklvef'] },
    { id: 'gong', n: 'Mjóar línur í húðinni', p: [2.35, -0.6, 0.35], x: 'Öruggasta merkið. Oft er lítil bóla við annan endann.', kedja: ['Hornlagið lyftist yfir göngunum.', 'Kvendýrið grefur áfram og verpir.'], r: ['kla_leidb'] },
    { id: 'bolur', n: 'Rauðar bólur', p: [0.1, 1.6, 0.95], x: 'Þær eru miklu fleiri en maurarnir.', kedja: ['Æðar víkka og vökvi lekur út.', 'Ónæmiskerfið þekkir maurinn.'], r: ['kla_leidb', 'ivklvef'] },
    { id: 'fleiri', n: 'Aðra á heimilinu klæjar líka', p: [-1.75, 4.3, 0.2], x: 'Sumir eru smitaðir án þess að finna neitt enn.', kedja: ['Maurinn skríður á milli við snertingu.', 'Kláðinn kemur ekki fyrr en vikum síðar.'], r: ['kla_leidb'] },
  ],
  maeling: {
    h: 'Hvernig finnst hann?', x: 'Leitað er að göngunum og maurnum sjálfum.', r: ['kla_leidb'],
    lidir: [
      { id: 'skodun', n: 'Húðsmásjá', heil: 'Jafnt mynstur í húðinni.', x: 'Göngin sjást sem ljós slóð og maurinn sem dökkur depill við endann.', r: ['kla_leidb'], s: 0.5 },
      { id: 'skaf', n: 'Skaf í smásjá', heil: 'Aðeins hornfrumur.', x: 'Yfirborð ganganna er skafið upp. Maur, egg eða saur staðfesta smitið.', r: ['kla_leidb'], s: 0.5 },
      { id: 'blek', n: 'Blekpróf', heil: 'Blekið þurrkast allt af.', x: 'Blek sest í göngin og eftir verður dökk lína.', r: ['kla_leidb'], s: 0.75 },
    ],
  },
  kedja: ['Maur berst á húðina', 'Hann grefur göng og verpir', 'Ónæmiskerfið bregst við', 'Klór opnar húðina fyrir bakteríum'],
  lyf: [{ id: 'ivermektin', skref: 'Maurinn', hlekkur: 1 }],
  inngrip: [
    { id: 'krem', n: 'Permetrínkrem', hlekkur: 1, an: 3, med: 5, h: 'Maurinn lamast', x: 'Efnið truflar natríumgöng í taugum hans. Egg geta lifað fyrstu meðferðina af.', b: 'GG 1818', r: ['ivklnat'] },
    { id: 'aftur', n: 'Seinni umferð', hlekkur: 1, an: 5, med: 6, h: 'Nýju lirfurnar deyja líka', x: 'Meðferðin er endurtekin eftir um viku. Allir á heimilinu fá hana um leið og föt og rúmföt eru þvegin við 50 °C. Kláðinn getur varað í fjórar vikur enn.', r: ['kla_leidb', 'ivklnat'] },
  ],
  spurn: [
    { q: 'Hvers vegna kemur kláðinn ekki strax?', o: ['Ónæmiskerfið þarf tíma til að þekkja maurinn', 'Maurinn sefur fyrst', 'Húðin er dofin', 'Maurinn fer fyrst í blóðið'], x: 'Kláðinn er ofnæmisviðbragð. Í seinna smiti kemur hann miklu fyrr.', r: ['kla_leidb'] },
    { q: 'Hvers vegna er meðferðin endurtekin?', o: ['Egg geta lifað þá fyrri af', 'Fyrri skammturinn er of lítill', 'Maurinn fer í dvala í blóði', 'Húðin venst kreminu'], x: 'Lirfur klekjast út á nokkrum dögum.', r: ['ivklnat'] },
    { q: 'Í hvaða lagi eru göngin?', o: ['Hornlagi', 'Leðurhúð', 'Fitulagi', 'Vöðva'], x: 'Maurinn heldur sig í ysta lagi húðarinnar.', b: '95–96', r: ['ivklvef'] },
    { q: 'Hvað eru oftast mörg göng á líkamanum?', o: ['6–15', 'Eitt', 'Um 500', 'Mörg þúsund'], x: 'Fáir maurar duga til að valda miklum kláða.', r: ['kla_leidb'] },
  ],
  visb: ['Kláðinn heldur honum vakandi á nóttunni.', 'Kærastan hans klórar sér líka.', 'Hann er með rauðar bólur um mittið.', 'Milli fingranna sjást mjóar, bognar línur.'],
}
