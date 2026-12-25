import type { Glosublad, Punktur } from './glosublod'
import type { Ord, Par, Tala } from './gogn'

/** Námsglósur og orðasafn stoðkerfisins. Sér skrá svo hún rekist ekki á hina kaflana. */
const p = (b: string, x: string, r?: string[]): Punktur => ({ x, b: b || undefined, r })
export const GLOSUR_STOD: Glosublad[] = [
  { k: 'stod-beinvefur', kj: 'Bein er lifandi efni úr tveimur hlutum: kollagen tekur við togi og kalksölt taka við þrýstingi.', p: [
    p('Gu 957, 958; Al 688', '**Kollagen** gerir beinið seigt og **kalksölt** gera það hart. Án kollagens brotnar það, án kalksalta bognar það.'),
    p('114; Gu 960', 'Þétt bein er úr súlum sem heita **beinþættir** (osteon). Í miðju hverrar er gangur með **æðum** og taug.'),
    p('114', 'Um **80%** beinagrindarinnar eru þétt bein og **20%** frauðbein.'),
    p('Gu 958, 959', '**Beinmyndunarfrumur** byggja og **beinbrjótar** éta. **Beinfrumur** lokuðust inni og halda beininu við.'),
    p('Gu 960', 'Bein þykknar þar sem **álagið** er mest og þynnist án þess, til dæmis í gifsi.'),
    p('Gr 13', '**Beinhimnan** er full af taugum og æðum. Bein án beinhimnu deyr.'),
    p('112; Gr 13, 586', 'Bein eru **löng**, **stutt**, **flöt** eða **óregluleg**. **Sesambein** verða til í sinum og hnéskelin er stærst þeirra.'),
  ], ru: p('114; Gu 959', '**Osteoblast** byggir bein (b fyrir „build“). **Osteoclast** brýtur það niður. **Osteocyte** er fullorðna fruman sem situr í beininu.') },
  { k: 'stod-beinvoxtur', kj: 'Löng bein lengjast bara í vaxtarplötunum. Þegar þær lokast er vextinum lokið.', p: [
    p('118; Gr 13', 'Löng bein byrja sem mót úr **glærbrjóski** sem breytist í bein. Flöt bein höfuðkúpunnar myndast beint í **himnu**.'),
    p('Gu 900', 'Í **vaxtarplötunni** bætist brjósk við beinendamegin og verður að beini skaftmegin.'),
    p('Gu 994, 1027', '**Estrógen** lokar plötunum hraðar en testósterón. Þess vegna hætta stelpur fyrr að vaxa.'),
    p('Gr 842', '**Höfuðmótin** leyfa höfðinu að laga sig að fæðingarveginum og heilanum að stækka.'),
    p('Gu 414', '**Rauður** mergur býr til blóðkorn. Í löngum beinum breytist hann að mestu í **gulan** merg með aldrinum.'),
    p('Gu 959, 963, 965', '**PTH** sækir kalk í beinin með því að láta beinmyndunarfrumur gefa frá sér **RANKL**, sem fjölgar beinbrjótum.'),
    p('Ro 772, 773', 'Brot grær í fjórum skrefum: **blóðkökkur**, **mjúkur hnúður**, **harður hnúður** og loks **endurmótun**.'),
  ], ru: p('Gu 900; 112', 'Bein **lengist** í vaxtarplötunni en **gildnar** utan frá, undir beinhimnunni. Fullorðin bein geta enn gildnað en ekki lengst.') },
  { k: 'stod-beinagrind', kj: 'Ásinn ber og ver. Útlimirnir hreyfa.', p: [
    p('123; Gr 12', 'Í fullorðnum eru **206** bein: **80** í ásnum og **126** í útlimum og grindunum sem festa þá.'),
    p('132; Gr 54', 'Fóstrið er með eina sveigju. **Hálssveigjan** kemur þegar barnið heldur höfði og **lendasveigjan** þegar það situr og gengur.'),
    p('152; Gr 75, 76', '**Scoliosis** er sveigja til hliðar, **kyphosis** er of mikil brjóstsveigja og **lordosis** of mikil lendasveigja.'),
    p('Gr 162', 'Efri rifin lyfta bringubeininu **fram** eins og dæluhald. Neðri rifin lyftast **út til hliðar** eins og hald á fötu.'),
    p('Gr 976', 'Kjálkaliðurinn er **löm** að neðan og **rennur** fram að ofan. **Hliðlægi vængvöðvinn** togar hann fram.'),
    p('Gr 448', 'Grind kvenna er með **hringlaga** op og víðan skamboga (80–85°). Grind karla er með **hjartalaga** op og þröngan boga (50–60°).'),
    p('148; Gr 648, 649', 'Fótboginn virkar eins og **fjöður**. **Iljarfellið** strekkist á milli hæls og táa og heldur honum uppi.'),
  ], ru: p('Gr 144', '**Skammrif** festast við brjóskið fyrir ofan sig. **Lausarif** festast ekki við neitt að framan.') },
  { k: 'stod-lidir', kj: 'Það sem er á milli beinanna ræður hve mikið þau hreyfast.', p: [
    p('157; Gr 18, 21', '**Trefjaliður** er nær fastur, **brjóskliður** gefur aðeins eftir og **liðvökvaliður** hreyfist frjálst.'),
    p('Al 693, 694', 'Í brjóski draga **próteóglýkön** að sér vatn sem ber þungann. **Kollagen** heldur á móti.'),
    p('88, 160', 'Brjósk er **æðalaust**. Næringin kemur úr **liðvökvanum** og dælist inn þegar liðurinn hreyfist.'),
    p('Gr 20; 164, 165', 'Sex gerðir: **hjöruliður**, **snúningsliður**, **renniliður**, **eggliður**, **söðulliður** og **kúluliður**.'),
    p('Gr 20', '**Fráfærsla** (abduction) fer frá miðlínu og **aðfærsla** (adduction) að henni.'),
    p('164; Gr 754', 'Þegar lófinn snýr aftur (**pronation**) vefst **geislabeinið** yfir ölnina.'),
    p('Gr 18, 801', '**Hringbönd** halda sininni við fingurbeinin. **Sinaslíður** og **slímbelgir** minnka núning.'),
  ], ru: p('Gr 18; 80', '**Liðband** tengir bein við bein. **Sin** tengir vöðva við bein.') },
  { k: 'stod-alag', kj: 'Liður sem hreyfist mikið er óstöðugur. Stöðugleikinn kemur þá úr vöðvum og böndum.', p: [
    p('Gr 558, 707, 712', '**Öxlin** er með grunna skál og fer oftast **fram og niður** úr lið. **Mjöðmin** er með djúpa skál og er stöðug.'),
    p('Gr 612, 614', '**Fremra krossbandið** hindrar að sköflungurinn renni **fram**. Það **aftara** hindrar að hann renni **aftur**.'),
    p('Gr 607, 613', 'Högg utan á hnéð skaðar oft þrennt í einu: **innra hliðarband**, **fremra krossband** og **innri liðþófa**.'),
    p('Gr 78, 79', 'Í hryggþófa er mjúkur **hlaupkjarni** inni í **trefjahring**. Í brjósklosi fer kjarninn oftast **aftur og út til hliðar**, þar sem taugarótin er.'),
    p('Ro 782, 783', '**Slitgigt** byrjar í **brjóskinu**. Beinið myndar nabba og bólgan er lítil.'),
    p('Ro 784, 785, 786', '**Iktsýki** er sjálfsofnæmi í **liðhimnunni**. Hún myndar **pannus** sem eyðir brjóski og beini.'),
    p('Ro 786, 787, 788', '**Þvagsýrugigt** kemur í köstum þegar átfrumur gleypa **kristalla**. Fyrsta kastið er oft í grunnlið **stóru táar**.'),
  ], ru: p('Ro 783, 785', 'Slitgigt leggst á **ystu** fingurliðina og þumalrót. Iktsýki leggst á **hnúa og miðliði**, eins á báðum höndum.') },
  { k: 'stod-samdrattur', kj: 'Þræðirnir styttast aldrei. Þeir renna hvor inn á milli annars.', p: [
    p('Gu 71', 'Vöðvi, **knippi**, **þráður** (ein fruma), **trefill** og loks **sarkómer**, frá einni **Z-línu** til þeirrar næstu.'),
    p('Gu 83, 84', 'Taugaboð opnar **Ca²⁺-göng** í taugaendanum. **Asetýlkólín** losnar og opnar göng fyrir **Na⁺** í vöðvanum.'),
    p('Gu 87, 88', 'Boðið fer niður **T-píplur** og **frymisnetið** losar Ca²⁺.'),
    p('Gu 75, 76', 'Ca²⁺ binst **trópóníni**. Þá færist **trópómýósín** frá og mýósínhausarnir ná í aktín.'),
    p('Gu 76, 82; Al 595', 'Hausinn **togar** þegar fosfat og ADP losna. Hann **sleppir** þegar nýtt **ATP** binst. Án ATP kemur dauðastirðnun.'),
    p('Gu 85, 86', '**Bótúlíneitur** stöðvar losun asetýlkólíns. **Kúrare** sest í viðtakana. Mótefni eyða þeim í **vöðvaslensfári**.'),
    p('Gu 80', 'Þegar boðin koma þétt renna kippirnir saman í sléttan samdrátt (**tetanus**).'),
  ], ru: p('Gu 71, 74; 176', 'Við samdrátt styttast **I-bandið** og **H-svæðið**. **A-bandið** er alltaf jafn langt.') },
  { k: 'stod-kraftur', kj: 'Þú stýrir krafti með því að kveikja á fleiri hreyfieiningum og senda þeim þéttari boð.', p: [
    p('190; Gu 81', 'Vöðvar geta bara **togað**. Þess vegna vinna þeir í pörum, eins og **tvíhöfði** og **þríhöfði**.'),
    p('Gu 81; Gr 731', 'Sinin festist nálægt olnboganum en lóðið er úti í hendi. Vöðvinn togar því **margfalt** fastar en lóðið vegur.'),
    p('Gu 78, 79', 'Því **þyngra** sem lóðið er, því **hægar** styttist vöðvinn. Í kyrrstöðu heitir það **ísómetrískur** samdráttur.'),
    p('Gu 80', '**Hreyfieining** er ein taugafruma og allir þræðirnir sem hún stjórnar. **Litlu** einingarnar fara fyrst af stað.', ['henneman65']),
    p('Gu 657, 658', '**Vöðvaspóla** mælir **lengd** og hraða. Snöggur kippur kveikir á teygjuviðbragði án þess að heilinn komi að.'),
    p('Gu 657, 661', '**Golgi-nemi** í sininni mælir **spennu** og hemur vöðvann þegar hún er mikil.'),
    p('Gu 102, 103', 'Hjartavöðvi getur ekki fests í stöðugum samdrætti því **boðspennan** varir næstum jafn lengi og slagið.'),
  ], ru: p('Gu 75, 93', 'Í beinagrindarvöðva binst Ca²⁺ **trópóníni**. Í sléttum vöðva binst það **kalmódúlíni**.') },
  { k: 'stod-orka', kj: 'Vöðvinn á bara ATP í nokkrar sekúndur og þarf alltaf að búa til meira.', p: [
    p('Gu 1032, 1033', 'Þrjár leiðir: **kreatínfosfat** (8 til 10 sekúndur), **sykur án súrefnis** (rúm mínúta) og **hvatberar** með súrefni (klukkutímar).'),
    p('Gu 1033', 'Hraði leiðanna er um **4 : 2,5 : 1**. Sú hraðasta endist styst.'),
    p('Gu 1036', '**Hægir** þræðir eru rauðir, fullir af hvatberum og **mýóglóbíni**. **Hraðir** þræðir eru sverari og þreytast fljótt.'),
    p('Gu 1032', 'Úthald í löngu hlaupi ræðst mest af **glýkógeni** í vöðvunum.'),
    p('Gu 81, 82', 'Vöðvi stækkar af því að þræðirnir **gildna** (hypertrophy). Þeim **fjölgar** sjaldan.'),
    p('Gu 82', 'Ónotaður vöðvi merkir prótein með **úbíkvitíni** og tætir þau í **próteasómum**.'),
    p('Gu 82', 'Vöðvi án taugar getur náð sér að fullu ef taugin vex aftur innan um **þriggja mánaða**, en ekki eftir **1 til 2 ár**.'),
  ], ru: p('Gu 1034', 'Kennslubókin kennir **mjólkursýru** um þreytuna. Nýrri rannsóknir benda frekar á **fosfat** sem safnast upp.', ['allen08', 'westerblad02']) },
  { k: 'stod-sjukdomar', kj: 'Spurðu fyrst hvað bilaði: magn beinsins, kalkið, kollagenið, liðurinn, himnan eða boðið.', p: [
    p('Ro 768, 769', '**Beinþynning**: beinið er rétt kalkað en of **lítið** af því. Estrógenskortur eftir tíðahvörf flýtir fyrir.'),
    p('Ro 299, 300, 301', '**Beinkröm** (börn) og **beinmeyra** (fullorðnir): nóg af beingrunni en hann **kalkast** ekki því D-vítamín vantar.'),
    p('Ro 767', '**Osteogenesis imperfecta**: gallað **kollagen af gerð I**. Beinin eru stökk og augnhvítan getur verið blá.'),
    p('Ro 802, 803', '**Duchenne**: ekkert **dystrófín**, svo himnan rifnar og **kreatínkínasi** lekur í blóðið. **Becker** er vægari.', ['petrof93']),
    p('Ro 802, 803', 'Genið er á **X-litningi** og því veikjast nær eingöngu **drengir**.'),
    p('Ro 800, 801; Gu 86', '**Vöðvaslensfár**: mótefni eyða **asetýlkólínviðtökum**. Krafturinn **dvínar** við notkun og augnlokin síga.'),
    p('Ro 801', '**Lambert-Eaton**: mótefni á **kalsíumgöng** í taugaendanum. Krafturinn **eykst** við notkun. Fylgir oft lungnakrabbameini.'),
  ], ru: p('Ro 299, 768', 'Í **beinþynningu** er beinið rétt kalkað en of lítið. Í **beinkröm** og **beinmeyru** er nóg af grunni en hann er mjúkur.') },
]

