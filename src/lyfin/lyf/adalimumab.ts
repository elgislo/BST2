import { hjarta } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#6fc4ff', TNF = '#ff5f7e'

export const adalimumab: Lyfjagogn = {
  id: 'adalimumab', n: 'Adalímúmab', efni: 'Adalímúmab', serheiti: ['Yuflyma', 'Humira'], flokkur: 'gigt', lina: 'Liðagigt, sóri og Crohns', litur: LYF,
  systur: [['Etanersept', 'Golímúmab', 'Sertólízúmab'], 'RD 355'],
  ferd: [
    { id: 'hud', n: 'Húð', h: 'Sprautað undir húðina', x: 'Lyfið er mótefni, stórt prótein. Maginn myndi melta það. Þess vegna er það gefið með sprautu, oftast á tveggja vikna fresti.', b: 'RD 73, 74', r: ['adaarm'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mótefnið síast hægt úr fitunni. Mest er af því í blóði eftir 5 til 6 daga og um 64% skammtsins skila sér.', ['rangdale']),
    { id: 'lidur', n: 'Liðurinn', h: 'Finnur TNF', x: 'Mótefnið binst aðeins einu efni, bólguboðinu TNF. Það er of stórt til að komast inn í frumur og vinnur utan við þær.', b: 'RD 130, 356', vegur: 'hne', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nidur', n: 'Niðurbrot', h: 'Helmingast á 10 til 20 dögum', x: 'Frumur melta mótefnið smám saman eins og önnur prótein. Hvorki lifrarensím né nýru ráða hraðanum eins og hjá venjulegum lyfjum.', b: 'RD 74', vegur: 'frumur', merki: 'Blóðrás', fra: 'virkt', til: 'ovirkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Hnúinn', g: 'vefur', sena: 'Hnui', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, h: 'Mótefnin tína boðin upp', x: 'Þegar TNF hverfur koma færri frumur í liðinn. Á einu ári bættist nánast engin skemmd við á röntgenmyndum.', b: 'RD 355', r: ['adarad'], an: ['TNF kallar fram bólguna', 'T-frumur og stórfrumur senda TNF. Það kallar á fleiri frumur og ræsir beinæturnar sem naga beinið.', 'RD 251, 351; GG 961'], lykill: [[TNF, 'TNF'], [LYF, 'Lyfið', { medLyfi: true }], ['#8f7ae8', 'T-frumur'], ['#e8a04a', 'Stórfrumur'], ['#c65aa8', 'Beinætur']], smatt: 'Mótefnin eru stækkuð margfalt. Hraði skemmdanna er ýktur.' },
    { t: 'TNF', g: 'vefur', sena: 'Vidtakinn', horn: { fra: [1.4, 1.6, 15], a: [0.45, -0.1, 0] }, h: 'Armarnir sitja í sæti viðtakans', x: 'Lyfið sest á TNF á sama stað og viðtakinn þarf að grípa. TNF svífur enn en nær ekki að senda boð.', r: ['adabygg'], an: ['Eitt TNF grípur þrjá viðtaka', 'TNF er gert úr þremur eins hlutum. Þegar það sest á viðtaka á yfirborði frumu fer bólguboð inn í hana.', undefined, ['adabygg', 'tnfr1b']], lykill: [[TNF, 'TNF'], ['#8fb87a', 'TNF-viðtaki'], [LYF, 'Lyfið', { medLyfi: true }], ['#ffd070', 'Bólguboð']], smatt: [['Raunverulegar byggingar. Sýndir eru armar mótefnisins. Þeir eru festir við TNF úr annarri mynd.', ['adabygg', 'tnfr1b']]] },
    { t: 'Berklar', g: 'vefur', sena: 'Berklar', horn: { fra: [1.4, 1.4, 12.5], a: [0.45, 0, 0] }, h: 'Vörnin veikist', x: 'Án TNF missa stórfrumurnar tökin og sýkingin getur blossað upp. Þess vegna er leitað að földum berklum áður en meðferð hefst.', b: 'Ja 118, 712', r: ['adalang'], an: ['Berklar geta legið í dvala', 'Líkaminn nær ekki alltaf að drepa berklabakteríuna. Hann lokar hana þá inni í hnúði úr stórfrumum og T-frumum.', 'Ja 461'], lykill: [['#9be060', 'Berklabakteríur'], ['#e8a04a', 'Stórfrumur'], ['#8f7ae8', 'T-frumur'], [TNF, 'TNF']], smatt: [['Einfölduð mynd. Mýs án TNF mynda ekki þétta hnúða.', ['adamus']], ['Í öpum dreifðist sýkingin um líkamann þótt hnúðarnir litu eðlilega út.', ['adaapi']]] },
    { t: 'Vikurnar', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Hver sprauta endist lengi', hluti: 'Blodmagn', timi: { eining: 'vika', max: 26, bil: [
      { fra: 0, x: 'Lyfið seytlar úr fitunni út í blóðið. Hámarkið er eftir 5 til 6 daga.', r: ['rangdale'], lysa: [{ id: 'hjarta', texti: 'Berst í blóðið', hlid: 90 }] },
      { fra: 2, x: 'Næsta sprauta kemur áður en sú fyrsta er horfin. Magnið í blóðinu hækkar því skref fyrir skref.', r: ['rangdale'], lysa: [{ id: 'hjarta', texti: 'Lyfið safnast upp', hlid: 90 }] },
      { fra: 10, x: 'Nú er magnið orðið nokkuð stöðugt.', r: ['rangdale'], lysa: [{ id: 'hjarta', texti: 'Jafnvægi', hlid: 90 }] },
      { fra: 24, x: 'Einkenni höfðu minnkað um minnst 20% hjá 67 af 100 á lyfinu en 15 af 100 á lyfleysu. Allir tóku líka metótrexat.', r: ['adaarm'], lysa: [{ id: 'hjarta', texti: 'Minni bólga', hlid: 90 }] },
    ] }, smatt: 'Kúrfan er reiknuð með 14 daga helmingunartíma.' },
    { t: 'Yuflyma', g: 'vefur', sena: 'Sprautan', hluti: 'Jafngilt', horn: { fra: [1.2, 1.2, 14], a: [0.45, 0, 0] }, rofi: ['Eldri Humira', 'Yuflyma'], h: 'Sama mótefni, minni vökvi', x: 'Yuflyma er líftæknilyfshliðstæða við Humira. Virka efnið er það sama, adalímúmab. Eftir 24 vikur höfðu einkenni minnkað hjá 83 af 100 á báðum lyfjum.', r: ['yufjafn', 'yufhlid'], an: ['Humira kom fyrst', 'Eldri blandan er helmingi þynnri og í henni er sítrat. Nú er líka til þéttari Humira án sítrats, eins og Yuflyma.', undefined, ['yufjafn']], lykill: [[LYF, 'Adalímúmab'], ['#ffb03a', 'Sítrat']], smatt: [['Súlurnar: einkenni minnkuðu um minnst 20%. ', ['yufskipti']], ['Þéttari Humira án sítrats olli minni sársauka við stunguna en sú eldri. Nálin var líka grennri. ', ['yufverkur']], ['Lifandi frumur búa mótefni til, svo hliðstæðan er mjög lík en ekki nákvæm eftirmynd.', ['yufhlid']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hendur', n: 'Liðir', p: [2.3, -0.75, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'TNF heldur bólgunni gangandi', x: 'Mikið TNF finnst í liðhimnu fólks með liðagigt.', b: 'GG 961' }, med: { h: 'Skemmdin stöðvast hjá mörgum', x: 'Skemmdarstig á röntgenmyndum hækkaði um 0,1 á ári á lyfinu en 2,7 á lyfleysu. Allir tóku líka metótrexat.', r: ['adarad'] } },
    { id: 'hud', n: 'Húð', p: [-1.45, 2.1, 0.5], hl: -80, sv: 'blettur', d: 8, m: 'Sóri hjaðnar', an: { h: 'Sóri er líka drifinn af TNF', x: 'Ónæmisfrumur og húðfrumur mynda mikið TNF í sóraútbrotum.', b: 'GG 1825' }, med: { h: 'Sama lyf, annar sjúkdómur', x: 'Lyfið grípur TNF hvar sem er í líkamanum. Þess vegna er það notað við mörgum bólgusjúkdómum.', b: 'GG 1018, 1827' } },
    { id: 'garnir', n: 'Þarmar', p: [0.1, 1.2, 0.7], hl: 90, lif: ['asgorn', 'dausgorn', 'risristill'], m: 'Crohns róast', med: { h: 'Bólga í þörmum minnkar', x: 'Lyfið getur komið Crohns-sjúkdómi í sjúkdómshlé.', b: 'GG 1359' }, an: { h: 'Crohns er bólga í þörmum', x: 'Þar er TNF eitt af boðunum sem kynda undir.', b: 'Ja 711' } },
  ],
  auka: [
    { id: 'stunga', n: 'Roði við stungustað', p: [0.95, 0.75, 1], ley: 4, lyf: 11, hopur: '334 manns í Japan sem tóku líka metótrexat, í 26 vikur.', rh: ['adahop'], h: 'Húðin bregst við', x: 'Roði, kláði eða eymsli koma þar sem sprautað er og ganga yfirleitt yfir.', r: ['adahop'] },
    { id: 'syking', n: 'Alvarlegar sýkingar', p: [-0.75, 3.9, 0.5], alv: true, tala: '6 fleiri af 1000 á ári', hopur: 'Fólk með liðagigt á líftæknilyfjum, borið saman við eldri gigtarlyf.', rh: ['adasyk'], h: 'TNF er líka vörn', x: 'TNF hjálpar til við að halda sýkingum á einum stað. Án þess dreifast þær frekar.', b: 'Ja 118', r: ['adasyk'] },
    { id: 'berklar', n: 'Berklar', kort: 'syking', alv: true, tala: '20 af 10.000', hopur: 'Fólk á líftæknilyfjum í rannsóknum. Á lyfleysu voru það 4 af 10.000. Talan er óviss því tilfellin voru fá.', rh: ['adabio'], h: 'Gömul sýking getur vaknað', x: 'Eftir að farið var að leita að földum berklum fækkaði tilfellum mikið.', b: 'Ja 118', r: ['adalang'] },
    { id: 'motefni', n: 'Lyfið hættir að virka', p: [-0.42, -1.6, 0.45], tala: '17 af 100', hopur: '121 manneskja með liðagigt fyrstu 28 vikurnar.', rh: ['adamot'], h: 'Líkaminn myndar mótefni gegn lyfinu', x: 'Þá lækkar magn lyfsins í blóði og áhrifin dofna.', r: ['adamot'] },
    { id: 'sori', n: 'Ný útbrot sem líkjast sóra', p: [-1.45, 2.1, 0.5], tala: '2 til 5 af 100', hopur: 'Fólk í meðferð með TNF-lyfjum.', rh: ['adaps'], h: 'Annað boðefni tekur yfir', x: 'Þegar TNF vantar mynda sumar ónæmisfrumur of mikið af interferóni. Það getur kveikt í húðinni.', r: ['adaps'] },
    { id: 'taugar', n: 'Skemmd á taugaslíðrum', p: [0.3, 7.25, 0.6], alv: true, tala: 'Færri en 1 af 1000 á ári', hopur: 'Fólk í rannsóknum á lyfinu, rúmlega 23.000 manns.', rh: ['adalang'], h: 'Líkist MS', x: 'Doði eða sjóntruflanir geta verið fyrstu merkin. Köstum fjölgaði hjá fólki með MS sem fékk lyf gegn TNF.', b: 'Ja 712', r: ['adamyl'] },
    { id: 'krabbi', n: 'Krabbamein', p: [0, 5.3, 0.6], alv: true, tala: 'Óvíst', h: 'Heimildum ber ekki alveg saman', x: 'Lyfjaflokknum fylgir viðvörun um eitilkrabbamein. Í langtímagögnum var það ekki algengara en búast má við hjá fólki með liðagigt. Húðkrabbamein önnur en sortuæxli voru algengari.', b: 'GG 1018', r: ['adalang'] },
  ],
  spurn: [
    { q: 'Hverju binst adalímúmab?', o: ['TNF', 'IL-6', 'Histamíni', 'Prostaglandínum'], x: 'Það sest þar sem viðtakinn þarf að grípa TNF.', b: 'RD 356', r: ['adabygg'] },
    { q: 'Af hverju er lyfið gefið með sprautu?', o: ['Það er prótein sem meltist í maga', 'Það er of súrt', 'Það virkar aðeins í húð', 'Það er olía'], x: 'Mótefni eru stór prótein. Meltingin klippir þau niður.', b: 'RD 73, 74' },
    { q: 'Af hverju er leitað að földum berklum fyrir meðferð?', o: ['TNF hjálpar til við að halda þeim í skefjum', 'Lyfið inniheldur bakteríur', 'Berklar eyða lyfinu', 'Berklar valda liðagigt'], x: 'Þegar TNF er fjarlægt getur gömul sýking blossað upp.', b: 'Ja 118, 712' },
    { q: 'Hvað er langt í að helmingur lyfsins sé farinn?', o: ['10 til 20 dagar', '10 til 20 mínútur', '2 til 4 tímar', '1 ár'], x: 'Mótefni endast lengi í blóði og því nægir sprauta á tveggja vikna fresti.', b: 'RD 74' },
    { q: 'Hvað er Yuflyma?', o: ['Líftæknilyfshliðstæða við Humira', 'Verkjalyf í töflu', 'Bóluefni við berklum', 'Barksteri'], x: 'Virka efnið í báðum er adalímúmab og áhrifin mældust jöfn.', r: ['yufjafn'] },
    { q: 'Af hverju getur lyfið hætt að virka?', o: ['Líkaminn myndar mótefni gegn því', 'Viðtakarnir hverfa', 'Maginn brýtur það niður', 'Nýrun læra að sía það'], x: 'Það sást hjá 17 af 100 á 28 vikum.', r: ['adamot'] },
  ],
}
