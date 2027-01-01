import { HOFUD, MAGI, MUNN } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#4fe0ff', NYRA: [number, number, number] = [0.75, 2.55, 0.1]

export const aciclovir: Lyfjagogn = {
  id: 'aciclovir', n: 'Aciclóvír', efni: 'Aciclóvír', serheiti: ['Zovirax'], flokkur: 'syking', lina: 'Frunsur, ristill og aðrar herpessýkingar', litur: LYF,
  systur: [['Valasíklóvír', 'Famsíklóvír', 'Valgansíklóvír'], 'RD 683'],
  ferd: [
    munnur('Lyfið er gleypt', 'Það er líka til sem krem og sem dreypi í æð.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Lítið kemst inn', x: 'Aðeins um 10 til 30% fara í blóðið. Valaciclóvír er forlyf sem ferja í þarminum tekur upp. Úr því fæst þrisvar til fimm sinnum meira.', b: 'GG 1597', r: ['acvfrasog'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', hlut: 0.3, lif: SMA },
    hjarta(),
    { id: 'vefir', n: 'Vefir', h: 'Fer í allar frumur', x: 'Lyfið dreifist víða, líka í mænuvökva og vökvann í blöðrum á húð. Það er óvirkt þar til það hittir sýkta frumu.', b: 'GG 1597, 1598; RD 685', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila því í þvag', x: 'Nýrun bæði sía lyfið og dæla því út. Magnið í blóði helmingast á um tveimur og hálfum tíma, en á um 20 tímum ef nýrun starfa ekki.', b: 'GG 1597, 1598', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Kveikjan', g: 'vefur', sena: 'Kveikjan', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'kveikja', h: 'Veiran kveikir sjálf á lyfinu', x: 'Þýmidínkínasi veirunnar festir fyrsta fosfatið á lyfið. Fruman bætir tveimur við og þá er lyfið virkt. Í heilli frumu gerist þetta varla.', b: 'GG 1598; RD 685', r: ['acvval', 'acvkin'], an: ['Veiran lætur frumuna vinna fyrir sig', 'Herpesveira losar DNA sitt í kjarna frumunnar. Þar eru smíðaðar nýjar veirur sem fara í næstu frumur.', 'GG 1595, 1598'], lykill: [['#ff8a4a', 'Veira'], ['#6fce7a', 'Þýmidínkínasi'], [LYF, 'Lyfið', { medLyfi: true }], ['#ffb02a', 'Fosfat', { medLyfi: true }]], smatt: [['Lögun veirunnar og ensímsins er raunveruleg en stærðirnar eru ýktar. ', ['acvhylki', 'acvkin']], ['Hjúpinn utan um hana vantar.', []]] },
    { t: 'DNA-smíðin', g: 'vefur', sena: 'Fjollidari', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'smid', h: 'Strengurinn endar', x: 'Lyfið líkist kirninu gúanósíni og fer í nýja strenginn í staðinn. Það vantar festinguna fyrir næsta kirni. Þá stoppar smíðin og DNA-pólýmerasinn situr fastur.', b: 'GG 1596, 1598', r: ['acvbygg'], an: ['Veiran afritar DNA sitt', 'DNA-pólýmerasi les annan strenginn og raðar kirnum í nýjan. Hvert kirni hefur festingu fyrir það næsta.', 'Al 203, 204; GG 1595'], lykill: [['#d85464', 'DNA sem er lesið'], ['#ff9a3c', 'Nýi strengurinn'], ['#8f78c8', 'DNA-pólýmerasi'], ['#5f86c8', 'Prótein sem heldur í DNA'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunverulegur DNA-pólýmerasi herpesveiru með lyfinu, skorinn að framan. DNA er lengt og hreyfingin er teiknuð. Lyfið og kirnið eru stækkuð. ', ['acvbygg']]] },
    { t: 'Taugin', g: 'vefur', sena: 'Taugin', horn: { fra: [0.6, 0.6, 14.5], a: [0.4, 0, 0] }, ked: 'taug', h: 'Veiran sefur áfram', x: 'Lyfið stöðvar fjölgunina og blöðrurnar gróa. Það nær ekki til veiru í dvala því þá er ekkert DNA í smíðum. Hún getur vaknað aftur.', b: 'GG 1599; Ja 568, 571', r: ['acvdvali'], an: ['Hlaupabóluveiran vaknar', 'Eftir hlaupabólu liggur veiran í dvala í taugahnoði. Þegar hún vaknar fer hún niður taugina og veldur blöðrum á húðinni. Það heitir ristill.', 'Ja 572; 261'], lykill: [['#ff8a2a', 'Veira'], ['#e0b060', 'Skyntaug'], ['#5a8ae0', 'T-fruma']], smatt: [['Frunsuveiran gerir það sama. Hún sefur í hnoði þrenndartaugar og fer niður í vörina.', ['acvdvali']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    kveikja: [['Veiran losar DNA sitt í kjarnann.', 'Fruman smíðar ensím veirunnar.', 'Nýjar veirur verða til.', 'Þær sýkja næstu frumu.'], ['Lyfið fer inn í allar frumur.', 'Ensím veirunnar festir á það fosfat.', 'Fruman bætir tveimur við.', 'Virkt lyf safnast fyrir í sýktu frumunni.']],
    smid: [['DNA-pólýmerasi heldur um DNA.', 'Kirni kemur og festist á endann.', 'DNA færist um eitt sæti.', 'Þetta endurtekur sig.'], ['Lyfið kemur í stað kirnis.', 'Það festist á endann.', 'Næsta kirni hefur enga festingu.', 'Smíðin á DNA veirunnar stöðvast.']],
    taug: [['Veiran vaknar í taugahnoði.', 'Hún fjölgar sér.', 'Hún fer niður taugina.', 'Blöðrur myndast á húðinni.'], ['DNA-smíð veirunnar stöðvast.', 'Færri veirur ná til húðarinnar.', 'Blöðrurnar gróa.', 'Veira í dvala verður eftir.']],
  },
  ahrif: [
    { id: 'vor', n: 'Vör', p: [0.05, 6, 0.75], hl: 80, sv: 'blettur', d: 7, m: 'Frunsa grær fyrr', an: { h: 'Frunsa kemur aftur og aftur', x: 'Veiran liggur í dvala í skyntaugum. Sól, veikindi eða hormónabreytingar geta vakið hana.', b: 'Ja 571; 108' }, med: { h: 'Um einum degi styttri', x: 'Krem með aciclóvíri stytti tímann um tæpan sólarhring. Valaciclóvír í töflum gerði álíka mikið.', r: ['acvfrunsa'] } },
    { id: 'hud', n: 'Húð', p: [0.95, 3.6, 0.6], hl: 90, sv: 'blettur', d: 9, m: 'Verkur eftir ristil styttist', an: { h: 'Ristill er í einu belti', x: 'Útbrotin fylgja húðsvæði einnar taugar og eru sár.', b: 'Ja 572; 261' }, med: { h: 'Verkurinn hverfur um tvöfalt fyrr', x: 'Það sást í fjórum rannsóknum. Önnur samantekt fann samt ekki færri með langvinnan taugaverk eftir hálft ár.', r: ['acvverkur', 'acvphn'] } },
    { id: 'auga', n: 'Auga', p: [0.33, 6.75, 0.65], hl: 90, sv: 'blettur', d: 6, m: 'Færri sýkingar í auga', an: { h: 'Veiran getur skemmt hornhimnuna', x: 'Hver sýking getur skilið eftir ör sem skyggir á sjónina.', b: 'GG 1782' }, med: { h: '19 af 100 í stað 32', x: 'Svo margir fengu sýkinguna aftur á einu ári, á lyfinu og á lyfleysu. Allir höfðu fengið hana áður.', r: ['acvauga'] } },
    { id: 'heili', n: 'Heili', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Fleiri lifa heilabólgu af', an: { h: 'Herpes getur valdið heilabólgu', x: 'Hún er sjaldgæf en lífshættuleg.', b: 'GG 1599' }, med: { h: '28 af 100 dóu í stað 54', x: 'Lyfið var gefið í æð og borið saman við eldra veirulyf.', r: ['acvheili'] } },
    { id: 'minni', n: 'Minni', p: [-0.35, 7.1, 0.55], hl: -90, lif: ['heili'], m: 'Hjálpaði ekki við Alzheimer', an: { h: 'Grunur um tengsl', x: 'Sumar rannsóknir benda til að herpesveira geti átt þátt í Alzheimer-sjúkdómi.', r: ['acvalz'] }, med: { h: 'Versnaði heldur hraðar', x: '120 manns á fyrstu stigum fengu valaciclóvír eða lyfleysu í eitt og hálft ár. Minnið versnaði meira á lyfinu.', r: ['acvalz'] } },
    { id: 'kyn', n: 'Kynfæri', p: [0, -0.75, 0.85], hl: 80, sv: 'blettur', d: 8, m: 'Smitar síður', an: { h: 'Veiran smitar líka án einkenna', x: 'Á lyfleysu fannst veiran á kynfærum 11 daga af hverjum 100.', r: ['acvsmit'] }, med: { h: 'Um helmingi færri smituðust', x: 'Á átta mánuðum smituðust 1,9% maka í stað 3,6%. Sá sem var með veiruna tók valaciclóvír daglega.', r: ['acvsmit'] } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði og niðurgangur', p: MAGI, tala: 'Svipað og á lyfleysu', hopur: 'Fólk með ristil í rannsóknum á töflum', rh: ['acvphn'], h: 'Oftast vægt', x: 'Ógleði, uppköst og niðurgangur voru algengustu kvartanirnar í báðum hópum.', b: 'GG 1598', r: ['acvphn'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, tala: 'Svipað og á lyfleysu', hopur: 'Fólk með ristil í rannsóknum á töflum', rh: ['acvphn'], h: 'Sjaldgæfur', b: 'GG 1598; RD 685', x: 'Hann gengur yfir þegar lyfinu er hætt.', r: ['acvphn'] },
    { id: 'svidi', n: 'Sviði undan kremi', p: MUNN, kort: 'vor', tala: 'Tíðni ekki þekkt', h: 'Kremið ertir slímhúð', x: 'Sviðinn stendur stutt. Lítið af lyfinu fer gegnum húðina og út í blóðið.', b: 'GG 1597, 1598' },
    { id: 'nyru', n: 'Nýrnaskaði', p: NYRA, tala: 'Um 5 af 100 sem fá lyfið í æð', alv: true, h: 'Lyfið getur kristallast', x: 'Kristallar geta stíflað píplur í nýrunum. Þetta gengur oftast til baka. Af töflum var hættan ekki meiri en af skyldu lyfi, nema helst hjá eldra fólki með nýrnasjúkdóm á stórum skömmtum.', b: 'GG 1599', r: ['acvnyru', 'acvnyru2'] },
    { id: 'rugl', n: 'Rugl og skjálfti', p: [-0.3, 7.4, 0.55], tala: '1 til 4 af 100 sem fá lyfið í æð', alv: true, h: 'Lyfið safnast fyrir', x: 'Þetta kemur helst fyrir hjá eldra fólki með skert nýru. Líka geta komið ofskynjanir og krampar.', b: 'GG 1599', r: ['acvtaug'] },
    { id: 'onaemi', n: 'Ónæm veira', p: [0.3, 5.8, 0.75], tala: 'Færri en 1 af 100', hopur: 'Fólk með heilbrigt ónæmiskerfi', rh: ['acvonaemi'], h: 'Veiran hættir að kveikja á lyfinu', x: 'Oftast hefur hún misst þýmidínkínasann. Þetta er algengara hjá fólki með veiklað ónæmiskerfi.', b: 'GG 1596, 1599', r: ['acvonaemi'] },
  ],
  spurn: [
    { q: 'Hvers vegna virkar aciclóvír nær eingöngu í sýktum frumum?', o: ['Ensím veirunnar kveikir á því', 'Það kemst ekki inn í heilar frumur', 'Mótefni bera það þangað', 'Heilar frumur hafa engan kjarna'], x: 'Þýmidínkínasi veirunnar festir fyrsta fosfatið á lyfið.', b: 'GG 1598; RD 685', r: ['acvval'] },
    { q: 'Hvernig stöðvar lyfið smíði DNA?', o: ['Það vantar festingu fyrir næsta kirni', 'Það klippir DNA í búta', 'Það leysir upp DNA-pólýmerasann', 'Það lokar kjarnanum'], x: 'Lyfið fer í strenginn en ekkert kemst á eftir því.', b: 'GG 1596, 1598', r: ['acvbygg'] },
    { q: 'Hvers vegna getur frunsa komið aftur eftir meðferð?', o: ['Veiran liggur í dvala í taug', 'Veiran lifir á varalit', 'Lyfið breytist í veiru', 'Blöðrurnar gróa aldrei'], x: 'Lyfið virkar aðeins á meðan veiran afritar DNA sitt.', b: 'Ja 571', r: ['acvdvali'] },
    { q: 'Hvað gerir valaciclóvír betur en aciclóvír í töflum?', o: ['Meira af því kemst í blóðið', 'Það drepur veiru í dvala', 'Það er mótefni', 'Það virkar á bakteríur'], x: 'Líkaminn breytir því í aciclóvír eftir að það er komið inn.', b: 'GG 1597', r: ['acvfrasog'] },
  ],
}
