import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#5ab4ff', 'Boð um snertingu'], ['#ff4a3c', 'Sársaukaboð'], ['#e8c860', 'Mýelín'], ['#c83038', 'Slagæð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const threnndartaug: Sjukdomur = {
  id: 'threnndartaug', n: 'Þrenndartaugarverkur', flokkur: 'heili', lina: 'Létt snerting í andliti kveikir verk sem líkist rafstuði', litur: '#ff8a4a', leit: 'þrenndartaugarverkur vangahvot andlitsverkur trigeminal neuralgia tic douloureux rafstuð kinn carbamazepín',
  hvar: {
    h: 'Taugin sem finnur fyrir snertingu í andliti', x: 'Hún greinist í þrennt. Verkurinn er nær alltaf öðrum megin. Smelltu á stað.', b: '260', r: ['thr_yfir'],
    stadir: [
      { id: 'kinn', n: 'Kinn og efri vör', p: [-0.33, 6.2, 0.8], hl: -95, sv: 'blettur', d: 6, m: 'Miðgreinin', an: { h: 'Maxillary nerve (V2)', x: 'Hún nær yfir neðra augnlok, nef, efri vör og efri tennur.', b: '260' }, med: { h: 'Annar algengasti staðurinn', x: 'Köstin eru oftast í miðgreininni eða þeirri neðstu.', b: 'Gr 921', r: ['thr_lbl'] } },
      { id: 'kjalki', n: 'Neðri kjálki', p: [-0.3, 5.8, 0.68], hl: -95, sv: 'blettur', d: 6, m: 'Neðsta greinin', an: { h: 'Mandibular nerve (V3)', x: 'Hún nær yfir neðri tennur, tungu og húðina á kjálkanum.', b: '260' }, med: { h: 'Getur líkst tannpínu', x: 'Verkurinn getur skotist í tennur og góm.', b: 'Gr 921', r: ['thr_yfir'] } },
      { id: 'enni', n: 'Enni og auga', p: [-0.25, 7.1, 0.72], hl: -95, sv: 'blettur', d: 6, m: 'Efsta greinin', an: { h: 'Ophthalmic nerve (V1)', x: 'Hún nær yfir enni og hársvörð.', b: '260' }, med: { h: 'Sjaldnar með', x: 'Verkur sem er mest þarna getur átt sér aðra orsök.', r: ['thr_yfir'] } },
      { id: 'stofn', n: 'Heilastofn', p: [0.05, 6.3, -0.15], hl: 90, sv: 'heilastofn', d: 6, m: 'Hér þrýstir æðin', med: { h: 'Æð liggur á tauginni', x: 'Oftast er þetta slagæð sem þrýstir á taugina þar sem hún kemur að heilastofninum.', r: ['thr_yfir', 'thr_lbl'] } },
    ],
  },
  bilun: {
    sena: 'Threnndartaugin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Snerting er bara snerting', x: 'Mýelín einangrar þræðina svo boðin fara hvert sína leið til heilans.', b: '231; 260' },
    sjuk: { h: 'Boðin hlaupa á milli þráða', x: 'Æðin hefur eytt mýelíninu. Boð um snertingu kveikja á sársaukaþræðinum við hliðina.', r: ['thr_yfir'] },
  },
  framvinda: {
    sena: 'Threnndartaugin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Mýelín um hvern þráð', x: 'Taugin flytur snertingu, hita og sársauka frá andlitinu.', b: '231; 260' },
      { n: 'Æð við taugina', h: 'Slagæð leggst að tauginni', x: 'Margir hafa slíka æð án þess að finna nokkuð. Taugin er viðkvæmust rétt við heilastofninn.', r: ['thr_yfir'] },
      { n: 'Mýelín eyðist', h: 'Berir þræðir hlið við hlið', x: 'Æðin slær á taugina og mýelínið eyðist á litlum bletti. Þræðirnir verða ofurnæmir.', r: ['thr_yfir'] },
      { n: 'Köst', h: 'Eins og rafstuð í andlitið', x: 'Kast varir í brot úr sekúndu upp í tvær mínútur. Snerting, tygging eða kaldur vindur getur kveikt það.', b: 'Gu 590', r: ['thr_yfir', 'thr_lbl'] },
      { n: 'Hlé', h: 'Köstin hverfa stundum um tíma', x: 'Hjá um tveimur þriðju koma hlé sem vara í mánuði eða ár. Köstin koma svo aftur.', r: ['thr_yfir'] },
    ],
    smatt: 'Verkur báðum megin í andliti getur átt sér aðra orsök, svo sem MS eða æxli. Þess vegna er tekin mynd af heilanum.',
  },
  einkenni: [
    { id: 'stud', n: 'Rafstuð í kinn', p: [-0.33, 6.2, 0.8], x: 'Mjög sár verkur sem byrjar og endar skyndilega.', kedja: ['Sársaukaþræðir skjóta ótt og títt.', 'Boð hlaupa á milli berra þráða.', 'Mýelínið er eytt undan æðinni.'], b: 'Gu 590', r: ['thr_yfir'] },
    { id: 'kveikja', n: 'Kveikjusvæði', p: [-0.14, 6.05, 0.88], x: 'Lítill blettur við nef eða munn. Létt snerting þar setur kastið af stað.', kedja: ['Snertiþræðir kveikja á sársaukaþráðum.', 'Einangrunin á milli þeirra er farin.'], b: 'Gu 590', r: ['thr_yfir'] },
    { id: 'matur', n: 'Erfitt að borða og bursta tennur', p: [0.05, 5.92, 0.78], x: 'Fólk forðast það sem kveikir köstin.', kedja: ['Tygging og burstun snerta kveikjusvæðið.', 'Hver snerting getur kveikt kast.'], r: ['thr_yfir', 'thr_lbl'] },
    { id: 'hlid', n: 'Verkur öðrum megin', p: [-0.42, 5.85, 0.55], x: 'Hægri hliðin er heldur algengari, um 60%.', kedja: ['Verkurinn fylgir einni taug.', 'Æðin liggur á tauginni öðrum megin.'], r: ['thr_yfir'] },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Lýsingin á köstunum skiptir mestu. Mynd sýnir svo hvort eitthvað þrýstir á taugina.', r: ['thr_ean', 'thr_yfir'],
    lidir: [
      { id: 'saga', n: 'Lýsing á köstunum', heil: 'Snerting er sársaukalaus.', x: 'Stutt og sár köst öðrum megin, kveikt af léttri snertingu, eru dæmigerð.', r: ['thr_yfir'], s: 0.75 },
      { id: 'mri', n: 'Segulómun', heil: 'Taugin liggur frjáls.', x: 'Myndin sýnir hvort æð beygir taugina og hvort MS eða æxli er á ferðinni.', r: ['thr_ean', 'thr_yfir'], s: 0.5 },
    ],
  },
  kedja: ['Æð þrýstir á taugina', 'Mýelín eyðist', 'Boð hlaupa á milli þráða', 'Verkjakast'],
  lyf: [{ id: 'gabapentin', skref: 'Mænan', hlekkur: 3 }, { id: 'lamotrigin', skref: 'Skothrinan', hlekkur: 2 }],
  inngrip: [
    { id: 'carba', n: 'Carbamazepín', hlekkur: 2, an: 3, med: 5, h: 'Natríumgöngin róast', x: 'Taugin getur ekki skotið jafn ört svo kastið kviknar ekki. Flestum léttir í byrjun og um 70% til lengri tíma. Svimi og syfja eru algengar aukaverkanir.', b: 'GG 595; RD 559–560', r: ['thr_yfir', 'thr_ean'] },
    { id: 'adgerd', n: 'Æðin færð frá', hlekkur: 0, an: 3, med: 6, h: 'Lítill púði heldur æðinni frá', x: 'Skurðlæknir færir æðina af tauginni. Eftir tíu ár voru 70% verkjalaus án lyfja. Um 1% missti heyrn þeim megin.', r: ['thr_mvd', 'thr_yfir'] },
  ],
  spurn: [
    { q: 'Hvernig getur létt snerting valdið svona sárum verk?', o: ['Boð hlaupa af snertiþræði yfir á sársaukaþráð', 'Húðin er brunnin', 'Vöðvar í kinninni rifna', 'Tönnin er skemmd'], x: 'Mýelínið vantar á litlum bletti svo þræðirnir trufla hver annan.', r: ['thr_yfir'] },
    { q: 'Hvað veldur þessu oftast?', o: ['Æð sem þrýstir á taugina', 'Veirusýking í húð', 'Of hár blóðsykur', 'Bólga í kjálkalið'], x: 'Um 75% tilvika eru rakin til æðar við heilastofninn.', r: ['thr_yfir', 'thr_lbl'] },
    { q: 'Hvað er kastið langt?', o: ['Brot úr sekúndu til tveggja mínútna', 'Nokkrar klukkustundir', 'Um hálfur dagur', 'Nokkrir dagar'], x: 'Oft koma mörg köst í röð.', r: ['thr_yfir'] },
    { q: 'Hvernig dregur carbamazepín úr köstunum?', o: ['Það hægir á natríumgöngum', 'Það færir æðina', 'Það býr til mýelín', 'Það deyfir húðina'], x: 'Taugin nær þá ekki að skjóta hrinum af boðum.', b: 'RD 560' },
  ],
  visb: ['Ég kem oftast eftir fimmtugt.', 'Það getur verið erfitt að bursta tennurnar.', 'Ég er stutt en mjög sár og nær alltaf öðrum megin.', 'Æð þrýstir á taug andlitsins.'],
}
