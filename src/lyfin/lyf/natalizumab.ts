import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#9ad0ff'

export const natalizumab: Lyfjagogn = {
  id: 'natalizumab', n: 'Natalízúmab', efni: 'Natalízúmab', serheiti: ['Tysabri'], flokkur: 'heili', lina: 'MS og Crohns-sjúkdómur', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið í æð', x: 'Lyfið er mennskað mótefni, stórt prótein sem maginn myndi melta. Því er það gefið með innrennsli.', b: 'GG 1359; RD 74', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mótefnið sest á eitilfrumur sem streyma með blóðinu.'),
    { id: 'heili', n: 'Heili og mæna', h: 'Frumurnar komast ekki inn', x: 'Eitilfrumurnar ná ekki taki á æðaveggnum og fara því ekki úr blóðinu inn í miðtaugakerfið.', b: 'GG 1027', vegur: 'heili', merki: 'Heili og mæna', fra: 'virkt', til: 'virkt', lif: ['heili'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Integrínið', g: 'mark', h: 'Eitilfruman nær ekki taki á æðinni', x: 'Natalízúmab sest á α4-integrín á yfirborði eitilfrumna og einkyrninga. Þá getur integrínið ekki gripið VCAM-1 á æðaþelinu. Frumurnar komast ekki út úr æðinni og inn í bólguna.', b: 'GG 1027, 1359', r: ['natbygg'], an: ['Fruman grípur æðavegginn', 'Virkjaðar eitilfrumur bera α4β1-integrín. Það grípur VCAM-1 á æðaþeli, og þannig komast T-frumur úr blóðinu inn í heila og mænu.', 'GG 1027'], smatt: [['Raunveruleg bygging af haus α4-integríns með Fab-armi natalízúmabs.', ['natbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'natalizumab', teg: 'kyrr', mot: LYF, skali: 0.6, y: -0.3, litir: ['#e0b07a', '#7a4f22', '#f6dcbc'], n: ['α4-integrín', [1.1, -0.9, 0.4], 60], inn: ['#ff6f8a', 'α4'], lyf: ['Natalízúmab', -120] },
  ahrif: [
    { id: 'ms', n: 'Heili og mæna', p: [0.1, 7.25, 0.7], hl: 80, lif: ['heili'], d: 8, m: 'Færri köst', an: { h: 'T-frumur ráðast á mýlið', x: 'Í MS fara T-frumur inn í miðtaugakerfið og skemma mýlið utan um taugaþræðina.', b: 'GG 1027' }, med: { h: 'Færri köst og ný bólgusvæði', x: 'Í rannsóknum fengu færri köst og færri ný bólgusvæði sáust á segulómun.', b: 'GG 1027' } },
    { id: 'garnir', n: 'Þarmar', p: [0.1, 1.2, 0.7], hl: -80, lif: [], m: 'Crohns róast', med: { h: 'Crohns-sjúkdómur', x: 'Lyfið er líka notað við meðalsvæsnum til svæsnum Crohns-sjúkdómi, því það heldur eitilfrumum frá þarmaveggnum.', b: 'GG 1359' } },
  ],
  auka: [
    { id: 'pml', n: 'Heilasýking (PML)', p: [0.3, 7.25, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Alvarleg heilasýking', x: 'PML hefur komið fram hjá fólki á lyfinu. Hættan virðist meiri með öðrum ónæmisbælandi lyfjum, svo lyfið er ekki gefið með þeim.', b: 'GG 1027, 1359' },
  ],
  spurn: [
    { q: 'Á hvað sest natalízúmab?', o: ['α4-integrín á eitilfrumum', 'Mýlið', 'CD20 á B-frumum', 'TNF'], x: 'Integrínið grípur annars æðaþelið.', b: 'GG 1027' },
    { q: 'Hvað eykur hættuna á PML?', o: ['Önnur ónæmisbælandi lyf með', 'Mikil vatnsdrykkja', 'Hreyfing', 'Sólarljós'], x: 'Því er lyfið ekki gefið með þeim.', b: 'GG 1359' },
  ],
}
