import { KVID, LAERI } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ff9a5a', IL2 = '#4fb878', FOS = '#ffe070', DIGUR = ['risristill', 'thverristill', 'fallristill']

export const tofasitinib: Lyfjagogn = {
  id: 'tofasitinib', n: 'Tófasítíníb', efni: 'Tófasítíníb', serheiti: ['Xeljanz'], flokkur: 'gigt', lina: 'Liðagigt, sóragigt og sáraristilbólga', litur: LYF,
  ferd: [
    munnur('Taflan er gleypt', 'Þetta er lítil sameind sem kemst inn í frumur. Stóru gigtarlyfin eru prótein og þeim þarf að sprauta.', ['tofkin', 'adabygg']),
    { id: 'tharmar', n: 'Þarmar', h: 'Kemst hratt í blóðið', x: 'Mest er af lyfinu í blóðinu eftir um klukkustund.', r: ['tofkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Um 70% af því sem mælist í blóðinu er lyfið sjálft, óbreytt.', ['tofkin']),
    { id: 'lifur', n: 'Lifur', h: 'Ensímið CYP3A4 brýtur það niður', x: 'Lifrin sér um 70% af hreinsuninni. Afgangurinn fer óbreyttur um nýrun.', r: ['tofkin'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Helmingast á rúmum 3 tímum', x: 'Um 80% enda í þvagi og 14% í hægðum.', r: ['tofkin'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Kínasinn', g: 'mark', h: 'Lyfið tekur sæti ATP', x: 'Það situr djúpt í vasanum þar sem ATP á að vera. Kínasinn fær engan fosfathóp og getur ekki sent boðið áfram.', b: 'Ja 706', r: ['tofbygg'], an: ['Kínasi festir fosfat á prótein', 'JAK1 tekur fosfathóp af ATP og festir hann á önnur prótein. Þannig berst boð inn í frumuna.', 'Ja 109, 110'], lykill: [['#ffd070', 'ATP'], ['#8a9ac0', 'ADP'], [LYF, 'Tófasítíníb', { medLyfi: true }]], smatt: [['Raunveruleg bygging á kínasahluta JAK1 úr mönnum.', ['tofbygg']]] },
    { t: 'Boðið', g: 'vefur', sena: 'Bodid', horn: { fra: [1.4, 1.2, 14.5], a: [0.45, 0, 0] }, h: 'Boðið stöðvast við himnuna', x: 'IL-2 sest enn á viðtakann en JAK geta ekki fosfórað. STAT parast ekki og genin fá ekkert boð.', b: 'Ja 706', r: ['tofcyt'], an: ['Boð utan frá kveikir á genum', 'Boðefni færir tvo JAK saman og þeir kveikja hvor á öðrum. Þeir setja fosfat á STAT, sem parast, fer í kjarnann og sest á DNA.', 'Ja 109, 110'], lykill: [[IL2, 'IL-2'], ['#9478d8', 'JAK'], ['#4fa8a4', 'STAT'], [FOS, 'Fosfat'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunverulegar byggingar. Einfaldað: JAK1 úr mús er sýnt báðum megin en við IL-2 er JAK3 á móti. STAT1 er sýnt þótt fleiri STAT séu til. Alfa-keðju viðtakans er sleppt.', ['tofil2', 'tofjak', 'tofstat']]] },
    { t: 'Hnúinn', g: 'vefur', sena: 'Hnui', horn: { fra: [1.4, 1.2, 12.5], a: [0.45, 0, 0] }, h: 'Mörg bólguboð dofna í einu', x: 'Boð frá IL-6 og interferónum dofna í liðhimnunni. Þar myndast líka minna af ensímum sem brjóta niður brjósk.', r: ['tofsyn'], an: ['Frumurnar tala saman með boðefnum', 'Í bólginni liðhimnu eru mörg boðefni á ferð. Þau kalla á fleiri frumur og ræsa beinæturnar.', 'RD 351'], lykill: [['#8f7ae8', 'T-frumur'], ['#e8a04a', 'Stórfrumur'], ['#5fb8d8', 'B-frumur'], ['#c65aa8', 'Beinætur']] },
    { t: 'Dagurinn', g: 'timi', horn: { fra: [1.4, 3.4, 18.5], a: [0, 2.6, 0] }, h: 'Stutt í blóðinu', hluti: 'Blodmagn', timi: { eining: 'klukka', bil: [
      { fra: 0, x: 'Fyrri taflan er tekin klukkan 8. Lyfið nær hámarki innan við klukkustund síðar.', r: ['tofxr', 'tofkin'], lysa: [{ id: 'hjarta', texti: 'Berst í blóðið', hlid: 90 }] },
      { fra: 2, x: 'Magnið helmingast á rúmum 3 tímum. Lyfið losnar af kínösunum og boðin lifna smám saman við.', r: ['tofkin', 'tofcyt'], lysa: [{ id: 'lifur', texti: 'Brotið niður', hlid: -90 }] },
      { fra: 12, x: 'Seinni taflan er tekin klukkan 20. Lítið er þá eftir af þeirri fyrri og lyfið safnast varla upp.', r: ['tofxr'], lysa: [{ id: 'hjarta', texti: 'Berst í blóðið', hlid: 90 }] },
    ] }, smatt: 'Kúrfan er reiknuð með 3,2 tíma helmingunartíma. Líka eru til forðatöflur sem losna hægar.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'tofasitinib', teg: 'ensim', skali: 1, y: 0.1, litir: ['#9478d8', '#432f74', '#c4b4ea'], n: ['JAK1', [0.9, 1.7, 0.4], 60], inn: ['#ffd070', 'ATP'], ut: ['#8a9ac0', 'ADP'], lyf: ['Tófasítíníb', -110], fra: [-3, 1.5, 0.9], til: [3.1, -1.3, 0.9] },
  ahrif: [
    { id: 'hendur', n: 'Liðir', p: [2.3, -0.75, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Liðagigt', x: 'Bólgin liðhimna nagar brjósk og bein. Eftir 3 mánuði á lyfleysu höfðu 27 af 100 svarað.', b: 'RD 351', r: ['tofsolo'] }, med: { h: 'Fleiri svara', x: 'Eftir 3 mánuði höfðu 60 af 100 svarað lyfinu. Í annarri rannsókn var gagnið svipað og af adalímúmabi.', r: ['tofsolo', 'tofstd'] } },
    { id: 'ristill', n: 'Ristill', p: [-0.98, 1.1, 0.5], hl: -80, lif: DIGUR, m: 'Slímhúðin grær', an: { h: 'Sáraristilbólga', x: 'Slímhúðin í ristlinum er bólgin og sár. Eftir 8 vikur á lyfleysu voru 8 af 100 í sjúkdómshléi.', b: 'GG 1351', r: ['tofuc'] }, med: { h: 'Fleiri komast í hlé', x: 'Eftir 8 vikur á stærri skammti voru 19 af 100 í sjúkdómshléi.', r: ['tofuc'] } },
    { id: 'sori', n: 'Sóragigt', p: [-1.45, 2.1, 0.5], hl: -80, sv: 'blettur', d: 8, m: 'Vægari einkenni', an: { h: 'Bólga í liðum og húð', x: 'Á lyfleysu höfðu 33 af 100 svarað eftir 3 mánuði.', r: ['tofpsa'] }, med: { h: 'Fleiri svara', x: 'Með lyfinu voru það 50 af 100.', r: ['tofpsa'] } },
  ],
  auka: [
    { id: 'kvef', n: 'Kvef og hálsbólga', p: [0, 5.3, 0.6], tala: '17 af 100', hopur: 'Af 7061 sem tók lyfið, í um 3 ár að miðgildi. Enginn samanburður.', rh: ['toflong'], h: 'Algengasta aukaverkunin', x: 'Lyfið dempar interferón og fleiri boð sem ónæmiskerfið notar gegn veirum.', b: 'Ja 706', r: ['tofcyt'] },
    { id: 'thvag', n: 'Þvagfærasýking', p: [0, 0.35, 0.7], tala: '12 af 100', hopur: 'Úr sama hópi.', rh: ['toflong'], h: 'Sýkingar verða tíðari', x: 'Sviði við þvaglát og tíð þvaglát eru dæmigerð einkenni.', r: ['toflong'] },
    { id: 'utbrot', n: 'Ristill (útbrot)', p: [-0.75, 2.6, 0.75], tala: '4,4 á móti 1,5', hopur: 'Tilfelli á hver 100 ár í meðferð, með lyfi og á lyfleysu. Tíðnin var hærri í Asíu og hækkaði með aldri.', rh: ['tofhz'], h: 'Hlaupabóluveiran vaknar', x: 'Hún liggur í dvala í taugahnoðum eftir hlaupabólu. Þegar vörnin dofnar fer hún út eftir tauginni og veldur sárum blöðrum í belti.', b: 'Ja 572', r: ['tofhz'] },
    { id: 'syking', n: 'Alvarleg sýking', p: [-0.75, 3.9, 0.5], alv: true, tala: '8 af 100', hopur: 'Af 7061 sem tók lyfið, í um 3 ár að miðgildi. Enginn samanburður.', rh: ['toflong'], h: 'Lungnabólga var algengust', x: 'Hættan var meiri þegar eitilfrumum í blóði fækkaði mikið. Hiti og hröð versnun skipta máli.', r: ['toflong'] },
    { id: 'berklar', n: 'Berklar', kort: 'syking', alv: true, tala: '26 af 5671', hopur: 'Fólk á lyfinu í rannsóknum. Af þeim bjuggu 21 í löndum þar sem berklar eru algengir.', rh: ['toftb'], h: 'Gömul sýking getur vaknað', x: 'Leitað er að földum berklum áður en meðferð hefst.', b: 'Ja 461', r: ['toftb'] },
    { id: 'fita', n: 'Hærra kólesteról', kort: 'hjarta', tala: 'Tíðni ekki sýnd', hopur: 'Kólesteról hækkaði í 36 manna hópi eftir 6 vikur á lyfinu.', rh: ['toffitu'], h: 'Bólgan hélt því niðri', x: 'Í virkri liðagigt brotnar kólesteról hraðar niður. Þegar bólgan hjaðnar hækkar það aftur í átt að því sem heilbrigðir hafa.', r: ['toffitu'] },
    { id: 'afall', n: 'Hjartaáfall eða heilablóðfall', p: [0.25, 3.8, 0.6], alv: true, tala: '3,4 á móti 2,5 af 100', hopur: 'Á 4 árum, borið saman við TNF-hemla. Allir voru 50 ára eða eldri og með annan áhættuþátt. Munurinn gæti verið tilviljun.', rh: ['tofsurv'], h: 'Hættan var mest hjá hjartasjúkum', x: 'Af þeim sem höfðu æðasjúkdóm fyrir fengu 8 af 100 áfall á lyfinu en 4 af 100 á TNF-hemlum.', r: ['tofmace'] },
    { id: 'krabbi', n: 'Krabbamein', kort: 'syking', alv: true, tala: '4,2 á móti 2,9 af 100', hopur: 'Úr sömu rannsókn á 4 árum. Húðkrabbamein önnur en sortuæxli eru ekki talin með.', rh: ['tofsurv'], h: 'Munurinn kom fram eftir 18 mánuði', x: 'Lungnakrabbamein var algengast. Ónæmisbæling eykur almennt hættu á krabbameini.', b: 'Ja 694', r: ['tofkrabb'] },
    { id: 'blodtappi', n: 'Blóðtappi í bláæð', p: LAERI, alv: true, tala: '3 af 1000 á ári', hopur: 'Fólk á lyfinu í rannsóknum á liðagigt. Enginn samanburður.', rh: ['toflong'], h: 'Hættan fylgir skammtinum', x: 'Hún jókst á tvöföldum skammti miðað við TNF-hemla en ekki á þeim venjulega. Bólginn kálfi eða skyndileg mæði eru hættumerki.', r: ['tofvte'] },
    { id: 'gat', n: 'Gat á þörmum', p: KVID, alv: true, tala: '9 af 10.000 á ári', hopur: 'Af 4755 á lyfinu. Á TNF-hemlum voru það 8 af 10.000, svo munurinn er óviss.', rh: ['tofgat'], h: 'Sjaldgæft', x: 'Flest götin voru á neðri hluta meltingarvegar. Skyndilegur og mikill kviðverkur er hættumerki.', r: ['tofgat'] },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], alv: true, tala: 'Óvíst', hopur: 'Af 47 þungunum í rannsóknum var 1 barn með fæðingargalla og 7 enduðu með fósturláti.', rh: ['tofmed'], h: 'Skaðaði fóstur í rottum', x: 'Hópurinn er of lítill til að segja til um áhættu hjá fólki.', r: ['tofmed'] },
  ],
  spurn: [
    { q: 'Hvar sest tófasítíníb á JAK-kínasann?', o: ['Í vasann fyrir ATP', 'Þar sem STAT binst', 'Á viðtakann utan á frumunni', 'Á DNA'], x: 'Án ATP fær kínasinn engan fosfathóp til að festa á STAT.', r: ['tofbygg'] },
    { q: 'Hvað gerir STAT eftir að það fær fosfathóp?', o: ['Parast og fer í kjarnann', 'Fer út úr frumunni', 'Brýtur niður boðefnið', 'Opnar jónagöng'], x: 'STAT-parið sest á DNA og kveikir á genum.', b: 'Ja 109, 110' },
    { q: 'Hver er munurinn á tófasítíníbi og adalímúmabi?', o: ['Tófasítíníb verkar inni í frumunni', 'Tófasítíníb er mótefni', 'Adalímúmab er tafla', 'Adalímúmab stöðvar JAK'], x: 'Adalímúmab er mótefni sem grípur TNF utan við frumurnar.', b: 'Ja 706', r: ['adabygg'] },
    { q: 'Af hverju eykst hætta á ristilútbrotum?', o: ['Hlaupabóluveira í dvala getur vaknað', 'Lyfið inniheldur veiru', 'Húðin þornar', 'Lyfið safnast í taugar'], x: 'Vörnin sem heldur veirunni í dvala í taugahnoðum dofnar.', b: 'Ja 572', r: ['tofhz'] },
  ],
}
