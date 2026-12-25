import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#a03c30', 'Nýrnabörkur'], ['#d8a840', 'Æxli'], ['#c02830', 'Nýjar æðar'], ['#4c62b0', 'Bláæð'], ['#f08c30', 'HIF']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const nyrnakrabbamein: Sjukdomur = {
  id: 'nyrnakrabbamein', n: 'Nýrnakrabbamein', flokkur: 'krabbi', lina: 'Æðaríkt æxli sem finnst oft fyrir tilviljun', litur: '#d8a840', leit: 'krabbamein í nýra renal cell carcinoma tærfrumukrabbamein VHL HIF blóð í þvagi RCC kidney cancer',
  hvar: {
    h: 'Í berki nýrans', x: 'Það vex úr frumum í pípunum sem vinna þvagið. Smelltu á stað.', b: 'Ro 547; Gr 381',
    stadir: [
      { id: 'nyra', n: 'Nýra', p: [0.75, 1.8, 0.1], hl: 90, lif: ['nyru'], d: 10, m: 'Æxli í berkinum', an: { h: 'Síar blóð og myndar þvag', x: 'Blóðið er síað og efnin sem líkaminn þarf eru tekin aftur upp.', b: '503' }, med: { h: 'Kúlulaga hnútur', x: 'Æxlið getur orðið margir sentimetrar áður en nokkuð finnst.', b: 'Ro 548' } },
      { id: 'lungu', n: 'Lungu', p: [-0.55, 3.75, 0.45], hl: -90, lif: ['lungu'], m: 'Algengustu meinvörpin', med: { h: 'Blóðið fer þangað næst', x: 'Frumur berast úr nýrnabláæð um neðri holæð og hjarta til lungna.', b: 'Gr 381', r: ['nyk_jama'] } },
      { id: 'bladra', n: 'Þvagblaðra', p: [0.1, -0.35, 0.5], hl: 100, sv: 'blettur', d: 9, m: 'Blóð í þvagi', med: { h: 'Blóðið berst með þvaginu', x: 'Stundum sést það með berum augum.', b: 'Gr 381', r: ['nyk_jama'] } },
    ],
  },
  bilun: {
    sena: 'Nyrnakrabbinn', horn: HORN, lykill: LYKILL,
    heil: { h: 'VHL-próteinið heldur vexti í skefjum', x: 'Það sér til þess að HIF sé brotið niður jafnóðum.', b: 'Ro 547', r: ['nyk_jama'] },
    sjuk: { h: 'Fruman hagar sér eins og hana vanti súrefni', x: 'Án VHL safnast HIF upp. Það kallar á nýjar æðar og æxlið vex.', b: 'Ro 547', r: ['nyk_jama'] },
  },
  framvinda: {
    sena: 'Nyrnakrabbinn', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Heilt nýra', x: 'Um fimmtungur til fjórðungur blóðsins frá hjartanu fer um nýrun í hvíld.', b: '506' },
      { n: 'Hnútur', h: 'Finnst oft á mynd af öðru', x: '37 til 61% finnast fyrir tilviljun. Allt að fimmtungur lítilla hnúta er góðkynja.', r: ['nyk_jama'] },
      { n: 'Æxli', h: 'Gult af fitu', x: 'Frumurnar eru oft fullar af fitu og sykurforða. Þess vegna virðast þær tærar í smásjá.', b: 'Ro 548' },
      { n: 'Vöxtur', h: 'Út fyrir nýrað', x: 'Æxlið getur vaxið út í þvagvegina og blætt í þvagið.', b: 'Ro 548; Gr 381' },
      { n: 'Í bláæð', h: 'Með æðinni í átt að hjarta', x: 'Æxlið vex stundum inn í nýrnabláæðina og áfram upp neðri holæð.', b: 'Ro 548; Gr 381' },
    ],
    smatt: 'Flestir eru 60 til 70 ára. Reykingar, háþrýstingur og offita auka hættuna. Um 70 af hverjum 100 greinast á fyrsta stigi, á meðan meinið er bundið við nýrað.',
  },
  einkenni: [
    { id: 'blod', n: 'Blóð í þvagi', p: [0.1, -0.35, 0.5], x: 'Sést með berum augum hjá innan við fjórðungi. Margt annað getur valdið því en það þarf að skoða.', kedja: ['Blóðkorn fljóta með þvaginu.', 'Æxlið vex inn í þvagvegina.', 'Það er fullt af nýjum æðum.'], b: 'Ro 548; Gr 381', r: ['nyk_jama'] },
    { id: 'verkur', n: 'Verkur í síðu', p: [0.75, 1.8, 0.1], x: 'Verkur, blóð í þvagi og þreifanlegur hnútur saman sjást hjá innan við 10%.', kedja: ['Það þrengir að vefjunum í kring.', 'Æxlið stækkar.'], b: 'Gr 381', r: ['nyk_jama'] },
    { id: 'raud', n: 'Of mörg rauð blóðkorn', p: [0.9, 1.5, 0.5], x: 'Þetta gerist hjá fáum.', kedja: ['Beinmergurinn býr til fleiri blóðkorn.', 'EPO hækkar í blóðinu.', 'Æxlið losar hormónið.'], b: 'Ro 209, 549; 338', r: ['nyk_jama'] },
    { id: 'maedi', n: 'Hósti og mæði', p: [-0.55, 3.75, 0.45], x: 'Getur verið merki um meinvörp í lungum.', kedja: ['Hnútar vaxa í lungunum.', 'Frumur berast þangað með blóðinu.', 'Æxlið vex inn í bláæð.'], b: 'Gr 381', r: ['nyk_jama'] },
  ],
  maeling: {
    h: 'Hvernig finnst það?', x: 'Myndir ráða mestu. Margir hnútar sjást þegar verið er að leita að öðru.', r: ['nyk_jama'],
    lidir: [
      { id: 'ct', n: 'Tölvusneiðmynd', heil: 'Jafnt nýra.', x: 'Hún sýnir hnútinn og hvort hann nær inn í bláæðina.', b: 'Gr 381', r: ['nyk_jama'], s: 0.75 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Reglulegar píplur.', x: 'Í smásjá sést hvort hnúturinn er illkynja og af hvaða gerð.', b: 'Ro 548', r: ['nyk_jama'], s: 0.5 },
      { id: 'thvag', n: 'Þvagprufa', heil: 'Ekkert blóð.', x: 'Hún getur sýnt blóð sem augað sér ekki.', b: 'Gr 381; 521', s: 0.75 },
      { id: 'lungu', n: 'Mynd af lungum', heil: 'Engir hnútar.', x: 'Þar er leitað að meinvörpum. Um 11 af 100 eru með meinið á fjórða stigi við greiningu.', r: ['nyk_jama'], s: 1 },
    ],
  },
  kedja: ['VHL-genið hættir að virka', 'HIF safnast upp í frumunni', 'Nýjar æðar næra æxlið', 'Vöxtur inn í bláæð og meinvörp'],
  lyf: [],
  inngrip: [
    { id: 'hluti', n: 'Æxlið skorið burt', hlekkur: 1, an: 2, med: 5, h: 'Afgangurinn af nýranu starfar áfram', x: 'Oft er hægt að taka aðeins hnútinn ef hann er 7 cm eða minni. Séu þeir undir 4 cm lifa meira en 94 af 100 í fimm ár eða lengur.', r: ['nyk_jama'] },
    { id: 'onaemi', n: 'Mótefni og æðahemlar', hlekkur: 2, an: 4, med: 6, h: 'T-frumur losna úr bremsu og æðavöxtur minnkar', x: 'Mótefni taka hömlur af T-frumum. Önnur lyf loka á VEGF-boðin. Slíkar blöndur minnka langt gengið mein hjá 42 til 71%. Hefðbundin frumudrepandi lyf virka almennt ekki hér.', r: ['nyk_jama'] },
  ],
  spurn: [
    { q: 'Hvað gerist þegar VHL-próteinið vantar?', o: ['HIF safnast upp', 'Nýrað hættir að mynda þvag', 'Blóðsykur fellur', 'Mótefni hverfa'], x: 'HIF kveikir meðal annars á VEGF sem lætur æðar vaxa.', b: 'Ro 547', r: ['nyk_jama'] },
    { q: 'Af hverju virðast frumurnar tærar í smásjá?', o: ['Þær geyma fitu og sykurforða', 'Þær eru fullar af þvagi', 'Þær hafa engan kjarna', 'Þær eru úr kalki'], x: 'Fitan gefur æxlinu líka gula litinn.', b: 'Ro 548' },
    { q: 'Hvert vex æxlið oft út úr nýranu?', o: ['Inn í nýrnabláæðina', 'Inn í brisið', 'Inn í mænuna', 'Inn í magann'], x: 'Þaðan getur það náð upp í neðri holæð.', b: 'Ro 548; Gr 381' },
    { q: 'Hvernig finnst stór hluti þessara æxla?', o: ['Fyrir tilviljun á mynd', 'Með augnskoðun', 'Á húðinni', 'Með heyrnarprófi'], x: '37 til 61% finnast þegar verið er að skoða annað.', r: ['nyk_jama'] },
  ],
  visb: ['Meinið finnst oft þegar verið er að leita að öðru.', 'Frumurnar eru tærar og fullar af fitu.', 'Blóð getur sést í þvagi.', 'Gult æxli vex í berki nýrans.'],
}
