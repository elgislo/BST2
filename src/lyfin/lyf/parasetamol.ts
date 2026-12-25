import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const parasetamol: Lyfjagogn = {
  id: 'parasetamol', n: 'Parasetamól', efni: 'Parasetamól', serheiti: ['Tylenol', 'Panadol'], flokkur: 'verkir', lina: 'Verkir og hiti', litur: '#ffffff',
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Maginn ræður hraðanum', x: 'Lyfið frásogast hratt úr þörmunum. Því fyrr sem maginn tæmist, því fyrr kemst það í blóðið.', r: ['prescott'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Fyrsta ferð um lifrina', x: 'Portæðin ber lyfið til lifrar. Um 75% af skammtinum komast áfram út í blóðrásina.', b: '396', r: ['prescott'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.25, lif: ['lifur'] },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Lyfið kemur í heilann', x: 'Þar minnkar það myndun prostaglandína og hitinn lækkar. Lyfið virðist líka draga úr verkjum í miðtaugakerfinu.', b: '500', r: ['engstrom', 'buhrer'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Lifrin festir glúkúrónsýru eða súlfat við mest af lyfinu. Þannig fer það út með þvagi. Lyfið helmingast í blóði á 1,5 til 2,5 tímum.', r: ['prescott'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Hitinn', g: 'hiti', ked: 'hiti', h: 'Hitastillirinn fer niður', x: 'Lyfið lækkar hita með því að draga úr myndun prostaglandína. Hvernig það deyfir verki er ekki vitað með vissu.', b: '500', r: ['engstrom', 'raffa'], an: ['Undirstúkan er hitastillir', 'Hún ákveður hve heitur líkaminn á að vera. Í sýkingu er stillingin færð upp og þér finnst þér kalt.', '500'] },
    { t: 'Lifrarfruman', g: 'vefur', sena: 'Napqi', horn: { fra: [1.2, 1.3, 15.5], a: [0.4, -0.35, 0] }, ked: 'napqi', rofi: ['Venjulegt', 'Of mikið'], h: 'Vörnin klárast', x: 'Móteitrið heitir asetýlsýstein. Lifrin notar það til að búa til meira glútaþíon.', r: ['ramach', 'mazal'], an: ['Lifrin ræður við þetta', 'Um 85% af lyfinu fara út bundin glúkúrónsýru eða súlfati. Aðeins um 8% fara hina leiðina, um hættulega milliefnið NAPQI.', undefined, ['prescott', 'mazal']], lykill: [['#ffffff', 'Parasetamól'], ['#7fe08a', 'Bundið lyf'], ['#ff4a3a', 'NAPQI'], ['#5ab8ff', 'Glútaþíon']], smatt: 'Fjöldi sameinda er einfaldaður. Grunur um of stóran skammt er bráðatilfelli þótt engin einkenni séu komin. Þá er hringt í 112.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    hiti: [['Sýking setur boðefni af stað.', 'Prostaglandín myndast við undirstúkuna.', 'Hitastillirinn færist upp.', 'Líkaminn hitar sig og þú færð hita.'], ['Lyfið dregur úr myndun prostaglandína.', 'Hitastillirinn fer aftur niður.', 'Æðar í húð víkka og þú svitnar.', 'Hitinn lækkar.']],
    napqi: [['Lifrin bindur mest af lyfinu og gerir það skaðlaust.', 'Lítill hluti verður að NAPQI.', 'Glútaþíon gerir NAPQI skaðlaust.'], ['Bindileiðin mettast og meira verður að NAPQI.', 'Glútaþíonið klárast.', 'NAPQI festist við prótein í hvatberunum.', 'Hvatberarnir skemmast og lifrarfrumur deyja.']],
  },
  ahrif: [
    { id: 'hiti', n: 'Hitastillir', p: [0.1, 6.92, 0.15], hl: 100, lif: ['undirstuka'], d: 6, m: 'Hiti lækkar', an: { h: 'Hitastillir líkamans', x: 'Í sýkingu lætur prostaglandín undirstúkuna stilla hitann hærra.', b: '500' }, med: { h: 'Hitinn lækkar', x: 'Minna verður til af prostaglandíni og undirstúkan stillir hitann aftur niður.', b: '500', r: ['engstrom'] } },
    { id: 'verkur', n: 'Verkir', p: [0.3, 7.25, 0.6], hl: -90, lif: ['heili'], m: 'Minni verkir', an: { h: 'Verkurinn verður til í heilanum', x: 'Boðin berast um mænu og stúku til heilabarkar. Þá finnur þú hvar er sárt.', b: '280' }, med: { h: 'Verkjalyf sem enginn skilur alveg', x: 'Margar skýringar hafa verið settar fram. Ein er að niðurbrotsefnið AM404 hafi áhrif á viðtaka í heila og mænu. Engin þeirra er fullsönnuð.', r: ['raffa', 'buhrer'] } },
    { id: 'bolga', n: 'Bólga', p: [0.85, -4.45, 0.3], hl: 100, sv: 'bolga', d: 7, m: 'Lítil áhrif á bólgu', an: { h: 'Bólgan', x: 'Prostaglandín eykur bólgu og örvar verkjanema.', b: '280, 326' }, med: { h: 'Bólgan er áfram', x: 'Parasetamól dregur lítið úr bólgu úti í vefjum. Þar er það ólíkt íbúprófeni.', r: ['engstrom'] } },
    { id: 'lifur', n: 'Lifur', p: [-0.85, 2.75, 0.6], hl: -90, lif: ['lifur'], m: 'Hætta við of stóran skammt', an: { h: 'Lifrin afeitrar', x: 'Lifrin breytir lyfjum og öðrum efnum svo líkaminn geti losnað við þau.', b: '470' }, med: { h: 'Of stór skammtur skemmir lifrina', x: 'Þá verður til meira af NAPQI en lifrin ræður við. Of stórir skammtar af parasetamóli eru algengasta orsök bráðrar lifrarbilunar í Bandaríkjunum.', r: ['ramach'] } },
  ],
  auka: [
    { id: 'melting', n: 'Meltingaróþægindi', p: MAGI, lyf: 13, hopur: '8.633 manns tóku eitt af þremur verkjalyfjum í 1 til 7 daga. Enginn lyfleysuhópur.', rh: ['rampal'], h: 'Svipað og á öðrum verkjalyfjum', x: 'Á íbúprófeni voru þetta 12 af 100 og 19 á aspiríni. Í samantekt 13 annarra rannsókna voru aukaverkanir í heild jafn algengar á parasetamóli og lyfleysu.', r: ['rampal', 'machado'] },
    { id: 'prof', n: 'Lifrarpróf', kort: 'lifur', h: 'Lifrargildi í blóði hækka stundum', x: 'Óeðlileg lifrarpróf voru nær fjórum sinnum algengari en á lyfleysu. Óvíst er hvort það skiptir máli fyrir heilsuna.', r: ['machado'] },
    { id: 'ofskammtur', n: 'Of stór skammtur', kort: 'lifur', alv: true, h: 'Lifrin getur eyðilagst', x: 'Þá verður til meira af efninu NAPQI en lifrin ræður við. Fyrsta sólarhringinn finna margir lítið sem ekkert þótt skaðinn sé hafinn. Meðferð virkar vel ef hún byrjar snemma. Ef grunur er um of stóran skammt á því að hringja strax í 112.', r: ['ramach', 'humphries'] },
  ],
  spurn: [
    { q: 'Hvernig lækkar parasetamól hita?', o: ['Það dregur úr myndun prostaglandína', 'Það drepur bakteríur', 'Það stöðvar svitamyndun', 'Það kælir blóðið í lungunum'], x: 'Prostaglandín færir hitastilli undirstúkunnar upp.', b: '500' },
    { q: 'Hvaða efni gerir NAPQI skaðlaust í lifrinni?', o: ['Glútaþíon', 'Pepsín', 'Bílírúbín', 'Insúlín'], x: 'Við of stóran skammt klárast glútaþíonið.', r: ['ramach', 'mazal'] },
    { q: 'Hvernig er parasetamól ólíkt íbúprófeni?', o: ['Það dregur lítið úr bólgu', 'Það lækkar ekki hita', 'Það fer ekki um lifrina', 'Það virkar aðeins á húð'], x: 'Áhrifin eru að mestu í miðtaugakerfinu.', r: ['engstrom'] },
  ],
}
