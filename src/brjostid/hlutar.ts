import type { Hlutinn } from '../utkirtlar/hlutar'

/** Hlutarnir sem hægt er að smella á í brjóstinu, í hnitum brjost.glb (cm). */
export const BRJOST: Hlutinn[] = [
  { id: 'varta', n: 'Geirvarta', l: 'Papilla mammaria', x: 'Hér kemur mjólkin út. Gangarnir opnast hver fyrir sig. Fjórða millirifjataugin nemur þegar barnið sýgur.', b: 'Gr 139; Gu 1015', p: [0, -0.95, 6.2], hl: 1 },
  { id: 'gangar', n: 'Mjólkurgangar', l: 'Ductus lactiferi', x: 'Bera mjólkina úr bleðlunum að geirvörtunni. Kennslubækur segja að þeir séu 15 til 20 en ómskoðun á konum með barn á brjósti fann að meðaltali 9. Þeir greinast strax innan við vörtubauginn.', b: 'Gr 139', r: ['ramsay05'], p: [-0.2, -0.6, 4], hl: 1 },
  { id: 'bledlar', n: 'Bleðlar', l: 'Lobuli glandulae mammariae', x: 'Klasar af blöðrum sem búa til mjólkina. Þeir eru litlir þar til á meðgöngu.', b: 'Gr 139; Gu 1014', p: [-0.2, 3.2, 2.3], hl: -1 },
  { id: 'fita', n: 'Fita', l: 'Tela adiposa', x: 'Gefur brjóstinu fyllingu. Hún er stærstur hluti þess utan brjóstagjafar, en kirtilvefurinn er meiri meðan mjólk er framleidd.', b: 'Gr 139; Gu 1014', p: [0, 5.4, 0.9], hl: 1 },
  { id: 'bond', n: 'Suspensory ligaments', l: 'Ligamenta suspensoria mammaria', x: 'Bandvefsbönd sem festast í leðurhúðina og halda brjóstinu uppi.', b: 'Gr 139', p: [-0.1, 4.6, 2.75], hl: 1 },
  { id: 'brjostvodvi', n: 'Stóri brjóstvöðvi', l: 'Musculus pectoralis major', x: 'Brjóstið hvílir á himnu yfir honum. Þunnt laust lag á milli leyfir því að hreyfast.', b: 'Gr 139', p: [0, 6.8, -0.5], hl: -1 },
  { id: 'rif', n: 'Rif', l: 'Costae', x: 'Botn brjóstsins nær frá öðru til sjötta rifs.', b: 'Gr 139', p: [0, -5.3, -1.7], hl: -1 },
]
