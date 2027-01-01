import type { Lyfjagogn } from '../gerd'

const LYF = '#f0f0c0', HUD: [number, number, number] = [2.1, 0.2, 0.5]

export const salisylsyra: Lyfjagogn = {
  id: 'salisylsyra', n: 'Salisýlsýra', efni: 'Salisýlsýra', heiti: 'Salisýlsýra', flokkur: 'hud', lina: 'Vörtur og þykk húð', litur: LYF, stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  systur: [['Þvagefni (úrea)', 'Mjólkursýra'], 'GG 1829'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borið á', x: 'Salisýlsýra er í mörgum vörtumeðulum sem fást án lyfseðils. Hún er borin á þykka húðina.', b: 'RD 363, 369', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Hornlagið', h: 'Losar límið milli frumnanna', x: 'Sýran leysir upp efnið sem heldur dauðum frumum hornlagsins saman.', b: 'GG 1829', vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húð', p: HUD, hl: -70, sv: 'blettur', d: 9, m: 'Þykka húðin flagnar', an: { h: 'Of mikil húð', x: 'Í vörtum, sóra og sumum húðsjúkdómum myndast of þykkt hornlag.', b: 'GG 1829; RD 369' }, med: { h: 'Frumurnar losna', x: 'Frumurnar loða verr saman, hornlagið mýkist og efstu lögin flagna af.', b: 'GG 1829; RD 369' } },
    { id: 'urea', n: 'Þvagefni', p: [-2.1, 0.2, 0.5], hl: 70, m: 'Skylt efni', med: { h: 'Rakinn eykst', x: 'Þvagefni í litlu magni lætur húðina halda í vatn svo hún verður mýkri. Í miklu magni leysir það upp prótein og er notað á sigg og skemmdar neglur.', b: 'GG 1829' } },
  ],
  auka: [
    { id: 'erting', n: 'Erting', p: HUD, kort: 'hud', tala: 'Kemur fyrir', h: 'Heilbrigð húð flagnar líka', x: 'Sýran greinir ekki á milli vörtu og heilbrigðrar húðar.', b: 'GG 1829' },
    { id: 'eitrun', n: 'Salisýlateitrun', p: [0.05, 7.4, 0.6], alv: true, tala: 'Ef borið er á stórt svæði', h: 'Sýran fer í blóðið', x: 'Ef mikið er borið á stórt svæði lengi getur nóg farið í blóðið til að valda eitrun. Börn og fólk með nýrna- eða lifrarsjúkdóm eru í mestri hættu.', b: 'GG 1829' },
  ],
  spurn: [
    { q: 'Hvernig losar salisýlsýra vörtur?', o: ['Leysir límið milli frumna í hornlaginu', 'Drepur veiruna', 'Frystir vefinn', 'Lokar æðum vörtunnar'], x: 'Efstu lögin flagna.', b: 'GG 1829' },
  ],
}
