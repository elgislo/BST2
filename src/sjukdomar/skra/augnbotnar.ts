import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e09468', 'Ljósnemar'], ['#7c4e30', 'Litarþekja'], ['#e8c860', 'Útfelling'], ['#c83c3c', 'Æðar'], ['#6ee08a', 'VEGF']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const augnbotnar: Sjukdomur = {
  id: 'augnbotnar', n: 'Hrörnun í augnbotnum', flokkur: 'heili', lina: 'Miðja sjónarinnar dofnar', litur: '#e8b45a', leit: 'amd macular degeneration makúla guli bletturinn drusen sjón blinda aldursbundin augnbotnahrörnun vegf vot þurr',
  hvar: {
    h: 'Í gula blettinum', x: 'Lítill blettur aftast í auganu sem sér um skörpustu sjónina. Um 9 af hverjum 100 á aldrinum 45–85 ára eru með einhverja hrörnun þar. Smelltu á stað.', b: '289, 291', r: ['amd_fle'],
    stadir: [
      { id: 'auga', n: 'Guli bletturinn', p: [0.25, 6.65, 0.85], hl: 90, lif: ['augu'], d: 7, m: 'Miðjan skemmist', an: { h: 'Þéttar keilur', x: 'Í miðju blettsins eru keilurnar þéttastar. Þess vegna horfum við beint á það sem við viljum sjá vel.', b: '289' }, med: { h: 'Ljósnemar deyja í miðjunni', x: 'Miðja myndarinnar hverfur en það sem er til hliðar sést áfram.', b: '292', r: ['amd_fle'] } },
      { id: 'heili', n: 'Sjónbörkur', p: [0.05, 7.15, -0.7], hl: -90, lif: ['heili'], d: 9, m: 'Eyða í miðri mynd', med: { h: 'Fær engin boð úr miðjunni', x: 'Sjónbörkurinn virkar en vantar boð frá ljósnemunum sem dóu.', b: '292' } },
    ],
  },
  bilun: {
    sena: 'Guliblettur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Ljósnemar á sterkum grunni', x: 'Litarþekjan er dökka lagið undir ljósnemunum. Súrefnið kemur að mestu úr æðahimnunni þar fyrir neðan.', b: 'Gu 609, 611' },
    sjuk: { h: 'Nýjar æðar leka', x: 'Þær brjótast upp úr æðahimnunni. Vökvi og blóð lyfta ljósnemunum og beinar línur sýnast bognar.', b: 'Ro 67', r: ['amd_fle'] },
  },
  framvinda: {
    sena: 'Guliblettur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Hreint undir ljósnemunum', x: 'Litarþekjan nærir ljósnemana og heldur þeim við.', b: 'Gu 609, 612' },
      { n: 'Byrjun', h: 'Úrgangur safnast fyrir', x: 'Fita og prótein setjast undir litarþekjuna. Flestir finna ekkert á þessu stigi.', r: ['amd_fle'] },
      { n: 'Miðstig', h: 'Útfellingarnar stækka', x: 'Það verður erfiðara að sjá í lítilli birtu. Hættan á síðari stigum eykst.', r: ['amd_fle'] },
      { n: 'Þurr rýrnun', h: 'Annað af tveimur síðari stigum', x: 'Litarþekjan og ljósnemarnir deyja hægt á afmörkuðu svæði. Eyða kemur í miðja myndina.', b: '292', r: ['amd_fle'] },
      { n: 'Vot hrörnun', h: 'Hitt síðara stigið', x: 'Um tíundi hluti þeirra sem eru með þurra hrörnun fær vota. Boðefnið VEGF lætur þá nýjar og lekar æðar vaxa.', b: '292; Ro 67', r: ['amd_fle'] },
    ],
    smatt: 'Þurr hrörnun er miklu algengari en vot. Líkurnar aukast með aldri, reykingum og ættarsögu.',
  },
  einkenni: [
    { id: 'linur', n: 'Bognar línur', p: [0.25, 6.65, 0.85], x: 'Dyrakarmar og textalínur sýnast bylgjóttar.', kedja: ['Ljósnemarnir sitja ójafnt.', 'Vökvi eða útfellingar lyfta þeim.', 'Undirlagið í gula blettinum er skemmt.'], r: ['amd_fle'] },
    { id: 'eyda', n: 'Dökkur blettur í miðju', p: [0.4, 7.2, 0.4], x: 'Andlitið sem horft er á hverfur en herbergið í kring sést.', kedja: ['Engin boð berast úr miðjunni.', 'Ljósnemarnir þar eru dánir.', 'Litarþekjan undir þeim er farin.'], b: '292', r: ['amd_fle'] },
    { id: 'rokkur', n: 'Erfitt að sjá í rökkri', p: [0.25, 6.65, 0.85], x: 'Oft með því fyrsta sem fólk tekur eftir.', kedja: ['Ljósnemarnir vinna verr í lítilli birtu.', 'Litarþekjan undir þeim er veik.', 'Útfellingar liggja á milli hennar og blóðsins.'], r: ['amd_fle'] },
  ],
  maeling: {
    h: 'Hvernig finnst þetta?', x: 'Augnlæknir skoðar augnbotninn gegnum víkkað ljósop. Annað augað getur falið að hitt sé að versna.', r: ['amd_fle'],
    lidir: [
      { id: 'botn', n: 'Augnbotninn', heil: 'Jafn litur í gula blettinum.', x: 'Gulir blettir undir sjónhimnunni. Seinna sjást ljósar eyður eða blóð.', r: ['amd_fle'], s: 0.7 },
      { id: 'oct', n: 'Sneiðmynd með ljósi', heil: 'Slétt lög og engar glufur.', x: 'Sýnir útfellingar og vökva í þversniði, líkt og líkanið hér. Kallast OCT.', r: ['amd_fle'], s: 1 },
      { id: 'sjon', n: 'Sjónpróf', heil: 'Smáir stafir sjást með báðum augum.', x: 'Hvort auga er prófað fyrir sig. Prófið eitt og sér missir af mörgum með vota hrörnun.', r: ['amd_fle'], s: 0.4 },
    ],
  },
  kedja: ['Úrgangur sest undir litarþekjuna', 'Litarþekjan og ljósnemarnir veikjast', 'Nýjar æðar vaxa upp og leka', 'Miðja sjónarinnar skemmist'],
  lyf: [],
  inngrip: [
    { id: 'vegf', n: 'Mótefni gegn VEGF', hlekkur: 2, an: 4, med: 5, h: 'Boðið um nýjar æðar er stöðvað', x: 'Ranibizumab og aflibercept grípa VEGF áður en það nær til æðanna. Lyfinu er sprautað inn í augað. Lekinn minnkar og sjónin helst oft eða batnar. Þetta á aðeins við um vota hrörnun.', b: 'RD 728', r: ['amd_fle'] },
  ],
  spurn: [
    { q: 'Hvaða hluti sjónarinnar skemmist?', o: ['Miðjan', 'Jaðarinn', 'Aðeins litirnir', 'Aðeins sjónin í öðru auganu'], x: 'Hrörnunin er í gula blettinum og hann sér um miðju myndarinnar.', b: '289, 292' },
    { q: 'Hvar setjast útfellingarnar?', o: ['Undir litarþekjuna', 'Framan á glæruna', 'Inn í augasteininn', 'Í sjóntaugina'], x: 'Þær liggja á milli litarþekjunnar og æðahimnunnar.', r: ['amd_fle'] },
    { q: 'Hvað einkennir vota hrörnun?', o: ['Nýjar æðar sem leka', 'Of mikið táravatn', 'Hár þrýstingur í auganu', 'Ský í augasteininum'], x: 'VEGF ýtir undir vöxt þeirra. Hár þrýstingur á við um gláku.', b: 'Ro 67; 291', r: ['amd_fle'] },
    { q: 'Hvað gera mótefni gegn VEGF?', o: ['Draga úr leka og vexti nýrra æða', 'Leysa upp útfellingarnar', 'Búa til nýja ljósnema', 'Víkka ljósopið'], x: 'Ljósnemar sem eru dánir koma ekki aftur.', b: 'RD 728', r: ['amd_fle'] },
  ],
  visb: ['Dyrakarmurinn sýnist bylgjóttur.', 'Það er erfitt að lesa en auðvelt að ganga um herbergið.', 'Andlitið sem horft er á er óskýrt.', 'Gulir blettir sjást í augnbotninum.'],
}
