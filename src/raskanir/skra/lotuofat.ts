import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff9d5c', 'Hungurboð'], ['#7ee0c0', 'Sedduboð'], ['#ffd04a', 'Umbun'], ['#8fd0ff', 'Bremsa framheila']]
export const lotuofat: Roskun = {
  id: 'lotuofat', n: 'Lotuofát', flokkur: 'at', lina: 'Umbunin yfirgnæfir sedduna', litur: '#ffa36b', leit: 'lotuofát ofátsröskun binge eating disorder bed átröskun ofát sedda ghrelín leptín', hjalp: 'at', tenglar: [['Lotugræðgi', '#/raskanir/lotugraedgi'], ['Offita', '#/sjukdomar/offita']],
  hvar: {
    h: 'Magi og heili tala saman', x: 'Hungur og sedda berast frá maga og þörmum til heilans. Þar togast þau á við umbun og líðan. Smelltu á stað.', r: ['rask_ofa_yfir'],
    stadir: [
      stad('magi', 'Boðin breytast', { h: 'Segir til um hungur', x: 'Ghrelín hækkar fyrir máltíð og fellur eftir hana.', b: 'Gu 848' }, { h: 'Önnur gildi', x: 'Ghrelín hefur mælst lægra og leptín hærra hjá fólki sem missir stjórn á áti. Rannsóknirnar eru fáar.', r: ['rask_ofa_yfir'], vissa: 'ovist' }),
      stad('undirstuka', 'Seddan nær síður í gegn', { h: 'Vegur hungur og seddu', x: 'Undirstúkan les ghrelín, leptín og önnur hormón.', b: 'Gu 846' }, { h: 'Hugsanlega dauf fyrir seddu', x: 'Sedduhormónin berast en svarið virðist minna.', r: ['rask_ofa_yfir'], vissa: 'ovist' }, undefined, -90),
      stad('umbun', 'Umbunin togar', { h: 'Matur gleður', x: 'Dópamín merkir mat sem eitthvað gott.', b: 'Me 289' }, { h: 'Önnur svörun við mat', x: 'Úrvinnsla umbunar er breytt, líka í samanburði við fólk í sömu þyngd án röskunarinnar.', r: ['rask_ofa_yfir'], vissa: 'liklegt' }),
      stad('framheili', 'Minni bremsa', { h: 'Segir stopp', x: 'Framheilinn stöðvar hegðun sem er byrjuð.', b: 'Me 294' }, { h: 'Minni virkni', x: 'Virknin er minni í verkefnum sem reyna á að halda aftur af sér.', r: ['rask_ofa_yfir'], vissa: 'liklegt' }),
    ],
  },
  bilun: {
    sena: 'Togid', horn: HORN, lykill: LYKILL,
    heil: { h: 'Seddan stoppar máltíðina', x: 'Þegar maginn fyllist berast sedduboð og áhuginn á mat dvínar.', b: 'Gu 848' },
    sjuk: { h: 'Seddan nær ekki að stoppa', x: 'Umbun og vanlíðan toga áfram þótt maginn sé fullur. Á eftir koma skömm og leiði, en engin uppbót eins og í lotugræðgi.', r: ['rask_ofa_yfir'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Togid', horn: HORN, lykill: LYKILL, heiti: 'Ein lota',
    stig: [
      { n: 'Máltíð', h: 'Jafnvægi', x: 'Hungur og sedda skiptast á.', b: 'Gu 848' },
      { n: 'Undanfari', h: 'Streita, leiði eða langt hlé', x: 'Megrun, stríðni vegna þyngdar og erfiðar tilfinningar auka líkur á lotum.', r: ['rask_ofa_yfir'], vissa: 'stadfest' },
      { n: 'Lota', h: 'Ekki hægt að hætta', x: 'Mikið er borðað, oft hratt og í einrúmi, þótt fólk sé ekki svangt.', r: ['rask_ofa_yfir'] },
      { n: 'Eftir á', h: 'Skömm og leiði', x: 'Vanlíðanin getur sjálf orðið kveikja að næstu lotu. Aðeins um helmingur leitar sér nokkurn tíma hjálpar.', r: ['rask_ofa_yfir'] },
      { n: 'Meðferð', h: 'Seddan heyrist aftur', x: 'Samtalsmeðferð er fyrsta val. Margir hætta alveg að fá lotur.', r: ['rask_ofa_yfir', 'rask_ofa_ham'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Ef þú þekkir þetta hjá þér er gott að tala við heilsugæsluna eða 1717. Hringdu í 112 í neyð.',
  },
  einkenni: [
    { id: 'stjorn', n: 'Tilfinning um stjórnleysi', p: pt('framheili'), x: 'Fólki finnst það ekki geta hætt eða ráðið hvað það borðar.', kedja: ['Bremsan er veikari en hvötin.', 'Umbunarkerfið svarar mat á annan hátt.'], r: ['rask_ofa_yfir'] },
    { id: 'sadd', n: 'Borðað fram yfir seddu', p: pt('magi'), x: 'Maginn er óþægilega fullur.', kedja: ['Sedduboðin ná síður í gegn.', 'Hratt er borðað og boðin eru lengi á leiðinni.'], b: 'Gu 848', r: ['rask_ofa_yfir'] },
    { id: 'lidan', n: 'Skömm og depurð', p: pt('mandla'), x: 'Margir borða einir og segja engum frá.', kedja: ['Fordómar um þyngd auka vanlíðan.', 'Vanlíðanin ýtir undir næstu lotu.'], r: ['rask_ofa_yfir'] },
    { id: 'likami', n: 'Áhrif á líkamann', p: pt('hjarta'), x: 'Þyngd getur aukist og með henni blóðþrýstingur og blóðsykur. Fólk í öllum þyngdarflokkum getur haft röskunina.', kedja: ['Orkan fer í forða.', 'Engin uppbót fylgir lotunum.'], r: ['rask_ofa_yfir'] },
  ],
  maeling: {
    h: 'Samtal án fordóma', x: 'Röskunin greinist oft seint því spurt er um þyngd en ekki lotur.', r: ['rask_ofa_yfir'],
    lidir: [
      { id: 'lotur', n: 'Lotur', heil: 'Stundum borðað yfir sig, til dæmis í veislu.', x: 'Lotur að minnsta kosti vikulega í þrjá mánuði, með stjórnleysi og vanlíðan.', r: ['rask_ofa_yfir'], s: 0.5 },
      { id: 'uppbot', n: 'Engin uppbót', heil: 'Á ekki við.', x: 'Ef reynt er reglulega að bæta fyrir loturnar er frekar um lotugræðgi að ræða.', r: ['rask_ofa_yfir'], s: 0.75 },
      { id: 'heilsa', n: 'Líkamleg heilsa', heil: 'Blóðþrýstingur og blóðsykur í lagi.', x: 'Þetta er kannað án þess að gera þyngdina að aðalatriði.', r: ['rask_ofa_yfir'], s: 0.75 },
    ],
  },
  kedja: ['Megrun, streita eða leiði', 'Umbun togar í mat', 'Seddan og bremsan ná ekki að stoppa', 'Skömm sem kveikir næstu lotu'],
  lyf: [{ id: 'elvanse', skref: 'Taugamótin', hlekkur: 1 }],
  inngrip: [
    { id: 'samtal', n: 'Samtalsmeðferð', hlekkur: 3, an: 3, med: 4, h: 'Færri lotur', x: 'Hugræn atferlismeðferð og meðferð sem beinist að samskiptum draga báðar úr lotum. Þyngdin breytist yfirleitt lítið.', r: ['rask_ofa_yfir', 'rask_ofa_ham'], vissa: 'stadfest' },
    { id: 'lisdex', n: 'Lisdexamfetamín', hlekkur: 1, an: 2, med: 4, h: 'Meira dópamín og noradrenalín', x: 'Lyfið fækkaði lotudögum meira en lyfleysa. Það er samþykkt við lotuofáti í Bandaríkjunum en ekki í Evrópu.', r: ['rask_ofa_lisd', 'rask_ofa_yfir'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Græðgi', adur: 'Þetta er bara skortur á aga.', nu: 'Lotuofát fékk eigin greiningu í DSM-5 árið 2013. Munur sést í umbun og sjálfstjórn í heila.', vissa: 'stadfest', r: ['rask_ofa_yfir'] },
    { n: 'Megrun sem lausn', adur: 'Best er að fara í stranga megrun.', nu: 'Megrun er þekktur áhættuþáttur. Markmið meðferðar er að loturnar hætti.', vissa: 'stadfest', r: ['rask_ofa_yfir'] },
  ],
  spurn: [
    { q: 'Hvað greinir lotuofát frá lotugræðgi?', o: ['Engin regluleg uppbót eftir lotur', 'Engar lotur', 'Aðeins karlar fá það', 'Alltaf lág þyngd'], x: 'Loturnar sjálfar eru svipaðar.', r: ['rask_ofa_yfir'] },
    { q: 'Hvert er markmið meðferðar?', o: ['Að loturnar hætti', 'Sem hraðast þyngdartap', 'Strangari reglur um mat', 'Að sleppa morgunmat'], x: 'Megrun getur ýtt undir lotur.', r: ['rask_ofa_yfir'] },
    { q: 'Hvaða svæði les ghrelín og leptín?', o: ['Undirstúka', 'Litli heili', 'Hnakkablað', 'Brú'], x: 'Þar eru hungurstöðvarnar.', b: 'Gu 846' },
    { q: 'Hvað er fyrsta val í meðferð?', o: ['Samtalsmeðferð', 'Skurðaðgerð', 'Fasta', 'Insúlín'], x: 'Hún dregur úr lotum hjá mörgum.', r: ['rask_ofa_yfir'] },
  ],
  visb: ['Maður borðar einn á kvöldin eftir erfiða daga.', 'Hann heldur áfram þótt hann sé löngu saddur.', 'Hann skammast sín og segir engum frá.', 'Hann reynir ekki að bæta fyrir það eftir á.'],
}
