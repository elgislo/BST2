import { MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ffd84a', ADEN = '#a98cff'

export const metotrexat: Lyfjagogn = {
  id: 'metotrexat', n: 'Metótrexat', efni: 'Metótrexat', flokkur: 'gigt', lina: 'Liðagigt', litur: LYF,
  ferd: [
    munnur('Ein tafla á viku', 'Við gigt er lyfið tekið einu sinni í viku, ekki á hverjum degi.', ['mtxaden', 'mtxvilla']),
    { id: 'tharmar', n: 'Þarmar', h: 'Kemst vel inn', x: 'Litlir skammtar frásogast vel. Stórir skammtar, eins og við krabbameini, komast ekki allir í gegn og eru gefnir í æð.', b: 'GG 1693', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Um helmingur af lyfinu hangir á próteinum í blóðinu.', ['goodman']),
    { id: 'lidur', n: 'Liðurinn', h: 'Fer inn í frumur og situr þar', x: 'Frumurnar taka lyfið upp og festa við það hala úr glútamínsýrum. Þá kemst það illa út aftur.', b: 'GG 1691', r: ['mtxglu'], vegur: 'hne', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila lyfinu óbreyttu', x: 'Magnið í blóðinu helmingast á 5 til 8 tímum við litla skammta eins og við gigt. Ef nýrun starfa verr, til dæmis af bólgueyðandi verkjalyfjum, getur lyfið safnast upp.', b: 'GG 1693; RD 141', r: ['bannwarth96'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Hnúinn', g: 'vefur', sena: 'Hnui', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, h: 'Bólgan hjaðnar', x: 'Lyfið er ekki verkjalyf. Það hemur ónæmisfrumurnar og hægir þannig á skemmdinni.', b: 'RD 351, 352', an: ['Líkaminn ræðst á eigin lið', 'Liðhimnan fyllist af ónæmisfrumum og þykknar. Hún leggst yfir brjóskið og frumur í henni naga beinið.', 'RD 351; Ja 644'], lykill: [['#8f7ae8', 'T-frumur'], ['#e8a04a', 'Stórfrumur'], ['#5fb8d8', 'B-frumur'], ['#c65aa8', 'Beinætur'], ['#eaff9a', 'Bólguboð']], smatt: 'Skemmd sem er komin gengur ekki til baka á myndinni, hún stöðvast. Hraðinn er ýktur.' },
    { t: 'Adenósín', g: 'vefur', sena: 'Adenosin', horn: { fra: [1.4, 1.4, 15], a: [0.45, -0.1, 0] }, h: 'Frumurnar losa róandi boð', x: 'Lyfið truflar púrínsmíði í frumunum og þá losa þær meira adenósín. Í músum komu færri hvít blóðkorn í bólguna.', b: 'RD 231, 352', r: ['mtxaden'], an: ['Hvít blóðkorn streyma í liðinn', 'Bólguboðin kalla daufkyrninga úr blóðinu. Þeir losa efni sem auka bólguna.', 'RD 351; 412'], lykill: [[ADEN, 'Adenósín'], ['#ff9a4a', 'Bólguefni'], [LYF, 'Lyfið með hala', { medLyfi: true }]], smatt: [['Þetta er sú skýring sem flestir hallast að. Hún er ekki talin sú eina.', ['mtxwin', 'mtxverk']]] },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið líkist fólínsýru', x: 'Það sest í sæti hennar og stíflar ensímið. Þá skortir frumur efni í DNA. Það skýrir margar aukaverkanir og því er fólínsýra oft gefin með.', b: 'RD 337, 338, 352; GG 1691', an: ['Ensímið virkjar fólínsýru', 'Fólínsýra er B-vítamín. Ensímið breytir henni í það form sem frumur nota til að smíða DNA.', 'RD 337'], lykill: [['#8fd0ff', 'Fólínsýra'], ['#6fe0a0', 'Virkt fólat'], [LYF, 'Metótrexat']], smatt: [['Raunveruleg bygging úr mönnum. Hjálparsameindinni NADPH er sleppt svo lyfið sjáist.', ['mtxbygg']]] },
    { t: 'Árið', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Ein tafla í viku dugar', hluti: 'Safnast', timi: { eining: 'vika', max: 52, bil: [
      { fra: 0, x: 'Lyfið er að mestu farið úr blóðinu á tveimur dögum. Hluti þess er kominn inn í frumurnar.', r: ['goodman'], lysa: [{ id: 'nyru', texti: 'Út með þvagi', hlid: 90 }] },
      { fra: 6, x: 'Lyfið í frumunum safnast upp frá viku til viku. Það sem hefur styttsta halann er komið í jafnvægi.', r: ['mtxkin'], lysa: [{ id: 'lifur', texti: 'Geymist í frumum', hlid: -90 }] },
      { fra: 41, x: 'Algengt form með lengri hala er nú í jafnvægi. Þetta var mælt í rauðum blóðkornum hjá 10 manns.', r: ['mtxkin'], lysa: [{ id: 'lifur', texti: 'Geymist í frumum', hlid: -90 }] },
      { fra: 50, x: 'Eftir ár höfðu einkennin minnkað um að minnsta kosti helming hjá 23 af 100 á lyfinu en 8 af 100 á lyfleysu.', r: ['mtxcoch'], lysa: [{ id: 'hjarta', texti: 'Minni bólga', hlid: 90 }] },
    ] } },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'metotrexat', teg: 'ensim', skali: 1, y: 0.1, litir: ['#c08a5c', '#6a3e22', '#f0d4b4'], n: ['DHFR', [0.75, 1.35, 0.4], 60], inn: ['#8fd0ff', 'Fólínsýra'], ut: ['#6fe0a0', 'Virkt fólat'], lyf: ['Metótrexat', -110], fra: [-3, 1.5, 0.9], til: [3.1, -1.3, 0.9] },
  ahrif: [
    { id: 'hendur', n: 'Liðir', p: [2.3, -0.75, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Gigtin skemmir liði', x: 'Átta árum eftir greiningu er um þriðjungur kvenna og fimmtungur karla með talsverða fötlun, þótt fólk fái lyf við gigtinni.', r: ['thyberg25'] }, med: { h: 'Lyfið hægir á sjúkdómnum', x: 'Verkjalyf á borð við íbúprófen draga aðeins úr einkennum. Metótrexat dregur úr sjálfri bólgunni.', b: 'RD 351, 352', r: ['mtxcoch'] } },
    { id: 'mergur', n: 'Beinmergur', p: [-0.95, 0.6, 0.1], hl: -80, sv: 'blettur', d: 8, m: 'Færri ný blóðkorn', an: { h: 'Þar verða blóðkornin til', x: 'Rauður beinmergur endurnýjar blóðkornin í sífellu. Til þess þarf fólat.', b: 'RD 337' }, med: { h: 'Mergurinn finnur fyrir skorti', x: 'Of lítið virkt fólat hægir á frumuskiptingu. Fylgst er með blóðkornunum í blóðprufum.', b: 'RD 352' } },
    { id: 'hjarta', n: 'Ævilengd', p: [0.15, 3.75, 0.7], hl: 80, lif: ['hjarta'], m: 'Færri létust', an: { h: 'Gigt er meira en liðverkir', x: 'Liðagigt leggst líka á hjarta og æðar og eykur dánartíðni.', b: 'RD 351' }, med: { h: 'Lægri dánartíðni', x: 'Fylgst var með 1240 manns með liðagigt. Dánartíðni var um 60% lægri hjá þeim sem tóku lyfið. Þetta var ekki slembirannsókn.', r: ['mtxdan'] } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði', p: MAGI, tala: '35 af 100', hopur: 'Fólk með liðagigt sem fékk ekki fólínsýru með. Með henni voru það 26 af 100.', rh: ['mtxfol'], h: 'Slímhúðin endurnýjast hratt', x: 'Frumur sem skipta sér hratt þurfa mikið fólat. Þess vegna finnur meltingarvegurinn snemma fyrir lyfinu.', r: ['mtxfol'] },
    { id: 'lifur', n: 'Hækkuð lifrargildi', p: [-0.55, 2.7, 0.8], tala: '21 af 100', hopur: 'Sömu rannsóknir. Með fólínsýru voru það 5 af 100.', rh: ['mtxfol'], h: 'Lyfið geymist í lifrinni', x: 'Það situr þar mánuðum saman. Skorpulifur er sjaldgæf en þekkt og því er fylgst með lifrinni.', b: 'GG 1694; RD 352', r: ['mtxcirt'] },
    { id: 'blodleysi', n: 'Blóðleysi', p: [-0.42, -1.6, 0.45], ley: 23, lyf: 30, hopur: '4786 manns með hjartasjúkdóm, ekki gigt. Allir fengu fólínsýru. Fylgst var með þeim í um tvö ár.', rh: ['mtxcirt'], h: 'Mergurinn hægir á sér', x: 'Hvítu blóðkornin geta líka fækkað.', b: 'RD 352', r: ['mtxblod'] },
    { id: 'syking', n: 'Sýkingar', p: [0, 5.9, 0.6], ley: 20, lyf: 22, hopur: 'Úr sömu rannsókn.', rh: ['mtxcirt'], h: 'Ónæmiskerfið er dempað', x: 'Hjá fólki með liðagigt voru öndunarfærasýkingar um 11% algengari en í samanburðarhópum.', r: ['mtxlunga'] },
    { id: 'mergur', n: 'Öllum blóðkornum fækkar', p: [-0.95, 0.6, 0.1], alv: true, tala: '13 af 2391', hopur: 'Úr sömu rannsókn.', rh: ['mtxblod'], h: 'Mergurinn nær að stöðvast', x: 'Hiti, marblettir eða mikil þreyta geta verið merki um það. Ástandið getur verið lífshættulegt.', b: 'RD 352' },
    { id: 'daglega', n: 'Tekið daglega í ógáti', kort: 'mergur', alv: true, tala: '25 létust', hopur: 'Af 106 tilkynntum mistökum í Bandaríkjunum á fjórum árum. Algengast var að ruglast á degi og viku.', rh: ['mtxvilla'], h: 'Skammturinn verður margfaldur', x: 'Frumurnar ná ekki að jafna sig milli taflna. Mergur og slímhúðir gefa sig fyrst.', r: ['mtxvilla', 'mtxvillf'] },
    { id: 'lungu', n: 'Lungnabólga af lyfinu', p: [-0.75, 3.9, 0.5], alv: true, tala: '7 á lyfi og 1 á lyfleysu', hopur: 'Af 4786 manns.', rh: ['mtxcirt'], h: 'Sjaldgæf bólga í lungnavef', x: 'Þurr hósti og mæði geta verið fyrstu merkin. Þetta er ekki sýking.', r: ['mtxlunga'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], alv: true, tala: 'Fósturgalli hjá 7 af 106', hopur: 'Konur sem tóku lyfið eftir getnað. Í samanburðarhópi voru það 29 af 1001.', rh: ['mtxmed'], h: 'Fóstrið þarf fólat', x: 'Fósturlát urðu líka fleiri. Þegar lyfinu var hætt fyrir getnað sást ekki aukning.', b: 'RD 337', r: ['mtxmed'] },
  ],
  spurn: [
    { q: 'Hvernig er metótrexat tekið við liðagigt?', o: ['Einu sinni í viku', 'Einu sinni á dag', 'Þrisvar á dag', 'Aðeins þegar verkir koma'], x: 'Dagleg taka í ógáti hefur valdið dauðsföllum.', r: ['mtxvilla'] },
    { q: 'Hvaða ensím stíflar metótrexat?', o: ['Díhýdrófólatredúktasa', 'COX-2', 'Xantínoxídasa', 'HMG-CoA-redúktasa'], x: 'Ensímið býr til virkt fólat, sem frumur nota til að smíða DNA.', b: 'RD 337, 352' },
    { q: 'Hvaða boðefni er talið draga úr bólgunni?', o: ['Adenósín', 'Histamín', 'Dópamín', 'Prostaglandín'], x: 'Lyfið eykur losun þess þar sem bólga er.', b: 'RD 231', r: ['mtxaden'] },
    { q: 'Af hverju dugar ein tafla á viku?', o: ['Lyfið geymist inni í frumunum', 'Lyfið er bundið í fitu undir húð', 'Taflan leysist upp á viku', 'Nýrun sía það ekki'], x: 'Frumurnar festa við það hala úr glútamínsýrum svo það kemst illa út.', b: 'GG 1691', r: ['mtxglu'] },
    { q: 'Til hvers er fólínsýra gefin með?', o: ['Hún dregur úr aukaverkunum', 'Hún eykur frásog lyfsins', 'Hún linar verki', 'Hún kemur í veg fyrir svefnleysi'], x: 'Ógleði og hækkuð lifrargildi verða fátíðari.', r: ['mtxfol'] },
  ],
}
