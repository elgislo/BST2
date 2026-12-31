import { HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, munnur, SMA } from '../gogn'

const LYF = '#ff9a5c', KALK = '#7fd4ff', BOD = '#ffe27a', JOD = '#b27cff'

export const amiodaron: Lyfjagogn = {
  id: 'amiodaron', n: 'Amíódarón', efni: 'Amíódarón', serheiti: ['Cordarone', 'Pacerone'], flokkur: 'hjarta', lina: 'Hjartsláttartruflanir', litur: LYF,
  ferd: [
    munnur('Taflan er gleypt', 'Lyfið er líka gefið í æð þegar hjartað er í sleglatifi eða sleglahraðtakti.', ['amioalive']),
    { id: 'tharmar', n: 'Þarmar', h: 'Aðeins um þriðjungur kemst inn', x: 'Lyfið leysist nánast ekki upp í vatni og frásogast því illa. Um 30% af töflunni nær í blóðið.', b: 'GG 837', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Amíódarón leysist vel í fitu. Í hjartavöðvanum verður það meira en 20 sinnum þéttara en í blóðinu.'),
    { id: 'fita', n: 'Fitan', h: 'Fitan verður að forðabúri', x: 'Í fituvef verður lyfið meira en 300 sinnum þéttara en í blóðinu. Það tekur vikur að fylla forðann, og þess vegna kemur fullur árangur ekki fyrr en eftir nokkrar vikur.', b: 'GG 837; RD 282', vegur: 'kvidur', merki: 'Fituvefur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'lifur', n: 'Lifur', h: 'Niðurbrotsefnið verkar líka', x: 'Ensímið CYP3A4 í lifrinni breytir lyfinu í desetýlamíódarón. Það verkar svipað og lyfið sjálft.', b: 'GG 837', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    { id: 'ut', n: 'Út aftur', h: 'Hverfur á mánuðum', x: 'Eftir langa notkun tekur það vikur eða mánuði að helminga magnið í blóðinu. Aukaverkanir hverfa því líka hægt eftir að lyfinu er hætt.', b: 'GG 834, 837; RD 282', vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.9, lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Göngin', g: 'mark', h: 'Lyfið lokar mörgum göngum', x: 'Í kalsíumgöngunum sest amíódarón í sama vasa og lyf eins og amlódipín. Það lokar líka kalíumgöngum og natríumgöngum í hjartanu og dregur úr áhrifum adrenalíns.', b: 'GG 43, 837', r: ['hcvcav'], an: ['Jónir bera rafboðið', 'Natríum og kalsíum streyma inn þegar hjartafruman fær rafboð. Kalíum fer út á eftir og þá jafnar fruman sig, svo hún getur tekið við næsta boði.', 'Gu 102, 103'], lykill: [[KALK, 'Kalsíum'], [LYF, 'Amíódarón', { medLyfi: true }]], smatt: [['Raunveruleg bygging kalsíumganga úr mönnum með amíódaróni, skorin í tvennt. ', ['hcvcav']], ['Engin bygging er til af lyfinu í kalíumgöngum, sem eru helsta skotmark þess.', ['hcvcav']]] },
    { t: 'Hringurinn', g: 'vefur', sena: 'Hringurinn', horn: { fra: [1, 1.2, 15], a: [0.4, 0, 0] }, ked: 'hring', h: 'Boðið rekst á vegg', x: 'Lyfið lengir tímann sem hver fruma þarf til að jafna sig eftir rafboð. Þegar boðið kemur hringinn á enda er vefurinn fyrir framan það ekki tilbúinn. Boðið deyr og hringurinn rofnar.', b: 'GG 837; RD 281', an: ['Boð sem fer í hring', 'Ef rafboð finnur sér hring í sleglunum og vefurinn fyrir framan það hefur jafnað sig, getur það farið hring eftir hring. Það gerist helst í hjarta með ör eða blóðþurrð og getur endað í sleglatifi.', 'Gu 149, 150; 353'], lykill: [[BOD, 'Rafboðið'], ['#5a3a7a', 'Vefur sem getur ekki tekið við boði']], smatt: 'Hringurinn er teiknaður miklu stærri og jafnari en hann er í raun.' },
    { t: 'Vikurnar', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Fullur árangur kemur hægt', hluti: 'Vikur', timi: { eining: 'vika', max: 40, bil: [
      { fra: 0, x: 'Fitan og vefirnir drekka í sig mest af lyfinu fyrstu vikurnar. Þess vegna eru gefnir stórir skammtar í byrjun.', b: 'GG 837; RD 282', lysa: [{ id: 'hjarta', texti: 'Lyfið safnast í hjartað', hlid: 90 }] },
      { fra: 4, x: 'Eftir nokkrar vikur er forðinn orðinn fullur og áhrifin á hjartað komin fram.', b: 'GG 837', lysa: [{ id: 'hjarta', texti: 'Full áhrif', hlid: 90 }] },
      { fra: 20, x: 'Hér er lyfinu hætt. Forðinn tæmist hægt, svo bæði áhrif og aukaverkanir geta varað í marga mánuði.', b: 'GG 834, 837; RD 282', lysa: [{ id: 'hjarta', texti: 'Lyfið er enn til staðar', hlid: 90 }] },
    ] }, smatt: 'Kúrfan sýnir gang mála en er ekki mæling. Helmingunartíminn er 10 til 100 dagar og misjafn milli fólks.' },
    { t: 'Joðið', g: 'vefur', sena: 'Jod', horn: { fra: [0.8, 0.9, 14], a: [0.4, 0.05, 0] }, ked: 'jod', h: 'Ein tafla, joð í heilt ár', x: 'Í hverri töflu eru um 75 mg af joði. Skjaldkirtillinn þarf um 1 mg á viku. Mikið joð getur ruglað kirtilinn, svo hann myndar of lítið eða of mikið af hormónum.', b: 'GG 1148, 1153; Gu 907', an: ['Kirtillinn þarf joð', 'Skjaldkirtillinn notar joð til að búa til hormónin T4 og T3. Hann þarf aðeins örlítið af því.', 'Gu 907; 21'], lykill: [[JOD, 'Joð']], smatt: 'Fjöldi joðatóma er táknrænn. Hver kúla stendur fyrir mikið magn.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    hring: [['Rafboð finnur hring í sleglunum.', 'Vefurinn fyrir framan það hefur jafnað sig.', 'Boðið fer hring eftir hring.', 'Hjartað slær of hratt og getur farið í tif.'], ['Lyfið lokar kalíumgöngum.', 'Fruman er lengur að jafna sig eftir hvert boð.', 'Boðið kemur að vef sem getur ekki tekið við því.', 'Boðið deyr og hringurinn rofnar.']],
    jod: [['Joð berst með fæðunni.', 'Kirtillinn tekur til sín það sem hann þarf.', 'Hann býr til T4 og T3 eftir þörfum.'], ['Hver tafla losar mikið joð.', 'Kirtillinn fær margfalt meira en hann þarf.', 'Hann getur hægt á sér eða farið á yfirsnúning.', 'Lyfið hindrar líka að T4 breytist í T3.']],
  },
  mark: { skra: 'amiodaron', teg: 'gong', skali: 0.92, himna: 3.1, litir: ['#6f7fc8', '#30397c', '#c3cbee'], n: ['Kalsíumgöng (L-göng)', [2.4, 0.9, 0.3], 60], inn: [KALK, 'Kalsíum'], lyf: ['Amíódarón', 130], uti: 'Utan frumu', inni: 'Inni í frumu', kol: LYF },
  ahrif: [
    { id: 'hjarta', n: 'Hjartastopp', p: HJ, hl: -100, lif: ['hjarta'], m: 'Lítill munur á lífslíkum', an: { h: 'Sleglatif', x: 'Sleglarnir titra en dæla engu blóði. Fólk missir meðvitund á nokkrum sekúndum og deyr á fáeinum mínútum ef ekkert er gert.', b: 'Gu 149' }, med: { h: 'Í æð þegar rafstuð duga ekki', x: 'Í stærstu rannsókninni, á 3.026 manns með hjartastopp utan sjúkrahúss, útskrifuðust 24 af 100 lifandi með amíódaróni og 21 af 100 á lyfleysu. Munurinn var ekki marktækur. Í eldri og minni rannsókn komust fleiri lifandi á sjúkrahús með lyfinu en með lídókaíni.', r: ['amioalps', 'amioalive'] } },
    { id: 'gattir', n: 'Gáttatif', p: [0.45, 4.1, 0.7], hl: 90, sv: 'blettur', blettur: 0.5, d: 9, m: 'Takturinn helst oftar réttur', an: { h: 'Gáttirnar missa taktinn', x: 'Í gáttatifi berast óregluleg boð um gáttirnar og hjartað slær óreglulega.', b: 'Gu 151' }, med: { h: 'Færri köst koma aftur', x: 'Á 16 mánuðum fengu 35 af 100 nýtt kast á amíódaróni en 63 af 100 á öðrum lyfjum við gáttatifi.', r: ['amioctaf'] } },
    { id: 'aevi', n: 'Hjartabilun', p: [-0.15, 3.1, 0.8], hl: -90, my: 2.7, sv: 'blettur', d: 10, m: 'Lengir ekki lífið', an: { h: 'Hætta á skyndidauða', x: 'Fólk með veikt hjarta deyr oft skyndilega úr sleglatifi.', b: 'Gu 149' }, med: { h: 'Álíka margir dóu og á lyfleysu', x: 'Hjá 2.521 manns með hjartabilun dóu 28 af 100 á amíódaróni og 29 af 100 á lyfleysu á fjórum árum. Bjargráður í brjóstinu fækkaði dauðsföllum.', r: ['amioscd'] } },
    { id: 'skjald', n: 'Skjaldkirtill', p: [0, 5.15, 0.55], hl: 80, lif: ['skjaldkirtill'], d: 8, m: 'Hormónin fara úr jafnvægi', an: { h: 'Kirtillinn stýrir brunanum', x: 'Skjaldkirtilshormón ráða hve hratt frumurnar nota orku.', b: 'Gu 907' }, med: { h: 'Of lítið eða of mikið', x: 'Joðið í lyfinu og áhrif þess á ensímin sem breyta T4 í T3 geta valdið bæði vanvirkum og ofvirkum kirtli.', b: 'GG 1134, 1148' } },
  ],
  auka: [
    { id: 'skjald', n: 'Truflun í skjaldkirtli', p: [0, 5.15, 0.55], alv: true, tala: '39 af 100 á fimm árum', hopur: 'Allir á Íslandi sem byrjuðu á lyfinu árið 2014, 262 manns með eðlilegan kirtil í byrjun. Enginn samanburðarhópur.', rh: ['amiothyr'], h: 'Vanvirkur eða ofvirkur kirtill', x: 'Vanvirkni kom helst á fyrsta ári en ofvirkni á því þriðja. Þess vegna eru hormónin mæld reglulega.', r: ['amiothyr'], b: 'GG 1148' },
    { id: 'hagur', n: 'Hægur hjartsláttur', p: HJ, tala: 'Algengt', h: 'Sínushnúturinn hægir á sér', x: 'Hægur taktur og lengra bil á hjartalínuriti eru algeng þegar lyfið er tekið lengi. Hættulegur hraðtaktur af lyfinu er þó sjaldgæfur.', b: 'GG 837' },
    { id: 'sofosbuvir', n: 'Hættulega hægur taktur með sófosbúvíri', p: [0.25, 4.3, 0.6], alv: true, tala: 'Aðeins með því lyfi', h: 'Lyfin tvö loka göngunum saman', x: 'Sófosbúvír er lyf við lifrarbólgu C. Það sest ekki í kalsíumgöngin eitt og sér, en með amíódaróni festist það við lyfið í göngunum og stíflar þau. Hjartað getur þá slegið lífshættulega hægt.', r: ['hcvcav', 'hcvhaegt'] },
    { id: 'lungu', n: 'Bandvefur í lungum', p: [-0.75, 4.1, 0.5], alv: true, tala: '2 af 100', hopur: '1.786 manns á lyfinu í að minnsta kosti 90 daga í Hong Kong. Enginn samanburðarhópur.', rh: ['amiolunga'], h: 'Lungun stífna', x: 'Þetta er alvarlegasta aukaverkunin og getur versnað hratt. Hættan er meiri hjá eldra fólki, þeim sem hafa lungnasjúkdóm og þeim sem hafa tekið mikið af lyfinu.', b: 'GG 837; RD 282', r: ['amiolunga'] },
    { id: 'hud', n: 'Sólarexem og blágrá húð', p: [0.3, 7.25, 0.7], tala: 'Algengt', h: 'Lyfið safnast í húðina', x: 'Húðin þolir sól verr. Eftir langa notkun getur hún orðið blágrá þar sem sól skín á hana.', b: 'GG 837; RD 282' },
    { id: 'augu', n: 'Útfellingar í augum', p: HOFUD, tala: 'Algengt', h: 'Örsmá korn í hornhimnunni', x: 'Þau valda oftast engum einkennum.', b: 'GG 837' },
    { id: 'lifur', n: 'Lifrarskaði', p: [-0.6, 2.6, 0.6], alv: true, tala: 'Stundum', h: 'Lyfið safnast í lifrina', x: 'Mikið magn í lifrinni getur valdið bólgu í henni.', b: 'GG 837; RD 124' },
    { id: 'onnur', n: 'Önnur lyf safnast fyrir', p: MAGI, alv: true, tala: 'Dígoxín og warfarín', h: 'Niðurbrot og útskilnaður hægja á sér', x: 'Amíódarón hindrar ensím í lifrinni og dælur sem skila lyfjum út. Dígoxín og warfarín verða þá þéttari í blóðinu og blæðingarhætta eykst af warfaríni.', b: 'GG 839, 863; RD 131, 326' },
  ],
  spurn: [
    { q: 'Hvers vegna rofnar hringurinn þegar amíódarón er komið í hjartað?', o: ['Fruman er lengur að jafna sig og boðið kemur að vef sem getur ekki tekið við því', 'Boðið fer hraðar', 'Hjartað fær meira kalsíum', 'Sínushnúturinn hættir að slá'], x: 'Lyfið lengir tímann sem fruman getur ekki tekið við nýju boði.', b: 'GG 837; RD 281' },
    { q: 'Hvers vegna tekur það vikur að fá fullan árangur?', o: ['Lyfið safnast í fitu og vefi', 'Lifrin breytir því hægt í virkt efni', 'Það frásogast aðeins á nóttunni', 'Nýrun skila því hratt út'], x: 'Forðinn í fitunni þarf að fyllast fyrst.', b: 'GG 837; RD 282' },
    { q: 'Hvers vegna truflar amíódarón skjaldkirtilinn?', o: ['Það inniheldur mikið joð', 'Það eyðir kirtlinum strax', 'Það inniheldur T4', 'Það lokar æðum til kirtilsins'], x: 'Ein tafla er með margfalt meira joð en kirtillinn þarf á viku.', b: 'GG 1148, 1153' },
    { q: 'Hvaða lyf getur valdið hættulega hægum hjartslætti með amíódaróni?', o: ['Sófosbúvír', 'Parasetamól', 'Amoxicillín', 'Levótýroxín'], x: 'Lyfin tvö stífla kalsíumgöngin saman.', r: ['hcvcav'] },
    { q: 'Hver er alvarlegasta aukaverkunin við langa notkun?', o: ['Bandvefur í lungum', 'Hósti', 'Kláði', 'Hárlos'], x: 'Hún getur versnað hratt og verið banvæn.', b: 'GG 837' },
  ],
}
