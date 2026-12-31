import { HOFUD, LAERI, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#c89a6a', HEILI: [number, number, number] = [0.1, 7.6, 0.6]

export const kaffin: Lyfjagogn = {
  id: 'kaffin', n: 'Kaffín', efni: 'Kaffín (koffín)', flokkur: 'heili', lina: 'Örvandi efni og öndunarhlé fyrirbura', litur: LYF,
  ferd: [
    { ...munnur('Drykkur eða tafla', 'Kaffín er í kaffi, te og gosdrykkjum og í sumum verkjalyfjum.'), b: 'Me 456, 459' },
    { id: 'tharmar', n: 'Smágirni', h: 'Nær allt sogast upp', x: 'Upptakan byrjar í maganum en fer mest fram í smágirni. Á hálftíma til klukkutíma er nær allt komið í blóðið.', b: 'Me 456', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifrin', h: 'Brotnar niður á nokkrum klukkutímum', x: 'Ensímið CYP1A2 í lifrinni brýtur kaffín niður. Magnið í blóði helmingast að meðaltali á um 4 klukkutímum, en það er mjög misjafnt. Reykingar hraða niðurbrotinu og á meðgöngu hægist á því. Sá sem drekkur kaffi oft yfir daginn safnar því kaffíni í blóðið.', b: 'Me 456; RD 134', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.5, lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heilinn', h: 'Stíflar adenósínviðtaka', x: 'Í heilanum sest kaffín í viðtaka fyrir adenósín og dregur úr hemlandi áhrifum þess.', b: 'Me 460, 461; RD 231', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Nær ekkert fer óbreytt út', x: 'Aðeins 1 til 2% fara óbreytt út. Um 95% niðurbrotsefnanna fara út með þvagi.', b: 'Me 456', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Adenósín kemst ekki að', x: 'Kaffín líkist adenósíni og sest í viðtaka þess án þess að virkja hann. Hemlunin minnkar og árvekni eykst. Við magn úr einum eða fáum bollum eru þetta einu áhrifin sem skipta máli. Önnur áhrif kaffíns, eins og á kalsíum í vöðvafrumum, koma fyrst fram við eitrun.', b: 'Me 460; RD 55, 229, 231', r: ['teobygg'], an: ['Adenósín hemlar', 'Adenósín verkar á A1- og A2A-viðtaka og dregur úr virkni margra taugafrumna í heilanum.', 'RD 231; Me 461'], smatt: [['Raunveruleg bygging A2A-adenósínviðtaka úr mönnum með kaffíni, skorin í tvennt. Viðtakanum var breytt lítillega svo hann héldist stöðugur.', ['teobygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'kaffin', teg: 'blokki', skali: 0.8, y: 0, himna: 1.5, litir: ['#c8a888', '#5a4028', '#eadccc'], n: ['A2A-viðtaki', [1.3, 0.8, 0.3], 60], inn: ['#ffe27a', 'Adenósín'], ut: ['#ff9a6a', 'Boð'], lyf: ['Kaffín', -120], uti: 'Utan frumu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'heili', n: 'Heilinn', p: HEILI, hl: 90, lif: ['heili'], d: 9, m: 'Meiri árvekni', an: { h: 'Þreyta', x: 'Eftir svefnleysi eða langan vinnudag dregur úr athygli og einbeitingu.', b: 'Me 457' }, med: { h: 'Meiri árvekni og einbeiting', x: 'Kaffín eykur árvekni og bætir einbeitingu, mest hjá þreyttum og eldra fólki. Í rannsóknum bætti það athygli líka hjá þeim sem drekka ekki kaffi, svo það er ekki bara að laga fráhvarf.', b: 'Me 457' } },
    { id: 'fyrirburar', n: 'Öndunarhlé fyrirbura', p: [0.3, 4.6, 0.6], hl: -90, lif: ['lungu'], d: 9, m: 'Færri þurftu öndunarvél', an: { h: 'Öndunin stöðvast', x: 'Hjá fyrirburum er öndunarstjórnin óþroskuð og öndun getur stöðvast um stund.', b: 'Me 459' }, med: { h: 'Reglulegri öndun', x: 'Í 6 rannsóknum á 959 fyrirburum brást meðferð sjaldnar á kaffíni eða þeófýllíni en án þeirra, og færri þurftu öndunarvél.', b: 'Me 459', r: ['kaffapn', 'kaffebm'] } },
    { id: 'verkir', n: 'Með verkjalyfjum', p: HOFUD, hl: -90, d: 7, m: 'Eykur verkjastillingu', med: { h: 'Væg verkjastilling', x: 'Kaffín dregur sjálft lítillega úr verkjum og eykur áhrif parasetamóls og asetýlsalisýlsýru. Því er það í sumum verkjalyfjum.', b: 'Me 459' } },
    { id: 'ithrottir', n: 'Íþróttir', p: LAERI, hl: 90, d: 7, m: 'Lítil bót', med: { h: 'Lítil en marktæk bót', x: 'Rannsóknir hafa fundið lítinn ávinning bæði í þolgreinum, eins og hlaupi og hjólreiðum, og í stuttum og hörðum átökum.', b: 'Me 457, 458' } },
  ],
  auka: [
    { id: 'kvidi', n: 'Kvíði og órói', p: HOFUD, tala: 'Við mikið magn', h: 'Spenna, skjálfti og kvíði', x: 'Mikið kaffín veldur spennu og kvíða. Fólk með felmtursröskun er sérstaklega viðkvæmt og getur fengið kvíðakast.', b: 'Me 457' },
    { id: 'svefn', n: 'Svefn', p: HEILI, tala: 'Tíðni ekki gefin upp', h: 'Truflar svefn', x: 'Sérstaklega hjá eldra fólki og ef það er drukkið stuttu fyrir svefn. Sá sem drekkur mikið kaffi fær þol og sefur betur af sama magni.', b: 'Me 457, 458' },
    { id: 'frahvarf', n: 'Fráhvarf', p: HOFUD, tala: 'Algengt hjá reglulegum notendum', h: 'Höfuðverkur og þreyta', x: 'Sá sem drekkur kaffi daglega og sleppir því fær oft höfuðverk, syfju, þreytu og verri einbeitingu. Einkennin hverfa á nokkrum dögum. Kaffín telst samt ekki ávanabindandi á sama hátt og fíkniefni.', b: 'Me 458' },
    { id: 'eitrun', n: 'Hjarta', p: HJ, alv: true, tala: 'Við mjög mikið magn', h: 'Kaffíneitrun', x: 'Eftir mjög mikið kaffín koma eirðarleysi, svefnleysi, hraður hjartsláttur, vöðvakippir og óþægindi í maga.', b: 'Me 459' },
    { id: 'magi', n: 'Magi', p: MAGI, tala: 'Tíðni ekki gefin upp', h: 'Meiri magasýra', x: 'Kaffín örvar framleiðslu magasýru.', b: 'RD 400' },
  ],
  spurn: [
    { q: 'Hvernig eykur kaffín árvekni?', o: ['Það stíflar adenósínviðtaka', 'Það losar dópamín eins og amfetamín', 'Það hamlar niðurbroti cAMP við venjulegt magn', 'Það opnar kalsíumgöng'], x: 'Hin áhrifin koma fyrst fram við eitrun.', b: 'Me 460' },
    { q: 'Hvað hraðar niðurbroti kaffíns?', o: ['Reykingar', 'Meðganga', 'Svefn', 'Mjólk'], x: 'Á meðgöngu hægist á niðurbrotinu.', b: 'Me 456' },
    { q: 'Af hverju fær fólk höfuðverk ef það sleppir morgunkaffinu?', o: ['Fráhvarf', 'Of mikið kaffín', 'Ofnæmi', 'Lágur blóðsykur'], x: 'Einkennin hverfa á nokkrum dögum.', b: 'Me 458' },
  ],
}
