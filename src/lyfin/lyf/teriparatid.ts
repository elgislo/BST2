import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#ffb0d0'

export const teriparatid: Lyfjagogn = {
  id: 'teriparatid', n: 'Teriparatíð', efni: 'Teriparatíð (PTH 1-34)', serheiti: ['Forsteo'], flokkur: 'gigt', lina: 'Beinþynning', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað einu sinni á dag', x: 'Lyfið er fyrstu 34 amínósýrur kalkkirtlahormóns. Það er sprautað undir húð á læri eða kvið. Nær allt skilar sér í blóðið og hámarkið næst eftir hálftíma.', b: 'GG 1296, 1297', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Eftir þrjá tíma er það horfið úr blóðinu.'),
    { id: 'nyru', n: 'Lifur og nýru', h: 'Brotið niður og skilað út', x: 'Ensím í lifrinni og víðar brjóta peptíðið niður og nýrun skila bútunum út.', b: 'GG 1297', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Stuttur toppur byggir bein', x: 'Lyfið sest á PTH1-viðtaka beinmyndunarfrumna og kveikir á Gs-próteininu. Af því að það hverfur á fáum tímum fær beinið stuttan topp einu sinni á dag. Þá fjölgar beinmyndunarfrumum, þær lifa lengur og byggja nýtt bein.', b: 'GG 1296, 1297; RD 476, 477', r: ['ptbygg'], an: ['Kalkkirtlahormón losar kalk', 'Þegar kalk í blóði lækkar losa kalkkirtlarnir PTH. Ef hormónið er hátt allan tímann brjóta beinætur bein niður til að losa kalk.', 'GG 1279, 1296; RD 474'], smatt: [['Raunveruleg bygging PTH1-viðtaka úr mönnum með PTH(1-34), sem er sama efni og teriparatíð, og G-próteini.', ['ptbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'teriparatid', teg: 'orvi', skali: 0.62, y: -0.5, himna: 1.5, litir: ['#d0a0b8', '#6a3050', '#f4d4e4'], n: ['PTH1-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Teriparatíð', -120], uti: 'Utan frumu', inni: 'Inni í beinmyndunarfrumu' },
  ahrif: [
    { id: 'hryggur', n: 'Hryggur', p: [0, 2.0, -0.5], hl: 90, lif: [], d: 9, m: 'Færri brot', an: { h: 'Beinþynning', x: 'Beinið þynnist og brotnar auðveldlega, oft í hryggjarliðum.', b: 'RD 475' }, med: { h: '4 til 5% brot í hrygg, en 14% á lyfleysu', x: 'Í rannsókn á konum með beinþynningu fækkaði líka öðrum brotum, úr 6% í 3%. Lyfið byggir mest upp frauðbein í hrygg og lærleggshálsi.', b: 'GG 1300' } },
    { id: 'bein', n: 'Bein', p: [0.35, -2.2, 0.3], hl: -90, lif: [], d: 8, m: 'Nýtt bein', med: { h: 'Byggir upp í stað þess að stöðva niðurbrot', x: 'Flest önnur lyf við beinþynningu hægja á niðurbroti. Þetta lyf eykur nýmyndun beins. Það er notað í mest tvö ár.', b: 'GG 1300; RD 475, 477' } },
  ],
  auka: [
    { id: 'kalk', n: 'Blóð', p: [0.25, 3.8, 0.6], tala: 'Vægt', h: 'Kalk í blóði hækkar', x: 'Kalkið nær hámarki fjórum til sex tímum eftir sprautuna.', b: 'GG 1297; RD 477' },
    { id: 'fotur', n: 'Fætur', p: [0.3, -3.6, 0.4], tala: 'Algengt', h: 'Sinadráttur, ógleði og svimi', x: 'Algengustu aukaverkanirnar eru verkur á stungustað, ógleði, höfuðverkur, sinadráttur í fótum og svimi.', b: 'GG 1300; RD 477' },
    { id: 'sark', n: 'Bein', p: [0.35, -2.2, 0.3], alv: true, tala: 'Í rottum', h: 'Beinsarkmein', x: 'Rottur sem fengu stóra skammta lengi fengu beinsarkmein. Þess vegna er meðferðin takmörkuð við tvö ár.', b: 'GG 1299; RD 477' },
  ],
  spurn: [
    { q: 'Hvers vegna byggir teriparatíð bein þótt PTH losi kalk úr beinum?', o: ['Stuttur toppur einu sinni á dag örvar beinmyndunarfrumur', 'Það lokar PTH-viðtakanum', 'Það fer ekki í bein', 'Það er annað hormón'], x: 'Stöðugt hátt PTH brýtur bein niður.', b: 'RD 476; GG 1296' },
    { q: 'Hvað sýndi rannsóknin á konum með beinþynningu?', o: ['Færri brot í hrygg', 'Fleiri brot', 'Enginn munur', 'Aðeins hærra kalk'], x: '4 til 5% á móti 14%.', b: 'GG 1300' },
    { q: 'Hvers vegna er meðferðin takmörkuð við tvö ár?', o: ['Beinsarkmein kom fram í rottum', 'Lyfið hættir að virka', 'Það er of dýrt', 'Það skemmir nýrun'], x: 'Varúðarráðstöfun.', b: 'GG 1299, 1300' },
  ],
}
