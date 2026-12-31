import type { Heilkenni } from '../gerd'

export const wernicke: Heilkenni = {
  id: 'wernicke', n: 'Wernicke-Korsakoff', lina: 'Heilinn fær ekki nóg af B1-vítamíni', litur: '#f0a848', leit: 'wernicke korsakoff korsakov b1 þíamín tíamín vítamínskortur áfengi minnisleysi',
  skref: [
    {
      t: 'Vítamínið', h: 'Heilinn stoppar án B1', x: 'Heilinn lifir á glúkósa. Til að breyta honum í orku þarf hann B1-vítamín.', b: 'Me 318; Go 177', vissa: 'stadfest', sena: 'Velin',
      lykill: [['#6f9ae8', 'Glúkósi'], ['#f0a040', 'B1-vítamín'], ['#ffe070', 'Orka (ATP)']],
      kostir: [
        { n: 'Nóg B1', x: 'B1 hjálpar ensímum sem brjóta glúkósa niður. Þau vinna hratt og frumurnar fá næga orku.', b: 'Go 177' },
        { n: 'Lítið B1', x: 'Ensímin hægja á sér þótt nóg sé af glúkósa. Frumur sem vinna mest lenda fyrst í vanda.', b: 'Me 318; Go 177' },
      ],
      smatt: 'Ensímin eru teiknuð sem tannhjól til að sýna hugmyndina. Þau líta ekki svona út.',
    },
    {
      t: 'Hvers vegna', h: 'Hvernig B1 klárast', x: 'B1 kemur úr mat og fer úr þörmunum í blóðið. Skortur verður þegar lítið er borðað eða lítið kemst inn.', b: 'Me 318; Go 177', r: ['wk_yfir', 'wk_an'], vissa: 'stadfest', sena: 'Birgdir',
      lykill: [['#f0a040', 'B1-vítamín'], ['#c0505a', 'Blóð']],
      kostir: [
        { n: 'Nóg að borða', x: 'B1 kemur jafnt og þétt með matnum og fer í gegnum þarmavegginn í blóðið.' },
        { n: 'Mikið áfengi', x: 'Þá er oft lítið borðað og þarmarnir taka verr við B1. Þetta er algengasta leiðin.', b: 'Go 177; Me 318', r: ['wk_yfir'] },
        { n: 'Langvarandi uppköst', x: 'Mikil uppköst á meðgöngu eru algengasta ástæðan sem tengist ekki áfengi.', r: ['wk_an'] },
        { n: 'Eftir magaaðgerð', x: 'Aðgerð til að léttast getur líka leitt til skorts, einkum ef fólk kastar upp vikum saman.', b: 'Me 318', r: ['wk_an'] },
      ],
      smatt: 'Lystarstol, HIV og langvarandi vannæring geta líka valdið þessu.',
    },
    {
      t: 'Í heilanum', h: 'Þrír viðkvæmir staðir', x: 'Skaðinn er ekki jafn um allan heilann. Hann lendir mest á fáum stöðum djúpt inni.', b: 'Me 318; Ro 835', vissa: 'stadfest', sena: 'Stadirnir',
      kostir: [
        { n: 'Stúka', x: 'Skiptistöð heilans. Skemmd í miðri stúkunni tengist minnisleysinu mest.', b: 'Ro 835; Me 318' },
        { n: 'Mammillary bodies', x: 'Tveir litlir hnúðar neðan á undirstúkunni. Þeir skemmast oft.', b: 'Me 318' },
        { n: 'Miðheili', x: 'Gráa efnið í kringum vökvarásina í miðheila verður líka fyrir skaða.', b: 'Me 318' },
      ],
      smatt: 'Hnúðarnir og bletturinn í miðheila eru stækkaðir svo þeir sjáist.',
    },
    {
      t: 'Bráðastigið', h: 'Wernicke kemur fyrst', x: 'Fyrri hlutinn er bráður og þarf meðferð strax. Smelltu á stað.', b: 'Me 318', r: ['wk_yfir'], vissa: 'stadfest',
      stadir: [
        { id: 'ruglingur', n: 'Ruglingur', p: [-0.4, 7.25, 0.6], hl: -90, sv: 'blettur', d: 7, m: 'Ruglingur', med: { h: 'Ruglingur', x: 'Manneskjan verður áttavillt og á erfitt með að halda þræði.', b: 'Me 318', r: ['wk_yfir'] } },
        { id: 'augu', n: 'Augu', p: [0.3, 6.75, 0.8], hl: 90, sv: 'blettur', d: 7, m: 'Augnhreyfingar', med: { h: 'Augnhreyfingar', x: 'Augun hreyfast ekki rétt eða titra. Sum sjá tvöfalt.', b: 'Me 318', r: ['wk_yfir'] } },
        { id: 'jafnvaegi', n: 'Göngulag', p: [1, -4.9, 0.3], hl: 80, sv: 'blettur', d: 10, m: 'Óstöðugt göngulag', med: { h: 'Óstöðugt göngulag', x: 'Samhæfing hreyfinga bilar og manneskjan verður völt á fótunum.', b: 'Me 318', r: ['wk_yfir'] } },
      ],
      smatt: 'Oft sést aðeins hluti merkjanna og því er þetta stundum ekki greint. Ruglingur sem kemur skyndilega þarf alltaf að skoða strax á sjúkrahúsi.',
    },
    {
      t: 'Minnið', h: 'Korsakoff: nýtt festist ekki', x: 'Mörg sem lifa Wernicke af fá Korsakoff á eftir. Þá er minnið það sem breytist mest.', b: 'Me 318', r: ['wk_yfir'], vissa: 'stadfest', sena: 'Minnid',
      lykill: [['#6f9ae8', 'Gamlar minningar'], ['#f0a040', 'Nýjar minningar'], ['#b07ad8', 'Það sem gerðist ekki']],
      kostir: [
        { n: 'Áður', x: 'Það sem gerist yfir daginn festist og bætist við eldri minningar.' },
        { n: 'Með Korsakoff', x: 'Nýjar minningar festast illa. Það sem gerðist fyrir löngu heldur sér betur.', b: 'Me 318', r: ['wk_yfir'] },
        { n: 'Eyðurnar fyllast', x: 'Heilinn fyllir stundum í eyðurnar með einhverju sem gerðist ekki. Það er ekki lygi. Minningin er bara röng.', b: 'Me 318', r: ['wk_yfir'] },
      ],
      smatt: 'Á ensku heitir þetta confabulation. Það er mjög misjafnt milli fólks. Mörg átta sig ekki á því að minnið hafi breyst.',
    },
    {
      t: 'Meðferð', h: 'Tíminn skiptir öllu', x: 'B1 er gefið strax við grun um Wernicke. Því fyrr, því meira gengur til baka.', b: 'Me 318', r: ['wk_yfir'], vissa: 'stadfest', sena: 'Medferdin',
      kostir: [
        { n: 'B1 strax', x: 'Fyrstu einkennin geta gengið til baka þegar frumurnar fá aftur orku.', b: 'Me 318' },
        { n: 'B1 seint', x: 'Það sem er þegar skemmt kemur ekki allt aftur og minnisvandi getur setið eftir.', b: 'Me 318', r: ['wk_yfir'] },
        { n: 'Án B1', x: 'Skaðinn verður varanlegur og getur leitt til dauða.', b: 'Me 318' },
      ],
      smatt: 'Batinn getur tekið meira en ár.',
    },
    {
      t: 'Af hundrað', h: 'Nokkrar tölur', x: 'Hver takki sýnir 100 manneskjur úr ólíkum hópi.', b: 'Me 318', r: ['wk_yfir'], vissa: 'liklegt', sena: 'Hundradid', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Tengist áfengi', x: 'Hjá um 92 af hverjum 100 tengist Wernicke-Korsakoff mikilli áfengisneyslu.', r: ['wk_yfir'] },
        { n: 'Ruglingur við komu', x: 'Um 80 af hverjum 100 voru áttavillt þegar þau komu á sjúkrahús.', r: ['wk_yfir'] },
        { n: 'Deyja án meðferðar', x: 'Um 20 af hverjum 100 deyja ef ekkert B1 er gefið. Í samantekt nýrri rannsókna á sjúklingum létust um 5 af hverjum 100.', b: 'Me 318', r: ['wk_dauds'] },
      ],
      smatt: 'Tölurnar koma úr ólíkum rannsóknum. Þær eru óvissar því mörg greinast aldrei.',
    },
  ],
  breytt: [
    { n: 'Bara áfengi', adur: 'Aðeins fólk sem drekkur mikið fær þetta.', nu: 'Í samantekt voru 586 tilvik þar sem áfengi kom ekki við sögu. Mikil uppköst á meðgöngu voru algengust.', vissa: 'stadfest', r: ['wk_an'] },
    { n: 'Þrjú merki', adur: 'Það þarf að sjá rugling, augnmerki og óstöðugt göngulag til að greina Wernicke.', nu: 'Nú duga tvö merki af fjórum og er vannæring eitt þeirra. Í rannsókn á 40 manns fundust þá 34 í stað 9.', vissa: 'liklegt', r: ['wk_yfir'] },
    { n: 'Sykur á undan B1', adur: 'Aldrei má gefa glúkósa á undan B1 því það kveikir á Wernicke.', nu: 'Hugmyndin byggir á örfáum tilvikum og eiturefnafræðingar efast um hana. Önnur telja áhættuna raunverulega.', vissa: 'ovist', b: 'Go 709', r: ['wk_yfir'] },
    { n: 'Stærri skammtur', adur: 'Því meira B1, því betra.', nu: 'Rannsókn með um 500 manns fann engan skýran mun á stórum og minni skömmtum.', vissa: 'liklegt', r: ['wk_skammt'] },
  ],
  spurn: [
    { q: 'Hvaða vítamín vantar í Wernicke-Korsakoff?', o: ['B1', 'B12', 'C', 'D'], x: 'B1 heitir líka þíamín.', b: 'Me 318' },
    { q: 'Hvers vegna er heilinn svona viðkvæmur fyrir skortinum?', o: ['Hann þarf B1 til að nýta glúkósa', 'Hann er búinn til úr B1', 'B1 er boðefni í heilanum', 'B1 heldur heilanum heitum'], x: 'Heilinn lifir á glúkósa.', b: 'Me 318; Go 177' },
    { q: 'Hver er munurinn á Wernicke og Korsakoff?', o: ['Wernicke er bráðastigið og Korsakoff minnisvandinn á eftir', 'Wernicke er í börnum og Korsakoff í fullorðnum', 'Wernicke er arfgengt en Korsakoff ekki', 'Það er enginn munur'], x: 'Korsakoff er afleiðing varanlegs skaða.', b: 'Me 318' },
    { q: 'Skemmd á hvaða stað tengist minnisleysinu mest?', o: ['Í miðri stúkunni', 'Í hnakkablaði', 'Í mænunni', 'Í hreyfiberki'], x: 'Mammillary bodies skemmast líka oft.', b: 'Ro 835' },
    { q: 'Manneskja með Korsakoff segir frá ferð sem var aldrei farin. Hvað er líklegast?', o: ['Heilinn fyllir í eyðu með rangri minningu', 'Hún er að ljúga', 'Hún er að grínast', 'Hún er sofandi'], x: 'Þetta heitir confabulation á ensku.', b: 'Me 318', r: ['wk_yfir'] },
    { q: 'Hver er algengasta ástæðan sem tengist ekki áfengi?', o: ['Mikil uppköst á meðgöngu', 'Of mikið kaffi', 'Svefnleysi', 'Höfuðhögg'], x: 'Magaaðgerðir til að léttast koma líka oft við sögu.', r: ['wk_an'] },
  ],
}
