import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const apixaban: Lyfjagogn = {
  id: 'apixaban', n: 'Apixaban', efni: 'Apixaban', serheiti: ['Eliquis'], flokkur: 'hjarta', lina: 'Blóðþynning', litur: '#ffd24a', form: { ovirkt: 'Niðurbrotsefni' },
  systur: [['Edoxaban'], 'GG 866'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Smáþarmar', h: 'Um helmingur nýtist', x: 'Lyfið frásogast mest úr smáþörmunum, en ekki allt. Mest er af því í blóðinu eftir 3 til 4 tíma.', r: ['apikin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lítill hluti er brotinn niður', x: 'Ensímið CYP3A4 breytir hluta lyfsins í óvirk efni. Mest heldur óbreytt áfram út í blóðið.', r: ['apikin'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Lyfið verkar í blóðinu sjálfu og er því virkt um leið og það kemur þangað.'),
    { id: 'nyru', n: 'Út aftur', h: 'Fleiri en ein leið út', x: 'Nýrun sjá um rúman fjórðung af hreinsuninni. Hitt fer með niðurbroti, galli og beint út um þarmavegginn. Magnið í blóði helmingast á um 12 tímum.', r: ['apikin'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið fyllir hvarfstöðina', x: 'Apixaban sest í raufina þar sem próþrombín á að klippast. Próþrombínið kemst ekki að og þrombín verður ekki til. Lyfið losnar aftur af sjálfu sér.', b: '342', r: ['apibygg', 'apikin'], an: ['Þáttur Xa klippir próþrombín', 'Storkuþáttur Xa er ensím í blóðinu. Hann klippir próþrombín í sundur og þá verður til þrombín, sem býr til fíbrínþræðina.', '342, 343', ['apikin']], lykill: [['#c49bff', 'Próþrombín'], ['#ff8a3c', 'Þrombín'], ['#ffd24a', 'Apixaban']], smatt: 'Raunveruleg bygging storkuþáttar Xa úr mönnum með apixabani, skorin í tvennt. Próþrombín er í raun stærra en ensímið.' },
    { t: 'Blóðtappinn', g: 'vefur', sena: 'TappiApi', horn: { fra: [1.4, 1.8, 14.2], a: [0.4, -0.1, 0] }, ked: 'tappiapi', h: 'Þættirnir setjast en klippa ekki', x: 'Storkuþættirnir eru heilir og ná festu á tappanum. Lyfið situr samt í þætti Xa, bæði í blóðinu og inni í tappanum. Því myndast lítið þrombín og lítið fíbrín.', b: '342', r: ['apikin'], an: ['Tappi vex í bláæð', 'Tappar verða oft til í bláæðum því þar rennur blóðið hægar. Þáttur Xa sest á tappann og býr til þrombín. Það myndar fíbrínþræði sem fanga blóðkorn.', '342, 344'], lykill: [['#a77cf5', 'Storkuþáttur Xa'], ['#7df0d0', 'Klær sem halda kalsíum'], ['#ffe15a', 'Apixaban'], ['#e2c690', 'Fíbrín'], ['#b81a26', 'Rauð blóðkorn']], smatt: 'Storkuþættir og lyf eru teiknuð miklu stærri en þau eru. Lyfið leysir ekki upp tappa sem er kominn.' },
    { t: 'Móteitrið', g: 'vefur', sena: 'Talbeita', horn: { fra: [1, 0.8, 12.6], a: [0.4, -0.15, 0] }, ked: 'talbeita', rofi: ['Án móteiturs', 'Með móteitri'], h: 'Tálið dregur lyfið til sín', x: 'Móteitrið andexanet er eftirlíking af þætti Xa sem getur ekki klippt. Lyfið sest í tálið í staðinn. Þáttur Xa losnar og þrombín verður til á ný.', r: ['andexa'], an: ['Lyfið heldur ensíminu föstu', 'Við alvarlega blæðingu þarf blóðið að storkna. Á meðan apixaban situr í þætti Xa gengur það hægt.', '342', ['andexa']], lykill: [['#8f7ae0', 'Þáttur Xa'], ['#5fb0ae', 'Andexanet, tálið'], ['#ffe15a', 'Apixaban'], ['#c49bff', 'Próþrombín'], ['#ff8a3c', 'Þrombín']], smatt: 'Tálið er teiknað með sömu lögun og þáttur Xa. Í rannsókn minnkaði hemlunin um 92% en 10 af hverjum 100 fengu blóðtappa innan 30 daga.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    tappiapi: [['Þáttur Xa sest á tappann.', 'Hann klippir próþrombín í þrombín.', 'Þrombín breytir fíbrínógeni í fíbrínþræði.', 'Tappinn stækkar og bútur getur losnað.'], ['Þáttur Xa sest á tappann.', 'Apixaban situr í hvarfstöðinni.', 'Lítið þrombín og lítið fíbrín verður til.', 'Tappinn verður aðeins lítill vísir.']],
    talbeita: [['Apixaban situr í þætti Xa.', 'Próþrombín kemst ekki að.', 'Lítið nýtt þrombín verður til.'], ['Tálin fylla blóðið.', 'Lyfið sest í þau.', 'Þáttur Xa losnar.', 'Þrombín verður til og sárið getur lokast.']],
  },
  mark: { skra: 'apixaban', teg: 'ensim', skali: 1, y: 0, litir: ['#8f7ae0', '#44308f', '#cbbef6'], n: ['Þáttur Xa', [0.9, 1.4, 0.3], 50], inn: ['#c49bff', 'Próþrombín'], ut: ['#ff8a3c', 'Þrombín'], lyf: ['Apixaban', -120], fra: [-3, 0.9, 1.4], til: [3, -0.9, 1.4] },
  ahrif: [
    { id: 'heili', n: 'Heili', p: [0.05, 7.3, 0.6], hl: 90, lif: ['heili'], m: 'Færri heilaslög', an: { h: 'Tappi úr hjartanu', x: 'Í gáttatifi dragast gáttirnar ekki saman í takt. Tappi sem losnar og fer með slagæðablóði getur stíflað æð í heila.', b: '344, 366' }, med: { h: 'Sjaldnar stíflast æð', x: 'Í rannsókn á 5.600 manns með gáttatif fengu 1,6 af hverjum 100 á ári slag eða tappa í slagæð með apixabani. Með aspiríni voru það 3,7.', r: ['averroes'] } },
    { id: 'lungu', n: 'Lungu', p: [0.75, 4.3, 0.6], hl: 90, lif: ['lungu'], m: 'Færri lungnatappar', an: { h: 'Tappinn berst til lungna', x: 'Tappi úr bláæð fer í gegnum hjartað og festist í æðum lungnanna. Það heitir lungnablóðrek.', b: '344' }, med: { h: 'Færri tappar losna', x: 'Tappi sem nær ekki að vaxa er ólíklegri til að losna og berast með blóðinu.', b: '344', r: ['amplifyext'] } },
    { id: 'faetur', n: 'Djúpar bláæðar', p: [-0.95, -4.2, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Tappar koma síður aftur', an: { h: 'Blóðið rennur hægt', x: 'Þeir sem hafa fengið tappa geta fengið annan. Á lyfleysu gerðist það hjá 9 af hverjum 100 á einu ári.', b: '344', r: ['amplifyext'] }, med: { h: '2 af hverjum 100 á einu ári', x: 'Þátturinn sem býr til þrombín er hemlaður. Nýr tappi á þá erfiðara með að myndast.', r: ['amplifyext'] } },
    { id: 'sar', n: 'Sár', p: [2.88, -1.35, 0.45], hl: -90, sv: 'blettur', blettur: 0.4, d: 9, m: 'Blæðir lengur', an: { h: 'Sár lokast', x: 'Blóðflögur mynda fyrst tappa og fíbrínþræðir styrkja hann.', b: '342' }, med: { h: 'Minna fíbrín í sárinu', x: 'Netið sem styrkir tappann verður veikara. Sárið blæðir því lengur og marblettir koma auðveldar.', b: '342, 344' } },
  ],
  auka: [
    { id: 'blaeding', n: 'Smærri blæðingar', p: [2.88, -1.35, 0.45], ley: 2, lyf: 4, hopur: 'Um 1.600 manns sem höfðu fengið blóðtappa og tóku 5 mg tvisvar á dag eða lyfleysu í eitt ár.', rh: ['amplifyext'], h: 'Blóðnasir, marblettir og blæðingar sem þarf að líta á', x: 'Þegar minna þrombín myndast lokast smáar æðar hægar. Hér eru taldar blæðingar sem skiptu máli en voru ekki alvarlegar.', b: '342', r: ['amplifyext'] },
    { id: 'alvarleg', n: 'Alvarleg blæðing', p: KVID, alv: true, lyf: 2, tala: '2 af 100 á ári', hopur: 'Um 9.000 manns með gáttatif sem fengu apixaban, í tæp tvö ár. Enginn lyfleysuhópur.', rh: ['aristotle'], h: 'Verkunin er líka hættan', x: 'Sama hemlun og ver fólk fyrir tappa lætur blæðingu standa lengur. Í sömu rannsókn var talan 3 af 100 á warfaríni.', r: ['aristotle'] },
    { id: 'heili', n: 'Heilablæðing', p: HOFUD, alv: true, lyf: 2, af: 1000, tala: '2 af 1.000 á ári', hopur: 'Sami hópur. Hér eru aðeins talin heilaslög sem stafa af blæðingu.', rh: ['aristotle'], h: 'Æð í heila rofnar', x: 'Blæðing sem stöðvast seint þrýstir á heilavefinn í kring. Á warfaríni var talan 5 af 1.000.', r: ['aristotle'] },
    { id: 'lyfin', n: 'Önnur lyf trufla', p: [-0.6, 2.5, 0.8], h: 'Sum lyf tvöfalda magnið í blóði', x: 'Sveppalyfið ketókónazól hindrar bæði niðurbrotið og dælu sem hendir lyfinu út. Þá varð magnið tvöfalt. Sýklalyfið rífampín gerir öfugt og magnið fór niður um helming.', r: ['apikin'] },
    { id: 'haett', n: 'Þegar lyfinu er hætt', p: [-0.95, -4.2, 0.3], h: 'Vörnin hverfur fljótt', x: 'Magnið í blóði helmingast á um 12 tímum. Eftir einn til tvo sólarhringa er lítið eftir og storknunin aftur eins og hún var.', r: ['apikin'] },
  ],
  spurn: [
    { q: 'Hvaða storkuþátt hemlar apixaban?', o: ['Þátt Xa', 'Þátt VII', 'Fíbrínógen', 'Þátt VIII'], x: 'Lyfið sest í hvarfstöð ensímsins.', r: ['apibygg'] },
    { q: 'Hvað verður til þegar próþrombín er klippt?', o: ['Þrombín', 'Fíbrínógen', 'Plasmín', 'Heparín'], x: 'Þrombín breytir svo fíbrínógeni í fíbrín.', b: '342' },
    { q: 'Hver er munurinn á apixabani og warfaríni?', o: ['Apixaban sest beint á ensím í blóðinu, warfarín hindrar smíði í lifrinni', 'Apixaban leysir upp tappa, warfarín ekki', 'Apixaban hemlar blóðflögur, warfarín rauð blóðkorn', 'Enginn, þau verka á sama ensímið'], x: 'Þess vegna verkar apixaban á fáum tímum en warfarín á nokkrum dögum.', b: '344', r: ['apikin', 'warfyf'] },
    { q: 'Hvernig virkar móteitrið andexanet?', o: ['Það er tál sem lyfið sest í', 'Það brýtur lyfið niður í lifur', 'Það er K-vítamín', 'Það leysir upp fíbrín'], x: 'Tálið líkist þætti Xa en getur ekki klippt próþrombín.', r: ['andexa'] },
  ],
}
