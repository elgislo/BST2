import { HOFUD, KVID } from '../aukaverkanir'
import { hjarta, HJ, munnur, THVAG, type Braut } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const NIGRA: [number, number, number] = [0.08, 6.85, -0.04]
const HREYFING: Braut = {
  id: 'hreyfing', n: 'Hreyfing', litur: '#ff9ad0', efni: 'Dópamín', upp: { p: NIGRA, n: 'Sortukjarni í miðheila' }, hlutar: ['djupkjarnar', 'hreyfiborkur'],
  leidir: [[NIGRA, [0.1, 6.92, 0.05], [0.15, 6.99, 0.14], [0.2, 7.04, 0.2]], [NIGRA, [0.12, 6.92, 0], [0.2, 6.98, 0.04], [0.25, 7.03, 0.06]], [[-0.08, 6.85, -0.04], [-0.1, 6.92, 0.05], [-0.15, 6.99, 0.14], [-0.2, 7.04, 0.2]], [[-0.08, 6.85, -0.04], [-0.12, 6.92, 0], [-0.2, 6.98, 0.04], [-0.25, 7.03, 0.06]]],
  mark: [{ p: [0.21, 7.04, 0.13], r: [0.09, 0.09, 0.15], n: 'Djúpkjarnar', hl: 40 }, { p: [-0.21, 7.04, 0.13], r: [0.09, 0.09, 0.15] }],
  an: { h: 'Dópamínið er að klárast', x: 'Taugafrumur í sortukjarna senda dópamín til djúpkjarna, sem hjálpa til við að hefja og stöðva hreyfingar. Í Parkinsonsveiki deyja þessar frumur. Þá verða hreyfingar hægar og vöðvar stífir.', b: '249, 253', r: ['levyfir'] },
  med: { h: 'Dópamínið eykst á ný', x: 'Myndgreining sýndi meira dópamín í djúpkjörnum eftir einn skammt. Því meira sem það jókst, því minni urðu stirðleiki og hægar hreyfingar. Skjálftinn fylgdi ekki með.', r: ['levpet'] },
}

