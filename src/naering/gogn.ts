import { RISTILL, SMA } from './Kort'

/** Ráðlagður dagskammtur fyrir fullorðna 25 til 50 ára: konur, karlar, eining og hvort það er RDS eða nægjanleg neysla (AI). */
export type Skammtur = [string, string, string, 'RDS' | 'AI']
export interface Efni {
  id: string; n: string
  /** Hvað efnið gerir. */ x: string; b: string; r?: string[]
  /** Hvar það er tekið upp og geymt. */ hvar: string; hb: string; lif: string[]
  /** Hvað gerist ef það vantar. */ h: string; skortur: string; sb: string; sr?: string[]; bilar: string[]
  rds: Skammtur
}

export const VITAMIN: Efni[] = [
  { id: 'a', n: 'A-vítamín', x: 'Augað notar það í ljósnæmu litarefnin í sjónhimnunni. Þekjufrumur í húð og slímhúð þurfa það líka til að vaxa eðlilega.', b: 'Gu 852, 853',
    hvar: 'Það leysist í fitu og er tekið upp með henni í smáþörmunum. Lifrin geymir svo mikið að forðinn dugar í 5 til 10 mánuði.', hb: 'Gu 852; GG 878', lif: [...SMA, 'lifur'],
    h: 'Sjónin hverfur fyrst í rökkri', skortur: 'Fyrst kemur náttblinda. Síðan harðnar þekjan: húðin verður hreistruð, hornhimnan verður ógegnsæ og sýklar komast inn um skemmda slímhúð.', sb: 'Gu 853', bilar: ['augu'], rds: ['700', '800', 'µg', 'RDS'] },
  { id: 'd', n: 'D-vítamín', x: 'Það eykur upptöku kalks úr þörmunum, svo nóg kalk berist í beinin.', b: 'Gu 855',
    hvar: 'Húðin býr það til í sólarljósi. Lifrin og nýrun breyta því í virkt form, og lifrin geymir forða sem dugar í 2 til 4 mánuði.', hb: 'Gu 407, 852, 960', lif: ['lifur', 'nyru'],
    h: 'Beinin verða lin', skortur: 'Of lítið kalk berst í beinin. Í börnum verður beinkröm og beinin bogna, í fullorðnum beinmeyra. Falli kalkið í blóðinu fá vöðvar krampa.', sb: 'Ro 298, 299', bilar: ['beinmergur'], rds: ['15', '15', 'µg', 'RDS'] },
  { id: 'e', n: 'E-vítamín', x: 'Það ver ómettaða fitu í himnum frumna og frumulíffæra gegn oxun.', b: 'Gu 855',
    hvar: 'Það leysist í fitu og er tekið upp með henni í smáþörmunum.', hb: 'GG 878', lif: SMA,
    h: 'Skortur er sjaldgæfur', skortur: 'Skortur hefur sjaldan verið staðfestur í fólki. Í tilraunadýrum hrörna vöðvafrumur og nýrnapíplur og karldýrin verða ófrjó.', sb: 'Gu 855', bilar: ['nyru'], rds: ['10', '11', 'mg', 'AI'] },
  { id: 'k', n: 'K-vítamín', x: 'Lifrin þarf það til að gera storkuþætti II, VII, IX og X virka.', b: 'Gu 855',
    hvar: 'Bakteríur í ristlinum búa það til, og þess vegna er sjaldgæft að það vanti.', hb: 'Gu 855', lif: [...RISTILL, 'lifur'],
    h: 'Blóðið storknar seint', skortur: 'Storkuþættirnir verða óvirkir og blæðing stöðvast hægt. Þetta gerist helst þegar mikið af sýklalyfjum drepur bakteríurnar í ristlinum.', sb: 'Gu 855', bilar: ['lifur'], rds: ['65', '75', 'µg', 'AI'] },
  { id: 'c', n: 'C-vítamín', x: 'Það virkjar ensím sem þarf til að búa til sterka kollagenþræði í húð, brjóski, beinum og tönnum.', b: 'Gu 855',
    hvar: 'Það leysist í vatni og er tekið upp í smáþörmunum. Líkaminn geymir lítið af því.', hb: 'Gu 793, 852, 853', lif: SMA,
    h: 'Sár hætta að gróa', skortur: 'Eftir 20 til 30 vikur kemur skyrbjúgur. Sár gróa ekki, veikir æðaveggir rofna svo blæðir undir húð, tannholdið skemmist og tennur losna.', sb: 'Gu 855', bilar: ['tennur'], rds: ['95', '110', 'mg', 'RDS'] },
  { id: 'b1', n: 'B1 (þíamín)', x: 'Frumurnar þurfa það til að vinna orku úr kolvetnum. Taugakerfið lifir nær eingöngu á kolvetnum og finnur því fyrst fyrir skorti.', b: 'Gu 853',
    hvar: 'Það leysist í vatni og birgðirnar eru litlar. Einkenni geta komið fram á fáum dögum.', hb: 'Gu 793, 852, 853', lif: SMA,
    h: 'Taugar og hjarta gefa eftir', skortur: 'Skorturinn heitir taugakröm (beriberi). Mýlið í taugunum skemmist og verkir leiða eftir þeim, hjartavöðvinn veikist og meltingin hægir á sér.', sb: 'Gu 853', bilar: ['heili', 'maena', 'hjarta'], rds: ['0,1', '0,1', 'mg á hvert MJ orku', 'RDS'] },
  { id: 'b2', n: 'B2 (ríbóflavín)', x: 'Það verður að FAD og FMN, sem bera vetni í orkuvinnslu hvatberanna.', b: 'Gu 854',
    hvar: 'Það leysist í vatni og er tekið upp í smáþörmunum.', hb: 'Gu 793, 852', lif: SMA,
    h: 'Vægur skortur er algengur', skortur: 'Hann veldur sprungum í munnvikum, sviða í húð og augum, höfuðverk og meltingartruflunum. Hann fylgir oft skorti á öðrum B-vítamínum.', sb: 'Gu 854', bilar: ['tunga', 'augu'], rds: ['1,6', '1,6', 'mg', 'RDS'] },
  { id: 'b3', n: 'B3 (níasín)', x: 'Það verður að NAD og NADP, sem taka við vetni þegar orka er unnin úr fæðunni.', b: 'Gu 853, 854',
    hvar: 'Það leysist í vatni og er tekið upp í smáþörmunum. Líkaminn getur búið til lítið af því úr amínósýrunni tryptófani.', hb: 'Gu 854', lif: SMA,
    h: 'Húð, melting og heili bila', skortur: 'Mikill skortur heitir pellagra. Húð sem verður fyrir sól eða núningi springur, slímhúð munns og þarma bólgnar og heilabilun getur fylgt.', sb: 'Gu 854', bilar: ['heili', ...SMA], rds: ['1,6', '1,6', 'NE á hvert MJ orku', 'RDS'] },
  { id: 'b6', n: 'B6 (pýridoxín)', x: 'Það hjálpar ensímum að flytja amínóhópa milli efna og búa þannig til amínósýrur.', b: 'Gu 854',
    hvar: 'Það leysist í vatni og er tekið upp í smáþörmunum.', hb: 'Gu 793, 852', lif: SMA,
    h: 'Skortur er sjaldgæfur', skortur: 'Í börnum hefur skortur valdið krömpum, húðbólgu, ógleði og uppköstum.', sb: 'Gu 855', bilar: ['heili'], rds: ['1,6', '1,8', 'mg', 'RDS'] },
  { id: 'folat', n: 'Fólat', x: 'Það þarf til að búa til byggingareiningar DNA. Frumur sem skipta sér hratt, eins og í beinmergnum, finna fyrst fyrir skorti.', b: 'Gu 417, 854',
    hvar: 'Það leysist í vatni og er tekið upp í smáþörmunum.', hb: 'Gu 793, 852', lif: SMA,
    h: 'Rauðu blóðkornin þroskast ekki', skortur: 'Kjarninn nær ekki að skipta sér og frumurnar verða stórar og óþroskaðar. Það veldur blóðleysi.', sb: 'Gu 417, 854', bilar: ['beinmergur'], rds: ['330', '330', 'µg', 'RDS'] },
  { id: 'b12', n: 'B12-vítamín', x: 'Það þarf, eins og fólat, til að búa til DNA. Það heldur líka við mýlinu á stórum taugaþráðum í mænunni.', b: 'Gu 854',
    hvar: 'Frumur í maganum losa innri þátt sem B12 binst. Saman eru þau tekin upp í dausgörninni. Lifrin geymir forða sem dugar í ár eða lengur.', hb: 'Gu 778, 853, 854', lif: ['magi', 'dausgorn', 'lifur'],
    h: 'Blóðleysi og dofi', skortur: 'Oftast vantar ekki B12 í matinn heldur innri þáttinn úr maganum. Þá kemur blóðkornafár: blóðleysi, og mýlið í mænunni skemmist svo tilfinning tapast.', sb: 'Gu 854', bilar: ['beinmergur', 'maena'], rds: ['4', '4', 'µg', 'AI'] },
  { id: 'panto', n: 'Pantóþensýra', x: 'Hún verður hluti af kóensími A, sem þarf bæði til að brjóta niður kolvetni og fitusýrur.', b: 'Gu 855',
    hvar: 'Hún leysist í vatni og er tekin upp í smáþörmunum. Hún er í nær öllum mat.', hb: 'Gu 793, 852, 855', lif: SMA,
    h: 'Skortur hefur ekki verið sannaður í fólki', skortur: 'Hún er í svo mörgum fæðutegundum að skortur hefur ekki sést í fólki. Í tilraunadýrum hægir á vexti, feldurinn gránar og fita safnast í lifrina.', sb: 'Gu 855', bilar: ['lifur'], rds: ['5', '5', 'mg', 'AI'] },
  { id: 'biotin', n: 'Bíótín', x: 'Það er hjálparefni fimm ensíma sem bæta karboxýlhópi á efni í efnaskiptum fitusýra, glúkósa og amínósýra.', b: 'Al 112', r: ['sakurai21'],
    hvar: 'Það leysist í vatni og er tekið upp í smáþörmunum.', hb: 'Gu 793, 852', lif: SMA,
    h: 'Húðin og hárið gefa eftir', skortur: 'Skortur veldur exemlíkri húðbólgu og hárlosi. Hann er sjaldgæfur nema hjá fólki með arfgenga galla í efnaskiptum bíótíns.', sb: '', sr: ['sakurai21', 'trueb16'], bilar: ['heili'], rds: ['40', '40', 'µg', 'AI'] },
]

