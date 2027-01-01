import type { Lyfjagogn } from '../gerd'

export const hepa: Lyfjagogn = {
  id: 'hepa', n: 'Bóluefni gegn lifrarbólgu A', efni: 'Óvirkjuð lifrarbólguveira A', flokkur: 'syking', lina: 'Lifrarbólga A', litur: '#c8b0e0',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Óvirk veira', x: 'Veiran er drepin með formalíni svo hún getur ekki fjölgað sér. Óvirk bóluefni eru öruggari en lifandi fyrir fólk með veikt ónæmiskerfi.', b: 'Ja 730', r: ['hepaker'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'B-frumur læra að búa til mótefni gegn veirunni.', r: ['hepaker'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lifur', n: 'Lifrin', p: [-0.6, 3, 0.7], hl: -80, lif: ['lifur'], d: 9, m: '25 tilfelli í 0', an: { h: 'Lifrarbólga A', x: 'Veiran sýkir lifrina og gengur oft í faröldrum.', r: ['hepaker'] }, med: { h: 'Einn skammtur verndaði', x: 'Í rannsókn á 1.037 börnum í faraldri fengu 25 lifrarbólgu A í lyfleysuhópnum en ekkert barn sem fékk bóluefnið, frá 50. degi. Í Argentínu var öllum börnum gefinn einn skammtur frá 2005. Áður olli lifrarbólga A um helmingi bráðrar lifrarbilunar hjá börnum, en frá lokum 2006 til 2008 kom ekkert slíkt tilfelli.', r: ['hepaker', 'hepaarg'] } },
  ],
  auka: [
    { id: 'stunga', n: 'Aukaverkanir', p: [0.85, -2.6, 0.5], tala: 'Engar alvarlegar', h: 'Þoldist vel', x: 'Bóluefnið þoldist vel og engar alvarlegar aukaverkanir sáust.', r: ['hepaker'] },
  ],
  spurn: [
    { q: 'Hvað er í bóluefninu gegn lifrarbólgu A?', o: ['Óvirk veira', 'Lifandi veikluð veira', 'Sykur tengdur próteini', 'Mótefni'], x: 'Veiran er drepin með formalíni.', r: ['hepaker'] },
    { q: 'Hve mörg bólusett börn fengu lifrarbólgu A eftir 50. dag?', o: ['Ekkert', 'Helmingur', '25', 'Öll'], x: '25 í lyfleysuhópnum.', r: ['hepaker'] },
  ],
}
