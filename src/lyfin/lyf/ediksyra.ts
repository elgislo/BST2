import type { Lyfjagogn } from '../gerd'

export const ediksyra: Lyfjagogn = {
  id: 'ediksyra', n: 'Ediksýra', efni: 'Ediksýra í eyrnadropum', flokkur: 'hud', lina: 'Sýking í ytra eyra', litur: '#f0f0d0', stadbundid: 'Lyfið verkar í eyrnagöngunum', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Eyrnagöngin', h: 'Dropar í eyrað', x: 'Dropum með ediksýru er dreypt í eyrnagöngin við sýkingu í ytra eyra.', r: ['edikotit'], vegur: 'hud', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'eyra', n: 'Eyrað', p: [0.55, 6.85, 0.2], hl: 90, sv: 'blettur', d: 9, m: 'Einkenni í 8 daga', an: { h: 'Sýking í ytra eyra', x: 'Húðin í eyrnagöngunum bólgnar og verkjar.', r: ['edikotit'] }, med: { h: 'Síðri en sterar', x: 'Í slembirannsókn á 213 fullorðnum stóðu einkennin í 8 daga með ediksýru, 7 daga með ediksýru og stera og 6 daga með stera og sýklalyfi. Dropar með stera læknuðu fleiri.', r: ['edikotit'] }, lif: [] },
  ],
  auka: [
    { id: 'aftur', n: 'Einkennin koma aftur', p: [0.55, 6.85, 0.2], tala: 'Algengara', h: 'Einkennin komu oftar aftur', x: 'Einkennin komu oftar aftur á dögum 21–42 hjá þeim sem fengu ediksýru eina en hjá þeim sem fengu dropa með stera.', r: ['edikotit'] },
  ],
  spurn: [
    { q: 'Hvaða dropar virkuðu best?', o: ['Dropar með stera', 'Ediksýra ein', 'Allir jafnt', 'Engir'], x: 'Stera- og ediksýrudropar og stera- og sýklalyfjadropar virkuðu jafnvel.', r: ['edikotit'] },
    { q: 'Hve lengi stóðu einkennin með ediksýru einni?', o: ['Um 8 daga', '1 dag', '30 daga', '3 mánuði'], x: 'Um 6 daga með stera og sýklalyfi.', r: ['edikotit'] },
  ],
}
