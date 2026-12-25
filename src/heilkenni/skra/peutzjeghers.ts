import type { Heilkenni } from '../gerd'

const HORN = { fra: [1.4, 5.6, 13] as [number, number, number], a: [0.45, 0, 0] as [number, number, number] }

export const peutzjeghers: Heilkenni = {
  id: 'peutzjeghers', n: 'Peutz-Jeghers heilkenni', lina: 'Blettir á vörum og separ í þörmum', litur: '#c8606a', leit: 'peutz jeghers pjs separ sepi blettir varir þarmar garnasmokkun stk11 lkb1 hamartoma polyp',
  skref: [
    {
      t: 'Separnir', h: 'Vefur sem vex inn í þarminn', x: 'Í Peutz-Jeghers vaxa separ í meltingarveginum, mest í smáþörmum. Þeir koma oft í ljós um 10 til 15 ára aldur.', b: 'Ro 592–593', r: ['pjs_leid'], vissa: 'stadfest', sena: 'Separnir',
      lykill: [['#c8606a', 'Sepi'], ['#d0948a', 'Slímhúð'], ['#b0905a', 'Fæða']],
      kostir: [
        { n: 'Hjá flestum', x: 'Innra borð smáþarmanna er án sepa. Fæðan rennur greiðlega áfram.' },
        { n: 'Í Peutz-Jeghers', x: 'Margir separ geta myndast. Þeir verða stórir, flipóttir og sitja oft á stilk.', b: 'Ro 593' },
      ],
      smatt: 'Separ geta líka komið í ristil og maga, sjaldan í þvagblöðru eða lungu. Úr þeim getur blætt hægt svo blóðleysi verður.',
    },
    {
      t: 'Innan í sepa', h: 'Greinar eins og á tré', x: 'Sepinn er gerður úr venjulegum vef á röngum stað og í röngu skipulagi. Það kallast hamartoma.', b: 'Ro 592–594', vissa: 'stadfest', sena: 'Tred',
      kostir: [
        { n: 'Vöðvinn', x: 'Sléttur vöðvi og bandvefur kvíslast um sepann eins og greinar á tré.', b: 'Ro 593–594' },
        { n: 'Þekjan', x: 'Utan á greinunum er þekja sem lítur venjulega út.', b: 'Ro 593–594' },
      ],
      smatt: 'Separnir sjálfir verða sjaldan illkynja. Það sást aldrei hjá börnum og hjá 2 til 5 af hverjum 100 fullorðnum.',
    },
    {
      t: 'Blettirnir', h: 'Merki sem sést utan frá', x: 'Litlir brúnir blettir koma á varir og í kringum munninn. Þeir eru meinlausir en geta vakið grun um separ.', b: 'Ro 592–593', r: ['pjs_leid'], vissa: 'stadfest', sena: 'Varirnar',
      kostir: [
        { n: 'Án bletta', x: 'Varir hafa oftast jafnan lit.' },
        { n: 'Í Peutz-Jeghers', x: 'Blettirnir líkjast freknum. Þeir geta líka verið á slímhúðinni inni í munni.', b: 'Ro 592–593', r: ['pjs_leid'] },
      ],
      smatt: 'Freknur og blettir á vörum eru algeng hjá fólki sem er ekki með heilkennið. Greining byggir á sepum, fjölskyldusögu og genaprófi.',
    },
    {
      t: 'Garnasmokkun', h: 'Þarmurinn fer inn í sjálfan sig', x: 'Þarmahreyfingar grípa í stóran sepa og toga hann áfram. Þá getur einn hluti þarmsins dregist inn í þann næsta.', b: 'Ro 208, 573', r: ['pjs_leid'], vissa: 'stadfest', sena: 'Smokrun',
      kostir: [
        { n: 'Upphafið', x: 'Sepinn fer á undan og efri hlutinn smokrast inn í neðri hlutann.', b: 'Ro 208', r: ['pjs_leid'] },
        { n: 'Stíflan', x: 'Fæðan kemst ekki áfram. Æðarnar klemmast og þarmurinn getur misst blóðflæði. Þetta er bráðatilvik.', b: 'Ro 208', r: ['pjs_leid'] },
      ],
      smatt: 'Einkennin eru sár verkur í kvið, uppköst og stundum blóð í hægðum. Um 44 af hverjum 100 höfðu lent í garnasmokkun fyrir tíu ára aldur og um helmingur fyrir tvítugt. Hættan eykst þegar separ ná 15 mm.',
    },
    {
      t: 'Genið', h: 'STK11 heldur aftur af vexti', x: 'Breytingin er í geninu STK11 á litningi 19. Það er æxlisbæligen og heldur frumuvexti í skefjum.', b: 'Ro 593', r: ['pjs_leid'], vissa: 'stadfest', sena: 'Erfdin', horn: HORN,
      smatt: 'Erfist ríkjandi. Myndin sýnir að barn foreldris með breytinguna er með helmingslíkur á að fá hana. Genið heitir líka LKB1. Hjá sumum finnst engin breyting þótt heilkennið sé til staðar.',
    },
    {
      t: 'Líkaminn', h: 'Fleira en þarmarnir', x: 'Smelltu á staðina. Hættan á krabbameini eykst á nokkrum stöðum, líka utan meltingarvegarins.', b: 'Ro 593–594', r: ['pjs_ahaetta', 'pjs_leid'], vissa: 'stadfest',
      stadir: [
        { id: 'varir', n: 'Varir', p: [-0.2, 6.35, 0.65], hl: -90, sv: 'blettur', d: 7, m: 'Brúnir blettir', med: { h: 'Varir', x: 'Blettirnir eru oft fyrsta sýnilega merkið hjá börnum.', b: 'Ro 592–593', r: ['pjs_leid'] } },
        { id: 'brjost', n: 'Brjóst', p: [0.6, 3.9, 0.75], hl: 90, sv: 'blettur', d: 7, m: 'Aukin áhætta', med: { h: 'Brjóst', x: 'Áætlað var að 8 af hverjum 100 konum fengju brjóstakrabbamein fyrir fertugt og 31 fyrir sextugt.', r: ['pjs_ahaetta'] } },
        { id: 'bris', n: 'Bris', p: [0.2, 2.3, 0.6], hl: 90, sv: 'blettur', d: 7, m: 'Aukin áhætta', med: { h: 'Bris', x: 'Krabbamein í brisi er algengara en hjá öðrum. Mat rannsókna á hve mikið er mjög misjafnt.', b: 'Ro 594', r: ['pjs_leid'] } },
        { id: 'smatharmar', n: 'Smáþarmar', p: [-0.2, 1.0, 0.6], hl: -90, lif: ['asgorn'], d: 7, m: 'Flestir separ', med: { h: 'Smáþarmar', x: 'Þar eru separnir flestir og þar verður garnasmokkunin oftast.', b: 'Ro 593', r: ['pjs_leid'] } },
      ],
    },
    {
      t: 'Áhættan', h: 'Eykst með aldrinum', x: 'Í rannsókn á 419 manns var reiknað út hve margir hefðu fengið krabbamein við hvern aldur.', r: ['pjs_ahaetta'], vissa: 'liklegt', sena: 'Ahaettan', horn: HORN,
      kostir: [
        { n: '30 ára', x: 'Um 5 af hverjum 100 höfðu fengið krabbamein.', r: ['pjs_ahaetta'] },
        { n: '50 ára', x: 'Um 31 af hverjum 100.', r: ['pjs_ahaetta'] },
        { n: '60 ára', x: 'Um 60 af hverjum 100.', r: ['pjs_ahaetta'] },
        { n: '70 ára', x: 'Um 85 af hverjum 100.', r: ['pjs_ahaetta'] },
      ],
      smatt: 'Þetta er líklega of hátt mat því þeir sem veikjast rata frekar í rannsóknir. Evrópskar leiðbeiningar benda á þetta.',
    },
    {
      t: 'Speglun', h: 'Separ teknir áður en þeir valda skaða', x: 'Fylgst er með þörmunum frá um átta ára aldri og stórir separ eru fjarlægðir.', r: ['pjs_leid', 'pjs_yfirlit'], vissa: 'stadfest', sena: 'Speglunin',
      kostir: [
        { n: 'Hylkismyndavél', x: 'Lítið hylki er gleypt. Það tekur myndir á leið sinni um smáþarmana og sýnir hvar separ eru.', r: ['pjs_leid', 'pjs_yfirlit'] },
        { n: 'Snaran', x: 'Langt speglunartæki er fært inn í smáþarmana. Snara er sett um stilkinn og sepinn losaður.', r: ['pjs_speglun', 'pjs_yfirlit'] },
      ],
      smatt: 'Í einni rannsókn voru 216 separ teknir hjá 25 manns í 50 speglunum. Fylgikvillar urðu í 6 af hverjum 100. Fækkun sepa dregur úr hættu á bráðaaðgerð.',
    },
    {
      t: 'Hve margir', h: 'Mjög sjaldgæft', x: 'Áætlað er að einn af hverjum 50.000 til 200.000 fæðist með Peutz-Jeghers.', r: ['pjs_tidni'], vissa: 'ovist', sena: 'Fjoldinn',
      smatt: 'Myndin sýnir aðeins þúsund punkta. Í raun þyrfti minnst fimmtíu slíkar fyrir einn.',
    },
  ],
  breytt: [
    { n: 'Skurðaðgerðir', adur: 'Oft uppgötvaðist heilkennið í bráðaaðgerð og margir þurftu fleiri aðgerðir.', nu: 'Reglulegt eftirlit og speglun fækka sepum og draga úr þörf fyrir bráðaaðgerð.', vissa: 'stadfest', r: ['pjs_leid', 'pjs_yfirlit'] },
    { n: 'Skoðun á smáþörmum', adur: 'Erfitt var að skoða smáþarmana innan frá án aðgerðar.', nu: 'Hylkismyndavél, segulómun og löng speglunartæki ná um þá alla.', vissa: 'stadfest', r: ['pjs_yfirlit'] },
    { n: 'Áhættan', adur: 'Fyrstu tölur um krabbamein voru mjög háar.', nu: 'Nú er talið að þær séu ofmetnar því þeir veikustu voru helst rannsakaðir.', vissa: 'liklegt', r: ['pjs_leid'] },
  ],
  spurn: [
    { q: 'Hvar eru separnir flestir í Peutz-Jeghers?', o: ['Í smáþörmum', 'Í vélinda', 'Í lungum', 'Í þvagblöðru'], x: 'Þeir geta líka komið í ristil og maga.', b: 'Ro 593' },
    { q: 'Hvað einkennir sepana að innan?', o: ['Sléttur vöðvi sem greinist eins og tré', 'Brjósk', 'Vökvafyllt holrúm', 'Aðeins fita'], x: 'Utan á er þekja sem lítur venjulega út.', b: 'Ro 593–594' },
    { q: 'Hvað er garnasmokkun?', o: ['Hluti þarms dregst inn í næsta hluta', 'Þarmur rifnar af', 'Þarmur bólgnar af ofnæmi', 'Sepi breytist í stein'], x: 'Stór sepi getur dregið þarminn með sér.', b: 'Ro 208', r: ['pjs_leid'] },
    { q: 'Hvaða gen er breytt?', o: ['STK11', 'TP53', 'APC', 'FBN1'], x: 'Það heitir líka LKB1.', b: 'Ro 593', r: ['pjs_leid'] },
    { q: 'Hvaða merki sést oft á andliti?', o: ['Brúnir blettir á vörum', 'Gul augu', 'Sigin augnlok', 'Rauð útbrot á enni'], x: 'Blettirnir sjálfir eru meinlausir.', b: 'Ro 592–593' },
    { q: 'Hvers vegna eru stórir separ teknir?', o: ['Þeir geta valdið garnasmokkun og stíflu', 'Þeir smita aðra', 'Þeir hverfa annars af sjálfu sér', 'Þeir framleiða insúlín'], x: 'Hættan eykst þegar þeir ná 15 mm.', r: ['pjs_leid'] },
  ],
}
