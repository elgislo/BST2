import { MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffb07a'

export const sekukinumab: Lyfjagogn = {
  id: 'sekukinumab', n: 'Sekúkínúmab', efni: 'Sekúkínúmab', serheiti: ['Cosentyx'], flokkur: 'hud', lina: 'Sóri', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er mótefni úr mönnum, stórt prótein sem meltingin myndi brjóta niður. Því er það gefið með sprautu.', r: ['sekmot'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mótefnið berst með blóðinu út í húðina og grípur IL-17A þar.', ['sekmot']),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Boðefnið', g: 'mark', h: 'Mótefnið grípur IL-17A', x: 'IL-17A sest á viðtaka á hornfrumum húðarinnar. Þær losa þá efni sem kalla á fleiri ónæmisfrumur, og þær losa enn meira IL-17A. Sekúkínúmab grípur boðefnið áður en það nær viðtakanum, og hringurinn rofnar.', r: ['sekhud', 'sekmot', 'sekbygg'], an: ['Bólgan nærir sig sjálf', 'Th17-frumur losa IL-17, sem kallar á daufkyrninga. Í sóra kynda IL-17, IL-23 og TNF undir bólgunni.', 'Ro 107; RD 366'], smatt: [['Raunveruleg bygging IL-17A úr mönnum með breytilega hluta sekúkínúmabs, þeim sem grípur. Restin af mótefninu er ekki í byggingunni.', ['sekbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'sekukinumab', teg: 'kyrr', mot: LYF, skali: 0.6, y: -0.3, litir: ['#e0a0b0', '#72304a', '#f6dce4'], n: ['IL-17A', [1.1, -0.9, 0.4], 60], inn: ['#ff6f8a', 'IL-17A'], lyf: ['Sekúkínúmab', -120] },
  ahrif: [
    { id: 'hud', n: 'Húðin', p: [0.5, 4.2, 0.6], hl: 80, lif: [], d: 8, m: 'Sórinn hjaðnar', an: { h: 'Sóri', x: 'Sóri er sjálfsofnæmissjúkdómur í húð. Um 2 til 3 af hverjum 100 Evrópubúum hafa hann.', b: 'RD 366' }, med: { h: 'Um 9 af 10 bötnuðu mikið', x: 'Eftir 12 vikur hafði sórinn minnkað um að minnsta kosti 75% hjá 87 til 98 af 100, eftir skammti. Á lyfleysu voru það 4 af 100.', r: ['sekkina', 'sekerasure'] } },
  ],
  auka: [
    { id: 'svepp', n: 'Sveppasýking', p: MUNN, tala: '1,7 af 100', hopur: 'Fólk með sóra eða sóragigt á sekúkínúmabi, í samanteknum rannsóknum.', rh: ['sekcand'], h: 'Candida í munni og húð', x: 'IL-17 kallar á daufkyrninga sem halda Candida-sveppnum í skefjum á slímhúðum. Fólk sem fæðist með galla í IL-17-kerfinu fær þrálátar Candida-sýkingar.', b: 'Ro 325; Ja 125', r: ['sekcand'] },
    { id: 'mot', n: 'Mótefni gegn lyfinu', p: [0.7, 0.5, 0.85], tala: 'Fátítt', h: 'Lyfið er úr mönnum', x: 'Því myndar líkaminn sjaldan mótefni gegn því, líka eftir fimm ára notkun.', r: ['sekmot'] },
  ],
  spurn: [
    { q: 'Hvaða boðefni grípur sekúkínúmab?', o: ['IL-17A', 'IL-1', 'TNF', 'IL-4'], x: 'Það sest á IL-17A svo boðefnið nær ekki viðtakanum.', r: ['sekmot', 'sekbygg'] },
    { q: 'Af hverju verða Candida-sýkingar algengari?', o: ['IL-17 kallar á daufkyrninga sem verja slímhúðir', 'Lyfið nærir sveppinn', 'Lyfið drepur bakteríur í munni', 'Sprautan ber sveppinn inn'], x: 'Fólk með galla í IL-17-kerfinu fær þrálátar Candida-sýkingar.', b: 'Ro 325; Ja 125' },
    { q: 'Á hvaða frumur í húðinni verkar IL-17A?', o: ['Hornfrumur', 'Litfrumur', 'Fitufrumur', 'Taugafrumur'], x: 'Þær losa þá efni sem kalla á fleiri ónæmisfrumur.', r: ['sekhud'] },
  ],
}
