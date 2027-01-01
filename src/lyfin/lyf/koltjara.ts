import type { Lyfjagogn } from '../gerd'

const LYF = '#a08060', HUD: [number, number, number] = [2.1, 0.2, 0.5]

export const koltjara: Lyfjagogn = {
  id: 'koltjara', n: 'Koltjara', efni: 'Koltjara', heiti: 'Koltjara', flokkur: 'hud', lina: 'Sóri og exem', litur: LYF, stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borin á', x: 'Koltjara er blanda þúsunda efna sem verða til þegar kolum er breytt í koks eða gas. Hún er borin á húðina.', b: 'RD 369', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húð', p: HUD, hl: -70, sv: 'blettur', d: 9, m: 'Sóri og exem batna', an: { h: 'Bólga og hreistur', x: 'Í sóra og exemi er húðin bólgin og flagnar.', b: 'RD 369' }, med: { h: 'Gamalt og óþekkt', x: 'Koltjara hefur verið notuð á húð í áratugi og er oft reynd fyrst. Enginn veit hvernig hún verkar.', b: 'RD 369' } },
  ],
  auka: [
    { id: 'krabbi', n: 'Krabbameinsvaldar', p: HUD, kort: 'hud', tala: 'Lítil áhætta', h: 'Efni úr kolum', x: 'Í koltjöru eru efni sem geta valdið krabbameini. Í notkun á húð virðist áhættan þó lítil.', b: 'RD 369' },
  ],
  spurn: [
    { q: 'Hvað er vitað um verkun koltjöru?', o: ['Ekki er vitað hvernig hún verkar', 'Hún er sterahormón', 'Hún drepur bakteríur', 'Hún lokar IL-17'], x: 'Hún gagnast samt í sóra og exemi.', b: 'RD 369' },
  ],
}
