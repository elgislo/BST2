import type { Lyfjagogn } from '../gerd'

const LYF = '#b0e090', HUD: [number, number, number] = [0, 0.2, 0.75]

export const podofyllotoxin: Lyfjagogn = {
  id: 'podofyllotoxin', n: 'Pódófýllótoxín', efni: 'Pódófýllótoxín', heiti: 'Pódófýllótoxín', serheiti: ['Condyline', 'Wartec'], flokkur: 'hud', lina: 'Kynfæravörtur', litur: LYF, stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  systur: [['Pódófyllín', 'Imíkvímód'], 'RD 369; GG 1818'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borið á vörturnar', x: 'Pódófýllótoxín er eitur úr jurtum af ættkvíslinni Podophyllum. Það er borið á vörturnar sem lausn eða krem.', b: 'RD 369; GG 1818', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Frumurnar', h: 'Stöðvar frumuskiptingu', x: 'Lyfið hindrar líklega að túbúlín raði sér í þræði. Fruman getur þá ekki skipt sér.', b: 'RD 369', vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'vortur', n: 'Vörturnar', p: HUD, hl: 90, sv: 'blettur', d: 9, m: 'Vörturnar hverfa', an: { h: 'Veira lætur húðina vaxa', x: 'Kynfæravörtur stafa af HPV-veiru sem lætur húðfrumur fjölga sér of mikið.', b: 'GG 1818' }, med: { h: 'Vöxturinn stöðvast', x: 'Þegar frumurnar geta ekki skipt sér hættir vartan að vaxa og deyr.', b: 'RD 369' } },
    { id: 'etop', n: 'Skyld lyf', p: [0.15, 2.2, 0.5], hl: -90, m: 'Krabbameinslyf', med: { h: 'Etópósíð er skylt', x: 'Krabbameinslyfið etópósíð er smíðað úr pódófýllótoxíni. Það hefur þó ekki áhrif á túbúlín, heldur á tópóísómerasa II.', b: 'GG 1715' } },
  ],
  auka: [
    { id: 'erting', n: 'Erting og sár', p: HUD, kort: 'hud', tala: 'Algengt', h: 'Heilbrigð húð skaðast líka', x: 'Húðin í kring getur roðnað, sviðið og fengið sár.', b: 'RD 369' },
  ],
  spurn: [
    { q: 'Hvernig stöðvar pódófýllótoxín vöxt vörtu?', o: ['Hindrar að túbúlín myndi þræði', 'Drepur veiruna beint', 'Eykur ónæmissvar', 'Lokar æðum'], x: 'Frumurnar geta ekki skipt sér.', b: 'RD 369' },
  ],
}
