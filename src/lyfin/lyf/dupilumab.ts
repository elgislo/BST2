import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#ffb07a'

export const dupilumab: Lyfjagogn = {
  id: 'dupilumab', n: 'Dúpílúmab', efni: 'Dúpílúmab', serheiti: ['Dupixent'], flokkur: 'hud', lina: 'Exem og astmi', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er mótefni, stórt prótein sem meltingin myndi brjóta niður. Því er það gefið með sprautu.', r: ['dupmek'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Mótefnið berst með blóðinu til húðar og lungna.'), b: '367' },
    { id: 'vefir', n: 'Vefirnir', h: 'Sest á viðtakann á frumunum', x: 'Lyfið grípur IL-4-viðtaka alfa á yfirborði ónæmisfrumna og annarra frumna í húð og öndunarvegum.', r: ['dupmek'], vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Tvö boðefni stöðvast í einu', x: 'IL-4 og IL-13 nota bæði sömu keðjuna, IL-4-viðtaka alfa. Dúpílúmab sest á hana og hvorugt boðefnið kemst að. Þá dofnar bólgan sem ýtir undir IgE, kláða og þrengingu í berkjum.', r: ['dupmek', 'dupbygg'], an: ['IL-4 og IL-13 kynda undir ofnæmi', 'Th2-frumur losa þessi boðefni. Þau fá B-frumur til að búa til IgE og kalla á eósínófíla.', 'RD 373, 374'], smatt: [['Raunveruleg bygging IL-4-viðtaka alfa úr mönnum með Fab-armi dúpílúmabs.', ['dupbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'dupilumab', teg: 'kyrr', mot: LYF, skali: 0.6, y: -0.3, litir: ['#8fb0d8', '#2e4a72', '#d0dff0'], n: ['IL-4-viðtaki alfa', [1.1, -0.9, 0.4], 60], inn: ['#ff6f8a', 'IL-4 og IL-13'], lyf: ['Dúpílúmab', -120] },
  ahrif: [
    { id: 'hud', n: 'Húðin', p: [0.5, 4.2, 0.6], hl: 80, lif: [], d: 8, m: 'Exemið hjaðnar', an: { h: 'Ofnæmisexem', x: 'Húðin verður rauð, þurr og klæjar mikið.', r: ['dupsolo'] }, med: { h: 'Kláðinn minnkar á fáeinum dögum', x: 'Í tveimur stórum rannsóknum minnkuðu bæði útbrot og kláði miðað við lyfleysu. Kvíði, þunglyndiseinkenni og lífsgæði bötnuðu líka.', r: ['dupsolo', 'dupnejm'] } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Minni bólga í berkjum', an: { h: 'Astmi með Th2-bólgu', x: 'IL-4 og IL-13 ýta undir IgE og draga eósínófíla að berkjunum.', b: 'RD 373, 374' }, med: { h: 'Lyfið er líka notað við astma', x: 'Það hemur sömu boðleiðina í lungunum.', b: 'RD 378', r: ['dupmek'] } },
  ],
  auka: [
    { id: 'auga', n: 'Tárubólga', p: [0.33, 6.75, 0.65], h: 'Algengari en á lyfleysu', x: 'Augun verða rauð og aum. Ekki er vitað að fullu hvers vegna.', r: ['dupsolo'] },
    { id: 'stunga', n: 'Viðbrögð á stungustað', p: [0.7, 0.5, 0.85], h: 'Roði eða bólga', x: 'Algengari en á lyfleysu en oftast væg.', r: ['dupsolo'] },
    { id: 'syking', n: 'Sýkingar í húð', p: [-0.75, 4.35, 0.75], h: 'Sjaldnar en á lyfleysu', x: 'Þegar exemið batnar verður húðin heillegri og bakteríur komast síður inn.', r: ['dupsolo'] },
  ],
  spurn: [
    { q: 'Hvaða boðefni hemur dúpílúmab?', o: ['IL-4 og IL-13', 'TNF', 'IgE beint', 'Histamín'], x: 'Bæði nota IL-4-viðtaka alfa.', r: ['dupmek'] },
    { q: 'Hvaða aukaverkun var algengari en á lyfleysu?', o: ['Tárubólga', 'Sýkingar í húð', 'Hárlos', 'Hægðatregða'], x: 'Húðsýkingar voru aftur á móti fátíðari.', r: ['dupsolo'] },
  ],
}
