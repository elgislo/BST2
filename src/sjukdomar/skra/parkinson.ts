import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ff9ad0', 'Dópamín'], ['#8a6a9a', 'Dópamínfruma'], ['#ff5a92', 'Lewy-korn'], ['#6f9ac0', 'Fruma í rákakjarna'], ['#8fb09a', 'Fruma í mænukylfu']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1.3, 0.9, 14.2], a: [0.45, 0, 0] }
export const parkinson: Sjukdomur = {
  id: 'parkinson', n: 'Parkinsonsveiki', flokkur: 'heili', lina: 'Frumur sem mynda dópamín deyja', litur: '#ff9ad0', leit: 'parkinson dópamín skjálfti sortukjarni svartefni substantia nigra lewy',
  hvar: {
    h: 'Lítill kjarni, mikil áhrif', x: 'Frumur í sortukjarna í miðheila mynda dópamín. Þegar þær deyja verða hreyfingar hægar og stirðar. Smelltu á stað.', b: '262; Ro 839',
    stadir: [
      { id: 'heili', n: 'Heili', p: [0.15, 6.95, 0.35], hl: 90, lif: ['heili'], m: 'Dópamín vantar', an: { h: 'Dópamín stillir hreyfingar', x: 'Taugasímar úr sortukjarna losa dópamín í rákakjarna. Það hjálpar til við að hefja og stilla hreyfingar.', b: '249, 262' }, med: { h: 'Sortukjarninn fölnar', x: 'Frumurnar þar eru dökkar af litarefni. Þegar þær hverfa verður svæðið ljóst.', b: 'Ro 839' } },
      { id: 'andlit', n: 'Andlit', p: [-0.1, 6.45, 0.85], hl: -90, sv: 'blettur', d: 8, m: 'Fá svipbrigði', an: { h: 'Svipbrigði koma sjálfkrafa', x: 'Andlitsvöðvarnir hreyfast án þess að við hugsum um það.', b: '262' }, med: { h: 'Stirðir andlitsvöðvar', x: 'Andlitið verður eins og gríma og sjaldnar er blikkað.', b: '262' } },
      { id: 'hendur', n: 'Hendur', p: [2.88, -1.35, 0.45], hl: 40, sv: 'blettur', d: 10, m: 'Skjálfti í hvíld', an: { h: 'Vöðvar vinna á víxl', x: 'Einn vöðvi slakar á þegar mótvöðvinn spennist.', b: '262' }, med: { h: 'Höndin skelfur', x: 'Skjálftinn er mestur í hvíld og minnkar oftast þegar höndin er notuð.', b: '262; GG 611' } },
      { id: 'fotur', n: 'Fætur', p: [1, -3.6, 0.3], hl: 80, sv: 'blettur', d: 10, m: 'Verra jafnvægi', an: { h: 'Jafnvægið leiðréttist sjálfkrafa', x: 'Lítil viðbrögð í vöðvum halda okkur uppréttum.', b: 'GG 611' }, med: { h: 'Göngulagið breytist', x: 'Fólk á erfiðara með að rétta sig af og dettur frekar.', b: 'GG 611; Ro 839' } },
    ],
  },
  bilun: {
    sena: 'Sortukjarni', horn: HORN, lykill: LYKILL,
    heil: { h: 'Dópamín berst upp í rákakjarna', x: 'Taugafrumur í sortukjarna senda síma þangað og losa dópamín á frumurnar.', b: '262; Ro 839' },
    sjuk: { h: 'Fáar frumur eru eftir', x: 'Flestar dópamínfrumurnar eru horfnar. Í þeim sem lifa sjást Lewy-korn, kekkir úr próteininu alfa-synúkleini.', b: 'Ro 839' },
  },
  framvinda: {
    sena: 'Sortukjarni', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Nóg af dópamíni', x: 'Frumunum fækkar aðeins með aldrinum en það veldur ekki einkennum hjá flestum.', b: 'GG 611' },
      { n: 'Byrjar neðar', h: 'Fyrst í heilastofni', x: 'Lewy-korn birtast í mænukylfu og svo í brú, áður en sortukjarninn skaðast.', b: 'Ro 839, 840' },
      { n: 'Sortukjarninn', h: 'Dópamínfrumum fækkar', x: 'Þær sem eftir eru halda enn í við þörfina. Oft finnst ekkert.', b: 'GG 611' },
      { n: 'Einkenni', h: 'Þriðjungur til helmingur er horfinn', x: 'Taugaendarnir í rákakjarna hverfa á undan frumunum og þar er meira en helmingur farinn. Þá nægir dópamínið ekki lengur. Hreyfingar hægjast, vöðvar stirðna og skjálfti kemur fram.', b: 'GG 611', r: ['padma17', 'fearnley91'] },
      { n: 'Útbreitt', h: 'Fleiri heilasvæði', x: 'Lewy-korn sjást líka í heilaberki. Þá geta minnistruflanir og ofskynjanir bæst við.', b: 'Ro 839, 840' },
    ],
    smatt: 'Orsökin er oftast óþekkt. Sjúkdómurinn þróast venjulega á 10 til 15 árum en gangurinn er misjafn. Fjöldi frumna á myndinni er einfaldaður.',
  },
  einkenni: [
    { id: 'skjalfti', n: 'Skjálfti', p: [2.88, -1.35, 0.45], x: 'Algengasta einkennið. Höndin skelfur mest í hvíld.', kedja: ['Mótvöðvar spennast á víxl þótt þess þurfi ekki.', 'Djúpkjarnar heilans senda trufluð boð.', 'Þá vantar dópamín frá sortukjarna.', 'Frumurnar þar eru að deyja.'], b: '262; GG 611' },
    { id: 'haegt', n: 'Hægar hreyfingar', p: [2.3, -0.75, 0.3], x: 'Það tekur langan tíma að hneppa skyrtu eða skera mat.', kedja: ['Heilinn á erfitt með að koma hreyfingu af stað.', 'Rákakjarninn fær of lítið dópamín.', 'Meira en helmingur taugaendanna þar er horfinn.'], b: '262; GG 611', r: ['padma17'] },
    { id: 'stirdleiki', n: 'Stirðleiki', p: [1.75, 1.6, 0.2], x: 'Handleggir og fætur veita mótstöðu þegar þeir eru hreyfðir.', kedja: ['Vöðvaspennan er of mikil.', 'Boð frá djúpkjörnum hamla ekki eins og þau eiga að gera.', 'Þá vantar dópamín.'], b: '262' },
    { id: 'annad', n: 'Annað en hreyfingar', p: [0.3, 7.25, 0.6], x: 'Svefntruflanir, depurð og minnistruflanir geta fylgt.', kedja: ['Fleiri frumur en dópamínfrumur skaðast.', 'Lewy-korn breiðast út um heilastofn og heilabörk.'], b: 'GG 611; Ro 840' },
  ],
  maeling: {
    h: 'Hvenær koma einkennin?', x: 'Þetta er ekki mælt í blóðprufu. Dragðu sleðann og sjáðu hve margar frumur mega hverfa.', b: 'GG 611', r: ['padma17', 'fearnley91'], heiti: 'Hlutfall dópamínfrumna sem er horfið', eining: '% horfin', min: 0, max: 95, skref: 1, byrjun: 10,
    bil: [
      { til: 15, n: 'Flestar lifa', litur: '#7fe0b0', x: 'Nokkrar frumur hverfa með aldrinum hjá öllum. Þessi mörk eru aðeins sett til skýringar.', s: 0 },
      { til: 30, n: 'Hreyfingar oftast eðlilegar', litur: '#ffc45a', x: 'Frumurnar sem eftir eru duga enn.', s: 0.5 },
      { til: 999, n: 'Einkenni koma fram', litur: '#ff6a5a', x: 'Einkenni koma oftast fram þegar 30 til 50% frumnanna eru horfin.', s: 0.75 },
    ],
  },
  kedja: ['Alfa-synúkleín kekkjast í frumum', 'Dópamínfrumur deyja', 'Rákakjarninn fær of lítið dópamín', 'Hreyfingar verða hægar og stirðar'],
  lyf: [{ id: 'levodopa', skref: 'Taugaendinn', hlekkur: 2 }],
  spurn: [
    { q: 'Hvar eru frumurnar sem deyja fyrst og fremst í Parkinsonsveiki?', o: ['Í sortukjarna í miðheila', 'Í litla heila', 'Í mænunni', 'Í heiladingli'], x: 'Þær senda síma upp í rákakjarna og losa þar dópamín.', b: '249, 262; Ro 839' },
    { q: 'Úr hvaða próteini eru Lewy-korn að mestu?', o: ['Alfa-synúkleini', 'Beta-amýlóíði', 'Tau', 'Mýósíni'], x: 'Beta-amýlóíð og tau safnast fyrir í Alzheimer.', b: 'Ro 836, 839' },
    { q: 'Hve stór hluti dópamínfrumnanna er horfinn þegar einkenni koma fram?', o: ['Um 30 til 50%', 'Undir 5%', 'Yfir 90%', 'Allar'], x: 'Frumurnar sem eftir eru bæta skaðann upp framan af. Taugaendarnir hverfa á undan frumunum.', b: 'GG 611', r: ['padma17', 'fearnley91'] },
    { q: 'Hvað gerist með áhrif levódópa með tímanum?', o: ['Þau minnka og sveiflast meira', 'Þau aukast stöðugt', 'Sjúkdómurinn læknast', 'Ekkert breytist'], x: 'Lyfið bætir hreyfingar en hægir ekki á frumudauðanum.', b: 'Ro 839' },
  ],
  visb: ['Manneskja er lengur að hneppa skyrtunni en áður.', 'Hún sýnir minni svipbrigði og gengur með stuttum skrefum.', 'Önnur höndin skelfur í hvíld en róast þegar hún grípur um bolla.', 'Sortukjarninn í miðheilanum hefur fölnað.'],
}
