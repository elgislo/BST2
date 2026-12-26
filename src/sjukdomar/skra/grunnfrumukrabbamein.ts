import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#6a56b0', 'Krabbameinsfruma'], ['#c07e6c', 'Heilbrigð hyrnisfruma'], ['#3fae8c', 'PTCH1, hemillinn'], ['#e08a3a', 'SMO, kveikir á vexti'], ['#ffd24a', 'Vaxtarboð inn í kjarna'], ['#c8323a', 'Æð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const grunnfrumukrabbamein: Sjukdomur = {
  id: 'grunnfrumukrabbamein', n: 'Grunnfrumukrabbamein', flokkur: 'krabbi', lina: 'Algengasta krabbameinið vex hægt í húðinni', litur: '#e0a090', iBlodi: false, leit: 'grunnfrumukrabbamein basal cell carcinoma bcc húðkrabbamein sól ljósabekkir útfjólublátt hedgehog ptch vismódegíb imíkvímód mohs sár sem grær ekki',
  hvar: {
    h: 'Oftast þar sem sólin skín', x: 'Þetta er algengasta krabbamein í heimi. Það vex hægt og dreifir sér mjög sjaldan. Smelltu á stað.', b: 'Ro 864; 106',
    stadir: [
      { id: 'andlit', n: 'Andlit', p: [-0.1, 6.45, 0.85], hl: -90, sv: 'blettur', d: 8, m: 'Algengasti staðurinn', an: { h: 'Húðin endurnýjast sjálf', x: 'Stofnfrumur neðst í húðþekjunni skipta sér og nýjar frumur færast upp.', b: '95' }, med: { h: 'Perlugljáandi bóla', x: 'Algengasta gerðin er hnútur á höfði eða hálsi.', b: 'Ro 864', r: ['bcc_yfir'] } },
      { id: 'bolur', n: 'Bolur', p: [0.55, 3.4, 0.75], hl: 90, sv: 'blettur', d: 9, m: 'Flatur blettur', an: { h: 'Oftast í skugga', x: 'Húðin þar fær sól í fríum og útfjólublátt ljós í ljósabekkjum.', b: '106', r: ['bcc_island'] }, med: { h: 'Rauðleitur og þunnur', x: 'Þessi gerð liggur grunnt og getur minnt á exem.', r: ['bcc_yfir'] } },
      { id: 'fotur', n: 'Fótleggur', p: [1, -4.6, 0.3], hl: 80, sv: 'blettur', d: 9, m: 'Fjölgar hjá konum', an: { h: 'Húð sem sér sjaldan sól', x: 'Á Íslandi er hún oftast hulin fötum.', r: ['bcc_island'] }, med: { h: 'Fjölgaði mest á bol og fótleggjum', x: 'Á Íslandi greinast um 83 af 100.000 konum á ári en 60 af 100.000 körlum. Fjölgunin varð um leið og ljósabekkir og ferðalög urðu vinsæl.', r: ['bcc_island'] } },
    ],
  },
  bilun: {
    sena: 'Grunnfrumumein', horn: HORN, lykill: LYKILL,
    heil: { h: 'Ein röð af grunnfrumum', x: 'Þær sitja neðst í húðþekjunni og skipta sér í takt við þörfina. Próteinið PTCH1 heldur aftur af vextinum.', b: '95; Ro 864', r: ['bcc_hh'] },
    sjuk: { h: 'Hemillinn er farinn', x: 'Án PTCH1 er alltaf kveikt á SMO. Frumurnar fjölga sér og vaxa í hreiðrum niður í leðurhúðina.', b: 'Ro 864', r: ['bcc_hh'] },
  },
  framvinda: {
    sena: 'Grunnfrumumein', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Jöfn endurnýjun', x: 'Nýjar frumur færast upp og þær elstu flagna af.', b: '95' },
      { n: 'Sólarskaði', h: 'Ljósið skemmir DNA', x: 'Fruman lagar flestar skemmdir. Ef PTCH1 hættir að virka eða SMO festist í gangi hverfur hemillinn.', b: 'Ro 200, 864', r: ['bcc_hh'] },
      { n: 'Grunnt', h: 'Lítil hreiður undir þekjunni', x: 'Frumurnar hanga neðan í húðþekjunni. Á yfirborðinu sést rauðleitur blettur.', b: 'Ro 864', r: ['bcc_yfir'] },
      { n: 'Hnútur', h: 'Hreiðrin stækka niður á við', x: 'Bólan er perlugljáandi með fíngerðum æðum. Ystu frumurnar raða sér hlið við hlið eins og girðing.', b: 'Ro 864, 865' },
      { n: 'Sár', h: 'Vefurinn í kring skemmist', x: 'Miðjan opnast og grær ekki. Ef ekkert er gert í mörg ár getur meinið vaxið inn í bein.', b: 'Ro 864' },
    ],
    smatt: 'Um 40% fá annað grunnfrumukrabbamein innan fimm ára og því er fylgst með húðinni á eftir. Meinvörp eru mjög sjaldgæf. Myndin er einfölduð og hlutföllin eru ekki rétt.',
  },
  einkenni: [
    { id: 'bola', n: 'Bóla sem fer ekki', p: [-0.1, 6.45, 0.85], x: 'Hún er oft gljáandi og stækkar hægt.', kedja: ['Hreiður af frumum lyfta húðinni.', 'Grunnfrumur fjölga sér án þess að stoppa.', 'Hemillinn PTCH1 er bilaður.'], b: 'Ro 864' },
    { id: 'aedar', n: 'Fíngerðar æðar', p: [0.35, 6.6, 0.8], x: 'Þær eru víkkaðar og sjást í gegnum þunna húðina yfir hnútnum.', kedja: ['Æðar undir þekjunni víkka.', 'Hnútur vex í leðurhúðinni.', 'Vaxtarboðin slokkna aldrei.'], b: 'Ro 864' },
    { id: 'sar', n: 'Sár sem grær ekki', p: [-0.35, 6.9, 0.75], x: 'Hrúður sest á það en sárið er áfram opið undir.', kedja: ['Þekjan yfir hnútnum brestur.', 'Meinið vex inn í vefinn og skemmir hann.', 'Vaxtarboðin slokkna aldrei.'], b: 'Ro 864', r: ['bcc_yfir'] },
    { id: 'flatur', n: 'Rauður flatur blettur', p: [0.55, 3.4, 0.75], x: 'Hann er oft á bol, handleggjum eða fótleggjum og getur flagnað.', kedja: ['Lítil hreiður hanga neðan í þekjunni.', 'Þau hafa ekki vaxið djúpt.', 'Grunnfrumur með skemmt DNA fjölga sér.'], b: 'Ro 864', r: ['bcc_yfir'] },
  ],
  maeling: {
    h: 'Hvernig er það greint?', x: 'Margt annað getur litið svona út. Læknir metur blettinn og vefjasýni staðfestir.', r: ['bcc_yfir'],
    lidir: [
      { id: 'skodun', n: 'Stækkun í góðu ljósi', heil: 'Jafn litur og engar áberandi æðar.', x: 'Greinóttar æðar sjást á bleikum og perlugljáandi grunni.', r: ['bcc_yfir'], s: 0.75 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Ein röð af grunnfrumum neðst í þekjunni.', x: 'Hreiður af dökkum frumum. Ysta röðin stendur þétt saman og rifa skilur hana frá vefnum í kring.', b: 'Ro 864, 865', s: 0.75 },
      { id: 'dypt', n: 'Gerð og dýpt', heil: 'Engin hreiður í leðurhúðinni.', x: 'Grunnt mein og djúpur hnútur fá oft ólíka meðferð.', b: 'Ro 864', r: ['bcc_yfir'], s: 0.5 },
    ],
  },
  kedja: ['Útfjólublátt ljós skemmir DNA', 'Hemillinn PTCH1 bilar', 'Frumur vaxa í hreiðrum niður í leðurhúð', 'Sár sem grær ekki'],
  lyf: [],
  inngrip: [
    { id: 'skurdur', n: 'Skurðaðgerð', hlekkur: 2, an: 3, med: 5, h: 'Meinið tekið með brún í kring', x: 'Vefurinn er svo skoðaður í smásjá til að sjá hvort brúnirnar séu hreinar. Eftir fimm ár var meinið enn horfið hjá um 98%.', b: 'Ro 864', r: ['bcc_sins', 'bcc_yfir'] },
    { id: 'mohs', n: 'Mohs-aðgerð', hlekkur: 2, an: 3, med: 6, h: 'Lag fyrir lag', x: 'Hvert lag er skoðað í smásjá og aðeins skorið aftur þar sem frumur finnast. Í rannsókn á meinum í andliti sem höfðu áður komið aftur tóku 3,9% sig upp á tíu árum, en 13,5% eftir venjulegan skurð.', r: ['bcc_mohs', 'bcc_yfir'] },
    { id: 'imikvimod', n: 'Imíkvímód', hlekkur: 2, an: 2, med: 7, h: 'Ónæmiskerfið vakið', x: 'Kremið sest á viðtakann TLR7 í ónæmisfrumum. Þær losa interferón og fleiri boðefni og ráðast á meinið. Eftir fimm ár var það horfið hjá 82,5%, en 97,7% eftir skurð.', b: 'GG 1823; Ja 835', r: ['bcc_sins'] },
    { id: 'pdt', n: 'Ljósvirk meðferð', hlekkur: 2, an: 2, med: 8, h: 'Krem og rautt ljós', x: 'Efni í kreminu gerir frumurnar viðkvæmar fyrir ljósi og þær deyja þegar rauða ljósið skín á þær. Eftir þrjú ár voru 58% laus við grunnt mein, en 80% eftir imíkvímód.', r: ['bcc_pdt', 'bcc_yfir'] },
    { id: 'vismo', n: 'Vismódegíb', hlekkur: 1, an: 4, med: 9, h: 'Slökkt á SMO', x: 'Taflan stöðvar vaxtarboðin þótt hemillinn sé bilaður. Mein sem ekki var hægt að skera minnkuðu hjá 43%. Vöðvakrampar, hárlos og breytt bragðskyn eru algeng.', r: ['bcc_vismo', 'bcc_hh'] },
  ],
  tenglar: [['Sortuæxli', '#/sjukdomar/sortuaexli']],
  spurn: [
    { q: 'Hvaðan kemur grunnfrumukrabbamein?', o: ['Úr neðsta lagi húðþekjunnar', 'Úr hornlaginu', 'Úr litfrumum', 'Úr fitulaginu'], x: 'Frumurnar líkjast grunnfrumunum sem þær komu af.', b: 'Ro 864; 106' },
    { q: 'Hvað gerir PTCH1 í heilbrigðri húðfrumu?', o: ['Heldur aftur af SMO og vexti', 'Býr til litarefni', 'Festir frumuna við grunnhimnuna', 'Lagar DNA'], x: 'Þegar það bilar er alltaf kveikt á vaxtarboðunum.', b: 'Ro 864', r: ['bcc_hh'] },
    { q: 'Hve oft dreifir þetta krabbamein sér til annarra líffæra?', o: ['Mjög sjaldan', 'Í um helmingi tilfella', 'Nær alltaf', 'Aðeins hjá börnum'], x: 'Það getur samt skemmt mikið í kringum sig ef ekkert er gert.', b: 'Ro 168, 864; 106' },
    { q: 'Hver er langstærsti áhættuþátturinn?', o: ['Útfjólublátt ljós', 'Reykingar', 'Sykur', 'Streita'], x: 'Fólk með ljósa húð er í mestri hættu.', b: 'Ro 864; 106' },
  ],
  visb: ['Lítil bóla á nefinu hefur verið þar í heilt ár.', 'Hún er perlugljáandi og fíngerðar æðar sjást í henni.', 'Hrúður kemur og fer en hún grær aldrei alveg.', 'Meinið er úr neðsta lagi húðþekjunnar og dreifir sér nær aldrei.'],
}
