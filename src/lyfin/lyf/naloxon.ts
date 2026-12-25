import { hjarta, THVAG } from '../gogn'
import { HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const LYF = '#5fd0ff', OPI = '#ffc23d', MU = '#7f8fe0'
const HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }

export const naloxon: Lyfjagogn = {
  id: 'naloxon', n: 'Naloxón', efni: 'Naloxón', serheiti: ['Narcan'], flokkur: 'verkir', lina: 'Ofskömmtun ópíóíða', litur: LYF,
  ferd: [
    { id: 'nef', n: 'Nef', h: 'Úði í nef eða sprauta', x: 'Lyfið fer í gegnum slímhúðina og beint í blóðið. Taflan dugar ekki, því lifrin eyðir nær öllu áður en það nær út í líkamann.', b: 'Go 539; GG 512', r: ['nallyfh'], vegur: 'nef', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Þaðan er stutt til heilans.'),
    { id: 'heili', n: 'Heili', h: 'Verkar á fáeinum mínútum', x: 'Naloxón er fituleysanlegt og kemst hratt inn í heilann. Úði í nef verkar eftir um 3 til 4 mínútur og sprauta í æð eftir 1 til 2.', b: 'Go 539', r: ['nalpet'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Hverfur fljótt', x: 'Lifrin festir glúkúrónsýru við lyfið og þá verður það óvirkt. Það helmingast á einni til tveimur klukkustundum.', b: 'GG 512; Go 539', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Óvirka efnið fer út með þvagi.', b: 'GG 512', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Sætið', g: 'vefur', sena: 'Saetid', ked: 'saeti', horn: HORN, h: 'Naloxón tekur sætið', x: 'Það situr á sama stað og ópíóíðinn en kveikir ekki á viðtakanum. Hann lokast að innan og G-próteinið fær engin boð.', b: 'RD 558; Go 538', r: ['nalbygg'], an: ['Ópíóíðinn heldur opnu', 'Fentanýl situr djúpt í viðtakanum. Þá opnast hann að innan og G-prótein kemst að. Það hemur taugafrumuna.', 'RD 551', ['nalfen']], lykill: [[MU, 'μ-viðtaki'], ['#c58af0', 'Hlutinn sem hreyfist'], ['#4fb878', 'G-prótein'], [OPI, 'Fentanýl'], [LYF, 'Naloxón', { medLyfi: true }]], smatt: [['Raunverulegar byggingar. Naloxón getur líka setið á viðtaka með G-próteini, en þá helst það óvirkt.', ['nalfen', 'nalbygg']]] },
    { t: 'Öndunin', g: 'vefur', sena: 'Andinn', hluti: 'Lifun', horn: { fra: [1.4, 0.9, 13.4], a: [0.9, 0.05, 0] }, h: 'Öndunin fer aftur af stað', x: 'Öndunarstöðin í heilastofninum losnar undan ópíóíðanum. Þá berast boð til þindarinnar og fólk vaknar oft stuttu síðar.', b: 'Go 538; Me 355', r: ['ondop', 'nalnef'], an: ['Heilinn gleymir að anda', 'Ópíóíðinn þaggar niður í öndunarstöðinni. Koltvísýringur safnast upp og súrefnið klárast. Það er þetta sem dregur fólk til dauða.', 'Me 355', ['ondop']], lykill: [[OPI, 'Ópíóíði'], ['#fff0a0', 'Taugaboð'], ['#b7c0d8', 'Koltvísýringur']], smatt: [['Myndin er úr 3.712 skráðum tilvikum í Kanada. Enginn samanburðarhópur var.', ['nalbc']], ['Færri virðast deyja þar sem lyfinu er dreift til almennings, en alltaf þarf að hringja í 112.', ['nalheim']]] },
    { t: 'Kapphlaupið', g: 'vefur', sena: 'Kapphlaupid', hluti: 'Ferlar', horn: { fra: [0.4, 1.4, 14], a: [0.4, 0, 0] }, h: 'Naloxón klárast fyrst', x: 'Áhrifin endast í 20 til 90 mínútur en ópíóíðinn oft lengur. Þegar naloxónið hverfur getur hann sest aftur og öndunin hægst á ný.', b: 'Go 539, 540; RD 554', r: ['nalhaeg'], an: ['Keppt um sömu sætin', 'Sameindirnar losna og setjast til skiptis. Sú sem meira er af, eða heldur fastar, er oftar í sætinu.', 'Me 33', ['nalhaeg']], lykill: [[OPI, 'Ópíóíði'], [LYF, 'Naloxón', { medLyfi: true }]], smatt: 'Tímalínan er til skýringar. Naloxón er teiknað með 1,2 klst. helmingunartíma og ópíóíðinn með 8 klst. sem dæmi.' },
    { t: 'Fráhvörfin', g: 'vefur', sena: 'Frahvarf', ked: 'frahvarf', horn: HORN, h: 'Bremsan hverfur á augabragði', x: 'Nú heldur ekkert aftur af frumunni. cAMP flæðir, hún skýtur ört og losar noradrenalín. Fólk fær fráhvörf á fáeinum mínútum.', b: 'GG 487; Go 540', r: ['nallc'], an: ['Fruman hefur vanist efninu', 'Ópíóíði hemur frumuna dag eftir dag. Hún bætir við ensímum sem búa til cAMP til að vega upp á móti.', 'GG 487', ['nallc']], lykill: [['#c98ab8', 'Taugafruma'], ['#4fb878', 'Ensím'], ['#ffe27a', 'cAMP'], [OPI, 'Ópíóíði'], ['#ff8a5c', 'Noradrenalín'], [LYF, 'Naloxón', { medLyfi: true }]], smatt: 'Á við fólk sem notar ópíóíða að staðaldri. Fruman er úr locus coeruleus í heilastofni. Þetta er rannsakað í músum og rottum.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    saeti: [['Fentanýl sest í viðtakann.', 'Hann opnast að innan.', 'G-prótein virkjast.', 'Taugafruman þagnar.'], ['Naloxón sest í sama sæti.', 'Viðtakinn lokast.', 'G-próteinið losnar frá.', 'Taugafruman vaknar.']],
    frahvarf: [['Ópíóíði hemur frumuna.', 'Hún bætir við ensímum.', 'Jafnvægið helst með efninu.'], ['Naloxón ýtir ópíóíðanum burt.', 'cAMP rýkur upp.', 'Fruman skýtur ört.', 'Fráhvörf byrja.']],
  },
  ahrif: [
    { id: 'ondun', n: 'Öndun', p: [0.05, 6.6, 0.3], hl: -90, sv: 'heilastofn', m: 'Öndunin fer af stað', an: { h: 'Öndunarstöðin þegir', x: 'Ópíóíðar á μ-viðtökum hægja á önduninni og geta stöðvað hana.', b: 'Go 538', r: ['ondop'] }, med: { h: 'Yfirleitt innan 10 mínútna', x: 'Í rannsókn á neyslurými þurftu 9 af 100 aukaskammt eftir sprautu í vöðva en 23 af 100 eftir sama magn í nef.', r: ['nalnef'] } },
    { id: 'augu', n: 'Sjáöldur', p: [0.33, 6.75, 0.65], hl: 90, m: 'Sjáöldrin víkka', an: { h: 'Örsmá sjáöldur', x: 'Þetta er eitt af þremur merkjum ofskömmtunar. Hin eru meðvitundarleysi og hæg öndun.', b: 'Me 355' }, med: { h: 'Verða aftur eðlileg', x: 'Ópíóíðar þrengja sjáöldrin um μ-viðtaka. Þegar þeir losna víkka þau.', b: 'Go 538, 540' } },
    { id: 'verkir', n: 'Verkir', p: [-0.2, 7.6, 0.6], hl: -90, lif: ['heili'], d: 8, m: 'Verkurinn kemur aftur', an: { h: 'Ópíóíðinn deyfir', x: 'Hann hemur taugafrumur sem bera verkjaboð.', b: 'RD 551' }, med: { h: 'Deyfingin hverfur líka', x: 'Naloxón greinir ekki á milli öndunar og verkja. Eigin endorfín líkamans verka heldur ekki á meðan.', b: 'RD 558; Go 539' } },
    { id: 'tharmar', n: 'Þarmar', p: [0, 1, 0.9], hl: 90, m: 'Þarmar fara af stað', an: { h: 'Ópíóíðar hægja á þörmum', x: 'Þess vegna fylgir þeim hægðatregða.', b: 'Go 538' }, med: { h: 'Notað með sumum verkjatöflum', x: 'Gleypt naloxón nær til þarmanna en lifrin eyðir því áður en það kemst í heilann. Þá helst verkjastillingin.', b: 'Go 539, 540; GG 512' } },
    { id: 'annad', n: 'Önnur efni', p: [-0.6, 2.7, 0.75], hl: -90, m: 'Virkar ekki á áfengi', med: { h: 'Aðeins ópíóíðar', x: 'Áfengi og róandi lyf verka á aðra viðtaka. Ef enginn ópíóíði er í líkamanum gerir það nær ekkert.', b: 'GG 511; Go 540' } },
  ],
  auka: [
    { id: 'frahvorf', n: 'Fráhvörf', p: HOFUD, tala: '31 af 100', hopur: '3.712 tilvik í Kanada þar sem nærstaddir gáfu naloxón.', rh: ['nalbc'], h: 'Miðlungi mikil eða slæm', x: 'Hin fengu lítil eða engin. Þau voru algengari þegar meira var gefið. Fráhvörfin líða hjá þegar naloxónið klárast.', b: 'Go 540', r: ['nalbc'] },
    { id: 'uppkost', n: 'Ógleði og uppköst', p: MAGI, tala: 'Hluti fráhvarfa', h: 'Hætta ef fólk er sljótt', x: 'Uppköst geta farið ofan í lungun ef fólk er ekki vel vakandi.', b: 'Go 540' },
    { id: 'orolleiki', n: 'Órói og sviti', p: [0.95, 3.6, 0.6], tala: 'Hluti fráhvarfa', h: 'Gæsahúð, sviti og verkir', x: 'Fólk getur vaknað ringlað og hrætt.', b: 'Go 540' },
    { id: 'hjarta', n: 'Hraður hjartsláttur', p: [0.25, 4.3, 0.6], tala: 'Hluti fráhvarfa', h: 'Adrenalín losnar', x: 'Blóðþrýstingurinn getur hækkað um tíma.', b: 'Go 540' },
    { id: 'aftur', n: 'Öndunin hægist aftur', p: [0.05, 6.6, 0.3], alv: true, kort: 'ondun', h: 'Þegar lyfið klárast', x: 'Hættan er mest eftir langvirka ópíóíða. Þess vegna er fylgst með fólki í nokkrar klukkustundir.', b: 'Go 540, 541; RD 554', r: ['nalaftur'] },
    { id: 'lungu', n: 'Vökvi í lungum', p: [-0.95, 3.9, 0.4], alv: true, tala: 'Mjög sjaldgæft', h: 'Óvíst hvort lyfið veldur', x: 'Þetta kemur líka fyrir eftir ofskömmtun án naloxóns.', b: 'Go 540' },
  ],
  spurn: [
    { q: 'Hvernig stöðvar naloxón áhrif ópíóíða?', o: ['Það sest í sæti þeirra á viðtakanum án þess að kveikja á honum', 'Það brýtur þá niður í lifrinni', 'Það örvar öndunarstöðina beint', 'Það bindur þá í maganum'], x: 'Þetta kallast samkeppnishindrun.', b: 'Go 538; Me 33' },
    { q: 'Hvers vegna getur öndunin hægst aftur eftir naloxón?', o: ['Naloxón hverfur fyrr en margir ópíóíðar', 'Naloxón breytist í morfín', 'Viðtakarnir eyðast', 'Lungun þreytast'], x: 'Áhrif naloxóns endast í 20 til 90 mínútur.', b: 'Go 539, 540' },
    { q: 'Hvers vegna er naloxón ekki gefið í töflu við ofskömmtun?', o: ['Lifrin eyðir nær öllu áður en það nær til heilans', 'Það leysist ekki upp í vatni', 'Maginn dregst saman', 'Það binst fæðu'], x: 'Minna en 2% komast út í blóðrásina.', b: 'Go 539; GG 512' },
    { q: 'Hvað veldur snöggum fráhvörfum eftir naloxón?', o: ['Taugafrumur sem höfðu vanist ópíóíða losna allar í einu', 'Naloxón er ávanabindandi', 'Blóðsykur fellur', 'Of mikið súrefni'], x: 'Frumurnar höfðu bætt við sig ensímum til að vega upp á móti ópíóíðanum.', b: 'GG 487', r: ['nallc'] },
  ],
}
