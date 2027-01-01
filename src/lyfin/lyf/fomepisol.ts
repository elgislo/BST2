import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#c0a0ff'

export const fomepisol: Lyfjagogn = {
  id: 'fomepisol', n: 'Fómepísól', efni: 'Fómepísól (4-metýlpýrasól)', flokkur: 'verkir', lina: 'Metanól- og frostlagareitrun', litur: LYF,
  systur: [['Etanól'], 'Go 1437; RD 640'],
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Dreypi í æð', x: 'Fómepísól er gefið í æð þegar grunur er um eitrun af metanóli eða etýlenglýkóli, efninu í frostlegi.', b: 'Go 1435', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'lifur', n: 'Lifur', h: 'Lokar ensíminu', x: 'Lyfið sest fast á alkóhóldehýdrógenasa í lifrinni.', b: 'Go 1435', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], d: 8, m: 'Eiturefnin myndast ekki', an: { h: 'Lifrin býr eitrið til', x: 'Metanól og etýlenglýkól eru ekki svo hættuleg sjálf. Það er lifrin sem breytir þeim í eitruð efni: metanóli í formaldehýð og maurasýru, etýlenglýkóli í glýkólat og oxalat.', b: 'RD 640' }, med: { h: 'Keppir við eitrið um ensímið', x: 'Lyfið grípur ensímið miklu fastar en eitrið gerir. Eitrið helst þá óbreytt og nýrun eða blóðskilun fjarlægja það.', b: 'Go 1435; RD 640' } },
    { id: 'augu', n: 'Augun', p: [0.33, 6.75, 0.65], hl: 90, lif: [], m: 'Ver sjónina', an: { h: 'Metanól blindar', x: 'Formaldehýð myndast líka í sjónhimnunni og getur valdið blindu. Maurasýra gerir blóðið súrt.', b: 'RD 640' }, med: { h: 'Skaðinn gengur til baka', x: 'Ef lyfið og blóðskilun eru gefin áður en varanlegur skaði verður getur sjónin lagast.', b: 'Go 1437' } },
    { id: 'nyru', n: 'Nýrun', p: [0.55, 2.35, 0.1], hl: 90, lif: ['nyru'], m: 'Ver nýrun', an: { h: 'Frostlögur skaðar nýrun', x: 'Glýkólat gerir blóðið súrt og skaðar heila, hjarta og nýru.', b: 'RD 640' }, med: { h: 'Betra en etanól', x: 'Áður var gefið etanól, sem keppir um sama ensím. En etanól grípur ensímið veikar, slævir heilann og er erfitt að stýra. Fómepísól er því tekið fram yfir það.', b: 'Go 1437; RD 640' } },
  ],
  auka: [
    { id: 'hofud', n: 'Höfuðverkur og ógleði', p: [0.05, 7.4, 0.6], tala: 'Kemur fyrir', h: 'Vægar aukaverkanir', x: 'Höfuðverkur, ógleði, svimi, útbrot og erting þar sem dreypið fer inn.', b: 'Go 1437' },
  ],
  spurn: [
    { q: 'Hvers vegna er metanól hættulegt?', o: ['Lifrin breytir því í formaldehýð og maurasýru', 'Það stíflar æðar', 'Það eyðir blóðrauða', 'Það lamar vöðva beint'], x: 'Eitrið verður til í líkamanum.', b: 'RD 640' },
    { q: 'Hvernig verkar fómepísól?', o: ['Lokar alkóhóldehýdrógenasa', 'Bindur eitrið í görninni', 'Eykur útskilnað í nýrum', 'Brýtur niður maurasýru'], x: 'Eitrið helst þá óbreytt.', b: 'Go 1435' },
  ],
}