const o = (b: string, i: string, e: string, x: string, k: string): Ord => ({ b, i, e, x, k: `stod-${k}` })
export const ORD_STOD: Ord[] = [
  o('114; Gu 960', 'Beinþáttur', 'osteon', 'Súla úr þéttu beini með æð í miðjunni og beinhringi utan um.', 'beinvefur'),
  o('Gu 958, 959; Al 705', 'Beinmyndunarfruma', 'osteoblast', 'Fruma sem leggur niður nýtt bein.', 'beinvefur'),
  o('Gu 959; Al 705', 'Beinbrjótur', 'osteoclast', 'Stór fruma sem leysir upp gamalt bein. Heitir líka beinátfruma.', 'beinvefur'),
  o('114; Gu 958', 'Beinfruma', 'osteocyte', 'Fullþroska fruma sem lokaðist inni í beininu og heldur því við.', 'beinvefur'),
  o('Gr 13', 'Beinhimna', 'periosteum', 'Seig himna utan um bein með æðum og mörgum taugum.', 'beinvefur'),
  o('114; Gr 13', 'Frauðbein', 'spongy bone', 'Innri hluti beina, net af mjóum bjálkum með merg á milli.', 'beinvefur'),
  o('114', 'Þétt bein', 'compact bone', 'Hart ytra lag beina, um 80% af beinagrindinni.', 'beinvefur'),
  o('Gr 21; Gu 900', 'Vaxtarplata', 'epiphyseal plate', 'Brjósksneið við beinenda þar sem löng bein lengjast.', 'beinvoxtur'),
  o('Gr 842', 'Höfuðmót', 'fontanelle', 'Himnuklætt bil á milli höfuðbeina í ungbarni.', 'beinvoxtur'),
  o('Gr 842; 157', 'Saumur', 'suture', 'Hreyfingarlaus samskeyti á milli beina í höfuðkúpu.', 'beinvoxtur'),
  o('Ro 772, 773', 'Beinhnúður', 'callus', 'Vefur sem brúar beinbrot, fyrst mjúkur og svo harður.', 'beinvoxtur'),
  o('Gr 57, 68', 'Liðbolur', 'vertebral body', 'Framhluti hryggjarliðar sem ber þungann.', 'beinagrind'),
  o('Gr 75', 'Hryggskekkja', 'scoliosis', 'Hryggurinn sveigist til hliðar og liðirnir snúast um leið.', 'beinagrind'),
  o('152; Gr 76', 'Herðakistill', 'kyphosis', 'Of mikil sveigja aftur í brjósthrygg.', 'beinagrind'),
  o('152; Gr 76', 'Fetta', 'lordosis', 'Of mikil sveigja fram í lendahrygg.', 'beinagrind'),
  o('Gr 551, 558', 'Mjaðmarskál', 'acetabulum', 'Djúpa skálin í mjaðmarbeininu sem lærleggshöfuðið situr í.', 'beinagrind'),
  o('Gr 649', 'Iljarfell', 'plantar aponeurosis', 'Sterk himna undir ilinni sem heldur fótboganum uppi.', 'beinagrind'),
  o('Gr 690', 'Geislabein', 'radius', 'Beinið í framhandleggnum þumals megin.', 'beinagrind'),
  o('Gr 690, 752', 'Öln', 'ulna', 'Beinið í framhandleggnum litla fingurs megin.', 'beinagrind'),
  o('Gr 539', 'Sköflungur', 'tibia', 'Stóra beinið í fótleggnum sem ber þungann.', 'beinagrind'),
  o('Gr 539, 588', 'Dálkur', 'fibula', 'Mjóa beinið utanvert í fótleggnum. Það myndar ytri hlið ökklans.', 'beinagrind'),
  o('Gr 18; 80', 'Liðband', 'ligament', 'Sterkt band sem tengir bein við bein.', 'lidir'),
  o('Gu 71; 175', 'Sin', 'tendon', 'Strengur sem festir vöðva við bein.', 'lidir'),
  o('Gr 18; 160', 'Liðhimna', 'synovial membrane', 'Himna innan á lið sem býr til liðvökva.', 'lidir'),
  o('Gr 18; 161', 'Slímbelgur', 'bursa', 'Lítill vökvapúði sem minnkar núning milli sinar og beins.', 'lidir'),
  o('Al 693, 694', 'Próteóglýkan', 'proteoglycan', 'Risasameind með sykurkeðjum sem draga vatn inn í brjósk.', 'lidir'),
  o('Gr 78', 'Hryggþófi', 'intervertebral disc', 'Púði á milli hryggjarliða með mjúkum kjarna og sterkum hring.', 'alag'),
  o('Gr 78, 79', 'Brjósklos', 'disc herniation', 'Kjarni hryggþófans þrýstist út um rifu og getur klemmt taugarót.', 'alag'),
  o('Gr 612, 614', 'Fremra krossband', 'anterior cruciate ligament (ACL)', 'Band í hnénu sem hindrar að sköflungurinn renni fram.', 'alag'),
  o('Gr 607', 'Liðþófi', 'meniscus', 'C-laga brjóskpúði í hnénu.', 'alag'),
  o('Gr 707, 709', 'Axlarhólkur', 'rotator cuff', 'Fjórir vöðvar sem halda upphandleggnum í axlarskálinni.', 'alag'),
  o('Ro 782, 783', 'Slitgigt', 'osteoarthritis', 'Brjóskið í liðnum eyðist og beinið myndar nabba.', 'alag'),
  o('Ro 784, 785', 'Iktsýki', 'rheumatoid arthritis', 'Ónæmiskerfið ræðst á liðhimnuna og bólgan eyðir brjóski og beini.', 'alag'),
  o('Ro 786, 787', 'Þvagsýrugigt', 'gout', 'Þvagsýrukristallar í lið kalla fram bólguköst.', 'alag'),
  o('Gu 71', 'Vöðvatrefill', 'myofibril', 'Langur strengur inni í vöðvafrumu, röð af sarkómerum.', 'samdrattur'),
  o('Gu 71', 'Sarkómer', 'sarcomere', 'Minnsta eining vöðvans sem getur styst, á milli tveggja Z-lína.', 'samdrattur'),
  o('Gu 75, 76', 'Trópónín', 'troponin', 'Prótein á aktínþræði sem bindur Ca²⁺ og hleypir samdrætti af stað.', 'samdrattur'),
  o('178; Gu 83', 'Taugavöðvamót', 'neuromuscular junction', 'Staðurinn þar sem taug skilar boði til vöðvaþráðar.', 'samdrattur'),
  o('Gu 87, 88', 'T-pípla', 'transverse tubule', 'Örmjó göng sem bera rafboð djúpt inn í vöðvafrumu.', 'samdrattur'),
  o('Gu 80', 'Hreyfieining', 'motor unit', 'Ein taugafruma og allir vöðvaþræðirnir sem hún stjórnar.', 'kraftur'),
  o('Gu 657', 'Vöðvaspóla', 'muscle spindle', 'Nemi inni í vöðva sem mælir lengd og hve hratt hún breytist.', 'kraftur'),
  o('Gu 657, 661', 'Golgi-sinanemi', 'Golgi tendon organ', 'Nemi í sin sem mælir spennu.', 'kraftur'),
  o('Gu 79', 'Kyrrstöðusamdráttur', 'isometric contraction', 'Vöðvinn spennist án þess að styttast.', 'kraftur'),
  o('Gu 1032, 1033', 'Kreatínfosfat', 'phosphocreatine', 'Skyndiforði sem endurnýjar ATP í vöðva á augabragði.', 'orka'),
  o('Gu 79', 'Mýóglóbín', 'myoglobin', 'Rautt prótein í vöðvum sem geymir súrefni.', 'orka'),
  o('Gu 81, 82', 'Vöðvastækkun', 'hypertrophy', 'Vöðvaþræðirnir gildna og fá fleiri trefla.', 'orka'),
  o('Gu 82', 'Vöðvarýrnun', 'atrophy', 'Vöðvinn minnkar því hann brýtur niður meira prótein en hann býr til.', 'orka'),
  o('Ro 768', 'Beinþynning', 'osteoporosis', 'Of lítið bein, en það sem eftir er er rétt kalkað.', 'sjukdomar'),
  o('Ro 299, 301', 'Beinkröm', 'rickets', 'Bein barna kalkast illa vegna skorts á D-vítamíni og bogna.', 'sjukdomar'),
  o('Ro 299, 301', 'Beinmeyra', 'osteomalacia', 'Sami vandi og í beinkröm, en hjá fullorðnum. Beinið er mjúkt og veikt.', 'sjukdomar'),
  o('Ro 802', 'Dystrófín', 'dystrophin', 'Prótein sem tengir þræði vöðvafrumu við himnuna. Það vantar í Duchenne.', 'sjukdomar'),
  o('Ro 800, 801', 'Vöðvaslensfár', 'myasthenia gravis', 'Mótefni eyða asetýlkólínviðtökum svo krafturinn dvínar við notkun.', 'sjukdomar'),
]

