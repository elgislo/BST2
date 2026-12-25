import type { Sjukdomur } from '../gerd'

export const hjartabilun: Sjukdomur = {
  id: 'hjartabilun', n: 'Hjartabilun', flokkur: 'hjarta', lina: 'Dælan hefur ekki undan', litur: '#6fc8ff', leit: 'heart failure bjúgur mæði', iBlodi: true,
  hvar: {
    h: 'Of lítið fram, of mikið eftir', x: 'Hjartað dælir ekki nógu miklu blóði til líkamans og blóðið safnast fyrir á bak við það. Smelltu á stað.', b: 'Ro 366; Gu 255',
    stadir: [
      { id: 'hjarta', n: 'Hjarta', p: [0.3, 3.65, 0.75], hl: 100, lif: ['hjarta'], m: 'Dælir of litlu', an: { h: 'Um 5 lítrar á mínútu', x: 'Hvor slegill dælir um 70 ml í slagi og hjartað slær um 75 slög á mínútu í hvíld.', b: '362' }, med: { h: 'Kraftlítill eða stífur slegill', x: 'Annaðhvort dregst slegillinn illa saman eða hann slaknar illa og fyllist ekki.', b: 'Ro 366' } },
      { id: 'lungu', n: 'Lungu', p: [-0.95, 3.95, 0.45], hl: -80, lif: ['lungu'], m: 'Vökvi í lungum', an: { h: 'Þurrar lungnablöðrur', x: 'Blóðið fer viðstöðulaust frá lungunum til vinstri hluta hjartans.', b: '403' }, med: { h: 'Vinstri hliðin bilar', x: 'Blóð safnast fyrir í lungunum, þrýstingur í háræðunum hækkar og vökvi síast út í blöðrurnar.', b: 'Ro 367; Gu 259' } },
      { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 80, lif: ['nyru'], m: 'Halda í salt og vatn', an: { h: 'Losa umframvökva', x: 'Nýrun skila út vatni og salti þegar nóg er af þeim.', b: '513' }, med: { h: 'Bregðast við eins og blóð vanti', x: 'Nýrun fá minna blóð og losa renín. Þá halda þau í salt og vatn og blóðrúmmálið eykst.', b: 'Ro 366; Gu 260' } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.7, 0.6], hl: -80, lif: ['lifur'], m: 'Þrútnar af blóði', an: { h: 'Blóðið rennur greitt til hjartans', x: 'Lifrarbláæðar flytja blóðið úr lifrinni í neðri holæð.', b: '396' }, med: { h: 'Hægri hliðin bilar', x: 'Blóðið kemst ekki áfram í hægri hluta hjartans. Lifrin stækkar og vökvi getur safnast í kviðarhol.', b: 'Ro 368' } },
      { id: 'okklar', n: 'Ökklar', p: [1.1, -7.9, 0.4], hl: 70, sv: 'blettur', d: 10, m: 'Bjúgur', an: { h: 'Jafnvægi í háræðum', x: 'Vökvinn sem síast úr háræðunum skilar sér aftur í blóð og vessa.', b: '373' }, med: { h: 'Vökvi sest neðst', x: 'Hár þrýstingur í bláæðum ýtir vökva út í vefina. Hann sest þar sem þyngdaraflið togar mest.', b: 'Ro 368; Gu 260' } },
    ],
  },
  bilun: {
    sena: 'Dela', horn: { fra: [1.4, 1, 14], a: [0.4, 0, 0] }, lykill: [['#d02a32', 'Blóð'], ['#c0453f', 'Hjartavöðvi']],
    heil: { h: 'Rúmlega helmingur fer út í hverju slagi', x: 'Slegillinn fyllist og tæmir um 60% af blóðinu. Það kallast útfallsbrot.', b: 'Gu 106' },
    sjuk: { h: 'Slegillinn tæmist illa', x: 'Vöðvinn er veikur og mikið blóð situr eftir. Slegillinn þenst út og þrýstingurinn hækkar aftur í lungun.', b: 'Ro 366; 363' },
  },
  framvinda: {
    sena: 'Dela', horn: { fra: [1.4, 1, 14], a: [0.4, 0, 0] }, lykill: [['#d02a32', 'Blóð'], ['#c0453f', 'Hjartavöðvi']],
    stig: [
      { n: 'Heilbrigt', h: 'Sterkur slegill', x: 'Hjartað tekur við blóðinu sem berst og dælir því áfram.', b: 'Gu 106' },
      { n: 'Álag', h: 'Veggurinn þykknar', x: 'Hár blóðþrýstingur eða þröng loka kallar á meiri kraft. Vöðvafrumurnar stækka en þurfa þá líka meira súrefni.', b: 'Ro 366, 367' },
      { n: 'Hjálpin', h: 'Líkaminn bætir upp', x: 'Hjartað teygist meira og slær þá fastar. Noradrenalín hraðar því og nýrun halda í vökva. Þetta dugar um tíma.', b: 'Ro 366; Gu 256' },
      { n: 'Vítahringur', h: 'Hjálpin íþyngir hjartanu', x: 'Slegillinn þenst út, veggurinn er undir meiri spennu og þarf meira súrefni. Þrengri æðar auka álagið.', b: 'Ro 366' },
      { n: 'Bilað', h: 'Dælan hefur ekki undan', x: 'Líffærin fá of lítið blóð og vökvi safnast í lungu og vefi.', b: 'Ro 366–368' },
    ],
    smatt: 'Hér er sýnd bilun þar sem slegillinn dregst illa saman. Hjá mörgum er hann í staðinn stífur og fyllist illa. Hægri hliðin bilar oftast vegna þess að sú vinstri bilaði á undan.',
  },
  einkenni: [
    { id: 'maedi', n: 'Mæði', p: [-0.95, 3.95, 0.45], x: 'Kemur oftast fyrst við áreynslu.', kedja: ['Súrefni kemst verr í blóðið.', 'Vökvi síast út í lungnavef og blöðrur.', 'Blóð safnast fyrir í háræðum lungnanna.', 'Vinstri slegill tæmist ekki nógu vel.'], b: 'Ro 367; Gu 259, 261' },
    { id: 'liggja', n: 'Mæði í láréttri stöðu', p: [0.3, 4.4, 0.7], x: 'Fólk sefur þá oft hálfsitjandi.', kedja: ['Meira blóð berst í lungun og þindin ýtist upp.', 'Blóð úr fótunum rennur auðveldlegar til hjartans þegar legið er.', 'Vinstri slegill ræður ekki við viðbótina.'], b: 'Ro 367' },
    { id: 'bjugur', n: 'Bólgnir ökklar', p: [1.1, -7.9, 0.4], x: 'Bjúgurinn er mestur neðst þar sem þyngdaraflið togar.', kedja: ['Vökvi síast úr háræðum út í vefina.', 'Þrýstingur í bláæðunum er hár.', 'Nýrun halda í salt og vatn og hægri slegill hefur ekki undan.', 'Hjartað dælir of litlu.'], b: 'Ro 368; Gu 260' },
    { id: 'hosti', n: 'Hósti', p: [0.05, 4.9, 0.4], x: 'Algengur þegar vökvi er í lungum.', kedja: ['Vökvi í loftrýminu ertir.', 'Háræðar lungnanna leka.', 'Vinstri slegill tæmist ekki nógu vel.'], b: 'Ro 367' },
  ],
  maeling: {
    h: 'Slagmagn', x: 'Það er blóðið sem fer úr vinstri slegli í einu slagi. Dragðu sleðann.', b: '362; Gu 106', heiti: 'Slagmagn', eining: 'ml í slagi', min: 20, max: 90, skref: 1, byrjun: 70, auka: (v) => `${((v * 75) / 1000).toFixed(1).replace('.', ',')} l á mínútu við 75 slög`,
    bil: [
      { til: 40, n: 'Mjög lítið', litur: '#ff6a5a', x: 'Hjartað verður að slá mun hraðar til að halda í við þarfir líkamans.', s: 1 },
      { til: 60, n: 'Minna en venjulega', litur: '#ffc45a', x: 'Líkaminn getur bætt þetta upp að hluta með hraðari púls.', s: 0.5 },
      { til: 999, n: 'Venjulegt í hvíld', litur: '#7fe0b0', x: 'Um 70 ml að meðaltali. Bilin eru sett til skýringar og eru ekki greiningarmörk.', s: 0 },
    ],
  },
  kedja: ['Hjartavöðvinn er veikur eða stífur', 'Of lítið blóð fer til líkamans', 'Noradrenalín rekur hjartað áfram', 'Renín og angíótensín halda í vökva og þrengja æðar', 'Vökvi safnast í lungu og vefi'],
  lyf: [{ id: 'lisinopril', skref: 'Lungun', hlekkur: 3 }, { id: 'metoprolol', skref: 'Hjartað', hlekkur: 2 }, { id: 'furosemid', skref: 'Lungun', hlekkur: 4 }, { id: 'digoxin', skref: 'Vöðvafruman', hlekkur: 0 }, { id: 'spironolakton', skref: 'Safnpíplan', hlekkur: 3 }],
  spurn: [
    { q: 'Hvar safnast vökvi fyrst þegar vinstri slegill bilar?', o: ['Í lungum', 'Í ökklum', 'Í lifur', 'Í heila'], x: 'Blóðið kemur frá lungunum til vinstri hliðar og safnast þar fyrir.', b: 'Ro 367; Gu 259' },
    { q: 'Hver er algengasta orsök bilunar í hægri slegli?', o: ['Bilun í vinstri slegli', 'Sykursýki', 'Blóðleysi', 'Hraður púls'], x: 'Þrýstingurinn berst aftur um lungun og yfir á hægri hliðina.', b: 'Ro 368' },
    { q: 'Hvers vegna halda nýrun í vökva við hjartabilun?', o: ['Þau fá minna blóð og losa renín', 'Þau eru stífluð', 'Þau fá of mikið súrefni', 'Þvagblaðran er full'], x: 'Nýrun bregðast við eins og blóð vanti. Vökvinn eykur svo álagið á hjartað.', b: 'Ro 366; Gu 260' },
    { q: 'Hvert er venjulegt útfallsbrot vinstri slegils?', o: ['Um 60%', 'Um 20%', 'Um 95%', 'Um 35%'], x: 'Um 70 ml fara út í slagi og 40 til 50 ml verða eftir.', b: 'Gu 106' },
  ],
  visb: ['Manneskja mæðist í stiga sem hún réð vel við áður.', 'Hún sefur hálfsitjandi því mæðin versnar þegar hún liggur.', 'Ökklarnir eru þrútnir á kvöldin.', 'Vinstri slegill er þaninn og tæmist illa.'],
}
