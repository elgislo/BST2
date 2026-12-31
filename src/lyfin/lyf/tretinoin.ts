import type { Lyfjagogn } from '../gerd'

export const tretinoin: Lyfjagogn = {
  id: 'tretinoin', n: 'Tretínóín', efni: 'Tretínóín (all-trans retínósýra)', flokkur: 'hud', lina: 'Þrymlabólur', litur: '#ffc85a', stadbundid: 'Krem verkar þar sem það er borið á', form: { virkt: 'Tretínóín', ovirkt: 'Brotið af ljósi' },
  systur: [['Adapalen'], 'RD 363'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borið á húðina að kvöldi', x: 'Lyfið brotnar niður í ljósi og er því borið á fyrir svefn. Bensóýlperoxíð eyðir því líka, svo þau eru ekki borin á samtímis.', b: 'GG 1810', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'kjarni', n: 'Húðfrumurnar', h: 'Lítið fer út í blóðið', x: 'Lyfið smýgur inn í frumur húðarinnar og sest á viðtaka í kjarnanum. Svo lítið fer í blóðið að A-vítamín í blóði breytist ekki.', b: 'GG 1809, 1810', vegur: 'hud', merki: 'Húðfrumurnar', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið stýrir genum húðfrumna', x: 'Tretínóín er virka form A-vítamíns. Það sest á RAR-viðtaka, sem para sig við RXR og setjast á DNA. Fruman les þá gen sem stýra því hvernig húðfrumur þroskast og skipta sér.', b: 'GG 1795, 1809', r: ['tretbygg'], an: ['Hársekkurinn stíflast', 'Í þrymlabólum fjölga fitukirtlar sér, hornefni stíflar hársekkinn og bakteríur og bólga fylgja.', 'GG 1809'], lykill: [['#ffd24a', 'Tretínóín'], ['#7ce0ff', 'RNA, afrit af geni']], smatt: 'Raunveruleg bygging þess hluta RAR-gamma sem heldur í tretínóín. Annar viðtakinn í parinu, DNA og hin próteinin eru einfölduð.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'tretinoin', teg: 'kjarni', fylgd: true, skali: 0.86, y: 0.95, litir: ['#d0a860', '#6a4a1e', '#f0dcb0'], n: ['RAR-viðtaki', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['Tretínóín', 60], inni: 'Kjarni húðfrumu' },
  ahrif: [
    { id: 'andlit', n: 'Húðin', p: [0.3, 6.5, 0.8], hl: 90, d: 8, m: 'Færri fílapenslar', an: { h: 'Stíflaðir hársekkir', x: 'Fílapenslar eru hársekkir sem hornefni og fita hafa stíflað.', b: 'GG 1809' }, med: { h: 'Hornefnið losnar', x: 'Lyfið leiðréttir hornmyndun í hársekknum, fækkar bakteríum og dregur úr bólgu. Það gagnast best á bólur án bólgu.', b: 'GG 1809' } },
    { id: 'hrukkur', n: 'Fínar hrukkur', p: [-0.3, 6.6, 0.8], hl: -90, m: 'Minni sólarskaði', med: { h: 'Leðurhúðin verst', x: 'Lyfið hemur boðprótein sem annars kveikir á ensímum sem brjóta niður bandvef eftir útfjólublátt ljós.', b: 'GG 1809, 1810' } },
    { id: 'blod', n: 'Hvítblæði', p: [0.25, 3.8, 0.6], hl: -90, lif: ['hjarta'], m: 'Í töflum við APL', med: { h: 'Krabbameinsfrumurnar þroskast', x: 'Í einni gerð bráðs hvítblæðis, APL, er RAR-alfa gallað og bælir genin áfram. Mikið tretínóín losar bælinguna og frumurnar þroskast eðlilega.', b: 'GG 1722' } },
  ],
  auka: [
    { id: 'erting', n: 'Roði og flögnun', p: [0.3, 6.5, 0.8], h: 'Algengast í byrjun', x: 'Húðin roðnar, flagnar og svíður. Það minnkar oft með tímanum og með rakakremi.', b: 'GG 1810' },
    { id: 'sol', n: 'Sólbruni', p: [-0.3, 6.6, 0.8], h: 'Húðin þolir sól verr', x: 'Hún verður viðkvæmari fyrir útfjólubláu ljósi og brennur auðveldar.', b: 'GG 1810' },
    { id: 'medganga', n: 'Meðganga', p: [-0.1, -0.1, 0.25], h: 'Forðast á meðgöngu', x: 'Lítið fer í blóðið, en retínóíð í töflum valda fósturskaða.', b: 'GG 1809, 1810' },
  ],
  spurn: [
    { q: 'Á hvaða viðtaka sest tretínóín?', o: ['RAR í kjarnanum', 'Beta-2-viðtaka', 'Estrógenviðtaka', 'Histamínviðtaka'], x: 'RAR parar sig við RXR og stýrir genum.', b: 'GG 1809' },
    { q: 'Af hverju er lyfið borið á að kvöldi?', o: ['Það brotnar niður í ljósi', 'Húðin er þynnri á nóttunni', 'Það veldur syfju', 'Fitukirtlarnir sofa'], x: 'Tretínóín er viðkvæmt fyrir ljósi.', b: 'GG 1810' },
  ],
}
