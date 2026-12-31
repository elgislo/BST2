import { HOFUD, KVID, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta, munnur, SMA } from '../gogn'

const LYF = '#b4e83c', HEILI: [number, number, number] = [0.05, 7.4, 0.6], MILTA: [number, number, number] = [0.95, 2.75, 0.2]

export const artemeter: Lyfjagogn = {
  id: 'artemeter', n: 'Artemeter', efni: 'Artemeter með lúmefantríni', serheiti: ['Coartem', 'Riamet'], flokkur: 'syking', lina: 'Malaría', litur: LYF,
  systur: [['Artesúnat', 'Díhýdróartemisínín', 'Píperakín'], 'RD 704; GG 1396'],
  ferd: [
    munnur('Tvö lyf í einni töflu', 'Artemeter er alltaf með öðru malaríulyfi, oftast lúmefantríni.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Fita hjálpar lyfjunum inn', x: 'Bæði leysast í fitu. Með sojamjólk fór fimm sinnum meira af lúmefantríni í blóðið en á fastandi maga.', b: 'GG 1389, 1395', r: ['artfita'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Breytist í annað virkt efni', x: 'Ensímin CYP2B6 og CYP3A4 breyta artemeter í díhýdróartemisínín. Það drepur sníkjudýrið líka.', b: 'GG 1396; RD 704', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Mest er af artemeter í blóði eftir um tvo tíma.', ['artpk']),
    { id: 'frumur', n: 'Sýkt blóðkorn', h: 'Lyfið safnast í sýktu kornin', x: 'Artemeter er farið eftir fáeina klukkutíma. Lúmefantrín helmingast á þremur til fjórum dögum og tekur við þeim sníkjudýrum sem eftir eru.', b: 'GG 1396; RD 704', r: ['artpk'], vegur: 'frumur', fra: 'virkt', til: 'ovirkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Rauðkornið', g: 'vefur', sena: 'Raudkornid', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'korn', h: 'Sníkjudýrið deyr ungt', x: 'Lyfið drepur sníkjudýrið áður en það nær að skipta sér. Miltað nær leifunum út og kornið fer aftur í blóðið.', b: 'GG 1395', r: ['artklar'], an: ['48 klukkustundir í blóðkorni', 'Malaríusníkillinn étur blóðrauðann og skiptir sér í 8 til 32 frumur. Þá springur kornið. Hitinn kemur í köstum.', 'GG 1384, 1385', ['arthem']], lykill: [['#d83a40', 'Rautt blóðkorn'], ['#5f86d8', 'Sníkjudýr'], ['#c03c98', 'Kjarni þess'], ['#6a4020', 'Brúnn kristall'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Kornið er sýnt gegnsætt. ', []], ['Á köntunum eru heilbrigð blóðkorn.', []]] },
    { t: 'Járnið', g: 'vefur', sena: 'Jarnid', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'jarn', h: 'Járnið kveikir á lyfinu', x: 'Í lyfinu er brú úr tveimur súrefnisatómum. Járnið í hemi slítur hana. Bútarnir festast við hem og við meira en hundrað prótein sníkjudýrsins.', b: 'GG 1395; RD 704', r: ['artprot'], an: ['Blóðrauði í matinn', 'Ensím klippa blóðrauðann í súrri bólu. Hem losnar og er eitrað. Sníkjudýrið staflar því í brúna kristalla.', 'GG 1395', ['arthem']], lykill: [['#c8565a', 'Blóðrauði'], ['#6a8ad8', 'Ensím, plasmepsín II'], ['#a8322a', 'Hem'], ['#ff8a3a', 'Járn'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Raunveruleg bygging blóðrauða og ensíms. Hem og lyfið eru sýnd stærri en próteinin. Kristallinn er einfaldaður. ', []], ['Ensímið á myndinni er eitt þeirra sem lyfið festist við.', ['artprot']]] },
    { t: 'Háræðin', g: 'vefur', sena: 'Haraedin', horn: { fra: [0.8, 0.8, 14.5], a: [0.4, 0, 0] }, ked: 'aed', h: 'Æðin opnast aftur', x: 'Sníkjudýrin deyja á sínum stað og sýktu kornin leysast hægt upp. Ung sníkjudýr deyja áður en kornin fara að festast.', r: ['artklar'], an: ['Sýkt korn festast í heilanum', 'Sníkjudýrið setur límprótein á yfirborð kornsins. Það festist við æðavegginn og sleppur þannig við miltað. Blóðið kemst illa framhjá.', 'GG 1384, 1385', ['artheili']], lykill: [['#a8303c', 'Sýkt blóðkorn'], ['#cc2a34', 'Heilbrigt blóðkorn'], ['#7fd0ff', 'Súrefni'], ['#c8a6e0', 'Taugafruma'], [LYF, 'Lyfið', { medLyfi: true }]], smatt: [['Við alvarlega malaríu er gefið skylt lyf í æð, artesúnat. Tíminn er mjög styttur á myndinni.', []]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    korn: [['Sníkjudýrið fer inn í kornið.', 'Það étur blóðrauðann.', 'Það skiptir sér.', 'Kornið springur og fleiri sýkjast.'], ['Lyfið berst inn í kornið.', 'Sníkjudýrið deyr ungt.', 'Miltað nær leifunum út.', 'Kornið lifir áfram, þó skemur.']],
    jarn: [['Ensím klippa blóðrauðann.', 'Hem losnar með járni í.', 'Hem er eitrað.', 'Því er staflað í kristalla.'], ['Lyfið kemur að járninu.', 'Súrefnisbrúin rofnar.', 'Bútarnir festast við prótein.', 'Sníkjudýrið deyr.']],
    aed: [['Límprótein kemur á yfirborðið.', 'Kornið festist við æðavegginn.', 'Blóðið rennur hægar.', 'Heilinn fær minna súrefni.'], ['Sníkjudýrin deyja.', 'Sýktu kornin leysast upp.', 'Færri ný korn festast.', 'Blóðið rennur aftur.']],
  },
  ahrif: [
    { id: 'blod', n: 'Blóð', p: HJ, hl: 90, lif: ['hjarta'], m: 'Sníkjudýrin hverfa hratt', an: { h: 'Fjöldinn sex- til tífaldast', x: 'Það gerist á hverjum tveimur sólarhringum hjá fólki sem hefur ekki byggt upp varnir.', r: ['artklar'] }, med: { h: 'Tíuþúsund sinnum færri á tveimur dögum', x: 'Um 97 af 100 voru lausir við sýkinguna eftir 28 daga í 39 rannsóknum í Afríku.', b: 'GG 1395', r: ['artafr'] } },
    { id: 'hiti', n: 'Hiti', p: HOFUD, hl: -90, m: 'Hitinn fellur á þremur dögum', an: { h: 'Hár hiti og hrollur', x: 'Slæmur höfuðverkur kemur oft fyrst. Um 282 milljónir sýktust árið 2024 og um 610.000 dóu.', b: 'GG 1385', r: ['artmoz'] }, med: { h: 'Meira en 94 af 100 hitalausir', x: 'Það var á þriðja degi meðferðar.', r: ['artafr'] } },
    { id: 'heili', n: 'Heili', p: HEILI, hl: 90, lif: ['heili'], m: 'Færri dauðsföll', an: { h: 'Malaría í heila', x: 'Sýkt blóðkorn stífla grannar æðar. Fólk fær krampa eða missir meðvitund.', b: 'GG 1384, 1385', r: ['artheili'] }, med: { h: '85 af 1000 börnum dóu, ekki 109', x: 'Þetta voru mjög veik börn sem fengu artesúnat í æð eða stungu. Hin fengu eldra lyfið kínín.', r: ['artaqua'] } },
    { id: 'milta', n: 'Milta', p: MILTA, hl: 90, lif: ['milta'], m: 'Hreinsar kornin', an: { h: 'Miltað stækkar', x: 'Það síar stíf og sýkt blóðkorn úr blóðinu.', r: ['artklar'] }, med: { h: 'Kornin fara aftur í blóðið', x: 'Þau lifa þó skemur en önnur.', r: ['artklar', 'artblod'] } },
    { id: 'fluga', n: 'Húð', p: [1.8, 1.2, 0.4], hl: -70, sv: 'blettur', d: 9, m: 'Færri moskítóflugur smitast', an: { h: 'Flugan sýkist af manninum', x: 'Sum sníkjudýr verða að kynformum. Þau þroskast áfram í flugunni sem sýgur blóðið.', b: 'GG 1384' }, med: { h: '97% færri flugur sýktust', x: 'Munurinn sást innan tveggja sólarhringa frá fyrstu töflu.', b: 'GG 1385', r: ['artfluga'] } },
    { id: 'fostur', n: 'Meðganga', p: [-0.1, -0.1, 0.25], hl: -80, lif: ['leg'], m: 'Færri áföll en á kíníni', an: { h: 'Sýkt korn festast í fylgjunni', x: 'Það getur valdið fósturláti og lágri fæðingarþyngd.', b: 'GG 1385' }, med: { h: 'Áföll hjá 48 af 1000, ekki 92', x: 'Fósturlát, andvana fæðing eða alvarlegur galli eftir meðferð snemma á meðgöngu. Hinar fengu kínín.', r: ['artfostur'] } },
    { id: 'lifur', n: 'Lifur', p: [-0.6, 2.7, 0.75], hl: -90, lif: ['lifur'], m: 'Sofandi sníklar lifa', an: { h: 'Sumar tegundir sofa í lifrinni', x: 'P. vivax og P. ovale geta vaknað löngu síðar og valdið nýju kasti.', b: 'GG 1384' }, med: { h: 'Þau lifa lyfið af', x: 'Annað lyf þarf á þau.', b: 'RD 704' } },
  ],
  auka: [
    { id: 'hofud', n: 'Höfuðverkur og svimi', p: HOFUD, tala: 'Höfuðverkur 56, svimi 39 af 100', hopur: 'Fullorðnir með malaríu, án samanburðar við lyfleysu', rh: ['artoryggi'], h: 'Líkist veikinni sjálfri', x: 'Malaría veldur þessu líka. Því sést illa hvað kemur af lyfinu.', b: 'GG 1385, 1389', r: ['artoryggi'] },
    { id: 'lidir', n: 'Lystarleysi, slappleiki og liðverkir', p: LAERI, tala: 'Meðal þess algengasta', hopur: 'Fullorðnir með malaríu', rh: ['artoryggi'], h: 'Gengur yfir með veikinni', x: 'Þessi einkenni fylgja malaríu líka.', b: 'GG 1385, 1389', r: ['artoryggi'] },
    { id: 'utbrot', n: 'Útbrot', p: [-0.75, 4.35, 0.75], tala: 'Um 3 af 100', hopur: 'Fullorðnir með malaríu', rh: ['artoryggi'], h: 'Oftast væg', x: 'Alvarlegt ofnæmi fyrir lyfjum af þessari ætt er sjaldgæft, um 1 af 3000.', b: 'GG 1396', r: ['artoryggi'] },
    { id: 'qt', n: 'Lengra QT-bil', p: HJ, tala: 'Mældist í hjartariti', hopur: '2091 sjúklingur í Afríku', rh: ['artqt'], h: 'Hjartað er lengur að hlaða sig', x: 'Engar hættulegar hjartsláttartruflanir komu fram í rannsókninni.', r: ['artqt'] },
    { id: 'hvit', n: 'Færri daufkyrningar', p: [-0.95, 3.9, 0.4], tala: 'Gengur til baka', h: 'Blóðgildi breytast um tíma', x: 'Ungum rauðum blóðkornum fækkar líka og lifrarensím geta hækkað.', b: 'GG 1396' },
    { id: 'lysa', n: 'Blóðkorn springa síðar', p: [0.95, 2.75, 0.2], tala: '13 af 60 eftir artesúnat í æð', hopur: 'Ferðafólk með alvarlega malaríu', rh: ['artblod'], alv: true, h: 'Blóðleysi eftir að veikin er farin', x: 'Korn sem miltað hreinsaði lifa skemur og springa mörg í einu. Þessu hefur líka verið lýst eftir töflurnar, en aðeins í fáum tilfellum.', r: ['artblod', 'arttofl'] },
    { id: 'rif', n: 'Milliverkun við rífampisín', p: KVID, tala: '59% minna lúmefantrín í blóði', hopur: 'Fólk á berklalyfjum', rh: ['artmilli'], alv: true, h: 'Ensím brjóta lyfið hraðar niður', x: 'Rífampisín eykur CYP3A4. Þá getur of lítið verið eftir af lúmefantríni til að klára sýkinguna.', r: ['artmilli'] },
  ],
  spurn: [
    { q: 'Hvað kveikir á artemeter inni í sníkjudýrinu?', o: ['Járn í hemi', 'Magasýra', 'Súrefni úr lungum', 'Mótefni'], x: 'Járnið slítur súrefnisbrúna í lyfinu. Bútarnir festast við prótein.', b: 'GG 1395; RD 704', r: ['artprot'] },
    { q: 'Hvers vegna er artemeter gefið með lúmefantríni?', o: ['Artemeter hverfur fljótt en hitt varir lengi', 'Lúmefantrín ver magann', 'Artemeter er óvirkt eitt og sér', 'Lúmefantrín lækkar hitann'], x: 'Lúmefantrín drepur þau sníkjudýr sem eftir eru og minnkar líkur á ónæmi.', b: 'GG 1395, 1396', r: ['artpk'] },
    { q: 'Hvernig verða sníkjudýr minna næm fyrir lyfinu?', o: ['Þau taka inn minni blóðrauða', 'Þau flytja sig í taugar', 'Þau hætta að nota járn í DNA', 'Þau búa til mótefni'], x: 'Breyting í próteininu Kelch13 gerir þetta. Þá losnar minna hem og minna af lyfinu verður virkt. Slík sníkjudýr finnast nú í austurhluta Afríku.', r: ['artkelch', 'artonaemi', 'artuganda'] },
    { q: 'Hvers vegna festast sýkt blóðkorn við æðaveggi?', o: ['Sníkjudýrið setur límprótein á kornið', 'Kornin missa járnið', 'Æðin þrengist af kulda', 'Blóðflögur éta þau'], x: 'Þannig sleppur sníkjudýrið við miltað. Í heila getur þetta stíflað háræðar.', b: 'GG 1384', r: ['artheili'] },
  ],
}
