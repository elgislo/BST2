import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA } from '../gogn'

const LYF = '#b8a6ff'

export const pyrimetamin: Lyfjagogn = {
  id: 'pyrimetamin', n: 'Pýrímetamín', efni: 'Pýrímetamín með súlfadoxíni eða súlfadíasíni', flokkur: 'syking', lina: 'Malaría og Toxoplasma', litur: LYF,
  systur: [['Trímetóprím', 'Prógúaníl'], 'RD 703'],
  ferd: [
    { ...munnur('Töflur', 'Pýrímetamín er alltaf gefið með súlfalyfi. Við malaríu er það súlfadoxín, við Toxoplasma súlfadíasín.'), b: '462; RD 703, 708' },
    { id: 'tharmar', n: 'Þarmar', h: 'Fer hægt en vel inn', x: 'Lyfið frásogast vel en hægt.', b: 'RD 703', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það helmingast á um fjórum dögum og verkar því lengi.'), b: '367; RD 703' },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], m: 'Sníkjudýrið fær ekki fólat', an: { h: 'Sníkjudýrið býr til eigið fólat', x: 'Malaríusníkillinn þarf fólat til að smíða DNA og skipta sér. Hann býr það til sjálfur.', b: 'RD 703' }, med: { h: 'Tvö skref stöðvuð í einu', x: 'Súlfalyfið stöðvar fólatsmíðina snemma. Pýrímetamín hemur ensímið DHFR síðar á sömu leið. Saman verka þau miklu betur en hvort fyrir sig. Pýrímetamín grípur fastar í ensím sníkjudýrsins en okkar.', b: 'RD 703; GG 1410' } },
    { id: 'born', n: 'Börn á regntíma', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Um þrír fjórðu færri köst', an: { h: 'Malaría á regntímanum', x: 'Ung börn veikjast oft og alvarlega þegar moskítóflugum fjölgar á regntímanum.', r: ['spsmc'] }, med: { h: 'Lyf gefið reglulega á regntíma', x: 'Í sjö rannsóknum í Vestur-Afríku fengu börn yngri en sex ára malaríulyf með reglulegu millibili. Þau fengu um þremur fjórðu færri malaríuköst. Oftast var gefið amódíakín með súlfadoxíni og pýrímetamíni.', r: ['spsmc'] } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Bólgan í heilanum hjaðnar', an: { h: 'Toxoplasma vaknar', x: 'Toxoplasma gondii getur legið í dvala í heilanum. Veikist ónæmiskerfið, til dæmis af alnæmi, vaknar það og veldur heilabólgu sem dregur til dauða án meðferðar.', b: 'GG 1421; RD 708' }, med: { h: 'Pýrímetamín og súlfadíasín', x: 'Saman eru þau aðalmeðferðin. Fólínsýruafleiðan leukovorín er gefin með til að verja beinmerg sjúklingsins.', b: 'GG 1421, 1467; RD 708' } },
  ],
  auka: [
    { id: 'blod', n: 'Blóðleysi', p: HJ, alv: true, tala: 'Við stóra skammta', h: 'Lyfið hemur líka ensím okkar', x: 'Í stórum skömmtum hemur lyfið DHFR í mönnum líka. Þá smíðar beinmergurinn of stór rauð blóðkorn og fá. Því er fólat gefið með, til dæmis á meðgöngu.', b: 'RD 703; GG 1421' },
    { id: 'hud', n: 'Alvarleg húðviðbrögð', p: [2.1, 0.2, 0.5], kort: 'hud', alv: true, tala: 'Sjaldgæft', h: 'Af súlfalyfinu', x: 'Súlfadoxín með pýrímetamíni getur valdið alvarlegum húðviðbrögðum og breytingum á blóði. Því er það ekki lengur notað til að fyrirbyggja malaríu hjá ferðafólki.', b: 'RD 703' },
    { id: 'sulfa', n: 'Hætt vegna aukaverkana', p: KVID, tala: 'Um 40 af 100', hopur: 'Fólk með heilabólgu af Toxoplasma', h: 'Oftast af súlfadíasíni', x: 'Þá má skipta súlfadíasíni út fyrir klindamýcín án þess að meðferðin verki verr.', b: 'GG 1421' },
  ],
  spurn: [
    { q: 'Hvers vegna er pýrímetamín gefið með súlfalyfi?', o: ['Þau stöðva fólatsmíðina á tveimur stöðum', 'Súlfalyfið ver magann', 'Pýrímetamín frásogast ekki eitt', 'Súlfalyfið lengir helmingunartímann'], x: 'Saman verka þau miklu betur.', b: 'RD 703' },
    { q: 'Hvers vegna er leukovorín gefið með við Toxoplasma?', o: ['Til að verja beinmerg sjúklingsins', 'Til að drepa sníkjudýrið', 'Til að lækka hitann', 'Til að verja nýrun'], x: 'Pýrímetamín getur hamlað ensími okkar líka.', b: 'GG 1421; RD 703' },
    { q: 'Hvernig verður malaríusníkillinn ónæmur fyrir pýrímetamíni?', o: ['Stökkbreyting í ensíminu DHFR', 'Hann dælir lyfinu út', 'Hann felur sig í lifrinni', 'Hann hættir að nota DNA'], x: 'Ein breyting á einum stað nægir.', b: 'RD 703; GG 1410' },
  ],
}
