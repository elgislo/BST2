import type { Sjukdomur } from '../gerd'

export const astmi: Sjukdomur = {
  id: 'astmi', n: 'Astmi', flokkur: 'ondun', lina: 'Viðkvæmir berklingar herpast', litur: '#7fd4ff', leit: 'asthma öndun lungu ofnæmi',
  hvar: {
    h: 'Langvinn bólga í loftvegum', x: 'Berkjur og berklingar eru ofurviðkvæm og herpast við áreiti sem hefði lítil áhrif á aðra. Smelltu á stað.', b: 'Ro 468',
    stadir: [
      { id: 'lungu', n: 'Berklingar', p: [-0.9, 3.9, 0.5], hl: -80, lif: ['lungu', 'berkjur'], m: 'Loftvegirnir þrengjast', an: { h: 'Opnir loftvegir', x: 'Sléttur vöðvi liggur um berklingana. Þeir hafa ekkert brjósk til að halda sér opnum.', b: '435' }, med: { h: 'Vöðvi, bjúgur og slím', x: 'Vöðvinn herpist, veggurinn bólgnar og þykkt slím fyllir holið.', b: 'Ro 469, 470; Gu 520' } },
      { id: 'thind', n: 'Þind', p: [0.3, 3, 0.6], hl: 90, lif: ['thind'], m: 'Erfitt að anda frá sér', an: { h: 'Útöndun er áreynslulaus', x: 'Í hvíld slaknar á þindinni og loftið fer út af sjálfu sér.', b: '439' }, med: { h: 'Loft lokast inni', x: 'Loftið kemst inn en illa út aftur. Lungun þenjast út og haldast þanin.', b: 'Ro 470; Gu 520' } },
      { id: 'nef', n: 'Nef', p: [0, 6.45, 0.95], hl: 80, sv: 'blettur', d: 7, m: 'Oft ofnæmiskvef líka', an: { h: 'Fyrsta sían', x: 'Nefið hitar, rakar og síar loftið.', b: '431' }, med: { h: 'Ofnæmi á fleiri stöðum', x: 'Þegar astmi stafar af ofnæmi kemur ofnæmiskvef, ofsakláði eða exem oft á undan köstunum.', b: 'Ro 468' } },
    ],
  },
  bilun: {
    sena: 'Berklingur', horn: { fra: [1.4, 1.6, 14], a: [0.1, 0.55, 0] },
    heil: { h: 'Loftið á greiða leið', x: 'Slétti vöðvinn er slakur og loftið kemst viðstöðulaust niður í lungnablöðrurnar.', b: '435' },
    sjuk: { h: 'Berklingurinn herpist', x: 'Mastfrumur losa histamín og leukótríen. Vöðvinn herpist, veggurinn bólgnar og slím safnast fyrir. Loftið kemst verr niður í blöðrurnar.', b: 'Gu 520; Ro 468, 469' },
  },
  framvinda: {
    sena: 'Loftvegur', horn: { fra: [1.6, 1.4, 13.5], a: [0.5, 0, 0] }, lykill: [['#f0b7a4', 'Þekja'], ['#c8473f', 'Sléttur vöðvi'], ['#c9d06a', 'Slím'], ['#ff8ab0', 'Heilkirningur'], ['#c58cff', 'Mastfruma']],
    stig: [
      { n: 'Heilbrigt', h: 'Víður og hreinn', x: 'Þunn þekja, lítið slím og slakur vöðvi.', b: 'Ro 469' },
      { n: 'Næming', h: 'Líkaminn merkir ofnæmisvakann', x: 'Th2-frumur senda boð og IgE-mótefni setjast á mastfrumur. Engin einkenni eru komin.', b: 'Ro 468, 469' },
      { n: 'Fyrstu mínútur', h: 'Mastfrumur losa boðefni', x: 'Ofnæmisvakinn kemur aftur. Vöðvinn herpist, æðar leka og slím eykst.', b: 'Ro 468, 469' },
      { n: 'Klukkutímum síðar', h: 'Önnur bylgja', x: 'Heilkirningar og fleiri hvít blóðkorn streyma að. Prótein úr þeim skaða þekjuna.', b: 'Ro 468, 469' },
      { n: 'Eftir mörg ár', h: 'Veggurinn breytist', x: 'Endurtekin bólga þykkir vöðvann, stækkar slímkirtla og leggur bandvef undir þekjuna. Þessi hluti þrengslanna gengur ekki til baka.', b: 'Ro 468, 470' },
    ],
    smatt: 'Ofnæmi er algengasta orsökin en ekki sú eina. Veirusýkingar, reykur, kuldi, áreynsla og streita geta líka komið kasti af stað.',
  },
  einkenni: [
    { id: 'paup', n: 'Píp við útöndun', p: [0.1, 4.7, 0.5], x: 'Það pípir í þröngum loftvegunum.', kedja: ['Loft þrýstist um þröngt op.', 'Þrýstingur utan frá þrengir berklingana enn meira í útöndun.', 'Þeir eru þegar þröngir af herpingi, bjúg og slími.', 'Bólgan gerir loftvegina ofurviðkvæma.'], b: 'Gu 520; Ro 468, 470' },
    { id: 'maedi', n: 'Mæði', p: [-0.9, 3.9, 0.5], x: 'Erfiðast er að koma loftinu út.', kedja: ['Lungun eru þegar full af lofti sem kemst ekki út.', 'Berklingarnir þrengjast meira í útöndun.', 'Vöðvi herpist og slím stíflar.'], b: 'Ro 470; Gu 520' },
    { id: 'hosti', n: 'Hósti', p: [0.05, 5.2, 0.4], x: 'Oft verstur á nóttunni eða snemma morguns.', kedja: ['Slím og bólga erta loftvegina.', 'Slímkirtlar framleiða of mikið.', 'Boðefni frá Th2-frumum örva þá.'], b: 'Ro 468' },
    { id: 'brjost', n: 'Þyngsli fyrir brjósti', p: [0.3, 3.9, 0.8], x: 'Brjóstkassinn virðist strekktur og þungur.', kedja: ['Lungun eru þanin af innilokuðu lofti.', 'Útöndunin gengur of hægt.', 'Viðnámið í berklingunum er mikið.'], b: 'Ro 468, 470; Gu 520' },
  ],
  maeling: {
    h: 'Smá þrengsli, mikið viðnám', x: 'Viðnám í pípu fer eftir vídd í fjórða veldi þegar flæðið er jafnt. Dragðu sleðann og sjáðu hvað gerist þegar loftvegurinn þrengist.', b: 'Gu 163, 164', heiti: 'Vídd berklings', eining: '% af fullri vídd', min: 40, max: 100, skref: 1, byrjun: 100, auka: (v) => `viðnám ×${((100 / v) ** 4).toFixed(1).replace('.', ',')}`,
    bil: [
      { til: 60, n: 'Mjög þröngt', litur: '#ff6a5a', x: 'Við helmingsvídd er viðnámið 16-falt. Þess vegna gengur útöndun svo hægt í kasti.', s: 0.75 },
      { til: 85, n: 'Þrengt', litur: '#ffc45a', x: 'Við 84% vídd hefur viðnámið tvöfaldast.', s: 0.5 },
      { til: 999, n: 'Opið', litur: '#7fe0b0', x: 'Loftið rennur auðveldlega í báðar áttir. Bilin eru sett til skýringar og eru ekki greiningarmörk.', s: 0 },
    ],
  },
  kedja: ['Ofnæmisvaki eða annað áreiti', 'Bólga í veggnum', 'Mastfrumur losa boðefni', 'Slétti vöðvinn herpist', 'Loftið kemst illa út'],
  lyf: [{ id: 'salbutamol', skref: 'Berklingurinn', hlekkur: 3 }, { id: 'prednisolon', skref: 'Viðtakinn', hlekkur: 1 }, { id: 'budesonid', skref: 'Berkjan', hlekkur: 1 }, { id: 'montelukast', skref: 'Berkjan', hlekkur: 2 }, { id: 'tiotropium', skref: 'Berkjan', hlekkur: 3 }],
  spurn: [
    { q: 'Hvers vegna er útöndun erfiðari en innöndun í astmakasti?', o: ['Þrýstingur í útöndun þrengir berklingana enn meira', 'Þindin lamast', 'Barkinn lokast', 'Lungnablöðrurnar fyllast af blóði'], x: 'Berklingarnir eru þegar þröngir og leggjast saman undan þrýstingnum.', b: 'Gu 520' },
    { q: 'Hvaða mótefni situr á mastfrumum í ofnæmisastma?', o: ['IgE', 'IgG', 'IgM', 'IgA'], x: 'Þegar vakinn binst IgE losar mastfruman histamín og leukótríen.', b: 'Ro 468, 469; Gu 520' },
    { q: 'Hvaða breyting í astma gengur ekki til baka?', o: ['Þykkari vöðvi og bandvefur undir þekju', 'Herpingur vöðvans', 'Bjúgur í veggnum', 'Slímtappar'], x: 'Þetta kallast endurmótun loftvega og verður eftir endurtekna bólgu.', b: 'Ro 468, 470' },
    { q: 'Pípa þrengist um helming. Hvað verður um viðnámið?', o: ['Það 16-faldast', 'Það tvöfaldast', 'Það fjórfaldast', 'Það áttfaldast'], x: 'Viðnámið er í öfugu hlutfalli við vídd í fjórða veldi og 2 í fjórða veldi eru 16.', b: 'Gu 163, 164' },
  ],
  visb: ['Barn vaknar oft við hósta undir morgun.', 'Þess á milli er það alveg frískt.', 'Það pípir í því þegar það andar frá sér.', 'Þetta versnar í kringum ketti og lagast þegar slaknar á berkjuvöðvunum.'],
}
