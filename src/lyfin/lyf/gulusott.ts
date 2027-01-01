import type { Lyfjagogn } from '../gerd'

export const gulusott: Lyfjagogn = {
  id: 'gulusott', n: 'Bóluefni gegn gulusótt', efni: 'Lifandi veikluð gulusóttarveira (17D)', flokkur: 'syking', lina: 'Gulusótt', litur: '#e0c060',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Lifandi veikluð veira', x: 'Veiran hefur verið ræktuð svo hún fjölgar sér illa í mönnum. Hún vekur samt sterkt ónæmi.', b: 'Ja 733', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Ónæmiskerfið býr til mótefni og minnisfrumur gegn veirunni.', b: 'Ja 733', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'vernd', n: 'Verndin', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], d: 9, m: 'Nær 100% eftir einn skammt', med: { h: 'Endist lengi hjá fullorðnum', x: 'Í 36 rannsóknum voru nær allir heilbrigðir með verndandi mótefni eftir 3 mánuði og verndin hélst í 5 til 10 ár hjá fullorðnum. Hjá börnum bólusettum fyrir 2 ára aldur voru aðeins 52% varin eftir 5 ár.', r: ['gulmeta'] } },
  ],
  auka: [
    { id: 'veikt', n: 'Sýking hjá ónæmisbældum', p: [0.25, 3.8, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Lifandi bóluefni', x: 'Lifandi bóluefni geta valdið alvarlegri sýkingu hjá fólki með veikt ónæmiskerfi. Hjá þeim dvínar verndin líka.', b: 'Ja 730', r: ['gulmeta'] },
    { id: 'liffaeri', n: 'Veiran dreifist í líffæri', p: [-0.6, 3, 0.7], alv: true, tala: 'Mjög sjaldgæft', h: 'Bóluefnisveiran veldur líffærabilun', x: 'Örsjaldan fjölgar bóluefnisveiran sér eins og villt veira og skemmir líffæri, til dæmis lifur. Í birtum greinum fundust 62 staðfest tilfelli og 35 þeirra dóu. Öll komu eftir fyrstu bólusetningu.', r: ['yelvisc'] },
  ],
  spurn: [
    { q: 'Hvers konar bóluefni er gulusóttarbóluefnið?', o: ['Lifandi veikluð veira', 'Óvirk veira', 'Prótein', 'Eitur'], x: 'Veiran fjölgar sér illa í mönnum.', b: 'Ja 733' },
    { q: 'Hjá hverjum dvínar verndin fyrst?', o: ['Börnum bólusettum fyrir 2 ára aldur', 'Heilbrigðum fullorðnum', 'Íþróttafólki', 'Öldruðum'], x: 'Aðeins 52% voru varin eftir 5 ár.', r: ['gulmeta'] },
  ],
}
