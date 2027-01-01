import type { Lyfjagogn } from '../gerd'

export const hepe: Lyfjagogn = {
  id: 'hepe', n: 'Bóluefni gegn lifrarbólgu E', efni: 'Prótein úr lifrarbólguveiru E (HEV 239)', serheiti: ['Hecolin'], flokkur: 'syking', lina: 'Lifrarbólga E', litur: '#d0b8e8',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Prótein úr veirunni', x: 'Í bóluefninu er prótein úr veirunni, smíðað í rannsóknarstofu, en engin heil veira.', r: ['hepetri'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'B-frumur læra að búa til mótefni gegn próteininu.', r: ['hepetri'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lifur', n: 'Lifrin', p: [-0.6, 3, 0.7], hl: -80, lif: ['lifur'], d: 9, m: '15 tilfelli í 0', an: { h: 'Þriðjungur hefur smitast', x: 'Um þriðjungur mannkyns hefur smitast af veirunni. Hún sýkir lifrina.', r: ['hepetri'] }, med: { h: 'Full vernd í ár', x: 'Í kínverskri rannsókn með yfir 97.000 fullorðnum fengu 15 lifrarbólgu E í lyfleysuhópnum en enginn sem fékk þrjá skammta af bóluefninu. Eftir 4,5 ár höfðu 7 bólusettir fengið lifrarbólgu E en 53 í samanburðarhópnum, og 87% bólusettra höfðu enn mótefni.', r: ['hepetri', 'hepelong'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Vægar aukaverkanir', p: [0.85, -2.6, 0.5], tala: 'Kemur fyrir', h: 'Fáar og vægar', x: 'Aukaverkanir voru fáar og vægar. Engin alvarleg aukaverkun tengdist bóluefninu.', r: ['hepetri'] },
  ],
  spurn: [
    { q: 'Hve stór hluti mannkyns hefur smitast af lifrarbólgu E?', o: ['Um þriðjungur', 'Um 1%', 'Nær allir', 'Enginn utan Asíu'], x: 'Samkvæmt mótefnamælingum.', r: ['hepetri'] },
    { q: 'Hvað er í bóluefninu?', o: ['Prótein úr veirunni', 'Lifandi veira', 'Dauð baktería', 'Mótefni'], x: 'Engin heil veira.', r: ['hepetri'] },
  ],
}
