import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffc070'

export const mykofenolat: Lyfjagogn = {
  id: 'mykofenolat', n: 'Mýkófenólat', efni: 'Mýkófenólat mófetíl', serheiti: ['CellCept', 'Myfortic'], flokkur: 'gigt', lina: 'Líffæraígræðsla', litur: LYF,
  form: { forlyf: 'Mýkófenólat mófetíl', virkt: 'Mýkófenólsýra', ovirkt: 'Óvirkt niðurbrotsefni' },
  ferd: [
    { ...munnur('Tafla eða hylki', 'Lyfið er unnið úr efni sem sveppur myndar. Það er forlyf og frásogast vel úr görninni.'), b: '462; RD 355' },
    { id: 'tharmar', n: 'Þarmar', h: 'Verður strax að mýkófenólsýru', x: 'Esterinn er klipptur af á fáum mínútum og eftir verður mýkófenólsýra, sem vinnur verkið. Sýrubindandi lyf með magnesíum eða áli minnka það sem kemst inn.', b: 'GG 1014; RD 355', vegur: 'tharmar', fra: 'forlyf', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Fer hring um gallið', x: 'Lifrin tengir sykru við sýruna og hún verður óvirk. Hluti fer með gallinu í görnina, þar er sykran klippt af og sýran tekin upp aftur.', b: 'GG 1014; RD 355', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Lyfið berst að eitilfrumum um allan líkamann.'),
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila óvirka efninu', x: 'Um 87% fara í þvagið sem óvirka efnið. Ef nýrun starfa illa safnast það fyrir í blóðinu.', b: 'GG 1014', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Eitilfrumurnar fá ekki gúanín', x: 'Mýkófenólsýra sest á IMP-dehýdrógenasa (IMPDH) og lokar honum. Ensímið breytir IMP í XMP, sem er skref á leiðinni að gúaníni. Aðrar frumur geta endurnýtt púrín, en T- og B-frumur reiða sig á þessa leið. Þær fá því ekki nóg gúanín í nýtt DNA og hætta að fjölga sér.', b: 'GG 1014; RD 355', r: ['mykbygg'], an: ['Eitilfrumur fjölga sér', 'Þegar T- og B-frumur þekkja framandi vef fjölga þær sér hratt. Þá þurfa þær mikið af púrínum í nýtt DNA og búa þau til frá grunni.', 'GG 1014; RD 355'], smatt: [['Raunveruleg bygging IMP-dehýdrógenasa úr hamstri með mýkófenólsýru, skorin í tvennt.', ['mykbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'mykofenolat', teg: 'ensim', skali: 0.9, y: 0, litir: ['#7fa6d0', '#24405e', '#c4d6ea'], n: ['IMPDH', [-1.3, 1.6, 0.4], -60], inn: ['#ffd24a', 'IMP'], ut: ['#7fe3c0', 'XMP'], lyf: ['Mýkófenólsýra', 40], fra: [-3, -1.3, 1.4], til: [3, -1.2, 1.4] },
  ahrif: [
    { id: 'nyru', n: 'Ígrætt líffæri', p: [0.55, 2.35, 0.1], hl: 70, lif: ['nyru'], d: 8, m: 'Minni höfnun', an: { h: 'Höfnun', x: 'T-frumur þekkja ígrætt líffæri sem framandi og ráðast á það. B-frumur búa til mótefni gegn því.', b: 'GG 1006, 1014' }, med: { h: 'Hluti af þremur lyfjum', x: 'Það er oftast gefið með sterum og kalsíneurínhemli eins og cíklósporíni. Hvert lyf hittir sinn stað í ræsingu T-frumunnar.', b: 'GG 1007, 1014' } },
    { id: 'hud', n: 'Ónæmiskerfið', p: [0.5, 4.2, 0.6], hl: -80, lif: [], m: 'Færri mótefni', med: { h: 'Líka við rauðum úlfum', x: 'Því B-frumur fjölga sér minna verða til færri mótefni. Lyfið er því líka notað við rauðum úlfum.', b: 'GG 1014' } },
  ],
  auka: [
    { id: 'magi', n: 'Meltingarvegur', p: MAGI, tala: 'Algengt', h: 'Niðurgangur og uppköst', x: 'Þetta eru algengustu aukaverkanirnar.', b: 'GG 1014; RD 355' },
    { id: 'blod', n: 'Beinmergur', p: [0, 3.4, 0.8], tala: 'Algengt', h: 'Færri hvít blóðkorn', x: 'Beinmergurinn býr til færri hvít blóðkorn. Sýkingar verða algengari, til dæmis af völdum CMV-veiru.', b: 'GG 1014' },
    { id: 'fostur', n: 'Meðganga', p: [-0.1, -0.1, 0.25], tala: 'Áhætta', h: 'Skaðar fóstur', x: 'Lyfið veldur fósturgöllum og fósturláti. Konur sem geta orðið þungaðar þurfa því örugga getnaðarvörn.', b: 'GG 1014' },
  ],
  spurn: [
    { q: 'Hvaða ensím lokar mýkófenólsýra?', o: ['IMP-dehýdrógenasa', 'Kalsíneurín', 'Díhýdrófólatredúktasa', 'Sýklóoxýgenasa'], x: 'Ensímið er á leiðinni sem býr til gúanín.', b: 'GG 1014' },
    { q: 'Hvers vegna hittir lyfið einkum eitilfrumur?', o: ['Þær geta lítið endurnýtt púrín', 'Þær hafa fleiri viðtaka', 'Lyfið kemst aðeins inn í eitla', 'Þær brjóta lyfið ekki niður'], x: 'Aðrar frumur fá púrín eftir annarri leið.', b: 'GG 1014; RD 355' },
    { q: 'Hvað er mýkófenólat mófetíl?', o: ['Forlyf mýkófenólsýru', 'Mótefni', 'Steri', 'Kalsíneurínhemill'], x: 'Esterinn er klipptur af og sýran vinnur verkið.', b: 'GG 1014' },
  ],
}
