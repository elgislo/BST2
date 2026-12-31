import type { Lyfjagogn } from '../gerd'

const LYF = '#8fe0a8'

export const mupirosin: Lyfjagogn = {
  id: 'mupirosin', n: 'Múpírósín', efni: 'Múpírósín', serheiti: ['Bactroban'], flokkur: 'syking', lina: 'Sýkingar í húð og klasakokkar í nefi', litur: LYF, stadbundid: 'Lyfið verkar á húðinni og í nefinu', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Smyrsl eða krem', x: 'Lyfið er borið á sýkta húð. Súr húðin eykur virkni þess. Nær ekkert fer gegnum húðina, og það litla sem fer inn breytist strax í óvirkt efni.', b: 'GG 1544, 1817', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nef', n: 'Nef', h: 'Smyrsl í nefið', x: 'Klasakokkar búa oft í nefinu án þess að valda veikindum. Smyrsl í nefið getur losað fólk við þá.', b: 'GG 1544', vegur: 'nef', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húð', p: [2.1, 0.2, 0.5], hl: -70, sv: 'blettur', d: 9, m: 'Bakteríurnar deyja', an: { h: 'Klasakokkar og keðjukokkar', x: 'Þessar bakteríur valda flestum sýkingum í húð, til dæmis sárum sem sýkjast og impetigo.', b: 'GG 1544, 1817' }, med: { h: 'Bakterían getur ekki smíðað prótín', x: 'Lyfið binst ensími sem setur amínósýruna ísóleucín á tRNA. Án þess stöðvast prótínsmíðin. Ekkert annað sýklalyf verkar svona, svo ónæmi fyrir öðrum lyfjum skiptir ekki máli.', b: 'GG 1544, 1817' } },
    { id: 'nef', n: 'Nef', p: [0, 7.05, 0.85], hl: 90, m: 'Færri sýkingar eftir aðgerð', an: { h: 'Klasakokkar í nefi', x: 'Fólk sem ber klasakokka í nefinu er líklegra til að fá sýkingu af þeim á sjúkrahúsi.', r: ['mupnef'] }, med: { h: 'Helmingi færri sýkingar', x: 'Í rannsókn á 917 manns með klasakokka í nefi fengu 3 af 100 sýkingu af þeim á sjúkrahúsi eftir smyrsl í nef og þvott með klórhexidínsápu. Á lyfleysu voru það 8 af 100.', r: ['mupnef'] } },
  ],
  auka: [
    { id: 'hud', n: 'Erting í húð', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Getur komið', h: 'Erting þar sem það er borið á', x: 'Lyfið getur ert húðina og valdið ofnæmi á staðnum. Viðbrögð um allan líkamann eru mjög sjaldgæf.', b: 'GG 1544' },
    { id: 'augu', n: 'Augu', p: [0.33, 6.75, 0.65], tala: 'Ef það fer í augu', h: 'Sviði og tár', x: 'Lyfið veldur tárum, sviða og ertingu í augum sem getur tekið nokkra daga að lagast.', b: 'GG 1544' },
  ],
  spurn: [
    { q: 'Á hvað verkar múpírósín?', o: ['Ensím sem setur ísóleucín á tRNA', 'Frumuvegg baktería', 'DNA-gýrasa', 'Ytri himnu baktería'], x: 'Prótínsmíði bakteríunnar stöðvast.', b: 'GG 1544' },
    { q: 'Hvers vegna veldur lyfið nær engum aukaverkunum um líkamann?', o: ['Nær ekkert fer gegnum húðina', 'Nýrun skila því strax', 'Það binst ekki neinu í mönnum', 'Það er gefið í litlu magni'], x: 'Það litla sem fer inn breytist í óvirkt efni.', b: 'GG 1544' },
    { q: 'Hvað gerði smyrsl í nef og klórhexidínsápa?', o: ['Fækkaði sýkingum af klasakokkum', 'Engin áhrif', 'Fjölgaði sýkingum', 'Lækkaði dánartíðni'], x: '3 af 100 á móti 8 af 100. Dánartíðni breyttist ekki marktækt.', r: ['mupnef'] },
  ],
}
