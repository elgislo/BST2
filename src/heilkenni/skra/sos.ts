import type { Heilkenni } from '../gerd'

export const sos: Heilkenni = {
  id: 'sos', n: 'Sinusoidal obstruction', lina: 'Minnstu æðar lifrarinnar stíflast', litur: '#d890a8', leit: 'sinusoidal obstruction syndrome sos vod veno-occlusive disease lifur mergskipti stofnfrumuígræðsla defibrotide æðaþel háræðar pyrrolizidine jurtate gula ascites',
  skref: [
    {
      t: 'Háræðin', h: 'Klæðningin í æðinni losnar', x: 'Háræðar lifrarinnar eru klæddar þunnu æðaþeli. Þegar það skaddast hnattast frumurnar, losna og berast að útganginum. Blóðið kemst þá illa úr lifrinni.', b: 'Ro 634', r: ['sos_yfirlit', 'sos_lyf'], vissa: 'stadfest', sena: 'Haraedin',
      lykill: [['#d890a8', 'Æðaþel'], ['#c03038', 'Rauðkorn'], ['#a86a50', 'Lifrarfrumur']],
      kostir: [
        { n: 'Heil', x: 'Blóðið seytlar fram hjá lifrarfrumunum og út í litla bláæð.', b: '396' },
        { n: 'Sködduð', x: 'Frumur og blóðtappar stífla rennslið. Rauðkorn leka út í Disse-bil.', b: 'Ro 634', r: ['sos_lyf'] },
      ],
    },
    {
      t: 'Bláæðin', h: 'Örvefur þrengir litlu bláæðarnar', x: 'Skemmdin örvar frumur sem búa til kollagen. Örvefur myndast í minnstu greinum lifrarbláæðanna og þær þrengjast eða lokast.', b: 'Ro 634', r: ['sos_yfirlit'], vissa: 'stadfest', sena: 'Blaaedin',
      lykill: [['#d8b890', 'Kollagen'], ['#6a78b8', 'Æðaveggur']],
      kostir: [
        { n: 'Víð', x: 'Blóðið úr háræðunum á greiða leið áfram.' },
        { n: 'Þröng', x: 'Lítið kemst í gegn og þrýstingurinn hækkar í portæðinni.', b: 'Ro 634', r: ['sos_yfirlit'] },
      ],
    },
    {
      t: 'Munurinn', h: 'Líkist Budd-Chiari en stíflan er annars staðar', x: 'Einkennin eru svipuð því blóðið kemst ekki úr lifrinni í hvorugu tilvikinu.', b: 'Ro 634', vissa: 'stadfest', sena: 'Munurinn',
      kostir: [
        { n: 'Budd-Chiari', x: 'Blóðtappi situr í stóru lifrarbláæðunum.', b: 'Ro 634' },
        { n: 'Sinusoidal obstruction', x: 'Stóru æðarnar eru opnar. Stíflan er í háræðunum og minnstu bláæðunum.', b: 'Ro 634', r: ['sos_yfirlit'] },
      ],
      hlekkir: [['#/heilkenni/buddchiari', 'Budd-Chiari: blóðtappi í lifrarbláæð']],
    },
    {
      t: 'Orsakir', h: 'Kröftug lyf eða eitur úr plöntum', x: 'Á Vesturlöndum kemur þetta oftast fram eftir háskammta krabbameinslyf á undan stofnfrumuígræðslu. Annars staðar eru plöntur algeng orsök.', b: 'Ro 634', r: ['sos_yfirlit'], vissa: 'stadfest', sena: 'Orsakir',
      lykill: [['#d86a3a', 'Skaðlegt efni'], ['#7ab850', 'Efni úr plöntu']],
      kostir: [
        { n: 'Krabbameinslyf', x: 'Lyf eins og cýklófosfamíð geta skaddað æðaþelið. Geislun eykur hættuna.', b: 'Ro 634', r: ['sos_yfirlit'] },
        { n: 'Plöntur', x: 'Efni sem heita pyrrolizidine alkaloids eru meinlaus þar til ensím í lifrinni breyta þeim.', b: 'Ro 634', r: ['sos_yfirlit'] },
      ],
      smatt: 'Heilkenninu var lýst hjá fólki á Jamaíku sem drakk te úr slíkum plöntum.',
    },
    {
      t: 'Einkennin', h: 'Lifrin bólgnar og vökvi safnast upp', x: 'Smelltu á staðina.', b: 'Ro 634', r: ['sos_yfirlit', 'sos_born'], vissa: 'stadfest',
      stadir: [
        { id: 'augu', n: 'Augu og húð', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Gula', med: { h: 'Augu og húð', x: 'Gallrauði safnast fyrir í blóðinu og augnhvítan gulnar. Hjá börnum getur guluna vantað.', r: ['sos_yfirlit', 'sos_lyf'] } },
        { id: 'lungu', n: 'Lungu', p: [0.55, 4.1, 0.7], hl: 90, lif: ['lungu'], d: 7, m: 'Geta bilað', med: { h: 'Lungu', x: 'Í þyngstu tilvikum bila lungun og fleiri líffæri. Þá er lífshætta.', r: ['sos_lyf', 'sos_yfirlit'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Stór og aum', med: { h: 'Lifur', x: 'Blóð situr eftir í lifrinni. Hún stækkar og verkur kemur undir hægri rifbeinin.', r: ['sos_yfirlit', 'sos_born'] } },
        { id: 'nyru', n: 'Nýru', p: [0.5, 1.95, 0.1], hl: 90, lif: ['nyru'], d: 7, m: 'Halda í vökva', med: { h: 'Nýru', x: 'Líkaminn heldur í vökva og fólk þyngist hratt. Nýrun geta líka bilað.', r: ['sos_born', 'sos_lyf'] } },
        { id: 'kvidur', n: 'Kviður', p: [-0.2, 1, 0.6], hl: -90, sv: 'blettur', d: 7, m: 'Vökvi í kviðarholi', med: { h: 'Kviður', x: 'Vökvi síast út í kviðarholið og kviðurinn þenst út.', b: 'Ro 634', r: ['sos_born'] } },
      ],
      smatt: 'Eftir stofnfrumuígræðslu koma einkennin oftast á fyrstu þremur til fjórum vikunum.',
    },
    {
      t: 'Tölurnar', h: 'Börn fá þetta oftar en fullorðnir', x: 'Hættan ræðst af aldri, lyfjunum sem eru gefin og ástandi lifrarinnar fyrir.', r: ['sos_lyf', 'sos_born'], vissa: 'stadfest', sena: 'Tolur',
      kostir: [
        { n: 'Fullorðnir', x: 'Um 10 til 15 af hverjum 100 eftir öfluga lyfjameðferð og frumur úr gjafa.', r: ['sos_lyf'] },
        { n: 'Börn', x: 'Um 22 til 30 af hverjum 100 eftir stofnfrumuígræðslu.', r: ['sos_lyf'] },
        { n: 'Börn í mestri hættu', x: 'Allt að 60 af hverjum 100.', r: ['sos_lyf', 'sos_yfirlit'] },
      ],
      smatt: 'Myndin sýnir 13, 26 og 60 af 100.',
    },
    {
      t: 'Lyfið', h: 'Defibrotide ver æðaþelið', x: 'Defibrotide er notað þegar heilkennið er alvarlegt. Það ver æðaþelið, dregur úr bólgu og heldur aftur af blóðtöppum. Helsta hættan er blæðing.', r: ['sos_lyf', 'sos_yfirlit'], vissa: 'stadfest', sena: 'Lyfid',
      lykill: [['#58c0b0', 'Defibrotide'], ['#d890a8', 'Æðaþel']],
      kostir: [
        { n: 'Án lyfs', x: 'Frumurnar halda áfram að losna og rennslið minnkar.', r: ['sos_yfirlit'] },
        { n: 'Með lyfi', x: 'Færri frumur losna og blóðið kemst betur í gegn. Örvefur sem er kominn hverfur ekki.', r: ['sos_lyf'] },
      ],
      smatt: 'Virknin á frumurnar er einkum þekkt úr tilraunum. Myndin er einfölduð.',
    },
    {
      t: 'Horfurnar', h: 'Hve veikt fólk verður skiptir mestu', x: 'Væg tilvik ganga oft yfir. Þegar fleiri líffæri bila er dánartíðnin há. Hér sést hve margir voru á lífi 100 dögum eftir ígræðslu.', b: 'Ro 634', r: ['sos_lyf', 'sos_yfirlit'], vissa: 'liklegt', sena: 'Horfur',
      kostir: [
        { n: 'Án defibrotide', x: 'Um 25 af hverjum 100 í eldri samanburðarhópi þar sem fleiri líffæri höfðu bilað.', r: ['sos_lyf'] },
        { n: 'Með defibrotide', x: 'Um 41 af hverjum 100 þegar rannsóknir á jafn veiku fólki voru teknar saman.', r: ['sos_lyf'] },
      ],
      smatt: 'Hóparnir voru ekki valdir af handahófi á sama tíma. Hluti munarins getur því átt aðrar skýringar.',
    },
  ],
  breytt: [
    { n: 'Heitið', adur: 'Heilkennið hét veno-occlusive disease og var kennt við stíflaðar bláæðar.', nu: 'Skemmdin byrjar í æðaþeli háræðanna. Þess vegna var nafninu breytt árið 2002.', vissa: 'stadfest', b: 'Ro 634', r: ['sos_yfirlit'] },
    { n: 'Forvörn með lyfi', adur: 'Vonir stóðu til að defibrotide kæmi í veg fyrir heilkennið ef það væri gefið fyrir fram.', nu: 'Stór slembirannsókn á 372 manns sýndi engan mun. Eftir 30 daga voru 67% á lífi og án heilkennisins með lyfinu en 73% án þess.', vissa: 'liklegt', r: ['sos_forvorn'] },
  ],
  spurn: [
    { q: 'Hvaða frumur skaddast fyrst?', o: ['Æðaþelsfrumur í háræðum lifrarinnar', 'Lifrarfrumur', 'Rauðkorn', 'Frumur í gallblöðru'], x: 'Þær losna og stífla rennslið.', b: 'Ro 634' },
    { q: 'Hvenær kemur heilkennið oftast fram á Vesturlöndum?', o: ['Fyrstu vikurnar eftir stofnfrumuígræðslu', 'Mörgum árum eftir lifrarbólgu', 'Á meðgöngu', 'Strax við fæðingu'], x: 'Kröftug lyf sem eru gefin fyrir ígræðsluna skadda æðaþelið.', b: 'Ro 634', r: ['sos_yfirlit'] },
    { q: 'Hvernig er þetta ólíkt Budd-Chiari?', o: ['Stíflan er í minnstu æðunum', 'Lifrin minnkar strax', 'Portæðina vantar', 'Enginn vökvi safnast upp'], x: 'Í Budd-Chiari er blóðtappi í stóru lifrarbláæðunum.', b: 'Ro 634' },
    { q: 'Hvernig verða efni úr sumum plöntum að eitri?', o: ['Ensím í lifrinni breyta þeim', 'Þau storkna í maga', 'Sólarljós virkjar þau', 'Nýrun safna þeim saman'], x: 'Efnin heita pyrrolizidine alkaloids.', r: ['sos_yfirlit'] },
    { q: 'Hvers vegna þyngist fólk hratt?', o: ['Vökvi safnast fyrir', 'Fituvefur eykst', 'Vöðvar stækka', 'Lifrin breytist í bein'], x: 'Vökvi safnast meðal annars í kviðarholið.', r: ['sos_born'] },
    { q: 'Hvað gerir defibrotide?', o: ['Ver æðaþelið og dregur úr blóðtöppum', 'Eyðir lifrarfrumum', 'Eykur gallrauða', 'Kemur í stað stofnfrumna'], x: 'Helsta hættan er blæðing.', r: ['sos_lyf', 'sos_yfirlit'] },
  ],
}
