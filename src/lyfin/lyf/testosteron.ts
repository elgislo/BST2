import { HOFUD, KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#7fb8ff'

export const testosteron: Lyfjagogn = {
  id: 'testosteron', n: 'Testósterón', efni: 'Testósterón', serheiti: [], flokkur: 'hormon', lina: 'Of lítið testósterón', litur: LYF,
  ferd: [
    { id: 'hud', n: 'Húð eða vöðvi', h: 'Gel, plástur eða sprauta', x: 'Ef testósterón er gleypt brýtur lifrin það strax niður. Það er því borið á húðina eða sprautað í vöðva sem forðalyf.', b: 'RD 461, 462', r: ['testrav'], vegur: 'kvidur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Nær allt testósterón í blóðinu er bundið próteinum, mest próteini sem flytur kynhormón.'), b: '367; RD 461' },
    { id: 'frumur', n: 'Frumur', h: 'Breytist í tvö önnur hormón', x: 'Í mörgum vefjum breytir 5α-redúktasi testósteróni í díhýdrótestósterón, sem binst viðtakanum fastar. Í öðrum vefjum verður til estradíól.', b: 'RD 461, 462; GG 1197', vegur: 'frumur', merki: 'Frumur', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'heiladingull', n: 'Heiladingull', h: 'Slekkur á eigin framleiðslu', x: 'Heiladingullinn nemur hormónið og losar minna LH og FSH. Eistun búa þá til minna testósterón og færri sáðfrumur.', b: 'RD 461, 462', vegur: 'heiladingull', fra: 'virkt', til: 'virkt', lif: ['heiladingull', 'undirstuka'] },
    { id: 'lifur', n: 'Lifur', h: 'Hratt niðurbrot', x: 'Laust testósterón helmingast á 10 til 20 mínútum. Lifrin breytir því í andróstenedíón sem verkar lítið.', b: 'RD 461', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Niðurbrotsefni með þvagi', x: 'Um 90% fara út sem niðurbrotsefni.', b: 'RD 461', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónið stýrir genum', x: 'Testósterón sest í vasa andrógenviðtakans inni í frumunni. Viðtakinn losnar þá frá fylgipróteinum, tveir para sig saman, fara inn í kjarnann og setjast á DNA. Fruman les þá önnur gen.', b: 'GG 1197; RD 461', r: ['tesbygg'], an: ['Viðtakinn bíður í frymi', 'Án hormóns halda fylgiprótein andrógenviðtakanum frá DNA. Hann þarf testósterón eða díhýdrótestósterón til að losna.', 'GG 1197; RD 461'], smatt: [['Raunveruleg bygging hormónabindihluta andrógenviðtaka úr mönnum með testósteróni.', ['tesbygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'testosteron', teg: 'kjarni', fylgd: true, skali: 0.86, y: 0.95, litir: ['#7f9bd6', '#36477f', '#cbd8f4'], n: ['Andrógenviðtaki', [-1.35, 1.2, 0.5], -60], inn: ['#7ce0ff', 'RNA'], lyf: ['Testósterón', 60], inni: 'Kjarni frumunnar' },
  ahrif: [
    { id: 'vodvar', n: 'Vöðvar', p: [0.8, 4.2, 0.4], hl: 90, lif: [], d: 8, m: 'Meiri vöðvar og kraftur', an: { h: 'Of lítið testósterón', x: 'Eistun búa til of lítið hormón, eða heiladingullinn sendir ekki boðin.', b: 'RD 462' }, med: { h: 'Prótein byggist upp', x: 'Vöðvarnir stækka og styrkjast. Hluti af þyngdaraukningunni er vatn sem líkaminn heldur í.', b: 'RD 461; GG 1197' } },
    { id: 'kyn', n: 'Kynþroski', p: HOFUD, hl: -90, lif: [], m: 'Skegg, dýpri rödd, kynhvöt', med: { h: 'Karlkyns einkenni', x: 'Á kynþroskaskeiði vex hár í andliti, holhönd og á kynfærum og röddin dýpkar. Fullorðnir finna oft fyrir meiri orku og kynhvöt.', b: 'RD 461' } },
    { id: 'bein', n: 'Bein', p: [0.35, -2.4, 0.4], hl: 90, lif: [], m: 'Þéttari bein', med: { h: 'Vaxtarlínur lokast', x: 'Beinin þéttast. Hjá börnum lokast vaxtarlínurnar fyrr, svo þau verða lægri en þau hefðu orðið.', b: 'RD 461; GG 1197' } },
  ],
  auka: [
    { id: 'blod', n: 'Rauð blóðkorn', p: HJ, tala: 'Ef of mikið', h: 'Of mörg rauð blóðkorn', x: 'Testósterón örvar myndun rauðra blóðkorna. Of stór skammtur getur gert blóðið of þykkt.', b: 'GG 1197, 1203' },
    { id: 'saed', n: 'Frjósemi', p: KVID, tala: 'Algengt', h: 'Færri sáðfrumur', x: 'Heiladingullinn losar minna LH og FSH og eistun búa til færri sáðfrumur.', b: 'RD 461' },
    { id: 'baulur', n: 'Húðin', p: [0.05, 7.0, 0.8], tala: 'Algengt', h: 'Bólur', x: 'Fitukirtlar húðarinnar verða virkari.', b: 'RD 461' },
    { id: 'hjarta', n: 'Hjartað', p: [0.3, 4.0, 0.6], tala: 'Óvíst', h: 'Ekki fleiri hjartaáföll', x: 'Í rannsókn á 5.246 körlum í áhættu fengu jafn margir hjartaáfall eða heilablóðfall á testósteróni og lyfleysu. Gáttatif, bráður nýrnaskaði og blóðtappi í lungum voru þó algengari.', r: ['testrav'] },
  ],
  spurn: [
    { q: 'Hvers vegna er testósterón ekki gleypt?', o: ['Lifrin brýtur það strax niður', 'Það ertir magann', 'Það er prótein', 'Það frásogast of hratt'], x: 'Það er gefið á húð eða í vöðva.', b: 'RD 461' },
    { q: 'Hvers vegna fækkar sáðfrumum á testósteróni?', o: ['Heiladingullinn losar minna LH og FSH', 'Hormónið drepur sáðfrumur', 'Eistun stækka', 'Lifrin brýtur sáðfrumur niður'], x: 'Hormónið slekkur á eigin framleiðslu í eistunum.', b: 'RD 461' },
    { q: 'Í hvað breytir 5α-redúktasi testósteróni?', o: ['Díhýdrótestósterón', 'Estradíól', 'Kortisól', 'Andróstenedíón'], x: 'Það binst andrógenviðtakanum fastar.', b: 'RD 462' },
  ],
}
