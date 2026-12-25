import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#dc3038', 'Háræð'], ['#ffd23a', 'Taugapeptíð'], ['#9a5ab0', 'Mastfruma'], ['#e4e8d8', 'Mítill'], ['#ecc254', 'Fitukirtill']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const rosrodi: Sjukdomur = {
  id: 'rosrodi', n: 'Rósroði', flokkur: 'onaemi', iBlodi: false, lina: 'Æðar og taugar í andliti svara of sterkt', litur: '#d8584e', leit: 'rosacea rósacea rósroði roði í andliti húðsjúkdómur háræðaslit bólur nef kinnar Demodex mítlar hitakóf',
  hvar: {
    h: 'Í miðju andlitinu', x: 'Um 1 af hverjum 20 fullorðnum er með rósroða. Smelltu á stað.', b: '104', r: ['ros_tidni', 'ros_yfir'],
    stadir: [
      { id: 'kinn', n: 'Kinnar', p: [0.33, 6.3, 0.85], hl: 95, sv: 'blettur', d: 6, m: 'Roði og sýnilegar æðar', an: { h: 'Þétt net af háræðum', x: 'Þær stýra því hve mikill hiti tapast um húðina.', b: 'Gu 195' }, med: { h: 'Roðinn situr eftir', x: 'Litlar bólur og graftarbólur geta fylgt.', b: '104', r: ['ros_yfir'] } },
      { id: 'nef', n: 'Nef', p: [0.02, 6.35, 1.05], hl: -85, sv: 'blettur', d: 6, m: 'Getur þykknað', med: { h: 'Stórir fitukirtlar', x: 'Húðin á nefinu þykknar hjá sumum. Það er mun algengara hjá körlum.', r: ['ros_yfir', 'ros_bad'] } },
      { id: 'auga', n: 'Augu', p: [0.27, 6.72, 0.85], hl: 90, sv: 'blettur', d: 6, m: 'Rauð og þurr', med: { h: 'Augun geta fylgt með', x: 'Sumir fá roða, sviða og þurrk í augu og bólgu í augnlok.', r: ['ros_bad'] } },
    ],
  },
  bilun: {
    sena: 'Rodinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Grannar háræðar undir húðinni', x: 'Til hægri er sneið úr kinninni. Örsmáir mítlar búa í hársekkjum margra án þess að það finnist.', r: ['ros_mitill'] },
    sjuk: { h: 'Æðarnar eru víðar og húðin bólgin', x: 'Taugar og ónæmisfrumur í húðinni bregðast of sterkt við hita, sól og fleiru.', r: ['ros_yfir', 'ros_ny'] },
  },
  framvinda: {
    sena: 'Rodinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Æðarnar þrengjast aftur', x: 'Húðin roðnar í hita því háræðarnar fyllast af blóði. Hjá flestum gengur það yfir.', b: '97; Gu 195' },
      { n: 'Köst', h: 'Roðinn kemur og fer', x: 'Hiti, kuldi, sól, sterkur matur, áfengi eða streita erta taugaenda. Þeir losa taugapeptíð sem víkka æðarnar.', r: ['ros_yfir'] },
      { n: 'Stöðugur roði', h: 'Æðarnar haldast víðar', x: 'Roðinn hverfur ekki á milli kasta. Fínar æðar fara að sjást í gegnum húðina.', b: '104', r: ['ros_yfir'] },
      { n: 'Bólur', h: 'Ónæmisfrumur safnast við hársekkina', x: 'Varnarpeptíðið LL-37 er í meira magni en venjulega. Það kyndir undir bólgu og nýjum æðum.', r: ['ros_yfir', 'ros_ny'] },
      { n: 'Þykknun', h: 'Húðin á nefinu þykknar', x: 'Fitukirtlar og bandvefur stækka og yfirborðið verður hnúðótt. Fæstir fara á þetta stig.', b: 'GG 1811', r: ['ros_yfir'] },
    ],
    smatt: 'Stigin koma ekki alltaf í þessari röð og sumir fá aðeins eitt þeirra. Fleiri mítlar finnast hjá mörgum en deilt er um hvort þeir séu orsök eða afleiðing.',
  },
  einkenni: [
    { id: 'rodi', n: 'Roði í andliti', p: [0.33, 6.3, 0.88], x: 'Hann er mestur á kinnum, nefi, höku og enni.', kedja: ['Meira blóð er í húðinni.', 'Háræðarnar víkka.', 'Taugaendar losa taugapeptíð.', 'Hiti, sól eða matur erti þá.'], b: '104', r: ['ros_yfir'] },
    { id: 'svidi', n: 'Sviði og stingir', p: [-0.33, 6.3, 0.88], x: 'Húðin þolir illa krem og vind.', kedja: ['Taugarnar eru næmari en áður.', 'Varnarlag húðarinnar er skert.', 'Bólga er í húðinni.'], r: ['ros_yfir', 'ros_ny'] },
    { id: 'bolur', n: 'Bólur', p: [0.02, 5.75, 0.9], x: 'Þær líkjast þrymlabólum en fílapenslar fylgja ekki.', kedja: ['Daufkyrningar og T-frumur safnast við hársekkinn.', 'LL-37 kallar þær til.', 'Ónæmiskerfi húðarinnar er ofvirkt.'], r: ['ros_bad', 'ros_ny'] },
    { id: 'augu', n: 'Sviði í augum', p: [0.27, 6.72, 0.88], x: 'Þetta getur komið á undan roðanum í húðinni.', kedja: ['Tárin verja augað verr.', 'Augnlokin eru bólgin.'], r: ['ros_bad'] },
  ],
  maeling: {
    h: 'Hvernig þekkist rósroði?', x: 'Engin blóðprufa er til. Greiningin byggist á því sem sést á húðinni og sögu sjúklingsins.', r: ['ros_yfir', 'ros_bad'],
    lidir: [
      { id: 'stadur', n: 'Staðsetning', heil: 'Roði sem gengur yfir.', x: 'Roðinn er í miðju andlitinu og hverfur ekki.', b: '104', r: ['ros_yfir'], s: 0.5 },
      { id: 'aedar', n: 'Fínar æðar', heil: 'Sjást lítið.', x: 'Rauðar línur sjást í húðinni. Þær eru víkkaðar æðar.', b: '104', r: ['ros_yfir'], s: 0.5 },
      { id: 'bolur', n: 'Bólur án fílapensla', heil: 'Slétt húð.', x: 'Það er helsti munurinn á rósroða og þrymlabólum.', r: ['ros_bad'], s: 0.75 },
      { id: 'nef', n: 'Þykkt húðar', heil: 'Jafnt yfirborð.', x: 'Þykk og hnúðótt húð á nefi dugar ein og sér til greiningar.', r: ['ros_bad'], s: 1 },
    ],
  },
  kedja: ['Hiti, sól eða matur ertir taugaenda', 'Háræðarnar víkka', 'Ónæmisfrumur safnast að', 'Húðin þykknar'],
  lyf: [{ id: 'ivermektin', skref: 'Áhrifin', hlekkur: 2 }, { id: 'doxycyklin', skref: 'Áhrifin', hlekkur: 2 }, { id: 'isotretinoin', skref: 'Fitukirtillinn', hlekkur: 3 }],
  inngrip: [
    { id: 'kveikjur', n: 'Færri kveikjur', hlekkur: 0, an: 1, med: 0, h: 'Taugarnar fá frið', x: 'Kveikjurnar eru misjafnar eftir fólki. Sólarvörn minnkar ertingu frá útfjólubláum geislum.', r: ['ros_yfir'] },
    { id: 'aedalyf', n: 'Lyf sem þrengir æðar', hlekkur: 1, an: 2, med: 5, h: 'Vöðvinn í æðaveggnum dregst saman', x: 'Brimonidín virkjar alfa-2-viðtaka í æðum húðarinnar. Roðinn minnkar á meðan lyfið virkar.', b: 'RD 363', r: ['ros_yfir'] },
    { id: 'leysir', n: 'Leysir', hlekkur: 1, an: 2, med: 6, h: 'Ljósið hitar blóðið í víðu æðunum', x: 'Blóðrauðinn drekkur í sig ljósið. Æðin lokast en húðin í kring sleppur að mestu.', r: ['ros_leysir'] },
  ],
  spurn: [
    { q: 'Hvar í andliti er rósroði mestur?', o: ['Í miðju andlitinu', 'Við hársvörðinn', 'Á bak við eyrun', 'Undir kjálkanum'], x: 'Roðinn er á kinnum, nefi, höku og enni.', b: '104', r: ['ros_yfir'] },
    { q: 'Hvað losa taugaendarnir sem víkkar æðarnar?', o: ['Taugapeptíð', 'Insúlín', 'Magasýru', 'Melanín'], x: 'Efni eins og CGRP og P-efni láta háræðarnar víkka.', r: ['ros_yfir'] },
    { q: 'Hvað greinir rósroða frá þrymlabólum?', o: ['Fílapenslar fylgja ekki', 'Bólurnar eru á baki', 'Hann kemur aðeins hjá unglingum', 'Hann er smitandi'], x: 'Tappaðir hársekkir eru kjarninn í þrymlabólum en ekki í rósroða.', r: ['ros_bad'] },
    { q: 'Hvað er vitað um mítlana í hársekkjunum?', o: ['Þeir eru fleiri hjá mörgum en óvíst er um orsök', 'Þeir finnast aðeins í rósroða', 'Þeir valda öllum rósroða', 'Þeir lifa í blóðinu'], x: 'Margir hafa þá án þess að vita af því.', r: ['ros_yfir', 'ros_mitill'] },
  ],
  visb: ['Einkennin koma oft í köstum.', 'Heitt kaffi, sól eða vínglas getur kveikt á þeim.', 'Fínar æðar sjást í húðinni.', 'Roði á kinnum og nefi sem hverfur ekki.'],
}
