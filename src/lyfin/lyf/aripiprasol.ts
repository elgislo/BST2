import { HOFUD, KVID, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, type Braut } from '../gogn'

type P3 = [number, number, number]
const LYF = '#ffb03a', DOP = '#ff7ad0', BOD = '#fff3b0'
const VTA: P3 = [0.04, 6.84, -0.06], NIGRA: P3 = [0.08, 6.85, -0.04]
const THUNG = 'Fólk með þunglyndi sem tók líka þunglyndislyf, í 6 vikur. 176 fengu aripíprasól og 172 lyfleysu.'
const GEDROF: Braut = {
  id: 'gedrof', n: 'Geðrof', litur: DOP, efni: 'Dópamín', upp: { p: VTA, n: 'Miðheili' }, hlutar: ['djupkjarnar'],
  leidir: [[VTA, [0.07, 6.89, 0.1], [0.11, 6.94, 0.22], [0.13, 6.97, 0.3]], [VTA, [0.09, 6.92, 0.08], [0.16, 6.98, 0.18], [0.19, 7.03, 0.27]]],
  mark: [{ p: [0.15, 6.99, 0.29], r: [0.08, 0.08, 0.08], n: 'Randkerfið', hl: 60 }],
  an: { h: 'Of sterk boð', x: 'Í geðrofi losnar of mikið dópamín í þessari braut. Þá fær áreiti of mikið vægi.', b: 'RD 593' },
  med: { h: 'Dauf boð í stað sterkra', x: 'Lyfið tekur sæti dópamíns og gefur veikara boð. Það dregur úr röddum og ranghugmyndum.', b: 'RD 600; GG 430' },
}
const FRAMHEILI: Braut = {
  id: 'framheili', n: 'Framheili', litur: '#b89cff', efni: 'Dópamín', upp: { p: VTA, n: 'Miðheili' }, hlutar: ['ennisblad'],
  leidir: [[VTA, [0.08, 6.92, 0.22], [0.14, 7.02, 0.42], [0.2, 7.12, 0.6]], [VTA, [0.1, 6.98, 0.24], [0.2, 7.2, 0.44], [0.24, 7.4, 0.55]], [VTA, [0.07, 6.9, 0.2], [0.1, 6.98, 0.45], [0.12, 7.06, 0.66]]],
  mark: [{ p: [0.2, 7.18, 0.58], r: [0.14, 0.24, 0.1], n: 'Framheilabörkur', hl: 40 }],
  an: { h: 'Hér geta boðin verið of dauf', x: 'Það er talið tengjast framtaksleysi og sljóum tilfinningum í geðklofa.', b: 'RD 594, 600' },
  med: { h: 'Lyfið heldur lágmarksboði', x: 'Kenningin er að lyfið örvi viðtakana nóg til að þessi einkenni versni ekki.', b: 'RD 600; Me 661' },
}
const HREYFING: Braut = {
  id: 'hreyfing', n: 'Hreyfing', litur: '#ffb0e0', efni: 'Dópamín', upp: { p: NIGRA, n: 'Sortukjarni' }, hlutar: ['djupkjarnar', 'hreyfiborkur'],
  leidir: [[NIGRA, [0.1, 6.92, 0.05], [0.15, 6.99, 0.14], [0.2, 7.04, 0.2]], [NIGRA, [0.12, 6.92, 0], [0.2, 6.98, 0.04], [0.25, 7.03, 0.06]], [[-0.08, 6.85, -0.04], [-0.1, 6.92, 0.05], [-0.15, 6.99, 0.14], [-0.2, 7.04, 0.2]]],
  mark: [{ p: [0.21, 7.04, 0.13], r: [0.09, 0.09, 0.15], n: 'Djúpkjarnar', hl: 40 }, { p: [-0.21, 7.04, 0.13], r: [0.09, 0.09, 0.15] }],
  an: { h: 'Dópamín smyr hreyfingar', x: 'Þessi braut hjálpar til við að hefja hreyfingar og stöðva þær.', b: '249, 253' },
  med: { h: 'Boðin þagna ekki alveg', x: 'Önnur geðrofslyf valda oft stirðleika þegar þau fylla fleiri en 78% viðtakanna. Aripíprasól fyllir um 90% en veldur því sjaldan.', b: 'GG 430', r: ['aripet', 'aripet2'] },
}

