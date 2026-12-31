import { HOFUD, KVID, LAERI } from '../aukaverkanir'
import { hjarta, HJ, munnur, SMA, THVAG, type Braut } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const GRUNN: [number, number, number] = [0.1, 6.9, 0.24]
const MINNI: Braut = {
  id: 'minni', n: 'Minni og athygli', litur: '#7fe0c0', efni: 'Asetýlkólín', upp: { p: GRUNN, n: 'Grunnkjarni Meynerts' }, hlutar: ['ennisblad', 'hvirfilblad', 'gagnaugablad', 'dreki'],
  leidir: [[GRUNN, [0.13, 7, 0.4], [0.2, 7.14, 0.62]], [GRUNN, [0.16, 7.15, 0.32], [0.24, 7.55, 0.3]], [GRUNN, [0.18, 7.12, 0.1], [0.27, 7.5, -0.2]], [GRUNN, [0.24, 6.86, 0.14], [0.38, 6.82, 0.05]], [GRUNN, [0.15, 6.88, 0.12], [0.2, 6.86, -0.05]]],
  mark: [{ p: [0.2, 6.86, -0.05], r: [0.07, 0.07, 0.14], n: 'Dreki', hl: 110 }, { p: [0.24, 7.5, 0.3], r: [0.1, 0.07, 0.12], n: 'Heilabörkur', hl: 60 }],
  an: { h: 'Asetýlkólínið er að klárast', x: 'Taugafrumur neðst í framheilanum senda asetýlkólín upp í heilabörk og dreka. Það hjálpar til við minni, nám og athygli. Í Alzheimer-sjúkdómi hverfa margar þeirra.', r: ['donyfir', 'donkjarni'] },
  med: { h: 'Það sem er eftir endist lengur', x: 'Lyfið býr ekki til nýtt asetýlkólín. Það hægir á ensíminu sem eyðir því, svo boðin sem berast verða sterkari.', r: ['donyfir', 'donpet'] },
}

