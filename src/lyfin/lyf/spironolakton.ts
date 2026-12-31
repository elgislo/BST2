import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffd24a', NA = '#ff9a5a', KA = '#b98aff', ALD = '#5fd8a0', BOD = '#7ce0ff'
const TOP = 'Fólk með hjartabilun, fylgt í um 3 ár. 1.722 fengu lyfið og 1.723 lyfleysu.', SAFA = 'Konur með þrymlabólur í 24 vikur. 201 fékk lyfið og 209 lyfleysu.'

export const spironolakton: Lyfjagogn = {
  id: 'spironolakton', n: 'Spírónólaktón', efni: 'Spírónólaktón', serheiti: ['Aldactone'], flokkur: 'hjarta', lina: 'Hjartabilun, bjúgur og háþrýstingur', litur: LYF,
  systur: [['Eplerenón'], 'RD 299'],
  ferd: [
    munnur('Taflan er gleypt', 'Lyfið er forlyf að hluta. Lifrin býr til fleiri virk efni úr því.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Um 65% komast áfram', x: 'Lyfið frásogast aðeins að hluta.', b: 'GG 694', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Ný virk efni verða til', x: 'Lifrin breytir lyfinu í nokkur efni. Þau verka líka og endast lengur.', b: 'GG 693, 694', r: ['spikin'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Mest af lyfinu hangir á próteinum í blóðinu.'),
    { id: 'nyru', n: 'Nýru', h: 'Kemur úr blóðinu', x: 'Flest þvagræsilyf verka innan úr þvagpíplunni. Þetta fer beint úr blóðinu inn í frumurnar.', b: 'GG 693', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið situr í sæti hormónsins', x: 'Viðtakinn nær ekki að kveikja á genum á meðan.', b: 'GG 693; RD 392', r: ['spibygg'], an: ['Aldósterón kveikir á genum', 'Það sest í viðtaka inni í frumunni. Saman fara þau í kjarnann og kveikja á genum.', 'GG 692, 693'], lykill: [[ALD, 'Aldósterón'], [BOD, 'Boð til gena']], smatt: [['Raunveruleg bygging úr mönnum með spírónólaktóni, skorin í tvennt.', ['spibygg']]] },
    { t: 'Safnpíplan', g: 'vefur', sena: 'Safnpipla', horn: { fra: [1, 1.2, 14.5], a: [0.45, 0, 0] }, ked: 'pipla', h: 'Saltið fer út en kalíum situr eftir', x: 'Vatn fylgir saltinu og þvagið eykst. Verkunin er mest þegar mikið er af aldósteróni.', b: 'GG 693, 694; RD 389', an: ['Nýrun spara salt', 'Aldósterón fjölgar göngum og dælum fyrir natríum. Það fer aftur í blóðið og kalíum fer út í staðinn.', 'Gu 337; RD 387'], lykill: [[NA, 'Natríum'], [KA, 'Kalíum'], [ALD, 'Aldósterón'], [BOD, 'Boð frá genum'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Göngin, dælan og viðtakinn eru raunverulegar byggingar en stækkaðar mikið.', ['spienac', 'pdb']]] },
    { t: 'Systurviðtakar', g: 'vefur', sena: 'Systkini', horn: { fra: [1, 1.1, 13.5], a: [0.45, -0.1, 0] }, h: 'Lyfið slæðist í hina líka', x: 'Það lokar sumum viðtökum fyrir kynhormón. Þaðan koma eymsli í brjóstum og truflun á blæðingum.', b: 'GG 694', an: ['Þrír líkir viðtakar', 'Aldósterón, andrógen og prógesterón eru öll sterahormón. Viðtakar þeirra eru af sömu ætt.', 'RD 299; GG 694'], lykill: [[ALD, 'Aldósterón'], ['#6ab8ff', 'Andrógen'], ['#ff8ad0', 'Prógesterón'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunverulegar byggingar úr mönnum. Fjöldi setinna viðtaka er valinn til að sýna muninn, ekki mældur.', ['pdb']]] },
    { t: 'Dagurinn', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Lyfið hverfur en verkunin ekki', hluti: 'Dagur', timi: { eining: 'klukka', max: 15.5, bil: [
      { fra: 0, x: 'Tafla er tekin klukkan 8. Mest er af lyfinu í blóði eftir um klukkutíma.', r: ['spikin'], lysa: [{ id: 'lifur', texti: 'Lifrin breytir lyfinu', hlid: -90 }] },
      { fra: 2.5, x: 'Lyfið sjálft helmingast á 1,6 tímum. Virku efnin taka við.', b: 'GG 693, 694', r: ['spikin'], lysa: [{ id: 'nyru', texti: 'Viðtakar lokaðir', hlid: 90 }] },
      { fra: 8, x: 'Kanrenón er eitt virku efnanna. Það helmingast á um 16 tímum og endist því til næsta dags.', b: 'GG 693', lysa: [{ id: 'nyru', texti: 'Virk efni enn að verki', hlid: 90 }] },
    ] }, smatt: 'Kúrfurnar eru reiknaðar út frá helmingunartíma og eru einfaldaðar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { pipla: [['Aldósterón sest í viðtakann.', 'Kjarninn sendir boð.', 'Göngum og dælum fjölgar.', 'Natríum og vatn fara í blóðið, kalíum út.'], ['Lyfið sest í viðtakann.', 'Boðin úr kjarnanum þagna.', 'Göngum og dælum fækkar.', 'Natríum og vatn fara út, kalíum situr eftir.']] },
  mark: { skra: 'spironolakton', teg: 'blokki', skali: 0.72, y: 0.35, litir: ['#6fae7a', '#2a5a3a', '#bfe0c4'], n: ['Aldósterónviðtaki', [-1.4, 1.5, 0.6], -60], inn: [ALD, 'Aldósterón'], ut: [BOD, 'Boð til gena'], lyf: ['Spírónólaktón', 60] },
  ahrif: [
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 110, lif: ['hjarta'], m: 'Færri dauðsföll', an: { h: 'Aldósterón leggst á veikt hjarta', x: 'Í hjartabilun hækkar það. Þá safnast vökvi og í dýratilraunum myndaðist örvefur í hjartanu.', b: 'RD 305', r: ['spiorvefur'] }, med: { h: '35 í stað 46 af 100', x: 'Svo margir með slæma hjartabilun létust á tveimur árum. Minna gagn sést þegar hjartað dælir nær eðlilega.', r: ['spirales', 'spiipd'] } },
    { id: 'thryst', n: 'Blóðþrýstingur', p: [-0.35, 4.75, 0.1], hl: -90, sv: 'aedar', d: 11, m: 'Þrýstingur lækkar', an: { h: 'Salt og vatn hækka þrýstinginn', x: 'Hjá sumum dugar ekki að taka þrjú lyf við háþrýstingi.', r: ['spipath'] }, med: { h: 'Um 9 mmHg lægri', x: 'Það var munurinn á lyfleysu hjá fólki sem tók þegar þrjú önnur lyf.', r: ['spipath'] } },
    { id: 'nyrun', n: 'Nýru', p: [0.72, 1.8, 0.1], hl: 80, lif: ['nyru'], m: 'Meira salt út', an: { h: 'Salti er haldið eftir', x: 'Ef nýrnahettur losa of mikið aldósterón safnast salt og vatn og kalíum tapast.', b: 'GG 695, 771' }, med: { h: 'Bjúgur minnkar', x: 'Lyfið er oft notað með öðrum þvagræsilyfjum. Þá tapast minna kalíum.', b: 'GG 695' } },
    { id: 'hud', n: 'Húð', p: [0.25, 6.75, 0.6], hl: 90, sv: 'blettur', d: 9, m: 'Færri bólur', an: { h: 'Andrógen örva fitukirtla', x: 'Fitan getur stíflað hársekki. Þá myndast þrymlabólur.', b: '99' }, med: { h: 'Kom fram eftir 24 vikur', x: 'Þá sögðu 82 af 100 konum að húðin væri betri. Á lyfleysu voru þær 63. Lyfið getur líka dregið úr hárvexti í andliti.', r: ['spisafa', 'spihar'] } },
  ],
  auka: [
    { id: 'kalium', n: 'Hátt kalíum', p: [0.1, 4.05, 0.85], alv: true, ley: 9, lyf: 19, hopur: TOP, rh: ['spitopcat'], h: 'Getur truflað hjartsláttinn', x: 'Kalíum fer síður út með þvagi. Hættan er meiri ef nýrun eru veik eða ef ACE-hemill er tekinn með. Fylgst er með því með blóðprufum.', b: 'GG 694, 695', r: ['spikali'] },
    { id: 'brjost', n: 'Brjóstastækkun hjá körlum', p: [-0.6, 4.3, 0.75], ley: 1, lyf: 10, hopur: 'Karlar með slæma hjartabilun, fylgt í um 2 ár. Stækkun eða verkur í brjóstum.', rh: ['spirales'], h: 'Lyfið lokar andrógenviðtökum', x: 'Þá vega estrógen þyngra í brjóstvefnum. Kynlöngun getur líka minnkað.', b: 'GG 694, 695; RD 299' },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 12, lyf: 20, hopur: SAFA, rh: ['spisafa'], h: 'Algengari en á lyfleysu', x: 'Verkirnir voru oftast vægir.', b: 'GG 695', r: ['spisafa'] },
    { id: 'svimi', n: 'Svimi', p: [-0.3, 7.45, 0.5], ley: 12, lyf: 19, hopur: SAFA, rh: ['spisafa'], h: 'Minni vökvi í æðunum', x: 'Þá getur blóðþrýstingur fallið þegar staðið er upp. Munurinn gæti þó verið tilviljun.', r: ['spisafa'] },
    { id: 'blaed', n: 'Óreglulegar blæðingar', p: [0, 0.45, 0.8], tala: '72 af 100', hopur: '54 manns á stórum skammti vegna hárvaxtar eða þrymlabólna. Enginn samanburðarhópur.', rh: ['spitol'], h: 'Verkar á hormónaviðtaka', x: 'Lyfið sest líka í viðtaka fyrir prógesterón og andrógen. Í nýrri rannsókn á minni skammti var munurinn á lyfleysu lítill.', b: 'GG 694, 695', r: ['spisafa'] },
    { id: 'magi', n: 'Ógleði og magaóþægindi', p: KVID, ley: 8, lyf: 11, hopur: SAFA, rh: ['spisafa'], h: 'Lyfið getur ert magann', x: 'Niðurgangur og magasár hafa líka sést. Munurinn hér gæti verið tilviljun.', b: 'GG 695' },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], alv: true, tala: 'Fáar rannsóknir á fólki', h: 'Gæti truflað þroska drengja', x: 'Andrógen móta kynfæri drengja. Í dýratilraunum urðu karlkyns ungar kvenlegri. Því er lyfið ekki ráðlagt á meðgöngu.', r: ['spimed'] },
  ],
  spurn: [
    { q: 'Hvers vegna hækkar kalíum í blóði á spírónólaktóni?', o: ['Safnpíplan skilar minna kalíum út', 'Lyfið inniheldur kalíum', 'Lifrin framleiðir kalíum', 'Þarmarnir hætta að taka upp natríum'], x: 'Natríum sem fer inn í frumurnar knýr kalíum út. Lyfið dregur úr hvoru tveggja.', b: 'RD 389; GG 694' },
    { q: 'Hvar er viðtakinn sem lyfið lokar?', o: ['Inni í frumunni', 'Utan á rauðum blóðkornum', 'Í þvagblöðrunni', 'Í himnu hvatbera'], x: 'Aldósterón er sterahormón. Það kemst inn um himnuna og finnur viðtaka sinn þar.', b: 'GG 692, 693' },
    { q: 'Hvers vegna geta karlar fengið stærri brjóst af lyfinu?', o: ['Það lokar líka andrógenviðtökum', 'Það safnar fitu í brjóst', 'Það breytist í estrógen', 'Það eykur prólaktín'], x: 'Viðtakar sterahormóna eru líkir. Eplerenón er skylt lyf sem sest síður í þá.', b: 'GG 694' },
    { q: 'Lyfið helmingast á 1,6 tímum. Hvers vegna verkar það samt allan daginn?', o: ['Lifrin býr til virk efni sem endast lengur', 'Það festist varanlega við viðtakann', 'Það geymist í beinum', 'Nýrun framleiða það aftur'], x: 'Kanrenón er eitt þeirra. Það helmingast á um 16 tímum.', b: 'GG 693, 694' },
  ],
}
