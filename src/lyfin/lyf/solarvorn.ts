import type { Lyfjagogn } from '../gerd'

export const solarvorn: Lyfjagogn = {
  id: 'solarvorn', n: 'Sólarvörn', efni: 'Efni sem gleypa útfjólubláa geisla, til dæmis sinkoxíð og títantvíoxíð', flokkur: 'hud', lina: 'Vörn gegn sólbruna og húðkrabbameini', litur: '#fff0b0', stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borin á húðina', x: 'Í sólarvörn eru efni sem gleypa útfjólubláa geisla sólarinnar, UVA eða UVB. Sinkoxíð og títantvíoxíð verja gegn UVA.', b: 'GG 1827', vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Ysta lag húðarinnar', h: 'Geislarnir ná síður inn', x: 'Sólarvörnin situr á húðinni og tekur við geislunum. SPF-talan segir hve vel hún ver gegn UVB en ekkert um UVA.', b: 'GG 1827, 1828', vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húðin á höndum og handleggjum', p: [2.1, 0.2, 0.5], hl: 90, sv: 'blettur', d: 9, m: 'Færri flöguþekjukrabbamein', an: { h: 'Sól og krabbamein', x: 'Útfjólubláir geislar sólar eru helsti umhverfisþáttur allra þriggja helstu gerða húðkrabbameins.', r: ['solrev'] }, med: { h: 'Nambour-rannsóknin', x: 'Í Nambour í Ástralíu báru 1621 manns sólarvörn annaðhvort daglega eða þegar þeim sýndist, í 4,5 ár. Flöguþekjukrabbameinum fækkaði um 39% með daglegri notkun, en grunnfrumukrabbameinum ekki.', r: ['nambour1'] } },
    { id: 'sortu', n: 'Húðin', p: [0.9, 4.3, 0.8], hl: -70, sv: 'blettur', m: 'Færri sortuæxli', med: { h: 'Tíu árum seinna', x: 'Tíu árum eftir að rannsókninni lauk höfðu 11 í hópnum sem bar daglega á sig fengið sortuæxli en 22 í hinum. Ífarandi sortuæxli voru 3 á móti 11.', r: ['nambour2'] } },
    { id: 'oldrun', n: 'Andlitið', p: [0.05, 7.0, 0.6], hl: 90, sv: 'blettur', m: 'Húðin eltist hægar', med: { h: '24% minni öldrun', x: 'Hjá fólki yngra en 55 ára eltist húðin 24% minna með daglegri sólarvörn.', r: ['nambour3'] } },
  ],
  auka: [
    { id: 'skadi', n: 'Krabbamein', p: [2.1, 0.2, 0.5], kort: 'hud', tala: 'Ekki fleiri', h: 'Enginn skaði fannst', x: 'Dagleg sólarvörn í 4,5 ár fjölgaði ekki húðkrabbameinum.', r: ['nambour1'] },
    { id: 'dvit', n: 'D-vítamín', p: [0.35, 2.2, 0.9], tala: 'Óvíst hve oft', h: 'Minna D-vítamín', x: 'Húðin býr til D-vítamín í sól. Meiri notkun sólarvarnar og minni sól eru taldar meðal orsaka D-vítamínskorts.', b: 'GG 1280' },
  ],
  spurn: [
    { q: 'Hvað segir SPF-talan?', o: ['Hve vel sólarvörnin ver gegn UVB', 'Hve vel hún ver gegn UVA', 'Hve lengi hún endist', 'Hve mikið af sinki er í henni'], x: 'Hún segir ekkert um UVA.', b: 'GG 1828' },
    { q: 'Hvaða húðkrabbameinum fækkaði í Nambour-rannsókninni?', o: ['Flöguþekjukrabbameinum og sortuæxlum', 'Aðeins grunnfrumukrabbameinum', 'Engum', 'Öllum jafnt'], x: 'Grunnfrumukrabbameinum fækkaði ekki.', r: ['nambour1', 'nambour2'] },
  ],
}
