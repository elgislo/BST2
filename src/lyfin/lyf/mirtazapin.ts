import { HOFUD, KVID, LAERI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG, type Braut } from '../gogn'
import type { Lyfjagogn } from '../gerd'

type P3 = [number, number, number]
const LC: P3 = [0.05, 6.75, -0.2], TMN: P3 = [0.05, 6.84, 0.04], NOR = '#7fd4ff', SER = '#ffc24a', HIS = '#ff8a5a', LYF = '#8ee06a'
const VAKA: Braut = {
  id: 'histamin', n: 'Histamín', litur: HIS, efni: 'Histamín', upp: { p: TMN, n: 'Undirstúka' }, hlutar: ['ennisblad', 'hvirfilblad', 'hreyfiborkur', 'undirstuka'],
  leidir: [[TMN, [0.09, 6.95, 0.2], [0.14, 7.02, 0.42], [0.2, 7.12, 0.6]], [TMN, [0.09, 7, 0.08], [0.17, 7.3, 0.2], [0.24, 7.6, 0.25]], [TMN, [0.09, 7, -0.1], [0.2, 7.35, -0.2], [0.26, 7.65, -0.25]]],
  mark: [{ p: [0.2, 7.12, 0.6], r: [0.12, 0.2, 0.1] }, { p: [0.25, 7.6, 0.22], r: [0.12, 0.08, 0.16], n: 'Heilabörkur', hl: 40 }, { p: [0.26, 7.63, -0.25], r: [0.12, 0.08, 0.16] }],
  an: { h: 'Histamín heldur þér vakandi', x: 'Í heilanum er histamín boðefni. Frumur neðst í undirstúkunni senda það um heilabörkinn. Það eykur vöku og dregur úr matarlyst.', b: 'GG 384, 915' },
  med: { h: 'Slökkt á vökuboðunum', x: 'Í heilamyndatöku sat ein tafla í 80 til 90% H1-viðtakanna í berkinum. Þess vegna er lyfið tekið að kvöldi.', r: ['mirpet'] },
}
const NORA: Braut = {
  id: 'noradrenalin', n: 'Noradrenalín', litur: NOR, efni: 'Noradrenalín', upp: { p: LC, n: 'Locus coeruleus' }, hlutar: ['ennisblad', 'hvirfilblad', 'skynborkur'],
  leidir: [[LC, [0.08, 6.92, -0.1], [0.13, 7.0, 0.2], [0.18, 7.1, 0.6]], [LC, [0.09, 6.98, -0.12], [0.18, 7.3, 0.2], [0.24, 7.6, 0.25]], [LC, [0.09, 7, -0.2], [0.2, 7.35, -0.2], [0.26, 7.65, -0.25]]],
  mark: [{ p: [0.2, 7.12, 0.6], r: [0.12, 0.2, 0.1], n: 'Framheilabörkur', hl: 40 }, { p: [0.25, 7.6, 0.22], r: [0.12, 0.08, 0.16] }],
  an: { h: 'Taugin bremsar sig sjálf', x: 'Noradrenalín sest á α2-viðtaka á tauginni sem losaði það. Þá losar hún minna næst.', b: 'RD 170, 500' },
  med: { h: 'Bremsan fer af', x: 'Lyfið sest á α2-viðtakann. Í rottum jókst noradrenalín í heilaberki greinilega.', b: 'RD 616', r: ['miralfa'] },
}