export const STEINEFNI: Efni[] = [
  { id: 'kalk', n: 'Kalk', x: 'Um 99% kalksins eru í beinunum. Kalkið í blóðinu stýrir taugum, vöðvum og hjarta.', b: 'Gu 367, 856',
    hvar: 'Það er tekið upp með virkum flutningi, mest í skeifugörninni. D-vítamín og kalkkirtlahormón ráða því hve mikið.', hb: 'Gu 796', lif: ['skeifugorn', 'kalkkirtlar'],
    h: 'Taugarnar fara að skjóta', skortur: 'Lækki kalkið í blóðinu senda taugaþræðir boð af sjálfu sér og vöðvar krampast. Vanti kalk lengi tekur líkaminn það úr beinunum til að halda blóðinu réttu.', sb: 'Gu 856; Ro 299', bilar: ['beinmergur', 'heili'], rds: ['950', '950', 'mg', 'RDS'] },
  { id: 'jarn', n: 'Járn', x: 'Tveir þriðju hlutar járnsins eru í blóðrauða, sem ber súrefni. Hvatberar allra frumna nota það líka til að vinna orku.', b: 'Gu 856',
    hvar: 'Það er tekið upp í smáþörmunum og geymt í lifur og beinmerg.', hb: 'Gu 418, 419', lif: [...SMA, 'lifur', 'beinmergur'],
    h: 'Rauðu blóðkornin verða föl', skortur: 'Of lítið verður til af blóðrauða og blóðkornin verða lítil og föl. Konur tapa járni með tíðablæðingum, um 1,3 mg á dag en karlar um 0,6 mg, og því er skammtur kvenna hærri.', sb: 'Gu 419; Ro 79', bilar: ['beinmergur'], rds: ['15', '9', 'mg', 'RDS'] },
  { id: 'jod', n: 'Joð', x: 'Skjaldkirtillinn notar það í hormónin T4 og T3, sem stilla efnaskiptahraða allra frumna. Allur líkaminn geymir aðeins um 14 mg.', b: 'Gu 856',
    hvar: 'Það er tekið upp úr meltingarveginum á svipaðan hátt og klóríð. Mest af því skilst út með nýrunum en skjaldkirtillinn tekur til sín um fimmtung.', hb: 'Gu 907', lif: [...SMA, 'skjaldkirtill'],
    h: 'Skjaldkirtillinn stækkar', skortur: 'Of lítið verður til af hormónunum. Heiladingullinn rekur á eftir kirtlinum, sem stækkar og verður struma.', sb: 'Gu 917', bilar: ['skjaldkirtill', 'heiladingull'], rds: ['150', '150', 'µg', 'AI'] },
  { id: 'magn', n: 'Magnesíum', x: 'Það er hvati fjölmargra ensíma inni í frumunum, einkum í niðurbroti kolvetna.', b: 'Gu 856',
    hvar: 'Það er tekið upp með virkum flutningi í smáþörmunum.', hb: 'Gu 796', lif: SMA,
    h: 'Taugar og hjarta verða óróleg', skortur: 'Lágt magnesíum í blóði gerir taugakerfið ertanlegra, víkkar æðar og getur valdið hjartsláttartruflunum.', sb: 'Gu 856', bilar: ['heili', 'hjarta'], rds: ['300', '350', 'mg', 'AI'] },
  { id: 'fosfor', n: 'Fosfór', x: 'Fosfat er helsta neikvæða jónin inni í frumunum og hluti af ATP. Beinin eru að miklu leyti kalsíumfosfat.', b: 'Gu 856',
    hvar: 'Það er tekið upp með virkum flutningi í smáþörmunum.', hb: 'Gu 796', lif: [...SMA, 'beinmergur'],
    h: 'Beinin harðna ekki', skortur: 'Sé fosfat of lágt í blóðinu steinefnast beinin illa. Það sést í beinkröm hjá börnum og beinmeyru hjá fullorðnum.', sb: 'Ro 299, 300', bilar: ['beinmergur'], rds: ['520', '520', 'mg', 'AI'] },
  { id: 'kalium', n: 'Kalíum', x: 'Yfir 98% af kalíum líkamans eru inni í frumunum. Það ræður miklu um himnuspennu tauga og vöðva.', b: 'Gu 361',
    hvar: 'Það er tekið upp í smáþörmunum og nýrun stilla magnið í blóðinu.', hb: 'Gu 361, 796', lif: [...SMA, 'nyru'],
    h: 'Vöðvar og hjarta truflast', skortur: 'Of lítið kalíum í blóði veldur vöðvakrömpum og hjartsláttartruflunum.', sb: 'GG 43', bilar: ['hjarta'], rds: ['3500', '3500', 'mg', 'AI'] },
  { id: 'sink', n: 'Sínk', x: 'Það er hluti af mörgum ensímum, til dæmis kolsýruanhýdrasa í rauðum blóðkornum og peptíðösum sem melta prótein.', b: 'Gu 856',
    hvar: 'Það er tekið upp í smáþörmunum. Önnur efni í fæðunni geta hindrað upptökuna.', hb: 'Ro 303', lif: SMA,
    h: 'Húð, sár og vöxtur', skortur: 'Útbrot koma í kringum augu, munn, nef og endaþarm. Sár gróa hægar, varnir veikjast, börn vaxa illa og nætursjón versnar.', sb: 'Ro 303', bilar: ['augu', 'beinmergur'], rds: ['9,7', '12,7', 'mg', 'RDS'] },
  { id: 'kopar', n: 'Kopar', x: 'Hann er hluti af ensímum, til dæmis í öndunarkeðju hvatberanna og ensími sem tengir saman kollagenþræði.', b: 'Ro 303',
    hvar: 'Nóg er af honum í venjulegum mat. Of mikið sínk getur hindrað upptöku hans.', hb: 'GG 1085; Go 1284', lif: SMA,
    h: 'Vöðvar, taugar og kollagen', skortur: 'Skortur er mjög sjaldgæfur. Hann veldur vöðvaslappleika, skemmdum í taugakerfinu og veikara kollageni.', sb: 'Ro 303; GG 1085', bilar: ['heili', 'maena'], rds: ['900', '900', 'µg', 'RDS'] },
  { id: 'selen', n: 'Selen', x: 'Það er hluti af glútaþíonperoxíðasa, ensími sem ver frumurnar gegn oxun ásamt E-vítamíni.', b: 'Ro 303; Go 1339',
    hvar: 'Magnið í matnum fer eftir því hve mikið selen er í jarðvegi og vatni.', hb: 'Ro 303', lif: SMA,
    h: 'Hjartavöðvinn veikist', skortur: 'Þar sem jarðvegur er snauður af seleni, til dæmis í hluta Kína, hefur skortur valdið sjúkdómi í hjartavöðvanum (Keshan disease). Skortur veldur líka vöðvakvilla.', sb: 'Go 1339; Ro 303', bilar: ['hjarta'], rds: ['75', '90', 'µg', 'AI'] },
  { id: 'fluor', n: 'Flúor', x: 'Það er ekki nauðsynlegt fyrir efnaskiptin, en lítið magn meðan tennurnar myndast ver þær gegn tannátu.', b: 'Gu 856',
    hvar: 'Það sest í glerunginn og hindrar ensím baktería sem valda tannátu.', hb: 'Gu 856, 857', lif: ['tennur'],
    h: 'Tannáta eykst', skortur: 'Of lítið flúor í vatni og mat eykur tannátu. Of mikið veldur hins vegar flekkóttum tönnum og síðar stækkuðum beinum.', sb: 'Ro 303; Gu 857', bilar: ['tennur'], rds: ['3,2', '3,7', 'mg', 'AI'] },
]
