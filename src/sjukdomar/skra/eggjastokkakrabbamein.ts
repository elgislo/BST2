import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ecd0b4', 'Eggjastokkur'], ['#d9807c', 'Eggjaleiðari'], ['#b888b8', 'Krabbamein'], ['#e8c860', 'Vökvi í kviðarholi']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const eggjastokkakrabbamein: Sjukdomur = {
  id: 'eggjastokkakrabbamein', n: 'Eggjastokkakrabbamein', flokkur: 'krabbi', lina: 'Byrjar oft í enda eggjaleiðarans', litur: '#b07ab0', leit: 'ovarian cancer high-grade serous krabbamein í eggjastokkum brca ca-125 eggjaleiðari uppþemba ascites parp',
  hvar: {
    h: 'Djúpt í grindarholinu', x: 'Þar er nóg pláss, svo æxli getur vaxið lengi án þess að finnast. Smelltu á stað.', b: 'Ro 697–698',
    stadir: [
      { id: 'stokkur', n: 'Eggjastokkur', p: [0.5, -0.35, 0.3], hl: 90, lif: ['eggjastokkar'], m: 'Æxli vex hér', an: { h: 'Geymir eggin', x: 'Eggið losnar við egglos og kögrið grípur það.', b: '544, 546' }, med: { h: 'Oft báðum megin', x: 'Frumurnar koma oft úr eggjaleiðaranum við hliðina.', b: 'Ro 695, 697' } },
      { id: 'leid', n: 'Kögur eggjaleiðara', p: [-0.6, -0.2, 0.3], hl: -90, sv: 'blettur', d: 7, m: 'Fyrstu frumurnar', med: { h: 'Lítið mein í þekjunni', x: 'Þar finnast sömu stökkbreytingar og í æxlinu á eggjastokknum.', b: 'Ro 695', r: ['egs_uppr'] } },
      { id: 'lifhimna', n: 'Lífhimna', p: [0.02, 0.9, 0.7], hl: 90, sv: 'blettur', d: 12, m: 'Frumur sá sér', med: { h: 'Hnútar um allt kviðarhol', x: 'Frumurnar losna og festast á lífhimnu og stóru netju.', b: 'Ro 697', r: ['egs_yfir'] } },
      { id: 'blada', n: 'Þvagblaðra', p: [0.02, -1.0, 0.45], hl: -90, lif: ['thvagbladra'], m: 'Tíð þvaglát', med: { h: 'Minna pláss', x: 'Æxlið þrýstir á blöðruna.', b: 'Ro 698', r: ['egs_yfir'] } },
    ],
  },
  bilun: {
    sena: 'Saning', horn: HORN, lykill: LYKILL,
    heil: { h: 'Ein röð af frumum', x: 'Þekjan í eggjaleiðaranum er slétt og með bifhár.', b: '546' },
    sjuk: { h: 'Frumur losna og festast', x: 'Þær hrannast upp, detta af og setjast að annars staðar.', b: 'Ro 695, 697' },
  },
  framvinda: {
    sena: 'Saning', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Villur eru lagaðar', x: 'BRCA-próteinin gera við brotið DNA og p53 stöðvar skemmdar frumur.', b: 'Ro 709', r: ['egs_yfir'] },
      { n: 'Byrjun', h: 'p53 bilar', x: 'Lítið mein verður til í kögrinu. Bilað p53 finnst í að minnsta kosti 96% algengustu gerðarinnar.', b: 'Ro 695', r: ['egs_yfir', 'egs_uppr'] },
      { n: 'Æxli', h: 'Vex á eggjastokknum', x: 'Einkenni eru lítil eða engin.', b: 'Ro 697–698' },
      { n: 'Sáning', h: 'Hnútar á lífhimnu', x: 'Um 80% eru með dreifingu þegar meinið finnst.', b: 'Ro 697', r: ['egs_jama'] },
      { n: 'Vökvi', h: 'Kviðurinn þenst út', x: 'Vökvi safnast í kviðarholið og þrýstir á maga og þarma.', b: 'Ro 698' },
    ],
    smatt: 'Myndin sýnir algengustu gerðina, high-grade serous. Fimm ára lifun er 70–95% ef meinið finnst snemma en 10–40% ef það hefur dreift sér. Aðrar gerðir haga sér öðruvísi.',
  },
  einkenni: [
    { id: 'thensla', n: 'Uppþemba', p: [0.02, 0.6, 0.85], x: 'Buxurnar þrengja að, dag eftir dag.', kedja: ['Vökvi safnast í kviðarholið.', 'Hnútar eru á lífhimnunni.', 'Frumur losnuðu frá æxlinu.'], b: 'Ro 697–698', r: ['egs_yfir'] },
    { id: 'verkur', n: 'Verkur neðarlega í kvið', p: [0.5, -0.35, 0.3], x: 'Líka í baki.', kedja: ['Æxlið þrýstir á það sem er í kring.', 'Það hefur vaxið lengi án einkenna.'], b: 'Ro 698', r: ['egs_yfir'] },
    { id: 'saddur', n: 'Lítil matarlyst', p: [0.4, 1.9, 0.55], x: 'Fólk verður fljótt satt.', kedja: ['Maginn hefur minna pláss.', 'Vökvi og hnútar fylla kviðinn.'], b: 'Ro 698' },
    { id: 'thvag', n: 'Tíð þvaglát', p: [0.02, -1.0, 0.45], x: 'Þetta er algengt og oftast af öðrum orsökum.', kedja: ['Blaðran rúmar minna.', 'Æxlið þrýstir á hana.'], b: 'Ro 698', r: ['egs_yfir'] },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Skimun hjá 200.000 konum fækkaði ekki dauðsföllum. Þess vegna er ekki skimað hjá öllum.', r: ['egs_skim'],
    lidir: [
      { id: 'omun', n: 'Ómskoðun', heil: 'Eggjastokkur með litlum eggbúum.', x: 'Sýnir hvort hnútur er blaðra með vökva eða þéttur vefur.', r: ['egs_jama'], s: 0.5 },
      { id: 'ca', n: 'CA-125 í blóði', heil: 'Lítið mælist.', x: 'Hækkar hjá 75–90% en miklu sjaldnar á fyrsta stigi. Góðkynja kvillar hækka það líka.', b: 'Ro 700', s: 0.75 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Regluleg þekja.', x: 'Aðeins sýni úr æxlinu segir til um gerðina. Þá er líka leitað að breytingu í BRCA.', b: 'Ro 697', r: ['egs_yfir'], s: 1 },
    ],
  },
  kedja: ['p53 og DNA-viðgerð bila', 'Mein í kögri og á eggjastokki', 'Frumur sá sér á lífhimnuna', 'Vökvi safnast í kviðarholið'],
  lyf: [{ id: 'krabbalyf', skref: 'Árásin', hlekkur: 2 }],
  inngrip: [
    { id: 'adgerd', n: 'Skurðaðgerð', hlekkur: 2, an: 4, med: 5, h: 'Allt sýnilegt er tekið', x: 'Leg, eggjastokkar, eggjaleiðarar og stóra netja eru oft fjarlægð. Því minna sem verður eftir, því betri eru horfurnar.', r: ['egs_yfir'] },
    { id: 'olaparib', n: 'Olaparíb', hlekkur: 0, an: 5, med: 6, h: 'Lokar varaleiðinni', x: 'PARP lagar litlar skemmdir í DNA. Fruma með bilað BRCA deyr þegar PARP stöðvast líka. Eftir þrjú ár voru 60 af 100 með BRCA-breytingu án versnunar, en 27 á lyfleysu.', r: ['egs_ola'] },
    { id: 'leidarar', n: 'Eggjaleiðarar teknir', hlekkur: 1, an: 1, med: 7, h: 'Upphafsstaðurinn hverfur', x: 'Stundum eru þeir teknir í annarri aðgerð. Þá fundust engin mein af algengustu gerðinni þar sem búast mátti við fimm.', r: ['egs_leid'] },
  ],
  spurn: [
    { q: 'Hvar byrjar algengasta gerðin oft?', o: ['Í kögri eggjaleiðarans', 'Í leghálsinum', 'Í þvagblöðrunni', 'Í lífhimnunni'], x: 'Þar finnst lítið mein með sömu stökkbreytingar.', b: 'Ro 695', r: ['egs_uppr'] },
    { q: 'Hvers vegna finnst meinið oft seint?', o: ['Einkennin eru lítil og líkjast öðru', 'Það sést aðeins á húðinni', 'Það vex aðeins á nóttunni', 'Það lamar taugarnar'], x: 'Nóg pláss er í grindarholinu og uppþemba er algeng hjá öllum.', b: 'Ro 698', r: ['egs_jama'] },
    { q: 'Hvernig dreifist það fyrst?', o: ['Frumur losna og festast á lífhimnu', 'Með mænuvökva', 'Með munnvatni', 'Eftir taugum í fætur'], x: 'Stóra netja er algengur staður.', b: 'Ro 697', r: ['egs_yfir'] },
    { q: 'Hvað dregur úr áhættunni?', o: ['Getnaðarvarnarpillan', 'Að hafa aldrei fætt barn', 'Breyting í BRCA1', 'Hærri aldur'], x: 'Hver fæðing minnkar hana líka.', b: '556; Ro 696', r: ['egs_yfir'] },
  ],
  visb: ['Hún kennir matnum um uppþembuna.', 'Hún verður fljótt södd og pissar oft.', 'Móðir hennar er með breytingu í BRCA1.', 'CA-125 er hátt og vökvi er í kviðarholinu.'],
}
