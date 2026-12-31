import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#6fb0ff', 'Venjuleg virkni'], ['#ffb03a', 'Samstillt flog'], ['#ffc24a', 'Rit við upptökin'], ['#9fd0ff', 'Rit fjær þeim'], ['#b8a0f0', 'Rit frá hinu heilahvelinu']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.8, 0.9, 14], a: [0.45, -0.1, 0] }
export const flogaveiki: Sjukdomur = {
  id: 'flogaveiki', n: 'Flogaveiki', flokkur: 'heili', lina: 'Taugafrumur skjóta allar í takt', litur: '#ffb03a', leit: 'flog epilepsy krampi alflog störuflog heilarit eeg',
  hvar: {
    h: 'Einkennin fara eftir staðnum', x: 'Um 6 af hverjum 1.000 eru með virka flogaveiki. Tortora segir um 1%. Það sem gerist í floginu ræðst af því hvaða hluti heilans tekur þátt. Smelltu á stað.', b: '236; RD 580', r: ['fiest17'],
    stadir: [
      { id: 'hreyfi', n: 'Hreyfibörkur', p: [-0.35, 7.6, -0.1], hl: -90, lif: ['heili'], m: 'Kippir', an: { h: 'Stýrir vöðvunum', x: 'Hver líkamshluti á sinn blett í hreyfiberkinum.', b: '255' }, med: { h: 'Kippir hinum megin í líkamanum', x: 'Flogið getur byrjað í þumli eða munnviki og skriðið svo um líkamshelminginn.', b: 'Gu 726; RD 581' } },
      { id: 'gagnauga', n: 'Gagnaugablað', p: [0.6, 6.9, 0.1], hl: 90, lif: ['heili'], m: 'Undarleg upplifun', an: { h: 'Heyrn, lykt og minni', x: 'Gagnaugablaðið liggur næst dreka og möndlu.', b: '253, 254–255' }, med: { h: 'Fjarræn um stund', x: 'Fólk finnur kannski lykt sem er ekki til, smjattar eða fitlar við föt. Oft man það ekkert eftir á.', b: '236; RD 581; GG 584' } },
      { id: 'stofn', n: 'Heilastofn', p: [0, 6.5, -0.2], hl: 80, sv: 'blettur', d: 8, m: 'Meðvitund hverfur', an: { h: 'Heldur þér vakandi', x: 'Dreifin í heilastofni heldur berkinum vakandi.', b: '250' }, med: { h: 'Þegar flogið nær hingað', x: 'Ef flogið nær til dreifarinnar missir fólk meðvitund.', b: 'RD 580, 581' } },
    ],
  },
  bilun: {
    sena: 'Flogid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hver á sínum tíma', x: 'Glútamat örvar og GABA hamlar. Jafnvægið á milli þeirra sér til þess að frumurnar skjóti ekki allar í einu.', b: '234; GG 585' },
    sjuk: { h: 'Allar í takt', x: 'Örvun hefur betur en hömlun. Stór hópur frumna skýtur þétt og samtímis og dregur nágrannana með sér.', b: '236; Gu 725, 726; GG 583, 585' },
  },
  framvinda: {
    sena: 'Flogid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Venjuleg virkni', h: 'Ró í heilaritinu', x: 'Bylgjurnar eru lágar og óreglulegar því frumurnar skjóta ekki í takt.', b: '258; RD 581' },
      { n: 'Á milli floga', h: 'Næmur blettur', x: 'Stakir toppar geta sést í heilaritinu án þess að viðkomandi finni neitt. Örvef, æxli eða meðfæddum galla er stundum um að kenna.', b: 'Gu 726; GG 585' },
      { n: 'Staðflog', h: 'Hrinan byrjar', x: 'Frumur á einum stað skjóta hratt og virknin breiðist út í næsta nágrenni. Fólk getur verið með fullri meðvitund.', b: '236; Gu 726; GG 583, 584' },
      { n: 'Alflog', h: 'Báðir heilahelmingar', x: 'Vöðvarnir stífna fyrst í um eina mínútu. Svo koma taktfastir kippir sem fjara út á nokkrum mínútum.', b: 'RD 581, 582' },
      { n: 'Eftir flogið', h: 'Heilinn jafnar sig', x: 'Þreyta í frumunum og hömlun stöðva flogið. Fólk er lengi að ná áttum og sefur oft á eftir.', b: 'Gu 725, 726; RD 582' },
    ],
    smatt: 'Hér byrjar flogið á einum stað og breiðist út. Önnur flog ná strax til beggja heilahelminga, til dæmis störuflog hjá börnum. Ljósið á myndinni er látið fara hægt.',
  },
  einkenni: [
    { id: 'kippir', n: 'Taktfastir kippir', p: [2.25, 1.2, 0.3], x: 'Vöðvar stífna og kippast svo til.', kedja: ['Hreyfibörkurinn sendir öfluga boðahrinu niður í vöðvana.', 'Flogið hefur breiðst út í hreyfibörkinn.', 'Frumur skjóta samtaka því hömlun dugar ekki til.'], b: 'RD 580, 581; GG 583, 585' },
    { id: 'stara', n: 'Starir og svarar ekki', p: [0.27, 6.78, 0.85], x: 'Störuflog standa í nokkrar sekúndur og lífið heldur svo áfram eins og ekkert hafi í skorist.', kedja: ['Meðvitundin dettur út.', 'Stúkan og börkurinn sveiflast saman, um þrisvar á sekúndu.', 'Hamlandi og örvandi frumur festast í lykkju.'], b: 'Gu 726; RD 581, 582' },
    { id: 'lykt', n: 'Lykt sem enginn annar finnur', p: [0, 6.45, 1], x: 'Flog getur líka verið ljós, hljóð eða skyndilegur ótti.', kedja: ['Skynsvæði verða virk án þess að nokkuð berist frá skynfærunum.', 'Flogið er bundið við einn stað, oft í gagnaugablaði.', 'Frumurnar þar skjóta samtaka.'], b: '236; Gu 726; GG 583' },
    { id: 'threyta', n: 'Örmagna á eftir', p: [0.3, 7.25, 0.6], x: 'Ringlun, höfgi og svefn í kjölfar alflogs.', kedja: ['Virkni heilans er bæld eftir flogið.', 'Frumurnar eru þreyttar og hömlun er í hámarki.', 'Þær skutu óvenju hratt í nokkrar mínútur.'], b: 'Gu 725, 726' },
  ],
  maeling: {
    h: 'Hvernig sést flogaveiki?', x: 'Rafskaut á höfðinu nema virknina í berkinum. Mynd getur sýnt orsökina.', b: '258; RD 580, 581',
    lidir: [
      { id: 'milli', n: 'Heilarit á milli floga', heil: 'Lágar og óreglulegar bylgjur.', x: 'Hvassir toppar geta sést yfir svæðinu þar sem flogin byrja.', b: 'GG 585', s: 0.25 },
      { id: 'stad', n: 'Heilarit í staðflogi', heil: 'Línurnar þrjár eru ólíkar.', x: 'Háir, taktfastir toppar sjást aðeins þar sem flogið er.', b: 'RD 580, 581', s: 0.5 },
      { id: 'al', n: 'Heilarit í alflogi', heil: 'Engir samstilltir toppar.', x: 'Hátt útslag á öllum línum samtímis, frá báðum heilahelmingum.', b: 'Gu 725; RD 581, 582', s: 0.75 },
      { id: 'mynd', n: 'Segulómun', heil: 'Engin merki um skemmd.', x: 'Getur sýnt ör, æxli eða gamlan skaða sem flogin koma frá. Oft finnst engin orsök.', b: '236; RD 580; GG 584', s: 0.25 },
    ],
  },
  kedja: ['Hömlun með GABA nægir ekki', 'Natríumgöng opnast aftur og aftur', 'Virknin breiðist út um börkinn', 'Flogið kemur fram í líkamanum'],
  lyf: [{ id: 'diazepam', skref: 'Flogið', hlekkur: 0 }, { id: 'lamotrigin', skref: 'Skothrinan', hlekkur: 1 }],
  spurn: [
    { q: 'Hvað einkennir virkni taugafrumna í flogi?', o: ['Þær skjóta samtaka', 'Þær hætta að skjóta', 'Þær losa insúlín', 'Þær fjölga sér'], x: 'Milljónir frumna skjóta óeðlilega og í takt.', b: '236' },
    { q: 'Hvers vegna eru einkenni floga svona ólík?', o: ['Þau fara eftir svæðinu sem tekur þátt', 'Þau fara eftir blóðflokki', 'Þau fara eftir hæð', 'Þau eru alltaf eins'], x: 'Hreyfibörkur gefur kippi en skynsvæði geta gefið lykt, ljós eða dofa.', b: 'RD 580; GG 583, 584' },
    { q: 'Hvaða boðefni hamlar mest í heilanum?', o: ['GABA', 'Glútamat', 'Asetýlkólín', 'Aspartat'], x: 'Efni sem loka viðtökum fyrir GABA geta komið flogi af stað.', b: '234; GG 585' },
    { q: 'Hvað er talið stöðva alflog?', o: ['Þreyta í frumum og virk hömlun', 'Blóðsykur hækkar', 'Hjartað stoppar', 'Mýlið eyðist'], x: 'Þess vegna hættir flogið oftast af sjálfu sér á nokkrum mínútum.', b: 'Gu 726' },
  ],
  visb: ['Unglingur missir skyndilega meðvitund og vöðvarnir stífna.', 'Svo koma taktfastir kippir í nokkrar mínútur.', 'Á eftir er unglingurinn ringlaður og sofnar.', 'Heilarit sýnir hvassa, samstillta toppa.'],
}
