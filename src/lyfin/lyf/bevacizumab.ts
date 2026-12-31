import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ } from '../gogn'

const LYF = '#b0e080'

export const bevacizumab: Lyfjagogn = {
  id: 'bevacizumab', n: 'Bevacízúmab', efni: 'Bevacízúmab', serheiti: ['Avastin'], flokkur: 'krabbi', lina: 'Ristilkrabbamein og fleiri krabbamein', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið hægt í æð', x: 'Lyfið er mótefni, stórt prótein sem maginn myndi melta. Því er það gefið með innrennsli í æð, oftast með krabbameinslyfjum.', b: 'GG 1740; RD 728', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Mótefnið endist lengi. Magnið í blóði helmingast á um fjórum vikum.'), b: '367; GG 1740' },
    { id: 'vefir', n: 'Æxlið', h: 'Grípur VEGF', x: 'Mótefnið festist við VEGF sem æxlið sendir frá sér, bæði í blóðinu og í vefnum kringum æxlið.', b: 'GG 1738, 1739; RD 728', vegur: 'vefir', merki: 'Æxli', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'VEGF', g: 'mark', h: 'Æxlið fær ekki nýjar æðar', x: 'Bevacízúmab sest á VEGF, á sama stað og viðtakinn á æðaþeli þarf að grípa. Þá nær VEGF ekki að ræsa viðtakann og nýjar æðar vaxa ekki að æxlinu. Án blóðs fær það minna súrefni og vex hægar.', b: 'GG 1738, 1739; RD 728', r: ['bevbygg'], an: ['Æxlið kallar á æðar', 'Æxli sem vex þarf blóð. Það sendir frá sér VEGF, vaxtarþátt sem fær frumur í æðaþeli til að mynda nýjar æðar að því.', 'GG 1738; RD 728'], smatt: [['Raunveruleg bygging af VEGF úr mönnum með tveimur Fab-örmum mótefnisins sem bevacízúmab var þróað úr.', ['bevbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'bevacizumab', teg: 'kyrr', mot: LYF, skali: 0.6, y: -0.3, litir: ['#e09a9a', '#7a3030', '#f6d0d0'], n: ['VEGF', [1.1, -0.9, 0.4], 60], inn: ['#ff6f8a', 'VEGF'], lyf: ['Bevacízúmab', -120] },
  ahrif: [
    { id: 'ristill', n: 'Ristill', p: [0.6, 1.2, 0.85], hl: 80, lif: ['ristill'], d: 8, m: 'Hægir á meininu', an: { h: 'Æxli með mörgum æðum', x: 'Ristilkrabbamein sem hefur dreift sér myndar mikið af VEGF.', b: 'GG 1738; RD 728' }, med: { h: 'Með krabbameinslyfjum', x: 'Eitt og sér gerir lyfið lítið í flestum meinum. Með krabbameinslyfjum lifði fólk með dreift ristilkrabbamein lengur.', b: 'GG 1739' } },
    { id: 'lungu', n: 'Lungu og nýru', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Fleiri krabbamein', med: { h: 'Lungu, brjóst og nýru', x: 'Það er líka notað við krabbameini í lungum, brjóstum og nýrum. Nýrnakrabbamein er mjög æðaríkt og bregst við lyfinu einu og sér.', b: 'GG 1739' } },
    { id: 'auga', n: 'Auga', p: [0.2, 6.85, 0.75], hl: 80, lif: [], m: 'Augnbotnahrörnun', med: { h: 'Æðar vaxa í augnbotni', x: 'Í votri augnbotnahrörnun vaxa æðar þar sem þær eiga ekki að vera og sjónin versnar. Skylt mótefni er gefið með sprautu í augað og hægir á því.', b: 'GG 1739; RD 86, 728' } },
  ],
  auka: [
    { id: 'thrystingur', n: 'Blóðþrýstingur', p: HJ, tala: 'Flestir', h: 'Hár blóðþrýstingur', x: 'Flestir þurfa blóðþrýstingslyf. Talið er að æðaþelið myndi minna af nituroxíði.', b: 'GG 1740' },
    { id: 'saer', n: 'Kviður', p: KVID, tala: '13 af 100', hopur: 'Fólk með ristilkrabbamein sem fór í aðgerð á lyfinu, á móti 3,4 af 100 á lyfleysu.', h: 'Sár gróa illa og blæðingar', x: 'Nýjar æðar þarf líka til að sár grói. Stundum kemur gat á görnina.', b: 'GG 1740' },
    { id: 'blodtappi', n: 'Höfuð', p: HOFUD, tala: '3,8 af 100', hopur: 'Samantekt rannsókna, á móti 1,7 af 100 án lyfsins.', h: 'Blóðtappar í slagæðum', x: 'Heilablóðfall og hjartaáfall urðu algengari. Prótein í þvagi er líka algengt.', b: 'GG 1740' },
  ],
  spurn: [
    { q: 'Á hvað sest bevacízúmab?', o: ['VEGF', 'VEGF-viðtakann', 'Æxlisfrumuna sjálfa', 'DNA í æxlinu'], x: 'Mótefnið grípur vaxtarþáttinn áður en hann nær viðtakanum.', b: 'GG 1738' },
    { q: 'Hvers vegna gróa sár verr á lyfinu?', o: ['Sár þurfa nýjar æðar', 'Lyfið drepur húðfrumur', 'Lyfið lækkar blóðflögur', 'Lyfið veldur sýkingum'], x: 'Sama ferli og æxlið notar.', b: 'GG 1740' },
    { q: 'Hvaða aukaverkun fá flestir?', o: ['Háan blóðþrýsting', 'Hárlos', 'Ógleði', 'Lágan blóðsykur'], x: 'Flestir þurfa blóðþrýstingslyf.', b: 'GG 1740' },
  ],
}
