import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#8ab0c8'

export const edetat: Lyfjagogn = {
  id: 'edetat', n: 'Natríumkalsíumedetat', efni: 'Natríumkalsíumedetat (CaNa2EDTA)', flokkur: 'verkir', lina: 'Blýeitrun', litur: LYF,
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Dreypi í æð', x: 'Lyfið er gefið í æð, oft í sólarhring. Í vöðva er það sárt.', b: 'Go 1316', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'bein', n: 'Beinin', h: 'Nær blýinu úr beinunum', x: 'Mest af blýinu sem lyfið grípur kemur úr beinunum.', b: 'Go 1315', vegur: 'laeri', merki: 'Bein', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Nýrun', h: 'Blýið fer með þvagi', x: 'Lyfið helst í vökvanum utan frumna og nýrun skila því út með blýinu.', b: 'Go 1315', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'bein', n: 'Beinin', p: [0.41, -0.6, 0.35], hl: 90, lif: [], d: 8, m: 'Skiptir kalki út fyrir blý', med: { h: 'Kló sem grípur málminn', x: 'Lyfið myndar hring utan um málm. Blý ýtir kalkinu úr hringnum og tekur sæti þess. Orðið chelat kemur úr grísku og merkir kló. Í rannsókn á 37 fullorðnum með blýeitrun drógu bæði edetat og succimer úr einkennum og blýi í blóði. Edetat losaði meira blý úr vefjum út í þvagið.', b: 'Go 1315', r: ['edtadmsa'] } },
    { id: 'kalk', n: 'Kalkið', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Tekur ekki kalk úr blóðinu', an: { h: 'Án kalks væri það hættulegt', x: 'EDTA án kalks, dínatríumedetat, getur dregið kalk úr blóðinu svo það verður lífshættulega lágt.', b: 'Go 1315' }, med: { h: 'Kalkið er þegar bundið', x: 'Kalkið sem fylgir lyfinu kemur í veg fyrir að það taki kalk líkamans.', b: 'Go 1315' } },
    { id: 'heili', n: 'Heilinn', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Gefið með dímerkaprólí', an: { h: 'Blý getur færst til', x: 'Þegar lyfið hættir getur blý flust úr beinunum í mjúkvefi og heila.', b: 'Go 1315' }, med: { h: 'Dímerkapról fyrst', x: 'Í alvarlegri blýeitrun er dímerkapról gefið á undan svo minna blý flytjist í heilann.', b: 'Go 1251' } },
  ],
  auka: [
    { id: 'nyru', n: 'Nýrnaskaði', p: [0.55, 2.35, 0.1], alv: true, tala: 'Kemur fyrir', h: 'Þegar blýið fer um nýrun', x: 'Blýið sem losnar í nýrunum getur skaðað nýrnapíplurnar. Skaðinn gengur yfirleitt til baka.', b: 'Go 1316; GG 1873' },
    { id: 'sink', n: 'Sinkskortur', p: [0.05, 6.4, 0.75], tala: 'Sjaldgæft', h: 'Lyfið grípur líka sink', x: 'Af öðrum málmum sem lyfið grípur skiptir sink mestu. Skortur getur valdið sárum í munnvikum og útbrotum.', b: 'Go 1315, 1316' },
    { id: 'almennt', n: 'Þreyta og hiti', p: [0.05, 7.4, 0.6], tala: 'Sjaldgæft', h: 'Almenn einkenni', x: 'Slappleiki, þorsti, hrollur, hiti, vöðvaverkir og höfuðverkur.', b: 'Go 1316' },
  ],
  spurn: [
    { q: 'Af hverju er kalk bundið í lyfinu?', o: ['Svo það taki ekki kalk úr blóðinu', 'Svo það fari í beinin', 'Svo það frásogist úr þörmum', 'Svo það verki lengur'], x: 'Blýið ýtir kalkinu út, en kalk líkamans er látið í friði.', b: 'Go 1315' },
    { q: 'Hvaðan kemur mest af blýinu sem lyfið nær?', o: ['Úr beinunum', 'Úr heilanum', 'Úr lifrinni', 'Úr lungunum'], x: 'Blý safnast í bein.', b: 'Go 1315' },
  ],
}
