import { HOFUD, KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'

const LYF = '#b088ff', KALK = '#7fd4ff'

export const verapamil: Lyfjagogn = {
  id: 'verapamil', n: 'Verapamíl', efni: 'Verapamíl', serheiti: ['Isoptin', 'Calan', 'Verelan', 'Securon', 'Cordilox'], flokkur: 'hjarta', lina: 'Hraður hjartsláttur og háþrýstingur', litur: LYF,
  systur: [['Diltíazem'], 'RD 53'],
  ferd: [
    munnur('Taflan er gleypt', 'Lyfið er líka til sem forðatafla sem leysist hægt upp, og sem stungulyf í æð þegar hjartað slær of hratt.', ['ggvera']),
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt frásogast', x: 'Lyfið kemst nánast allt úr þörmunum og fer með portæðinni til lifrar.', b: 'GG 759', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin tekur mest af því strax', x: 'Verapamíl er blanda tveggja spegilmynda. Lifrin brýtur þá sem verkar mest á hjartað hraðar niður, svo aðeins um fimmtungur af honum kemst óbreyttur í blóðið.', b: 'GG 759, 831', r: ['verafyrsta'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.3, lif: ['lifur'] },
    hjarta(' Þess vegna verkar sami skammtur sterkar á hjartað þegar lyfið er gefið í æð en þegar það er tekið sem tafla.', ['verafyrsta']),
    { id: 'nyru', n: 'Út aftur', h: 'Hverfur á nokkrum tímum', x: 'Lifrin breytir lyfinu í norverapamíl og fleiri efni sem fara út með þvagi. Magnið í blóði helmingast á 3 til 7 tímum.', b: 'GG 759, 836; RD 282', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Göngin', g: 'mark', h: 'Lyfið situr í miðri leiðinni', x: 'Verapamíl liggur þversum í holinu inni í göngunum og lokar leiðinni sem kalsíum fer. Því oftar sem göngin opnast, því meira safnast fyrir af lyfinu í þeim.', b: 'GG 757', r: ['verabygg'], an: ['Kalsíum fer inn um göngin', 'L-göngin opnast þegar himnan afskautast. Kalsíum streymir þá inn í frumuna og kemur samdrætti eða næsta rafboði af stað.', '400; RD 287'], lykill: [[KALK, 'Kalsíum'], [LYF, 'Verapamíl', { medLyfi: true }]], smatt: [['Raunveruleg bygging L-ganganna með verapamíli, skorin í tvennt. ', ['verabygg']], ['Byggingin er úr kanínu en göngin eru nánast eins í mönnum. Lyfið sest á sama stað í hjarta og æðum.', ['verabygg']]] },
    { t: 'Hringurinn', g: 'vefur', sena: 'Hringurinn', horn: { fra: [1, 1.4, 15], a: [0.45, 0.1, 0] }, ked: 'hring', h: 'Hringurinn rofnar í hnútnum', x: 'AV-hnúturinn þarf kalsíum til að leiða boðið. Með lyfinu kemst boðið ekki í gegn, hringurinn rofnar og sínushnúturinn tekur aftur við taktinum.', b: 'GG 830; RD 281', r: ['verapsvt'], an: ['Boðið fer í hring', 'Í ofansleglahraðtakti fer rafboðið í hring um AV-hnútinn og örvar sleglana í hverjum hring. Hjartað slær þá 150 til 200 sinnum á mínútu.', 'GG 830; Gu 149'], lykill: [['#ffe27a', 'Rafboð'], [LYF, 'Verapamíl', { medLyfi: true }]], smatt: [['Í rannsókn á 29 manns með slíkt kast komst taktur í samt lag hjá 14 eftir lyf í æð en 1 af 24 á lyfleysu. ', ['veratif']], ['Hringurinn er teiknaður miklu stærri en hann er og raunveruleg lega hans er breytileg.', ['ggvera']]] },
    { t: 'Æðin', g: 'vefur', sena: 'Aedin', horn: { fra: [1.6, 1.4, 13.5], a: [0.5, -0.2, 0] }, ked: 'aed', h: 'Slagæðar víkka', x: 'Sléttur vöðvi í æðaveggnum þarf líka kalsíum til að dragast saman. Æðarnar víkka, viðnámið minnkar og blóðþrýstingurinn lækkar.', b: 'GG 757, 758; RD 288', an: ['Vöðvinn þrengir æðina', 'Kalsíum sem kemst inn í vöðvafrumuna binst kalmódúlíni og setur samdráttinn af stað.', 'GG 757'], smatt: 'Verapamíl víkkar æðar minna en amlódipín en verkar meira á hjartað sjálft.' },
    { t: 'Þarmarnir', g: 'vefur', sena: 'Garnirnar', horn: { fra: [0.6, 0.4, 14.6], a: [0.4, 0, 0] }, h: 'Bylgjurnar verða daufari', x: 'Slétti vöðvinn í þarmaveggnum þarf líka kalsíum. Bylgjurnar sem ýta innihaldinu áfram verða veikari og hægari, og þá næst meira vatn úr því.', b: 'GG 1339; RD 288', an: ['Bylgjur ýta innihaldinu', 'Hringvöðvi þarmanna dregst saman í bylgju sem færist niður eftir og ýtir innihaldinu á undan sér.', '794'], smatt: 'Harðlífi er algengasta aukaverkun verapamíls og sést mun sjaldnar af öðrum kalsíumgangalyfjum.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    hring: [['Boðið fer í hring um AV-hnútinn.', 'Sleglarnir fá boð í hverjum hring.', 'Hjartað slær 150 til 200 sinnum á mínútu.', 'Það nær ekki að fyllast á milli.'], ['Lyfið lokar kalsíumgöngum í hnútnum.', 'Boðið kemst ekki í gegn og hringurinn rofnar.', 'Sínushnúturinn tekur aftur við.', 'Takturinn verður jafn og hægari.']],
    aed: [['Kalsíum fer inn í vöðvafrumuna.', 'Æðin þrengist og viðnámið eykst.', 'Blóðþrýstingurinn hækkar.'], ['Lyfið lokar göngunum.', 'Vöðvinn slakar á og æðin víkkar.', 'Blóðþrýstingurinn lækkar.']],
  },
  mark: { skra: 'verapamil', teg: 'gong', skali: 0.92, himna: 3.1, litir: ['#6f7fc8', '#30397c', '#c3cbee'], n: ['Kalsíumgöng (L-göng)', [2.4, 0.9, 0.3], 60], inn: [KALK, 'Kalsíum'], lyf: ['Verapamíl', 130], uti: 'Utan frumu', inni: 'Inni í frumu', kol: LYF },
  ahrif: [
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: -100, lif: ['hjarta'], m: 'Hægari og jafnari taktur', an: { h: 'Of hraður taktur frá gáttum', x: 'Þegar boðin koma þétt frá gáttunum ná sleglarnir ekki að fyllast af blóði á milli slaga.', b: 'GG 830; Gu 152' }, med: { h: 'Færri boð komast niður', x: 'Í rannsókn á 20 manns með gáttatif eða gáttaflökt fór hraðinn úr 146 í 114 slög á mínútu með lyfi í æð, en úr 145 í 132 á lyfleysu.', r: ['veratif'] } },
    { id: 'aedar', n: 'Slagæðar', p: [-0.35, 4.75, 0.1], hl: -90, sv: 'aedar', d: 11, m: 'Þrýstingurinn lækkar', an: { h: 'Hár blóðþrýstingur', x: 'Hann reynir á æðaveggina og hjartað, oftast án þess að fólk finni fyrir því.', b: 'Ro 332, 333' }, med: { h: 'Álíka og af öðrum lyfjum', x: 'Í rannsókn á 22.576 manns með háþrýsting og kransæðasjúkdóm fór álíka mörgum með verapamíli og með atenólóli á tveimur árum.', r: ['verainvest'] } },
    { id: 'kransaed', n: 'Kransæðar', p: [0.1, 4.05, 0.85], hl: 90, sv: 'blettur', blettur: 0.5, d: 9, m: 'Minni þörf fyrir súrefni', an: { h: 'Hjartaöng', x: 'Þrengsli eða krampi í kransæð gera það að verkum að hjartavöðvinn fær of lítið súrefni við áreynslu.', b: 'RD 279; GG 760' }, med: { h: 'Hjartað vinnur minna', x: 'Hægari taktur, minni kraftur og lægri þrýstingur gera það að verkum að hjartavöðvinn þarf minna súrefni. Kransæðarnar víkka líka.', b: 'GG 760' } },
    { id: 'hofud', n: 'Höfuð', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Notað við klasahöfuðverk', an: { h: 'Köstin koma í hrinum', x: 'Klasahöfuðverkur kemur í köstum sem endurtaka sig dag eftir dag um tíma.', b: 'RD 223' }, med: { h: 'Færri köst', x: 'Í lítilli rannsókn á 30 manns fækkaði köstunum marktækt á tveimur vikum með lyfinu. Ekki er vitað hvers vegna það verkar þarna.', r: ['veraklasi'] } },
    { id: 'tharmar', n: 'Þarmar', p: KVID, hl: -90, lif: ['ristill'], m: 'Hægari hreyfing', an: { h: 'Bylgjur flytja innihaldið', x: 'Slétti vöðvinn í þarmaveggnum dregst saman í bylgjum og ýtir innihaldinu áfram.', b: '794' }, med: { h: 'Harðlífi er algengt', x: 'Veikari bylgjur þýða að innihaldið stendur lengur við og meira vatn fer úr því í blóðið.', b: 'GG 831, 1339; RD 288' } },
  ],
  auka: [
    { id: 'hardlifi', n: 'Harðlífi', p: KVID, tala: 'Algengast af öllu', h: 'Þarmarnir verða latir', x: 'Þetta er algengasta ástæðan fyrir því að fólk hættir á lyfinu. Önnur kalsíumgangalyf valda þessu mun sjaldnar.', b: 'GG 831; RD 288' },
    { id: 'hagur', n: 'Of hægur hjartsláttur', p: HJ, alv: true, tala: '36% fengu hægan púls', hopur: '108 manns með klasahöfuðverk á stórum skömmtum sem fóru í hjartalínurit. Þetta eru miklu stærri skammtar en notaðir eru við hjartanu.', rh: ['verahjartalinu'], h: 'Hnúturinn tefur boðið of mikið', x: 'Hjá 19 af hverjum 100 sást truflun á leiðninni og einn þurfti gangráð. Hættan er mest með betablokka samtímis.', b: 'GG 831', r: ['verahjartalinu'] },
    { id: 'blodthr', n: 'Of lágur blóðþrýstingur', p: HOFUD, alv: true, tala: 'Helst í æð', h: 'Svimi þegar staðið er upp', x: 'Þetta er helsta hættan þegar lyfið er gefið hratt í æð. Með töflum er það mun sjaldgæfara.', b: 'GG 831' },
    { id: 'hjartabilun', n: 'Hjartabilun versnar', p: HJ, alv: true, tala: 'Hjá þeim sem hafa hana fyrir', h: 'Minni kraftur í samdrætti', x: 'Lyfið dregur úr krafti hjartavöðvans. Hjá fólki með veika vinstri slegil getur það gert bilunina verri.', b: 'GG 758, 759' },
    { id: 'digoxin', n: 'Önnur lyf safnast fyrir', p: [-0.6, 2.5, 0.8], alv: true, tala: 'Með dígoxíni', h: 'Dælan sem hendir lyfjum út stöðvast', x: 'Verapamíl hindrar P-glýkóprótein og ensím í lifur. Dígoxín og fleiri lyf hverfa þá hægar úr líkamanum og magn þeirra getur orðið of mikið.', b: 'GG 759; RD 131, 282' },
    { id: 'okklar', n: 'Bjúgur á ökklum', p: [0.75, -7.6, 0.3], tala: 'Sjaldnar en af amlódipíni', h: 'Vökvi síast út í vefinn', x: 'Þetta gerist af því að æðarnar fyrir framan háræðarnar víkka. Verapamíl víkkar þær minna en amlódipín og veldur þessu því sjaldnar.', b: 'GG 759; RD 288' },
    { id: 'magi', n: 'Brjóstsviði', p: MAGI, tala: 'Stundum', h: 'Hringvöðvinn neðst í vélinda slaknar', x: 'Þá á magasýra auðveldara með að leita upp í vélindað.', b: 'GG 759' },
  ],
  spurn: [
    { q: 'Hvar sest verapamíl í kalsíumgöngin?', o: ['Í miðja leiðina sem jónirnar fara', 'Utan á himnuna', 'Á DNA í kjarnanum', 'Á viðtaka inni í frumunni'], x: 'Það lokar leiðinni beint, eins og tappi.', r: ['verabygg'] },
    { q: 'Hvers vegna stöðvar verapamíl hraðtakt frá gáttum?', o: ['AV-hnúturinn leiðir boðið með kalsíum', 'Það hægir á sínushnútnum einum', 'Það lengir QT-bilið', 'Það eykur kraft hjartans'], x: 'Þegar kalsíumgöngin lokast kemst boðið ekki í gegn.', b: 'GG 830; RD 281' },
    { q: 'Hvers vegna verkar sami skammtur sterkar í æð en sem tafla?', o: ['Lifrin tekur mest af virkari spegilmyndinni úr töflunni', 'Taflan frásogast illa', 'Lyfið brotnar niður í maga', 'Nýrun skila töflunni út'], x: 'Spegilmyndirnar tvær fara ólíkar leiðir um lifrina.', r: ['verafyrsta'] },
    { q: 'Hver er algengasta aukaverkun verapamíls?', o: ['Harðlífi', 'Hósti', 'Útbrot', 'Blóðnasir'], x: 'Slétti vöðvinn í þörmunum þarf líka kalsíum.', b: 'GG 831; RD 288' },
    { q: 'Hvaða lyf getur safnast fyrir ef verapamíl er tekið með því?', o: ['Dígoxín', 'Parasetamól', 'Insúlín', 'A-vítamín'], x: 'Verapamíl hindrar dæluna sem skilar dígoxíni út.', b: 'GG 759; RD 131' },
  ],
}
