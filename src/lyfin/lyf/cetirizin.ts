import { HOFUD } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ff6fc0', HIS = '#ff9a4d', HYD = '#7fe0a0'
const BORN = 'Börn á aldrinum 6 til 11 ára með frjókornaofnæmi, í 14 daga. 231 í hvorum hópi.', HUD: [number, number, number] = [-0.75, 4.35, 0.75]

export const cetirizin: Lyfjagogn = {
  id: 'cetirizin', n: 'Cetírizín', efni: 'Cetírizín', serheiti: ['Zyrtec'], flokkur: 'ondun', lina: 'Frjókornaofnæmi og ofsakláði', litur: LYF,
  systur: [['Levócetirisín', 'Fexófenadín'], 'RD 358'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Mest af því fer í blóðið', x: 'Meira en 70% af skammtinum nýtast. Mest er af lyfinu í blóði eftir um klukkutíma.', b: 'GG 1913', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin breytir því lítið', x: 'Cetírizín er sjálft niðurbrotsefni úr eldra ofnæmislyfi, hýdroxýsíni. Lifrin hefur því lítið að gera.', b: 'GG 911, 920', r: ['cetyfir'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Þannig nær það til húðar, nefs og augna.'),
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi, að mestu óbreytt', x: 'Um 71% af lyfinu fer óbreytt í þvag. Helmingurinn er farinn á rúmum níu tímum en það gengur hægar ef nýrun starfa illa.', b: 'GG 1913', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið lokar H1', x: 'Histamín kemst ekki að og æðin helst þétt. Annar helmingur lyfsins, levócetírizín, losnar mjög hægt af viðtakanum.', b: 'GG 920', r: ['cetyfir'], an: ['Histamín kveikir á H1', 'Viðtakinn hækkar kalsíum í frumum æðaveggjarins. Þær losa þá takið hver á annarri.', 'Ja 618', ['h1gq', 'histleki']], lykill: [[HIS, 'Histamín'], ['#ffe27a', 'Kalsíumboð']], smatt: [['Myndin sýnir deslóratadín, ekki cetírizín. Engin opin bygging er til með cetírizíni, svo hér situr deslóratadín, annað ofnæmislyf, í raunverulegum viðtaka úr mönnum.', ['h1bygg']]] },
    { t: 'Húðin', g: 'vefur', sena: 'Flekkur', horn: { fra: [0.8, 1, 14.5], a: [0.4, 0.1, 0] }, ked: 'hud', h: 'Þrotinn hjaðnar', x: 'Mastfrumurnar losa jafn mikið histamín og áður. Það mældist beint í húð tíu manna með ofnæmi. Þrotinn og roðinn minnkuðu samt.', r: ['cethud'], an: ['Ofsakláði', 'Mastfrumur í leðurhúðinni losa histamín. Æðin lekur, vökvinn lyftir húðinni og taugaendar senda boð um kláða.', 'Ja 618, 619'], lykill: [[HIS, 'Histamín'], ['#ffe39a', 'Vökvi úr blóði'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Mastfrumur, æð og viðtakar eru stækkuð miðað við húðina.' },
    { t: 'Heilinn', g: 'vefur', sena: 'Heilinn', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, rofi: ['Hýdroxýsín', 'Cetírizín'], h: 'Lítið kemst inn', x: 'Dæla í æðaveggnum skilar lyfinu aftur í blóðið. Eftir eina 10 mg töflu sat það á um 13% H1-viðtaka í heilanum. Tvöfalt meira lyf tvöfaldaði hlutfallið.', r: ['cetheili', 'cetdaela'], an: ['Eldra lyfið fer í gegn', 'Hýdroxýsín er forveri cetírizíns en dælan þekkir það ekki. Það sat á um 68% viðtakanna og fólk varð syfjað.', 'GG 925', ['cetheili', 'cetdaela', 'cethyd']], lykill: [[HIS, 'Histamín'], [HYD, 'Hýdroxýsín'], [LYF, 'Cetírizín'], ['#d8923e', 'P-glýkóprótein']], smatt: [['Átta viðtakar sýna hlutföllin úr heilaskönnun. Fimm karlar voru í hverjum hópi.', ['cetheili']]] },
    { t: 'Dagurinn', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Ein tafla endist í sólarhring', timi: { eining: 'klukka', max: 15.5, bil: [
      { fra: 0, x: 'Tafla er tekin klukkan 8. Hún leysist upp og lyfið fer hratt í blóðið.', b: 'GG 1913', lysa: [{ id: 'magi', texti: 'Taflan leysist upp', hlid: 90 }] },
      { fra: 1, x: 'Histamíni var stungið í húð í rannsókn á levócetírizíni, virka helmingi lyfsins. Þrotinn var minni strax eftir klukkutíma.', r: ['cetthroti'], lysa: [{ id: 'hjarta', texti: 'Mest í blóði', hlid: 90 }] },
      { fra: 4, x: 'Nú er verkunin mest. Þrotinn varð yfir 95% minni hjá öllum 18 þátttakendunum þegar best lét.', r: ['cetthroti'], lysa: [{ id: 'hjarta', texti: 'Mest verkun í húð', hlid: 90 }] },
      { fra: 9.4, x: 'Helmingurinn er farinn úr blóðinu með þvagi. Verkunin helst þó áfram fram á næsta dag.', b: 'GG 1913', r: ['cetthroti'], lysa: [{ id: 'nyru', texti: 'Skilja lyfið út', hlid: 90 }] },
    ] } },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { hud: [['Mastfrumur losa histamín.', 'Það sest á H1-viðtaka á æð og taug.', 'Æðin lekur og húðin lyftist.', 'Taugin sendir boð um kláða.'], ['Mastfrumur losa histamín eins og áður.', 'Lyfið situr á H1-viðtökunum.', 'Minna lekur úr æðinni.', 'Þrotinn hjaðnar og kláðinn minnkar.']] },
  mark: { skra: 'loratadin', teg: 'blokki', skali: 0.95, y: 0.6, himna: 1.5, litir: ['#6fb3b0', '#275458', '#c2e4e2'], n: ['H1-viðtaki', [1.2, 0.2, 0.4], 60], inn: [HIS, 'Histamín'], ut: ['#ffe27a', 'Kalsíumboð'], lyf: ['Deslóratadín, ekki cetírizín', -120], uti: 'Utan frumu', inni: 'Inni í æðaþelsfrumu' },
  ahrif: [
    { id: 'hud', n: 'Húð', p: HUD, hl: -90, sv: 'blettur', d: 8, m: 'Minni ofsakláði', an: { h: 'Rauðir flekkir sem klæjar í', x: 'Ofsakláði getur staðið í margar vikur. Oft finnst engin skýring.', b: 'Ja 619' }, med: { h: 'Fleiri losna alveg við flekkina', x: 'Það gerðist um 2,7 sinnum oftar en á lyfleysu. Áhrifin á kláða og lífsgæði sjást líka í nýrri samantekt á 211 rannsóknum.', r: ['cetcoch', 'ceturt'] } },
    { id: 'nef', n: 'Nef', p: [0, 6.45, 0.95], hl: 70, sv: 'blettur', d: 6, m: 'Minna nefrennsli og hnerri', an: { h: 'Slímhúðin bólgnar', x: 'Frjókorn láta mastfrumur losa histamín. Nefið rennur og fólk hnerrar.', b: '412' }, med: { h: 'Einkennin minnka', x: 'Þau minnkuðu um 37% á lyfinu en 23% á lyfleysu eftir viku. Munurinn á nýrri ofnæmislyfjum er annars lítill.', r: ['cetsar', 'cetnef'] } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.3, 0.6], hl: -90, lif: ['heili'], m: 'Vakan helst að mestu', an: { h: 'Boðefni vökunnar', x: 'Histamín er líka boðefni í heila. Þar á það þátt í að stilla svefn og vöku.', b: 'RD 509' }, med: { h: 'Sumir finna fyrir syfju', x: 'Hún er aðeins algengari en af skyldum nýrri lyfjum en mun minni en af eldri ofnæmislyfjum.', b: 'GG 924', r: ['cethyd'] } },
    { id: 'lif', n: 'Lífsgæði', p: [0.75, 3.2, 0.55], hl: 90, sv: 'blettur', d: 9, m: 'Daglegt líf auðveldara', an: { h: 'Ofnæmi truflar fleira en nefið', x: 'Fólk með ofnæmi allt árið á erfiðara með dagleg störf og líður verr.', r: ['cetpar'] }, med: { h: 'Munur sást eftir viku', x: 'Í rannsókn á 321 fullorðnum batnaði bæði líðan og geta til daglegra starfa meira en á lyfleysu.', r: ['cetpar'] } },
  ],
  auka: [
    { id: 'syfja', n: 'Syfja', p: HOFUD, af: 1000, ley: 0, lyf: 13, hopur: BORN, rh: ['lorborn'], h: 'Algengari en á lyfleysu', x: 'Þrjú af 231 barni urðu syfjuð. Hjá fullorðnum er munurinn meiri: tólf á lyfinu og þrír á lyfleysu í rannsókn á 311 manns.', r: ['lorborn', 'cetsar', 'cetlevo'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, af: 1000, ley: 31, lyf: 35, hopur: BORN, rh: ['lorborn'], h: 'Nær jafn algengur á lyfleysu', x: 'Munurinn er fjögur börn af hverjum 1.000. Það getur verið tilviljun.', r: ['lorborn'] },
    { id: 'hals', n: 'Hálsbólga', p: [0.05, 5.5, 0.55], af: 1000, ley: 35, lyf: 35, hopur: BORN, rh: ['lorborn'], h: 'Enginn munur', x: 'Allt sem kemur upp á meðan rannsókn stendur er skráð, líka venjulegt kvef.', r: ['lorborn'] },
    { id: 'kladi', n: 'Kláði þegar lyfinu er hætt', p: HUD, tala: 'Sjaldgæft', hopur: '209 tilkynningar í Bandaríkjunum 2017 til 2023.', rh: ['cetkladi'], h: 'Kemur um tveimur dögum síðar', x: 'Þetta sést helst eftir margra mánaða daglega notkun. Fólkið hafði ekki haft kláða fyrir. Ekki er vitað hvers vegna þetta gerist.', r: ['cetkladi', 'cetaftur'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.7, 0.7], tala: 'Ekki meiri áhætta', h: 'Fósturgallar voru ekki algengari', x: 'Konur sem tóku lyfið voru bornar saman við aðrar þungaðar konur. Það er annað tveggja ofnæmislyfja sem bókin nefnir helst á meðgöngu.', b: 'GG 926', r: ['cetmed'] },
  ],
  spurn: [
    { q: 'Hvað gerir cetírizín við mastfrumur í ofsakláða?', o: ['Lítið, þær losa áfram histamín', 'Drepur þær', 'Tæmir þær af histamíni', 'Lokar IgE-viðtökum þeirra'], x: 'Lyfið lokar H1-viðtökum á æðum og taugum. Losunin mældist óbreytt.', r: ['cethud'] },
    { q: 'Hvers vegna veldur cetírizín minni syfju en hýdroxýsín?', o: ['Dæla í æðavegg heilans hendir því út', 'Það er brotið niður í lifur', 'Það sest ekki á H1-viðtaka', 'Það örvar heilann'], x: 'Dælan heitir P-glýkóprótein. Hún þekkir cetírizín en ekki hýdroxýsín.', r: ['cetdaela', 'cetheili'] },
    { q: 'Hvernig fer mest af cetírizíni úr líkamanum?', o: ['Óbreytt með þvagi', 'Sem niðurbrotsefni með galli', 'Með útöndun', 'Með svita'], x: 'Um 71% skila sér óbreytt í þvagi. Þess vegna skiptir nýrnastarfsemin máli.', b: 'GG 1913' },
    { q: 'Hvað lyftir húðinni í ofsakláða?', o: ['Vökvi sem lekur úr æðum', 'Nýjar húðfrumur', 'Fita sem safnast fyrir', 'Slím úr kirtlum'], x: 'Histamín opnar bil í æðaveggnum og vökvinn safnast í leðurhúðina.', b: 'Ja 618' },
  ],
}
