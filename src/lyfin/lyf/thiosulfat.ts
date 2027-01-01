import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#e0c040'

export const thiosulfat: Lyfjagogn = {
  id: 'thiosulfat', n: 'Natríumnítrít og natríumþíósúlfat', efni: 'Natríumnítrít og natríumþíósúlfat', flokkur: 'verkir', lina: 'Blásýrueitrun', litur: LYF,
  systur: [['Hýdroxókóbalamín'], 'Go 1694, 1698'],
  ferd: [
    { id: 'aed', n: 'Æð', h: 'Tvö lyf í æð', x: 'Fyrst er natríumnítrít gefið í æð, svo natríumþíósúlfat. Saman eru þau móteitur við blásýru.', b: 'Go 1698', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'lifur', n: 'Lifur og vöðvar', h: 'Ensím bætir brennisteini við', x: 'Ensímið ródanasi er mest í lifur og vöðvum. Það tekur brennistein úr þíósúlfatinu og setur á blásýruna.', b: 'Go 1698', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Nýrun', h: 'Þíósýanat fer með þvagi', x: 'Úr því verður þíósýanat, sem er lítið eitrað. Nýrun skila því út.', b: 'Go 1698', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'frumur', n: 'Frumurnar', p: HJ, hl: 90, lif: ['hjarta', 'lungu'], d: 8, m: 'Frumurnar nota súrefnið aftur', an: { h: 'Blásýra stöðvar orkuvinnslu', x: 'Blásýra sest á járnið í cýtókrómoxíðasa í hvatberunum. Frumurnar geta þá ekki notað súrefnið til að búa til orku, þótt nóg sé af því.', b: 'Go 1698' }, med: { h: 'Nítrít dregur blásýruna til sín', x: 'Nítrít breytir hluta blóðrauðans í methemoglobin. Blásýran sest frekar á járnið þar og losnar af ensíminu í hvatberunum. Æðavíkkun af nítríti hjálpar líklega líka.', b: 'Go 1698' } },
    { id: 'lifur', n: 'Lifrin', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Blásýran verður skaðlaus', med: { h: 'Þíósúlfat gefur brennistein', x: 'Með meira af brennisteini getur ensímið breytt blásýrunni hraðar í þíósýanat.', b: 'Go 1698' } },
    { id: 'hydrox', n: 'Annað móteitur', p: [0.6, 1.1, 0.9], hl: 90, lif: [], m: 'Hýdroxókóbalamín er oft valið', med: { h: 'Verkar beint og hratt', x: 'Hýdroxókóbalamín bindur blásýruna beint. Það má gefa þótt blóðið beri þegar lítið súrefni, til dæmis eftir reyk. Nítrít myndi þá gera illt verra.', b: 'Go 1698, 1699' } },
  ],
  auka: [
    { id: 'methb', n: 'Of mikið methemoglobin', p: HJ, alv: true, tala: 'Sjaldgæft', h: 'Af nítríti', x: 'Ef of mikið af blóðrauðanum breytist ber blóðið of lítið súrefni. Það getur verið lífshættulegt, einkum ef blóðið ber þegar lítið súrefni, til dæmis eftir reyk eða við blóðleysi.', b: 'Go 1700' },
    { id: 'thryst', n: 'Lágur blóðþrýstingur og ógleði', p: [0.35, 2.75, 0.85], tala: 'Kemur fyrir', h: 'Af þíósúlfati', x: 'Þíósúlfat getur lækkað blóðþrýsting og valdið ógleði og uppköstum.', b: 'Go 1700' },
  ],
  spurn: [
    { q: 'Hvernig skaðar blásýra frumurnar?', o: ['Hún stöðvar ensím í hvatberunum svo súrefnið nýtist ekki', 'Hún stíflar lungun', 'Hún eyðir rauðkornum', 'Hún lamar hjartað beint'], x: 'Súrefnið er til staðar en nýtist ekki.', b: 'Go 1698' },
    { q: 'Hvað gerir þíósúlfat?', o: ['Gefur brennistein svo blásýran verði að þíósýanati', 'Breytir blóðrauða í methemoglobin', 'Víkkar æðar', 'Bindur blásýru í görninni'], x: 'Þíósýanat fer út með þvagi.', b: 'Go 1698' },
  ],
}
