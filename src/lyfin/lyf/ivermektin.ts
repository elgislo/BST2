import { HOFUD, MAGI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA } from '../gogn'

const LYF = '#ff6fc8', HEILI: [number, number, number] = [0.05, 7.4, 0.6], EITLAR: [number, number, number] = [0.45, -0.35, 0.75]

export const ivermektin: Lyfjagogn = {
  id: 'ivermektin', n: 'Ívermektín', efni: 'Ívermektín', serheiti: ['Stromectol'], flokkur: 'syking', lina: 'Kláðamaur, þráðormar og fleiri sníkjudýr', litur: LYF,
  systur: [['Moxídektín'], 'GG 1456'],
  ferd: [
    munnur('Lyfið er gleypt', 'Það er líka til sem krem á húð.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Meira kemst inn með mat', x: 'Lyfið leysist í fitu en illa í vatni. Eftir máltíð fór 2,6 sinnum meira af því í blóðið en á fastandi maga.', b: 'GG 1455', r: ['ivhatt'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Mest er af því í blóði eftir fjóra til fimm tíma.'),
    { id: 'vefir', n: 'Vefir', h: 'Nær til húðar og þarma', x: 'Um 93% eru bundin próteinum í blóði. Dæla í æðaveggjum heilans heldur lyfinu utan við hann.', b: 'GG 1455', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'gall', n: 'Út aftur', h: 'Nær ekkert fer í þvag', x: 'Ensímið CYP3A4 í lifur breytir lyfinu og það fer út með hægðum. Magnið í blóði helmingast á einum og hálfum til tæpum fjórum sólarhringum, eftir rannsóknum.', b: 'GG 1455', r: ['ivhatt', 'munoz18', 'iveranoph23'], vegur: 'gall', fra: 'virkt', til: 'ovirkt', lif: ['lifur', 'gallbladra', ...SMA] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Göngin', g: 'vefur', sena: 'Gongin', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'gong', h: 'Göngin haldast opin', x: 'Lyfið skorðast á milli eininganna í göngunum og heldur þeim í sundur. Klóríð streymir stöðugt inn í taugina og hún getur ekki sent boð.', b: 'GG 1455; RD 713', r: ['ivbygg', 'ivverkun'], an: ['Göngin opnast og lokast', 'Þegar glútamat sest á göngin opnast þau stutta stund. Klóríð fer inn og róar taugina. Við höfum ekki svona göng.', 'RD 713', ['ivbygg', 'ivlokud']], lykill: [['#7c8fd8', 'Klóríðgöng'], ['#7ee05a', 'Klóríð'], ['#ffb02e', 'Glútamat'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunveruleg göng úr þráðormi. Tvær einingar af fimm eru teknar burt svo sjáist inn. Hreyfingin er á milli opinnar og lokaðrar byggingar. ', ['ivbygg', 'ivlokud']]] },
    { t: 'Ormurinn', g: 'vefur', sena: 'Ormurinn', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'orm', h: 'Ormurinn lamast', x: 'Taugar og kokvöðvi ormsins þagna. Hann getur hvorki nærst né haldið sér við vegginn og berst út með hægðum.', b: 'RD 713', r: ['ivverkun'], an: ['Ormur í smáþörmunum', 'Strongyloides fer inn um húðina og endar í smáþörmunum. Kvendýrið verpir þar eggjum. Lirfur geta sýkt sama mann aftur, jafnvel í áratugi.', 'GG 1445', ['ivstrong']], lykill: [['#e8c9b0', 'Ormur'], ['#d85a6a', 'Kok'], ['#ffd84a', 'Taug ormsins'], ['#f2e2b4', 'Egg'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Ormurinn er miklu mjórri í raun, eins og örfínn þráður. ', []], ['Fólk getur haft hann án einkenna.', ['ivstrong']]] },
    { t: 'Maurinn', g: 'vefur', sena: 'Maurinn', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'maur', h: 'Maurinn lamast en eggin lifa', x: 'Lyfið kemur með blóðinu og maurinn drekkur það í sig með vefjavökva. Í honum eru önnur klóríðgöng sem lyfið opnar. Egg í ganginum lifa það oft af.', b: 'GG 1456', r: ['ivsscl', 'ivklar', 'ivklnat'], an: ['Maur sem grefur göng', 'Kvendýrið grefur sig í hornlag húðarinnar og verpir þar í fjórar til sex vikur. Ofnæmisviðbrögð við maurnum valda kláðanum.', '96', ['ivklvef', 'ivklar']], lykill: [['#e6c078', 'Kláðamaur'], ['#f0e2b8', 'Egg'], ['#c8925f', 'Hornlag'], ['#8a6ad0', 'Hvít blóðkorn'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Hornlagið er miklu þynnra en hér er sýnt. Maurinn sést varla með berum augum.', ['ivklar']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    gong: [['Glútamat sest á göngin.', 'Þau opnast stutta stund.', 'Klóríð fer inn og taugin róast.', 'Göngin lokast aftur.'], ['Lyfið smýgur í himnuna.', 'Það skorðast á milli eininga.', 'Göngin opnast og lokast ekki.', 'Taugin getur ekki sent boð.']],
    orm: [['Ormurinn liggur við slímhúðina.', 'Kokið dælir inn fæðu.', 'Hann verpir eggjum.', 'Lirfur fara út eða sýkja aftur.'], ['Taugar ormsins þagna.', 'Kokið hættir að dæla.', 'Ormurinn lamast.', 'Hann berst út með hægðum.']],
    maur: [['Maurinn grefur sig inn í hornlagið.', 'Hann verpir eggjum í ganginn.', 'Ónæmiskerfið bregst við.', 'Húðina klæjar.'], ['Lyfið berst í húðina.', 'Maurinn drekkur það í sig.', 'Hann lamast og deyr.', 'Egg geta klakist út síðar.']],
  },
  ahrif: [
    { id: 'hud', n: 'Húð', p: [2.1, 0.2, 0.5], hl: -70, sv: 'blettur', d: 9, m: 'Kláðamaur hverfur oftast', an: { h: 'Kláðamaur smitast við snertingu', x: 'Yfir 200 milljónir manna eru með hann á hverjum tíma.', r: ['ivklnat'] }, med: { h: 'Um 86 af 100 lausir eftir mánuð', x: 'Með permetrínkremi voru það 93 af 100. Ný samantekt sýnir líka að kremið gefur aðeins betri árangur.', r: ['ivcochrane', 'ivperm'] } },
    { id: 'har', n: 'Hársvörður', p: [0, 7.9, 0], hl: -90, sv: 'har', m: 'Höfuðlús drepst', an: { h: 'Lús þolir oft lúsasjampó', x: 'Þá þarf að grípa til annarra ráða.', b: 'GG 1818, 1819', r: ['ivlus'] }, med: { h: '95 af 100 lausir við lús', x: 'Með öðru lúsalyfi í hársvörðinn voru það 85 af 100. Hópurinn var fólk sem hafði áður reynt meðferð án árangurs.', r: ['ivlus'] } },
    { id: 'tharmar', n: 'Smáþarmar', p: [0, 1, 0.9], hl: -80, lif: SMA, m: 'Þráðormar hverfa', an: { h: 'Sýking getur varað í áratugi', x: 'Hún verður lífshættuleg ef ónæmiskerfið bilar, til dæmis af lyfjum.', b: 'GG 1445', r: ['ivstrong'] }, med: { h: 'Fleiri læknast en á öðru ormalyfi', x: 'Lækning var 1,8 sinnum líklegri en með albendazóli.', r: ['ivstrcoch'] } },
    { id: 'auga', n: 'Augu', p: [0.33, 6.75, 0.65], hl: 90, sv: 'blettur', d: 6, m: 'Færri lirfur í auganu', an: { h: 'Árblinda', x: 'Bitmý ber með sér orm. Lirfur hans fara í húð og augu og bólgan getur valdið blindu.', b: 'GG 1446, 1447' }, med: { h: 'Lirfurnar hverfa í hálft til eitt ár', x: 'Fullorðnu ormarnir lifa af. Óvíst er hve vel lyfið kemur í veg fyrir blindu í samanburði við lyfleysu.', b: 'GG 1455', r: ['ivaugu'] } },
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], m: 'Moskítóflugur drepast', an: { h: 'Flugan ber malaríu á milli', x: 'Hún sýkist sjálf þegar hún sýgur blóð úr sýktum manni.', b: 'GG 1383, 1384' }, med: { h: 'Um 26% færri malaríusýkingar', x: 'Fluga sem sýgur blóð með lyfinu drepst. Þorp í Kenía fengu lyfið í þrjá mánuði og börnin þar sýktust sjaldnar.', r: ['ivmalaria'] } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Hjálpar ekki við COVID-19', an: { h: 'Vonir vöknuðu í faraldrinum', x: 'Lyfið hægði á veirunni í frumurækt.', r: ['ivcovid'] }, med: { h: 'Lítill eða enginn munur', x: 'Í sex rannsóknum létust 21 af 1000 á lyfinu og 27 af 1000 án þess. Munurinn getur verið tilviljun.', r: ['ivcovid'] } },
  ],
  auka: [
    { id: 'magi', n: 'Ógleði og magaverkir', p: MAGI, tala: 'Svipað og á lyfleysu', hopur: 'Heilbrigt fólk í einni rannsókn', rh: ['ivhatt'], h: 'Heilbrigðir þola lyfið vel', x: 'Fáar aukaverkanir koma fram þegar engin sníkjudýr eru í líkamanum.', b: 'GG 1456', r: ['ivhatt'] },
    { id: 'kladi', n: 'Kláði og aumir eitlar', p: EITLAR, tala: '5 til 35 af 100', hopur: 'Fólk með orminn sem veldur árblindu', h: 'Viðbrögð við dauðum lirfum', x: 'Ónæmiskerfið bregst við þegar margar lirfur deyja í einu. Þetta gengur yfir á nokkrum dögum.', b: 'GG 1456' },
    { id: 'hiti', n: 'Hiti og svimi', p: HOFUD, tala: 'Sjaldgæft', hopur: 'Fólk með þráðorma í húð eða blóði', h: 'Sterkari viðbrögð', x: 'Hjartað slær þá hraðar og blóðþrýstingur lækkar. Þetta kemur líka af dauðum lirfum.', b: 'GG 1456' },
    { id: 'loa', n: 'Heilabólga með Loa loa', p: HEILI, tala: '65 líkleg eða hugsanleg tilfelli á 13 árum', hopur: 'Tilkynningar úr herferðum gegn árblindu, 1989 til 2001', rh: ['ivloa'], alv: true, h: 'Of margar lirfur deyja í einu', x: 'Þetta gerist hjá fólki sem er líka með mjög mikið af augnorminum Loa loa í blóði.', b: 'GG 1456', r: ['ivloa'] },
    { id: 'taugar', n: 'Rugl og meðvitundarleysi', p: [-0.3, 7.4, 0.55], tala: 'Örfá tilfelli', alv: true, h: 'Lyfið kemst inn í heilann', x: 'P-glýkóprótein heldur lyfinu venjulega úti. Mýs án dælunnar þola 100 sinnum minna. Örfáir fæðast án hennar og sumir hundar líka, til dæmis collie.', b: 'GG 1455; RD 121', r: ['ivmus', 'ivabcb'] },
    { id: 'eitrun', n: 'Eitrun af dýralyfi', p: [0.5, 2.9, 0.8], tala: 'Fjölgaði í faraldrinum', alv: true, h: 'Dýralyf eru oft miklu sterkari', x: 'Fólk tók lyfið sjálft gegn COVID-19. Sumir lentu á sjúkrahúsi með rugl, máttleysi, krampa eða lágan blóðþrýsting.', r: ['iveitrun'] },
  ],
  spurn: [
    { q: 'Hvað gerir ívermektín við taugar orma?', o: ['Heldur klóríðgöngum opnum', 'Lokar natríumgöngum', 'Leysir upp mýlið', 'Eykur asetýlkólín'], x: 'Klóríð streymir inn og taugin getur ekki sent boð.', b: 'GG 1455; RD 713', r: ['ivverkun'] },
    { q: 'Hvers vegna lamast fólk ekki af lyfinu?', o: ['Göngin vantar og dæla ver heilann', 'Lyfið fer aldrei í blóðið', 'Magasýran eyðir því', 'Fólk hefur ekkert glútamat'], x: 'Þessi klóríðgöng eru aðeins í hryggleysingjum. P-glýkóprótein heldur lyfinu að auki frá heilanum.', b: 'RD 713; GG 1455', r: ['ivmus'] },
    { q: 'Hvers vegna getur kláðamaur komið aftur eftir meðferð?', o: ['Egg lifa lyfið af', 'Maurinn leggst í dvala í taug', 'Lyfið breytist í fæðu fyrir maurinn', 'Húðin hættir að endurnýja sig'], x: 'Eggin klekjast út eftir að lyfið er farið.', r: ['ivklnat', 'ivklvef'] },
    { q: 'Hvað sýndu rannsóknir á ívermektíni við COVID-19?', o: ['Lítinn eða engan ávinning', 'Færri innlagnir um helming', 'Algjöra vernd', 'Að það drepi veiruna í lungum'], x: 'Það gerði gagn í frumurækt en ekki hjá fólki.', r: ['ivcovid'] },
  ],
}
