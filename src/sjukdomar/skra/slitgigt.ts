import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#64a8c8', 'Brjósk'], ['#e4dcc0', 'Bein'], ['#bfe8ff', 'Vatn í brjóski'], ['#a83a4a', 'Blaðra í beini'], ['#d99a8c', 'Liðhimna']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [1.2, 0.8, 14], a: [0.4, 0, 0] }
export const slitgigt: Sjukdomur = {
  id: 'slitgigt', n: 'Slitgigt', flokkur: 'gigt', lina: 'Brjóskið eyðist af beinendunum', litur: '#64a8c8', leit: 'osteoarthritis liðagigt brjósk hné mjöðm slit',
  hvar: {
    h: 'Algengasti liðsjúkdómurinn', x: 'Brjósk í fáum liðum eyðist smám saman, oftast með aldri. Smelltu á stað.', b: 'Ro 782, 783; 170',
    stadir: [
      { id: 'hne', n: 'Hné', p: [0.82, -4.5, 0.2], hl: 80, sv: 'blettur', d: 10, m: 'Brjóskið þynnist', an: { h: 'Hált og fjaðrandi', x: 'Brjóskið er hált og dreifir álaginu yfir beinið.', b: 'Ro 783' }, med: { h: 'Beinin nálgast', x: 'Brjóskið trosnar og hverfur á köflum. Hné eru meðal þeirra liða sem slitna oftast.', b: 'Ro 782, 783' } },
      { id: 'mjodm', n: 'Mjöðm', p: [-0.95, -0.5, 0.2], hl: -80, sv: 'blettur', d: 10, m: 'Minni hreyfing', an: { h: 'Ber þungann', x: 'Kúlan á lærleggnum snýst í skál mjaðmagrindar.', b: '166' }, med: { h: 'Stirð og aum', x: 'Verkur kemur við álag og liðurinn hreyfist minna.', b: 'Ro 783' } },
      { id: 'fingur', n: 'Fingur', p: [2.88, -1.35, 0.45], hl: 80, sv: 'blettur', d: 9, m: 'Hnútar á fingrum', med: { h: 'Beinnabbar við ystu liðina', x: 'Þeir finnast sem harðir hnútar og eru dæmigerðir fyrir konur.', b: 'Ro 783' } },
      { id: 'hryggur', n: 'Hryggur', p: [0, 1.2, -0.2], hl: -100, sv: 'blettur', d: 10, m: 'Klemmdar taugar', med: { h: 'Beinnabbar þrengja að', x: 'Þeir geta þrýst á taugarætur þar sem þær fara út úr hryggnum. Þá leiðir verk út í útlim.', b: 'Ro 783' } },
    ],
  },
  bilun: {
    sena: 'Slit', horn: HORN, lykill: LYKILL,
    heil: { h: 'Brjóskið gefur eftir', x: 'Það er fullt af vatni sem trefjar halda föstu. Brjóskfrumurnar endurnýja efnið jafnóðum.', b: 'Ro 783' },
    sjuk: { h: 'Niðurbrotið hefur betur', x: 'Brjóskfrumurnar reyna að gera við en hafa ekki undan. Yfirborðið trosnar og beinið verður bert.', b: 'Ro 782, 783' },
  },
  framvinda: {
    sena: 'Slit', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Slétt yfirborð', x: 'Liðvökvi og brjósk láta beinin renna næstum án núnings.', b: 'Ro 783' },
      { n: 'Byrjun', h: 'Brjóskið mýkist', x: 'Meira vatn og færri sykurprótein eru í því. Þá verður það ekki eins fjaðrandi.', b: 'Ro 783' },
      { n: 'Trosnun', h: 'Sprungur myndast', x: 'Yfirborðið rifnar og þynnist. Litlir bitar losna út í liðinn.', b: 'Ro 782, 783' },
      { n: 'Bert bein', h: 'Bein við bein', x: 'Beinið undir þéttist og slípast eins og fílabein. Liðvökvi þrýstist inn um sprungur og myndar blöðrur.', b: 'Ro 782, 783' },
      { n: 'Langt gengið', h: 'Beinnabbar á jöðrunum', x: 'Liðurinn aflagast og hreyfist minna. Hann grær þó ekki fastur eins og getur gerst í liðagigt.', b: 'Ro 783' },
    ],
    smatt: 'Liðurinn er einfaldaður. Sjúkdómurinn stendur oft í stað árum saman. Aldur, álag, erfðir, offita og gamlir áverkar hafa áhrif.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur við álag', p: [0.82, -4.5, 0.2], x: 'Djúpur verkur sem versnar þegar liðurinn er notaður.', kedja: ['Álagið lendir á beininu.', 'Brjóskið er orðið þunnt eða horfið.', 'Niðurbrot brjósks var hraðara en viðgerðin.'], b: 'Ro 782, 783' },
    { id: 'marr', n: 'Marr í liðnum', p: [-0.82, -4.5, 0.2], x: 'Það finnst eða heyrist þegar liðurinn hreyfist.', kedja: ['Ójafnir fletir nuddast saman.', 'Yfirborð brjósksins er trosnað.'], b: 'Ro 782, 783' },
    { id: 'stif', n: 'Stirðleiki', p: [-0.95, -0.5, 0.2], x: 'Liðurinn er stirður á morgnana og nær ekki fullri hreyfingu.', kedja: ['Beinnabbar taka pláss á jöðrunum.', 'Beinið bregst við breyttu álagi.', 'Brjóskið dreifir álaginu ekki lengur.'], b: 'Ro 783' },
    { id: 'leidni', n: 'Verkur út í fót', p: [0.9, -3, 0.4], x: 'Getur komið ef hryggurinn er slitinn.', kedja: ['Taugarót er klemmd.', 'Beinnabbi þrengir gatið sem taugin fer um.', 'Liðir í hryggnum hafa slitnað.'], b: 'Ro 783' },
  ],
  maeling: {
    h: 'Hvað breytist í liðnum?', x: 'Fjögur atriði greina slitinn lið frá heilum.', b: 'Ro 783',
    lidir: [
      { id: 'bil', n: 'Bilið', heil: 'Þykkt brjósk heldur beinunum í sundur.', x: 'Brjóskið er þunnt og beinin liggja nær hvort öðru.', b: 'Ro 782, 783', s: 0.5 },
      { id: 'blodrur', n: 'Beinið undir', heil: 'Þunn beinplata og frauðbein.', x: 'Beinið er þéttara og í því eru litlar blöðrur.', b: 'Ro 782, 783', s: 0.75 },
      { id: 'nabbar', n: 'Beinnabbar', heil: 'Jaðrarnir eru sléttir.', x: 'Nabbar vaxa út frá jöðrum liðflatanna.', b: 'Ro 783', s: 1 },
      { id: 'ligagigt', n: 'Er þetta liðagigt?', heil: 'Engin bólga er í liðhimnunni.', x: 'Í liðagigt ræðst ónæmiskerfið á liðhimnuna og byrjar oft í litlum liðum. Slitgigt byrjar í brjóskinu og oft í stærri liðum.', b: '170; Ro 783', s: 1 },
    ],
  },
  kedja: ['Aldur og álag reyna á brjóskið', 'Niðurbrot verður hraðara en viðgerð', 'Beinið verður bert', 'Boðefni auka verkinn'],
  lyf: [{ id: 'ibufen', skref: 'Verkurinn', hlekkur: 3 }, { id: 'selekoxib', skref: 'Bólgan', hlekkur: 3 }],
  spurn: [
    { q: 'Hvar byrjar slitgigt?', o: ['Í brjóskinu', 'Í liðhimnunni', 'Í vöðvunum', 'Í beinmergnum'], x: 'Breytingar í beininu undir koma líklega á eftir.', b: 'Ro 782' },
    { q: 'Hvað verður um vatn og sykurprótein í brjóski í byrjun?', o: ['Vatn eykst og sykurprótein minnka', 'Bæði hverfa alveg', 'Vatn minnkar og sykurprótein aukast', 'Ekkert breytist'], x: 'Sykurpróteinin gera brjóskið fjaðrandi.', b: 'Ro 783' },
    { q: 'Hvað er beinnabbi?', o: ['Beinvöxtur á jaðri liðflatar', 'Kristall úr þvagsýru', 'Laus brjóskbiti', 'Bólgin liðhimna'], x: 'Nabbar geta þrengt að taugarótum í hryggnum.', b: 'Ro 783' },
    { q: 'Hvernig greinist slitgigt frá liðagigt?', o: ['Liðurinn grær ekki fastur', 'Hún leggst bara á börn', 'Hún er alltaf í öllum liðum', 'Hún hverfur á viku'], x: 'Í liðagigt getur örvefur eða bein læst liðnum.', b: 'Ro 783' },
  ],
  visb: ['Rúmlega sextug manneskja er stirð þegar hún stendur upp.', 'Hnéð verkjar eftir göngu en skánar í hvíld.', 'Það marrar í hnénu.', 'Brjóskið er horfið á kafla og beinnabbar eru á jöðrunum.'],
}
