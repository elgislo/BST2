import type { Lyfjagogn } from '../gerd'

export const bcg: Lyfjagogn = {
  id: 'bcg', n: 'BCG-bóluefni', efni: 'Lifandi veikluð berklabaktería af kúastofni (BCG)', flokkur: 'syking', lina: 'Berklar', litur: '#b8a0d8',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Lifandi veikluð baktería', x: 'BCG er lifandi baktería sem hefur verið veikluð svo hún veldur ekki sjúkdómi. Lifandi bóluefni geta þó valdið alvarlegri sýkingu hjá fólki með veikt ónæmiskerfi.', b: 'Ja 730', vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Ónæmiskerfið lærir að þekkja berklabakteríur. Gegn berklum dugar mótefni ekki eitt og sér, frumubundið ónæmi þarf líka.', b: 'Ja 730', vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lungu', n: 'Lungun', p: [0.5, 4.4, 0.6], hl: 90, lif: ['lungu'], d: 8, m: 'Vernd best hjá ungbörnum', an: { h: 'Berklar', x: 'Berklabakterían sýkir lungun. Hún getur líka borist í heilahimnur og dreifst um líkamann.', r: ['bcgmeta'] }, med: { h: 'Misgóð vernd', x: 'Í 18 rannsóknum fengu ungbörn um 59% færri lungnaberkla. Verndin var minni hjá eldra fólki og nær miðbaug.', r: ['bcgmeta'] } },
    { id: 'heili', n: 'Heilahimnurnar', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Ver gegn berklum í heila', med: { h: 'Mest vernd gegn verstu myndinni', x: 'Hjá ungbörnum fækkaði berklum í heilahimnum og dreifðum berklum um 90%.', r: ['bcgmeta'] } },
  ],
  auka: [
    { id: 'stad', n: 'Sár á stungustað', p: [1.05, 5.0, 0.5], tala: 'Algengt, gengur yfir', h: 'Bólga, ígerð eða bólginn eitill', x: 'Lifandi bakteríurnar valda bólgu þar sem stungið er. Verkur, roði og bólga eru algeng og kláði kom hjá um helmingi. Ígerð og bólgnir eitlar voru algengustu aukaverkanirnar. Flestar ígerðir og allir bólgnir eitlar gengu yfir á mánuði.', r: ['bcgbrace'] },
    { id: 'veikt', n: 'Sýking hjá ónæmisbældum', p: [0.25, 3.8, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Lifandi bóluefni', x: 'Hjá fólki með veikt ónæmiskerfi getur lifandi bóluefni valdið dreifðri sýkingu.', b: 'Ja 730' },
  ],
  spurn: [
    { q: 'Hjá hverjum verndar BCG best?', o: ['Ungbörnum', 'Fullorðnum', 'Eldra fólki', 'Fólki nálægt miðbaug'], x: 'Verndin er minni hjá eldra fólki.', r: ['bcgmeta'] },
    { q: 'Hvers konar bóluefni er BCG?', o: ['Lifandi veikluð baktería', 'Óvirkt eitur', 'Prótein úr veiru', 'mRNA'], x: 'Bakterían veldur ekki sjúkdómi.', b: 'Ja 730' },
  ],
}
