import { KVID, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#6fe08a', AND = '#7d9be8', THR = '#ff8a3c', XA = '#a77cf5'

export const enoxaparin: Lyfjagogn = {
  id: 'enoxaparin', n: 'Enoxaparín', efni: 'Enoxaparín', heiti: 'Enoxaparín', serheiti: ['Klexane', 'Clexane', 'Lovenox', 'Inhixa'], flokkur: 'hjarta', lina: 'Blóðþynning', litur: LYF,
  systur: [['Dalteparín', 'Tinzaparín', 'Nadróparín'], 'RD 324; GG 854, 858'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprauta undir húð', x: 'Enoxaparín er búið til úr heparíni með því að brjóta löngu keðjurnar í stutta búta. Þeir komast ekki heldur í gegnum þarmavegginn. Nær allt lyfið berst þó í blóðið úr húðinni, og mest er af því eftir um þrjár klukkustundir.', b: 'GG 854, 1926; RD 324', vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Lyfið verkar í blóðinu sjálfu.', ['gghep']),
    { id: 'nyru', n: 'Nýru', h: 'Nýrun losa líkamann við lyfið', x: 'Stuttu keðjurnar endast lengur í blóðinu en heparín. Magnið helmingast á um fjórum klukkustundum. Ef nýrun starfa illa safnast lyfið fyrir og blæðingarhætta eykst.', b: 'GG 858, 1926; RD 324', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Lengdin', g: 'vefur', sena: 'Lengdin', hluti: 'Samanburdur', horn: { fra: [0.8, 0.7, 13], a: [0.4, 0, 0] }, rofi: ['Heparín', 'Enoxaparín'], h: 'Stutta keðjan stöðvar einkum þátt Xa', x: 'Enoxaparín grípur andþrombín og breytir lögun þess, eins og heparín. Þá læsir andþrombín storkuþætti Xa. Helmingur keðjanna eða meira er of stuttur til að halda líka í þrombín, svo það sleppur oftar.', b: 'GG 855, 856', r: ['hepxa'], an: ['Löng keðja nær í bæði ensímin', 'Heparín er að meðaltali um 40 sykrur. Keðjan nær yfir bæði andþrombín og þrombín og hemlar þau jafnt.', 'GG 855', ['hepbru']], lykill: [[AND, 'Andþrombín'], [THR, 'Þrombín'], [XA, 'Storkuþáttur Xa'], [LYF, 'Keðjan']], smatt: [['Þetta er sama mynd og á síðu heparíns. Próteinin eru raunveruleg bygging andþrombíns og þrombíns á keðju sem líkist heparíni, ekki enoxaparíni. Stutta keðjan er teiknuð. ', ['hepbru']], ['Prótamín, móteitur heparíns, nær aðeins taki á löngu keðjunum og stöðvar enoxaparín því aðeins að hluta.', ['gghep']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'faetur', n: 'Djúpar bláæðar', p: [-0.95, -4.2, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Færri nýir tappar en með heparíni', an: { h: 'Tappi í bláæð', x: 'Blóð sem rennur hægt storknar frekar. Tappinn getur stækkað og bútur losnað.', b: '344' }, med: { h: 'Færri fengu nýjan tappa', x: 'Í 29 rannsóknum með yfir 10.000 manns voru stuttar heparínkeðjur bornar saman við heparín í æð. Færri fengu nýjan tappa og tapparnir minnkuðu meira. Dánartíðni var svipuð.', r: ['enoxcoch'] } },
    { id: 'lungu', n: 'Lungu', p: [0.75, 4.3, 0.6], hl: 90, lif: ['lungu'], m: 'Meðferð getur farið fram heima', an: { h: 'Tappinn berst til lungna', x: 'Tappi úr bláæð fer í gegnum hjartað og festist í æðum lungnanna. Það heitir lungnablóðrek.', b: '344' }, med: { h: 'Verkunin er fyrirsjáanleg', x: 'Svörunin er jafnari en við heparíni, svo yfirleitt þarf ekki að mæla storknun í blóðprufu. Þess vegna er hægt að meðhöndla tappa í bláæð og lungum utan sjúkrahúss.', b: 'GG 857, 858' } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: -100, lif: ['hjarta'], m: 'Minni storka í kransæð', an: { h: 'Tappi í kransæð', x: 'Þegar fituskella í kransæð rifnar storknar blóð á henni. Þá fær hjartavöðvinn of lítið súrefni.', b: 'RD 279' }, med: { h: 'Notað við hjartaáfalli', x: 'Stuttar heparínkeðjur hafa að mestu tekið við af heparíni í æð við hvikulli hjartaöng og hjartaáfalli.', b: 'GG 857' } },
  ],
  auka: [
    { id: 'blaeding', n: 'Alvarleg blæðing', p: KVID, alv: true, tala: 'Sjaldnar en með heparíni', hopur: 'Fólk með blóðtappa í bláæð, 25 rannsóknir með 8780 manns.', rh: ['enoxcoch'], h: 'Verkunin er líka hættan', x: 'Blóð sem storknar hægar lokar sári seinna. Hættan eykst ef nýrun losa lyfið hægt.', b: 'GG 858' },
    { id: 'hit', n: 'Of fáar blóðflögur', p: LAERI, alv: true, tala: 'Enginn af 333', hopur: 'Sjúklingar eftir mjaðmaaðgerð sem fengu enoxaparín. 9 af 332 fengu þetta með heparíni.', rh: ['hephit'], h: 'Sjaldgæfara en með heparíni', x: 'Mótefni gegn heparíni og próteininu PF4 virkja blóðflögur og þær kekkjast. Stuttu keðjurnar valda þessu sjaldnar, en það getur samt gerst.', b: 'GG 859', r: ['hephit'] },
    { id: 'bein', n: 'Beinþynning', p: [0.05, 2.2, 0.5], tala: 'Sjaldgæft', h: 'Minni hætta en með heparíni', x: 'Langvarandi notkun heparíns getur veikt bein. Hættan er minni með stuttu keðjunum.', b: 'GG 859; RD 325' },
  ],
  spurn: [
    { q: 'Hvers vegna hemlar enoxaparín þátt Xa meira en þrombín?', o: ['Flestar keðjurnar eru of stuttar til að halda í þrombín', 'Það binst ekki andþrombíni', 'Það brýtur þrombín niður', 'Það lokar K-vítamíni'], x: 'Til að halda í þrombín þarf keðjan að vera að minnsta kosti 18 sykrur.', b: 'GG 855' },
    { q: 'Hvaða líffæri losar líkamann við enoxaparín?', o: ['Nýrun', 'Lungun', 'Húðin', 'Miltað'], x: 'Ef nýrun starfa illa safnast lyfið fyrir.', b: 'GG 858, 1926' },
    { q: 'Hvers vegna stöðvar prótamín enoxaparín aðeins að hluta?', o: ['Það nær illa taki á stuttum keðjum', 'Enoxaparín er jákvætt hlaðið', 'Prótamín brotnar niður í lifur', 'Enoxaparín er ekki úr heparíni'], x: 'Prótamín binst löngu keðjunum.', b: 'GG 859' },
  ],
}
