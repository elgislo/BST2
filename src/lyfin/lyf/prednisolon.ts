import { hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

const BAK = '269 manns með brjósklos og verk niður í fót. Tveir af hverjum þremur fengu prednisón í 15 daga.'

export const prednisolon: Lyfjagogn = {
  id: 'prednisolon', n: 'Prednisólón', efni: 'Prednisólón', flokkur: 'hormon', lina: 'Bólga og ofnæmi', litur: '#d6a8ff',
  systur: [['Prednisón', 'Metýlprednisólon', 'Dexametasón', 'Tríamsínólón'], 'RD 439'],
  ferd: [
    munnur('Taflan er gleypt', 'Vélindað ýtir töflunni niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Kemst vel inn í blóðið', x: 'Prednisólón er steri, skylt kortisóli. Sterar eru fituleysanlegir og smjúga gegnum frumuhimnur í þarmaveggnum.', b: '32, 307', r: ['sterapk'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Tvö lyf sem breytast hvort í annað', x: 'Prednisólón er virkt strax. Skylda lyfið prednisón er það ekki fyrr en lifrin breytir því í prednisólón. Hvarfið gengur í báðar áttir.', b: '396', r: ['predpk', 'predbarn'], vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Í blóðinu hangir lyfið á sama flutningspróteini og kortisól og líka á albúmíni.', ['predpk']),
    { id: 'frumur', n: 'Frumurnar', h: 'Beint í gegnum himnuna', x: 'Flestar frumur líkamans eru með viðtaka fyrir kortisól. Lyfið þarf engin göng til að komast til þeirra. Þess vegna hefur það áhrif nánast alls staðar.', b: '308', r: ['gcfrumur'], vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: ['hjarta'], merki: 'Vefir líkamans' },
    { id: 'nyru', n: 'Út aftur', h: 'Fljótt farið en áhrifin endast', x: 'Lifrin brýtur lyfið niður og nýrun skola niðurbrotsefnunum út. Það er stutt í blóðinu. Áhrifin vara lengur því það tekur tíma að breyta því hvaða prótein fruman býr til.', r: ['sterapk', 'predpk'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Viðtakinn fer inn í kjarnann', x: 'Lyfið sest í viðtakann og saman fara þau inn um kjarnagat. Þar þagga þau niður í NF-κB. Færri bólguboð eru lesin af DNA og ný bólguprótein hætta að myndast.', b: '308', r: ['gcbarnes', 'gcfrumur'], an: ['Viðtakinn bíður í umfryminu', 'Í bólgu situr próteinið NF-κB á DNA og kveikir á genum fyrir bólguboð. RNA með uppskriftinni streymir út um kjarnagötin.', undefined, ['gcbarnes']], lykill: [['#ffd24a', 'Prednisólón'], ['#ff8f7a', 'RNA með bólguboðum']], smatt: 'Raunveruleg bygging þess hluta viðtakans sem heldur í lyfið. Próteinið er endurgerð útgáfa af forvera viðtakans í mönnum. Kjarninn og NF-κB eru einfölduð.' },
    { t: 'Liðurinn', g: 'vefur', sena: 'Lidur', horn: { fra: [1.4, 1.2, 12.5], a: [0.4, -0.1, 0] }, ked: 'lidur', h: 'Bólgan hjaðnar', x: 'Færri hvít blóðkorn fá boð um að koma. Í samantekt voru aumir liðir að meðaltali 12 færri á prednisólóni en á lyfleysu, innan mánaðar frá byrjun.', b: '323', r: ['predra'], an: ['Iktsýki í lið', 'Ónæmiskerfið ræðst á klæðningu liðarins. Liðhimnan bólgnar og hvít blóðkorn safnast þar fyrir.', '170, 412'], lykill: [['#e6dcff', 'Hvít blóðkorn'], ['#ffb45a', 'Bólguboð'], ['#d6a8ff', 'Lyfið']], smatt: 'Liður skorinn langsum. Stærð frumna og æða er ýkt.' },
    { t: 'Nýrnahettur', g: 'vefur', sena: 'Nyrnahetta', horn: { fra: [0.8, 0.8, 15.5], a: [0.3, -0.35, 0] }, ked: 'nyrnahetta', h: 'Líkaminn býr til minna kortisól', x: 'Heilinn þekkir ekki lyfið frá kortisóli. Hann heldur að nóg sé til og dregur úr boðunum til nýrnahettnanna.', b: '323', r: ['predhradi'], an: ['Kortisól heldur sjálfu sér í skefjum', 'Undirstúka losar CRH, heiladingull losar ACTH og nýrnahettubörkur losar kortisól. Þegar kortisól hækkar dregur það úr losun hinna tveggja.', '323'], lykill: [['#ffc45a', 'CRH'], ['#ff7fb0', 'ACTH'], ['#ff9a5a', 'Kortisól og lyfið']], smatt: 'Myndin sýnir í hvaða átt magnið breytist, ekki mæld gildi.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    lidur: [['Ónæmiskerfið ræðst á liðinn.', 'Frumur í liðhimnunni losa bólguboð.', 'Hvít blóðkorn streyma úr æðunum inn í liðinn.', 'Liðhimnan þykknar og liðurinn verður aumur.'], ['Lyfið fer inn í frumurnar og slekkur á bólgugenum.', 'Minna losnar af bólguboðum.', 'Færri hvít blóðkorn koma í liðinn.', 'Bólgan hjaðnar en sjúkdómurinn sjálfur er enn til staðar.']],
    nyrnahetta: [['Undirstúka losar CRH.', 'Heiladingull losar ACTH.', 'Nýrnahettubörkur losar kortisól.', 'Kortisól hemur undirstúku og heiladingul.'], ['Lyfið hemur undirstúku og heiladingul.', 'CRH og ACTH lækka.', 'Nýrnahetturnar fá veik boð og losa lítið kortisól.', 'Ef lyfið hverfur skyndilega getur vantað kortisól um tíma.']],
  },
  mark: { skra: 'prednisolon', teg: 'stera', skali: 0.66, y: 0.95, litir: ['#7f9bd6', '#36477f', '#cbd8f4'], n: ['Sykursteraviðtaki', [-1.3, 1.5, 0.6], -60], inn: ['#ff8f7a', 'RNA fer út'], lyf: ['Prednisólón', 60] },
  ahrif: [
    { id: 'lidir', n: 'Liðir', p: [0.82, -4.5, 0.35], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Bólga er vörn', x: 'Æðar víkka og hvít blóðkorn koma á staðinn. Í gigt beinist þessi vörn að liðunum sjálfum.', b: '170, 412' }, med: { h: 'Lyfið hemur hvítu blóðkornin', x: 'Þess vegna eru sterar notaðir við langvinnri bólgu eins og iktsýki. Sár gróa líka hægar því bólgan er fyrsta skrefið í viðgerð.', b: '323', r: ['predra'] } },
    { id: 'onaemi', n: 'Ónæmiskerfi', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Meiri hætta á sýkingum', an: { h: 'Vaktin í lungunum', x: 'Átfrumur og önnur hvít blóðkorn hreinsa burt örverur sem berast með loftinu.', b: '411, 436' }, med: { h: 'Vörnin veikist', x: 'Stórir skammtar bæla ónæmissvarið. Það er kostur eftir líffæraígræðslu því þá hafnar líkaminn síður nýja líffærinu. Um leið verður auðveldara að smitast.', b: '323', r: ['sterastutt'] } },
    { id: 'sykur', n: 'Lifur', p: [-0.6, 2.5, 0.6], hl: -100, lif: ['lifur'], m: 'Blóðsykur hækkar', an: { h: 'Kortisól sér um eldsneyti', x: 'Milli mála örvar kortisól lifrina til að búa til glúkósa úr amínósýrum.', b: '323, 490' }, med: { h: 'Lifrin býr til meiri sykur', x: 'Lyfið gerir það sama og kortisól en af meiri krafti. Prótein í vöðvum eru brotin niður og amínósýrurnar notaðar í glúkósa.', b: '323', r: ['predlungna'] } },
    { id: 'bein', n: 'Bein', p: [-0.72, 0.35, 0.25], hl: -80, sv: 'blettur', d: 10, m: 'Bein geta þynnst', an: { h: 'Bein er alltaf í smíðum', x: 'Beinátfrumur brjóta niður gamalt bein og beinkímfrumur byggja nýtt.', b: '151' }, med: { h: 'Minna er byggt af nýju beini', x: 'Hætta á beinbroti eykst innan 3 til 6 mánaða á daglegri meðferð og minnkar aftur þegar lyfinu er hætt.', b: '151', r: ['sterabein', 'predheil'] } },
    { id: 'nyrnahettur', n: 'Nýrnahettur', p: [0.55, 2, 0.1], hl: 80, lif: ['nyrnahettur'], m: 'Eigið kortisól minnkar', an: { h: 'Tvær litlar húfur á nýrunum', x: 'Miðlag nýrnahettubarkar býr til kortisól þegar ACTH kemur frá heiladingli.', b: '323' }, med: { h: 'Kirtillinn fer í hvíld', x: 'Hann getur verið lengi að vakna aftur. Því er skammturinn oft minnkaður í þrepum eftir langa meðferð.', b: '323', r: ['predhradi'] } },
  ],
  auka: [
    { id: 'svefn', n: 'Svefnleysi', p: HOFUD, ley: 10, lyf: 26, heiti: 'Prednisón', hopur: BAK, rh: ['predbak'], h: 'Lyfið líkir eftir álagshormóni', x: 'Kortisól á þátt í viðbragði líkamans við álagi. Lyfið líkir eftir því og margir eiga þá erfiðara með svefn.', b: '327', r: ['predbak'] },
    { id: 'lyst', n: 'Meiri matarlyst', p: MAGI, ley: 10, lyf: 22, heiti: 'Prednisón', hopur: BAK, rh: ['predbak'], h: 'Tvöfalt algengari en á lyfleysu', x: 'Rannsóknin sýnir að lystin eykst en skýrir ekki hvernig.', r: ['predbak'] },
    { id: 'spenna', n: 'Taugaspenna', p: HOFUD, ley: 8, lyf: 18, heiti: 'Prednisón', hopur: BAK, rh: ['predbak'], h: 'Lyfið nær líka til heilans', x: 'Flestar frumur eru með viðtaka fyrir kortisól, líka taugafrumur. Sumir verða órólegir eða pirraðir.', r: ['predbak', 'gcfrumur'] },
    { id: 'sykur', n: 'Hár blóðsykur', p: [-0.6, 2.5, 0.8], ley: 11, lyf: 19, heiti: 'Prednisón', hopur: '785 manns á sjúkrahúsi með lungnabólgu, í 7 daga. Talið er fólk sem þurfti insúlín.', rh: ['predlungna'], kort: 'sykur' },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 15, lyf: 18, heiti: 'Prednisón', hopur: BAK, rh: ['predbak'], h: 'Lítill munur', x: 'Höfuðverkur var líka algengur hjá þeim sem fengu gervilyf.', r: ['predbak'] },
    { id: 'andlit', n: 'Kringlótt andlit', p: [0.1, 6.5, 0.8], tala: 'Eftir langa notkun', h: 'Eins og í Cushing-heilkenni', x: 'Þegar of mikið er af kortisóli eða skyldu lyfi færist fita til. Andlitið verður kringlótt og fita safnast á maga og bak, en handleggir og fætur grennast.', b: '330' },
    { id: 'bein', n: 'Beinbrot', kort: 'bein', alv: true, tala: 'Um 51 af 10.000', h: 'Hættan fylgir skammtinum', x: 'Eftir stutta meðferð brotnuðu 51 af hverjum 10.000 innan 90 daga en 39 af 10.000 hjá þeim sem fengu ekki stera. Við daglega notkun í marga mánuði þynnast beinin.', b: '151', r: ['sterastutt', 'sterabein'] },
    { id: 'syking', n: 'Alvarleg sýking', kort: 'onaemi', alv: true, tala: 'Um 5 af 10.000', h: 'Sjaldgæft en algengara á sterum', x: 'Um 5 af hverjum 10.000 lögðust inn með blóðsýkingu innan 90 daga frá stuttri meðferð. Hjá öðrum voru það um 2 af 10.000. Rannsóknin sýnir tengsl, ekki örugga orsök.', r: ['sterastutt'] },
    { id: 'haett', n: 'Kortisólskortur', kort: 'nyrnahettur', alv: true, h: 'Þegar lyfinu er hætt snögglega', x: 'Þá geta nýrnahetturnar verið of seinar í gang. Fólk verður slappt, missir lystina og fær ógleði. Hættan er mest eftir stóra skammta og langa meðferð.', b: '330', r: ['predhradi'] },
  ],
  spurn: [
    { q: 'Hvar er viðtakinn sem prednisólón sest á?', o: ['Inni í frumunni', 'Utan á frumuhimnunni', 'Í blóðvökvanum', 'Í taugamótum'], x: 'Sterar eru fituleysanlegir og komast sjálfir gegnum himnuna.', b: '307, 308' },
    { q: 'Hvað gerist við ACTH þegar prednisólón er tekið lengi?', o: ['Það lækkar', 'Það hækkar', 'Það breytist ekki', 'Það breytist í kortisól'], x: 'Þetta er neikvæð afturvirkni. Heiladingullinn bregst við lyfinu eins og kortisóli.', b: '323' },
    { q: 'Af hverju getur blóðsykur hækkað á prednisólóni?', o: ['Lifrin býr til meiri glúkósa úr amínósýrum', 'Brisið hættir að starfa', 'Taflan er full af sykri', 'Nýrun losa sykur út í blóðið'], x: 'Kortisól og skyld lyf örva nýmyndun glúkósa í lifur.', b: '323' },
  ],
}
