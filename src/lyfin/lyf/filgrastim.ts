import { HJ, hjarta } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#7ad0ff', BEIN: [number, number, number] = [0.35, -1.6, 0.3], MILTA: [number, number, number] = [0.75, 2.3, 0.3]

export const filgrastim: Lyfjagogn = {
  id: 'filgrastim', n: 'Filgrastím', efni: 'Filgrastím (G-CSF)', heiti: 'Filgrastím', flokkur: 'krabbi', lina: 'Of fáir daufkyrningar eftir krabbameinslyf', litur: LYF,
  systur: [['Pegfilgrastím', 'Lenógrastím'], 'GG 1075; RD 340'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húð', x: 'Filgrastím er prótein, sama efni og líkaminn býr sjálfur til, smíðað í bakteríum. Það er sprautað undir húð eða gefið í æð.', b: 'GG 1074; RD 341', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'bein', n: 'Beinmergur', h: 'Merkurinn býr til fleiri daufkyrninga', x: 'Í beinmergnum sest lyfið á forverafrumur daufkyrninga. Þær skipta sér hraðar, þroskast og fara fyrr út í blóðið. Fullþroska daufkyrningar verða líka duglegri að éta bakteríur.', b: 'GG 1074; RD 340', vegur: 'laeri', merki: 'Bein', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Tvö pör leggjast saman', x: 'Hver G-CSF sameind grípur einn viðtaka og tvö slík pör leggjast saman. Þá fer boð inn í frumuna um að skipta sér og verða að daufkyrningi.', b: 'GG 1073, 1074', r: ['gcsfbygg'], an: ['Sýking kallar á fleiri', 'Líkaminn býr til G-CSF, mest þegar sýking er. Það stjórnar því hve marga daufkyrninga merkurinn sendir frá sér.', 'RD 339, 340'], smatt: [['Raunveruleg bygging G-CSF úr mönnum á utanfrumuhluta viðtaka síns. Hitt parið er reiknað út frá samhverfu byggingarinnar.', ['gcsfbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'filgrastim', teg: 'kyrr', mot: LYF, skali: 0.5, y: -0.2, litir: ['#9ab8e0', '#33507a', '#d4e2f6'], n: ['G-CSF-viðtakar', [1.6, -0.9, 0.4], 60], inn: [LYF, 'G-CSF'], lyf: ['Filgrastím', -120] },
  ahrif: [
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], d: 9, m: 'Færri sýkingar', an: { h: 'Krabbameinslyf drepa merginn', x: 'Mörg krabbameinslyf skemma frumur sem skipta sér hratt, líka í beinmergnum. Daufkyrningar verða of fáir og sýkingar geta orðið lífshættulegar.', b: 'GG 1074, 1075' }, med: { h: 'Hiti með of fáum daufkyrningum: helmingi sjaldnar', x: 'Í 17 rannsóknum með 3.493 manns á krabbameinslyfjum fengu um helmingi færri hita af þessu tagi með lyfinu. Dauðsföllum af sýkingum fækkaði um 45%.', r: ['gcsfmeta'] } },
  ],
  auka: [
    { id: 'bein', n: 'Verkur í beinum', p: BEIN, ley: 10, lyf: 20, hopur: '3.493 manns á krabbameinslyfjum í 17 rannsóknum', rh: ['gcsfmeta'], h: 'Merkurinn vinnur hratt', x: 'Beinverkir eða vöðvaverkir voru um tvöfalt algengari á lyfinu.', b: 'GG 1075; RD 341', r: ['gcsfmeta'] },
    { id: 'milta', n: 'Stækkað milta', p: MILTA, tala: 'Við langa meðferð', h: 'Vægt eða miðlungs', x: 'Miltað getur stækkað hjá þeim sem fá lyfið lengi.', b: 'GG 1075; RD 341' },
  ],
  spurn: [
    { q: 'Hvaða frumur fjölgar filgrastím?', o: ['Daufkyrningum', 'Rauðum blóðkornum', 'Blóðflögum', 'Eitilfrumum'], x: 'Það örvar forverafrumur daufkyrninga í mergnum.', b: 'GG 1074' },
    { q: 'Af hverju er filgrastím gefið með krabbameinslyfjum?', o: ['Þau skemma merginn og daufkyrningum fækkar', 'Það drepur krabbameinsfrumur', 'Það minnkar ógleði', 'Það ver hárið'], x: 'Þá fækkar sýkingum.', b: 'GG 1075' },
  ],
}
