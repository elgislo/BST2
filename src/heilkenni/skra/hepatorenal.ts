import type { Heilkenni } from '../gerd'

export const hepatorenal: Heilkenni = {
  id: 'hepatorenal', n: 'Hepatorenal syndrome', lina: 'Heil nýru sem hætta að starfa vegna lifrarinnar', litur: '#b88a48', leit: 'hepatorenal syndrome hrs hrs-aki lifur nýru nýrnabilun skorpulifur portæð terlipressin lifrarígræðsla',
  skref: [
    {
      t: 'Lifrin', h: 'Þetta byrjar í lifrinni', x: 'Heilkennið kemur aðeins fram hjá fólki með alvarlega skemmda lifur, oftast skorpulifur.', b: 'Ro 610', r: ['hrs_born'], vissa: 'stadfest', sena: 'Lifrin',
      lykill: [['#9a78c8', 'Blóð í portæð'], ['#d8c070', 'Vökvi í kviðarholi']],
      kostir: [
        { n: 'Heil lifur', x: 'Blóð frá þörmunum rennur um portæðina og í gegnum lifrina.', b: 'Ro 608, 609' },
        { n: 'Skorpulifur', x: 'Örvefur og hnúðar þrengja að æðunum. Þrýstingurinn í portæðinni hækkar og vökvi safnast í kviðinn.', b: 'Ro 608, 609' },
      ],
      hlekkir: [['#/sjukdomar/skorpulifur', 'Skorpulifur'], ['#/heilkenni/buddchiari', 'Budd-Chiari']],
      smatt: 'Bungurnar á lifrinni eru ýktar.',
    },
    {
      t: 'Kviðurinn', h: 'Blóðið safnast í kviðinn', x: 'Skemmda lifrin veldur því að efni eins og NO víkka slagæðarnar til þarmanna. Þá verður minna blóð eftir handa öðrum.', b: 'Ro 609, 610', r: ['hrs_born'], vissa: 'stadfest', sena: 'Kvidurinn',
      kostir: [
        { n: 'Flestir', x: 'Blóðið skiptist á milli þarma, nýrna og annarra líffæra.', r: ['hrs_born'] },
        { n: 'Með skorpulifur', x: 'Æðarnar til þarmanna víkka. Blóðþrýstingurinn fellur í restinni af líkamanum.', b: 'Ro 609, 610', r: ['hrs_born'] },
      ],
      smatt: 'Hlutföll æða eru skýringarmynd og aðeins annað nýrað er sýnt.',
    },
    {
      t: 'Nýrun', h: 'Líkaminn bregst við og nýrun tapa', x: 'Líkaminn skynjar lágan þrýsting. Angíótensín II og noradrenalín þrengja þá æðar, líka þær sem flytja blóð til nýrnanna.', b: 'Ro 610; Gu 220, 221', r: ['hrs_born'], vissa: 'stadfest', sena: 'Nyrun',
      kostir: [
        { n: 'Fyrst', x: 'Nýrun fá enn nóg blóð og mynda þvag.', r: ['hrs_born'] },
        { n: 'Svo', x: 'Nýrnaslagæðin þrengist mikið. Þvagið minnkar og kreatínín safnast í blóðið.', b: 'Ro 610' },
      ],
      hlekkir: [['#/sjukdomar/nyrnabilun', 'Nýrnabilun']],
    },
    {
      t: 'Einkennin', h: 'Lítið þvag og mikill vökvi', x: 'Einkennin koma bæði frá lifur og nýrum. Smelltu á staðina.', b: 'Ro 608, 609, 610', vissa: 'stadfest',
      stadir: [
        { id: 'augu', n: 'Augu', p: [0.25, 6.85, 0.6], hl: 90, lif: ['augu'], d: 7, m: 'Gula', med: { h: 'Augu', x: 'Hvítan getur orðið gul þegar lifrin starfar illa.', r: ['hrs_born'] } },
        { id: 'lifur', n: 'Lifur', p: [-0.35, 2.7, 0.65], hl: -90, lif: ['lifur'], d: 7, m: 'Alvarlega skemmd', med: { h: 'Lifur', x: 'Upphafið er hér. Nýrun eru sjálf óskemmd.', b: 'Ro 610' } },
        { id: 'nyru', n: 'Nýru', p: [-0.5, 1.95, 0.1], hl: -90, lif: ['nyru'], d: 7, m: 'Lítið þvag', med: { h: 'Nýru', x: 'Þvagið er lítið og í því er lítið salt og ekkert prótein. Það sýnir að nýrun reyna að halda í vökva.', b: 'Ro 610' } },
        { id: 'kvidur', n: 'Kviður', p: [0.2, 1, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Vökvi', med: { h: 'Kviður', x: 'Vökvi safnast í kviðarholið og kviðurinn þenst út.', b: 'Ro 609', r: ['hrs_born'] } },
      ],
    },
    {
      t: 'Hraðinn', h: 'Tvær leiðir', x: 'Heilkennið getur komið á dögum eða á löngum tíma.', r: ['hrs_born', 'hrs_bmj'], vissa: 'stadfest', sena: 'Hradinn',
      kostir: [
        { n: 'Hratt', x: 'Nýrnastarfsemin fellur á fáum dögum. Sýking í kviðarvökvanum eða blæðing í meltingarvegi kemur því oft af stað.', r: ['hrs_born'] },
        { n: 'Hægt', x: 'Starfsemin dalar smám saman. Mikill vökvi í kviðnum er þá oft aðaleinkennið.', r: ['hrs_born'] },
      ],
      smatt: 'Línurnar eru skýringarmynd, ekki mælingar.',
    },
    {
      t: 'Lyfið', h: 'Æðarnar í kviðnum þrengdar', x: 'Terlipressin líkir eftir hormóninu vasópressíni og þrengir æðarnar til þarmanna. Það er gefið á sjúkrahúsi ásamt albúmíni sem heldur vökva í æðunum.', b: 'RD 438; GG 712', r: ['hrs_terli', 'hrs_plos'], vissa: 'stadfest', sena: 'Lyfid',
      lykill: [['#60c8e0', 'Terlipressin'], ['#e8d050', 'Þvag']],
      kostir: [
        { n: 'Án lyfs', x: 'Mikið blóð er í kviðnum og nýrnaæðin er þröng.', b: 'Ro 610' },
        { n: 'Með lyfi', x: 'Blóð færist úr kviðnum og þrýstingurinn hækkar. Nýrun fá þá aftur meira blóð.', r: ['hrs_terli', 'hrs_born'] },
      ],
      smatt: 'Lyfið getur dregið of mikið úr blóðflæði annars staðar og valdið öndunarbilun hjá sumum.',
    },
    {
      t: 'Svörunin', h: 'Lyfið dugar ekki öllum', x: 'Nýrun taka við sér hjá um 40 af hverjum 100 sem fá terlipressin.', r: ['hrs_terli'], vissa: 'liklegt', sena: 'Svorunin', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      smatt: 'Rannsóknir gefa ólíkar tölur eftir því hve veikt fólkið er.',
    },
    {
      t: 'Ígræðsla', h: 'Ný lifur, sama nýra', x: 'Nýrun eru sjálf óskemmd. Batni lifrinni eða komi ný í staðinn geta þau farið að starfa aftur.', b: 'Ro 610', vissa: 'stadfest', sena: 'Igraedslan',
      kostir: [
        { n: 'Skemmd lifur', x: 'Blóðskilun getur brúað bilið en læknar ekki heilkennið.', b: 'Ro 610' },
        { n: 'Ný lifur', x: 'Blóðið dreifist aftur jafnt og nýrun fá sitt. Aðgerðin er samt áhættusöm fyrir fólk með heilkennið.', b: 'Ro 610' },
      ],
    },
  ],
  breytt: [
    { n: 'Flokkarnir', adur: 'Talað var um gerð 1 og gerð 2 og miðað við föst mörk á kreatíníni.', nu: 'Nú er talað um HRS-AKI sem kemur hratt og HRS-CKD sem kemur hægt. Breytingin skiptir máli, ekki föst tala. Því er hægt að bregðast fyrr við.', vissa: 'stadfest', r: ['hrs_plos', 'hrs_bmj'] },
    { n: 'Orsökin', adur: 'Heilkennið var skýrt með blóðflæði eingöngu.', nu: 'Bólga um allan líkamann er nú talin eiga þátt í því líka.', vissa: 'liklegt', r: ['hrs_nytt'] },
  ],
  spurn: [
    { q: 'Hvar byrjar vandinn í hepatorenal syndrome?', o: ['Í lifrinni', 'Í þvagblöðrunni', 'Í lungunum', 'Í nýrnahettunum'], x: 'Nýrun sjálf eru óskemmd.', b: 'Ro 610' },
    { q: 'Hvað gerist í slagæðunum til þarmanna?', o: ['Þær víkka', 'Þær hverfa', 'Þær fyllast af galli', 'Þær kalka á fáum dögum'], x: 'Blóð safnast í kviðinn og þrýstingurinn fellur annars staðar.', b: 'Ro 609, 610' },
    { q: 'Hvers vegna fá nýrun lítið blóð?', o: ['Nýrnaæðarnar þrengjast', 'Blóðið storknar í nýrunum', 'Nýrun hafa verið fjarlægð', 'Hjartað slær ekki'], x: 'Líkaminn þrengir æðar til að halda uppi þrýstingi.', b: 'Ro 610' },
    { q: 'Hvað einkennir þvagið?', o: ['Það er lítið og í því er lítið salt', 'Það er mikið og sætt', 'Það er fullt af próteini', 'Það er fullt af galli'], x: 'Nýrun geta enn haldið í vökva og salt.', b: 'Ro 610' },
    { q: 'Hvernig virkar terlipressin?', o: ['Það þrengir æðar í kviðnum', 'Það lagar örvef í lifur', 'Það eykur vökva í kviðarholi', 'Það drepur bakteríur'], x: 'Þá færist blóð aftur til annarra líffæra.', b: 'RD 438', r: ['hrs_terli'] },
    { q: 'Hvað sýnir að nýrun eru ekki sjálf skemmd?', o: ['Þau batna ef lifrin batnar', 'Þau stækka stöðugt', 'Þau mynda gall', 'Þau verða að skipta út'], x: 'Starfsemin batnar fljótt ef lifrin nær sér.', b: 'Ro 610' },
  ],
}
