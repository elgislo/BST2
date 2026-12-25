import type { Heilkenni } from '../gerd'

export const lennoxgastaut: Heilkenni = {
  id: 'lennoxgastaut', n: 'Lennox-Gastaut-heilkenni', lina: 'Flogaveiki þar sem allur heilinn festist í takti', litur: '#d8963a', leit: 'lennox gastaut syndrome lgs flogaveiki flog börn atonic tonic drop attacks heilarit',
  skref: [
    {
      t: 'Heilaritið', h: 'Tveir taktar sem þekkjast', x: 'Heilarit nemur rafbylgjur frá heilaberkinum. Í heilkenninu koma fram tvö mynstur, annað í vöku og hitt í svefni.', b: 'RD 581', r: ['lgs_yfirlit'], vissa: 'stadfest', sena: 'Takturinn',
      kostir: [
        { n: 'Venjulega', x: 'Frumurnar skjóta hver á sínum tíma. Bylgjurnar verða lágar og óreglulegar.', b: 'RD 581' },
        { n: 'Í vöku', x: 'Hvass toppur og hæg bylgja endurtaka sig 1,5 til 2,5 sinnum á sekúndu um allan heilann.', r: ['lgs_yfirlit'] },
        { n: 'Í svefni', x: 'Stuttar hrinur af hröðum bylgjum koma og fara.', r: ['lgs_yfirlit'] },
      ],
      smatt: 'Ritin eru teiknuð til skýringar. Í venjulegum störuflogum er takturinn hraðari, um þrisvar á sekúndu.',
    },
    {
      t: 'Netið', h: 'Vandinn er í tengingunum', x: 'Upptökin geta verið víða í heilanum. Flogin virðast samt nota sama netið á milli heilabarkar, stúku og dýpri kjarna.', r: ['lgs_nutshell'], vissa: 'liklegt', sena: 'Netid',
      lykill: [['#ffb03a', 'Stúka og börkur'], ['#e08a4a', 'Djúpkjarnar og miðheili']],
      kostir: [
        { n: 'Venjulega', x: 'Boðin ganga á milli stúku og barkar á ólíkum tímum.', b: 'RD 581' },
        { n: 'Í hrinu', x: 'Virknin eykst samtímis í berki, stúku, djúpkjörnum og heilastofni.', r: ['lgs_nutshell'] },
      ],
    },
    {
      t: 'Flogin', h: 'Fleiri en ein gerð hjá hverjum', x: 'Það einkennir heilkennið að sama barnið fær ólík flog.', b: 'GG 600', r: ['lgs_nutshell'], vissa: 'stadfest', sena: 'Flogin',
      kostir: [
        { n: 'Tonic', x: 'Vöðvarnir spennast og líkaminn stífnar. Þessi gerð kemur fram hjá öllum fyrr eða síðar.', r: ['lgs_nutshell'] },
        { n: 'Atonic', x: 'Vöðvarnir missa máttinn og barnið dettur. Meira en helmingur fær byltuflog.', r: ['lgs_nutshell'] },
        { n: 'Atypical absence', x: 'Barnið verður fjarrænt. Flogið byrjar og endar hægt og getur því farið fram hjá öðrum.', r: ['lgs_nutshell'] },
      ],
      smatt: 'Fjarrænu flogin geta í alvarlegustu tilvikum staðið í klukkutíma eða jafnvel vikur.',
    },
    {
      t: 'Námið', h: 'Þroskinn hægir á sér', x: 'Mörg börn með heilkennið fá þroskahömlun. Hlutfallið hækkar fyrstu árin eftir að flogin byrja.', r: ['lgs_nutshell'], vissa: 'stadfest', sena: 'Namid',
      smatt: 'Súlurnar sýna hæstu gildin. Sumir halda dæmigerðri greind alla tíð. Ekki er fullvíst hve mikið flogin sjálf valda og hve mikið orsökin að baki þeim.',
    },
    {
      t: 'Orsakirnar', h: 'Margar leiðir að sama heilkenni', x: 'Heilkennið er ekki einn sjúkdómur með eina orsök.', r: ['lgs_nutshell'], vissa: 'stadfest', sena: 'Orsakir', horn: { fra: [1.4, 5.6, 13], a: [0.45, 0, 0] },
      kostir: [
        { n: 'Orsök finnst', x: 'Hjá 67 til 75 af hverjum 100. Til dæmis súrefnisskortur við fæðingu, sýking í heila, höfuðáverki eða galli í myndun heilans.', r: ['lgs_nutshell'] },
        { n: 'Orsök óþekkt', x: 'Hjá hinum finnst engin skýring. Breytingar í ýmsum genum hafa fundist hjá sumum þeirra.', r: ['lgs_nutshell'] },
      ],
      smatt: 'Hjá 16 til 20 af hverjum 100 börnum með West syndrome, sem byrjar með kippum á fyrsta ári, þróast það yfir í Lennox-Gastaut-heilkenni.',
    },
    {
      t: 'Lyfin', h: 'Lyf sem róa frumurnar', x: 'Flogalyf gera frumunum erfiðara að skjóta aftur og aftur. Yfirleitt þarf fleiri en eitt og flogin hverfa sjaldan alveg.', b: 'RD 582; GG 600', r: ['lgs_nutshell'], vissa: 'stadfest', sena: 'Lyfin',
      kostir: [
        { n: 'Án lyfs', x: 'Fruman skýtur hratt og lengi og smitar taktinn til nágrannanna.', b: 'RD 581' },
        { n: 'Lamótrígín', x: 'Hemur natríumgöng. Fruman þarf lengri hvíld áður en hún getur skotið aftur.', b: 'GG 600; RD 582' },
        { n: 'Rúfínamíð', x: 'Fækkaði byltuflogum meira en lyfleysa í rannsókn á börnum með heilkennið.', b: 'GG 603; RD 589' },
        { n: 'Kannabídíól', x: 'Fækkaði byltuflogum meira en lyfleysa. Óljóst er hvernig það virkar. Lifrarensím geta hækkað.', b: 'RD 590', r: ['lgs_cbd'] },
      ],
      hlekkir: [['#/lyf/lamotrigin', 'Lamótrígín'], ['#/sjukdomar/flogaveiki', 'Flogaveiki']],
      smatt: 'Myndin er til skýringar og sú sama fyrir öll lyfin, þótt verkun kannabídíóls sé óþekkt.',
    },
    {
      t: 'Hvelatengslin', h: 'Brúin á milli helminganna', x: 'Hvelatengslin eru breitt band af taugaþráðum sem tengir heilahelmingana. Flog sem fer þar yfir nær til beggja hliða líkamans og barnið getur dottið.', b: '251', r: ['lgs_skurd', 'lgs_nutshell'], vissa: 'liklegt', sena: 'Hvelin',
      kostir: [
        { n: 'Heil brú', x: 'Flogið berst á milli helminganna á augabragði.', b: '251' },
        { n: 'Eftir skurð', x: 'Í samantekt á 58 rannsóknum losnuðu 55 af hverjum 100 við byltuflogin. Um 19 losnuðu við öll flog.', r: ['lgs_skurd'] },
      ],
      smatt: 'Aðgerðin er gerð við erfiðri flogaveiki af ýmsum toga, ekki aðeins þessu heilkenni. Tæki sem ertir flökkutaugina og ketogenic fæði eru líka notuð.',
    },
    {
      t: 'Fjöldinn', h: 'Fá börn, erfið flog', x: 'Heilkennið er að meðaltali um 4% af flogaveiki hjá börnum. Það byrjar yfirleitt á aldrinum 1 til 8 ára, oftast 3 til 5 ára.', r: ['lgs_tidni'], vissa: 'liklegt', sena: 'Fjoldinn',
      smatt: 'Tölur á milli rannsókna eru frá 1 upp í 10%.',
    },
  ],
  breytt: [
    { n: 'Hvar byrjar það?', adur: 'Leitað var að einum stað í heilanum sem flogin kæmu frá.', nu: 'Nú er heilkennið talið truflun í neti sem ólíkir skaðar geta kveikt á.', vissa: 'liklegt', r: ['lgs_nutshell'] },
    { n: 'Felbamat', adur: 'Lyfið fækkaði flogum í rannsókn árið 1993 og þótti lofa góðu.', nu: 'Það getur í sjaldgæfum tilvikum skaðað beinmerg og lifur alvarlega. Það er því helst notað þegar annað dugar ekki.', vissa: 'stadfest', b: 'GG 602; RD 585' },
  ],
  spurn: [
    { q: 'Hvaða mynstur sést í heilariti í vöku?', o: ['Toppur og hæg bylgja, um tvisvar á sekúndu', 'Bein lína', 'Toppur og bylgja, tíu sinnum á sekúndu', 'Aðeins svefnbylgjur'], x: 'Takturinn er 1,5 til 2,5 sinnum á sekúndu.', r: ['lgs_yfirlit'] },
    { q: 'Hvað gerist í atonic flogi?', o: ['Vöðvarnir missa máttinn', 'Vöðvarnir stífna', 'Hjartað stoppar', 'Sjónin skerpist'], x: 'Þess vegna dettur barnið skyndilega.', r: ['lgs_nutshell'] },
    { q: 'Hvaða flog koma fram hjá öllum fyrr eða síðar?', o: ['Tonic', 'Atonic', 'Flog í öðrum handleggnum', 'Hitakrampar'], x: 'Þau þurfa þó ekki að vera til staðar í byrjun.', r: ['lgs_nutshell'] },
    { q: 'Hvað gerir lamótrígín?', o: ['Hemur natríumgöng', 'Opnar kalsíumgöng', 'Eyðir taugafrumum', 'Eykur glútamat'], x: 'Þá getur fruman síður skotið aftur og aftur.', b: 'GG 600; RD 582' },
    { q: 'Hvað tengja hvelatengslin?', o: ['Heilahelmingana', 'Heila og mænu', 'Augu og hnakka', 'Litla heila og brú'], x: 'Þau eru breitt band af taugaþráðum.', b: '251' },
    { q: 'Hvenær byrjar heilkennið oftast?', o: ['3 til 5 ára', 'Við fæðingu', 'Á unglingsárum', 'Eftir fimmtugt'], x: 'Yfirleitt byrjar það á milli 1 og 8 ára.', r: ['lgs_tidni'] },
  ],
}
