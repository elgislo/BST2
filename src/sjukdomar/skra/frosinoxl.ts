import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#e8ccb4', 'Liðpoki'], ['#dccdaa', 'Bein'], ['#ecdcb8', 'Kollagen'], ['#8c6cb0', 'Bandvefsfruma'], ['#6a8ae0', 'Bólgufruma']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const frosinoxl: Sjukdomur = {
  id: 'frosinoxl', n: 'Frosin öxl', flokkur: 'gigt', iBlodi: false, lina: 'Liðpokinn um öxlina þykknar, skreppur og festir hana', litur: '#d8907c', leit: 'frosin öxl axlarverkur stirð öxl samvaxtaliðpokabólga liðpoki frozen shoulder adhesive capsulitis',
  hvar: {
    h: 'Í liðpoka axlarinnar', x: 'Öxlin hreyfist í allar áttir. Pokinn um hana þarf þess vegna að vera víður. Smelltu á stað.', b: 'Gr 688, 707–708',
    stadir: [
      { id: 'oxl', n: 'Axlarliður', p: [1.35, 4.5, 0.1], hl: 90, sv: 'blettur', d: 8, m: 'Liðpokinn þykknar', an: { h: 'Grunn skál og laus poki', x: 'Pokinn er laus að neðan svo hægt sé að lyfta handleggnum.', b: 'Gr 707–708' }, med: { h: 'Fellingin neðst hverfur', x: 'Pokinn skreppur saman og bandvefur þéttist í honum.', r: ['fsh_leid'] } },
      { id: 'handleggur', n: 'Handleggur', p: [1.85, 3.0, 0.1], hl: 90, sv: 'blettur', d: 10, m: 'Snýst ekki út', med: { h: 'Útsnúningur fer snemma', x: 'Síðan verður líka erfitt að lyfta handleggnum og snúa honum inn.', r: ['fsh_leid'] } },
      { id: 'hin', n: 'Hin öxlin', p: [-1.35, 4.5, 0.1], hl: -90, sv: 'blettur', d: 9, m: 'Hjá um 20%', med: { h: 'Getur komið í báðar', x: 'Um 20% fá þetta líka í hina öxlina.', r: ['fsh_leid'] } },
    ],
  },
  bilun: {
    sena: 'Frosinoxl', horn: HORN, lykill: LYKILL,
    heil: { h: 'Pokinn gefur eftir', x: 'Slaki er neðst í honum. Hann réttist þegar handleggnum er lyft.', b: 'Gr 707–708' },
    sjuk: { h: 'Pokinn heldur öxlinni fastri', x: 'Hann er þykkur og stuttur. Handleggurinn hreyfist lítið, líka þegar einhver annar reynir að hreyfa hann.', r: ['fsh_leid'] },
  },
  framvinda: {
    sena: 'Frosinoxl', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Víður liðpoki', x: 'Handleggurinn kemst upp, út og í hring.', b: 'Gr 688, 707–708' },
      { n: 'Verkur', h: 'Fyrstu 2–6 mánuðina', x: 'Bólga er í liðhimnunni. Verkurinn er oft verstur á nóttunni, þegar legið er á öxlinni.', r: ['fsh_leid', 'fsh_vefur'] },
      { n: 'Stirðleiki', h: 'Næstu 4–12 mánuði', x: 'Bandvefsfrumur mynda þétt kollagen og pokinn skreppur. Verkurinn minnkar en hreyfingin líka.', r: ['fsh_leid', 'fsh_vefur'] },
      { n: 'Losnar', h: 'Hreyfingin kemur hægt aftur', x: 'Þetta skeið getur staðið í 6–26 mánuði.', r: ['fsh_leid'] },
      { n: 'Bati', h: 'Oftast án aðgerðar', x: 'Flestir lagast á 12–18 mánuðum og allt að 90% þurfa ekki aðgerð.', r: ['fsh_leid'] },
    ],
    smatt: 'Stigin renna saman og lengdin er mjög misjöfn. Vefjarannsóknum ber ekki alveg saman um hve mikil bólgan er á hverju stigi.',
  },
  einkenni: [
    { id: 'nott', n: 'Verkur á nóttunni', p: [1.35, 4.5, 0.1], x: 'Verst er að liggja á veiku öxlinni.', kedja: ['Þyngd líkamans þrýstir á liðinn.', 'Liðhimnan er aum og bólgin.'], r: ['fsh_leid'] },
    { id: 'snua', n: 'Handleggurinn snýst ekki út', p: [1.85, 3.0, 0.1], x: 'Þetta er eitt af fyrstu merkjunum.', kedja: ['Framhluti liðpokans er orðinn stuttur.', 'Bandvefur þykknar þar.'], r: ['fsh_leid'] },
    { id: 'lyfta', n: 'Erfitt að lyfta handleggnum', p: [1.4, 4.0, 0.2], x: 'Það verður erfitt að ná upp í skáp.', kedja: ['Slakinn neðst í pokanum er horfinn.', 'Pokinn hefur skroppið saman.'], b: 'Gr 707–708', r: ['fsh_leid'] },
    { id: 'bak', n: 'Höndin kemst ekki aftur fyrir bak', p: [0.5, 2.2, -0.4], x: 'Innsnúningur er líka skertur.', kedja: ['Handleggurinn snýst ekki inn.', 'Pokinn er stífur allan hringinn.'], r: ['fsh_leid'] },
  ],
  maeling: {
    h: 'Hvernig greinist það?', x: 'Skoðun á hreyfingum axlarinnar segir mest.', r: ['fsh_leid'],
    lidir: [
      { id: 'hreyfing', n: 'Hreyfing með hjálp', heil: 'Öxlin hreyfist jafn langt og hin.', x: 'Sá sem skoðar hreyfir handlegginn. Ef hann stoppar líka þá er liðurinn sjálfur stífur.', r: ['fsh_leid'], s: 0.5 },
      { id: 'mynd', n: 'Röntgenmynd', heil: 'Hún er eðlileg.', x: 'Hún er líka eðlileg í frosinni öxl. Myndin útilokar slitgigt og liðhlaup.', r: ['fsh_vatn'], s: 0.5 },
      { id: 'sykur', n: 'Blóðsykur', heil: 'Innan marka.', x: 'Sykursýki eykur líkurnar. Um 2–5% allra fá frosna öxl en 10,8–30% fólks með sykursýki.', r: ['fsh_leid'], s: 0.25 },
    ],
  },
  kedja: ['Bólga í liðhimnunni', 'Bandvefsfrumur mynda kollagen', 'Liðpokinn þykknar og skreppur', 'Öxlin hreyfist ekki'],
  lyf: [{ id: 'ibufen', skref: 'Verkurinn', hlekkur: 0 }],
  inngrip: [
    { id: 'steri', n: 'Barksterasprauta', hlekkur: 0, an: 1, med: 5, h: 'Dregur úr bólgu í liðnum', x: 'Hún minnkar verk og eykur hreyfingu fyrstu vikurnar. Eftir eitt ár var enginn munur. Blóðsykur getur hækkað tímabundið.', r: ['fsh_sprauta', 'fsh_leid'] },
    { id: 'vatn', n: 'Vatnsþensla', hlekkur: 2, an: 2, med: 6, h: 'Pokinn þaninn með vökva', x: 'Saltvatni er sprautað í liðinn, oft með stera og deyfilyfi. Þrýstingurinn teygir á pokanum.', r: ['fsh_vatn'] },
    { id: 'adgerd', n: 'Sjúkraþjálfun eða aðgerð', hlekkur: 3, an: 2, med: 7, h: 'Hreyfingin sótt aftur', x: 'Pokinn er teygður með æfingum, eða losaður í svæfingu eða liðspeglun. Í stórri breskri rannsókn var engin af þessum leiðum skýrt betri en hinar eftir ár.', r: ['fsh_frost'] },
  ],
  spurn: [
    { q: 'Hvað er það sem festir öxlina?', o: ['Þykkur og stuttur liðpoki', 'Slitinn vöðvi', 'Brotið bein', 'Lömuð taug'], x: 'Bandvefur þéttist í pokanum.', r: ['fsh_leid'] },
    { q: 'Hvaða hreyfing tapast snemma?', o: ['Útsnúningur', 'Að kreppa hnefann', 'Að beygja olnbogann', 'Að yppta öxlum'], x: 'Framhluti pokans þrengist.', r: ['fsh_leid'] },
    { q: 'Hvaða sjúkdómur eykur líkurnar?', o: ['Sykursýki', 'Astmi', 'Mígreni', 'Gláka'], x: 'Skjaldkirtilssjúkdómar tengjast þessu líka.', r: ['fsh_leid'] },
    { q: 'Hvað sést á röntgenmynd?', o: ['Oftast ekkert óeðlilegt', 'Brot í herðablaðinu', 'Stór hola í beininu', 'Beinin eru vaxin saman'], x: 'Myndin er til að útiloka annað.', r: ['fsh_vatn'] },
  ],
  visb: ['Ég er algengust á aldrinum 40 til 60 ára.', 'Ég kem hægt, stend lengi og fer oftast af sjálfu mér.', 'Fólk með sykursýki fær mig oftar.', 'Handleggurinn kemst hvorki upp né út.'],
}
