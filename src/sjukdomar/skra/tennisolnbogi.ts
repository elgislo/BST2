import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d4c4a0', 'Bein'], ['#e0d0a8', 'Kollagen'], ['#a8403a', 'Vöðvi'], ['#8c6cb0', 'Trefjafruma'], ['#c83038', 'Nýjar æðar']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const tennisolnbogi: Sjukdomur = {
  id: 'tennisolnbogi', n: 'Tennisolnbogi', flokkur: 'gigt', lina: 'Slitin vöðvafesta utan á olnboganum', litur: '#d08a4c', leit: 'lateral epicondylitis tennis elbow epicondylalgia olnbogi sin álagsmein framhandleggur grip ECRB',
  hvar: {
    h: 'Utan á olnboganum', x: 'Þar festast vöðvarnir sem rétta úlnlið og fingur. Smelltu á stað.', b: 'Gr 768, 785; 170',
    stadir: [
      { id: 'olnbogi', n: 'Festan við olnbogann', p: [2.25, 1.2, 0.3], hl: 80, sv: 'blettur', d: 10, m: 'Aumur blettur', an: { h: 'Margir vöðvar á einum stað', x: 'Réttivöðvar úlnliðs og fingra eiga sameiginlega festu á litlum beinhnjót.', b: 'Gr 785' }, med: { h: 'Sinin er slitin', x: 'Oftast er það sin vöðva sem heitir ECRB og réttir úlnliðinn.', r: ['ten_yfir'] } },
      { id: 'framhandleggur', n: 'Framhandleggur', p: [2.45, 0.2, 0.35], hl: 80, sv: 'blettur', d: 9, m: 'Verkur leiðir niður', med: { h: 'Vöðvarnir toga í festuna', x: 'Þeir spennast í hvert sinn sem þú grípur um hlut.', r: ['ten_yfir'] } },
      { id: 'hond', n: 'Hönd', p: [2.8, -1.3, 0.45], hl: 80, sv: 'blettur', d: 9, m: 'Slakt grip', med: { h: 'Gripið verður sárt', x: 'Það getur orðið erfitt að lyfta bolla eða taka í hönd.', r: ['ten_rit'] } },
    ],
  },
  bilun: {
    sena: 'Olnboginn', horn: HORN, lykill: LYKILL,
    heil: { h: 'Sterkir samsíða þræðir', x: 'Kollagenþræðir liggja í sömu átt og togið og flytja kraftinn í beinið.', b: '83, 91' },
    sjuk: { h: 'Óreiða þar sem sinin mætir beini', x: 'Þræðirnir liggja í allar áttir. Bandvefsfrumum og nýjum æðum hefur fjölgað en bólgufrumur vantar.', r: ['ten_yfir'] },
  },
  framvinda: {
    sena: 'Olnboginn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Sinin þolir togið', x: 'Vöðvinn dregst saman og úlnliðurinn réttist.', b: 'Gr 785, 787' },
      { n: 'Álag', h: 'Litlar rifur', x: 'Sömu handtökin aftur og aftur reyna á festuna. Þar myndast örsmáar rifur.', b: '170', r: ['ten_yfir'] },
      { n: 'Viðgerð', h: 'Hún nær ekki að klárast', x: 'Örvefur myndast en hann þolir álagið illa og rifnar aftur.', r: ['ten_yfir'] },
      { n: 'Langvinnt', h: 'Veik og sár festa', x: 'Nýjar æðar vaxa inn í vefinn. Þetta er slit frekar en bólga.', r: ['ten_yfir'] },
      { n: 'Bati', h: 'Oftast á innan við ári', x: 'Um helmingur þeirra sem enn finna til jafnar sig á hverjum tveimur og hálfum til þremur mánuðum. Eftir ár leið um 9 af 10 betur án meðferðar.', r: ['ten_gangur'] },
    ],
    smatt: 'Innan við 1 af hverjum 10 sem fá tennisolnboga spilar tennis. Algengast er þetta á milli 35 og 54 ára. Samsvarandi verkur innan á olnboganum er kallaður golfolnbogi.',
  },
  einkenni: [
    { id: 'verkur', n: 'Verkur utan á olnboga', p: [2.25, 1.2, 0.3], x: 'Bletturinn er aumur þegar þrýst er á hann.', kedja: ['Festan sendir verkjaboð.', 'Sinin er slitin við beinið.'], b: 'Gr 768', r: ['ten_rit'] },
    { id: 'grip', n: 'Sárt að grípa', p: [2.8, -1.3, 0.45], x: 'Það finnst til dæmis þegar klútur er undinn.', kedja: ['Tog kemur á festuna.', 'Réttivöðvarnir spennast þegar gripið er.'], r: ['ten_yfir'] },
    { id: 'retta', n: 'Verkur við að rétta úlnlið', p: [2.6, -0.8, 0.35], x: 'Verkurinn versnar þegar haldið er á móti.', kedja: ['Vöðvinn dregst saman.', 'Hann togar beint í slitnu sinina.'], b: 'Gr 785', r: ['ten_rit'] },
  ],
  maeling: {
    h: 'Hvernig finnst hann?', x: 'Lýsing og skoðun duga oftast. Myndir eru helst teknar ef verkurinn lagast ekki.', r: ['ten_rit'],
    lidir: [
      { id: 'cozen', n: 'Úlnliður á móti mótstöðu', heil: 'Enginn verkur.', x: 'Verkur kemur utan á olnbogann þegar haldið er á móti. Prófið er kennt við Cozen.', r: ['ten_rit'], s: 0.75 },
      { id: 'maudsley', n: 'Langatöng rétt á móti', heil: 'Enginn verkur.', x: 'Sama hugmynd með einum fingri. Prófið er kennt við Maudsley.', r: ['ten_rit'], s: 0.75 },
      { id: 'omun', n: 'Ómun', heil: 'Jafnir, samsíða þræðir.', x: 'Sinin getur verið þykk og óregluleg með nýjum æðum.', r: ['ten_rit'], s: 0.75 },
    ],
  },
  kedja: ['Endurtekið álag á festuna', 'Litlar rifur í sininni', 'Óreiða í kollageninu', 'Verkur við grip'],
  lyf: [{ id: 'parasetamol', skref: 'Áhrifin', hlekkur: 3 }, { id: 'ibufen', skref: 'Verkurinn', hlekkur: 3 }],
  inngrip: [
    { id: 'thjalfun', n: 'Sjúkraþjálfun', hlekkur: 1, an: 3, med: 5, h: 'Æfingar styrkja festuna', x: 'Eftir sex vikur leið fólki betur en þeim sem biðu. Eftir ár var enginn munur því flestir höfðu þá jafnað sig.', r: ['ten_sjukra'] },
    { id: 'sterar', n: 'Sterasprauta', hlekkur: 3, an: 3, med: 6, h: 'Skammvinn áhrif', x: 'Verkurinn minnkar fyrst. Í einni rannsókn kom hann aftur hjá 54% eftir sprautu en hjá 12% eftir lyfleysu.', r: ['ten_sprauta'] },
  ],
  spurn: [
    { q: 'Hvaða vöðvar festast á sára staðnum?', o: ['Þeir sem rétta úlnlið og fingur', 'Þeir sem beygja fingur', 'Tvíhöfðinn', 'Axlarvöðvinn'], x: 'Þeir eiga sameiginlega festu á ytri beinhnjót upparmsbeinsins.', b: 'Gr 785' },
    { q: 'Hvað vantar í langvinnan tennisolnboga?', o: ['Bólgufrumur', 'Bandvefsfrumur', 'Kollagen', 'Nýjar æðar'], x: 'Þess vegna er þetta frekar slit en bólga.', r: ['ten_yfir'] },
    { q: 'Hvernig fer oftast án meðferðar?', o: ['Flestum batnar á innan við ári', 'Verkurinn versnar alltaf', 'Olnboginn festist', 'Beinið brotnar'], x: 'Um 9 af 10 leið betur eftir eitt ár.', r: ['ten_gangur'] },
    { q: 'Hvar er verkurinn í golfolnboga?', o: ['Innan á olnboganum', 'Utan á olnboganum', 'Framan á öxlinni', 'Í þumlinum'], x: 'Þar festast vöðvarnir sem beygja úlnlið og fingur.', b: 'Gr 768' },
  ],
  visb: ['Fæstir sem fá þetta stunda íþróttina sem það er kennt við.', 'Það er sárt að lyfta kaffibolla.', 'Vöðvarnir sem rétta úlnliðinn toga í slitna sin.', 'Verkurinn er utan á olnboganum.'],
}
