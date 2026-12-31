import { HOFUD, KVID, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA, THVAG, type Braut } from '../gogn'

type P3 = [number, number, number]
const LYF = '#7fe0b0', DOP = '#ff7ad0', HIS = '#ff8a5a', NOR = '#7fd4ff'
const VTA: P3 = [0.04, 6.84, -0.06], TMN: P3 = [0.05, 6.84, 0.04], NIGRA: P3 = [0.08, 6.85, -0.04]
const BOLDER = 'Fólk með geðhvörf II og þunglyndi í 8 vikur. 298 fengu lyfið og 214 lyfleysu.'
const GEDROF: Braut = {
  id: 'gedrof', n: 'Geðrof', litur: DOP, efni: 'Dópamín', upp: { p: VTA, n: 'Miðheili' }, hlutar: ['djupkjarnar'],
  leidir: [[VTA, [0.07, 6.89, 0.1], [0.11, 6.94, 0.22], [0.13, 6.97, 0.3]], [VTA, [0.09, 6.92, 0.08], [0.16, 6.98, 0.18], [0.19, 7.03, 0.27]]],
  mark: [{ p: [0.15, 6.99, 0.29], r: [0.08, 0.08, 0.08], n: 'Randkerfið', hl: 60 }],
  an: { h: 'Of sterk boð', x: 'Í geðrofi losnar of mikið dópamín í þessari braut. Þá fær áreiti of mikið vægi og fólk getur heyrt raddir.', b: 'RD 593' },
  med: { h: 'Boðin dofna', x: 'Lyfið situr á hluta D2-viðtakanna. Það dregur úr röddum og ranghugmyndum.', b: 'RD 593; GG 431' },
}
const HREYFING: Braut = {
  id: 'hreyfing', n: 'Hreyfing', litur: '#ffb0e0', efni: 'Dópamín', upp: { p: NIGRA, n: 'Sortukjarni' }, hlutar: ['djupkjarnar', 'hreyfiborkur'],
  leidir: [[NIGRA, [0.1, 6.92, 0.05], [0.15, 6.99, 0.14], [0.2, 7.04, 0.2]], [NIGRA, [0.12, 6.92, 0], [0.2, 6.98, 0.04], [0.25, 7.03, 0.06]], [[-0.08, 6.85, -0.04], [-0.1, 6.92, 0.05], [-0.15, 6.99, 0.14], [-0.2, 7.04, 0.2]]],
  mark: [{ p: [0.21, 7.04, 0.13], r: [0.09, 0.09, 0.15], n: 'Djúpkjarnar', hl: 40 }, { p: [-0.21, 7.04, 0.13], r: [0.09, 0.09, 0.15] }],
  an: { h: 'Dópamín smyr hreyfingar', x: 'Þessi braut hjálpar til við að hefja hreyfingar og stöðva þær.', b: '249, 253' },
  med: { h: 'Nóg sleppur í gegn', x: 'Eldri geðrofslyf loka oft svo mörgum viðtökum hér að fólk stirðnar. Það gerist sjaldnar með quetíapíni.', b: 'GG 422, 431; RD 597, 599' },
}
const VAKA: Braut = {
  id: 'vaka', n: 'Vaka', litur: HIS, efni: 'Histamín', upp: { p: TMN, n: 'Undirstúka' }, hlutar: ['ennisblad', 'hvirfilblad', 'hreyfiborkur', 'undirstuka'],
  leidir: [[TMN, [0.09, 6.95, 0.2], [0.14, 7.02, 0.42], [0.2, 7.12, 0.6]], [TMN, [0.09, 7, 0.08], [0.17, 7.3, 0.2], [0.24, 7.6, 0.25]], [TMN, [0.09, 7, -0.1], [0.2, 7.35, -0.2], [0.26, 7.65, -0.25]]],
  mark: [{ p: [0.2, 7.12, 0.6], r: [0.12, 0.2, 0.1] }, { p: [0.25, 7.6, 0.22], r: [0.12, 0.08, 0.16], n: 'Heilabörkur', hl: 40 }, { p: [0.26, 7.63, -0.25], r: [0.12, 0.08, 0.16] }],
  an: { h: 'Histamín heldur þér vakandi', x: 'Frumur neðst í undirstúkunni senda histamín um heilabörkinn á daginn.', b: 'GG 384, 915' },
  med: { h: 'Vökuboðin þagna', x: 'Lyfið festist miklu betur við H1-viðtaka en D2-viðtaka. Þess vegna syfjar fólk.', b: 'GG 427; RD 577' },
}

