import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ff8a2a', 'Járn'], ['#c9d4ee', 'Ferritín'], ['#8fb8e8', 'Transferrín'], ['#d0282e', 'Rauðkorn'], ['#bfe8ff', 'Súrefni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.8, 14], a: [0.45, 0, 0] }
export const blodleysi: Sjukdomur = {
  id: 'blodleysi', n: 'Járnskortsblóðleysi', flokkur: 'hjarta', lina: 'Rauðkornin fá ekki nóg járn', litur: '#ff8a5a', iBlodi: true, leit: 'anemia blóðleysi járnskortur ferritín blóðrauði hemóglóbín fölvi þreyta',
  hvar: {
    h: 'Allur líkaminn fær minna súrefni', x: 'Járn er í miðju blóðrauðans sem ber súrefnið. Smelltu á stað.', b: '337, 346; Ro 420',
    stadir: [
      { id: 'mergur', n: 'Beinmergur', p: [0.82, -3, 0.2], hl: 90, lif: ['beinmergur'], d: 9, m: 'Vantar járn í kornin', an: { h: 'Verksmiðja rauðkornanna', x: 'Forverar rauðkorna taka við járni og búa til blóðrauða.', b: '337' }, med: { h: 'Lítil og föl korn', x: 'Án járns verður blóðrauðinn lítill og kornin minni en vanalega.', b: 'Gu 420; Ro 421' } },
      { id: 'skeifugorn', n: 'Skeifugörn', p: [-0.2, 1.85, 0.5], hl: -90, lif: ['skeifugorn'], d: 9, m: 'Járn er tekið upp hér', an: { h: 'Hliðið inn', x: 'Líkaminn getur ekki skilið út umframjárn. Hann stýrir því hve mikið er tekið upp.', b: 'Ro 420' }, med: { h: 'Reynir að taka upp meira', x: 'Þegar járn vantar minnkar hormónið hepsidín og meira járn kemst í blóðið.', b: 'Ro 420' } },
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: 90, lif: ['hjarta'], d: 9, m: 'Dælir meira', an: { h: 'Rólegur taktur', x: 'Hver skammtur af blóði ber nóg súrefni.', b: 'Gu 421' }, med: { h: 'Bætir upp þunnt blóð', x: 'Hjartað eykur afköstin í hvíld. Við áreynslu á það lítið eftir og fólk mæðist.', b: 'Gu 421' } },
      { id: 'hud', n: 'Húð og slímhúð', p: [0.25, 6.35, 0.85], hl: 90, sv: 'blettur', d: 8, m: 'Fölvi', an: { h: 'Rauður undirtónn', x: 'Blóðrauði í háræðum gefur húðinni lit.', b: '346' }, med: { h: 'Föl húð', x: 'Minni blóðrauði þýðir minni roði.', b: '346' } },
    ],
  },
  bilun: {
    sena: 'Jarnskortur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Járnið fer í hring', x: 'Ferritín geymir járnið og transferrín flytur það í beinmerginn. Þar fer það í blóðrauða.', b: '337; Ro 420' },
    sjuk: { h: 'Forðinn er tómur', x: 'Mergurinn fær lítið járn. Rauðkornin verða lítil og föl og bera minna súrefni.', b: 'Ro 421; Gu 420' },
  },
  framvinda: {
    sena: 'Jarnskortur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Nægt járn', h: 'Lítið fer til spillis', x: 'Aðeins 1 til 2 mg tapast á dag og fæðan bætir það upp.', b: 'Ro 420' },
      { n: 'Forðinn minnkar', h: 'Ferritín fellur fyrst', x: 'Blæðing frá meltingarvegi eða miklar blæðingar úr legi eru algengustu orsakir á Vesturlöndum. Blóðið er enn eðlilegt.', b: 'Ro 421' },
      { n: 'Járn í blóði fellur', h: 'Flutningurinn er hálftómur', x: 'Lifrin býr til fleiri flutningsprótein en þau finna lítið járn.', b: 'Ro 421' },
      { n: 'Blóðleysi', h: 'Lítil og föl rauðkorn', x: 'Nú dugar járnið ekki í blóðrauða. Þreyta, kulvísi og fölvi koma í ljós.', b: 'Ro 421; 346' },
      { n: 'Járnið kemur aftur', h: 'Mergurinn tekur við sér', x: 'Ung rauðkorn fara að sjást í blóði eftir 4 til 7 daga. Finna þarf af hverju járnið vantaði.', b: 'GG 1082; Ro 421' },
    ],
    smatt: 'Járnskortur er algengasta orsök blóðleysis, en ekki sú eina. B12- og fólatskortur gera kornin stór í stað þess að minnka þau.',
  },
  einkenni: [
    { id: 'threyta', n: 'Þreyta', p: [0.05, 6.05, 0.75], x: 'Stiginn er lengri en áður.', kedja: ['Vöðvar og heili fá minna súrefni.', 'Hvert rauðkorn ber minna af blóðrauða.', 'Járnforðinn er búinn.'], b: '346; Ro 421' },
    { id: 'folvi', n: 'Fölvi', p: [0.25, 6.35, 0.85], x: 'Sést vel innan á augnlokunum.', kedja: ['Minna af rauðu litarefni er í háræðunum.', 'Kornin eru lítil og föl.', 'Beinmerginn vantar járn.'], b: '346; Ro 421' },
    { id: 'maedi', n: 'Mæði og hjartsláttur', p: [0.2, 3.95, 0.8], x: 'Hjartað hamast við litla áreynslu.', kedja: ['Hjartað dælir meira til að bæta upp þunnt blóð.', 'Hver skammtur ber lítið súrefni.', 'Blóðrauðinn er lítill.'], b: 'Gu 421' },
    { id: 'pica', n: 'Löngun í mold eða leir', p: [-0.05, 5.95, 0.8], x: 'Undarlegt en þekkt einkenni.', kedja: ['Sumir fá löngun í hluti sem eru ekki matur.', 'Ástæðan er ekki vel skilin.', 'Þetta fylgir langvinnum járnskorti.'], b: 'Ro 421' },
  ],
  maeling: {
    h: 'Hvað sést í blóðinu?', x: 'Mælingarnar breytast í ákveðinni röð. Forðinn fellur löngu á undan blóðrauðanum.', b: 'Ro 421',
    lidir: [
      { id: 'ferritin', n: 'Ferritín', heil: 'Endurspeglar góðan forða.', x: 'Lágt gildi þýðir að forðinn er lítill. Það fellur fyrst.', b: 'Ro 420, 421', s: 0.25 },
      { id: 'mettun', n: 'Transferrínmettun', heil: 'Um þriðjungur sætanna er með járn.', x: 'Fleiri flutningsprótein eru á ferðinni en færri bera járn.', b: 'Ro 420, 421', s: 0.5 },
      { id: 'hb', n: 'Blóðrauði og stærð korna', heil: 'Eðlilegur blóðrauði og jafnstór korn.', x: 'Blóðrauðinn er lítill og kornin smá. Þetta kemur síðast.', b: 'Ro 421; RD 334', s: 0.75 },
      { id: 'orsok', n: 'Leit að blæðingu', heil: 'Engin blæðing.', x: 'Járnskortur er vísbending. Sár, æxli í ristli eða miklar tíðablæðingar geta legið að baki.', b: 'Ro 421', s: 0.75 },
    ],
  },
  kedja: ['Blæðing, lítið járn í fæðu eða aukin þörf', 'Járnforðinn tæmist', 'Lítill blóðrauði í hverju korni', 'Vefirnir fá minna súrefni'],
  lyf: [],
  inngrip: [
    { id: 'orsok', n: 'Stöðva blæðinguna', hlekkur: 0, an: 3, med: 4, h: 'Lekinn þarf að hætta', x: 'Ef blóð tapast áfram fer járnið jafnóðum. Þess vegna er orsökin alltaf fundin.', b: 'Ro 421' },
    { id: 'jarn', n: 'Járn', hlekkur: 1, an: 3, med: 4, h: 'Hráefni í blóðrauða', x: 'Járn er tekið upp í skeifugörn og efst í ásgörn. Það getur valdið magaóþægindum. Of mikið járn er eitrað, sérstaklega fyrir börn.', b: 'RD 336, 337; GG 1082' },
    { id: 'faeda', n: 'Járn í mat', hlekkur: 1, an: 2, med: 1, h: 'Kjöt og korn eru ólík', x: 'Járn úr kjöti er bundið hemi og nýtist betur en járn úr jurtum.', b: 'RD 335; Ro 420' },
  ],
  spurn: [
    { q: 'Hvað fellur fyrst þegar járn vantar?', o: ['Ferritín', 'Blóðrauði', 'Stærð rauðkorna', 'Hvít blóðkorn'], x: 'Forðinn tæmist áður en blóðleysið sést.', b: 'Ro 421' },
    { q: 'Hvernig eru rauðkornin í járnskortsblóðleysi?', o: ['Lítil og föl', 'Stór og dökk', 'Sigðlaga', 'Með kjarna'], x: 'Þau hafa minna af blóðrauða.', b: 'Gu 420; Ro 421' },
    { q: 'Hvað er algengasta orsök járnskorts á Vesturlöndum?', o: ['Langvinn blæðing', 'Sýking', 'Of mikið C-vítamín', 'Nýrnasteinar'], x: 'Oftast blæðir frá meltingarvegi eða legi.', b: 'Ro 421' },
    { q: 'Hvaða prótein flytur járn í blóði?', o: ['Transferrín', 'Ferritín', 'Albúmín', 'Insúlín'], x: 'Ferritín geymir það.', b: '337; Ro 420' },
  ],
  visb: ['31 árs kona er þreytt og alltaf kalt.', 'Hún er föl og mæðist í stiganum.', 'Hún hefur haft miklar tíðablæðingar í tvö ár.', 'Rauðkornin eru smá og ferritínið mjög lágt.'],
}