export const mirtazapin: Lyfjagogn = {
  id: 'mirtazapin', n: 'Mirtazapín', efni: 'Mirtazapín', serheiti: ['Remeron'], flokkur: 'heili', lina: 'Þunglyndi', litur: LYF,
  systur: [['Míanserín'], 'RD 607'],
  ferd: [
    munnur('Tekið að kvöldi', 'Sumar töflur leysast upp á tungunni. Flestir taka lyfið fyrir svefninn því það sljóvgar.', ['mirpet']),
    { id: 'tharmar', n: 'Þarmar', h: 'Hröð upptaka', x: 'Mest er af lyfinu í blóði innan 2 tíma. Matur breytir litlu.', r: ['mirkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Helmingurinn kemst áfram', x: 'Þarmaveggurinn og lifrin brjóta niður um helming lyfsins áður en það kemst út í líkamann.', b: '396', r: ['mirkin'], vegur: 'lifur', fra: 'virkt', til: 'virkt', hlut: 0.5, lif: ['lifur'] },
    hjarta(' Um 85% af lyfinu hanga á próteinum í blóðinu.', ['mirkin']),
    { id: 'heili', n: 'Heili', h: 'Sest á viðtaka, ekki ferjur', x: 'Lyfið lokar nokkrum viðtökum. Það snertir ekki ferjurnar sem SSRI-lyf loka.', b: 'RD 616', r: ['miralfa'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á 20 til 40 tímum', x: 'Magnið í blóðinu verður stöðugt eftir 4 til 6 daga. Lyfið endist lengur hjá konum og eldra fólki.', r: ['mirkin'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Bremsan', g: 'vefur', sena: 'Bremsan', horn: { fra: [1.4, 1.6, 15], a: [0.45, -0.1, 0] }, ked: 'bremsa', h: 'Lyfið tekur bremsuna af', x: 'Það sest á α2-viðtakann á taugaendanum. Þá losnar meira noradrenalín.', b: 'RD 616', r: ['miralfa'], an: ['Noradrenalín hemur sig sjálft', 'Hluti þess sest á α2-viðtaka á taugaendunum. Það hemur bæði noradrenalín og serótónín.', 'RD 500, 611'], lykill: [[NOR, 'Noradrenalín'], [SER, 'Serótónín'], ['#ff5a5a', 'Bremsuboð'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Rannsóknum á rottum ber ekki saman um hvort serótónín aukist líka.', ['mirser', 'miralfa']]] },
    { t: 'Viðtakarnir', g: 'vefur', sena: 'Vidtakar', horn: { fra: [1.4, 1.4, 15], a: [0.45, -0.1, 0] }, h: 'Serótónínið fær aðeins eina leið', x: 'Lyfið lokar þremur gerðum serótónínviðtaka. Þess vegna valda sterkari boð síður ógleði og kynlífsvanda en af SSRI-lyfjum.', b: 'RD 609, 616', r: ['miraukav'], an: ['Eitt boðefni, mörg áhrif', 'Serótónín sest á margar gerðir viðtaka. Hver þeirra hefur sitt hlutverk.', '235'], lykill: [[SER, 'Serótónín'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Einfölduð mynd. Hver viðtaki tekur þátt í fleiru en stendur við hann. Myndirnar eru af skyldum viðtökum.' },
    { t: 'H1-viðtakinn', g: 'mark', h: 'Af hverju syfja?', x: 'Lyfið lokar H1-viðtakanum svo histamín nær ekki að vekja. Af öllum viðtökum festist lyfið einna best við þennan.', b: 'GG 410, 915', r: ['mirpet'], an: ['Histamín vekur', 'Histamín sest í vasann og kveikir á taugafrumunni. Það er eitt af vökuefnum heilans.', 'GG 384, 915'], smatt: [['Myndin sýnir doxepín, ekki mirtazapín. Engin bygging fannst með mirtazapíni, svo hér er raunveruleg bygging með doxepíni, skyldu lyfi sem sest á sama stað.', ['mirbygg', 'mirpet']]] },
    { t: 'Heilinn', g: 'heili' },
    { t: 'Vikurnar', g: 'timi', horn: { fra: [1.6, 7, 6.5], a: [0, 6.7, 0] }, h: 'Batinn kemur á vikum', hluti: 'Batagraf', timi: { eining: 'vika', bil: [
      { fra: 0, x: 'Svefninn batnar oft fyrst. Í lítilli rannsókn svaf fólk samfelldar strax á öðrum degi.', r: ['mirsvefn'], lysa: [{ id: 'heili', texti: 'Betri svefn', hlid: 100 }] },
      { fra: 1, x: 'Fáir hafa náð bata. Þeir eru þó um tvöfalt fleiri en á SSRI-lyfjum.', r: ['mirbati'], lysa: [{ id: 'heili', texti: 'Fyrstu merki um bata', hlid: 100 }] },
      { fra: 4, x: 'Munurinn minnkar þegar líður á. Eftir sex vikur höfðu 43 af 100 náð bata á mirtazapíni og 38 af 100 á SSRI-lyfjum.', r: ['mirbati'], lysa: [{ id: 'heili', texti: 'Fleiri ná bata', hlid: 100 }] },
    ] }, smatt: [['Samantekt á 15 rannsóknum með tæplega 3000 manns. Þar var enginn hópur á lyfleysu.', ['mirbati']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  brautir: [NORA, VAKA],
  kedjur: { bremsa: [['Taugin losar noradrenalín.', 'Hluti þess sest á bremsuna.', 'Færri blöðrur tæmast.', 'Boðin verða veik.'], ['Lyfið situr í bremsunni.', 'Noradrenalín kemst ekki að henni.', 'Fleiri blöðrur tæmast.', 'Boðin styrkjast.']] },
  mark: { skra: 'mirtazapin', teg: 'blokki', skali: 0.95, y: 0.5, himna: 1.5, litir: ['#7fae5a', '#33551e', '#cfe6b8'], n: ['H1-viðtaki', [1.2, 0.2, 0.4], 60], inn: [HIS, 'Histamín'], ut: ['#ffe27a', 'Vökuboð'], lyf: ['Doxepín, ekki mirtazapín', -120], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'skap', n: 'Skap', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], m: 'Einkenni minnka', an: { h: 'Skapið', x: 'Noradrenalín og serótónín eru talin taka þátt í stjórn skaps.', b: '234, 235' }, med: { h: 'Meðal þeirra sem verka betur', x: 'Í samanburði á 21 þunglyndislyfi var mirtazapín í hópi þeirra sem verkuðu betur en önnur.', r: ['cipriani'] } },
    { id: 'svefn', n: 'Svefn', p: [0, 6.85, 0.05], hl: -90, lif: ['heili'], sv: 'heilastofn', m: 'Dýpri svefn', an: { h: 'Histamín heldur vöku', x: 'Frumur í undirstúkunni senda histamín um heilann þegar við vökum.', b: 'GG 384, 915' }, med: { h: 'Meiri djúpsvefn', x: 'Svefninn varð samfelldari strax á öðrum degi. Eftir fjórar vikur hafði djúpsvefn aukist. Aðeins 10 manns voru í rannsókninni.', r: ['mirsvefn'] } },
    { id: 'lyst', n: 'Matarlyst', p: KVID, hl: 90, lif: ['magi'], m: 'Meiri matarlyst', an: { h: 'Undirstúkan stýrir hungri', x: 'Histamín og serótónín draga bæði úr matarlyst þar.', b: '251; GG 915' }, med: { h: 'Hungurboðin sleppa í gegn', x: 'Lyfið lokar viðtökunum sem slökkva á hungri. Í músum þurfti H1-viðtakann til að skyld lyf ykju matarlyst.', b: 'GG 915', r: ['mirlyst'] } },
    { id: 'kyn', n: 'Kynlíf', p: [0, -0.75, 0.55], hl: 100, d: 7, m: 'Sjaldan truflun', med: { h: 'Um þriðjungur af því sem sést með SSRI', x: 'Kynlífsvandi var um þrisvar sinnum fátíðari en með SSRI-lyfjum.', r: ['miraukav'] } },
  ],
  auka: [
    { id: 'sljo', n: 'Syfja', p: HOFUD, ley: 14, lyf: 23, hopur: 'Úr eldri rannsóknum sem voru gerðar fyrir markaðssetningu.', rh: ['mirorugg'], h: 'H1-viðtakinn er lokaður', x: 'Fólk ók verr fyrsta morguninn eftir töku. Munurinn var horfinn eftir rúma viku.', b: 'GG 915', r: ['mirakstur'] },
    { id: 'lyst', n: 'Aukin matarlyst', kort: 'lyst', ley: 2, lyf: 11, hopur: 'Úr sömu rannsóknum.', rh: ['mirorugg'], h: 'Hungrið slokknar síður', x: 'Lyfið lokar bæði histamín- og serótónínviðtökum sem draga úr matarlyst.', b: 'GG 411, 915; RD 616' },
    { id: 'thyngd', n: 'Þyngdaraukning', p: LAERI, ley: 1, lyf: 10, hopur: 'Úr sömu rannsóknum.', rh: ['mirorugg'], h: 'Fylgir matarlystinni', x: 'Þyngdaraukning eða aukin lyst var 3,7 sinnum algengari en með SSRI-lyfjum.', r: ['miraukav'] },
    { id: 'munn', n: 'Munnþurrkur', p: [0, 6.35, 0.62], ley: 16, lyf: 25, hopur: 'Úr sömu rannsóknum.', rh: ['mirorugg'], h: 'Noradrenalín hægir á munnvatni', x: 'Noradrenalín er boðefni semjuhlutans. Þegar hann hefur yfirhöndina þornar munnurinn.', b: '272, 460' },
    { id: 'fot', n: 'Fótaóeirð', p: LAERI, h: 'Óþægindi í fótum á kvöldin', x: 'Þessu hefur verið lýst hjá einstaka fólki. Það finnur sterka þörf fyrir að hreyfa fæturna.', r: ['mirfot'] },
    { id: 'blod', n: 'Hvít blóðkorn hverfa', p: [-0.42, -1.6, 0.45], alv: true, tala: '2 af tæplega 2800', hopur: 'Í rannsóknum áður en lyfið fór á markað. Báðir jöfnuðu sig.', rh: ['goodman'], h: 'Mjög sjaldgæft en alvarlegt', x: 'Þá ver líkaminn sig illa gegn sýkingum. Hár hiti eða særindi í hálsi geta verið fyrsta merkið.', b: 'GG 411; RD 742' },
    { id: 'sjalf', n: 'Sjálfsvígshegðun', kort: 'skap', alv: true, h: 'Aldurinn skiptir máli', x: 'Hjá fólki undir 25 ára var sjálfsvígshegðun algengari á þunglyndislyfjum en á lyfleysu. Engin aukning sást hjá 25 til 64 ára. Hjálparsími Rauða krossins er 1717.', r: ['stone09'] },
  ],
  spurn: [
    { q: 'Hvað gerir α2-viðtakinn á taugaendanum?', o: ['Hemur losun boðefnis', 'Sækir boðefnið aftur', 'Klippir boðefnið', 'Býr til boðefni'], x: 'Hann er bremsa. Mirtazapín lokar henni.', b: 'RD 170, 616' },
    { q: 'Af hverju syfjar fólk af mirtazapíni?', o: ['Það lokar H1-viðtökum fyrir histamíni', 'Það lækkar blóðsykur', 'Það eykur melatónín úr þörmum', 'Það lokar kalsíumgöngum'], x: 'Histamín er eitt af vökuefnum heilans.', b: 'GG 915', r: ['mirpet'] },
    { q: 'Hvernig er mirtazapín ólíkt SSRI-lyfjum?', o: ['Það lokar viðtökum en ekki ferjum', 'Það er tekið í æð', 'Það verkar aðeins í þörmum', 'Það eyðir serótóníni'], x: 'Serótónínferjan er látin vera.', b: 'RD 616', r: ['miralfa'] },
    { q: 'Af hverju er ógleði sjaldgæfari en af SSRI-lyfjum?', o: ['Lyfið lokar 5-HT3-viðtökum', 'Lyfið er tekið með mat', 'Lyfið kemst ekki í magann', 'Lyfið hægir á hjartanu'], x: 'Serótónín kveikir á ógleði um þá viðtaka.', b: 'RD 616', r: ['miraukav'] },
  ],
}
