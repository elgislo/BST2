import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ffb04a', 'Boð í lykkjunni'], ['#ff5a4a', 'Kvíði'], ['#6fc4f0', 'Árátta'], ['#6fd08a', 'Léttir']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 0.9, 14], a: [0.45, 0, 0] }
export const aratta: Sjukdomur = {
  id: 'aratta', n: 'Áráttu- og þráhyggjuröskun', flokkur: 'gedheilsa', lina: 'Lykkja í heilanum sem slokknar ekki', litur: '#6fc4f0', leit: 'þráhyggja árátta ocd handþvottur athuga aftur sýklahræðsla hreinlæti',
  hvar: {
    h: 'Hringrás sem gengur of hratt', x: 'Börkur, djúpkjarnar og stúka mynda lykkju sem segir hvenær verki er lokið. Smelltu á stað.', b: 'Me 585',
    stadir: [
      { id: 'ennis', n: 'Ennisbörkur', p: [0.2, 7.32, 0.85], hl: 90, lif: ['heili'], d: 7, m: 'Viðvörun aftur og aftur', an: { h: 'Metur hættu', x: 'Hann athugar hvort eitthvað sé að og sleppir svo takinu.', b: 'Me 585' }, med: { h: 'Sleppir ekki takinu', x: 'Hugsunin kemur aftur þótt þú vitir að allt sé í lagi.', b: 'Me 585' } },
      { id: 'rofukjarni', n: 'Rófukjarni', p: [-0.3, 7.1, 0.2], hl: -90, sv: 'blettur', d: 7, m: 'Of virkur', an: { h: 'Velur og hafnar', x: 'Hann er hluti af djúpkjörnunum og hjálpar til við að velja athafnir.', b: 'Me 585' }, med: { h: 'Of virkur', x: 'Virknin eykst þegar eitthvað kveikir á þráhyggjunni.', b: 'Me 585' } },
      { id: 'stuka', n: 'Stúka', p: [0.1, 7, 0], hl: 90, sv: 'blettur', d: 7, m: 'Sendir boðin til baka', an: { h: 'Skiptiborð', x: 'Hún sendir boð áfram upp í börkinn.', b: 'Me 585' }, med: { h: 'Lokar hringnum', x: 'Boðin fara aftur í börkinn og lykkjan heldur áfram.', b: 'Me 585' } },
      { id: 'hendur', n: 'Hendur', p: [2.88, -1.35, 0.45], hl: 90, sv: 'blettur', d: 9, m: 'Sár eftir þvott', an: { h: 'Heil húð', x: 'Venjulegur handþvottur skaðar ekki húðina.', b: 'Me 585' }, med: { h: 'Rauðar og sárar', x: 'Sumir þvo sér svo oft að húðin springur.', b: 'Me 585' } },
    ],
  },
  bilun: {
    sena: 'Lykkjan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hugsunin líður hjá', x: 'Allir fá óþægilegar hugsanir. Lykkjan róast og hugsunin hverfur.', b: 'Me 585' },
    sjuk: { h: 'Hugsunin festist', x: 'Lykkjan gengur áfram og kvíðinn rís. Áráttan léttir á honum um stund og svo byrjar allt aftur.', b: 'Me 585' },
  },
  framvinda: {
    sena: 'Lykkjan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Hugsun sem líður hjá', h: 'Eðlilegt', x: 'Flestir hafa athugað tvisvar hvort hurðin sé læst.', b: 'Me 585' },
      { n: 'Athöfn sem léttir', h: 'Vaninn festist', x: 'Þú athugar aftur og kvíðinn dvínar. Heilinn lærir að athöfnin hjálpi.', b: 'Me 585, 586' },
      { n: 'Vítahringur', h: 'Tekur yfir daginn', x: 'Hringurinn styttist og athafnirnar taka marga klukkutíma. Flestir vita að þetta er ekki rökrétt en ráða ekki við það.', b: 'Me 585' },
      { n: 'Að mæta óttanum', h: 'Áráttunni er sleppt', x: 'Í meðferðinni mætir þú því sem kveikir hugsunina án þess að framkvæma áráttuna. Kvíðinn rís en dvínar svo sjálfur.', b: 'Me 597', r: ['ge_erp', 'ge_ham'] },
      { n: 'Bati', h: 'Lykkjan hljóðnar', x: 'Hugsanirnar geta komið en þær ráða minna. Meðferð dregur úr einkennum hjá mörgum en þau hverfa ekki alltaf.', b: 'Me 596', r: ['ge_ham'] },
    ],
    smatt: 'Súlan í miðjunni sýnir kvíða til skýringar og er ekki mæling. Ef þér líður illa er Hjálparsíminn 1717 opinn allan sólarhringinn.',
  },
  einkenni: [
    { id: 'thrahyggja', n: 'Þráhyggja', p: [0.2, 7.35, 0.75], x: 'Uppáþrengjandi hugsun, til dæmis um smit eða að skaða einhvern. Hún segir ekkert um hvað fólk vill.', kedja: ['Hugsunin fær ekki að líða hjá.', 'Boðin fara hring eftir hring.', 'Lykkjan milli barkar, djúpkjarna og stúku er of virk.'], b: 'Me 585' },
    { id: 'thvottur', n: 'Handþvottur', p: [2.88, -1.35, 0.45], x: 'Þvær sér aftur og aftur þótt hendurnar séu hreinar.', kedja: ['Þvotturinn dregur úr kvíða í smástund.', 'Kvíðinn kemur frá hugsun um smit.', 'Lykkjan kveikir hugsunina á ný.'], b: 'Me 585' },
    { id: 'athuga', n: 'Athugar aftur', p: [0.25, 6.65, 0.85], x: 'Fer tíu sinnum til baka til að gá að eldavélinni.', kedja: ['Tilfinningin um að verkinu sé lokið kemur ekki.', 'Djúpkjarnarnir sleppa ekki takinu.', 'Lykkjan er of virk.'], b: 'Me 585' },
    { id: 'skomm', n: 'Skömm', p: [0.1, 7.5, 0.6], x: 'Margir fela einkennin árum saman.', kedja: ['Fólk veit að athafnirnar eru ekki rökréttar.', 'Það getur samt ekki hætt.'], b: 'Me 585' },
  ],
  maeling: {
    h: 'Hvenær er þetta röskun?', x: 'Reglusemi og hreinlæti er ekki röskun. Spurt er um tíma og vanlíðan.', b: 'Me 585',
    lidir: [
      { id: 'timi', n: 'Tíminn', heil: 'Athugar einu sinni og heldur áfram.', x: 'Hugsanir og athafnir taka stóran hluta dagsins.', b: 'Me 585', s: 0.5 },
      { id: 'stjorn', n: 'Stjórnin', heil: 'Getur sleppt því.', x: 'Kvíðinn verður óbærilegur ef athöfninni er sleppt.', b: 'Me 585', s: 0.5 },
      { id: 'fjoldi', n: 'Hve algengt?', heil: 'Á ekki við.', x: 'Um 2 til 3% fólks fá röskunina einhvern tíma á ævinni.', b: 'Me 585', s: 0.25 },
    ],
  },
  kedja: ['Uppáþrengjandi hugsun', 'Lykkjan slokknar ekki', 'Kvíðinn rís', 'Árátta léttir á í smástund'],
  lyf: [{ id: 'zoloft', skref: 'Ferjan', hlekkur: 1 }, { id: 'fluoxetin', skref: 'Ferjan', hlekkur: 1 }, { id: 'escitalopram', skref: 'Ferjan', hlekkur: 1 }],
  spurn: [
    { q: 'Hver er munurinn á þráhyggju og áráttu?', o: ['Þráhyggja er hugsun og árátta er athöfn', 'Þráhyggja er athöfn og árátta er hugsun', 'Enginn', 'Þráhyggja er aðeins hjá börnum'], x: 'Áráttan er tilraun til að létta á kvíðanum sem hugsunin vekur.', b: 'Me 585' },
    { q: 'Hvaða hringrás er talin of virk?', o: ['Börkur, djúpkjarnar og stúka', 'Hjarta og lungu', 'Mæna og vöðvar', 'Litli heili og mænukylfa'], x: 'Rófukjarninn í djúpkjörnunum er þar í lykilhlutverki.', b: 'Me 585, 587' },
    { q: 'Af hverju viðheldur áráttan röskuninni?', o: ['Hún léttir á kvíða og festist því í sessi', 'Hún hækkar blóðsykur', 'Hún eyðir serótóníni', 'Hún lengir svefn'], x: 'Léttirinn er stuttur og svo kemur hugsunin aftur.', b: 'Me 585' },
    { q: 'Hvað er gert í berskjöldun með svarhömlun?', o: ['Óttanum er mætt án þess að framkvæma áráttuna', 'Áráttan er endurtekin þar til hún þreytir', 'Hugsunum er bægt frá', 'Fólk er svæft'], x: 'Í samantekt um ungt fólk hættu fáir í meðferðinni, um 10%.', r: ['ge_erp'] },
  ],
  visb: ['24 ára kona kemur alltaf of seint í vinnuna.', 'Hún fer oft til baka til að gá hvort slökkt sé á eldavélinni.', 'Hún veit að það er slökkt en kvíðinn verður óbærilegur ef hún fer ekki.', 'Athafnirnar taka orðið þrjár klukkustundir á dag.'],
}
