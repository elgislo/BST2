import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff8a8a', 'Boð frá líkamanum'], ['#ffd04a', 'Athygli'], ['#c98aff', 'Kvíði']]
export const heilsukvidi: Roskun = {
  id: 'heilsukvidi', n: 'Heilsukvíði', flokkur: 'hugur-likami', lina: 'Venjuleg merki líkamans undir stækkunargleri', litur: '#c98aff', leit: 'heilsukvíði líkamstjáningarröskun illness anxiety somatic symptom disorder hypochondriasis ímyndunarveiki kvíði veikindi', hjalp: 'lidan', tenglar: [['Kvíði', '#/raskanir/kvidi'], ['Miðlæg næming', '#/raskanir/midlaegnaeming']],
  hvar: {
    h: 'Líkaminn talar, heilinn túlkar', x: 'Allir finna sting, hjartslátt og þreytu. Í heilsukvíða verða merkin að sönnun um alvarleg veikindi. Smelltu á stað.', r: ['rask_hei_champ'],
    stadir: [
      stad('hjarta', 'Hvert slag er vaktað', { h: 'Slær misjafnt', x: 'Púlsinn breytist með hreyfingu, kaffi og líðan.', b: 'Gu 101' }, { h: 'Sami hjartsláttur, meiri athygli', x: 'Hjartað er oftast heilbrigt. Kvíðinn hraðar slættinum og þá virðist grunurinn staðfestur.', b: 'Gu 739', r: ['rask_hei_skyn'], vissa: 'liklegt' }),
      stad('eyja', 'Ofmetur merkin', { h: 'Skynjar líkamann', x: 'Eyjarbörkurinn les boð innan úr líkamanum.', b: 'Me 295' }, { h: 'Ekki nákvæmari, bara næmari', x: 'Fólk með heilsukvíða fann eigin hjartslátt ekki betur en aðrir. Það oftúlkaði frekar saklaus merki.', r: ['rask_hei_skyn'], vissa: 'liklegt' }),
      stad('mandla', 'Kveikir á kvíða', { h: 'Varar við hættu', x: 'Mandlan ræsir streituviðbragð.', b: 'Me 562' }, { h: 'Viðvörun án hættu', x: 'Hugsunin „þetta er krabbamein“ kveikir sama viðbragð og raunveruleg hætta.', r: ['rask_hei_ham'], vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Staekkun', horn: HORN, lykill: LYKILL,
    heil: { h: 'Merkið kemur og fer', x: 'Aukaslag eða stingur vekur smá athygli og gleymist svo.', r: ['rask_hei_champ'] },
    sjuk: { h: 'Merkið stækkar undir eftirliti', x: 'Athyglin magnar tilfinninguna, kvíðinn hraðar hjartanu og leitað er að nýjum merkjum.', r: ['rask_hei_skyn', 'rask_hei_ham'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Staekkun', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Merki', h: 'Stingur eða aukaslag', x: 'Líkaminn sendir stöðugt slík merki.', b: 'Gu 101' },
      { n: 'Túlkun', h: '„Hvað ef þetta er alvarlegt?“', x: 'Fyrri veikindi eða andlát nákomins geta gert hugsunina sterkari.', r: ['rask_hei_ham'] },
      { n: 'Eftirlit', h: 'Mælt, þreifað og leitað á netinu', x: 'Hver athugun beinir athyglinni aftur að líkamanum og merkin verða fleiri.', r: ['rask_hei_skyn', 'rask_hei_fullv'], vissa: 'liklegt' },
      { n: 'Fullvissun', h: 'Léttir sem endist stutt', x: 'Svarið „þetta er í lagi“ róar um stund. Svo kemur efinn aftur.', r: ['rask_hei_fullv'], vissa: 'liklegt' },
      { n: 'Meðferð', h: 'Stækkunarglerið lagt niður', x: 'Áhrif hugrænnar atferlismeðferðar héldust í tvö ár í stórri rannsókn á göngudeildum.', r: ['rask_hei_champ', 'rask_hei_ham'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Ný, sterk eða versnandi einkenni á alltaf að láta skoða, líka hjá þeim sem hafa heilsukvíða.',
  },
  einkenni: [
    { id: 'hjart', n: 'Hjartsláttur sem hræðir', p: pt('hjarta'), x: 'Hjartað virðist slá of fast eða vitlaust.', kedja: ['Kvíði losar noradrenalín og adrenalín.', 'Hjartað hraðar á sér.', 'Það er lesið sem sönnun um veikindi.'], b: 'Gu 739' },
    { id: 'leit', n: 'Endalaus leit að svari', p: pt('framheili'), x: 'Leit á netinu, mælingar og spurningar til annarra.', kedja: ['Fullvissun gefur skammvinnan létti.', 'Léttirinn kennir heilanum að leita aftur.'], r: ['rask_hei_fullv'] },
    { id: 'fordun', n: 'Forðun', p: pt('mandla'), x: 'Sumir forðast lækna, fréttir og sjúkrahús í staðinn.', kedja: ['Óttinn við slæmar fréttir er sterkur.', 'Forðunin kemur í veg fyrir að óttinn leiðréttist.'], r: ['rask_hei_danir'] },
    { id: 'verkir', n: 'Raunveruleg óþægindi', p: pt('magi'), x: 'Magaverkir, spenna og þreyta. Í líkamstjáningarröskun eru einkennin þungamiðjan.', kedja: ['Langvinn streita hefur áhrif á líkamann.', 'Athyglin gerir einkennin sterkari.'], r: ['rask_hei_ssd'] },
  ],
  maeling: {
    h: 'Áhyggjurnar eru mældar, ekki bara líkaminn', x: 'Einkennin geta verið af þekktum veikindum. Greiningin snýst um hve mikið pláss áhyggjurnar taka.', r: ['rask_hei_ssd'],
    lidir: [
      { id: 'skodun', n: 'Skoðun', heil: 'Einkenni skoðuð eftir þörfum.', x: 'Ein góð skoðun er gerð. Endurteknar rannsóknir án ástæðu halda hringnum gangandi.', r: ['rask_hei_fullv'], s: 0.75 },
      { id: 'tegund', n: 'Tvær greiningar', heil: 'Hvorug á við.', x: 'Heilsukvíði: mikill ótti en lítil sem engin einkenni. Líkamstjáningarröskun: þungbær einkenni og miklar áhyggjur af þeim.', r: ['rask_hei_ssd'], s: 0.5 },
      { id: 'timi', n: 'Tími og áhrif', heil: 'Áhyggjur líða hjá.', x: 'Miklar áhyggjur í að minnsta kosti hálft ár sem trufla daglegt líf.', r: ['rask_hei_ssd'], s: 0.75 },
    ],
  },
  kedja: ['Venjulegt merki frá líkamanum', 'Túlkað sem alvarleg veikindi', 'Kvíði og líkamleg einkenni aukast', 'Eftirlit finnur fleiri merki'],
  lyf: [{ id: 'escitalopram', skref: 'Ferjan', hlekkur: 2 }],
  inngrip: [
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 1, an: 2, med: 4, h: 'Aðrar skýringar og minna eftirlit', x: 'Fólk prófar að sleppa mælingum og leit og sér hvað gerist þá. Í samantekt á rannsóknum voru áhrifin mikil.', r: ['rask_hei_ham', 'rask_hei_champ'], vissa: 'stadfest' },
    { id: 'einn', n: 'Einn fastur læknir', hlekkur: 3, an: 3, med: 4, h: 'Reglulegir tímar í stað skyndiheimsókna', x: 'Tímarnir ráðast þá ekki af kvíðanum og færri óþarfa rannsóknir eru gerðar.', r: ['rask_hei_ssd'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Ímyndunarveiki', adur: 'Þetta er ímyndun og engin alvara.', nu: 'Kvíðinn er raunverulegur. Í sænskri rannsókn var dánartíðni hærri, meðal annars vegna sjálfsvíga, svo meðferð skiptir máli.', vissa: 'stadfest', r: ['rask_hei_danir'] },
    { n: 'Óútskýrð einkenni', adur: 'Greiningin krafðist þess að engin líkamleg skýring fyndist.', nu: 'Í DSM-5 skipta viðbrögð við einkennum máli, hvort sem skýring finnst eða ekki.', vissa: 'stadfest', r: ['rask_hei_ssd'] },
  ],
  spurn: [
    { q: 'Hvernig skynjar fólk með heilsukvíða eigin hjartslátt?', o: ['Ekki nákvæmar en aðrir', 'Mun nákvæmar en aðrir', 'Alls ekki', 'Aðeins í svefni'], x: 'Það ofmetur frekar saklaus merki.', r: ['rask_hei_skyn'] },
    { q: 'Hvers vegna viðheldur fullvissun kvíðanum?', o: ['Léttirinn er stuttur og kallar á meira', 'Hún veldur nýjum veikindum', 'Hún hægir á hjartanu', 'Hún eyðir minningum'], x: 'Heilinn lærir að leita aftur.', r: ['rask_hei_fullv'] },
    { q: 'Hvað greinir líkamstjáningarröskun frá heilsukvíða?', o: ['Þungbær líkamleg einkenni', 'Engar áhyggjur', 'Alltaf illkynja mein', 'Hún varir í einn dag'], x: 'Áhyggjurnar eru miklar í báðum.', r: ['rask_hei_ssd'] },
    { q: 'Hve lengi héldust áhrif meðferðar í stórri rannsókn?', o: ['Í tvö ár', 'Í tvo daga', 'Í viku', 'Þau mældust ekki'], x: 'Meðferðin var fáein viðtöl.', r: ['rask_hei_champ'] },
  ],
  visb: ['Maður mælir púlsinn tuttugu sinnum á dag.', 'Þrír læknar hafa sagt að hjartað sé í lagi.', 'Hann róast í einn dag eftir hverja heimsókn.', 'Svo finnur hann nýjan sting.'],
}
