import type { Heilkenni } from '../gerd'

export const efnaskiptavilla: Heilkenni = {
  id: 'efnaskiptavilla', n: 'Efnaskiptavilla', lina: 'Þrjú af fimm merkjum á sama tíma', litur: '#e0a050', leit: 'efnaskiptavilla metabolic syndrome insúlínviðnám kviðfita blóðsykur blóðþrýstingur þríglýseríð hdl syndrome x',
  skref: [
    {
      t: 'Merkin fimm', h: 'Þrjú duga', x: 'Efnaskiptavilla er heiti á því þegar að minnsta kosti þrjú af fimm merkjum fara saman. Fyrir hvert þeirra eru sett mörk.', b: 'Gu 951', r: ['mets_yfirlit'], vissa: 'stadfest', sena: 'Fimm',
      kostir: [
        { n: 'Eitt', x: 'Stórt mittismál eitt og sér er ekki efnaskiptavilla.', r: ['mets_yfirlit'] },
        { n: 'Tvö', x: 'Hækkaður blóðsykur bætist við. Enn vantar eitt merki.', r: ['mets_yfirlit'] },
        { n: 'Þrjú', x: 'Með hækkuðum blóðþrýstingi er mörkunum náð. Það skiptir ekki máli hvaða þrjú merki það eru.', r: ['mets_yfirlit'] },
      ],
      smatt: 'Hin merkin tvö eru mikið þríglýseríð og lítið HDL-kólesteról.',
    },
    {
      t: 'Kviðfitan', h: 'Staðurinn skiptir máli', x: 'Fita í kringum líffærin í kviðnum tengist öllum merkjunum. Meira en 80 af hverjum 100 með efnaskiptavillu hafa mikla kviðfitu.', b: 'Gu 951', r: ['mets_yfirlit'], vissa: 'stadfest', sena: 'Kvidurinn',
      lykill: [['#e0c060', 'Fita'], ['#c08078', 'Þarmar'], ['#9a4a50', 'Vöðvar']],
      kostir: [
        { n: 'Lítil kviðfita', x: 'Mest af fitunni er undir húðinni.', b: 'Gu 951' },
        { n: 'Mikil kviðfita', x: 'Fita safnast á milli líffæranna, innan við kviðvöðvana.', b: 'Gu 951', r: ['mets_yfirlit'] },
      ],
      hlekkir: [['#/sjukdomar/offita', 'Offita']],
      smatt: 'Myndin er einfaldað þversnið af kvið.',
    },
    {
      t: 'Insúlínið', h: 'Frumurnar svara verr', x: 'Insúlín fjölgar hliðum fyrir glúkósa í vöðvum og fitu. Við insúlínviðnám þarf meira insúlín til að ná sama árangri.', b: '45, 321; Gu 951', vissa: 'liklegt', sena: 'Hlidin',
      lykill: [['#5aa0e0', 'Insúlín'], ['#f0e8d8', 'Glúkósi'], ['#c08a50', 'Hlið']],
      kostir: [
        { n: 'Gott svar', x: 'Svolítið insúlín nægir til að glúkósinn komist inn.', b: '45, 321' },
        { n: 'Insúlínviðnám', x: 'Brisið býr til meira insúlín en færri hlið opnast. Blóðsykurinn hækkar þegar það hefur ekki undan.', b: 'Gu 951' },
      ],
      hlekkir: [['#/sjukdomar/sykursyki2', 'Sykursýki 2']],
      smatt: 'Ekki er fullvíst hvernig viðnámið verður til. Truflun á boðum innan frumunnar er talin líklegust.',
    },
    {
      t: 'Blóðfitan', h: 'Meira af einu, minna af öðru', x: 'Þríglýseríð hækkar og HDL lækkar. Sú blanda fylgir aukinni æðakölkun.', b: 'Gu 951; Ro 305', r: ['mets_yfirlit'], vissa: 'stadfest', sena: 'Blodfitan',
      lykill: [['#e89050', 'Agnir með þríglýseríði'], ['#70a8d8', 'HDL']],
      kostir: [
        { n: 'Venjulega', x: 'Lítið er af þríglýseríði og nóg af HDL.', r: ['mets_yfirlit'] },
        { n: 'Í efnaskiptavillu', x: 'Ögnum með þríglýseríði fjölgar og HDL fækkar. LDL-agnirnar verða líka minni og þéttari.', b: 'Ro 305', r: ['mets_yfirlit'] },
      ],
      hlekkir: [['#/sjukdomar/aedakolkun', 'Æðakölkun']],
      smatt: 'Fjöldi agnanna er til skýringar.',
    },
    {
      t: 'Líffærin', h: 'Hvar áhrifin koma fram', x: 'Merkin sjást í mælingum löngu áður en fólk finnur fyrir þeim. Smelltu á staðina.', b: 'Gu 951; Ro 305', vissa: 'stadfest',
      stadir: [
        { id: 'hjarta', n: 'Hjarta', p: [0.25, 3.8, 0.7], hl: 90, lif: ['hjarta'], d: 7, m: 'Kransæðar', med: { h: 'Hjarta og æðar', x: 'Æðakölkun er alvarlegasta afleiðingin. Hún eykur hættu á hjartaáfalli og heilaslagi.', b: 'Gu 951', r: ['mets_yfirlit'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Fita í lifur', med: { h: 'Lifur', x: 'Fita getur safnast fyrir í lifrarfrumunum.', b: 'Gu 951; Ro 305' } },
        { id: 'bris', n: 'Bris', p: [0.2, 2.3, 0.6], hl: 90, lif: ['bris'], d: 7, m: 'Meira insúlín', med: { h: 'Bris', x: 'Beta-frumurnar framleiða aukið insúlín til að vega upp á móti viðnáminu. Ef þær hafa ekki undan kemur fram sykursýki 2.', b: 'Gu 951' } },
      ],
      hlekkir: [['#/sjukdomar/fitulifur', 'Fitulifur'], ['#/sjukdomar/haprystingur', 'Háþrýstingur']],
    },
    {
      t: 'Áhættan', h: 'Meiri hætta á hjartaáfalli', x: 'Súlurnar sýna hve margfalt áhættan er miðað við fólk án efnaskiptavillu.', r: ['mets_haetta'], vissa: 'liklegt', sena: 'Ahaettan',
      kostir: [
        { n: 'Hjarta og æðar', x: 'Áhættan á hjarta- og æðasjúkdómum er um tvöföld.', r: ['mets_haetta'] },
        { n: 'Andlát', x: 'Áhættan á andláti á rannsóknartímanum var um 1,5 föld.', r: ['mets_haetta'] },
      ],
      smatt: 'Óvíst er hvort villan segir meira en merkin gera hvert fyrir sig.',
    },
    {
      t: 'Aldurinn', h: 'Algengara með árunum', x: 'Í stórri bandarískri rannsókn var hlutfallið margfalt hærra meðal eldra fólks.', r: ['mets_yfirlit'], vissa: 'stadfest', sena: 'Fjoldinn', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: '20 til 29 ára', x: 'Um 7 af hverjum 100.', r: ['mets_yfirlit'] },
        { n: '60 til 69 ára', x: 'Um 44 af hverjum 100.', r: ['mets_yfirlit'] },
      ],
    },
    {
      t: 'Hreyfing', h: 'Merkin geta gengið til baka', x: 'Í samantekt á 16 rannsóknum bætti regluleg hreyfing í þrjá mánuði eða lengur mitti, blóðþrýsting, blóðsykur og blóðfitu. Áhrifin á hvert merki voru lítil.', r: ['mets_hreyfing'], vissa: 'liklegt', sena: 'Hlidin',
      lykill: [['#5aa0e0', 'Insúlín'], ['#f0e8d8', 'Glúkósi'], ['#c08a50', 'Hlið']],
      smatt: 'Myndin sýnir vöðvafrumu sem svarar insúlíni vel. Oft eru líka notuð lyf við einstökum merkjum, til dæmis blóðþrýstingi.',
    },
  ],
  breytt: [
    { n: 'Skilgreiningin', adur: 'Árið 1999 þurfti að sýna fram á insúlínviðnám til að tala um efnaskiptavillu.', nu: 'Frá 2009 nægja einhver þrjú af merkjunum fimm. Ekkert þeirra er skylda.', vissa: 'stadfest', r: ['mets_yfirlit'] },
    { n: 'Er þetta eitt heilkenni?', adur: 'Árið 1988 var merkjunum lýst sem einni heild og hún nefnd „syndrome X“.', nu: 'Deilt er um hvort þau eigi sér eina orsök. Sá sem lýsti heilkenninu efaðist síðar sjálfur um gagnsemi heitisins.', vissa: 'ovist', r: ['mets_yfirlit'] },
  ],
  spurn: [
    { q: 'Hve mörg merki af fimm þarf?', o: ['Þrjú', 'Eitt', 'Öll fimm', 'Tvö'], x: 'Það skiptir ekki máli hver þau eru.', r: ['mets_yfirlit'] },
    { q: 'Hvaða fita tengist efnaskiptavillu mest?', o: ['Fita í kringum líffæri í kvið', 'Fita undir húð á lærum', 'Fita í beinmerg', 'Fita í kringum augun'], x: 'Hún er innan við kviðvöðvana.', b: 'Gu 951' },
    { q: 'Hvað er insúlínviðnám?', o: ['Frumurnar svara insúlíni verr', 'Brisið hættir að búa til insúlín', 'Insúlín breytist í glúkósa', 'Ofnæmi fyrir insúlíni'], x: 'Þá þarf meira insúlín til að ná sama árangri.', b: 'Gu 951' },
    { q: 'Hvað gerist við HDL í efnaskiptavillu?', o: ['Það lækkar', 'Það hækkar', 'Það breytist í þríglýseríð', 'Ekkert'], x: 'Þríglýseríð hækkar á sama tíma.', b: 'Gu 951; Ro 305' },
    { q: 'Hvert af þessu er eitt af merkjunum fimm?', o: ['Hækkaður blóðþrýstingur', 'Hár líkamshiti', 'Fá blóðkorn', 'Reykingar'], x: 'Hin eru mittismál, blóðsykur, þríglýseríð og HDL.', r: ['mets_yfirlit'] },
    { q: 'Hvað er áhættan á hjarta- og æðasjúkdómum mikið meiri?', o: ['Um tvöföld', 'Um tíföld', 'Hún er minni', 'Hún er sú sama'], x: 'Þetta er meðaltal úr mörgum rannsóknum.', r: ['mets_haetta'] },
  ],
}
