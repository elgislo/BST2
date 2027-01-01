import type { Lyfjagogn } from '../gerd'

const LYF = '#e8d890', HUD: [number, number, number] = [2.1, 0.2, 0.5], HOFUD: [number, number, number] = [0.05, 7.6, 0.5]

export const selensulfid: Lyfjagogn = {
  id: 'selensulfid', n: 'Selensúlfíð', efni: 'Selensúlfíð', flokkur: 'hud', lina: 'Flasa og pityriasis versicolor', litur: LYF, stadbundid: 'Lyfið verkar á húðinni', ekkiBlod: true,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sjampó eða áburður', x: 'Selensúlfíð er í sjampói og áburði. Það er notað við flösu og við sveppasýkingunni pityriasis versicolor.', r: ['selnot'], vegur: 'hud', merki: 'Húð', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'frumur', n: 'Yfirborð húðarinnar', h: 'Leysist varla upp', x: 'Efnið leysist nær ekkert upp. Talið er að það verki á yfirborði agnanna, meðal annars með efnahvörfum og með því að bindast málmum og sameindum í frumum.', r: ['selredox'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hofud', n: 'Hársvörðurinn', p: HOFUD, hl: 90, sv: 'blettur', d: 9, m: 'Minni flasa og kláði', an: { h: 'Flasa', x: 'Í flösu flagnar hársvörðurinn, roðnar og klæjar. Þar lifa meðal annars gersveppurinn Malassezia og bakteríur.', r: ['selflasa'] }, med: { h: 'Sveppunum fækkar', x: 'Hjá 31 unglingi minnkaði flasa um meira en helming á 4 vikum og kláði enn meira. Malassezia og Staphylococcus fækkaði.', r: ['selflasa'] } },
    { id: 'hud', n: 'Húðin', p: HUD, hl: -70, sv: 'blettur', m: 'Jafngott og ketókónasól', an: { h: 'Sveppur í húðinni', x: 'Pityriasis versicolor er sveppasýking í húð.', r: ['selpv'] }, med: { h: 'Sveppurinn hverfur', x: 'Í slembirannsókn hvarf sveppurinn hjá 86% þeirra sem fengu selensúlfíð og 94% þeirra sem fengu ketókónasól. Munurinn var ekki marktækur.', r: ['selpv'] } },
  ],
  auka: [
    { id: 'erting', n: 'Aukaverkanir', p: HUD, kort: 'hud', tala: '8 af 100', h: 'Fáar aukaverkanir', x: 'Aukaverkanir komu hjá 8% í selenhópnum og 22% í ketókónasólhópnum. Í rannsókninni á unglingum komu engar aukaverkanir fram.', r: ['selpv', 'selflasa'] },
  ],
  spurn: [
    { q: 'Hvaða sveppi fækkaði í hársverðinum?', o: ['Malassezia', 'Candida', 'Aspergillus', 'Engum'], x: 'Staphylococcus fækkaði líka.', r: ['selflasa'] },
    { q: 'Hvernig stóð selensúlfíð sig á móti ketókónasóli?', o: ['Munurinn var ekki marktækur', 'Miklu verr', 'Miklu betur', 'Það var ekki borið saman'], x: '86% á móti 94%.', r: ['selpv'] },
  ],
}
