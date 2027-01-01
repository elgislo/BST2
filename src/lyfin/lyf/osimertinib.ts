import { MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ff8ab0'

export const osimertinib: Lyfjagogn = {
  id: 'osimertinib', n: 'Osimertíníb', efni: 'Osimertíníb', serheiti: ['Tagrisso'], flokkur: 'krabbi', lina: 'Lungnakrabbamein með EGFR-stökkbreytingu', litur: LYF, form: { virkt: 'Osimertíníb', ovirkt: 'Niðurbrotsefni' },
  systur: [['Erlótiníb', 'Gefitiníb', 'Afatiníb'], 'GG 51', ['afatlux']],
  ferd: [
    { ...munnur('Tafla einu sinni á dag', 'Lyfið er aðeins gefið ef sýni úr meininu sýnir stökkbreytingu í EGFR.', ['osiflaura']), b: '462; GG 1735' },
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast úr þörmunum', x: 'Lyfið er lítil sameind sem kemst gegnum þarmavegginn.', r: ['osimek'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { ...hjarta(' Það gagnaðist líka á meinvörp í heila.', ['osiaura']) },
    { id: 'lungu', n: 'Meinið', h: 'Inn í krabbameinsfrumurnar', x: 'Lyfið smýgur inn í frumurnar og sest í kínasahluta EGFR, inni í frumunni.', b: 'GG 51', r: ['osimek'], vegur: 'lungu', merki: 'Meinið', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Kínasinn', g: 'mark', h: 'Lyfið festist varanlega', x: 'Osimertíníb sest í ATP-vasa EGFR-kínasans og myndar fast efnatengi við cystein í vasanum. Þá kemst ATP ekki að og vaxtarboðin stöðvast. Það hittir stökkbreytta EGFR miklu betur en eðlilegan, og líka T790M-gerðina sem eldri lyf ráða ekki við.', r: ['osibygg', 'osimek'], an: ['Kínasinn er alltaf á', 'Í sumum lungnakrabbameinum er EGFR stökkbreytt svo kínasinn sendir vaxtarboð án þess að EGF komi. Eldri lyf keppa við ATP en meinið lærir oft að verjast þeim með T790M-breytingunni.', 'GG 1735', ['osimek']], smatt: [['Raunveruleg bygging kínasahluta EGFR úr mönnum með osimertíníbi.', ['osibygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'osimertinib', teg: 'ensim', kol: LYF, skali: 0.95, y: 0.1, litir: ['#8fb0d8', '#2e4a72', '#d0dff0'], n: ['EGFR-kínasi', [0.75, 1.35, 0.4], 60], inn: ['#8fd0ff', 'ATP'], ut: ['#ffd24a', 'Vaxtarboð'], lyf: ['Osimertíníb', -110], fra: [-3, 1.5, 0.9], til: [3.1, -1.3, 0.9] },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], d: 8, m: 'Meinið minnkar', an: { h: 'Aðeins mein með stökkbreytingu', x: 'Mein án virkjandi EGFR-breytingar svara EGFR-hemlum varla.', b: 'GG 1735, 1736' }, med: { h: 'Lengur án versnunar', x: 'Sem fyrsta meðferð hélt lyfið meininu lengur í skefjum en eldri EGFR-hemlar. Þegar T790M hafði komið fram gerði það meira gagn en lyfjameðferð með platínu.', r: ['osiflaura', 'osiaura'] } },
    { id: 'heili', n: 'Heili', p: [0.05, 6.9, 0.2], hl: 90, d: 8, m: 'Nær til meinvarpa', med: { h: 'Kemst inn fyrir', x: 'Lyfið gagnaðist líka hjá fólki með meinvörp í heila.', r: ['osiaura'] } },
  ],
  auka: [
    { id: 'hud', n: 'Útbrot og þurr húð', p: [-0.75, 4.35, 0.75], h: 'Algeng á EGFR-hemlum', x: 'EGFR-hemlar valda oft bóluútbrotum og þurri húð. Osimertíníb hlífir eðlilegum EGFR meira en eldri lyf.', b: 'GG 1735', r: ['osimek'] },
    { id: 'nidur', n: 'Niðurgangur', p: MAGI, h: 'Algengur á EGFR-hemlum', x: 'Um helmingur fær niðurgang eða útbrot á eldri EGFR-hemlum, oftast fyrsta mánuðinn.', b: 'GG 1735' },
    { id: 'lungabolga', n: 'Lungnabólga án sýkingar', p: [0.95, 3.9, 0.4], alv: true, tala: 'Undir 2 af 100 á gefitíníbi', h: 'Sjaldgæf en getur verið banvæn', x: 'Hósti og mæði koma fram. Þetta er þekkt á EGFR-hemlum.', b: 'GG 1735' },
  ],
  spurn: [
    { q: 'Hvað gerir osimertíníb ólíkt eldri EGFR-hemlum?', o: ['Það festist varanlega og hittir T790M', 'Það sest utan á frumuna', 'Það er mótefni', 'Það eyðir EGF úr blóði'], x: 'Efnatengið við cystein heldur því föstu.', r: ['osibygg', 'osimek'] },
    { q: 'Hverjir hafa gagn af lyfinu?', o: ['Þeir sem hafa EGFR-stökkbreytingu í meininu', 'Allir með lungnakrabbamein', 'Aðeins reykingamenn', 'Þeir sem hafa HER2'], x: 'Mein án breytingarinnar svara varla.', b: 'GG 1735' },
  ],
}
