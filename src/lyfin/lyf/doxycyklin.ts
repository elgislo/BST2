import { HOFUD, KVID, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffd23a', JON = '#cfd8e6', MR = '#ff6a5a', TA = '#7fe08a', TP = '#3fb4cc', AMS = '#c9a0ff'
const LANGT = 'Fólk með ýmsa langvinna kvilla sem tók lyfið í að minnsta kosti sex mánuði.', HUD: [number, number, number] = [-0.75, 4.35, 0.75]

export const doxycyklin: Lyfjagogn = {
  id: 'doxycyklin', n: 'Doxýcýklín', efni: 'Doxýcýklín', serheiti: ['Vibramycin'], flokkur: 'syking', lina: 'Klamydía, Lyme-sjúkdómur og lungnabólga', litur: LYF,
  systur: [['Tetrasýklín', 'Lýmesýklín', 'Mínósýklín', 'Oxýtetrasýklín', 'Klórtetrasýklín'], 'RD 666; GG 1521'],
  ferd: [
    munnur('Lyfið er gleypt', 'Vélindað ýtir því niður í maga með bylgjusamdrætti.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Nær allt fer í blóðið', x: 'Um 95% frásogast í maga og efst í smáþörmum. Járn og sýrubindandi lyf geta þó haldið því eftir í þarminum.', b: 'GG 1523', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Mest er af því í blóði eftir um tvo tíma.'),
    { id: 'vefir', n: 'Vefir', h: 'Dreifist víða', x: 'Lyfið leysist í fitu og kemst því inn í frumur. Það nær líka vel til kinnhola og liðvökva og fer yfir fylgju og í brjóstamjólk.', b: 'GG 1521, 1524', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nyru', n: 'Út aftur', h: 'Bæði með þvagi og galli', x: 'Lyfið fer að mestu óbreytt út. Magnið í blóði helmingast á 16 til 18 tímum og hægari nýru breyta litlu um það.', b: 'GG 1524', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Netkornið', g: 'vefur', sena: 'Proteinvelin', horn: { fra: [0.6, 0.6, 14.5], a: [0.4, 0, 0] }, ked: 'rib', h: 'Næsta tRNA kemst ekki að', x: 'Lyfið situr þar sem tRNA á að lenda. Próteinkeðjan hættir því að lengjast. Netkorn okkar eru öðruvísi í laginu og lyfið truflar þau miklu síður.', b: 'Al 249, 250; GG 1523', r: ['doxbygg'], an: ['Próteinverksmiðja bakteríunnar', 'Netkornið, öðru nafni ríbósóm, les mRNA og raðar amínósýrum í keðju. Í bakteríum bætast við um 20 á sekúndu.', 'Al 244, 246'], lykill: [[TA, 'tRNA á leið inn'], [TP, 'tRNA með keðjuna'], [MR, 'mRNA'], [AMS, 'Amínósýrur'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunverulegt netkorn úr E. coli með lyfinu, skorið um göngin. Hreyfingin er hægð mikið. Ný bygging sýnir að lyfið getur líka sest í göngin sjálf.', ['doxbygg', 'doxgong', 'ribbygg']]] },
    { t: 'Fruman', g: 'vefur', sena: 'Klamydia', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'klam', h: 'Bakteríurnar hætta að fjölga sér', x: 'Lyfið kemst inn í frumuna og alla leið í bakteríurnar. Það drepur þær yfirleitt ekki heldur stöðvar þær. Ónæmiskerfið sér um rest.', b: 'GG 1521; RD 666', an: ['Klamydía felur sig í frumum', 'Bakterían fer inn í slímhúðarfrumu og fjölgar sér í bólu. Svo losna margar nýjar út og sýkja næstu frumur.', 'Ja 40', ['doxfruma']], lykill: [['#6fc46f', 'Klamydía'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: 'Tíminn er styttur. Í raun tekur hringurinn einn til þrjá daga.' },
    { t: 'Jónir', g: 'vefur', sena: 'Jonir', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, rofi: ['Lyfið eitt', 'Með járni'], h: 'Lyfið festist við járnið', x: 'Járn, magnesíum og ál binda lyfið í klumpa sem leysast illa. Þeir fara áfram niður þarminn. Slíkar jónir eru í járntöflum og sýrubindandi lyfjum.', b: 'GG 1523', an: ['Lyfið fer í gegnum þarmavegginn', 'Matur truflar þetta lítið. Mjólk hefur líka minni áhrif á doxýcýklín en á eldri lyf í sama flokki.', 'GG 1523'], lykill: [[LYF, 'Lyfið'], [JON, 'Járnjónir']], smatt: 'Sameindir og jónir eru stækkaðar mikið.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    rib: [['tRNA kemur með amínósýru.', 'Það lendir í auðu sæti við hliðina á keðjunni.', 'Keðjan færist yfir og lengist um eina.', 'Netkornið færir sig áfram á mRNA.'], ['Lyfið sest í auða sætið.', 'tRNA kemur en hrekkur frá.', 'Keðjan stendur í stað.', 'Bakterían fær ekki ný prótein.']],
    klam: [['Bakterían fer inn í frumu.', 'Hún skiptir sér aftur og aftur.', 'Bólan stækkar og fyllir frumuna.'], ['Lyfið fer inn í frumuna og bóluna.', 'Það stöðvar netkorn bakteríanna.', 'Þær skipta sér ekki.']],
  },
  ahrif: [
    { id: 'kyn', n: 'Kynfæri', p: [0, -0.75, 0.85], hl: 80, sv: 'blettur', d: 8, m: 'Klamydía hverfur', an: { h: 'Oft án einkenna', x: 'Fólk getur verið með klamydíu án þess að vita af því og smitað aðra.', r: ['doxfruma', 'doxklam'] }, med: { h: '97 af 100 losnuðu við hana', x: 'Það var í rannsókn á körlum með sýkingu í endaþarmi, eftir viku á lyfinu. Einn skammtur af azitrómýcíni dugði 76 af 100.', r: ['doxklam'] } },
    { id: 'hud', n: 'Húð', p: HUD, hl: -90, sv: 'blettur', d: 8, m: 'Lyme-roðinn hverfur', an: { h: 'Rauður baugur eftir mítil', x: 'Skógarmítill getur borið bakteríu sem veldur Lyme-sjúkdómi. Fyrsta merkið er oft roði sem stækkar í húðinni.', r: ['doxlyme'] }, med: { h: 'Ein vika dugði jafn vel og tvær', x: 'Roðinn sat eftir hjá 3 af 100 eftir viku á lyfinu og 2 af 100 eftir tvær vikur.', r: ['doxlyme'] } },
    { id: 'lungu', n: 'Lungu', p: [-0.75, 3.7, 0.7], hl: -90, lif: ['lungu'], m: 'Færri bakteríur', an: { h: 'Sumar valda óvenjulegri lungnabólgu', x: 'Mýkóplasma hefur engan frumuvegg. Penisillín hefur því ekkert til að ráðast á.', b: 'RD 649; GG 1521' }, med: { h: 'Nær til þeirra líka', x: 'Lyfið verkar á netkornin og þarf því engan frumuvegg.', b: 'GG 1524' } },
    { id: 'andlit', n: 'Fitukirtlar', p: [0.3, 6.35, 0.95], hl: 90, sv: 'blettur', d: 6, m: 'Minni bólur', an: { h: 'Bakteríur lifa í fitukirtlum', x: 'Þær brjóta fitu niður í sýrur sem erta húðina.', b: 'GG 1524' }, med: { h: 'Þeim fækkar', x: 'Þá myndast minna af ertandi fitusýrum.', b: 'GG 1524' } },
    { id: 'ristill', n: 'Ristill', p: [0.6, 0.6, 0.85], hl: 90, lif: ['ristill'], m: 'Flóran raskast', an: { h: 'Bakteríur sem gera gagn', x: 'Þær gerja fæðuleifar og búa til vítamín.', b: '477, 478' }, med: { h: 'Lyfið gerir ekki greinarmun', x: 'Næmar bakteríur þagna en ónæmar og gersveppir fá meira pláss.', b: 'GG 1525' } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði og uppköst', p: MAGI, af: 1000, ley: 115, lyf: 291, hopur: LANGT, rh: ['doxsaman'], h: 'Lyfið ertir magann', x: 'Minna ber á þessu ef matur er tekinn með.', b: 'GG 1525', r: ['doxsaman'] },
    { id: 'sol', n: 'Viðkvæmari fyrir sól', p: HUD, af: 1000, ley: 41, lyf: 171, hopur: LANGT, rh: ['doxsaman'], h: 'Líkist sólbruna', x: 'Lyfið í húðinni bregst við útfjólubláum geislum og skemmir frumur í kring. Neglur geta líka losnað.', b: 'GG 1526', r: ['doxsol'] },
    { id: 'nidur', n: 'Niðurgangur', p: KVID, kort: 'ristill', af: 1000, ley: 96, lyf: 148, hopur: LANGT, rh: ['doxsaman'], h: 'Þarmaflóran breytist', x: 'Alvarlegur niðurgangur getur í einstaka tilfellum stafað af C. difficile.', b: 'GG 1525', r: ['doxsaman'] },
    { id: 'hofud', n: 'Höfuðverkur', p: HOFUD, af: 1000, ley: 163, lyf: 139, hopur: LANGT, rh: ['doxsaman'], h: 'Ekki algengari en á lyfleysu', x: 'Munurinn var ekki marktækur.', r: ['doxsaman'] },
    { id: 'velinda', n: 'Sár í vélinda', p: [0.05, 4.6, 0.6], tala: 'Tíðni ekki þekkt', h: 'Þegar taflan festist á leiðinni', x: 'Fimm konum varð skyndilega illt við að kyngja. Þær höfðu tekið lyfið með litlu vatni eða liggjandi. Allar náðu sér.', r: ['doxvel'] },
    { id: 'tennur', n: 'Blettir á tönnum barna', p: [0, 6.12, 0.95], tala: 'Tæplega 1 af 100 börnum', hopur: '1.025 börn sem fengu lyfið, úr 17 rannsóknum.', rh: ['doxtonn'], h: 'Sjaldnar en af eldri lyfjum', x: 'Eldri lyf í flokknum bundust kalki í tönnum sem voru að myndast. Því var allur flokkurinn lengi talinn óheppilegur fyrir yngri börn en átta ára.', b: 'GG 1526', r: ['doxtonn'] },
  ],
  spurn: [
    { q: 'Hvað gerir doxýcýklín í netkorni bakteríu?', o: ['Lokar sætinu þar sem næsta tRNA lendir', 'Klippir mRNA í sundur', 'Losar einingarnar hvora frá annarri', 'Eyðir amínósýrum'], x: 'Keðjan fær þá ekki fleiri amínósýrur.', b: 'Al 250; GG 1523', r: ['doxbygg'] },
    { q: 'Hvers vegna verkar doxýcýklín á klamydíu inni í frumum?', o: ['Það kemst gegnum frumuhimnur', 'Það sprengir frumuna', 'Það festist utan á frumunni', 'Það breytist í mótefni'], x: 'Lyfið leysist í fitu og fer því gegnum himnur.', b: 'GG 1521, 1525' },
    { q: 'Hvað gerist ef doxýcýklín er tekið með járntöflu?', o: ['Járnið bindur lyfið og minna fer í blóðið', 'Lyfið verkar tvöfalt', 'Járnið eyðir sýkingunni', 'Ekkert breytist'], x: 'Málmjónir og lyfið mynda klumpa sem leysast illa.', b: 'GG 1523' },
    { q: 'Hvers vegna bregst mýkóplasma ekki við penisillíni en við doxýcýklíni?', o: ['Hún hefur engan frumuvegg en hefur netkorn', 'Hún er veira', 'Hún hefur engin netkorn', 'Hún lifir aðeins í þörmum'], x: 'Penisillín ræðst á frumuvegginn en doxýcýklín á netkornin.', b: 'RD 649; GG 1521' },
  ],
}
