import type { Lyfjagogn } from '../gerd'

export const klorhexidin: Lyfjagogn = {
  id: 'klorhexidin', n: 'Klórhexidín', efni: 'Klórhexidínglúkónat', flokkur: 'syking', lina: 'Sótthreinsun húðar og naflastúfs', litur: '#a0d8e8', stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  systur: [['Chloroxylenol'], '', ['mcdsott']],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Borið á húðina', x: 'Klórhexidín er borið á húðina fyrir aðgerðir, oft leyst í alkóhóli. Það er líka borið á naflastúf nýbura.', r: ['darouiche', 'naflastr'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Himna sýkilsins', h: 'Skemmir frumuhimnuna', x: 'Klórhexidín fer gegnum frumuvegg bakteríunnar og skemmir frumuhimnuna sem er innan við hann. Þá lekur innihald frumunnar út. Í miklum styrk hleypur umfrymið saman. Það drepur ekki gró, og berklabakteríur standast það vel.', r: ['mcdsott'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'skurdur', n: 'Skurðsárið', p: [0.35, 2.2, 0.9], hl: 90, sv: 'blettur', d: 9, m: 'Færri sýkingar í skurðsári', an: { h: 'Sýking í skurðsári', x: 'Húð sjúklingsins er helsta uppspretta sýkla sem valda sýkingu í skurðsári.', r: ['darouiche'] }, med: { h: 'Betra en póvídónjoð', x: 'Í slembirannsókn á 849 manns fengu 9,5% sýkingu í skurðsár eftir klórhexidín í alkóhóli en 16,1% eftir póvídónjoð.', r: ['darouiche'] } },
    { id: 'nafli', n: 'Naflastúfurinn', p: [0.0, 2.45, 0.95], hl: -70, sv: 'blettur', m: 'Færri nýburar dóu', an: { h: 'Sýking í naflastúf', x: 'Bakteríur geta borist eftir æðum naflastúfsins og valdið blóðsýkingu hjá nýburanum.', r: ['naflastr'] }, med: { h: '23% færri dóu', x: 'Í þremur stórum rannsóknum í fátækum löndum dóu 23% færri nýburar þegar klórhexidín var borið á naflastúfinn. Sýkingum í naflanum fækkaði líka.', r: ['naflastr'] } },
  ],
  auka: [
    { id: 'ofnaemi', n: 'Bráðaofnæmi', p: [2.1, 0.2, 0.5], alv: true, kort: 'hud', tala: 'Sjaldgæft', h: 'Bráðaofnæmi', x: '13 ofnæmisstofur höfðu greint 252 tilfelli bráðaofnæmis fyrir klórhexidíni. Miðað við hve margir fá efnið er það sjaldgæft. Hættan er meiri þegar það fer á slímhúð eða í æð með legg.', r: ['klorofn'] },
    { id: 'stufur', n: 'Naflastúfurinn', p: [0.0, 2.45, 0.95], kort: 'hud', tala: '1,7 dögum seinna', h: 'Stúfurinn losnar seinna', x: 'Naflastúfurinn datt að meðaltali 1,7 dögum seinna af en þegar hann var hafður þurr.', r: ['naflastr'] },
  ],
  spurn: [
    { q: 'Hvar skemmir klórhexidín bakteríuna?', o: ['Í frumuhimnunni', 'Í erfðaefninu', 'Í svipunni', 'Í ríbósómunum'], x: 'Þá lekur innihald frumunnar út.', r: ['mcdsott'] },
    { q: 'Hvað gerðist þegar klórhexidín var borið á naflastúfinn?', o: ['Færri nýburar dóu', 'Fleiri fengu sýkingu', 'Stúfurinn datt fyrr af', 'Ekkert breyttist'], x: '23% færri dóu.', r: ['naflastr'] },
  ],
}
