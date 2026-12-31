import { HOFUD, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur } from '../gogn'

const LYF = '#ffd24a', ACH = '#9ad0ff', JON = '#7fb8ff'

export const nikotin: Lyfjagogn = {
  id: 'nikotin', n: 'Nikótínlyf', efni: 'Nikótín', serheiti: ['Nicorette', 'Nicotinell', 'NiQuitin'], flokkur: 'heili', lina: 'Að hætta að reykja', litur: LYF,
  ferd: [
    munnur('Tyggjó, tafla, úði eða plástur', 'Nikótín úr tyggjói og munnsogstöflum fer í gegnum slímhúð munnsins.'),
    { id: 'hud', n: 'Húð', h: 'Plásturinn gefur jafnt magn', x: 'Úr plástri fer nikótín hægt í gegnum húðina. Magnið í blóðinu hækkar á um sex klukkustundum og helst svo nokkuð jafnt í um 20 klukkustundir. Tyggjó og nefúði eru þar á milli.', b: 'RD 631', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Lægri toppar en af sígarettu', x: 'Nikótín sest á sömu viðtaka og úr reyk. Magnið hækkar þó hægar og nær ekki toppunum sem sígaretta gefur. Því dregur það úr fráhvörfum en gefur minni vímu.', b: 'GG 658; RD 631', vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Verður að kótíníni', x: 'Lifrin breytir mestu af nikótíninu í kótínín á einni til tveimur klukkustundum.', b: 'RD 632', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Nikótín opnar göngin', x: 'Nikótín sest í sætið sem er ætlað asetýlkólíni. Göngin í miðjunni opnast og jónir streyma inn í taugina. Á dópamínfrumum í miðheila losnar þá dópamín.', b: 'RD 176; Me 436, 437', r: ['nikbygg'], an: ['Heilinn saknar nikótíns', 'Þegar reykingum er hætt verða viðtakarnir tómir. Pirringur, kvíði, depurð og einbeitingarleysi koma og löngunin vex.', 'Me 441', ['nikfra']], lykill: [[ACH, 'Asetýlkólín'], [JON, 'Jónir'], [LYF, 'Nikótín', { medLyfi: true }]], smatt: [['Raunveruleg bygging nikótínviðtaka (α4β2) úr mönnum með nikótíni, skorin í tvennt. Sætin eru tvö en hér sést annað þeirra. Hve oft göngin opnast er einfaldað.', ['nikbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'nikotin', teg: 'bodgong', halft: 1, skali: 0.8, y: -1.1, himna: 1.35, gangur: 0.03, litir: ['#6f8fd8', '#2f4480', '#c2d0f2'], n: ['Nikótínviðtaki', [1.5, 2.2, 0.3], 60], inn: [JON, 'Jónir'], ut: [ACH, 'Asetýlkólín'], lyf: ['Nikótín', -25], kol: LYF, uti: 'Utan við taugina', inni: 'Inni í tauginni' },
  ahrif: [
    { id: 'longun', n: 'Löngun', p: [-0.3, 7.45, 0.5], hl: -90, lif: ['heili'], m: 'Vægari fráhvörf', an: { h: 'Heilinn saknar nikótíns', x: 'Pirringur, kvíði, depurð og einbeitingarleysi koma þegar nikótínið hverfur.', b: 'Me 441', r: ['nikfra'] }, med: { h: 'Minni fráhvörf', x: 'Lyfið heldur nikótíni í blóðinu svo fráhvörfin verða vægari. Þannig má minnka skammtinn smám saman.', b: 'GG 658' } },
    { id: 'haetta', n: 'Að hætta', p: [0.15, 6.99, 0.3], hl: 90, lif: ['heili'], m: 'Fleiri hætta að reykja', an: { h: 'Fáum tekst að hætta', x: 'Aðeins um fimmtungi tekst að hætta til frambúðar.', b: 'RD 632' }, med: { h: '50 til 60% meiri líkur', x: 'Í 133 rannsóknum á 64.640 manns voru fleiri hættir að reykja eftir hálft ár með nikótínlyfi en án þess. Plástur, tyggjó, töflur, innsogstæki og nefúði hjálpuðu öll.', r: ['nrtcoch'] } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: -90, lif: ['hjarta'], d: 9, m: 'Engin merki um fleiri hjartaáföll', an: { h: 'Nikótín herðir á hjartanu', x: 'Hjartað slær hraðar og blóðþrýstingur hækkar. Þol myndast fljótt.', b: 'RD 632' }, med: { h: 'Hjartaáföllum fjölgaði ekki', x: 'Í samantektinni sáust engin merki um að nikótínlyf yllu fleiri hjartaáföllum.', r: ['nrtcoch'] } },
  ],
  auka: [
    { id: 'erting', n: 'Erting', p: MUNN, tala: 'Algengt', h: 'Þar sem lyfið fer inn', x: 'Plástur getur ert húðina, og tyggjó og töflur slímhúð munnsins.', r: ['nrtcoch'] },
    { id: 'hjartslattur', n: 'Hjartsláttur', p: HJ, tala: 'Sjaldgæft', h: 'Hjartsláttur eða verkur fyrir brjósti', x: 'Þetta kom sjaldan fyrir, en oftar en án nikótíns. Alvarlegar aukaverkanir voru mjög sjaldgæfar.', r: ['nrtcoch'] },
    { id: 'fikn', n: 'Ávani', p: HOFUD, tala: 'Hjá sumum', h: 'Nikótín er áfram ávanabindandi', x: 'Nikótín veldur þoli og fíkn. Lyfið er því minnkað smám saman.', b: 'RD 632; GG 658' },
  ],
  spurn: [
    { q: 'Hvers vegna gefur nikótínplástur minni vímu en sígaretta?', o: ['Magnið í blóðinu hækkar hægar og nær ekki toppum', 'Plásturinn inniheldur annað efni', 'Nikótín úr plástri fer ekki til heilans', 'Plásturinn lokar viðtakanum'], x: 'Hann gefur jafnt magn allan daginn.', b: 'GG 658; RD 631' },
    { q: 'Hvar sest nikótín?', o: ['Á viðtaka sem er ætlaður asetýlkólíni', 'Á dópamínviðtaka', 'Á ópíóíðviðtaka', 'Í lifrinni'], x: 'Göngin opnast og jónir streyma inn.', b: 'RD 176' },
    { q: 'Í hvað breytir lifrin nikótíni?', o: ['Kótínín', 'Dópamín', 'Asetýlkólín', 'Kortisól'], x: 'Það gerist á einni til tveimur klukkustundum.', b: 'RD 632' },
  ],
}