/* ---------- Samanburður ---------- */
export type ParIdStod = 'bein' | 'beinfrumur' | 'grind' | 'oxlmjodm' | 'gigt' | 'thraedir' | 'nemar'
export const POR_STOD: Par[] = [
  { id: 'bein', n: 'Bein', a: 'Þétt bein', b: 'Frauðbein', ath: 'Þétt bein er sterkt. Frauðbein er létt og geymir merg.', bls: '114; Gu 960; Gr 13', r: [
    ['Bygging', 'Súlur sem heita beinþættir', 'Net af mjóum bjálkum'], ['Í holunum', 'Æðar og taugar', 'Mergur'], ['Hvar', 'Yst í beinum og í skafti langra beina', 'Inni í beinum og í beinendum'], ['Hlutfall', 'Um 80% beinagrindarinnar', 'Um 20% beinagrindarinnar']] },
  { id: 'beinfrumur', n: 'Beinfrumur', a: 'Beinmyndunarfruma', b: 'Beinbrjótur', ath: 'Önnur byggir og hin brýtur. Oftast eru þær í jafnvægi.', bls: '114; Gu 959, 960, 964, 965', r: [
    ['Vinnan', 'Leggur niður nýtt bein', 'Leysir upp gamalt bein'], ['Kjarnar', 'Einn', 'Allt að 50'], ['Uppruni', 'Stofnfrumur í beinhimnu og beini', 'Skyld einkirningum úr merg'], ['Aðferð', 'Losar kollagen sem kalkast', 'Losar sýru og ensím'], ['Tími á hverjum stað', 'Nokkrir mánuðir', 'Um þrjár vikur'], ['PTH', 'Hefur viðtaka fyrir það', 'Fær boðin frá hinni frumunni']] },
  { id: 'grind', n: 'Mjaðmagrind', a: 'Grind kvenna', b: 'Grind karla', ath: 'Þetta er munurinn að meðaltali. Víðari grind gefur höfði barns pláss.', bls: 'Gr 448', r: [
    ['Efra opið', 'Hringlaga', 'Hjartalaga'], ['Skambogi', '80 til 85 gráður', '50 til 60 gráður'], ['Efri brún spjaldbeins', 'Skagar lítið inn', 'Skagar meira inn'], ['Setbeinsnibbur', 'Skaga minna inn í grindina', 'Skaga lengra inn í grindina']] },
  { id: 'oxlmjodm', n: 'Öxl og mjöðm', a: 'Öxl', b: 'Mjöðm', ath: 'Báðar eru kúluliðir. Dýpt skálarinnar ræður hvort liðurinn er lipur eða traustur.', bls: 'Gr 558–560, 707, 712', r: [
    ['Skálin', 'Lítil og grunn', 'Djúp og umlykur kúluna að mestu'], ['Gerð fyrir', 'Mikla hreyfingu', 'Að bera þunga'], ['Það sem heldur', 'Aðallega vöðvar axlarhólksins', 'Skálin og þrjú liðbönd utan um'], ['Veikleiki', 'Fer auðveldlega úr lið, oftast fram og niður', 'Kemst ekki eins langt í hverja átt']] },
  { id: 'gigt', n: 'Gigt', a: 'Slitgigt', b: 'Iktsýki', ath: 'Slitgigt byrjar í brjóskinu. Iktsýki byrjar í liðhimnunni.', bls: 'Ro 782–786', r: [
    ['Byrjar í', 'Liðbrjóski', 'Liðhimnu'], ['Ástæða', 'Brjóskið slitnar hraðar en það endurnýjast', 'Ónæmiskerfið ræðst á eigin vef'], ['Fingur', 'Ystu liðir og þumalrót', 'Hnúar og miðliðir'], ['Beinið', 'Myndar nabba', 'Eyðist undan pannus'], ['Byrjar oftast', 'Eftir fimmtugt', 'Fyrir fertugt'], ['Vex liðurinn saman?', 'Nei', 'Það getur gerst']] },
  { id: 'thraedir', n: 'Vöðvaþræðir', a: 'Hægir þræðir', b: 'Hraðir þræðir', ath: 'Hægir þræðir halda út. Hraðir þræðir gefa mikinn kraft í stutta stund.', bls: 'Gu 79, 1036', r: [
    ['Litur', 'Rauðir af mýóglóbíni', 'Ljósir'], ['Sverleiki', 'Grannir', 'Um tvöfalt sverari'], ['Orkan', 'Mest úr hvatberum með súrefni', 'Mest úr kreatínfosfati og sykri án súrefnis'], ['Úthald', 'Klukkutímar', 'Nokkrar sekúndur til um mínúta'], ['Háræðar', 'Margar', 'Færri'], ['Dæmi', 'Sólavöðvi þegar þú stendur', 'Kálfatvíhöfði þegar þú stekkur']] },
  { id: 'nemar', n: 'Nemar í vöðva', a: 'Vöðvaspóla', b: 'Golgi-sinanemi', ath: 'Spólan segir hve langur vöðvinn er. Golgi-neminn segir hve fast hann togar.', bls: 'Gu 657–661', r: [
    ['Mælir', 'Lengd og hve hratt hún breytist', 'Spennu'], ['Hvar', 'Á milli vöðvaþráðanna', 'Í sininni'], ['Viðbragðið', 'Vöðvinn dregst saman', 'Vöðvinn slaknar'], ['Taugasímar', 'Ia og II', 'Ib'], ['Dæmi', 'Hnéviðbragðið', 'Ver sinina fyrir of miklu togi']] },
]
/* ---------- Tölur. l er svæði á beinagrindinni sem lýsist upp ---------- */
const t = (l: string, q: string, v: number, svar: string, ein: string, bil: [number, number], x: string, b: string): Tala => ({ id: q, q, v, svar, ein, bil, x, b, l, efni: 'Stoðkerfi' })
export const TOLUR_STOD: Tala[] = [
  t('', 'Hve stór hluti líkamans er beinagrindarvöðvi?', 40, 'Um 40%', '%', [2, 90], 'Sléttir vöðvar og hjartavöðvi bæta um 10% við.', 'Gu 71'),
  t('', 'Hve stór hluti kalks í líkamanum er í beinum?', 99, 'Um 99%', '%', [5, 100], 'Um 1% er inni í frumum og aðeins 0,1% í utanfrumuvökva.', 'Gu 955'),
  t('', 'Hve stór hluti beinagrindarinnar er þétt bein?', 80, 'Um 80%', '%', [5, 100], 'Hin 20% eru frauðbein.', '114'),
  t('laerleggir', 'Hve stór hluti af þyngd þétts beins er kalksölt?', 70, 'Um 70%', '%', [5, 100], 'Hin 30% eru beingrunnur, nær eingöngu kollagen.', 'Gu 957'),
  t('hryggur', 'Hve margir hálsliðir eru í hryggnum?', 7, '7 hálsliðir', 'liðir', [1, 40], 'Fyrir neðan þá eru 12 brjóstliðir og 5 lendaliðir.', 'Gr 56'),
  t('hendur', 'Hve mörg bein eru í báðum höndum samanlagt?', 54, '54 bein', 'bein', [4, 200], 'Í hvorri hönd eru 8 úlnliðsbein, 5 miðhandarbein og 14 kjúkur. Þetta er rúmur fjórðungur allra beina.', '123'),
  t('', 'Hve marga kjarna getur einn beinbrjótur haft?', 50, 'Allt að 50', 'kjarnar', [1, 1000], 'Hann verður til þegar margar frumur renna saman.', 'Gu 959; 114'),
  t('', 'Hve lengi étur hópur beinbrjóta á sama stað?', 3, 'Um 3 vikur', 'vikur', [0.2, 100], 'Beinmyndunarfrumur fylla svo gatið á nokkrum mánuðum.', 'Gu 959, 960'),
  t('', 'Hve mörgum vöðvaþráðum stjórnar ein hreyfitaugafruma að meðaltali?', 90, 'Um 80 til 100', 'þræðir', [1, 5000], 'Þar sem þarf nákvæmni eru þeir örfáir. Í sólavöðva geta þeir verið nokkur hundruð.', 'Gu 80'),
  t('', 'Hve miklu getur hver fersentimetri vöðva lyft?', 3.5, '3 til 4 kg', 'kg', [0.1, 100], 'Þetta er nær eins hjá konum og körlum. Munurinn á krafti ræðst mest af vöðvamagni.', 'Gu 1031'),
  t('', 'Hve lengi duga ATP og kreatínfosfat í fullum krafti?', 9, '8 til 10 sekúndur', 'sekúndur', [1, 600], 'Það nægir næstum í 100 metra hlaup.', 'Gu 1033'),
]
