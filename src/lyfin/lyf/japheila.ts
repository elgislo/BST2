import type { Lyfjagogn } from '../gerd'

export const japheila: Lyfjagogn = {
  id: 'japheila', n: 'Bóluefni gegn japanskri heilabólgu', efni: 'Lifandi veikluð veira (SA 14-14-2)', flokkur: 'syking', lina: 'Japönsk heilabólga', litur: '#b8a8e0',
  ferd: [
    { id: 'laeri', n: 'Sprautan', h: 'Lifandi veikluð veira', x: 'Bóluefnið er lifandi veikluð veira, gefin í einum skammti.', b: 'Ja 733', r: ['jeind'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ónæmiskerfið', h: 'Mótefni og minnisfrumur', x: 'Ónæmiskerfið býr til mótefni sem hlutleysa veiruna. Hálfu ári eftir bólusetningu höfðu 87% barna í Mjanmar slík mótefni.', r: ['jemyan'], vegur: 'frumur', merki: 'Ónæmisfrumur', fra: 'virkt', til: 'virkt', lif: ['milta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], d: 9, m: 'Færri tilfelli', an: { h: 'Veiran veldur heilabólgu', x: 'Japönsk heilabólga er landlæg í Mjanmar og víðar í Asíu.', r: ['jemyan'] }, med: { h: 'Miðlungsgóð vernd í einni rannsókn', x: 'Á Indlandi fækkaði tilfellum hjá bólusettum börnum um 44% samkvæmt bólusetningarskrám og 72% samkvæmt frásögn foreldra.', r: ['jeind'] } },
  ],
  auka: [
    { id: 'veikt', n: 'Sýking hjá ónæmisbældum', p: [0.25, 3.8, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Lifandi bóluefni', x: 'Lifandi bóluefni geta valdið alvarlegri sýkingu hjá fólki með veikt ónæmiskerfi.', b: 'Ja 730' },
  ],
  spurn: [
    { q: 'Hvers konar bóluefni er þetta?', o: ['Lifandi veikluð veira', 'Sykur tengdur próteini', 'Mótefni', 'Eitur'], x: 'Gefið í einum skammti.', b: 'Ja 733', r: ['jeind'] },
    { q: 'Hve mörg börn höfðu hlutleysandi mótefni eftir hálft ár í Mjanmar?', o: ['87%', '10%', '50%', '20%'], x: 'Öll höfðu IgG-mótefni.', r: ['jemyan'] },
  ],
}
