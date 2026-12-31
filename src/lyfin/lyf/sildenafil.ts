import { ENNI, HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA } from '../gogn'

const LYF = '#4f8dff', NO = '#ff8a5c', CG = '#ffd84a'
const ALLIR = 'Karlar með ristruflun í 67 rannsóknum. 6.207 á algengasta upphafsskammti og 6.602 á lyfleysu.'

export const sildenafil: Lyfjagogn = {
  id: 'sildenafil', n: 'Síldenafíl', efni: 'Síldenafíl', serheiti: ['Viagra', 'Revatio'], flokkur: 'hjarta', lina: 'Ristruflun og háþrýstingur í lungnaslagæðum', litur: LYF,
  systur: [['Tadalafíl', 'Vardenafíl'], 'RD 263, 467'],
  ferd: [
    munnur('Taflan er gleypt', 'Virka efnið er tilbúið. Líkaminn þarf ekki að breyta því fyrst.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Matur tefur fyrir', x: 'Eftir máltíð kemur hámarkið um klukkutíma síðar og er þriðjungi lægra.', r: ['silkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Um 40% komast áfram', x: 'Ensímið CYP3A4 brýtur stóran hluta niður strax. Lyf sem hindra ensímið hækka magnið í blóðinu.', b: 'RD 468; GG 1976', r: ['silkin'], vegur: 'lifur', fra: 'virkt', til: 'virkt', hlut: 0.6, lif: ['lifur'] },
    hjarta(' Mest af því hangir á próteinum í blóðinu.'),
    { id: 'vefir', n: 'Æðar', h: 'Inn í slétta vöðva', x: 'Lyfið fer í æðaveggi um allan líkamann. Það munar mest um það þar sem mikið er af ensíminu PDE5.', b: 'GG 752, 805', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Ensímið', g: 'mark', h: 'Lyfið situr í sæti cGMP', x: 'Ensímið nær ekki í cGMP á meðan. Boðið endist því lengur.', b: 'GG 50; RD 263', r: ['silbygg'], an: ['PDE5 slekkur á boðinu', 'cGMP lætur slétta vöðva slaka á. Ensímið PDE5 klippir það og þá hættir slökunin.', 'GG 752, 1059; RD 467'], lykill: [[CG, 'cGMP'], ['#8a94a8', 'Klippt GMP']], smatt: [['Raunveruleg bygging úr mönnum, skorin í tvennt.', ['silbygg']]] },
    { t: 'Boðin', g: 'vefur', sena: 'Bodin', horn: { fra: [1, 1, 14], a: [0.45, 0, 0] }, ked: 'bod', h: 'Boðið magnast en kviknar ekki', x: 'Lyfið gerir lítið þegar ekkert NO-boð berst. Þess vegna þarf kynörvun til að það verki við ristruflun.', b: 'RD 467', an: ['NO víkkar æðina stutta stund', 'Taugar og æðaþel losa gasið NO. Það sest í viðtaka sinn sem býr þá til cGMP.', 'Gu 195, 196; RD 263, 467'], lykill: [[NO, 'NO'], [CG, 'cGMP'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['NO-viðtakinn og PDE5 eru raunverulegar byggingar en stækkaðar mikið. Boðið kemur og fer á víxl á myndinni.', ['silsgc', 'silbygg']]] },
    { t: 'Nítröt', g: 'vefur', sena: 'Nitrot', horn: { fra: [1, 1, 13], a: [0.45, 0, 0] }, h: 'Saman fella þau blóðþrýstinginn', x: 'Nítrat eykur myndun cGMP og síldenafíl hindrar niðurbrot þess. Þrýstingurinn getur fallið hættulega mikið og því má ekki taka þau saman.', b: 'GG 752, 753; RD 468', r: ['silnit'], an: ['Nítrat eitt og sér', 'Nítröt eru hjartalyf við hjartaöng. Þau gefa frá sér NO sem víkkar æðar.', 'GG 752; RD 263'], lykill: [[NO, 'NO úr nítrati'], [CG, 'cGMP'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Mesta fall efri marka hjá 16 körlum með hjartaöng. Þeir stóðu við mælinguna.', ['silnit']]] },
    { t: 'Augað', g: 'vefur', sena: 'Auga', horn: { fra: [1, 1, 13], a: [0.45, 0, 0] }, h: 'Lyfið slæðist í ensím augans', x: 'Það sest um tífalt síður í PDE6 en PDE5. Hjá fáum fær sjónin samt bláan blæ í nokkra tíma.', b: 'RD 468', r: ['silaug', 'silaugu'], an: ['PDE6 nemur ljósið með', 'Þegar ljós lendir á ljósnema klippir PDE6 cGMP. Fallið í cGMP er boðið um að ljós hafi sést.', 'Gu 612, 613', ['silpde6']], lykill: [[CG, 'cGMP'], ['#fff6c8', 'Ljós'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['PDE6 er raunveruleg bygging úr nautgripum. Blái blærinn er ýktur.', ['silp6b']]] },
    { t: 'Tíminn', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Systurlyf endist mun lengur', hluti: 'Timar', timi: { eining: 'klukka', max: 15.5, bil: [
      { fra: 0, x: 'Tafla er tekin klukkan 8. Mest er af síldenafíli í blóði eftir hálfa til tvær klukkustundir.', b: 'RD 468', lysa: [{ id: 'magi', texti: 'Matur tefur', hlid: 90 }] },
      { fra: 2.5, x: 'Síldenafíl helmingast á um 4 tímum. Tadalafíl er skylt lyf sem helmingast á 17,5 tímum.', b: 'GG 1980', r: ['siloryg'], lysa: [{ id: 'lifur', texti: 'CYP3A4 brýtur niður', hlid: -90 }] },
      { fra: 8, x: 'Eftir 8 tíma mældist enn verkun hjá mörgum. Hún var minni en eftir einn tíma.', r: ['silduga'], lysa: [{ id: 'lifur', texti: 'Lítið eftir', hlid: -90 }] },
    ] }, smatt: 'Kúrfurnar eru reiknaðar út frá helmingunartíma og eru einfaldaðar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { bod: [['NO berst í vöðvafrumuna.', 'Viðtakinn býr til cGMP.', 'Vöðvinn slakar á og æðin víkkar.', 'PDE5 eyðir cGMP og æðin þrengist.'], ['NO berst í vöðvafrumuna.', 'Viðtakinn býr til cGMP.', 'PDE5 er lokað og cGMP safnast upp.', 'Æðin víkkar meira og lengur.']] },
  mark: { skra: 'sildenafil', teg: 'ensim', skali: 0.92, y: 0.1, litir: ['#b48ad0', '#5a3480', '#e2cdf0'], n: ['PDE5', [1.2, 1.7, 0.4], 50], inn: [CG, 'cGMP'], ut: ['#8a94a8', 'Klippt GMP'], lyf: ['Síldenafíl', -110], fra: [-3, 1.2, 0.9], til: [3.1, -1.2, 0.9], kol: LYF },
  ahrif: [
    { id: 'limur', n: 'Getnaðarlimur', p: [0, 0.2, 0.75], hl: 90, sv: 'blettur', d: 9, m: 'Blóðflæði eykst', an: { h: 'Of lítið blóð berst inn', x: 'Við ristruflun víkka slagæðarnar ekki nóg. Eftir fertugt eru æðasjúkdómar algengasta orsökin.', b: 'Gu 978, 986' }, med: { h: '69 í stað 22 af 100', x: 'Svo margar tilraunir til samfara tókust á lyfinu og á lyfleysu. Blóðið fyllir holrými í limnum og þrýstir á bláæðarnar svo það helst inni.', b: 'RD 467', r: ['silgold'] } },
    { id: 'lungu', n: 'Lungu', p: [-0.75, 4.1, 0.5], hl: -90, lif: ['lungu'], m: 'Þrýstingur lækkar', an: { h: 'Slagæðar lungnanna þrengjast', x: 'Í lungnaháþrýstingi þarf hægri hluti hjartans að dæla á móti miklum þrýstingi. Fólk mæðist fljótt.', b: 'GG 1059, 1060' }, med: { h: 'Fólk gekk um 45 metrum lengra', x: 'Það var munurinn á lyfleysu í sex mínútna gönguprófi eftir 12 vikur. Mikið er af PDE5 í lungum.', b: 'GG 805', r: ['silpah'] } },
    { id: 'fingur', n: 'Fingur', p: [2.7, -0.4, 0.4], hl: -60, sv: 'blettur', d: 8, m: 'Færri köst', an: { h: 'Æðarnar herpast í kulda', x: 'Í Raynauds-fyrirbæri hvítna fingur og verða kaldir. Það getur fylgt bandvefssjúkdómum.', b: 'RD 307' }, med: { h: 'Um einu kasti færra annan hvern dag', x: 'Það er meðaltal fyrir PDE5-hemla. Verkunin er í meðallagi og rannsóknirnar fáar.', r: ['silray'] } },
  ],
  auka: [
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, ley: 3, lyf: 11, hopur: ALLIR, rh: ['siloryg'], h: 'Æðar í höfðinu víkka', x: 'PDE5 er í æðum víða um líkamann. Lyfið verkar því ekki bara á einum stað.', b: 'RD 468; GG 753' },
    { id: 'rodi', n: 'Roði í andliti', p: ENNI, ley: 1, lyf: 9, hopur: ALLIR, rh: ['siloryg'], h: 'Æðar í húðinni víkka', x: 'Meira blóð fer um húðina og hún hitnar. Það gengur yfir þegar lyfið hverfur.', b: 'RD 468; GG 753' },
    { id: 'melt', n: 'Brjóstsviði og magaóþægindi', p: MAGI, af: 1000, ley: 3, lyf: 29, hopur: ALLIR, rh: ['siloryg'], h: 'Lokinn í vélindanu slaknar', x: 'Hringvöðvinn neðst í vélindanu er sléttur vöðvi. Þegar hann slakar á kemst sýra upp.', b: 'GG 753' },
    { id: 'nef', n: 'Stíflað nef', p: [0, 6.45, 0.9], af: 1000, ley: 2, lyf: 20, hopur: ALLIR, rh: ['siloryg'], h: 'Slímhúðin bólgnar', x: 'Æðarnar í nefinu víkka og slímhúðin þykknar.', b: 'GG 753' },
    { id: 'sjon', n: 'Blár blær á sjón', p: [0.25, 6.75, 0.8], af: 1000, ley: 0, lyf: 8, hopur: ALLIR, rh: ['siloryg'], h: 'Lyfið truflar PDE6', x: 'Ljós getur líka virst skærara og sjónin óskýr. Þetta er algengara á stærri skömmtum og gengur yfir.', b: 'RD 468', r: ['silaugu'] },
    { id: 'fall', n: 'Mikið blóðþrýstingsfall', p: [0.1, 4.05, 0.85], alv: true, tala: 'Með nítrötum', hopur: 'Fallið varð 52 í stað 25 mmHg hjá 16 körlum með hjartaöng.', rh: ['silnit'], h: 'Hættulegt með nítrötum', x: 'Það á líka við um nikorandíl og „poppers“, sem eru nítrít. Hjá fólki með hjartaöng mældust samverkandi áhrif í allt að 8 tíma.', b: 'RD 468', r: ['siltimi', 'siloryg'] },
    { id: 'stinning', n: 'Stinning sem hverfur ekki', p: [0, 0.2, 0.75], alv: true, af: 1000, ley: 0, lyf: 1, hopur: 'Karlar með ristruflun. 8.691 á lyfinu og 6.602 á lyfleysu.', rh: ['siloryg'], h: 'Getur skemmt vefinn', x: 'Blóðið situr fast og vefurinn fær ekki súrefni. Löng og sársaukafull stinning er bráðatilvik.', b: 'RD 467' },
    { id: 'sjontaug', n: 'Skyndilegt sjóntap', p: [-0.25, 6.75, 0.8], alv: true, tala: 'Um 3 af 100.000 á ári', hopur: 'Áætluð viðbót hjá körlum yfir fimmtugu sem taka lyf úr flokknum vikulega.', rh: ['silnaion'], h: 'Blóðþurrð í sjóntaug', x: 'Hættan mældist um tvöföld fyrst eftir töku. Karlar með ristruflun hafa oft líka æðasjúkdóma svo orsökin er ekki fullsönnuð.', r: ['silnaion', 'silaugu'] },
    { id: 'heyrn', n: 'Skyndilegt heyrnartap', p: [0.62, 6.7, 0.2], alv: true, tala: 'Um 2 af 10.000 á ári', hopur: 'Viðbót hjá körlum sem tóku PDE5-hemil, miðað við þá sem tóku hann ekki.', rh: ['silheyrn'], h: 'Sést í skráargögnum', x: 'Ekki er vitað hvernig lyfið gæti valdið þessu. Tengslin eru veik.', r: ['silheyrn'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.6, 0.8], alv: true, tala: 'Prófað við vaxtarskerðingu fósturs', h: 'Hjálpaði ekki börnunum', x: 'Í hollenskri rannsókn fengu fleiri nýburar háan þrýsting í lungum eftir lyfið en eftir lyfleysu.', r: ['silmed', 'silstri'] },
  ],
  spurn: [
    { q: 'Hvað gerir síldenafíl í vöðvafrumum æða?', o: ['Hindrar niðurbrot á cGMP', 'Losar NO', 'Lokar kalsíumgöngum', 'Örvar beta-viðtaka'], x: 'Það sest í PDE5, ensímið sem klippir cGMP.', b: 'GG 50; RD 263' },
    { q: 'Hvers vegna má ekki taka síldenafíl með nítrötum?', o: ['cGMP hækkar svo mikið að þrýstingur hrynur', 'Nítröt eyða lyfinu', 'Þau hækka blóðþrýsting saman', 'Lyfið breytist í eitur í lifur'], x: 'Annað eykur myndun cGMP og hitt hindrar niðurbrot þess.', b: 'GG 753; RD 468' },
    { q: 'Hvers vegna sjá sumir bláan blæ?', o: ['Lyfið truflar PDE6 í ljósnemum', 'Lyfið litar augasteininn', 'Blóðflæði til augans stöðvast', 'Heilinn ruglar litum'], x: 'PDE6 er náskylt PDE5 og er í sjónhimnunni.', b: 'RD 468' },
    { q: 'Hvað þarf að vera til staðar svo lyfið verki við ristruflun?', o: ['Kynörvun sem losar NO', 'Tóm þvagblaðra', 'Hár blóðþrýstingur', 'Nítrat í blóði'], x: 'Lyfið magnar boðið en kveikir það ekki.', b: 'RD 467' },
  ],
}
