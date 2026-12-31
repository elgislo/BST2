import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const LYF = '#f2b84b', HUD: [number, number, number] = [0.3, 6.6, 0.75]

export const fusidin: Lyfjagogn = {
  id: 'fusidin', n: 'Fúsidínsýra', efni: 'Fúsidínsýra', heiti: 'Fúsidínsýra', flokkur: 'syking', lina: 'Sýkingar af stafýlókokkum í húð', litur: LYF, stadbundid: 'Kremið verkar á húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Krem á sýkta húð', x: 'Fúsidínsýra er oftast borin á húðina sem krem, eða sett í augun sem dropar. Hún er líka til í töflum. Þá er hún alltaf gefin með öðru sýklalyfi, því annars verða bakteríurnar fljótt ónæmar.', b: 'RD 671', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'bakteria', n: 'Bakterían', h: 'Próteinsmíðin stöðvast', x: 'Lyfið fer inn í bakteríuna og festir hjálparprótein netkornsins, EF-G, svo það losnar ekki eftir að hafa ýtt mRNA einu skrefi áfram. Netkornið stendur fast og bakterían hættir að búa til prótein.', b: 'RD 653, 671', r: ['fusbygg'], vegur: 'hud', merki: 'Bakterían', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'gram', n: 'Hverjar hún hittir', h: 'Aðeins gram-jákvæðar bakteríur', x: 'Ytri himna gram-neikvæðra baktería hleypir lyfinu ekki inn. Það verkar því aðallega á gram-jákvæðar bakteríur eins og stafýlókokka.', b: 'RD 661, 671', r: ['fusbygg'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Netkornið', g: 'mark', h: 'EF-G festist á netkorninu', x: 'Fúsidínsýra sest í vasa milli EF-G og stóru einingar netkornsins. EF-G kemst ekki burt og næsta amínósýra kemst ekki að. Próteinsmíðin stöðvast.', b: 'RD 653, 671', r: ['fusbygg'], an: ['EF-G ýtir smíðinni áfram', 'Eftir hverja amínósýru færir EF-G mRNA og tRNA eitt skref í netkorninu og losnar svo.', 'RD 653', ['fusbygg']], smatt: [['Raunveruleg bygging af hluta netkorns úr Staphylococcus aureus með EF-G og fúsidínsýru. Aðeins svæðið næst lyfinu er sýnt.', ['fusbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'fusidin', teg: 'kyrr', skali: 1, y: 0, litir: ['#c9a070', '#5e3e1c', '#f0dcc0'], n: ['EF-G og netkorn', [0.9, 1.3, 0.4], 60], inn: [LYF, 'Fúsidínsýra'], lyf: ['Fúsidínsýra', -120] },
  ahrif: [
    { id: 'hud', n: 'Húð', p: HUD, hl: 90, sv: 'blettur', d: 9, m: 'Impetigo grær oftar', an: { h: 'Sýking í yfirborði húðarinnar', x: 'Impetigo er bakteríusýking í efsta lagi húðarinnar, algengust hjá börnum. Stafýlókokkar valda henni oft.', r: ['fusimpet'] }, med: { h: 'Rúmlega tvöfalt fleiri læknuðust', x: 'Í sex rannsóknum með 575 manns læknuðust rúmlega tvöfalt fleiri með sýklalyfjakremi en lyfleysu. Fúsidínsýra og mupírósín reyndust jafngóð, og jafngóð eða betri en töflur þegar sýkingin er ekki útbreidd.', r: ['fusimpet'] } },
  ],
  auka: [
    { id: 'hud', n: 'Kláði eða sviði', p: HUD, kort: 'hud', tala: 'Fátítt', hopur: 'Rannsóknir á kremum við impetigo', rh: ['fusimpet'], h: 'Oftast vægt', x: 'Fáir fengu aukaverkanir af kremunum og flestar voru vægar, til dæmis kláði eða sviði.', r: ['fusimpet'] },
    { id: 'onaemi', n: 'Ónæmi baktería', p: HUD, kort: 'hud', tala: 'Vaxandi', h: 'Bakteríurnar læra á lyfið', x: 'Ónæmi kemur fljótt fram ef lyfið er gefið eitt og sér í töflum. Bakteríur sem valda impetigo verða víða ónæmari fyrir algengum sýklalyfjum.', b: 'RD 671', r: ['fusimpet'] },
    { id: 'magi', n: 'Meltingartruflanir af töflum', p: MAGI, tala: 'Nokkuð algengt', h: 'Aðeins þegar lyfið er gleypt', x: 'Töflurnar valda oft óþægindum í meltingarvegi. Útbrot og gula geta líka komið fram.', b: 'RD 671' },
  ],
  spurn: [
    { q: 'Hvernig stöðvar fúsidínsýra bakteríuna?', o: ['Hún festir EF-G á netkorninu', 'Hún brýtur frumuvegginn', 'Hún skemmir DNA', 'Hún stíflar himnuna'], x: 'Netkornið stendur fast og próteinsmíðin stöðvast.', b: 'RD 671' },
    { q: 'Af hverju er fúsidínsýra í töflum gefin með öðru sýklalyfi?', o: ['Annars verða bakteríurnar fljótt ónæmar', 'Hún frásogast ekki ein', 'Hún er of sterk ein', 'Hún skemmir lifrina ein'], x: 'Ónæmi kemur fljótt ef hún er gefin ein.', b: 'RD 671' },
    { q: 'Á hvaða bakteríur verkar fúsidínsýra?', o: ['Gram-jákvæðar, eins og stafýlókokka', 'Gram-neikvæðar', 'Allar bakteríur', 'Aðeins loftfælnar'], x: 'Ytri himna gram-neikvæðra hleypir henni ekki inn.', b: 'RD 661, 671' },
  ],
}
