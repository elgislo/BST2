import { hjarta } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#ff9ad0', PD1 = '#f0605a', PDL = '#e8b04a', TV = '#6aa8f0', BUT = '#ffe14a', MHC = '#b07ac8'
const HORN = { fra: [0.8, 0.8, 14] as [number, number, number], a: [0.4, 0, 0] as [number, number, number] }
const HOP = '969 manns eftir skurðaðgerð á sortuæxli. Helmingurinn fékk lyfið í allt að eitt ár.'

export const pembrolizumab: Lyfjagogn = {
  id: 'pembrolizumab', n: 'Pembrólízúmab', efni: 'Pembrólízúmab', serheiti: ['Keytruda'], flokkur: 'krabbi', lina: 'Sortuæxli, lungnakrabbamein og fleiri krabbamein', litur: LYF,
  systur: [['Nívólúmab', 'Atesólízúmab', 'Cemiplímab'], 'RD 721', ['cemiplcscc']],
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið hægt í æð', x: 'Lyfið er mótefni, stórt prótein sem maginn myndi melta. Í rannsóknum var það oftast gefið á þriggja vikna fresti.', b: 'RD 72', r: ['pemauk'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Mótefnið er lengi í blóðinu og síast hægt út í vefina.', ['pempk']),
    { id: 'mein', n: 'T-frumur', h: 'Sest á T-frumur', x: 'Lyfið snertir ekki krabbameinið sjálft. Það binst PD-1, sem situr á T-frumunum í meininu, eitlunum og blóðinu.', b: 'Ja 288, 727', r: ['pemfab'], vegur: 'frumur', merki: 'T-frumur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'nidur', n: 'Niðurbrot', h: 'Helmingast á um 4 vikum', x: 'Frumur melta mótefnið smám saman.', r: ['pempk'], vegur: 'frumur', merki: 'Blóðrás', fra: 'virkt', til: 'ovirkt', lif: ['hjarta'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Bremsan', g: 'vefur', sena: 'Bremsan', ked: 'bremsa', horn: HORN, h: 'Mótefnið sest á bremsuna', x: 'PD-L1 kemst ekki lengur að PD-1. Bremsuensímið SHP2 losnar frá og boðin berast inn í kjarna T-frumunnar.', b: 'Ja 288, 727', r: ['pemfab', 'pemcd28'], an: ['Krabbameinið stígur á bremsuna', 'T-fruman þekkir bút úr krabbameininu. En fruman heldur PD-L1 að PD-1 og T-fruman fær að vita að hún eigi að hætta.', 'Ja 288, 719', ['pempar', 'pemcd28']], lykill: [[TV, 'T-frumuviðtaki'], [MHC, 'MHC-sameind'], [BUT, 'Bútur úr meininu'], [PD1, 'PD-1'], [PDL, 'PD-L1'], [LYF, 'Pembrólízúmab', { medLyfi: true }]], smatt: [['Raunverulegar byggingar. Hlutar í og við himnurnar eru einfaldaðir og SHP2 er kúla.', ['pembygg', 'pempar', 'pemfab', 'pemtcr']]] },
    { t: 'Drápið', g: 'vefur', sena: 'Drapid', hluti: 'Lifun', horn: { fra: [0.8, 0.6, 14], a: [0.4, 0, 0] }, h: 'T-frumurnar vakna', x: 'Þær skipta sér og losa drápskorn í meinið. Nýjar T-frumur bætast við. Þetta tekur vikur eða mánuði og gerist aðeins hjá hluta fólks.', b: 'Ja 390, 727', r: ['pemnyjar', 'pemthreyt'], an: ['T-frumurnar eru þreyttar', 'Þær eru komnar í meinið og þekkja það. En þegar þær rekast á sama bútinn vikum saman fyllist himnan af PD-1 og þær hætta að drepa.', 'Ja 571', ['pemthreyt']], lykill: [['#c04a8a', 'Krabbameinsfruma'], [TV, 'T-drápsfruma'], [PD1, 'PD-1'], ['#ff7a4a', 'Drápskorn', { medLyfi: true }], [LYF, 'Pembrólízúmab', { medLyfi: true }]], smatt: [['Súlurnar sýna fólk sem hafði farið í aðgerð vegna sortuæxlis með meinvörp í eitlum. Meinið hverfur ekki alltaf eins og hér.', ['pemsort']]] },
    { t: 'Bútarnir', g: 'vefur', sena: 'Butarnir', hluti: 'Svorun', rofi: ['Fáar stökkbreytingar', 'Margar stökkbreytingar'], horn: { fra: [0.8, 0.6, 14], a: [0.4, 0, 0] }, h: 'Auðþekkt krabbamein', x: 'Sum krabbamein geta ekki lagað villur í DNA. Þau safna þúsundum stökkbreytinga og sýna marga framandi búta. Þar svara fleiri lyfinu.', b: 'Ja 719', r: ['pemmmr', 'pemmmr2'], an: ['Fruman lítur eðlilega út', 'Á MHC-sameindunum eru mest bútar úr eigin próteinum. Þá er lítið fyrir T-frumur að þekkja og lyfið hefur minna að losa um.', 'Ja 719', ['pemmmr']], lykill: [[MHC, 'MHC-sameind'], ['#8a90a4', 'Eigin bútur'], [BUT, 'Framandi bútur'], [TV, 'T-fruma']], smatt: [['Lítil rannsókn á fólki með dreift krabbamein í ristli eða endaþarmi. Fjöldi búta í líkaninu er til skýringar.', ['pemmmr']]] },
    { t: 'Skjaldkirtillinn', g: 'vefur', sena: 'Kirtillinn', ked: 'kirtill', horn: { fra: [0.6, 0.8, 14.5], a: [0.3, 0, 0] }, h: 'Vörnin ræðst á eigin vef', x: 'Bremsan ver líka heilbrigðan vef. Þegar hún fer af geta T-frumur eytt frumum skjaldkirtilsins. Oft lekur hormón fyrst út og síðan verður of lítið af því.', b: 'Ja 288', r: ['pemskj', 'pemskj2'], an: ['Bremsan heldur friðinn', 'Mýs án PD-1 fá smám saman sjálfsofnæmi.', 'Ja 288'], lykill: [['#e08a9a', 'Eggbúsfruma'], ['#f0a83a', 'Forði af hormóni'], ['#8f7ae8', 'T-fruma', { medLyfi: true }]], smatt: 'Sama sena og er notuð um Hashimoto í kaflanum um skjaldkirtilinn. Þar gera mótefni meira en hér.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    bremsa: [['T-fruman þekkir bútinn.', 'PD-L1 sest á PD-1.', 'SHP2 slekkur á boðunum.', 'T-fruman gerir ekkert.'], ['Mótefnið sest á PD-1.', 'PD-L1 kemst ekki að.', 'Boðin berast í kjarnann.', 'T-fruman drepur.']],
    kirtill: [['PD-1 heldur T-frumum rólegum.', 'Hormónið er í jafnvægi.'], ['Bremsan fer af T-frumum.', 'Þær ráðast á eggbúin.', 'Hormón lekur út.', 'Kirtillinn verður vanvirkur.']],
  },
  ahrif: [
    { id: 'hud', n: 'Sortuæxli', p: [0.95, 3.6, 0.6], hl: 90, sv: 'blettur', m: 'Fleiri lifa í tíu ár', an: { h: 'Dreift mein var oftast banvænt', x: 'T-frumur eru í meininu en bremsan er á.', b: 'Ja 727' }, med: { h: 'Um þriðjungur lifir í tíu ár', x: '34 af 100 með dreift sortuæxli voru á lífi eftir tíu ár, en 24 af 100 sem fengu ípílímúmab, sem losar aðra bremsu.', r: ['pemtiu'] } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -90, lif: ['lungu'], m: 'Fleiri lifa í fimm ár', an: { h: 'Mikið af PD-L1', x: 'Sum lungnakrabbamein þekja sig með PD-L1.', b: 'Ja 719', r: ['pemlung'] }, med: { h: '32 af 100 á lífi eftir 5 ár', x: 'Það voru 16 af 100 af þeim sem byrjuðu á frumudrepandi lyfjum. Allir voru með dreift mein og mikið PD-L1.', r: ['pemlung'] } },
    { id: 'nyra', n: 'Nýra', p: [0.75, 2.55, 0.1], hl: 90, d: 8, m: 'Kemur sjaldnar aftur', med: { h: 'Eftir skurðaðgerð', x: '61 af 100 var laus við nýrnakrabbamein eftir fimm ár, en 52 af 100 með lyfleysu.', r: ['pemnyra'] } },
    { id: 'blod', n: 'Blóð', p: [0.5, 2.0, 0.9], hl: 90, m: 'Nýjar T-frumur berast að', med: { h: 'Nýir hópar T-frumna', x: 'Eftir meðferð voru margar T-frumur í húðkrabbameini líklega nýkomnar þangað. Gömlu þreyttu frumurnar voru ekki einar að verki.', r: ['pemnyjar'] } },
    { id: 'tarmar', n: 'Ristill', p: [0, 1, 0.9], hl: 90, m: 'Virkar á sum mein', an: { h: 'Flest hafa fáa framandi búta', x: 'T-frumur finna þá lítið.', r: ['pemmmr'] }, med: { h: 'Virkar þar sem DNA-viðgerð bilar', x: 'Í slíkum krabbameinum, af tólf gerðum, minnkaði æxlið hjá um helmingi fólks.', r: ['pemmmr2'] } },
  ],
  auka: [
    { id: 'kladi', n: 'Kláði', p: [-0.75, 4.35, 0.75], ley: 11, lyf: 25, hopur: HOP, h: 'Algengasta aukaverkunin', x: 'Útbrot komu hjá 16 af 100 með lyfinu og 7 af 100 með lyfleysu.', r: ['pemauk2'] },
    { id: 'nidurgangur', n: 'Niðurgangur', p: [0, 1, 0.9], ley: 12, lyf: 19, hopur: HOP, h: 'Oftast vægur', x: 'Ef hann er mikill getur ristillinn verið bólginn.', r: ['pemauk2'] },
    { id: 'lidir', n: 'Liðverkir', p: [2.1, 0.2, 0.5], ley: 8, lyf: 16, hopur: HOP, h: 'Vöðvaverkir fylgja stundum', x: 'Þeir koma líka hjá þeim sem fá lyfleysu, en sjaldnar.', r: ['pemauk2'] },
    { id: 'vanvirkur', n: 'Vanvirkur skjaldkirtill', p: [0.05, 5.25, 0.6], ley: 4, lyf: 17, hopur: HOP, h: 'Þreyta, kuldi og þyngdaraukning', x: 'Ofvirkni kom hjá 11 af 100 og er oft undanfari vanvirkni.', r: ['pemauk2', 'pemskj2'] },
    { id: 'lungnabolga', n: 'Lungnabólga án sýkingar', p: [-0.95, 3.9, 0.4], alv: true, tala: 'Sjaldgæft', h: 'T-frumur í lungunum', x: 'Hósti og mæði geta verið merki. Þetta var algengasta orsökin þegar lyf af þessari gerð leiddu til dauða.', r: ['pemdau'] },
    { id: 'ristilbolga', n: 'Ristilbólga', p: [0.45, 0.9, 0.8], alv: true, tala: '4 af 100', hopur: HOP, rh: ['pemauk2'], h: 'Mikill niðurgangur eða blóð', x: 'Það var 1 af 100 með lyfleysu. Stundum þarf sykurstera til að slá á bólguna.', r: ['pemauk2', 'pemauk'] },
    { id: 'hjartabolga', n: 'Hjartavöðvabólga', p: [0.25, 4.3, 0.6], alv: true, tala: 'Mjög sjaldgæft', h: 'Hættulegasta aukaverkunin', x: 'Um 4 af hverjum 10 sem fengu hana dóu. Hún kemur oftast snemma í meðferðinni.', r: ['pemdau', 'pemhj'] },
    { id: 'hormon', n: 'Aðrir hormónakirtlar', p: [0.05, 6.55, 0.2], alv: true, tala: '3 af 100', hopur: HOP, rh: ['pemauk2'], h: 'Nýrnahettur eða heiladingull', x: 'Hvort um sig kom hjá um 3 af 100 og engum með lyfleysu. Líkaminn getur þá vantað kortisól. Sykursýki af tegund 1 kemur líka fyrir.', r: ['pemauk2', 'pemsort'] },
    { id: 'fostur', n: 'Á meðgöngu', p: [0, 0.35, 0.7], alv: true, tala: 'Lítið vitað', h: 'Reynslan er lítil', x: 'Í 91 tilkynningu um lyf af þessari gerð sást ekki meira af fósturskaða en af öðrum krabbameinslyfjum. Einstaka barn fékk þó ónæmisviðbrögð.', r: ['pemmedg'] },
  ],
  spurn: [
    { q: 'Á hvaða frumur sest pembrólízúmab?', o: ['T-frumur', 'Krabbameinsfrumur', 'Rauð blóðkorn', 'Blóðflögur'], x: 'PD-1 er á T-frumum sem hafa verið virkjaðar.', b: 'Ja 288, 727' },
    { q: 'Hvað gerist þegar PD-L1 sest á PD-1?', o: ['T-fruman hemst', 'T-fruman skiptir sér hraðar', 'Krabbameinsfruman deyr', 'Mótefni myndast'], x: 'PD-1 kallar á ensímið SHP2 sem slekkur á boðunum.', b: 'Ja 288', r: ['pemcd28'] },
    { q: 'Hvers vegna svara krabbamein með margar stökkbreytingar oftar?', o: ['Þau sýna fleiri framandi búta', 'Þau vaxa hægar', 'Þau eru með færri æðar', 'Þau binda lyfið sjálf'], x: 'T-frumur þekkja búta úr stökkbreyttum próteinum á MHC-sameindum.', b: 'Ja 719', r: ['pemmmr2'] },
    { q: 'Hvers vegna getur lyfið valdið bólgu í skjaldkirtli?', o: ['PD-1 ver líka heilbrigðan vef', 'Lyfið inniheldur joð', 'Lyfið líkist TSH', 'Lyfið stíflar æðar til kirtilsins'], x: 'Mýs án PD-1 fá smám saman sjálfsofnæmi.', b: 'Ja 288', r: ['pemskj'] },
  ],
}
