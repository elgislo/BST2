import type { Lyfjagogn } from '../gerd'

export const klor: Lyfjagogn = {
  id: 'klor', n: 'Klór', efni: 'Natríumhýpóklórít', flokkur: 'syking', lina: 'Sótthreinsun á flötum', litur: '#e8f8c0', stadbundid: 'Lyfið verkar á yfirborðinu', ekkiBlod: true,
  systur: [['Hypochlorous acid', 'Glutaral'], '', ['mcdsott']],
  ferd: [
    { id: 'hud', n: 'Fletir', h: 'Borið á fleti', x: 'Natríumhýpóklórít er klór til heimilisnota. Það er notað á fleti og á blóð sem hellist niður, því í blóði geta verið HIV og lifrarbólguveira B.', r: ['mcdsott'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Sýklarnir', h: 'Virka efnið myndast í vatni', x: 'Í vatni myndast hypochlorous acid, sem er virka efnið. Lítið magn af því stöðvaði vöxt E. coli á 5 mínútum og nær alla myndun DNA í bakteríunni.', r: ['mcdsott'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'fletir', n: 'Hendur og fletir', p: [2.1, 0.2, 0.5], hl: 90, sv: 'blettur', d: 9, m: 'Drepur sýkla á flötum', an: { h: 'Smit af flötum', x: 'Sýklar í blóði eða á flötum geta borist á hendur og þaðan í fólk.', r: ['mcdsott'] }, med: { h: 'Breið virkni', x: 'Klór drepur bakteríur og veirur. Það vinnur betur á príonum en flest önnur sótthreinsiefni.', r: ['mcdsott'] } },
  ],
  auka: [
    { id: 'lungu', n: 'Lungun', p: [0.35, 5.3, 0.6], alv: true, tala: 'Við innöndun', h: 'Skaði í lungum', x: 'Klór, ammóníak og klóramín í hreinsiefnum geta valdið skyndilegum lungnaskaða sem líkist astma (RADS).', b: 'Go 403' },
    { id: 'kynging', n: 'Kynging', p: [0.1, 3.5, 0.8], alv: true, tala: 'Sjaldgæft', h: 'Of mikið natríum', x: 'Þegar mikið af klór til heimilisnota var drukkið olli það of miklu natríum í blóði.', b: 'Go 194, 202' },
  ],
  spurn: [
    { q: 'Hvað er virka efnið þegar klór leysist í vatni?', o: ['Hypochlorous acid', 'Matarsalt', 'Súrefni', 'Kolsýra'], x: 'Það stöðvar meðal annars myndun DNA í bakteríum.', r: ['mcdsott'] },
    { q: 'Hvað getur gerst ef gufum úr hreinsiefnum með klór er andað að sér?', o: ['Lungnaskaði sem líkist astma', 'Ekkert', 'Betri öndun', 'Hiti'], x: 'Þetta kallast RADS.', b: 'Go 403' },
  ],
}
