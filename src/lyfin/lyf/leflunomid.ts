import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#6fe0c0', PYR = '#5aa8ff', PUR = '#ffb45a'

export const leflunomid: Lyfjagogn = {
  id: 'leflunomid', n: 'Leflúnómíð', efni: 'Leflúnómíð', serheiti: ['Arava'], flokkur: 'gigt', lina: 'Liðagigt og sóragigt', litur: LYF,
  ferd: [
    munnur('Taflan er gleypt', 'Leflúnómíð er forlyf. Það verkar varla fyrr en líkaminn hefur breytt því.', ['lefyfir']),
    { id: 'tharmar', n: 'Þarmar og lifur', h: 'Lyfið verður virkt', x: 'Nær allt breytist í teríflúnómíð í þarmavegg og lifur. Teríflúnómíð er líka selt sem lyf við MS.', r: ['lefkin', 'lefyfir', 'lefms'], vegur: 'tharmar', fra: 'forlyf', til: 'virkt', lif: [...SMA, 'lifur'] },
    hjarta(' Yfir 99% hanga á próteinum í blóðinu.', ['lefyfir']),
    { id: 'gall', n: 'Hringrás', h: 'Aftur og aftur um þarmana', x: 'Lifrin losar lyfið með galli en þarmarnir taka það upp á ný. Þess vegna endist það svo lengi.', b: 'RD 355', r: ['lefskol'], vegur: 'gall', fra: 'virkt', til: 'virkt', lif: ['lifur', 'gallbladra', ...SMA] },
    { id: 'ut', n: 'Út aftur', h: 'Helmingast á um tveimur vikum', x: 'Um helmingur fer út með hægðum og hitt að mestu með þvagi. Leifar geta fundist í allt að tvö ár.', r: ['lefkin', 'lefskol'], vegur: 'ristill', fra: 'virkt', til: 'ovirkt', lif: ['risristill', 'thverristill', 'fallristill', 'nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið situr í göngunum', x: 'Göngin liggja inn að virka setinu. Þegar lyfið fyllir þau stöðvast ensímið og byggingarefnin klárast.', b: 'RD 355', r: ['lefbygg', 'lefverk'], an: ['Ensím sem hjálpar til við DNA', 'DHODH situr á innri himnu hvatberans. Það er eitt af skrefunum þegar fruman smíðar pýrimídín, efnin sem verða að C og T í DNA.', undefined, ['lefverk']], lykill: [[PYR, 'Díhýdróórótat'], ['#ff8ad0', 'Órótat'], [LYF, 'Teríflúnómíð', { medLyfi: true }]], smatt: [['Raunveruleg bygging úr mönnum. Himnunni og hjálparsameindinni FMN er sleppt.', ['lefbygg']]] },
    { t: 'T-fruman', g: 'vefur', sena: 'Skipting', horn: { fra: [1.4, 1.2, 15], a: [0.45, 0, 0] }, h: 'Fruman kemst ekki í gegnum afritunina', x: 'Hana vantar pýrimídín. Hún bíður í fasanum G1 en deyr ekki. Aðrar frumur komast betur af því þær geta endurnýtt gömul pýrimídín.', r: ['leftfr', 'lefverk'], an: ['T-fruma margfaldar sig', 'Þegar T-fruma ræsist skiptir hún sér ört. Hún þarf þá allt að áttfalt meira af pýrimídíni og smíðar það sjálf.', undefined, ['lefverk']], lykill: [[PYR, 'Pýrimídín (C og T)'], [PUR, 'Púrín (A og G)'], ['#e08a4a', 'Hvatberi'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Einfölduð mynd. Fruman skiptir sér í raun á mörgum klukkustundum.' },
    { t: 'Hnúinn', g: 'vefur', sena: 'Hnui', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, h: 'Bólgan minnkar', x: 'Færri nýjar T-frumur bætast við. Um 56 af 100 fengu greinilegan bata en 29 af 100 á lyfleysu.', r: ['lefcoch', 'lefverk'], an: ['T-frumur halda bólgunni gangandi', 'Þær safnast í liðhimnuna og ræsa aðrar frumur. Beinið eyðist smám saman.', 'RD 351'], lykill: [['#8f7ae8', 'T-frumur'], ['#e8a04a', 'Stórfrumur'], ['#5fb8d8', 'B-frumur'], ['#c65aa8', 'Beinætur']] },
    { t: 'Útskolun', g: 'vefur', sena: 'Hringras', rofi: ['Hringrásin', 'Kólestýramín'], horn: { fra: [1.2, 0.8, 12.5], a: [0.4, 0, 0] }, h: 'Hringurinn rofinn', x: 'Kólestýramín er kvoða sem frásogast ekki. Hún grípur lyfið í þarminum og fylgir því út. Helmingunartíminn fer úr um 15 dögum í 1 til 2.', r: ['lefyfir'], an: ['Lyfið fer í hringi', 'Það berst með galli niður í þarma og frásogast þar aftur. Portæðin skilar því í lifrina.', 'RD 355', ['lefskol']], lykill: [[LYF, 'Lyfið'], ['#f0e2c0', 'Kólestýramín', { medLyfi: true }]], smatt: 'Þetta er gert ef losna þarf fljótt við lyfið, til dæmis vegna þungunar eða alvarlegra aukaverkana.' },
    { t: 'Vikurnar', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Lengi inn og lengi út', hluti: 'Blodmagn', timi: { eining: 'vika', max: 40, bil: [
      { fra: 0, x: 'Lyfið safnast upp, því lítið fer út á hverjum degi.', r: ['lefkin'], lysa: [{ id: 'lifur', texti: 'Safnast upp', hlid: -90 }] },
      { fra: 4, x: 'Í sóragigt sáust fyrstu áhrifin á húðina eftir 4 vikur. Þau jukust fram að viku 24.', r: ['lefsori'], lysa: [{ id: 'hjarta', texti: 'Áhrifin aukast', hlid: 90 }] },
      { fra: 15, x: 'Magnið verður stöðugt eftir um 20 vikur.', r: ['lefkin'], lysa: [{ id: 'lifur', texti: 'Jafnvægi', hlid: -90 }] },
      { fra: 20, x: 'Töku er hætt. Lyfið hverfur hægt nema hringrásin sé rofin.', r: ['lefkin', 'lefyfir'], lysa: [{ id: 'lifur', texti: 'Lyfið hverfur hægt', hlid: -90 }] },
    ] }, smatt: 'Reiknað með 15 daga helmingunartíma, en 1,5 dögum með kólestýramíni.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'leflunomid', teg: 'ensim', skali: 1, y: 0.1, litir: ['#8a7fd0', '#40357e', '#d8d0f4'], n: ['DHODH', [0.75, 1.45, 0.4], 60], inn: [PYR, 'Díhýdróórótat'], ut: ['#ff8ad0', 'Órótat'], lyf: ['Teríflúnómíð', -110], fra: [-3, 1.5, 0.9], til: [3.1, -1.3, 0.9] },
  ahrif: [
    { id: 'hendur', n: 'Liðir', p: [2.3, -0.75, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Liðagigt', x: 'Bólgin liðhimna nagar brjósk og bein.', b: 'RD 351' }, med: { h: 'Svipað gagn og af metótrexati', x: 'Eftir ár höfðu 52 af 100 svarað leflúnómíði, 46 metótrexati og 26 lyfleysu.', r: ['lefmtx'] } },
    { id: 'hud', n: 'Húð með sóra', p: [-1.45, 2.1, 0.5], hl: -80, sv: 'blettur', d: 8, m: 'Útbrot hjaðna', an: { h: 'Sóri og sóragigt', x: 'Í sóragigt fara bólgnir liðir og húðútbrot saman. Útbrotin löguðust um helming hjá 19 af 100 á lyfleysu.', r: ['lefsori'] }, med: { h: 'Nokkur bati', x: 'Útbrotin löguðust um helming hjá 30 af 100.', r: ['lefsori'] } },
    { id: 'heili', n: 'MS', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], d: 8, m: 'Færri köst', an: { h: 'Ónæmisfrumur ráðast á mýli', x: 'Í MS skemma þær einangrunina utan um taugaþræði. Á lyfleysu fékk fólk að meðaltali 0,54 köst á ári.', b: 'RD 529', r: ['lefms'] }, med: { h: 'Virka formið er notað við MS', x: 'Á teríflúnómíði voru köstin 0,37 á ári.', r: ['lefms'] } },
  ],
  auka: [
    { id: 'nidur', n: 'Niðurgangur', p: [0.1, 1.2, 0.7], tala: '24 af 100', hopur: 'Fólk í rannsóknum á lyfinu. Um 2 af 100 hættu vegna þess.', rh: ['lefyfir'], h: 'Oftast í byrjun', x: 'Þetta er algengasta aukaverkunin. Hún gengur oft yfir.', b: 'RD 355', r: ['lefyfir'] },
    { id: 'har', n: 'Hárlos', p: [0, 7.8, 0.2], tala: '14 af 100', hopur: 'Úr sömu rannsóknum. Um 1 af 100 hætti vegna þess.', rh: ['lefyfir'], h: 'Hárið þynnist', x: 'Oftast vægt og hárið vex aftur.', b: 'RD 355', r: ['lefyfir'] },
    { id: 'utbrot', n: 'Útbrot og kláði', p: [-1.45, 2.1, 0.5], tala: '12 af 100', hopur: 'Úr sömu rannsóknum.', rh: ['lefyfir'], h: 'Oftast væg', x: 'Örsjaldan verða þau alvarleg með blöðrum og sárum í slímhúð.', r: ['lefyfir'] },
    { id: 'lifrargildi', n: 'Hækkuð lifrargildi', p: [-0.55, 2.7, 0.8], tala: '17 af 100', hopur: 'Fólk með liðagigt á lyfinu. Það voru 14 af 100 á öðrum gigtarlyfjum en metótrexati, og 31 af 100 á báðum lyfjum saman.', rh: ['leflif'], h: 'Hættan eykst með metótrexati', x: 'Gildin hækka oftast lítið. Þau eru mæld reglulega.', r: ['leflif', 'lefyfir'] },
    { id: 'thryst', n: 'Hærri blóðþrýstingur', kort: 'hjarta', tala: 'Allt að 10 af 100', hopur: 'Oftast fólk sem var þegar með háþrýsting eða tók bólgueyðandi verkjalyf. Nýr háþrýstingur var álíka algengur og á lyfleysu.', rh: ['lefyfir'], h: 'Hækkunin er oftast lítil', x: 'Efri mörkin hækkuðu um 2 mmHg að meðaltali. Ástæðan er óviss.', r: ['lefyfir'] },
    { id: 'lifrarbilun', n: 'Lifrarbilun', kort: 'lifrargildi', alv: true, tala: '49 alvarleg tilfelli', hopur: 'Tilkynnt í Bandaríkjunum 2002 til 2009. Af þeim létust 14. Flestir tóku líka önnur lyf sem reyna á lifrina.', rh: ['lefyfir'], h: 'Sjaldgæft en lífshættulegt', x: 'Gula, dökkt þvag eða mikil þreyta geta verið merki um skaða á lifur.', b: 'RD 355', r: ['lefyfir'] },
    { id: 'lungu', n: 'Bólga í lungnavef', p: [-0.75, 3.9, 0.5], alv: true, tala: 'Óvíst', hopur: 'Í 8 slembirannsóknum með 4579 manns sást engin aukning. Í annarri rannsókn á 62.734 manns var hættan um tvöföld.', rh: ['leflung', 'lefyfir'], h: 'Heimildum ber ekki saman', x: 'Liðagigt getur sjálf valdið lungnabólgu af þessu tagi. Nýr hósti og mæði skipta máli.', r: ['leflung', 'lefyfir'] },
    { id: 'taugar', n: 'Dofi í höndum og fótum', p: [2.3, -0.75, 0.3], tala: '3 af 100', hopur: 'Náladofi í rannsóknum á lyfinu.', rh: ['lefyfir'], h: 'Úttaugarnar geta truflast', x: 'Í lítilli rannsókn á 32 manns jukust slík einkenni hjá um helmingi á lyfinu. Taugamælingar sýndu þó engan mun.', r: ['leftaug'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], alv: true, tala: '3 af 56 börnum', hopur: 'Fæðingargallar eftir töku snemma á meðgöngu. Það er svipað og í samanburðarhópum. Nær allar konurnar fengu kólestýramín.', rh: ['leffost'], h: 'Skaðaði fóstur í dýrum', x: 'Ekki hefur verið sýnt fram á skaða hjá fólki, en rannsóknirnar eru litlar. Lyfið er ekki notað á meðgöngu.', r: ['leffost', 'leffost2'] },
  ],
  spurn: [
    { q: 'Hvaða byggingarefni skortir T-frumuna þegar lyfið er tekið?', o: ['Pýrimídín', 'Púrín', 'Fólínsýru', 'Glúkósa'], x: 'Lyfið stöðvar DHODH, sem er eitt af skrefunum í smíði pýrimídíns.', b: 'RD 355', r: ['lefverk'] },
    { q: 'Hvar í frumunni er ensímið DHODH?', o: ['Á innri himnu hvatberans', 'Í kjarnanum', 'Á frumuhimnunni', 'Í leysikornum'], x: 'Hin skrefin í smíðinni fara fram í umfryminu.', r: ['lefverk'] },
    { q: 'Af hverju endist lyfið svo lengi í líkamanum?', o: ['Það fer með galli í þarmana og frásogast aftur', 'Það sest í bein', 'Nýrun mynda það á ný', 'Það er stórt prótein'], x: 'Hringrásin milli lifrar og þarma heldur því inni.', b: 'RD 355', r: ['lefskol'] },
    { q: 'Hvernig flýtir kólestýramín fyrir því að lyfið hverfi?', o: ['Það bindur lyfið í þarminum', 'Það brýtur lyfið niður í lifur', 'Það eykur blóðflæði um nýrun', 'Það sest á DHODH'], x: 'Kvoðan frásogast ekki og ber lyfið með sér út.', r: ['lefyfir'] },
  ],
}
