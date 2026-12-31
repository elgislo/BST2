import { HOFUD, KVID } from '../aukaverkanir'
import { hjarta, HJ, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const ondansetron: Lyfjagogn = {
  id: 'ondansetron', n: 'Ondansetrón', efni: 'Ondansetrón', serheiti: ['Zofran'], flokkur: 'melting', lina: 'Ógleði og uppköst', litur: '#ffa8d0',
  systur: [['Granísetrón', 'Dólasetrón', 'Palónósetrón', 'Trópísetrón'], 'RD 219; GG 350'],
  ferd: [
    munnur('Taflan er gleypt', 'Það er líka til sem tafla sem leysist upp á tungunni og í æð.', ['ondborn', 'ondlyfja']),
    { id: 'tharmar', n: 'Þarmar', h: 'Allt frásogast hratt', x: 'Lyfið er í hámarki í blóði eftir hálfan til tvo tíma. Þess vegna er það gefið áður en ógleðin á að koma.', r: ['ondlyfja'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Hluti hverfur strax', x: 'Lifrin brýtur niður hluta af lyfinu í fyrstu ferð. Um 60% komast út í blóðrásina.', b: '396', r: ['ondlyfja'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', hlut: 0.4, lif: ['lifur'] },
    hjarta(' Þaðan fer það til tauga í þörmum og heila.'),
    { id: 'nyru', n: 'Út aftur', h: 'Helmingur horfinn á 4 tímum', x: 'Lifrin sér um 95% af niðurbrotinu. Niðurbrotsefnin eru óvirk.', r: ['ondlyfja'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið tekur sæti serótóníns', x: 'Ondansetrón sest nákvæmlega þar sem serótónín á að sitja. Göngin haldast lokuð og engar jónir komast inn í taugina.', r: ['ondpdb'], an: ['Serótónín opnar göng', '5-HT3-viðtakinn er bæði viðtaki og göng. Þegar serótónín sest í hann opnast gat í miðjunni. Natríum streymir inn og taugin sendir boð.', undefined, ['ondpdb']], smatt: 'Raunveruleg bygging 5-HT3A-viðtakans úr mús með lyfinu, skorin í tvennt. Fimm eins einingar mynda göngin og sætin eru fimm.' },
    { t: 'Þarmurinn', g: 'vefur', sena: 'Thekjan', horn: { fra: [1.2, 0.9, 14.5], a: [0.45, -0.1, 0] }, ked: 'thekjan', h: 'Taugin heyrir ekki viðvörunina', x: 'Frumurnar losa serótónín eins og áður. Viðtakarnir á tauginni eru hins vegar uppteknir. Engin boð fara af stað.', r: ['ondkrabbi', 'ondpdb'], an: ['Þarmurinn slær viðvörun', 'Sumar frumur í þekjunni eru fullar af serótóníni. Krabbameinslyf og sumar veirur fá þær til að losa það á taugaenda.', undefined, ['ondkrabbi', 'ondrota']], lykill: [['#ffd24a', 'Serótónín'], ['#8a9cff', 'Veira'], ['#7de0c0', '5-HT3-viðtaki'], ['#ffa8d0', 'Lyfið', { medLyfi: true }]], smatt: 'Losun af völdum rótaveiru var sýnd í frumum úr fólki og í músum.' },
    { t: 'Uppköstin', g: 'vefur', sena: 'Uppkast', horn: { fra: [6.6, 0.9, 11.5], a: [0.1, 0, 0] }, ked: 'uppkast', h: 'Fá boð komast upp í heila', x: 'Uppkastastöðin fær fá boð og fer ekki í gang. Lyfið virkar betur á uppköst en á sjálfa ógleðina.', r: ['ondadgerd'], an: ['Heilinn stýrir uppköstum', 'Flökkutaugin ber boðin upp í mænukylfu. Þaðan fara skipanir til þindar og kviðvöðva. Þeir kreista magann og innihaldið fer upp.', '248, 467', ['ondrota']], lykill: [['#ffd24a', 'Boð upp'], ['#ff9a5a', 'Boð niður'], ['#ffa8d0', 'Lyfið', { medLyfi: true }]], smatt: 'Líffærin eru í réttum hlutföllum. Taugin er teiknuð einföld.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    thekjan: [['Veira eða krabbameinslyf ertir þekjuna.', 'Frumur losa serótónín.', 'Það sest á viðtaka á taugaenda.', 'Boð fara af stað til heilans.'], ['Serótónín losnar áfram.', 'Lyfið situr í viðtökunum.', 'Göngin haldast lokuð.', 'Taugin þegir.']],
    uppkast: [['Boð berast með flökkutauginni.', 'Mænukylfan fer í gang.', 'Þind og kviðvöðvar kreista magann.', 'Innihaldið fer upp vélindað.'], ['Fá boð fara upp taugina.', 'Mænukylfan er róleg.', 'Maginn heldur sínu.']],
  },
  mark: { skra: 'ondansetron', teg: 'bodgong', skali: 0.8, y: -1.1, himna: 1.35, gangur: -0.1, litir: ['#c08a5a', '#5f3a1e', '#e2c09c'], n: ['5-HT3-viðtaki', [1.5, 2.2, 0.3], 60], inn: ['#8fd0ff', 'Natríum'], ut: ['#ffd24a', 'Serótónín'], lyf: ['Ondansetrón', -60], uti: 'Utan við taugina', inni: 'Inni í tauginni' },
  ahrif: [
    { id: 'krabbi', n: 'Krabbameinslyf', p: [0.1, 6.4, 0.3], hl: 90, lif: ['heili'], d: 8, m: 'Uppköst mun sjaldnar', an: { h: 'Sum lyf valda miklum uppköstum', x: 'Cisplatín eykur losun serótóníns. Mælingar í þvagi fylgdu uppköstunum.', r: ['ondkrabbi'] }, med: { h: 'Úr 5,5 í 1,5 skipti', x: 'Þetta var miðgildið á sólarhring hjá 28 manns. Enginn á lyfinu þurfti aukalyf en 12 af 14 á lyfleysu.', r: ['ondkrabbi'] } },
    { id: 'magi', n: 'Magakveisa hjá börnum', p: [0.45, 2.5, 1.1], hl: 90, lif: ['magi'], d: 7, m: 'Færri kasta upp', an: { h: 'Vökvinn kemur upp aftur', x: 'Barn sem kastar upp heldur illa niðri vökva og getur þornað upp.', r: ['ondborn'] }, med: { h: '14% í stað 35%', x: 'Þetta er hlutfall 215 barna sem köstuðu upp á meðan þau drukku saltvatnsblöndu. Þau fengu eina töflu eða lyfleysu.', r: ['ondborn'] } },
    { id: 'adgerd', n: 'Eftir skurðaðgerð', p: HOFUD, hl: -90, lif: ['heili'], d: 8, m: 'Ógleði sjaldnar', an: { h: 'Algengt eftir svæfingu', x: 'Um 60% fundu fyrir ógleði eða köstuðu upp innan tveggja daga án lyfsins.', r: ['ondadgerd'] }, med: { h: 'Hjálpar einum af hverjum 5 til 6', x: 'Svona marga þarf að meðhöndla til að einn sleppi við ógleði eða uppköst sem hefði annars fengið þau.', r: ['ondadgerd'] } },
    { id: 'ristill', n: 'Ristill', p: [-0.6, 0.9, 1], hl: -90, lif: ['ristill'], d: 7, m: 'Hægari hreyfingar', med: { h: 'Sami viðtaki er í ristlinum', x: 'Serótónín stýrir líka hreyfingum þarmanna. Lyfið þéttir hægðir. Það hefur verið notað við iðraólgu með niðurgangi.', r: ['ondibs', 'ondpdb'] } },
  ],
  auka: [
    { id: 'haegd', n: 'Hægðatregða', p: KVID, ley: 2, lyf: 9, hopur: '120 manns með iðraólgu og niðurgang tóku lyfið daglega í 5 vikur og lyfleysu í aðrar 5.', rh: ['ondibs'], h: 'Þarmarnir hægja á sér', x: 'Serótónín ýtir undir hreyfingar þarmanna í gegnum þennan viðtaka.', r: ['ondibs', 'ondpdb'], yfir: 'Já, hjá öllum þegar skammturinn var minnkaður.', ry: ['ondibs'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, tala: 'Um 3 fleiri af hverjum 100', hopur: '53 rannsóknir á fólki sem fékk lyfið við skurðaðgerð. Borið saman við þá sem fengu það ekki.', rh: ['ondadgerd'], h: 'Lítill munur', x: 'Rannsóknin skýrir ekki hvers vegna hann kemur.', r: ['ondadgerd'] },
    { id: 'lifur', n: 'Hækkuð lifrargildi', p: [-0.7, 2.7, 0.7], tala: 'Um 3 fleiri af hverjum 100', hopur: '53 rannsóknir á fólki sem fékk lyfið við skurðaðgerð. Borið saman við þá sem fengu það ekki.', rh: ['ondadgerd'], h: 'Sést aðeins í blóðprufu', x: 'Lifrin vinnur úr nær öllu lyfinu.', r: ['ondadgerd', 'ondlyfja'] },
    { id: 'qt', n: 'Hjartsláttartruflun', p: HJ, alv: true, tala: 'Mjög sjaldgæf', h: 'Oftast þegar lyfið er gefið í æð', x: 'Lyfið getur lengt tímann sem hjartað er að hlaða sig aftur. Í 60 tilkynningum var fólk oftast með aðra sjúkdóma eða á öðrum lyfjum með sömu áhrif. Engin tengdist einni töflu.', r: ['ondqt'] },
    { id: 'medganga', n: 'Skarð í vör eða gómi hjá fóstri', p: KVID, alv: true, tala: '14 í stað 11 af 10.000', hopur: '1,8 milljónir meðganga í Bandaríkjunum. Lyfið var tekið á fyrsta þriðjungi.', rh: ['ondfostur'], h: 'Mjög lítil aukning', x: 'Hjartagallar voru ekki algengari þegar tekið var tillit til annars sem skildi hópana að.', r: ['ondfostur'] },
  ],
  spurn: [
    { q: 'Hvaða boðefni losar þarmurinn þegar hann slær viðvörun?', o: ['Serótónín', 'Insúlín', 'Dópamín', 'Adrenalín'], x: 'Það sest á 5-HT3-viðtaka á enda flökkutaugar.', r: ['ondkrabbi', 'ondrota'] },
    { q: 'Hvernig stöðvar ondansetrón boðin?', o: ['Það situr í sæti serótóníns svo göngin opnast ekki', 'Það eyðir serótóníni', 'Það lamar magann', 'Það drepur veiruna'], x: 'Serótónín losnar áfram en fær ekki sæti.', r: ['ondpdb'] },
    { q: 'Hvar er uppkastastöðin?', o: ['Í mænukylfu', 'Í maganum', 'Í litla heila', 'Í lifrinni'], x: 'Hún skipar þind og kviðvöðvum að kreista magann.', b: '248, 467' },
    { q: 'Af hverju getur lyfið valdið hægðatregðu?', o: ['Serótónín örvar líka hreyfingar þarmanna', 'Það þurrkar upp nýrun', 'Það stækkar ristilinn', 'Það eyðir trefjum'], x: 'Sami viðtaki er á taugum í þarmaveggnum.', r: ['ondibs', 'ondpdb'] },
  ],
}
