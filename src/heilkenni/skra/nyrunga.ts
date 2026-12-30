import type { Heilkenni } from '../gerd'

export const nyrunga: Heilkenni = {
  id: 'nyrunga', n: 'Nýrungaheilkenni', lina: 'Nýrnasían lekur próteini', litur: '#e08aa8', leit: 'nýrungaheilkenni nephrotic syndrome nýra prótein í þvagi bjúgur albúmín minimal change barksterar',
  skref: [
    {
      t: 'Sían', h: 'Sían verður of gisin', x: 'Í nýranu síast blóðið í gegnum þrjú lög. Í nýrungaheilkenni sleppur prótein í gegn.', b: 'Gu 313, 404; Ro 518', vissa: 'stadfest', sena: 'Sian',
      lykill: [['#e08aa8', 'Prótein'], ['#6ab8f0', 'Vatn'], ['#5a9a9a', 'Fótfruma'], ['#d0aa60', 'Grunnhimna']],
      kostir: [
        { n: 'Heil sía', x: 'Vatn og smá efni komast í gegn. Prótein eins og albúmín verða eftir í blóðinu.', b: 'Gu 313; Ro 518' },
        { n: 'Lek sía', x: 'Fætur fótfrumnanna fletjast út og rifurnar á milli þeirra skemmast. Þá lekur prótein út í þvagið.', b: 'Ro 522, 523' },
      ],
      smatt: 'Margir ólíkir nýrnasjúkdómar geta valdið þessu heilkenni.',
    },
    {
      t: 'Merkin', h: 'Fernt fylgist að', x: 'Allt byrjar á próteininu sem tapast. Hitt leiðir af því.', b: 'Ro 518; Gu 377', vissa: 'stadfest', sena: 'Merkin',
      lykill: [['#e08aa8', 'Prótein'], ['#6ab8f0', 'Vatn'], ['#e8cc6a', 'Fita']],
      kostir: [
        { n: 'Þvagið', x: 'Hjá fullorðnum tapast meira en 3,5 grömm af próteini á dag.', b: 'Ro 518' },
        { n: 'Blóðið', x: 'Albúmín í blóði lækkar því lifrin hefur ekki undan.', b: 'Ro 77, 518; Gu 377' },
        { n: 'Bjúgur', x: 'Vökvi safnast fyrir í líkamanum og hann þrútnar.', b: 'Ro 518; Gu 377' },
        { n: 'Fita', x: 'Blóðfita hækkar. Líklega býr lifrin til meira af fitupróteinum þegar albúmín vantar.', b: 'Ro 518, 524' },
      ],
      smatt: 'Bjúgur getur átt sér margar aðrar skýringar. Læknir finnur ástæðuna með þvagprufu og blóðprufu.',
    },
    {
      t: 'Bjúgurinn', h: 'Hvers vegna safnast vatn?', x: 'Albúmín dregur vatn að sér og heldur því í æðunum. Þegar það vantar lekur vatnið út.', b: 'Gu 298, 377; Ro 77', vissa: 'stadfest', sena: 'Bjugurinn',
      lykill: [['#e08aa8', 'Albúmín'], ['#6ab8f0', 'Vatn']],
      kostir: [
        { n: 'Nóg albúmín', x: 'Albúmínið heldur í vatnið, svo lítið síast út og sogæðarnar ráða við að skila því í blóðið.', b: 'Gu 377', r: ['woodcock12'] },
        { n: 'Lítið albúmín', x: 'Meira vatn verður eftir á milli frumnanna og vefurinn bólgnar.', b: 'Gu 377' },
        { n: 'Nýrun', x: 'Líkaminn heldur að blóðið sé of lítið. Nýrun halda því í salt og vatn og bjúgurinn eykst enn.', b: 'Gu 377; Ro 524' },
      ],
    },
    {
      t: 'Hverjir', h: 'Börn og fullorðin', x: 'Ástæðan er ekki sú sama á öllum aldri. Punktarnir sýna hve oft annar sjúkdómur í líkamanum er orsökin.', b: 'Ro 524', vissa: 'stadfest', sena: 'Hverjir',
      kostir: [
        { n: 'Börn', x: 'Nær alltaf byrjar þetta í nýrunum sjálfum. Algengast er að sían virðist heil í venjulegri smásjá en fætur fótfrumnanna eru flatir.', b: 'Ro 524, 525' },
        { n: 'Fullorðin', x: 'Oft er annar sjúkdómur orsökin, til dæmis sykursýki eða rauðir úlfar.', b: 'Ro 524' },
      ],
      smatt: 'Á milli 1 og 17 af hverjum 100.000 börnum fá þetta á ári. Talan er ólík eftir löndum.',
    },
    {
      t: 'Meðferð', h: 'Oft lagast sían', x: 'Hjá börnum virka barksterar mjög oft. Meðferðin fer annars eftir því hver orsökin er.', b: 'Ro 525', vissa: 'stadfest', sena: 'Medferdin',
      lykill: [['#e08aa8', 'Prótein'], ['#5a9a9a', 'Fótfruma']],
      kostir: [
        { n: 'Barksterar', x: 'Meira en 90 af hverjum 100 börnum með algengustu gerðina svara þeim. Fæturnir ná lögun sinni og lekinn hættir.', b: 'Ro 524, 525' },
        { n: 'Kemur aftur', x: 'Hjá meira en tveimur af hverjum þremur byrjar lekinn aftur síðar. Þá þarf stundum önnur lyf.', b: 'Ro 525', r: ['sterar_nyr'] },
      ],
      smatt: 'Horfur barna með algengustu gerðina eru góðar. Innan við 5 af hverjum 100 fá langvinna nýrnabilun á 25 árum.',
    },
  ],
  breytt: [
    { n: 'Óþekkt efni í blóðinu', adur: 'Eitthvert óþekkt efni í blóðinu skemmir fótfrumurnar.', nu: 'Hjá sumum hafa fundist mótefni gegn nefríni, próteini í rifunum á milli fótanna.', vissa: 'liklegt', b: 'Ro 524', r: ['nefrin'] },
    { n: 'Ný blóðprufa', adur: 'Mótefni gegn nefríni segja til um heilkennið.', nu: 'Mæliaðferðir gefa ólík svör. Enn er óvíst hvort prófið nýtist í meðferð.', vissa: 'ovist', r: ['nefrin', 'nefrin_vafi'] },
  ],
  spurn: [
    { q: 'Hvað lekur í gegnum nýrnasíuna í nýrungaheilkenni?', o: ['Prótein', 'Rauð blóðkorn eingöngu', 'Loft', 'Galli'], x: 'Mest er það albúmín.', b: 'Ro 518; Gu 404' },
    { q: 'Hvaða fjögur atriði fylgjast að?', o: ['Prótein í þvagi, lítið albúmín, bjúgur og há blóðfita', 'Hiti, hósti, útbrot og kláði', 'Hár blóðsykur, þorsti, þyngdartap og þreyta', 'Gula, uppköst, verkur og sviti'], x: 'Allt leiðir af próteintapinu.', b: 'Ro 518' },
    { q: 'Hvers vegna myndast bjúgur?', o: ['Albúmín vantar til að halda vatni í æðunum', 'Of mikið prótein er í blóðinu', 'Hjartað slær of hratt', 'Húðin framleiðir vatn'], x: 'Nýrun halda svo í salt og vatn og auka bjúginn.', b: 'Gu 377' },
    { q: 'Hvaða frumur verða flatar í algengustu gerðinni hjá börnum?', o: ['Fótfrumur', 'Rauð blóðkorn', 'Taugafrumur', 'Vöðvafrumur'], x: 'Það sést aðeins í rafeindasmásjá.', b: 'Ro 524, 525' },
    { q: 'Hvaða lyf virka oftast hjá börnum?', o: ['Barksterar', 'Sýklalyf', 'Insúlín', 'Aspirín'], x: 'Meira en 90 af hverjum 100 með algengustu gerðina svara þeim.', b: 'Ro 525' },
    { q: 'Hvað er algengara hjá fullorðnum en börnum?', o: ['Að annar sjúkdómur valdi heilkenninu', 'Að sían sé heil', 'Að ekkert prótein leki', 'Að lifrin sé orsökin'], x: 'Til dæmis sykursýki.', b: 'Ro 524' },
  ],
}
