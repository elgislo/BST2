import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e08a2c', 'Endolymph'], ['#3a6c98', 'Perilymph'], ['#e8a0a8', 'Himna'], ['#8a70d0', 'Hárfruma'], ['#ffb040', 'Kalíum'], ['#d8b45a', 'Taug']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const meniere: Sjukdomur = {
  id: 'meniere', n: 'Ménière-sjúkdómur', flokkur: 'heili', iBlodi: false, lina: 'Of mikill vökvi í innra eyra veldur svima og heyrnartapi', litur: '#d89040', leit: 'meniere menieres ménière svimi snarsvimi eyrnasuð suð heyrnartap innra eyra endolymph hydrops jafnvægi betahistín',
  hvar: {
    h: 'Í innra eyranu', x: 'Sami vökvinn er í kuðungnum og bogagöngunum. Þess vegna raskast bæði heyrn og jafnvægi. Smelltu á stað.', b: '294', r: ['men_vokvi'],
    stadir: [
      { id: 'eyra', n: 'Innra eyra', p: [0.62, 6.55, 0.05], hl: 90, sv: 'blettur', d: 7, m: 'Oftast öðrum megin', an: { h: 'Tvenns konar vökvi', x: 'Endolymph er fyrir innan himnuna og perilymph fyrir utan hana.', b: '294; Gu 637' }, med: { h: 'Endolymph þenst út', x: 'Hjá 5–50% nær sjúkdómurinn til beggja eyrna, eftir því hvernig er talið.', r: ['men_badum', 'men_vokvi'] } },
      { id: 'stofn', n: 'Heilastofn', p: [0.05, 6.3, -0.15], hl: -90, sv: 'heilastofn', m: 'Fær misvísandi boð', med: { h: 'Annað eyrað sendir röng boð', x: 'Heilinn ber saman boð frá báðum eyrum. Munur á þeim er túlkaður sem snúningur.', b: 'Gu 676' } },
      { id: 'magi', n: 'Magi', p: [0.35, 2.7, 0.75], hl: 90, lif: ['magi'], m: 'Ógleði í köstum', med: { h: 'Eins og sjóveiki', x: 'Boð frá jafnvægisfærunum ná til stöðvarinnar í heilastofni sem stjórnar uppköstum.', b: 'Gu 804' } },
    ],
  },
  bilun: {
    sena: 'Vokvathrystingur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Himna skilur vökvana að', x: 'Kalíumríki vökvinn liggur ofan á hárfrumunum og knýr boðin frá þeim.', b: '295; Gu 637', r: ['men_vokvi'] },
    sjuk: { h: 'Himnan bungar og getur rofnað', x: 'Ein kenning er að kalíum flæði þá að hárfrumum og taug og trufli boðin um stund.', r: ['men_vokvi'] },
  },
  framvinda: {
    sena: 'Vokvathrystingur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Himnan er slétt', x: 'Vökvinn endurnýjast stöðugt en magnið helst jafnt.', r: ['men_vokvi'] },
      { n: 'Byrjun', h: 'Vökvi safnast fyrir', x: 'Eyrað er eins og stíflað og suð heyrist. Ekki er vitað með vissu hvers vegna vökvinn eykst.', r: ['men_vokvi', 'men_skil'] },
      { n: 'Þensla', h: 'Lágir tónar dofna', x: 'Heyrnin versnar og batnar á víxl.', r: ['men_skil'] },
      { n: 'Kast', h: 'Allt hringsnýst', x: 'Kastið varir í 20 mínútur til 12 klukkustundir.', r: ['men_skil'] },
      { n: 'Síðar', h: 'Heyrnin kemur ekki öll aftur', x: 'Samkvæmt kenningunni skaddast hárfrumur og taug smám saman.', r: ['men_vokvi', 'men_nrdp'] },
    ],
    smatt: 'Þenslan sést á segulómun hjá flestum með sjúkdóminn. Hvernig hún veldur köstunum er þó enn umdeilt.',
  },
  einkenni: [
    { id: 'svimi', n: 'Svimaköst', p: [0.1, 7.3, 0.7], x: 'Eins og herbergið snúist.', kedja: ['Heilinn fær ólík boð frá eyrunum.', 'Annað eyrað sendir röng boð.', 'Vökvinn í því hefur þanist út.'], b: '302; Gu 676', r: ['men_skil'] },
    { id: 'heyrn', n: 'Heyrnartap', p: [0.62, 6.6, 0.1], x: 'Byrjar á lágum tónum og sveiflast.', kedja: ['Hárfrumur svara verr hljóði.', 'Himnan í kuðungnum er útþanin.'], r: ['men_skil', 'men_vokvi'] },
    { id: 'sud', n: 'Suð og þrýstingur í eyra', p: [-0.62, 6.6, 0.1], x: 'Sveiflast líka, í sama eyra og heyrnartapið.', kedja: ['Boð frá kuðungnum raskast.', 'Vökvinn hefur aukist.'], r: ['men_skil'] },
    { id: 'ogledi', n: 'Ógleði og uppköst', p: [0.35, 2.7, 0.75], x: 'Fylgir svimanum.', kedja: ['Uppkastastöð í heilastofni virkjast.', 'Jafnvægisboðin eru röng.'], b: 'Gu 804', r: ['men_vokvi'] },
    { id: 'fall', n: 'Skyndilegt fall', p: [1.1, -4.6, 0.55], x: 'Sumir detta án þess að missa meðvitund.', kedja: ['Líkaminn missir jafnvægið snögglega.', 'Jafnvægisfærin í eyranu bregðast.'], r: ['men_fall'] },
  ],
  maeling: {
    h: 'Hvernig greinist hann?', x: 'Ekkert eitt próf sker úr. Að minnsta kosti tvö svimaköst og mælt heyrnartap þarf til.', r: ['men_skil', 'men_vokvi'],
    lidir: [
      { id: 'heyrn', n: 'Heyrnarmæling', heil: 'Allir tónar heyrast.', x: 'Lágir tónar og miðtónar heyrast verr í öðru eyranu.', r: ['men_skil'], s: 0.5 },
      { id: 'mri', n: 'Segulómun', heil: 'Mjótt innra hólf.', x: 'Skuggaefni sýnir hvort hólfið er þanið. Það sást hjá 92% með staðfestan sjúkdóm.', r: ['men_mynd'], s: 0.75 },
      { id: 'saga', n: 'Lengd kastanna', heil: 'Engin köst.', x: 'Kast sem varir í 20 mínútur til 12 klukkustundir passar við Ménière.', r: ['men_skil'], s: 0.75 },
    ],
  },
  kedja: ['Vökvi safnast í innra eyra', 'Himnan þenst og getur rofnað', 'Röng boð fara til heilans', 'Svimi og ógleði'],
  lyf: [{ id: 'ondansetron', skref: 'Uppköstin', hlekkur: 3 }],
  inngrip: [
    { id: 'steri', n: 'Metýlprednisólón í miðeyra', hlekkur: 1, an: 2, med: 6, h: 'Köstum fækkar', x: 'Lyfinu er sprautað í gegnum hljóðhimnuna. Köst fóru að meðaltali úr 16,4 í 1,6 á hálfu ári. Ekki er ljóst hvernig það verkar.', r: ['men_sprauta'] },
    { id: 'genta', n: 'Gentamísín í miðeyra', hlekkur: 2, an: 3, med: 5, h: 'Jafnvægisfrumur eyrans skemmast', x: 'Þá dofna röngu boðin frá eyranu. Köst fóru úr 19,9 í 2,5 á hálfu ári. Lyfið getur skaðað heyrn.', r: ['men_sprauta'] },
  ],
  spurn: [
    { q: 'Hvers vegna raskast bæði heyrn og jafnvægi?', o: ['Sami vökvinn er í kuðungi og bogagöngum', 'Hljóðhimnan stýrir jafnvægi', 'Sama taugafruman sér um hvort tveggja', 'Heilinn bólgnar'], x: 'Hólfin eru tengd saman.', b: '294', r: ['men_vokvi'] },
    { q: 'Hvaða tónar dofna fyrst?', o: ['Lágir', 'Háir', 'Allir jafnt', 'Aðeins tal'], x: 'Það er eitt af því sem greinir Ménière frá öðru heyrnartapi.', r: ['men_skil'] },
    { q: 'Hvað kom út úr stórri rannsókn á betahistíni?', o: ['Köstum fækkaði jafn mikið með lyfleysu', 'Það læknaði alla', 'Það skaðaði heyrn hjá öllum', 'Það virkaði aðeins á börn'], x: 'Köstum fækkaði í öllum hópum, líka þeim sem fékk lyfleysu.', r: ['men_beta'] },
    { q: 'Hvaða jón er mikið af í vökvanum ofan á hárfrumunum?', o: ['Kalíum', 'Natríum', 'Járn', 'Kalsíum'], x: 'Það streymir inn í hárfrumurnar þegar hárin bogna.', b: 'Gu 637' },
  ],
  visb: ['Eyrað er stundum eins og stíflað.', 'Þá heyrir hún líka suð.', 'Svo hringsnýst allt í nokkrar klukkustundir.', 'Heyrnarmæling sýnir að lágir tónar hafa dofnað öðrum megin.'],
}
