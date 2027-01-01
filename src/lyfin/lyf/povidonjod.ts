import type { Lyfjagogn } from '../gerd'

export const povidonjod: Lyfjagogn = {
  id: 'povidonjod', n: 'Póvídónjoð', efni: 'Póvídónjoð', flokkur: 'syking', lina: 'Sótthreinsun húðar og augna', litur: '#b06030', stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borið á húð eða auga', x: 'Póvídónjoð er borið á húðina fyrir aðgerðir. Fyrir augnaðgerðir er það sett á augað. Virknin ræðst af frjálsu joði í lausninni.', b: 'GG 1152, 1790', r: ['etpvsauer'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Inni í sýklinum', h: 'Ræðst á prótein', x: 'Joð fer hratt inn í sýkla og ræðst á prótein, kjarnsýrur og fitusýrur. Þá deyr fruman.', r: ['mcdsott'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'syklar', n: 'Sýklar á húðinni', p: [2.1, 0.2, 0.5], hl: 90, sv: 'blettur', d: 9, m: 'Drepur bakteríur og veirur', med: { h: 'Í tilraunaglösum', x: 'Í yfirliti 74 rannsókna drap póvídónjoð bakteríur og veirur best í styrk um 0,08–0,9%. Bakteríur dóu á allt að 5 mínútum en veirur á allt að 60.', r: ['etpvsauer'] } },
    { id: 'skurdur', n: 'Skurðsárið', p: [0.35, 2.2, 0.9], hl: -70, sv: 'blettur', m: 'Síðra en klórhexidín', an: { h: 'Sýking í skurðsári', x: 'Húð sjúklingsins er helsta uppspretta sýkla sem valda sýkingu í skurðsári.', r: ['darouiche'] }, med: { h: 'Fleiri sýkingar', x: 'Eftir aðgerð fengu 16,1% sýkingu í skurðsár eftir póvídónjoð en 9,5% eftir klórhexidín í alkóhóli.', r: ['darouiche'] } },
  ],
  auka: [
    { id: 'bruni', n: 'Bruni á húð', p: [0.35, 2.2, 0.9], kort: 'hud', tala: 'Sjaldgæft', h: 'Bruni', x: 'Lýst hefur verið 14 tilfellum bruna. Hann verður helst þegar lausnin fær ekki að þorna eða safnast undir sjúklingnum. Bruninn grær oftast á 3–4 vikum.', r: ['pvbruni'] },
  ],
  spurn: [
    { q: 'Hvað ræður virkni póvídónjoðs?', o: ['Frjálst joð í lausninni', 'Liturinn', 'Hitinn á húðinni', 'Magn vatns'], x: 'Joðið ræðst á prótein sýklanna.', r: ['etpvsauer'] },
    { q: 'Hvenær brennir póvídónjoð helst húðina?', o: ['Þegar það þornar ekki og safnast undir sjúklingnum', 'Í sólskini', 'Þegar það er þurrkað strax', 'Aldrei'], x: 'Bruninn grær oftast á 3–4 vikum.', r: ['pvbruni'] },
  ],
}