export const quetiapin: Lyfjagogn = {
  id: 'quetiapin', n: 'Quetíapín', efni: 'Quetíapín', serheiti: ['Seroquel'], flokkur: 'heili', lina: 'Geðklofi og geðhvörf', litur: LYF,
  ferd: [
    munnur('Venjuleg tafla eða forðatafla', 'Úr forðatöflu losnar lyfið hægar.', ['quexr']),
    { id: 'tharmar', n: 'Þarmar', h: 'Hröð upptaka', x: 'Mest er af lyfinu í blóði eftir 1 til 2 tíma. Matur breytir litlu.', r: ['quekin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Nýtt virkt efni verður til', x: 'Ensímið CYP3A4 breytir hluta lyfsins í norquetíapín. Það verkar líka, en á fleiri staði.', b: 'GG 433', r: ['quenor'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Um 83% af lyfinu hanga á próteinum í blóðinu.', ['quekin']),
    { id: 'heili', n: 'Heili', h: 'Sest á margar gerðir viðtaka', x: 'Lyfið lokar viðtökum fyrir dópamín, histamín, noradrenalín og serótónín.', b: 'GG 427; RD 597', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á um 7 tímum', x: 'Lifrin brýtur nær allt lyfið niður. Um 73% fara út með þvagi og 21% með hægðum.', r: ['quekin'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'D2-viðtakinn', g: 'mark', h: 'Lyfið fyllir vasann', x: 'Dópamín kemst ekki að á meðan og boðið stöðvast.', b: 'GG 418; RD 593', an: ['Dópamín kveikir á viðtakanum', 'D2-viðtakinn situr í himnu taugafrumna. Dópamín sest í vasann og frumunni er gefið merki.', 'RD 593'], smatt: [['Myndin sýnir risperidón, ekki quetíapín. Engin opin bygging fannst með quetíapíni, svo hér er raunveruleg bygging úr mönnum með risperidóni, skyldu lyfi.', ['quebygg']]] },
    { t: 'Taugamótin', g: 'vefur', sena: 'Taugamot', horn: { fra: [1.2, 1.2, 13.5], a: [0.45, -0.3, 0] }, ked: 'mot', h: 'Sest laust og losnar fljótt', x: 'Lyfið heldur illa í D2-viðtakann. Talið er að þess vegna fylgi því sjaldan stirðleiki.', b: 'RD 598, 600', r: ['quelaus'], an: ['Dópamín ber boð á milli', 'Það losnar úr taugaenda og sest á D2-viðtaka hinum megin. Í geðrofi verða boðin of mörg.', 'RD 593'], lykill: [[DOP, 'Dópamín'], ['#8fb6e8', 'D2-viðtaki'], ['#fff3b0', 'Boð'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Viðtakarnir eru stækkaðir mikið og hreyfingin er hægari en í raun.' },
    { t: 'Magnið', g: 'vefur', sena: 'Vidtakar', horn: { fra: [1.2, 1.7, 14.5], a: [0.45, -0.1, 0] }, rofi: ['Lítið í blóði', 'Mikið í blóði'], h: 'Þá fyllast D2-viðtakarnir líka', x: 'Lyfið festist um 50 sinnum verr við D2-viðtaka en H1-viðtaka. Það þarf því mun meira af því til að draga úr geðrofi.', b: 'GG 427', an: ['Fyrst kemur syfjan', 'Örlítið af lyfinu nægir til að fylla H1-viðtaka. Þá hafa D2-viðtakarnir varla fundið fyrir því.', 'GG 427; RD 577'], lykill: [[LYF, 'Lyfið'], [HIS, 'Histamín'], [NOR, 'Noradrenalín'], [DOP, 'Dópamín']], smatt: 'Líkönin af H1 og D2 eru raunverulegar byggingar. Alfa-viðtakinn er af skyldri gerð. Fleiri viðtakar taka þátt en sjást hér.' },
    { t: 'Heilinn', g: 'heili' },
    { t: 'Dagurinn', g: 'timi', horn: { fra: [1.6, 7, 6.5], a: [0, 6.7, 0] }, h: 'Viðtakarnir tæmast á milli', hluti: 'Dagur', timi: { eining: 'klukka', max: 15.5, bil: [
      { fra: 0, x: 'Tafla er tekin klukkan 8. Lyfið streymir í heilann og sest á D2-viðtaka.', r: ['quekin'], lysa: [{ id: 'heili', texti: 'Viðtakar fyllast', hlid: 100 }] },
      { fra: 2, x: 'Um 60% D2-viðtakanna eru setnir. Það er nálægt því sem þarf til að draga úr geðrofi.', b: 'GG 431', r: ['quepet'], lysa: [{ id: 'heili', texti: 'Flestir viðtakar setnir', hlid: 100 }] },
      { fra: 5, x: 'Lyfið losnar jafnt og þétt. Dópamín kemst aftur að.', r: ['quepet'], lysa: [{ id: 'heili', texti: 'Viðtakar losna', hlid: 100 }] },
      { fra: 12, x: 'Eftir tólf tíma voru 0 til 27% viðtakanna setnir. Þá er næsta tafla tekin.', r: ['quepet'], lysa: [{ id: 'heili', texti: 'Næsta tafla', hlid: 100 }] },
    ] }, smatt: 'Mælt með heilaskanna hjá fáum sjúklingum. Kúrfan er einfölduð.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  brautir: [GEDROF, HREYFING, VAKA],
  kedjur: { mot: [['Taugaendinn losar mikið dópamín.', 'Það sest á D2-viðtakana.', 'Mörg boð fara áfram.', 'Áreiti fær of mikið vægi.'], ['Lyfið sest á D2-viðtaka.', 'Það losnar fljótt aftur.', 'Dópamín kemst að á milli.', 'Boðin verða færri en hverfa ekki.']] },
  mark: { skra: 'quetiapin', teg: 'blokki', skali: 0.95, y: 0.5, himna: 1.5, litir: ['#8f8ad8', '#3a3478', '#cfccf4'], n: ['D2-viðtaki', [1.2, 0.2, 0.4], 60], inn: [DOP, 'Dópamín'], ut: ['#ffe27a', 'Boð'], lyf: ['Risperidón, ekki quetíapín', -120], uti: 'Taugamótabil', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'gedrof', n: 'Geðrof', p: [0.3, 7.65, 0.5], hl: 90, lif: ['heili'], m: 'Raddir dofna', an: { h: 'Áreiti fær of mikið vægi', x: 'Í geðklofa getur fólk heyrt raddir eða sannfærst um hluti sem standast ekki.', b: 'RD 592, 593' }, med: { h: 'Minni einkenni en á lyfleysu', x: 'Þetta sást í samantekt á 402 rannsóknum á 32 geðrofslyfjum.', r: ['quenet'] } },
    { id: 'gedhvorf', n: 'Geðhvörf', p: [-0.35, 7.45, 0.6], hl: -90, lif: ['heili'], m: 'Sveiflur minnka', an: { h: 'Oflæti og þunglyndi á víxl', x: 'Í oflæti sefur fólk lítið og tekur áhættu. Þess á milli getur komið djúpt þunglyndi.', b: 'RD 620' }, med: { h: 'Verkar á báðar hliðar', x: 'Fleiri með oflæti svöruðu lyfinu en lyfleysu. Í þunglyndi varð 65 af 100 mun betra á 8 vikum en 49 á lyfleysu. Norquetíapín er talið eiga þátt í því.', b: 'GG 421', r: ['quemania', 'quebolder', 'quenor', 'quenet2'] } },
    { id: 'svefn', n: 'Svefn', p: [0, 6.75, 0.05], hl: -100, lif: ['heili'], sv: 'heilastofn', m: 'Lengri svefn', an: { h: 'Histamín heldur vöku', x: 'Það heldur heilaberkinum vakandi á daginn.', b: 'GG 384, 915' }, med: { h: 'Um 48 mínútum lengri', x: 'Aukaverkanir voru algengar og margir hættu. Lyfið er ekki samþykkt sem svefnlyf.', r: ['quesvefn'] } },
    { id: 'prolaktin', n: 'Prólaktín', p: [0.02, 6.6, 0.18], hl: 110, sv: 'blettur', d: 9, m: 'Hækkar ekki', an: { h: 'Dópamín heldur því niðri', x: 'Dópamín hemur losun prólaktíns úr heiladingli. Það hormón örvar mjólkurmyndun.', b: 'RD 600' }, med: { h: 'Ólíkt mörgum geðrofslyfjum', x: 'Önnur lyf geta lokað D2-viðtökum þar svo lengi að brjóstin stækka og mjólk myndast.', b: 'RD 597, 600' } },
  ],
  auka: [
    { id: 'munn', n: 'Munnþurrkur', p: [0, 6.35, 0.62], ley: 10, lyf: 32, hopur: BOLDER, rh: ['quebolder'], h: 'Boðin til munnvatnskirtla dofna', x: 'Lyfið lokar líka múskarínviðtökum. Asetýlkólín kveikir á munnvatni í gegnum þá.', b: 'GG 427; RD 597, 599' },
    { id: 'syfja', n: 'Syfja', p: HOFUD, ley: 8, lyf: 22, hopur: BOLDER, rh: ['quebolder'], h: 'H1-viðtakinn er lokaður', x: 'Sljóleiki var skráður sérstaklega og var líka algengari, 20 á móti 6 af 100.', b: 'RD 577', r: ['quebolder'], yfir: 'Oft. Þol myndast yfirleitt á dögum eða vikum.', ry: ['goodman'] },
    { id: 'svimi', n: 'Svimi', p: [-0.3, 7.45, 0.5], ley: 6, lyf: 13, hopur: BOLDER, rh: ['quebolder'], h: 'Æðarnar draga sig síður saman', x: 'Lyfið lokar α1-viðtökum á æðum. Þá fellur blóðþrýstingur þegar staðið er upp.', b: 'RD 186, 597' },
    { id: 'hreyf', n: 'Hreyfitruflanir', p: LAERI, ley: 6, lyf: 12, hopur: BOLDER, rh: ['quebolder'], h: 'Skjálfti, eirðarleysi eða stirðleiki', x: 'Eftir langa notkun geta komið ósjálfráðar hreyfingar í andlit sem ganga ekki alltaf til baka. Það gerðist hjá um 2,6% á ári á nýrri geðrofslyfjum.', b: 'RD 599', r: ['quetd'] },
    { id: 'haegd', n: 'Hægðatregða', p: KVID, ley: 4, lyf: 8, hopur: BOLDER, rh: ['quebolder'], h: 'Þarmarnir hægja á sér', x: 'Asetýlkólín knýr þarmana áfram. Lyfið dregur úr áhrifum þess.', b: 'RD 599' },
    { id: 'thyngd', n: 'Þyngdaraukning', p: [0.35, 1.3, 0.85], ley: 2, lyf: 7, hopur: 'Þyngdust um 7% eða meira á 8 vikum.', rh: ['quebolder'], h: 'H1-viðtakinn á líka þátt hér', x: 'Þegar honum er lokað í undirstúkunni eykst matarlyst. Kólesteról hækkaði líka miðað við lyfleysu.', b: 'GG 440', r: ['quethyngd', 'quemeta'] },
    { id: 'haetta', n: 'Hætt snögglega', p: HJ, tala: '13 lýsingar', hopur: 'Stakar lýsingar lækna í yfirlitsgrein.', rh: ['quehaetta'], h: 'Ógleði, óróleiki og svefnleysi', x: 'Einkennin komu þegar lyfinu var hætt hratt. Þau eru talin sjaldgæf.', r: ['quehaetta'] },
    { id: 'eldri', n: 'Eldra fólk með heilabilun', p: [0.1, 7.2, 0.65], alv: true, ley: 23, lyf: 35, af: 1000, hopur: '5.110 manns með heilabilun í 15 rannsóknum á nýrri geðrofslyfjum, flestar í 10 til 12 vikur. Talan sýnir hve margir létust.', rh: ['queheila'], h: 'Fleiri dóu en á lyfleysu', x: 'Talan á við nokkur geðrofslyf saman, ekki quetíapín eitt.', r: ['queheila'] },
    { id: 'nms', n: 'Illkynja sefunarheilkenni', p: [0, 3.4, 0.8], alv: true, tala: 'Mjög sjaldgæft', h: 'Hár hiti og stífir vöðvar', x: 'Þetta getur fylgt öllum geðrofslyfjum. Meðvitund skerðist og blóðþrýstingur sveiflast. Það er lífshættulegt og þá á að hringja í 112.', b: 'GG 266, 439; Go 215' },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], tala: '1,9 á móti 1,8 af 100', hopur: 'Fæðingargallar hjá 264 sem tóku lyfið og 886 sem tóku það ekki.', rh: ['quemed'], h: 'Enginn skýr munur sást', x: 'Hópurinn er of lítill til að útiloka litla aukningu.', r: ['quemed'] },
  ],
  spurn: [
    { q: 'Hvers vegna syfjar fólk af litlu magni af quetíapíni?', o: ['Lyfið festist best við H1-viðtaka', 'Það lækkar blóðsykur', 'Það lokar kalsíumgöngum', 'Það breytist í melatónín'], x: 'Histamín heldur heilanum vakandi. Lyfið lokar fyrir það löngu áður en D2-viðtakar fyllast.', b: 'GG 427; RD 577' },
    { q: 'Hvers vegna veldur quetíapín sjaldnar stirðleika en eldri geðrofslyf?', o: ['Það losnar fljótt af D2-viðtakanum', 'Það kemst ekki inn í heilann', 'Það eykur dópamín', 'Það styrkir vöðvana'], x: 'Dópamín kemst að á milli svo hreyfibrautin fær áfram boð. Þetta er helsta skýringin en ekki sú eina.', b: 'RD 598, 600', r: ['quelaus'] },
    { q: 'Af hverju getur fólk svimað þegar það stendur upp?', o: ['Lyfið lokar α1-viðtökum á æðum', 'Lyfið þynnir blóðið', 'Hjartað stöðvast stutta stund', 'Innra eyrað bólgnar'], x: 'Æðarnar dragast síður saman og blóðþrýstingurinn fellur.', b: 'RD 186, 597' },
    { q: 'Hvað er norquetíapín?', o: ['Virkt niðurbrotsefni úr lifrinni', 'Mótefni gegn lyfinu', 'Eldri útgáfa lyfsins', 'Boðefni í heilanum'], x: 'Það hindrar endurupptöku noradrenalíns. Það er talið skýra áhrif á þunglyndi.', b: 'GG 421, 433', r: ['quenor'] },
  ],
}
