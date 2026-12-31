import { MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#b0c0ff'

export const biperiden: Lyfjagogn = {
  id: 'biperiden', n: 'Bíperíden', efni: 'Bíperíden', flokkur: 'heili', lina: 'Hreyfitruflanir af geðrofslyfjum og Parkinsonsveiki', litur: LYF,
  systur: [['Tríhexýfenidýl', 'Bensatrópín'], 'GG 234, 438; RD 186'],
  ferd: [
    { ...munnur('Töflur eða sprauta', 'Lyfið er tekið inn eða gefið með sprautu.'), b: '462; GG 438' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast vel', x: 'Lyf í þessum flokki frásogast vel úr þörmunum.', b: 'GG 438', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(), b: '367' },
    { id: 'heili', n: 'Heili', h: 'Kemst auðveldlega inn', x: 'Lyfið er þriðja stigs amín og kemst auðveldlega yfir blóð-heilaþröskuldinn.', b: 'GG 234', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'rakakjarni', n: 'Rákakjarni', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Jafnvægið kemst aftur á', an: { h: 'Dópamín og asetýlkólín', x: 'Í rákakjarnanum vegast dópamín og asetýlkólín á. Geðrofslyf loka dópamínviðtökum. Þá losnar meira asetýlkólín og hreyfitruflanir koma fram. Í Parkinsonsveiki vantar dópamín.', b: 'RD 527, 599' }, med: { h: 'Múskarínviðtakar lokast', x: 'Lyfið lokar múskarínviðtökum fyrir asetýlkólín. Jafnvægið við dópamín lagast og stífleiki og skjálfti minnka.', b: 'RD 185, 527, 599' } },
    { id: 'vodvar', n: 'Vöðvar', p: [0.85, -2.6, 0.5], hl: -90, lif: [], m: 'Krampar í vöðvum hætta', an: { h: 'Vöðvaspennutruflun', x: 'Geðrofslyf geta valdið bráðum vöðvakrömpum, til dæmis í hálsi og augum.', b: 'RD 599' }, med: { h: 'Notað gegn henni', x: 'Lyf í þessum flokki eru einkum notuð til að vinna gegn hreyfitruflunum af geðrofslyfjum.', b: 'GG 234, 438; RD 186' } },
  ],
  auka: [
    { id: 'munnur', n: 'Munnþurrkur', p: MUNN, tala: 'Algengt', h: 'Asetýlkólín stöðvast víðar', x: 'Munnþurrkur, hægðatregða, þokusýn og erfiðleikar við þvaglát.', b: 'RD 527; GG 438' },
    { id: 'sidkomin', n: 'Síðkomin hreyfitruflun', p: [0.05, 7.4, 0.6], alv: true, tala: 'Hætta', h: 'Getur versnað', x: 'Lyfið getur gert síðkomna hreyfitruflun verri.', b: 'GG 438' },
    { id: 'frahvarf', n: 'Ef hætt er skyndilega', p: [0.1, 7.25, 0.7], tala: 'Kemur fyrir', h: 'Asetýlkólín kemur af krafti', x: 'Ef lyfinu er hætt skyndilega geta komið líflegir draumar, martraðir og meiri hreyfitruflanir.', b: 'GG 438' },
  ],
  spurn: [
    { q: 'Hvers vegna dregur bíperíden úr hreyfitruflunum af geðrofslyfjum?', o: ['Það lokar múskarínviðtökum og jafnar dópamín og asetýlkólín', 'Það örvar dópamínviðtaka', 'Það eykur GABA', 'Það lokar natríumgöngum'], x: 'Jafnvægið í rákakjarnanum lagast.', b: 'RD 599' },
  ],
}
