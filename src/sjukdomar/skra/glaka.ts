import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#6fd8ff', 'Augnvökvi'], ['#5a9ae8', 'Frárennsli'], ['#ff8a5a', 'Þrýstingur'], ['#ffe08a', 'Taugaþræðir'], ['#4aa0b0', 'Lithimna']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const glaka: Sjukdomur = {
  id: 'glaka', n: 'Gláka', flokkur: 'heili', lina: 'Sjóntaugin skemmist hægt og hljótt', litur: '#6fd8ff', leit: 'glaucoma augnþrýstingur blinda sjóntaug hægfara gláka auga',
  hvar: {
    h: 'Aftast í auganu', x: 'Skaðinn verður þar sem sjóntaugin fer út úr auganu. Oftast er þrýstingurinn í auganu of hár. Smelltu á stað.', b: '291; Gu 607',
    stadir: [
      { id: 'augu', n: 'Augu', p: [0.25, 6.65, 0.85], hl: 90, lif: ['augu'], d: 7, m: 'Of hár þrýstingur', an: { h: 'Vökvi á stöðugri ferð', x: 'Augað býr til jafn mikinn vökva og rennur út. Það heldur þrýstingnum jöfnum.', b: 'Gu 607' }, med: { h: 'Vökvinn kemst illa út', x: 'Sían í horninu milli hornhimnu og lithimnu veitir of mikla mótstöðu.', b: 'Gu 608' } },
      { id: 'taug', n: 'Sjónbörkur', p: [0.05, 7.15, -0.7], hl: -90, lif: ['heili'], d: 9, m: 'Færri boð berast', an: { h: 'Hér verður myndin til', x: 'Sjóntaugin flytur boð frá auganu til heilans.', b: 'Gu 623' }, med: { h: 'Gat í myndinni', x: 'Heilinn er heill en fær ekki lengur boð frá öllum hlutum augans. Hitt augað bætir lengi upp skaðann.', b: '291' } },
    ],
  },
  bilun: {
    sena: 'Augnthrystingur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Jafn mikið inn og út', x: 'Vökvinn verður til bak við lithimnuna, rennur um ljósopið og síast út í horninu.', b: 'GG 1775; Gu 607' },
    sjuk: { h: 'Þrýstingurinn kremur taugina', x: 'Vökvinn safnast upp. Taugaþræðirnir klemmast þar sem þeir fara út úr auganu og deyja.', b: 'Gu 607, 608; 291' },
  },
  framvinda: {
    sena: 'Augnthrystingur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Um 15 mmHg', x: 'Eðlilegur þrýstingur er á bilinu 12 til 20.', b: 'Gu 607' },
      { n: 'Tregt rennsli', h: 'Sían þéttist', x: 'Hjá eldra fólki getur bandvefur smám saman lokað götunum.', b: 'Gu 608' },
      { n: 'Hár þrýstingur', h: 'Ekkert finnst', x: 'Algengasta gerðin er sársaukalaus. Sjónin virðist í lagi.', b: '291; GG 1775' },
      { n: 'Skaði', h: 'Þræðir deyja', x: 'Dæld myndast þar sem taugin fer út og blettir hverfa úr sjónsviðinu.', b: 'GG 1785; Gu 608' },
      { n: 'Langt gengið', h: 'Lítið sjónsvið eftir', x: 'Skaðinn gengur ekki til baka. Ómeðhöndluð gláka getur endað með blindu.', b: '291' },
    ],
    smatt: 'Sumir fá gláku þótt þrýstingurinn sé eðlilegur og aðrir þola háan þrýsting vel. Til er bráð gláka þar sem hornið lokast skyndilega. Snöggur augnverkur með versnandi sjón þarf skoðun strax.',
  },
  einkenni: [
    { id: 'ekkert', n: 'Engin einkenni lengi vel', p: [0.25, 6.65, 0.85], x: 'Þess vegna er þrýstingur mældur hjá eldra fólki.', kedja: ['Hitt augað bætir upp það sem vantar.', 'Þræðirnir deyja hægt.', 'Þrýstingurinn er of hár en veldur ekki verk.'], b: '291' },
    { id: 'svid', n: 'Skert sjónsvið', p: [-0.25, 6.65, 0.85], x: 'Hlutar myndarinnar hverfa.', kedja: ['Boð berast ekki frá öllum hlutum sjónhimnunnar.', 'Taugaþræðir hafa dáið.', 'Þeir klemmdust þar sem taugin fer út úr auganu.'], b: 'GG 1785; Gu 607, 608' },
    { id: 'brad', n: 'Bráð gláka', p: [0.3, 6.95, 0.8], x: 'Þrýstingur getur rokið upp í 60 til 70 mmHg.', kedja: ['Vökvinn kemst ekki út.', 'Lithimnan leggst yfir hornið.', 'Ljósopið víkkaði í auga með þröngt horn.'], b: 'RD 183; GG 1775; Gu 607' },
  ],
  maeling: {
    h: 'Hve hár er augnþrýstingurinn?', x: 'Mælir ýtir laust á hornhimnuna. Þrýstingurinn einn og sér segir ekki hvort gláka er til staðar. Dragðu sleðann.', b: 'Gu 607; GG 1785', heiti: 'Augnþrýstingur', eining: 'mmHg', min: 8, max: 70, skref: 1, byrjun: 15,
    bil: [
      { til: 11, n: 'Lágur', litur: '#8fc8ff', x: 'Undir því sem telst venjulegt.', s: 0 },
      { til: 20, n: 'Venjulegur', litur: '#7fe0b0', x: 'Á bilinu 12 til 20. Gláka getur samt verið til staðar.', s: 0 },
      { til: 29, n: 'Hækkaður', litur: '#ffc45a', x: 'Eykur hættuna á gláku en sumir þola þetta vel.', s: 0.5 },
      { til: 59, n: 'Hár', litur: '#ff9a5a', x: 'Yfir 25 til 30 í langan tíma getur kostað sjón.', s: 1 },
      { til: 999, n: 'Bráð hætta', litur: '#ff5a4a', x: 'Svona hár þrýstingur getur blindað á dögum eða jafnvel klukkustundum.', s: 1 },
    ],
  },
  kedja: ['Sían í auganu þéttist', 'Augnvökvi safnast upp', 'Þrýstingurinn hækkar', 'Þræðir sjóntaugarinnar deyja'],
  lyf: [],
  inngrip: [
    { id: 'prosta', n: 'Prostaglandíndropar', hlekkur: 1, an: 3, med: 5, h: 'Meira rennur út', x: 'Latanóprost eykur rennsli eftir annarri leið en síunni. Þrýstingurinn lækkar en dauðir þræðir koma ekki aftur.', b: 'GG 1775, 1787' },
    { id: 'beta', n: 'Betablokkadropar', hlekkur: 1, an: 3, med: 6, h: 'Augað býr til minni vökva', x: 'Tímólól lokar á betaviðtaka í frumunum sem mynda augnvökvann.', b: 'GG 1787; RD 183' },
    { id: 'kola', n: 'Kolanhýdrasahemlar', hlekkur: 1, an: 3, med: 6, h: 'Hemja ensím í vökvamyndun', x: 'Dorsólamíð í dropum hemur kolanhýdrasa og minni augnvökvi verður til.', b: 'GG 1775, 1787; RD 183' },
    { id: 'adgerd', n: 'Aðgerð', hlekkur: 0, an: 3, med: 5, h: 'Ný leið fyrir vökvann', x: 'Sían er opnuð eða búin til rás svo vökvinn komist út undir slímhúð augans.', b: 'Gu 608' },
  ],
  spurn: [
    { q: 'Hvað skemmist í gláku?', o: ['Þræðir sjóntaugarinnar', 'Augasteinninn', 'Hornhimnan', 'Augnvöðvarnir'], x: 'Þeir klemmast þar sem taugin fer út úr auganu.', b: 'Gu 607, 608' },
    { q: 'Hvers vegna uppgötvast gláka oft seint?', o: ['Hún er sársaukalaus og hitt augað bætir upp', 'Hún kemur aðeins í svefni', 'Hún sést bara í börnum', 'Hún læknast af sjálfu sér'], x: 'Miklar skemmdir geta orðið áður en nokkur tekur eftir þeim.', b: '291' },
    { q: 'Hvar rennur mest af augnvökvanum út?', o: ['Um síu í horninu milli hornhimnu og lithimnu', 'Um sjóntaugina', 'Um tárakirtilinn', 'Um augasteininn'], x: 'Um 80 til 95% fara þá leið.', b: 'GG 1775' },
    { q: 'Hvernig lækka betablokkar augnþrýsting?', o: ['Minni augnvökvi verður til', 'Þeir víkka ljósopið', 'Þeir leysa upp augasteininn', 'Þeir gera við sjóntaugina'], x: 'Betaviðtakar í frumunum sem búa til vökvann örva myndun hans.', b: 'GG 1787' },
  ],
  visb: ['Sjötug manneskja finnur ekki fyrir neinu.', 'Hún rekst samt oftar utan í hluti en áður.', 'Systir hennar missti sjónina á efri árum.', 'Mælir sýnir 32 mmHg í auganu.'],
}
