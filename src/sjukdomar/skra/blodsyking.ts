import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#4cb878', 'Baktería'], ['#ffcc40', 'Bólguboðefni'], ['#8a6ac8', 'Daufkyrningur'], ['#f0b850', 'Vökvi sem lekur'], ['#e8d49c', 'Blóðflaga']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const blodsyking: Sjukdomur = {
  id: 'blodsyking', n: 'Blóðsýking', flokkur: 'syking', iBlodi: true, lina: 'Varnirnar skemma líkamann sem þær eiga að verja', litur: '#c8303c', leit: 'sepsis sýklasótt blóðeitrun septic shock sýklasóttarlost lost bakteríur í blóði líffærabilun gjörgæsla noradrenalín',
  hvar: {
    h: 'Byrjar á einum stað en nær til alls líkamans', x: 'Lífshættulegt ástand. Svar líkamans við sýkingu fer úr böndunum og líffæri bila. Smelltu á stað.', r: ['syk_skil'],
    stadir: [
      { id: 'lungu', n: 'Lungu', p: [-0.95, 4.45, 0.45], hl: -90, lif: ['lungu'], m: 'Hröð öndun', an: { h: 'Þunnur veggur milli lofts og blóðs', x: 'Súrefni flæðir greiðlega í gegn.', b: '457' }, med: { h: 'Lungnablöðrur fyllast af vökva', x: 'Æðarnar leka. Lungnabólga getur líka verið upphafið.', b: 'Ro 96', r: ['syk_yfir'] } },
      { id: 'heili', n: 'Heili', p: [0.4, 7.2, 0.4], hl: 90, lif: ['heili'], m: 'Rugl og sljóleiki', med: { h: 'Fær of lítið blóð', x: 'Breytt meðvitund er eitt af fyrstu merkjunum um að líffæri séu að bila.', b: 'Ro 97', r: ['syk_skil'] } },
      { id: 'hjarta', n: 'Hjarta', p: [0.2, 3.95, 0.8], hl: 90, lif: ['hjarta'], m: 'Slær hratt', med: { h: 'Reynir að halda uppi þrýstingi', x: 'Æðarnar eru víðar og blóðið nýtist illa. Boðefni bólgunnar draga auk þess úr krafti hjartans.', b: 'Ro 96' } },
      { id: 'nyru', n: 'Nýru', p: [0.75, 1.8, 0.1], hl: 90, lif: ['nyru'], d: 9, m: 'Lítið þvag', med: { h: 'Þvag minnkar', x: 'Nýrun þola illa lágan blóðþrýsting. Örtappar geta líka lokað æðum í þeim.', b: 'Ro 97' } },
    ],
  },
  bilun: {
    sena: 'Streymid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Æðin heldur vökvanum inni', x: 'Loðið lag úr sykrum og próteinum, glycocalyx, klæðir hana að innan. Strikið á mælinum er við 65 mmHg.', r: ['syk_yfir'] },
    sjuk: { h: 'Æðin víkkar, lekur og stíflast', x: 'Bólguboðefni losa um tengslin milli frumnanna. Líffærin fá þá minna blóð.', b: 'Ro 95–96' },
  },
  framvinda: {
    sena: 'Streymid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Þéttur veggur og góður þrýstingur', x: 'Blóðið streymir jafnt til líffæranna.', b: '372' },
      { n: 'Sýking', h: 'Sýklar komast í blóðið', x: 'Hún getur byrjað í lungum, kvið, húð eða þvagfærum. Bakteríur finnast þó ekki alltaf í blóðinu.', b: 'Gu 280', r: ['syk_yfir'] },
      { n: 'Svarið', h: 'Boðefni flæða um allt', x: 'TNF-α ver líkamann þegar það losnar á einum stað. Þegar það flæðir um allt víkka æðar og leka.', b: 'Ja 118–119' },
      { n: 'Líffærabilun', h: 'Leki og örtappar', x: 'Storkuprótein og flögur eyðast í tappana. Þá getur fólk bæði fengið tappa og blætt.', b: 'Ro 95–96' },
      { n: 'Lost', h: 'Þrýstingurinn fellur', x: 'Vefirnir fá ekki nóg súrefni og mynda mjólkursýru. Meira en 40 af hverjum 100 deyja á þessu stigi.', b: 'Ro 97', r: ['syk_skil'] },
    ],
    smatt: 'Rugl, hröð öndun og mikil veikindi með sýkingu eru bráðatilfelli. Þá þarf að hringja í 112.',
  },
  einkenni: [
    { id: 'ondun', n: 'Hröð öndun', p: [0.05, 4.6, 0.6], x: '22 andardrættir á mínútu eða fleiri eru viðvörun.', kedja: ['Líkaminn losar sig við sýru.', 'Mjólkursýra safnast upp.', 'Vefir fá of lítið súrefni.', 'Æðarnar eru víðar og leka.'], b: 'Ro 97', r: ['syk_skil'] },
    { id: 'rugl', n: 'Rugl', p: [0.4, 7.2, 0.4], x: 'Fólk verður sljótt, ringlað eða ólíkt sjálfu sér.', kedja: ['Heilinn fær of lítið blóð.', 'Blóðþrýstingurinn er lágur.', 'Æðarnar slakna.'], b: 'Ro 97', r: ['syk_skil'] },
    { id: 'hud', n: 'Heit og rjóð húð', p: [-1.75, 4.3, 0.2], x: 'Í flestum öðrum gerðum losts er húðin köld og þvöl.', kedja: ['Meira blóð fer um húðina.', 'Æðarnar víkka.', 'NO og önnur boðefni losna.'], b: 'Ro 96–97; RD 264' },
    { id: 'blaeding', n: 'Punktblæðingar', p: [1.05, -5.5, 0.3], x: 'Litlir rauðir blettir í húðinni.', kedja: ['Blóðflögurnar klárast.', 'Þær festast í örtöppum.', 'Æðaþelið er skaddað.'], b: 'Ro 78, 96; Gu 280' },
  ],
  maeling: {
    h: 'Hvað er mælt?', x: 'Ekkert eitt próf sker úr. Læknar meta hvort líffæri séu að bila hjá manneskju með sýkingu.', r: ['syk_skil'],
    lidir: [
      { id: 'raektun', n: 'Blóðræktun', heil: 'Ekkert vex.', x: 'Hún getur sýnt hvaða sýkill er á ferð. Oft vex samt ekkert þótt fólk sé með blóðsýkingu.', r: ['syk_yfir'], s: 0.25 },
      { id: 'laktat', n: 'Mjólkursýra í blóði', heil: 'Innan við 2 mmól/l.', x: 'Hún hækkar þegar frumur vinna orku án súrefnis.', b: 'Ro 97', r: ['syk_skil'], s: 0.75 },
      { id: 'thr', n: 'Blóðþrýstingur', heil: 'Meðalþrýstingur vel yfir 65 mmHg.', x: 'Þurfi lyf til að halda honum í 65 mmHg og mjólkursýra er há er það kallað lost.', r: ['syk_skil'], s: 1 },
      { id: 'flogur', n: 'Blóðflögur', heil: '150.000 til 400.000 í míkrólítra.', x: 'Þeim fækkar þegar þær festast í örtöppum um allan líkamann.', b: '341; Ro 96', s: 0.75 },
    ],
  },
  kedja: ['Sýking fer úr böndunum', 'Bólguboðefni flæða um allt', 'Æðar víkka og leka', 'Líffæri fá of lítið blóð'],
  lyf: [],
  inngrip: [
    { id: 'syklalyf', n: 'Sýklalyf í æð', hlekkur: 0, an: 3, med: 5, h: 'Hver klukkustund skiptir máli', x: 'Í stórri rannsókn jukust líkur á dauða um 4% með hverri klukkustund sem leið þar til sýklalyf voru gefin.', r: ['syk_timi', 'syk_leid'] },
    { id: 'vokvi', n: 'Vökvi í æð', hlekkur: 2, an: 4, med: 6, h: 'Fyllir á víðar æðar', x: 'Saltlausn eykur blóðrúmmálið svo hjartað hafi eitthvað að dæla. Hluti hennar lekur út í vefina.', b: 'Ro 96', r: ['syk_leid'] },
    { id: 'noradrenalin', n: 'Noradrenalín', hlekkur: 2, an: 4, med: 6, h: 'Vöðvinn í æðaveggnum spennist', x: 'Það sest á alfa-viðtaka á sléttum vöðvum. Æðin þrengist og þrýstingurinn hækkar.', b: 'RD 204', r: ['syk_leid'] },
  ],
  spurn: [
    { q: 'Hvað veldur mestum skaða í blóðsýkingu?', o: ['Svar líkamans við sýkingunni', 'Bakteríurnar éta líffærin', 'Of mikið af rauðum blóðkornum', 'Of hár blóðþrýstingur'], x: 'Bólguboðefni um allan líkamann víkka æðar, valda leka og setja storknun í gang.', b: 'Ro 95–96', r: ['syk_skil'] },
    { q: 'Hvers vegna fellur blóðþrýstingurinn?', o: ['Æðar víkka og leka', 'Hjartað stækkar', 'Nýrun mynda of mikið þvag', 'Blóðið þykknar'], x: 'Sama blóð þarf að fylla stærra rými og hluti vökvans fer út í vefina.', b: 'Ro 95–96' },
    { q: 'Hvernig getur sama manneskja bæði fengið tappa og blætt?', o: ['Storkuprótein og flögur klárast í töppunum', 'Hún er með tvenns konar blóð', 'Lifrin býr til of margar flögur', 'Æðarnar eru of þröngar'], x: 'Þegar efnin eru uppurin stöðvast blæðing ekki lengur.', b: 'Ro 96' },
    { q: 'Hvað segir há mjólkursýra?', o: ['Vefir fá of lítið súrefni', 'Of mikil mjólk í fæðunni', 'Sýkingin er af völdum veiru', 'Nýrun starfa of hratt'], x: 'Frumurnar vinna þá orku án súrefnis.', b: 'Ro 97' },
  ],
  visb: ['Hún er skyndilega orðin ringluð.', 'Hún andar hratt og hjartað slær ört.', 'Í síðustu viku fékk hún þvagfærasýkingu.', 'Blóðþrýstingurinn er lágur og mjólkursýran há.'],
}