export const levodopa: Lyfjagogn = {
  id: 'levodopa', n: 'Levódópa', efni: 'Levódópa og karbídópa', serheiti: ['Sinemet'], flokkur: 'heili', lina: 'Parkinsonsveiki', litur: '#ffc24a', virkt: 'Dópamín',
  systur: [['Levódópa og benserasíð'], 'RD 524; GG 615'],
  form: { forlyf: 'Levódópa' },
  ferd: [
    munnur('Tvö efni í sömu töflu', 'Levódópa er efnið sem heilinn breytir í dópamín. Karbídópa ver það á leiðinni.', ['levyfir']),
    { id: 'tharmar', n: 'Þarmar', h: 'Notar sömu dyr og prótein', x: 'Lyfið kemst aðeins inn efst í smáþörmunum, með ferju fyrir amínósýrur. Próteinríkur matur keppir um sömu ferju.', r: ['levyfir', 'levonoff'], vegur: 'tharmar', fra: 'forlyf', til: 'forlyf', lif: ['skeifugorn', 'asgorn'] },
    { ...hjarta(' Karbídópa hindrar að ensím breyti lyfinu í dópamín utan heilans.'), fra: 'forlyf', til: 'forlyf' },
    { id: 'heili', n: 'Heili', h: 'Kemst inn og verður að dópamíni', x: 'Dópamín kemst ekki úr blóði inn í heila en levódópa gerir það. Karbídópa verður eftir fyrir utan, svo ensímið vinnur óhindrað inni.', r: ['levyfir'], vegur: 'heili', merki: 'Heili', fra: 'forlyf', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á um klukkustund', x: 'Ensím brjóta lyfið hratt niður og niðurbrotsefnin fara út með þvagi. Þess vegna er það tekið oft á dag.', r: ['levyfir', 'levkin'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Karbídópa', g: 'mark', rofi: ['Levódópa eitt', 'Með karbídópa'], h: 'Ensímið er stöðvað utan heilans', x: 'Karbídópa festist í ensíminu. Tvöfalt meira af levódópa nýtist og það endist lengur í blóðinu.', r: ['levaadc', 'levcarb'], an: ['Lyfið eyðist á leiðinni', 'Ensímið DOPA-dekarboxýlasi breytir levódópa í dópamín úti um allan líkama. Þá nær aðeins um 1% til heilans og dópamínið veldur ógleði.', undefined, ['levyfir', 'levaadc2']], smatt: 'Raunveruleg bygging ensímsins úr mönnum með karbídópa, skorin í tvennt.' },
    { t: 'Heilinn', g: 'heili' },
    { t: 'Taugaendinn', g: 'vefur', sena: 'Dopaminendi', horn: { fra: [2, 1.3, 15], a: [0.45, -0.1, 0] }, ked: 'endi', h: 'Taugin fyllir á birgðirnar', x: 'Levódópa fer úr blóðinu inn í taugaendann. Þar breytir ensím því í dópamín sem fer í blöðrur og losnar þegar boð kemur.', r: ['levyfir', 'levpet'], an: ['Fáar blöðrur eru eftir', 'Mikið af dópamínfrumunum er horfið og þær sem lifa ná ekki að losa nóg. Næsta fruma fær of veik boð.', undefined, ['levcheng', 'levyfir']], lykill: [['#ff9ad0', 'Dópamín'], ['#ffc24a', 'Levódópa', { medLyfi: true }], ['#6fa0d8', 'Ensím']], smatt: 'Taugaendinn er opnaður að framan. Ensímið er raunveruleg bygging.' },
    { t: 'Sveiflurnar', g: 'vefur', sena: 'Sveiflur', hluti: 'Dagferill', horn: { fra: [1.4, 0.9, 14.5], a: [0.45, -0.1, 0] }, rofi: ['Fyrstu árin', 'Eftir mörg ár'], h: 'Heilinn sveiflast með blóðinu', x: 'Fáir taugaendar eru eftir til að geyma dópamín. Magnið rís og fellur með hverri töflu. Fólk stirðnar á milli og fær stundum ósjálfráðar hreyfingar þegar mest er.', r: ['levyfir'], an: ['Taugarnar geyma forða', 'Lyfið endist stutt í blóði. Taugaendarnir sem eftir eru geyma samt dópamínið og losa það jafnt og þétt.', undefined, ['levyfir']], lykill: [['#ff9ad0', 'Dópamín'], ['#ffc24a', 'Levódópa í blóði']], smatt: 'Skýringarmynd. Línurnar eru reiknaðar út frá klukkustundar helmingunartíma, ekki mældar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  brautir: [HREYFING],
  kedjur: { endi: [['Dópamínfrumum hefur fækkað.', 'Fáar blöðrur eru í taugaendanum.', 'Lítið losnar.', 'Hreyfingin fer hægt af stað.'], ['Levódópa fer inn í taugaendann.', 'Ensím breytir því í dópamín.', 'Blöðrurnar fyllast.', 'Næsta fruma fær sterk boð.']] },
  mark: { skra: 'levodopa', teg: 'ensim', skali: 1.04, litir: ['#6f94c8', '#2c4672', '#c0d4f0'], n: ['DOPA-dekarboxýlasi', [1.75, 1.75, 0.4], 50], inn: ['#ffc24a', 'Levódópa'], ut: ['#ff9ad0', 'Dópamín'], lyf: ['Karbídópa', -120], fra: [-2.9, 1.9, 0.8], til: [3.2, 0.2, 0.9] },
  ahrif: [
    { id: 'hreyfing', n: 'Hreyfingar', p: [2.3, -0.75, 0.3], hl: 90, sv: 'blettur', d: 9, m: 'Auðveldari', an: { h: 'Versnaði um 7,8 stig', x: 'Þetta er breyting á einkennakvarða hjá fólki með Parkinsonsveiki sem fékk lyfleysu í 40 vikur. Hærri tala þýðir meiri einkenni.', r: ['levfahn'] }, med: { h: 'Batnaði um 1,4 stig', x: 'Svona breyttist kvarðinn hjá þeim sem fengu stærsta skammtinn. Þátttakendur voru 361 og sjúkdómurinn nýgreindur.', r: ['levfahn'] } },
    { id: 'sjukdomur', n: 'Sjúkdómurinn', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Heldur áfram', med: { h: 'Lyfið bætir upp en læknar ekki', x: 'Fólk sem byrjaði strax og fólk sem byrjaði 40 vikum seinna var jafn vel statt eftir 80 vikur. Lyfið hvorki hægði á sjúkdómnum né herti á honum.', r: ['levleap'] } },
    { id: 'matur', n: 'Matur', p: [0.45, 2.2, 1], hl: 90, lif: ['skeifugorn', 'asgorn', 'magi'], m: 'Prótein keppir við lyfið', med: { h: 'Slegist um sömu ferju', x: 'Amínósýrur úr mat nota sömu ferju og lyfið, bæði í þörmum og inn í heilann. Eftir próteinríka máltíð getur minna af lyfinu komist inn.', r: ['levonoff', 'levyfir'] } },
  ],
  auka: [
    { id: 'ofhreyf', n: 'Ósjálfráðar hreyfingar', p: [-1.5, 0.4, 0.4], ley: 3, lyf: 17, hopur: 'Fólk sem fékk stærsta skammtinn í 40 vikur. Með minnsta skammtinum var hlutfallið það sama og með lyfleysu.', rh: ['levfahn', 'levrop'], h: 'Of mikið dópamín í einu', x: 'Hendur, fætur eða höfuð iða af sjálfu sér, oftast þegar mest er af lyfinu. Eftir 4 til 6 ára meðferð er áhættan tæp 40%.', r: ['levyfir', 'levtidni'] },
    { id: 'sveiflur', n: 'Áhrifin sveiflast', kort: 'hreyfing', tala: 'Um 40 af 100 eftir 4 til 6 ár', hopur: 'Samantekt 74 greina.', rh: ['levtidni'], h: 'Lyfið endist styttra', x: 'Einkennin koma aftur áður en tími er kominn á næstu töflu.', r: ['levyfir', 'levtidni'] },
    { id: 'ogledi', n: 'Ógleði', p: KVID, tala: 'Algengari en með lyfleysu', hopur: '361 nýgreindur, stærsti skammturinn borinn saman við lyfleysu.', rh: ['levfahn', 'levnytt'], h: 'Dópamín utan heilans', x: 'Áður en karbídópa kom til sögunnar kastaði fólk oft upp af lyfinu. Nú er það mun minna mál.', r: ['levyfir', 'levcarb74'] },
    { id: 'fall', n: 'Blóðþrýstingsfall', p: HJ, tala: '38 af 100 eftir skammt', hopur: 'Fólk með Parkinsonseinkenni var reist upp á hallaborði. Fyrir skammtinn féll þrýstingurinn hjá 22 af 100.', rh: ['levfall'], h: 'Svimi þegar staðið er upp', x: 'Þrýstingurinn lækkaði bæði í liggjandi og standandi stöðu.', r: ['levfall'] },
    { id: 'ofsjon', n: 'Ofskynjanir og hvatvísi', p: HOFUD, alv: true, h: 'Dópamín virkar víðar en í hreyfikerfinu', x: 'Fólk getur séð hluti sem eru ekki til eða misst stjórn á hvötum. Lyf sem herma eftir dópamíni valda þessu oftar en levódópa.', r: ['levnytt'] },
  ],
  spurn: [
    { q: 'Af hverju er dópamín ekki gefið beint?', o: ['Það kemst ekki úr blóði inn í heila', 'Það er of dýrt', 'Það eyðist í ljósi', 'Það virkar of lengi'], x: 'Levódópa kemst inn og breytist þar í dópamín.', r: ['levyfir'] },
    { q: 'Hvað gerir karbídópa?', o: ['Stöðvar ensímið utan heilans', 'Býr til dópamín', 'Drepur veirur', 'Opnar kalsíumgöng'], x: 'Þannig nær meira af levódópa inn í heilann.', r: ['levcarb', 'levyfir'] },
    { q: 'Hvar eru frumurnar sem deyja í Parkinsonsveiki?', o: ['Í sortukjarna í miðheila', 'Í litla heila', 'Í mænunni', 'Í heiladingli'], x: 'Þær senda dópamín til djúpkjarna.', b: '249', r: ['levyfir'] },
    { q: 'Af hverju sveiflast áhrifin meira eftir mörg ár?', o: ['Færri taugaendar geyma dópamín', 'Lifrin stækkar', 'Lyfið safnast upp í fitu', 'Maginn hættir að taka við töflum'], x: 'Magnið í heilanum fylgir þá magninu í blóðinu.', r: ['levyfir'] },
  ],
}