export const aripiprasol: Lyfjagogn = {
  id: 'aripiprasol', n: 'Aripíprasól', efni: 'Aripíprasól', serheiti: ['Abilify'], flokkur: 'heili', lina: 'Geðklofi, geðhvörf og þunglyndi', litur: LYF,
  systur: [['Brexpíprazól'], 'RD 597'],
  ferd: [
    munnur('Tafla eða forðasprauta', 'Sprautan fer í vöðva og endist í um mánuð.', ['aripop']),
    { id: 'tharmar', n: 'Þarmar', h: 'Um 87% komast í blóðið', x: 'Mest er af lyfinu í blóði eftir um þrjá tíma.', r: ['ariyfir'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Yfir 99% af lyfinu hanga á próteinum í blóðinu.', ['ariyfir']),
    { id: 'heili', n: 'Heili', h: 'Sest á D2-viðtaka', x: 'Það festist líka við viðtaka fyrir serótónín.', b: 'GG 427', r: ['aripet'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Helmingast á um þremur dögum', x: 'Ensímin CYP2D6 og CYP3A4 breyta lyfinu í annað virkt efni. Hjá fólki með óvirkt CYP2D6 tekur helmingunin um sex daga.', b: 'GG 433', r: ['ariyfir'], vegur: 'lifurslag', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Dauf boð', g: 'vefur', sena: 'Halfbod', horn: { fra: [1.1, 1.3, 13.5], a: [0.45, -0.3, 0] }, h: 'Hvorki kveikt né slökkt', x: 'Aripíprasól er hlutaörvi. Það gefur um fjórðung af boði dópamíns. Eldri lyf slökkva alveg.', b: 'GG 430; RD 600', an: ['Dópamín gefur fullt boð', 'Dópamín sest á D2-viðtaka taugafrumna og kveikir á þeim.', 'RD 593'], lykill: [[DOP, 'Dópamín'], [BOD, 'Boð'], [LYF, 'Aripíprasól', { medLyfi: true }], ['#8fb0c8', 'Eldra geðrofslyf', { medLyfi: true }]], smatt: [['Viðtakarnir þrír eru eins. Raunveruleg bygging D2-viðtakans.', ['quebygg']], ['Hve sterkt boðið er fer eftir því hvaða boðleið í frumunni er mæld.', ['ariselekt']]] },
    { t: 'Viðtakinn', g: 'mark', h: 'Lyfið í vasanum', x: 'Hér situr aripíprasól í 5-HT1A-viðtaka fyrir serótónín. Það kveikir líka á honum að hluta og G-próteinið fer af stað.', b: 'GG 435', r: ['aribygg'], an: ['Viðtakinn bíður', 'Serótónín kveikir á 5-HT1A-viðtakanum. Hann er af sömu ætt og D2-viðtakinn.', 'RD 218, 219'], lykill: [[BOD, 'Boð'], ['#f0a94e', 'G-prótein']], smatt: [['Raunveruleg bygging úr mönnum með aripíprasóli. Engin opin mynd fannst af því í D2-viðtaka.', ['aribygg']]] },
    { t: 'Jafnvægið', g: 'vefur', sena: 'Jafnvaegi', horn: { fra: [1.1, 1.2, 14], a: [0.45, -0.2, 0] }, ked: 'jafn', h: 'Sama lyf, tvenns konar áhrif', x: 'Það dregur úr boðum þar sem þau eru of sterk. Þar sem þau eru of dauf bætir það í.', b: 'Me 661; RD 600', an: ['Ójafnvægi í dópamíni', 'Í geðklofa er talið að of mikið dópamín sé á einum stað í heilanum en of lítið á öðrum.', 'RD 593, 594'], lykill: [[DOP, 'Dópamín'], ['#8fb6e8', 'D2-viðtaki'], [BOD, 'Boð'], [LYF, 'Aripíprasól', { medLyfi: true }]], smatt: 'Þetta er helsta kenningin um verkun lyfsins. Hún er ekki fullsönnuð.' },
    { t: 'Heilinn', g: 'heili' },
    { t: 'Vikurnar', g: 'timi', horn: { fra: [1.6, 7, 6.5], a: [0, 6.7, 0] }, h: 'Lyfið safnast hægt upp', hluti: 'Vikur', timi: { eining: 'vika', max: 8, bil: [
      { fra: 0, x: 'Lyfið er tekið daglega. Meira bætist við en líkaminn nær að losa sig við.', r: ['ariyfir'], lysa: [{ id: 'heili', texti: 'Viðtakar fyllast', hlid: 100 }] },
      { fra: 2, x: 'Eftir um tvær vikur helst magnið stöðugt. Þá er það um fjórfalt meira en fyrsta daginn.', r: ['ariyfir'], lysa: [{ id: 'heili', texti: 'Um 90% viðtaka setnir', hlid: 100 }] },
      { fra: 5, x: 'Töku er hætt. Lyfið er samt í líkamanum í um tvær vikur í viðbót.', r: ['ariyfir'], lysa: [{ id: 'heili', texti: 'Viðtakar losna hægt', hlid: 100 }] },
    ] }, smatt: 'Kúrfan er reiknuð út frá 75 tíma helmingunartíma og er einfölduð.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  brautir: [GEDROF, FRAMHEILI, HREYFING],
  kedjur: { jafn: [['Dópamín er ójafnt í heilanum.', 'Of mikið: áreiti fær of mikið vægi.', 'Of lítið: framtak minnkar.'], ['Lyfið sest á D2-viðtaka á báðum stöðum.', 'Hver viðtaki gefur dauft boð.', 'Sterku boðin dofna.', 'Daufu boðin styrkjast.']] },
  mark: { skra: 'aripiprasol', teg: 'orvi', skali: 0.86, y: 1.35, himna: 1.5, litir: ['#7fb89a', '#2c5e48', '#c4ecd6'], n: ['5-HT1A-viðtaki', [1.2, 0.9, 0.3], 60], inn: [BOD, 'Boð'], lyf: ['Aripíprasól', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'gedrof', n: 'Geðrof', p: [0.3, 7.65, 0.5], hl: 90, lif: ['heili'], m: 'Raddir dofna', an: { h: 'Áreiti fær of mikið vægi', x: 'Í geðklofa getur fólk heyrt raddir eða sannfærst um hluti sem standast ekki.', b: 'RD 592, 593' }, med: { h: 'Minni einkenni en á lyfleysu', x: 'Færri veiktust aftur á lyfinu en á lyfleysu. Margir hættu þó í rannsóknunum svo tölurnar eru óvissar.', r: ['aricoch', 'quenet'] } },
    { id: 'gedhvorf', n: 'Geðhvörf', p: [-0.35, 7.45, 0.6], hl: -90, lif: ['heili'], m: 'Oflæti dvínar', an: { h: 'Oflæti og þunglyndi á víxl', x: 'Í oflæti sefur fólk lítið og tekur áhættu.', b: 'RD 620' }, med: { h: 'Verkar helst á oflæti', x: 'Einkenni oflætis minnkuðu meira en á lyfleysu eftir þrjár vikur.', b: 'GG 420', r: ['arimania', 'quemania'] } },
    { id: 'thung', n: 'Þunglyndi', p: [0.36, 7.05, 0.5], hl: 100, lif: ['heili'], m: 'Með öðru lyfi', an: { h: 'Þunglyndislyf duga ekki alltaf', x: 'Þá er stundum bætt við lyfi sem verkar á annan hátt.', b: 'GG 421' }, med: { h: 'Fleiri losnuðu við einkennin', x: 'Eftir sex vikur voru 37 af 100 nær einkennalausir. Á lyfleysu voru þeir 19. Allir tóku líka þunglyndislyf.', r: ['arithung', 'arithung2'] } },
    { id: 'kippir', n: 'Kippir', p: [0.5, 6.1, 0.4], hl: 90, lif: ['heili'], m: 'Færri kippir', an: { h: 'Tourette-heilkenni', x: 'Kippir í andliti og hálsi og ósjálfráð hljóð koma aftur og aftur. Þeir tengjast djúpkjörnum heilans.', b: 'GG 436' }, med: { h: 'Kippirnir minnka', x: 'Lyfið dró meira úr kippum en lyfleysa. Það getur líka dregið úr pirringi hjá börnum á einhverfurófi.', r: ['aritour', 'arieinhv'] } },
    { id: 'prolaktin', n: 'Prólaktín', p: [0.02, 6.6, 0.18], hl: -110, sv: 'blettur', d: 9, m: 'Hækkar ekki', an: { h: 'Dópamín heldur því niðri', x: 'Dópamín hemur losun prólaktíns úr heiladingli. Það hormón örvar mjólkurmyndun.', b: 'RD 600' }, med: { h: 'Lyfið gerir það líka', x: 'Flest geðrofslyf hækka prólaktín. Aripíprasól lækkar það, líka þegar það er tekið með öðru geðrofslyfi.', b: 'RD 600', r: ['ariprol'] } },
  ],
  auka: [
    { id: 'eird', n: 'Eirðarleysi', p: LAERI, ley: 3, lyf: 18, hopur: THUNG, rh: ['arithung'], h: 'Erfitt að sitja kyrr', x: 'Þetta heitir akatisía. Hún byrjar oftast á fyrstu þremur vikunum. Talið er að dauft boð lyfsins sjálfs geti átt þátt í henni.', b: 'GG 438', r: ['arioryggi'], yfir: 'Oft. Hún var oftast væg eða miðlungsmikil.', ry: ['ariakat'] },
    { id: 'svefn', n: 'Svefnleysi', p: HOFUD, ley: 5, lyf: 9, hopur: THUNG, rh: ['arithung'], h: 'Erfiðara að sofna', x: 'Syfja var líka algengari, 6 á móti 1 af 100. Lyfið lokar H1-viðtökum mun síður en quetíapín og ólanzapín.', b: 'GG 427', r: ['arithung'] },
    { id: 'threyta', n: 'Þreyta', p: [0, 5.2, 0.9], ley: 5, lyf: 9, hopur: THUNG, rh: ['arithung'], h: 'Minni orka', x: 'Ástæðan er ekki vel þekkt.', r: ['arioryggi'] },
    { id: 'sjon', n: 'Óskýr sjón', p: [0.22, 7.02, 0.72], ley: 2, lyf: 7, hopur: THUNG, rh: ['arithung'], h: 'Myndin verður móðukennd', x: 'Þetta sást líka þegar tvær aðrar rannsóknir voru skoðaðar saman.', r: ['arioryggi'] },
    { id: 'haegd', n: 'Hægðatregða', p: KVID, ley: 3, lyf: 6, hopur: THUNG, rh: ['arithung'], h: 'Þarmarnir hægja á sér', x: 'Munurinn var lítill.', r: ['arioryggi'] },
    { id: 'thyngd', n: 'Þyngdaraukning', p: [0.35, 1.3, 0.85], ley: 7, lyf: 17, hopur: 'Fólk með geðklofa sem fékk forðasprautur í 12 vikur. 167 fengu lyfið og 172 lyfleysu.', rh: ['arimanud'], h: 'Minni en af mörgum skyldum lyfjum', x: 'Lyfið er meðal þeirra geðrofslyfja sem hafa minnst áhrif á þyngd og blóðfitu.', b: 'GG 422', r: ['quemeta'] },
    { id: 'hvatir', n: 'Spilafíkn og kaupæði', p: [-0.3, 7.45, 0.5], alv: true, tala: '37 tilkynningar', hopur: 'Í bandarískum gagnagrunni um aukaverkanir 2003 til 2012.', rh: ['arihvat'], h: 'Hvatir sem erfitt er að hemja', x: 'Dópamín stýrir umbun og lyfið örvar D3-viðtaka að hluta. Þetta er sjaldgæft og gögnin eru veik.', b: 'GG 431', r: ['arihvat', 'arihvat2'] },
    { id: 'andlit', n: 'Síðkomnar hreyfingar', p: [0, 6.72, 0.68], tala: '2,6 af 100 á ári', hopur: 'Nýrri geðrofslyf saman, ekki aripíprasól eitt.', rh: ['quetd'], h: 'Ósjálfráðar hreyfingar í andliti', x: 'Þær geta komið eftir langa notkun geðrofslyfja og ganga ekki alltaf til baka.', b: 'RD 599', r: ['quetd'] },
    { id: 'eldri', n: 'Eldra fólk með heilabilun', p: [0.1, 7.35, 0.6], alv: true, ley: 23, lyf: 35, af: 1000, hopur: '5.110 manns með heilabilun í 15 rannsóknum á nýrri geðrofslyfjum, flestar í 10 til 12 vikur. Talan sýnir hve margir létust.', rh: ['queheila'], h: 'Fleiri dóu en á lyfleysu', x: 'Talan á við nokkur geðrofslyf saman, ekki aripíprasól eitt.', r: ['queheila'] },
    { id: 'nms', n: 'Illkynja sefunarheilkenni', p: [0, 3.4, 0.8], alv: true, tala: 'Mjög sjaldgæft', h: 'Hár hiti og stífir vöðvar', x: 'Þetta getur fylgt öllum geðrofslyfjum. Meðvitund skerðist og blóðþrýstingur sveiflast. Það er lífshættulegt og þá á að hringja í 112.', b: 'GG 266, 439; Go 215' },
    { id: 'medganga', n: 'Meðganga', p: [0, 0.35, 0.7], tala: '86 meðgöngur', hopur: 'Bornar saman við 172 meðgöngur án lyfsins.', rh: ['arimed'], h: 'Enginn skýr munur á fæðingargöllum', x: 'Fleiri börn fæddust fyrir tímann eða voru smá. Hópurinn er of lítill til að segja til um ástæðuna.', r: ['arimed'] },
    { id: 'onnur', n: 'Önnur lyf', p: [0.35, 3.1, 0.75], tala: '58% hægari útskilnaður', hopur: 'Hjá 14 heilbrigðum með virkt CYP2D6 sem tóku líka paroxetín.', rh: ['aricyp'], h: 'Paroxetín hægir á niðurbroti', x: 'Paroxetín er þunglyndislyf sem hemur CYP2D6. Þá verður meira af aripíprasóli í blóðinu.', b: 'GG 433', r: ['aricyp'] },
  ],
  spurn: [
    { q: 'Hvað gerir hlutaörvi á D2-viðtaka?', o: ['Gefur veikara boð en dópamín', 'Lokar viðtakanum alveg', 'Eyðir dópamíni', 'Gefur sterkara boð en dópamín'], x: 'Hann tekur sætið af dópamíni og gefur sjálfur dauft boð.', b: 'GG 430; RD 600' },
    { q: 'Aripíprasól fyllir um 90% D2-viðtaka. Hvers vegna stirðna samt fáir?', o: ['Hver viðtaki gefur áfram dauft boð', 'Lyfið kemst ekki í djúpkjarnana', 'Það losnar á nokkrum mínútum', 'Það styrkir vöðvana'], x: 'Önnur geðrofslyf slökkva á viðtakanum. Þá fara margir að stirðna þegar meira en 78% eru setnir.', b: 'GG 430', r: ['aripet'] },
    { q: 'Hvers vegna helst magnið í blóði ekki stöðugt fyrr en eftir um tvær vikur?', o: ['Lyfið helmingast á um þremur dögum', 'Lyfið frásogast ekki fyrst', 'Lifrin framleiðir lyfið', 'Það þarf að virkja það í nýrum'], x: 'Hver skammtur bætist ofan á þann fyrri þangað til jafn mikið fer út og kemur inn.', r: ['ariyfir'] },
    { q: 'Hvað gerir aripíprasól við prólaktín?', o: ['Lækkar það', 'Hækkar það mikið', 'Breytir því í dópamín', 'Lokar viðtaka þess'], x: 'Dópamín hemur prólaktín og lyfið líkir eftir því að hluta. Flest önnur geðrofslyf hækka það.', b: 'RD 600' },
  ],
}
