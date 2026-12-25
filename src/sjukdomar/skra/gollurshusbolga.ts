import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#d9a08c', 'Gollurshús'], ['#e2c888', 'Fíbrín'], ['#e0b050', 'Vökvi'], ['#6fd06a', 'Veira'], ['#6aa0e0', 'Eitilfruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const gollurshusbolga: Sjukdomur = {
  id: 'gollurshusbolga', n: 'Gollurshúsbólga', flokkur: 'hjarta', lina: 'Pokinn utan um hjartað verður hrjúfur og sár', litur: '#e0a070', leit: 'gollurshús pericarditis hjartapoki brjóstverkur núningshljóð hjartaþröng tamponade fíbrín ST-hækkun kolkisín',
  hvar: {
    h: 'Í pokanum utan um hjartað', x: 'Gollurshúsið er tvöfaldur poki með örlitlum vökva á milli. Smelltu á stað.', b: 'Gr 181–182; Ro 404',
    stadir: [
      { id: 'hjarta', n: 'Gollurshús', p: [0.2, 3.95, 0.8], hl: 90, lif: ['hjarta'], m: 'Himnurnar nuddast', an: { h: 'Slétt og hált', x: 'Milli himnanna eru 30 til 50 ml af tærum vökva. Hjartað rennur til án núnings.', b: 'Ro 404; 353' }, med: { h: 'Hrjúft og aumt', x: 'Bólga skilur eftir fíbrín á himnunum. Þær nuddast saman í hverju slagi.', b: 'Ro 403' } },
      { id: 'oxl', n: 'Handleggir', p: [1.75, 3.05, 0.2], hl: 90, sv: 'blettur', m: 'Leiðniverkur', med: { h: 'Verkurinn leiðir út', x: 'Hann getur leitt út í annan eða báða handleggi, eins og við hjartaáfall.', b: 'Gr 184' } },
      { id: 'lungu', n: 'Brjósthol', p: [-0.95, 4.45, 0.45], hl: 90, lif: ['lungu'], m: 'Verri liggjandi', med: { h: 'Stellingin skiptir máli', x: 'Verkurinn versnar þegar lagst er út af. Hann getur skánað við að halla sér fram.', b: 'Gr 184; Ro 403', r: ['goll_jama'] } },
    ],
  },
  bilun: {
    sena: 'Gollurshusid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Hjartað rennur til í pokanum', x: 'Gollurshúsið er opnað að framan svo hjartað sjáist. Þunnt lag af vökva smyr himnurnar.', b: 'Gr 182; 353' },
    sjuk: { h: 'Himnurnar eru loðnar', x: 'Fíbrín þekur þær eins og smjör á milli tveggja brauðsneiða sem eru dregnar í sundur.', b: 'Ro 403' },
  },
  framvinda: {
    sena: 'Gollurshusid', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Slétt himna', x: 'Vökvinn er aðeins 30 til 50 ml.', b: 'Ro 404' },
      { n: 'Upphaf', h: 'Oftast veira', x: 'Bólgan getur líka komið eftir hjartaáfall, hjartaaðgerð eða við nýrnabilun.', b: 'Ro 403' },
      { n: 'Bólga', h: 'Stingandi verkur', x: 'Fíbrín sest á himnurnar. Læknir getur stundum heyrt núningshljóð í hlustpípu.', b: 'Ro 403', r: ['goll_jama'] },
      { n: 'Vökvi', h: 'Pokinn fyllist', x: 'Ef það gerist hægt getur hann teygst og tekið allt að lítra.', b: 'Ro 404', r: ['goll_jama'] },
      { n: 'Hjartaþröng', h: 'Hjartað er klemmt', x: 'Komi vökvinn hratt duga 250 ml til að þrengja að. Þetta er bráð hætta en verður hjá færri en 3%.', b: 'Ro 404', r: ['goll_jama'] },
    ],
    smatt: 'Flestir ná sér alveg. Hjartaþröng er sýnd hér svo hún skiljist en er sjaldgæf. Brjóstverkur getur líka verið hjartaáfall og þarf alltaf að skoða strax.',
  },
  einkenni: [
    { id: 'verkur', n: 'Stingandi brjóstverkur', p: [0.2, 3.95, 0.95], x: 'Hann er óháður áreynslu og verri liggjandi.', kedja: ['Himnurnar nuddast saman í hverju slagi.', 'Fíbrín gerir þær hrjúfar.', 'Bólga hleypir próteinum úr blóði út í gollurshúsið.', 'Veira eða annar skaði kveikti bólguna.'], b: 'Ro 403', r: ['goll_jama'] },
    { id: 'hljod', n: 'Núningshljóð', p: [0.05, 3.5, 0.95], x: 'Það heyrist í hlustpípu hjá innan við þriðjungi.', kedja: ['Tvær hrjúfar himnur strjúkast saman.', 'Fíbrín þekur þær báðar.', 'Bólga er í gollurshúsinu.'], b: 'Ro 403', r: ['goll_jama'] },
    { id: 'svimi', n: 'Mæði og yfirlið', p: [0.1, 7.2, 0.7], x: 'Þetta eru merki um hjartaþröng. Þá þarf hjálp strax.', kedja: ['Of lítið blóð berst út í líkamann.', 'Hjartað nær ekki að fyllast á milli slaga.', 'Vökvinn þrýstir á það að utan.', 'Vökvi safnaðist of hratt í gollurshúsið.'], b: 'Ro 404; Gr 184' },
  ],
  maeling: {
    h: 'Hvernig þekkist hún?', x: 'Greiningin byggir á að minnsta kosti tveimur atriðum af fjórum.', r: ['goll_jama'],
    lidir: [
      { id: 'saga', n: 'Verkurinn', heil: 'Enginn verkur.', x: 'Um 90% fá stingandi brjóstverk sem versnar þegar lagst er út af.', r: ['goll_jama'], s: 0.9 },
      { id: 'linurit', n: 'Hjartalínurit', heil: 'Línan á milli QRS og T er flöt.', x: 'ST-bilið hækkar víða á línuritinu hjá 25 til 50%. Línuritið hjálpar líka til við að greina þetta frá hjartaáfalli.', b: 'Gr 184', r: ['goll_jama'], s: 0.4 },
      { id: 'omun', n: 'Ómskoðun', heil: 'Örþunnt vökvalag.', x: 'Aukinn vökvi sést hjá um 60%.', r: ['goll_jama'], s: 0.6 },
      { id: 'hlustun', n: 'Hlustun', heil: 'Aðeins hjartahljóðin.', x: 'Núningshljóð heyrist hjá færri en 30%.', b: 'Ro 403', r: ['goll_jama'], s: 0.3 },
    ],
  },
  kedja: ['Veira eða annar skaði', 'Bólga í himnunum', 'Fíbrín og núningur', 'Vökvi þrengir að hjartanu'],
  lyf: [{ id: 'ibufen', skref: 'Ensímið', hlekkur: 1 }, { id: 'kolkisin', skref: 'Örpíplan', hlekkur: 1 }],
  inngrip: [
    { id: 'kolkisin_vid', n: 'Kolkisín með bólgueyðandi lyfi', hlekkur: 1, an: 2, med: 5, h: 'Bólgan kemur sjaldnar aftur', x: 'Í rannsóknum kom hún aftur hjá 17% þeirra sem fengu kolkisín en 38% hinna. Lyfið hægir á hvítfrumum.', b: 'RD 356', r: ['goll_jama'] },
    { id: 'astunga', n: 'Ástunga', hlekkur: 3, an: 4, med: 6, h: 'Vökvinn er tæmdur', x: 'Nál er stungið inn í gollurshúsið og vökvinn dreginn út. Þá fær hjartað pláss til að fyllast.', b: 'Gr 184' },
  ],
  spurn: [
    { q: 'Hvers vegna er sárt?', o: ['Hrjúfar himnur nuddast saman', 'Kransæð er stífluð', 'Hjartaloka lekur', 'Lungað fellur saman'], x: 'Fíbrín gerir himnurnar hrjúfar.', b: 'Ro 403' },
    { q: 'Hvað er einkennandi fyrir verkinn?', o: ['Hann er verri liggjandi og skánar þegar hallað er fram', 'Hann kemur aðeins við áreynslu', 'Hann hverfur þegar lagst er út af', 'Hann er aðeins í kvið'], x: 'Verkur vegna þröngra kransæða kemur frekar við áreynslu.', b: 'Gr 184; Ro 403' },
    { q: 'Hvers vegna er hjartaþröng hættuleg?', o: ['Hjartað nær ekki að fyllast af blóði', 'Hjartað fyllist of mikið', 'Blóðið storknar í gáttum', 'Vökvinn étur vöðvann'], x: 'Vökvinn þrýstir á hjartað að utan.', b: 'Ro 404' },
    { q: 'Af hverju getur lítri af vökva stundum sloppið til?', o: ['Pokinn teygist ef vökvinn safnast hægt', 'Hjartað drekkur vökvann í sig', 'Vökvinn er léttari en blóð', 'Lungun taka við honum'], x: 'Safnist vökvinn hratt geta 250 ml verið hættulegir.', b: 'Ro 404' },
  ],
  visb: ['Verkurinn skánar þegar maður hallar sér fram.', 'Það heyrist núningur í hverju slagi.', 'Oftast er veira á bak við þetta.', 'Bólga í pokanum utan um hjartað.'],
}
