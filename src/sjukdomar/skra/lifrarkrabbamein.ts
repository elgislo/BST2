import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#8e3428', 'Lifur'], ['#c8b070', 'Æxli'], ['#d02c30', 'Slagæð'], ['#4a62b8', 'Portæð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const lifrarkrabbamein: Sjukdomur = {
  id: 'lifrarkrabbamein', n: 'Lifrarkrabbamein', flokkur: 'krabbi', lina: 'Æxli vex upp úr lifur sem hefur lengi verið sködduð', litur: '#c0a050', leit: 'hcc hepatocellular carcinoma liver cancer hepatoma lifrarfrumukrabbamein lifur æxli skorpulifur aflatoxín afp tace meinvörp í lifur',
  hvar: {
    h: 'Byrjar í lifrarfrumunum', x: 'Algengustu æxli í lifur koma þó annars staðar frá. Smelltu á stað.', b: 'Ro 637–639',
    stadir: [
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.7, 0.6], hl: -90, lif: ['lifur'], d: 10, m: 'Eitt æxli eða mörg', an: { h: 'Vinnur úr blóði frá þörmum', x: 'Þrír fjórðu blóðsins koma um portæðina og fjórðungur um slagæð.', b: '469', r: ['lkr_butar'] }, med: { h: 'Lifrarfrumur skipta sér stjórnlaust', x: 'Oftast er lifrin fyrir með skorpulifur eða langvinna lifrarbólgu.', b: 'Ro 637–638', r: ['lkr_butar'] } },
      { id: 'ristill', n: 'Ristill', p: [0.95, 0.9, 0.6], hl: 95, lif: ['ristill'], d: 9, m: 'Þaðan koma oft meinvörp', med: { h: 'Meinvörp í lifur', x: 'Þau eru algengasta illkynja æxlið þar. Oft koma þau frá ristli, lungum eða brjósti.', b: 'Ro 639' } },
      { id: 'kvidur', n: 'Kviðarhol', p: [0.1, 0.5, 0.9], hl: 110, sv: 'blettur', d: 11, m: 'Vökvi eykst', med: { h: 'Kviðurinn þenst hraðar út', x: 'Hröð versnun hjá fólki með skorpulifur getur verið fyrsta merkið.', b: 'Ro 639' } },
    ],
  },
  bilun: {
    sena: 'Hnutarnir', horn: HORN, lykill: LYKILL,
    heil: { h: 'Raðir af lifrarfrumum', x: 'Blóðið rennur á milli þeirra og hver fruma nær til þess.', b: '469' },
    sjuk: { h: 'Æxli í skorpinni lifur', x: 'Raðirnar þykkna og verða óreglulegar. Æxlið fær blóð aðallega frá slagæðum en ekki portæðinni.', b: 'Ro 638', r: ['lkr_butar'] },
  },
  framvinda: {
    sena: 'Hnutarnir', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Lifrin er slétt', x: 'Frumurnar skipta sér sjaldan nema til að bæta fyrir skaða.', b: 'Ro 607' },
      { n: 'Skorpulifur', h: 'Frumur deyja og aðrar koma í staðinn', x: 'Með hverri skiptingu geta safnast villur í DNA. Skorpulifur eykur hættuna meira en þrítugfalt.', b: 'Ro 638', r: ['lkr_butar'] },
      { n: 'Byrjun', h: 'Einn hnútur sker sig úr', x: 'Hann stækkar umfram hina og fær sínar eigin slagæðar. Oftast finnst ekkert.', b: 'Ro 637–638' },
      { n: 'Vöxtur', h: 'Æxlið vex inn í æðar', x: 'Þannig dreifir það sér um lifrina sjálfa.', b: 'Ro 638' },
      { n: 'Langt gengið', h: 'Æxli lokar portæðinni', x: 'Það getur líka náð inn í neðri holæð og upp í hjarta.', b: 'Ro 638' },
    ],
    smatt: 'Þar sem lifrarbólga B er landlæg myndast tæpur helmingur æxlanna í lifur sem er ekki skorpin.',
  },
  einkenni: [
    { id: 'ekkert', n: 'Ekkert í fyrstu', p: [0.1, 6.95, 0.85], x: 'Þess vegna er fylgst með fólki sem er í hættu.', kedja: ['Æxlið er enn lítið.', 'Lifrin sinnir áfram verkum sínum.'], b: 'Ro 639', r: ['lkr_butar'] },
    { id: 'verkur', n: 'Verkur undir hægri rifjum', p: [-0.95, 2.7, 0.75], x: 'Stundum fylgir hiti.', kedja: ['Lifrin stækkar hratt.', 'Æxlið vex.'], b: 'Ro 639' },
    { id: 'kvidur', n: 'Þaninn kviður', p: [0.1, 0.5, 0.9], x: 'Vökvinn eykst hratt og getur verið blóðugur.', kedja: ['Þrýstingur hækkar í portæðinni.', 'Æxli eða örvefur þrengir að henni.'], b: 'Ro 609, 639' },
    { id: 'gula', n: 'Gul húð og augu', p: [0.25, 7.05, 0.75], x: 'Merki um að lifrin ráði ekki við verkin sín.', kedja: ['Gallrauði safnast í blóðið.', 'Of fáar heilar lifrarfrumur eru eftir.'], b: 'Ro 604, 606' },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Fylgst er með fólki með skorpulifur á hálfs árs fresti.', b: 'Ro 639',
    lidir: [
      { id: 'omun', n: 'Ómun', heil: 'Jöfn áferð.', x: 'Hnútur sker sig úr. Rúmlega þriðjungur æxla á byrjunarstigi sést þó ekki, jafnvel þótt AFP sé mælt líka.', r: ['lkr_butar'], s: 0.5 },
      { id: 'mynd', n: 'Tölvusneiðmynd með skuggaefni', heil: 'Lifrin lýsist jafnt.', x: 'Æxlið lýsist fyrst því það fær slagæðablóð. Svo dofnar það á undan lifrinni í kring.', r: ['lkr_butar'], s: 0.75 },
      { id: 'afp', n: 'AFP í blóði', heil: 'Lágt gildi.', x: 'Hækkar aðeins hjá um helmingi og oft seint. Það getur líka hækkað í lifrarbólgu og á meðgöngu.', b: 'Ro 639', s: 0.75 },
    ],
  },
  kedja: ['Lifrarbólga, áfengi eða fita skaðar lifrina', 'Frumur skipta sér aftur og aftur', 'Stökkbreytt fruma myndar æxli', 'Æxlið fær eigin slagæðar og vex í æðar'],
  lyf: [{ id: 'tenofovir', skref: 'Víxlritinn', hlekkur: 0 }, { id: 'sofosbuvir', skref: 'Pólýmerasinn', hlekkur: 0 }],
  inngrip: [
    { id: 'brennsla', n: 'Brennsla eða skurðaðgerð', hlekkur: 2, an: 2, med: 5, h: 'Æxlinu er eytt', x: 'Nál hitar æxlið þar til frumurnar deyja. Það virkar vel á æxli upp að 3 cm. Lifrin er áfram skorpin og ný æxli geta myndast.', b: 'Ro 639', r: ['lkr_butar'] },
    { id: 'tace', n: 'Lokun slagæðar', hlekkur: 3, an: 3, med: 6, h: 'Blóðið kemst ekki að', x: 'Efni sem lokar slagæðinni er sent að æxlinu, oft með krabbalyfi. Lifrin lifir áfram á blóði úr portæðinni.', r: ['lkr_butar'] },
    { id: 'motefni', n: 'Atezólízúmab og bevasízúmab', hlekkur: 3, an: 4, med: 7, h: 'T-frumur ráðast á æxlið', x: 'Annað mótefnið tekur bremsuna af T-frumum og hitt hindrar nýjar æðar. Miðgildi lifunar var 19,2 mánuðir en 13,4 með sórafeníbi.', b: 'RD 721', r: ['lkr_lyf'] },
  ],
  spurn: [
    { q: 'Hvaðan fær æxlið mest af blóði sínu?', o: ['Frá slagæðum', 'Frá portæðinni', 'Frá gallgöngum', 'Frá sogæðum'], x: 'Þess vegna er hægt að loka slagæðinni og hlífa lifrinni.', r: ['lkr_butar'] },
    { q: 'Hvað er algengasta illkynja æxlið í lifur?', o: ['Meinvarp frá öðru líffæri', 'Krabbamein úr lifrarfrumum', 'Krabbamein í gallgöngum', 'Krabbamein í æðum'], x: 'Oft er það frá ristli, lungum eða brjósti.', b: 'Ro 639' },
    { q: 'Hvers vegna eykur skorpulifur hættuna?', o: ['Frumur skipta sér stöðugt í bólgnum vef', 'Örvefur breytist í krabbamein', 'Gall safnast í blóðið', 'Lifrin kólnar'], x: 'Með hverri skiptingu geta safnast villur í DNA.', b: 'Ro 638' },
    { q: 'Hvaða bólusetning hefur fækkað tilfellum?', o: ['Gegn lifrarbólgu B', 'Gegn inflúensu', 'Gegn mislingum', 'Gegn berklum'], x: 'Það sást í Taívan eftir að farið var að bólusetja þjóðina.', b: 'Ro 639', r: ['lkr_bolu'] },
  ],
  visb: ['Hann hefur verið með lifrarbólgu í þrjátíu ár.', 'Hann fer í ómun á hálfs árs fresti.', 'AFP hefur hækkað.', 'Hnútur í lifrinni lýsist upp þegar skuggaefnið er í slagæðunum.'],
}
