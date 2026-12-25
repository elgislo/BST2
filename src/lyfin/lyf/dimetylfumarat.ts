import { ENNI, KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#f078c8', NRF = '#f0963a', KEAP = '#4f8fc0'
const DEFINE = '818 manns með MS í tveggja ára rannsókn. Annar hópurinn fékk lyfið tvisvar á dag og hinn lyfleysu.'

export const dimetylfumarat: Lyfjagogn = {
  id: 'dimetylfumarat', n: 'Dímetýlfúmarat', efni: 'Dímetýlfúmarat', serheiti: ['Tecfidera'], flokkur: 'heili', lina: 'MS og sóri', litur: LYF,
  virkt: 'Mónómetýlfúmarat',
  ferd: [
    munnur('Hylkið er gleypt', 'Húð á lyfinu ver það fyrir magasýrunni. Þannig ertir það magann minna.', ['dmfyfir']),
    { id: 'tharmar', n: 'Smáþarmar', h: 'Lyfið verður virkt hér', x: 'Ensím sem heita esterasar klippa lyfið um leið og það frásogast. Úr verður mónómetýlfúmarat, sem berst út í blóðið.', r: ['dmfyfir', 'dmfkin'], vegur: 'tharmar', fra: 'forlyf', til: 'virkt', lif: SMA },
    hjarta(' Lyfið mætir hvítum blóðkornum í blóðinu.', ['dmfgsh']),
    { id: 'vefir', n: 'Frumurnar', h: 'Brennt eins og fæða', x: 'Lyfið endar í sítrónusýruhringnum, sömu brennslu og næringin. Þar verður það að vatni og koltvísýringi.', b: 'Al 434', r: ['dmfyfir'], vegur: 'vefir', merki: 'Frumur', fra: 'virkt', til: 'ovirkt', lif: [] },
    { id: 'lungu', n: 'Lungu', h: 'Andað út', x: 'Um 60% af skammtinum fara út sem koltvísýringur með andardrættinum. Nýrun skila litlum hluta.', r: ['dmfmmf'], vegur: 'lungu', fra: 'ovirkt', til: 'ovirkt', lif: ['lungu'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Skynjarinn', g: 'vefur', sena: 'Skynjari', horn: { fra: [0.9, 0.9, 13], a: [0.4, 0, 0] }, h: 'Lyfið festist við KEAP1', x: 'Það myndar sterkt efnatengi við eina amínósýru, cystein númer 151. Þá hættir KEAP1 að láta eyða varnarpróteininu Nrf2.', r: ['dmfbygg', 'dmfcys'], an: ['Skynjari í frumunni', 'KEAP1 er prótein með cystein á yfirborðinu. Brennisteinninn þar grípur hvarfgjörn efni og lætur vita af þeim.', undefined, ['dmfcys']], lykill: [[KEAP, 'KEAP1'], ['#e8c81e', 'Brennisteinn'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunveruleg bygging á þeim hluta KEAP1 sem lyfið festist við.', ['dmfbygg']]] },
    { t: 'Fruman', g: 'vefur', sena: 'Nrf2', horn: { fra: [0.9, 1, 13.5], a: [0.4, 0, 0] }, ked: 'nrf', h: 'Nrf2 kemst í kjarnann', x: 'Þar kveikir það á genum sem verja frumuna fyrir hvarfgjörnum efnum.', r: ['dmfcys', 'dmfnrf'], an: ['Nrf2 er eytt jafnóðum', 'KEAP1 lætur merkja Nrf2 til niðurbrots. Próteasómið klippir það svo í búta.', 'Al 251, 252', ['dmfcys']], lykill: [[KEAP, 'KEAP1'], [NRF, 'Nrf2'], [LYF, 'Lyfið', { medLyfi: true }], ['#5ad08a', 'Varnarprótein']], smatt: [['Ekki er vitað hve mikið af áhrifunum á MS kemur héðan. Lyfið verkar líka án Nrf2.', ['dmfnrf', 'dmfgapdh']]] },
    { t: 'Taugin', g: 'vefur', sena: 'Myli', horn: { fra: [1.2, 0.9, 14.5], a: [0.45, -0.25, 0] }, ked: 'myli', h: 'Færri árásir á mýlið', x: 'Köstin voru 0,17 á ári á lyfinu en 0,36 á lyfleysu. Í annarri rannsókn voru þau 0,22 og 0,40.', r: ['dmfdefine', 'dmfconfirm'], an: ['Árás á mýlið', 'Mýli einangrar taugasíma svo boðin berist hratt. Þar sem það skemmist hægir á boðunum eða þau stöðvast.', '235; Ja 666'], lykill: [['#c89a4a', 'Mýli'], ['#ffe27a', 'Taugaboð'], ['#6fc4f0', 'Eitilfruma']], smatt: 'Einfölduð mynd af einum taugasíma í miðtaugakerfinu.' },
    { t: 'Roðinn', g: 'vefur', sena: 'Rodinn', horn: { fra: [1.6, 1.5, 12], a: [0.4, 0, 0] }, ked: 'rodi', h: 'Roði og hiti í andliti', x: 'Lyfið sest á viðtakann GPR109A á húðfrumum. Þær losa prostaglandín sem víkkar æðarnar.', b: 'Go 664', r: ['dmfhud'], an: ['Hæfilegt blóðflæði', 'Litlar æðar í leðurhúðinni ráða miklu um lit og hita húðarinnar.', '94'], lykill: [['#ffd23a', 'Prostaglandín', { medLyfi: true }], ['#f0303c', 'Slagæð'], ['#4a7cf0', 'Bláæð']], smatt: [['Ferlið er best þekkt úr músum. Níasín veldur roða á sama hátt hjá fólki.', ['dmfhud']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    nrf: [['KEAP1 grípur Nrf2.', 'Nrf2 er merkt til niðurbrots.', 'Próteasómið klippir það.', 'Varnargenin eru að mestu slökkt.'], ['Lyfið festist við KEAP1.', 'Nrf2 er ekki lengur eytt.', 'Það safnast upp og fer í kjarnann.', 'Fruman smíðar varnarprótein.']],
    myli: [['Eitilfrumur komast úr blóði að taugasímanum.', 'Þær ráðast á mýlið.', 'Taugaboðin hægja á sér.', 'Einkenni kastsins koma fram.'], ['T-frumum með minni fækkar.', 'Færri frumur ráðast á mýlið.', 'Mýlið helst oftar heilt.', 'Köstin verða færri.']],
    rodi: [['Húðfrumur losa lítið prostaglandín.', 'Æðarnar eru hæfilega opnar.', 'Húðin heldur lit sínum.'], ['Lyfið sest á GPR109A.', 'COX-ensím búa til prostaglandín.', 'Æðar í leðurhúð víkka.', 'Húðin roðnar í um klukkustund.']],
  },
  ahrif: [
    { id: 'heili', n: 'MS með köstum', p: [0.3, 7.25, 0.6], hl: 90, lif: ['heili'], d: 8, m: 'Færri köst', an: { h: 'Köst og hlé', x: 'Af hverjum 100 á lyfleysu fengu 46 kast á tveimur árum.', b: 'Ja 666', r: ['dmfdefine'] }, med: { h: '27 af 100 fengu kast', x: 'Rítúxímab virðist halda köstum betur niðri. Þar fengu 3 af 100 kast á tveimur árum en 16 af 100 á þessu lyfi.', r: ['dmfdefine', 'dmfrifund'] } },
    { id: 'maena', n: 'Síversnandi MS', p: [0, 4.6, -0.2], hl: 100, sv: 'taugar', m: 'Engin áhrif fundust', an: { h: 'Versnar jafnt og þétt', x: 'Sumir fá engin köst en færnin minnkar hægt frá byrjun.', r: ['dmfppms'] }, med: { h: 'Lyfið hjálpaði ekki', x: 'Merki um taugaskemmdir í mænuvökva lækkuðu ekki frekar en á lyfleysu. Rannsóknin var lítil, 54 manns.', r: ['dmfppms'] } },
    { id: 'tfrumur', n: 'T-frumur', p: [-0.75, 3.9, 0.5], hl: -80, sv: 'blettur', d: 9, m: 'Færri og rólegri', an: { h: 'Ræstar T-frumur þurfa mikla orku', x: 'Þær brenna glúkósa hratt þegar þær ráðast til atlögu.', r: ['dmfgapdh'] }, med: { h: 'Lyfið tekur frá þeim orku og vörn', x: 'Það hemur GAPDH, ensím í sykurbrennslunni, og lækkar glútaþíon. T-frumur með minni eru viðkvæmastar og deyja frekar.', r: ['dmfgapdh', 'dmfgsh', 'dmfminni'] } },
    { id: 'hud', n: 'Sóri', p: [-1.45, 2.1, 0.5], hl: -80, sv: 'blettur', d: 8, m: 'Útbrot minnka', an: { h: 'T-frumur kynda undir húðinni', x: 'Húðin bólgnar og þykknar í hreistraða bletti. Þeir löguðust mikið hjá 15 af 100 á lyfleysu.', b: 'Ja 644', r: ['dmfsori'] }, med: { h: 'Mikill bati hjá 38 af 100', x: 'Þá höfðu útbrotin minnkað um að minnsta kosti 75% eftir 16 vikur.', r: ['dmfsori'] } },
  ],
  auka: [
    { id: 'rodi', n: 'Roði og hitasteypur', p: ENNI, ley: 5, lyf: 37, hopur: DEFINE, rh: ['dmfdefine'], h: 'Stendur í um klukkustund', x: 'Hann byrjar oftast strax á fyrsta degi. Prostaglandín úr húðinni víkkar æðarnar.', b: 'Go 664', r: ['dmfrodi', 'dmfasa'], yfir: 'Oft. Roðinn er algengastur fyrsta mánuðinn og minnkar svo.', ry: ['dmfyfir'] },
    { id: 'magi', n: 'Ógleði', p: MAGI, ley: 9, lyf: 13, hopur: DEFINE, rh: ['dmfdefine'], h: 'Ónot í maga', x: 'Lyfið ertir slímhúðina. Magaverkir og uppköst eru líka algengari en á lyfleysu.', r: ['dmfyfir'], yfir: 'Oft. Magaónot eru algengust fyrsta mánuðinn og minnka svo.', ry: ['dmfyfir'] },
    { id: 'nidur', n: 'Niðurgangur', p: KVID, ley: 13, lyf: 15, hopur: DEFINE, rh: ['dmfdefine'], h: 'Lítill munur á lyfi og lyfleysu', x: 'Hann kemur helst í byrjun eins og önnur ónot í meltingarvegi.', r: ['dmfdefine'] },
    { id: 'kladi', n: 'Kláði', p: [-0.4, 3.6, 0.9], ley: 5, lyf: 10, hopur: DEFINE, rh: ['dmfdefine'], h: 'Um tvöfalt algengari en á lyfleysu', x: 'Húðin er einn helsti staðurinn þar sem lyfið losar prostaglandín.', r: ['dmfdefine', 'dmfhud'] },
    { id: 'eitil', n: 'Mjög fáar eitilfrumur', p: [0.6, 4.1, 0.8], alv: true, tala: '2 af 100', hopur: '2.099 manns í rannsóknum á lyfinu. Þau voru undir 500 frumum í míkrólítra í hálft ár eða lengur.', rh: ['dmfeitil'], h: 'Meðaltalið lækkar um 30%', x: 'Lækkunin verður á fyrsta árinu og stöðvast svo. Þess vegna er fylgst með blóðprufum.', r: ['dmfeitil'] },
    { id: 'pml', n: 'Heilasýking (PML)', p: [0.3, 7.25, 0.6], alv: true, tala: '2 af 100.000', hopur: 'Níu tilfelli hjá yfir 445.000 manns með MS sem höfðu fengið lyfið.', rh: ['dmfpml'], h: 'Veira sem flestir bera í dvala', x: 'Hún getur skemmt hvíta efnið í heilanum. Flestir höfðu haft fáar eitilfrumur lengi, en ekki allir.', r: ['dmfpml'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], tala: 'Engin aukin hætta sást', hopur: '379 þunganir. Fósturgallar voru um 2 af 100, svipað og almennt gerist.', rh: ['dmfmed'], h: 'Flestar voru á lyfinu snemma', x: 'Gögnin ná mest yfir byrjun meðgöngu. Minna er vitað um seinni hlutann.', r: ['dmfmed'] },
  ],
  spurn: [
    { q: 'Hvað gerist þegar lyfið festist við KEAP1?', o: ['Nrf2 safnast upp og fer í kjarnann', 'Nrf2 er eytt hraðar', 'Fruman hættir að smíða prótein', 'KEAP1 fer í kjarnann'], x: 'KEAP1 sér annars um að Nrf2 sé eytt jafnóðum.', r: ['dmfcys'] },
    { q: 'Hvers vegna roðnar fólk af lyfinu?', o: ['Húðfrumur losa prostaglandín sem víkkar æðar', 'Lyfið er rautt á litinn', 'Hjartað slær hægar', 'Rauðum blóðkornum fjölgar'], x: 'Lyfið sest á viðtakann GPR109A á húðfrumum.', b: 'Go 664', r: ['dmfhud'] },
    { q: 'Hvernig fer stærsti hluti lyfsins út úr líkamanum?', o: ['Sem koltvísýringur með andardrætti', 'Óbreyttur með þvagi', 'Með svita', 'Með galli í hægðir'], x: 'Frumurnar brenna því í sítrónusýruhringnum.', r: ['dmfmmf'] },
    { q: 'Hvaða frumum fækkar lyfið helst?', o: ['T-frumum með minni', 'Rauðum blóðkornum', 'Taugafrumum', 'Blóðflögum'], x: 'Því er fylgst með fjölda eitilfrumna í blóði.', r: ['dmfminni', 'dmfgsh'] },
  ],
}
