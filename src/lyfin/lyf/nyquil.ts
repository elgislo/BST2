import { HOFUD } from '../aukaverkanir'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const nyquil: Lyfjagogn = {
  id: 'nyquil', n: 'NyQuil', efni: 'Dextrómetorfan, doxýlamín og parasetamól', flokkur: 'ondun', lina: 'Kvef að nóttu', litur: '#5fe08a',
  form: { virkt: 'Lyfin þrjú', ovirkt: 'Niðurbrotsefni' },
  ferd: [
    munnur('Þrjú lyf í einum sopa', 'Dextrómetorfan er við hósta, doxýlamín við nefrennsli og parasetamól við verkjum og hita.', ['nyqkvef']),
    { id: 'tharmar', n: 'Þarmar', h: 'Öll þrjú fara í blóðið', x: 'Lyfin fara úr þörmunum í blóðið. Doxýlamín nær hámarki í blóði eftir um tvo tíma. Matur breytir litlu um það.', r: ['nyqdox', 'nyqmatur'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Genin ráða miklu hér', x: 'Ensímið CYP2D6 breytir dextrómetorfani hratt í dextrorfan. Sumir fæðast með ensím sem virkar ekki og þá endist lyfið miklu lengur.', b: '396', r: ['nyqcyp'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.45, lif: ['lifur'] },
    hjarta(' Öll þrjú lyfin komast svo inn í heilann.'),
    { id: 'heili', n: 'Heili', h: 'Hér verka þau mest', x: 'Dextrómetorfan dempar hóstann í heilastofninum. Doxýlamín sest á histamínviðtaka og fólk syfjar. Parasetamól lækkar hita.', b: '248, 500', r: ['nyqstofn', 'nyqga2len'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Doxýlamín er lengst', x: 'Doxýlamín helmingast í blóði á um 10 tímum. Parasetamól gerir það á um 2 tímum og dextrómetorfan á um 2,4 tímum hjá flestum.', r: ['nyqdox', 'prescott', 'nyqcyp'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Hóstinn', g: 'vefur', sena: 'Hosti', horn: { fra: [6.4, 0.9, 11], a: [0.1, 0.05, 0] }, ked: 'hosti', h: 'Færri boð komast áfram', x: [['Dextrómetorfan dempar hóstastöðina í mænukylfunni.', ['nyqstofn']], [' Með hljóðnema má telja hósta. Áhrif lyfsins umfram lyfleysu eru metin um 17%.', ['nyqhosti']]], meira: [['Hjá börnum voru hóstastillandi lyf ekki betri en lyfleysa í þremur rannsóknum.', ['nyqcoch']]], an: ['Hóstinn ver lungun', 'Slím eða bólga ertir loftvegina. Taugar bera boð upp í mænukylfu. Hún skipar vöðvum að þrýsta loftinu hratt út.', '216, 248', ['nyqstofn']], lykill: [['#6fe0ff', 'Boð upp'], ['#ffb05a', 'Boð niður'], ['#5fe08a', 'Dextrómetorfan', { medLyfi: true }]], smatt: 'Heili, barki og berkjur eru í réttum hlutföllum. Taugarnar eru teiknaðar einfaldar.' },
    { t: 'Syfjan', g: 'vefur', sena: 'Vakan', horn: { fra: [1.2, 0.9, 14.5], a: [0.45, -0.25, 0] }, ked: 'vakan', h: 'Doxýlamín sest í sætin', x: 'Lyfið kemst úr blóðinu inn í heilann. Þar situr það á H1-viðtökunum svo histamín kemst ekki að. Þess vegna syfjar fólk.', r: ['nyqga2len', 'nyqhist'], an: ['Histamín heldur þér vakandi', 'Lítill hópur taugafrumna í undirstúku losar histamín víða um heilann á daginn. Það heldur heilaberkinum vakandi.', undefined, ['nyqhist']], lykill: [['#ffe06a', 'Histamín'], ['#c79af0', 'H1-viðtaki'], ['#5fe08a', 'Doxýlamín', { medLyfi: true }]], smatt: 'Taugaendinn og viðtakarnir eru stækkaðir mikið.' },
    { t: 'Ensímið', g: 'vefur', sena: 'Nidurbrot', horn: { fra: [0.6, 0.7, 11.4], a: [0.3, 0, 0] }, ked: 'nidurbrot', hluti: 'Genaferill', rofi: ['Virkt ensím', 'Óvirkt ensím'], h: 'Sama tafla, allt annað magn', x: 'Hjá fólki með óvirkt CYP2D6 varð heildarmagn dextrómetorfans í blóði um 150 sinnum meira. Það helmingaðist á 19 tímum.', r: ['nyqcyp'], an: ['Ensímið vinnur hratt', 'CYP2D6 breytir dextrómetorfani í dextrorfan. Það er mun veikara gegn hósta. Lyfið helmingast á um 2,4 tímum.', undefined, ['nyqcyp', 'nyqdor']], lykill: [['#5fe08a', 'Dextrómetorfan'], ['#8a94a8', 'Dextrorfan'], ['#e2483a', 'Hem-járn']], smatt: 'Raunveruleg bygging CYP2D6. Tölurnar eru úr rannsókn á 12 manns. Ferlarnir eru reiknaðir út frá helmingunartímanum.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    hosti: [['Slím ertir taugaenda í berkjunum.', 'Boð fara upp í mænukylfu.', 'Hóstastöðin sendir boð til öndunarvöðva.', 'Loftið þeytist út.'], ['Slímið ertir áfram.', 'Lyfið dempar hóstastöðina.', 'Sum boð ná ekki í gegn.', 'Hóstinn verður sjaldnar.']],
    vakan: [['Taugafruma losar histamín.', 'Það sest á H1-viðtaka.', 'Næsta fruma sendir boð.', 'Þú helst vakandi.'], ['Doxýlamín kemst inn í heilann.', 'Það sest á H1-viðtakana.', 'Histamín kemst ekki að.', 'Þig syfjar.']],
    nidurbrot: [['Dextrómetorfan kemur til lifrar.', 'CYP2D6 breytir því strax.', 'Lítið er eftir í blóðinu.'], ['Dextrómetorfan kemur til lifrar.', 'Ensímið virkar ekki.', 'Lyfið safnast upp.', 'Áhrifin vara lengur.']],
  },
  ahrif: [
    { id: 'hosti', n: 'Hósti', p: [0.05, 5, 0.4], hl: 90, lif: ['lungu'], d: 8, m: 'Aðeins færri hóstar', an: { h: 'Hósti er vörn', x: 'Hann hreinsar slím og agnir úr loftvegunum. Hann hættir oftast af sjálfu sér þegar kvefið gengur yfir.', b: '216', r: ['nyqhosti'] }, med: { h: 'Dempaður en ekki horfinn', x: 'Lyfið læknar ekki kvefið. Það gerir hóstastöðina aðeins seinni til. Mest gerist það eftir um tvo tíma.', r: ['nyqhosti'] } },
    { id: 'nef', n: 'Nef', p: [0.02, 6.5, 1.05], hl: 115, d: 6, m: 'Minna rennsli', an: { h: 'Nefið rennur', x: 'Rennsli og hnerri fylgja kvefi. Óvíst er hvað histamín á stóran þátt í því.', r: ['nyqnef'] }, med: { h: 'Minna rennsli og hnerri', x: 'Þetta sást hjá 688 manns með kvef sem fengu doxýlamín eða lyfleysu.', r: ['nyqnef'] } },
    { id: 'verkir', n: 'Hiti og verkir', p: [-0.3, 6.95, 0.6], hl: -90, lif: ['heili'], d: 7, m: 'Minni hiti og verkir', an: { h: 'Hitastillirinn er hærri', x: 'Í sýkingu lætur prostaglandín undirstúkuna stilla hitann hærra.', b: '500' }, med: { h: 'Parasetamól sér um þetta', x: 'Það minnkar prostaglandín í heilanum. Sjá Parasetamól í skápnum.', b: '500', r: ['engstrom'] } },
    { id: 'nott', n: 'Nóttin', p: [-0.1, 7.7, 0.5], hl: -70, lif: ['heili'], d: 8, m: 'Betri svefn með kvef', med: { h: 'Fólk svaf betur', x: '432 manns með kvef tóku einn skammt að kvöldi. Öll einkennin voru minni eftir 3 tíma en á lyfleysu og fólk var ánægðara með svefninn. Í þeirri blöndu var líka efedrín.', r: ['nyqkvef'] } },
  ],
  auka: [
    { id: 'syfja', n: 'Syfja', p: HOFUD, lyf: 13, heiti: 'Doxýlamín', hopur: '345 manns með kvef sem tóku lítinn skammt af doxýlamíni fjórum sinnum á dag. Talan fyrir lyfleysu fylgir ekki hér.', rh: ['nyqnef'], h: 'Histamínið er lokað úti', x: 'Á stærri skammti, eins og í svefntöflum, varð meira en helmingur syfjaður.', r: ['nyqnef', 'nyqmatur'], yfir: 'Já, en hægt. Eftir 10 tíma er um helmingur lyfsins enn í blóðinu.', ry: ['nyqdox'] },
    { id: 'morgunn', n: 'Sljóleiki daginn eftir', p: [0.3, 7.25, 0.6], h: 'Lyfið er enn í heilanum', x: 'Eldri ofnæmislyf stytta draumsvefn og gera fólki erfiðara að læra og einbeita sér. Þau tengjast líka slysum í umferð.', r: ['nyqga2len'] },
    { id: 'lifur', n: 'Of mikið parasetamól', p: [-0.7, 2.7, 0.7], alv: true, h: 'Sama lyf í mörgum pökkum', x: 'Parasetamól er í mörgum kveflyfjum og verkjalyfjum. Þá er auðvelt að taka það tvisvar án þess að vita af því. Flestir með lifrarbilun eftir parasetamól í bandarískri rannsókn höfðu tekið blandað lyf. Ef grunur er um of stóran skammt á að hringja strax í 112.', r: ['nyqapap'] },
    { id: 'seroton', n: 'Serótónínheilkenni', p: HJ, alv: true, h: 'Með sumum þunglyndislyfjum', x: 'Dextrómetorfan virðist líka hægja á upptöku serótóníns. Með SSRI-lyfi getur serótónín orðið of mikið. Kona á escítalóprami fékk hóstasaft og lenti á spítala með rugl og vöðvakippi. Hún náði sér.', r: ['nyqdm', 'nyqsero'] },
    { id: 'eldri', n: 'Ruglástand hjá eldra fólki', p: [0.1, 7.45, 0.5], alv: true, h: 'Eldri heili þolir þetta verr', x: 'Á sjúkrahúsum í Kanada var óráð algengara þar sem læknar gáfu þessi eldri ofnæmislyf oftar. Rannsóknin sýnir tengsl en ekki orsök.', r: ['nyqrugl'] },
  ],
  spurn: [
    { q: 'Hvar er hóstastöðin?', o: ['Í mænukylfu', 'Í litla heila', 'Í barkanum', 'Í þindinni'], x: 'Mænukylfan stýrir líka kyngingu, hnerra, hiksta og uppköstum.', b: '248' },
    { q: 'Hvaða efni í NyQuil gerir fólk syfjað?', o: ['Doxýlamín', 'Parasetamól', 'Dextrómetorfan', 'Dextrorfan'], x: 'Það sest á H1-viðtaka í heilanum svo histamín kemst ekki að.', r: ['nyqga2len'] },
    { q: 'Af hverju endist dextrómetorfan miklu lengur hjá sumum?', o: ['Ensímið CYP2D6 virkar ekki', 'Nýrun eru stærri', 'Maginn er tómur', 'Þau sofa lengur'], x: 'Helmingunartíminn fór úr 2,4 í 19 tíma í rannsókn.', r: ['nyqcyp'] },
    { q: 'Hvers vegna er varasamt að taka verkjatöflu með NyQuil?', o: ['Báðar geta innihaldið parasetamól', 'Þær eyða hvor annarri', 'Hóstinn versnar', 'Hitinn hækkar'], x: 'Þá getur skammturinn orðið of stór fyrir lifrina.', r: ['nyqapap'] },
  ],
}
