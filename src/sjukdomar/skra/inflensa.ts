import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d88878', 'Heil fruma'], ['#8a4af0', 'Sýkt fruma'], ['#5c4048', 'Dauð fruma'], ['#ff7a3c', 'Inflúensuveira'], ['#7f9cf5', 'Ónæmisfruma'], ['#ffd23a', 'Boðefni'], ['#a8f0b8', 'Mótefni']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1, 1, 14], a: [0.45, 0, 0] }
export const inflensa: Sjukdomur = {
  id: 'inflensa', n: 'Inflúensa', flokkur: 'syking', lina: 'Veira í öndunarvegi, hiti um allan líkamann', litur: '#ff9a4a', leit: 'flensa influenza h1n1 veira hiti beinverkir', iBlodi: true,
  hvar: {
    h: 'Sýkingin er í öndunarveginum', x: 'Veiran fjölgar sér í þekjunni þar. Hiti og verkir annars staðar koma frá viðbrögðum líkamans. Smelltu á stað.', b: '452, 500; Ro 490, 491', r: ['flensueink'],
    stadir: [
      { id: 'barki', n: 'Öndunarvegur', p: [0, 4.75, 0.55], hl: 90, lif: ['barki', 'berkjur'], m: 'Hér fjölgar veiran sér', an: { h: 'Þekja með bifhárum', x: 'Slímið fangar ryk og sýkla. Bifhárin sópa því upp í kok.', b: '433' }, med: { h: 'Sýktar frumur deyja', x: 'Þekjan verður sár og hreinsar sig illa. Þess vegna fylgir þurr hósti.', b: 'Ro 490' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.7, 0.45], hl: -90, lif: ['lungu'], m: 'Lungnabólga hjá sumum', an: { h: 'Loftskipti', x: 'Súrefni flæðir úr lungnablöðrum yfir í blóðið.', b: '442' }, med: { h: 'Veggirnir bólgna', x: 'Veiran getur valdið lungnabólgu og bakteríur geta fylgt á eftir. Aldraðir, ungbörn og fólk með aðra sjúkdóma eru í mestri hættu.', b: 'Ro 490, 491; 452' } },
      { id: 'heili', n: 'Undirstúka', p: [0.05, 6.92, 0.2], hl: 90, lif: ['undirstuka'], d: 7, m: 'Hitastillirinn hækkar', an: { h: 'Heldur um 37 °C', x: 'Hún virkar eins og hitastillir og ræður hita líkamans.', b: '500' }, med: { h: 'Stillt á hærri hita', x: 'Boðefni frá ónæmisfrumum láta undirstúkuna búa til prostaglandín. Þá hækkar stillingin.', b: '500' } },
      { id: 'vodvar', n: 'Vöðvar', p: [0.95, -2.6, 0.55], hl: 90, sv: 'blettur', d: 8, m: 'Beinverkir', med: { h: 'Verkir án sýkingar í vöðvum', x: 'Þeir koma líklega frekar af boðefnum ónæmiskerfisins en af veirunni sjálfri.', r: ['flensueink'], b: '452' } },
    ],
  },
  bilun: {
    sena: 'Thekjan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Bifhárin hreinsa', x: 'Slím og ryk færist í átt að koki. Þekjan er heil og þétt.', b: '433' },
    sjuk: { h: 'Fruman verður veiruverksmiðja', x: 'Veiran festist með rauðkekkjuninni á yfirborði sínu og kemst inn. Fruman smíðar nýjar veirur sem sýkja nágrannana.', b: 'Ja 567; GG 1595, 1608' },
  },
  framvinda: {
    sena: 'Thekjan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þekjan ver sig', x: 'Slímið fangar flest sem þú andar að þér.', b: '433' },
      { n: 'Smit', h: 'Veiran lendir', x: 'Hún berst með hósta og hnerra eða höndum. Fólk getur smitað einum degi áður en það veikist.', b: '452' },
      { n: 'Fjölgun', h: 'Mest af veiru á öðrum degi', x: 'Nýjar veirur losna af yfirborði frumnanna. Ensímið neuramínidasi klippir þær lausar.', b: 'GG 1608', r: ['flensutimi'] },
      { n: 'Hiti', h: 'Ónæmiskerfið svarar', x: 'Interferón og önnur boðefni hægja á veirunni. Þeim fylgja hiti, hrollur og verkir. T-frumur drepa sýktar frumur.', b: 'Ja 566; 500', r: ['flensueink'] },
      { n: 'Bati', h: 'Þekjan grær', x: 'Mótefni gegn yfirborði veirunnar hindra að hún festist aftur. Nýjar frumur fylla í skörðin.', b: 'Ja 566, 567; Ro 490, 491' },
    ],
    smatt: 'Flestir ná sér án meðferðar. Mæði, blár litur á vörum eða rugl eru alvarleg merki: hringja í 112. Stærðir eru ekki í réttum hlutföllum.',
  },
  einkenni: [
    { id: 'hiti', n: 'Hár hiti', p: [0.1, 6.95, 0.6], x: 'Oft yfir 39 °C og kemur snöggt.', kedja: ['Undirstúkan stillir á hærri hita.', 'Prostaglandín myndast í henni.', 'Ónæmisfrumur sendu boðefni með blóðinu.', 'Þær fundu veiruna í öndunarveginum.'], b: '452, 500' },
    { id: 'hrollur', n: 'Hrollur', p: [2.88, -1.35, 0.45], x: 'Þér er kalt þótt hitinn sé að hækka.', kedja: ['Vöðvar skjálfa til að búa til hita.', 'Líkaminn er kaldari en nýja stillingin.', 'Stillingin í undirstúkunni færðist upp.'], b: '500' },
    { id: 'verkir', n: 'Beinverkir', p: [0.95, -2.6, 0.55], x: 'Verkir í vöðvum og slappleiki um allan líkamann.', kedja: ['Boðefni ónæmiskerfisins berast með blóðinu.', 'Þau verða til við sýktu þekjuna.', 'Veiran fjölgar sér þar.'], b: '452', r: ['flensueink'] },
    { id: 'hosti', n: 'Þurr hósti', p: [0, 4.75, 0.55], x: 'Hann getur varað lengur en hitinn.', kedja: ['Öndunarvegurinn er bólginn og viðkvæmur.', 'Þekjan er skemmd og bifhár vantar.', 'Sýktar frumur dóu.'], b: '452; Ro 490' },
  ],
  maeling: {
    h: 'Líkamshitinn', x: 'Hitinn sýnir hve hátt undirstúkan hefur stillt. Hann segir ekki hvaða veira er á ferð. Dragðu sleðann.', b: '452, 500', heiti: 'Líkamshiti', eining: '°C', min: 36, max: 41, skref: 0.1, byrjun: 37,
    bil: [
      { til: 37.6, n: 'Eðlilegur hiti', litur: '#7fe0b0', x: 'Hitastillirinn er í kringum 37 °C.', s: 0 },
      { til: 39, n: 'Hiti', litur: '#ffe27a', x: 'Stillingin hefur færst upp. Fyrst fylgir hrollur og föl húð.', s: 0.5 },
      { til: 99, n: 'Hár hiti', litur: '#ff8a4a', x: 'Hiti yfir 39 °C er algengur í inflúensu. Hann eykur áhrif interferóna en líka álag á hjartað.', s: 0.75 },
    ],
  },
  kedja: ['Veiran festist við þekjuna', 'Nýjar veirur losna', 'Ónæmisfrumur senda boðefni', 'Undirstúkan hækkar hitann'],
  lyf: [{ id: 'oseltamivir', skref: 'Veiran', hlekkur: 1 }, { id: 'parasetamol', skref: 'Hitinn', hlekkur: 3 }],
  spurn: [
    { q: 'Af hverju er hægt að fá inflúensu aftur og aftur?', o: ['Yfirborð veirunnar breytist', 'Ónæmiskerfið man aldrei veirur', 'Veiran felur sig í beinum', 'Mótefni eyðileggja minnið'], x: 'Stökkbreytingar í rauðkekkjuninni og neuramínidasanum gera eldri mótefni verri. Þetta heitir mótefnavakarek.', b: 'Ja 567; Ro 491' },
    { q: 'Hvað getur komið af stað heimsfaraldri?', o: ['Tvær veirur skiptast á genabútum', 'Sama veiran kemur aftur', 'Baktería smitar veiruna', 'Kalt veður eitt og sér'], x: 'Þá verður yfirborðið alveg nýtt og fáir eru ónæmir.', b: 'Ja 567; Ro 491' },
    { q: 'Hvers vegna fylgir hrollur hækkandi hita?', o: ['Líkaminn er kaldari en nýja stillingin', 'Blóðið frýs í húðinni', 'Veiran kælir blóðið', 'Svitinn er of mikill'], x: 'Vöðvaskjálfti býr til hita þar til réttri stillingu er náð.', b: '500' },
    { q: 'Hvað er rétt um sýklalyf og inflúensu?', o: ['Þau virka á bakteríur, ekki á veiruna', 'Þau drepa veiruna hratt', 'Þau lækka hita', 'Þau koma í veg fyrir smit'], x: 'Bakteríusýking getur þó fylgt í kjölfarið og hún er önnur saga.', b: 'Ro 491' },
  ],
  visb: ['Hún var hress í gær en kemst ekki fram úr í dag.', 'Hana verkjar í allan líkamann.', 'Hitinn er 39,4 °C og hóstinn er þurr.', 'Helmingur bekkjarins er líka veikur og þetta er í janúar.'],
}