export const donepezil: Lyfjagogn = {
  id: 'donepezil', n: 'Dónepezíl', efni: 'Dónepezíl', serheiti: ['Aricept'], flokkur: 'heili', lina: 'Alzheimer-sjúkdómur', litur: '#ffb454',
  systur: [['Rívastigmín', 'Galantamín'], 'RD 484'],
  ferd: [
    munnur('Ein tafla á dag', 'Lyfið endist svo lengi að ein tafla dugar allan sólarhringinn.', ['donkin']),
    { id: 'tharmar', n: 'Þarmar', h: 'Fer hægt inn í blóðið', x: 'Mest er af lyfinu í blóði um 4 klukkustundum eftir töflu.', r: ['donkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(),
    { id: 'heili', n: 'Heili', h: 'Kemst inn í heilann', x: 'Myndgreining á þremur sjúklingum sýndi að virkni ensímsins í heilaberki minnkaði um tæp 40%.', r: ['donpet'], vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á rúmum þremur sólarhringum', x: 'Lifrin breytir hluta lyfsins og mest fer út með þvagi. Magnið í líkamanum hleðst upp í tvær til þrjár vikur áður en það verður stöðugt.', r: ['donkin', 'donnid', 'donupp'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: ['lifur', ...THVAG] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Heilinn', g: 'heili' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið situr í grófinni', x: 'Hvarfstaðurinn er innst í djúpri gróf. Dónepezíl fyllir grófina, svo asetýlkólín kemst ekki að. Lyfið losnar svo aftur.', r: ['donbygg', 'donyfir'], an: ['Ensímið stöðvar boðin', 'Asetýlkólínesterasi klippir asetýlkólín í tvennt um leið og það hefur skilað sér. Hvert ensím klippir þúsundir sameinda á sekúndu.', '178', ['donhradi']], smatt: 'Raunveruleg bygging ensímsins úr mönnum með dónepezíli, skorin í tvennt. Hraðinn var mældur í dýrum.' },
    { t: 'Taugamótin', g: 'vefur', sena: 'Asetylkolinmot', horn: { fra: [2, 1.3, 15], a: [0.45, -0.1, 0] }, ked: 'mot', h: 'Boðefnið staldrar lengur við', x: 'Sum ensímin eru upptekin af lyfinu. Asetýlkólínið nær þá að virkja fleiri viðtaka áður en það er klippt.', r: ['donyfir', 'donpet'], an: ['Boðin hverfa of fljótt', 'Lítið losnar af asetýlkólíni og ensímin klippa það strax. Næsta fruma fær veik boð.', '178', ['donyfir']], lykill: [['#7fe0c0', 'Asetýlkólín'], ['#e8895a', 'Kólín'], ['#9aa4c8', 'Asetat'], ['#ffb454', 'Dónepezíl', { medLyfi: true }]], smatt: 'Ensímið er raunveruleg bygging. Stærðir og fjöldi eru einfölduð.' },
    { t: 'Með árunum', g: 'vefur', sena: 'Framvinda', hluti: 'Ferill', horn: { fra: [1.4, 0.9, 14.5], a: [0.45, -0.1, 0] }, h: 'Sterkari boð, sami sjúkdómur', x: 'Hver taugaendi sem er eftir skilar meiru. Taugarnar halda samt áfram að hverfa.', r: ['donyfir', 'don24'], an: ['Taugaþræðirnir hverfa', 'Þræðirnir frá grunnkjarnanum visna smám saman. Frumurnar í berkinum fá sífellt minna asetýlkólín.', undefined, ['donyfir', 'donkjarni']], lykill: [['#7fe0c0', 'Asetýlkólín']], smatt: 'Skýringarmynd. Línurnar sýna lögun ferilsins, ekki mælingar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  brautir: [MINNI],
  kedjur: { mot: [['Taugaendinn losar lítið asetýlkólín.', 'Ensímin klippa það strax.', 'Fáir viðtakar virkjast.', 'Næsta fruma fær veik boð.'], ['Lyfið sest í sum ensímin.', 'Asetýlkólínið endist lengur.', 'Fleiri viðtakar virkjast.', 'Næsta fruma fær sterkari boð.']] },
  mark: { skra: 'donepezil', teg: 'ensim', skali: 1.04, litir: ['#5fa08c', '#23554a', '#bfe6da'], n: ['Asetýlkólínesterasi', [1.75, 1.75, 0.4], 50], inn: ['#7fe0c0', 'Asetýlkólín'], ut: ['#e8895a', 'Kólín og asetat'], lyf: ['Dónepezíl', -120], fra: [-2.9, 1.9, 0.8], til: [3.2, 0.2, 0.9] },
  ahrif: [
    { id: 'minni', n: 'Minni og hugsun', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Aðeins betra', med: { h: 'Lítill en mælanlegur munur', x: 'Eftir 26 vikur var munurinn á lyfi og lyfleysu um 1 stig af 30 á einföldu minnisprófi og 2,7 stig af 70 á ítarlegra prófi.', r: ['doncoch'] } },
    { id: 'dagur', n: 'Daglegt líf', p: [2.3, -0.75, 0.3], hl: 90, sv: 'blettur', d: 9, m: 'Færni helst lengur', an: { h: '35 af 100 héldu færninni', x: 'Þetta eru líkurnar á að daglegri færni hefði ekki hrakað greinilega eftir 48 vikur á lyfleysu.', r: ['donar'] }, med: { h: '51 af 100 hélt færninni', x: 'Færninni hrakaði líka með lyfinu, en að miðgildi um fimm mánuðum seinna.', r: ['donar'] } },
    { id: 'sjukdomur', n: 'Sjúkdómurinn', p: [0.1, 6.9, 0.24], hl: -90, lif: ['heili'], m: 'Heldur áfram', med: { h: 'Áhrifin hverfa með lyfinu', x: 'Eftir 24 vikna meðferð og 6 vikur á lyfleysu var enginn munur lengur á hópunum. Lyfið styrkir boðin en stöðvar ekki sjúkdóminn.', r: ['don24'] } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði og niðurgangur', p: KVID, tala: 'Algengari en með lyfleysu', hopur: 'Samantekt á rannsóknum á lyfjum sem hægja á ensíminu.', rh: ['doneldri', 'doncoch'], h: 'Asetýlkólín örvar líka þarmana', x: 'Sama ensím vinnur utan heilans. Þegar asetýlkólínið endist lengur þar verða magi og þarmar virkari. Oftast er þetta vægt.', b: '271', r: ['doncoch'] },
    { id: 'haetta', n: 'Fólk hættir á lyfinu', kort: 'magi', ley: 18, lyf: 29, hopur: 'Þátttakendur sem hættu vegna aukaverkana. Talan á við þrjú lyf með sömu verkun, ekki dónepezíl eitt.', rh: ['doneldri'], h: 'Oftast vegna magans', x: 'Fólk á dónepezíli fann sjaldnar fyrir aukaverkunum en fólk á rívastigmíni, sem verkar eins.', r: ['doneldri'] },
    { id: 'yfirlid', n: 'Hægur púls og yfirlið', p: HJ, alv: true, tala: '31 á móti 19 á hver 1000 ár', hopur: 'Komur á sjúkrahús vegna yfirliðs hjá fólki með heilabilun, með og án svona lyfja.', rh: ['donyfirlid'], h: 'Asetýlkólín hægir á hjartanu', x: 'Flökkutaugin notar asetýlkólín til að hægja á hjartslættinum. Lyfið getur styrkt þau boð of mikið.', b: '267', r: ['donyfirlid'] },
    { id: 'draumar', n: 'Martraðir', p: HOFUD, tala: 'Lýst hjá 8 manns', hopur: 'Allir tóku lyfið að kvöldi. Enginn fékk martraðir þegar það var tekið að morgni.', rh: ['dondraum'], h: 'Draumsvefninn lengist', x: 'Asetýlkólín tekur þátt í að stýra draumsvefni. Í rannsókn með lyfleysu jókst hann eftir 3 og 6 mánuði á lyfinu.', r: ['donrem', 'dondraum'] },
    { id: 'thyngd', n: 'Þyngdartap', p: LAERI, tala: '29 á móti 23 af 100', hopur: 'Fólk með heilabilun sem léttist um 4,5 kg eða meira á einu ári, með svona lyf og með önnur lyf.', rh: ['donthyngd'], h: 'Fólk getur lést', x: 'Þetta var áhorfsrannsókn, svo hún sannar ekki ein og sér að lyfið sé orsökin.', r: ['donthyngd'] },
  ],
  spurn: [
    { q: 'Hvað gerir asetýlkólínesterasi?', o: ['Klippir asetýlkólín í tvennt', 'Býr til asetýlkólín', 'Geymir asetýlkólín í blöðrum', 'Flytur asetýlkólín inn í heilann'], x: 'Þannig hætta boðin um leið og þau hafa borist.', b: '178', r: ['donhradi'] },
    { q: 'Hvernig styrkir dónepezíl boðin?', o: ['Asetýlkólínið endist lengur', 'Nýjar taugafrumur myndast', 'Viðtakarnir stækka', 'Meira blóð fer til heilans'], x: 'Lyfið sest í ensímið sem annars eyðir boðefninu.', r: ['donyfir', 'donbygg'] },
    { q: 'Hvað gerist þegar lyfinu er hætt?', o: ['Áhrifin hverfa á nokkrum vikum', 'Þau haldast ævilangt', 'Þau aukast', 'Sjúkdómurinn læknast'], x: 'Eftir sex vikur var enginn munur á hópunum.', r: ['don24'] },
    { q: 'Af hverju getur lyfið hægt á hjartanu?', o: ['Flökkutaugin notar asetýlkólín', 'Það lokar kransæðum', 'Það lækkar blóðsykur', 'Það eyðir adrenalíni'], x: 'Boðin frá henni verða sterkari.', b: '267', r: ['donyfirlid'] },
  ],
}
