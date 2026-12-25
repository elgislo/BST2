import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ffb347', 'Hungur og hvöt'], ['#8fd0ff', 'Bremsa framheila'], ['#c98aff', 'Kalíum']]
export const lotugraedgi: Roskun = {
  id: 'lotugraedgi', n: 'Lotugræðgi', flokkur: 'at', lina: 'Strangar reglur, lotur og skömm í hring', litur: '#ff8fa8', iBlodi: true, leit: 'lotugræðgi búlimía bulimia nervosa átröskun lotuát kalíum glerungur', hjalp: 'at', tenglar: [['Lystarstol', '#/raskanir/lystarstol'], ['Lotuofát', '#/raskanir/lotuofat'], ['Tennur og munnur', '#/tennur']],
  hvar: {
    h: 'Sést sjaldan utan á fólki', x: 'Flestir eru í venjulegri þyngd. Röskunin sést frekar í blóðprufu, tönnum og líðan. Smelltu á stað.', b: 'Ro 296', r: ['rask_bul_yfir'],
    stadir: [
      stad('framheili', 'Bremsan gefur eftir', { h: 'Heldur aftur af hvötum', x: 'Framheili og djúpkjarnar vinna saman að því að stöðva hegðun.', b: 'Me 294' }, { h: 'Minni virkni', x: 'Konur með lotugræðgi virkjuðu þessi svæði minna í verkefni sem reyndi á sjálfstjórn.', r: ['rask_bul_stjorn'], vissa: 'liklegt' }),
      stad('hjarta', 'Takturinn í hættu', { h: 'Kalíum heldur taktinum', x: 'Rétt magn kalíums í blóði þarf til að hjartað slái jafnt.', b: 'Gu 361' }, { h: 'Of lítið kalíum', x: 'Kalíum tapast og hjartsláttartruflanir geta orðið lífshættulegar. Þetta sést ekki á fólki.', b: 'Ro 296', r: ['rask_bul_fylgi'], vissa: 'stadfest' }),
      stad('velinda', 'Sár af magasýru', { h: 'Þolir ekki sýru vel', x: 'Hringvöðvi heldur magainnihaldi venjulega niðri.', b: 'Gu 765' }, { h: 'Erting og rifur', x: 'Magasýra ertir slímhúðina og í slæmum tilvikum rifnar hún.', b: 'Ro 296', vissa: 'stadfest' }),
      stad('munnur', 'Glerungurinn eyðist', { h: 'Harðasta efni líkamans', x: 'Glerungur hlífir tönninni en endurnýjast ekki.', b: 'Gu 969' }, { h: 'Sýran leysir hann upp', x: 'Tannlæknir tekur stundum fyrstur eftir röskuninni. Munnvatnskirtlar geta líka bólgnað.', r: ['rask_bul_tenn', 'rask_bul_fylgi'], vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Vitahringur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Matur er bara matur', x: 'Hungur kemur, fólk borðar og seddan tekur við.', b: 'Gu 848' },
    sjuk: { h: 'Hringur sem nærir sig sjálfur', x: 'Strangar reglur kalla á hungur, hungrið á lotu, lotan á skömm og skömmin á enn strangari reglur.', r: ['rask_bul_yfir', 'rask_bul_ham'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Vitahringur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Reglur um mat', h: 'Byrjar oft með megrun', x: 'Sjálfsmatið fer að snúast um líkamann og reglurnar verða strangari.', r: ['rask_bul_yfir'] },
      { n: 'Hungur og hvöt', h: 'Líkaminn svarar', x: 'Ghrelín hækkar þegar lítið er borðað. Það ýtir á hungurstöðvar í undirstúku.', b: 'Gu 846, 848' },
      { n: 'Lota og skömm', h: 'Stjórnin hverfur', x: 'Mikið er borðað á stuttum tíma og fólki finnst það ekki geta hætt. Reynt er að bæta fyrir það eftir á.', r: ['rask_bul_yfir'] },
      { n: 'Líkaminn', h: 'Kalíum fellur', x: 'Söltin fara úr skorðum og hjartað verður viðkvæmt. Yfirlið eða óreglulegur hjartsláttur kalla á lækni strax.', b: 'Ro 296', r: ['rask_bul_fylgi', 'rask_bul_danir'], vissa: 'stadfest' },
      { n: 'Bati', h: 'Hringurinn opnast', x: 'Reglulegar máltíðir taka hungrið úr hringnum. Um tveir þriðju höfðu náð bata níu árum síðar í langri rannsókn.', r: ['rask_bul_ham', 'rask_bul_bati'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Ef þú þekkir þetta hjá þér eða öðrum er gott að tala við heilsugæsluna eða 1717. Hringdu í 112 í neyð.',
  },
  einkenni: [
    { id: 'lota', n: 'Lotur', p: pt('magi'), x: 'Mikið er borðað á stuttum tíma og því fylgir tilfinning um stjórnleysi.', kedja: ['Bremsa framheilans gefur eftir.', 'Hungur og vanlíðan toga saman.', 'Strangar reglur bjuggu hungrið til.'], r: ['rask_bul_stjorn', 'rask_bul_yfir'] },
    { id: 'throttur', n: 'Þróttleysi og hjartsláttarónot', p: pt('hjarta'), x: 'Vöðvar verða slappir og hjartað slær óreglulega.', kedja: ['Kalíum í blóði er of lágt.', 'Það breytir spennu yfir himnu vöðvafrumna.', 'Vökvi og sölt hafa tapast.'], b: 'Ro 296; Gu 361' },
    { id: 'kinnar', n: 'Bólgnir munnvatnskirtlar', p: pt('andlit'), x: 'Kinnarnar virðast fyllri fyrir framan eyrun.', kedja: ['Vangakirtlarnir stækka.', 'Það gengur yfirleitt til baka með bata.'], r: ['rask_bul_fylgi'] },
    { id: 'skomm', n: 'Skömm og leynd', p: pt('mandla'), x: 'Fólk felur þetta fyrir öðrum, oft í mörg ár.', kedja: ['Sjálfsmatið hangir á þyngd og útliti.', 'Leyndin seinkar hjálp.'], r: ['rask_bul_yfir'] },
  ],
  maeling: {
    h: 'Viðtal og blóðprufa', x: 'Ekkert eitt líkamlegt merki greinir röskunina. Þyngdin segir lítið.', b: 'Ro 296',
    lidir: [
      { id: 'vidtal', n: 'Viðtal', heil: 'Matur stýrir ekki líðan.', x: 'Spurt er um lotur, stjórn, reglur um mat og hvað fólki finnst um líkama sinn.', b: 'Ro 296', r: ['rask_bul_yfir'], s: 0.5 },
      { id: 'kalium', n: 'Kalíum í blóði', heil: 'Um 4 mmól/l og sveiflast lítið.', x: 'Lágt gildi er hættumerki. Það getur verið venjulegt þótt röskunin sé alvarleg.', b: 'Gu 361', r: ['rask_bul_fylgi'], s: 0.75 },
      { id: 'rit', n: 'Hjartalínurit', heil: 'Jafn taktur.', x: 'Sýnir hvort saltatapið hefur áhrif á hjartað.', b: 'Ro 296', r: ['rask_bul_fylgi'], s: 0.75 },
    ],
  },
  kedja: ['Sjálfsmat hangir á líkamanum', 'Strangar reglur um mat', 'Hungur og lota', 'Skömm og tap á söltum'],
  lyf: [{ id: 'fluoxetin', skref: 'Ferjan', hlekkur: 2 }],
  inngrip: [
    { id: 'ham', n: 'Hugræn atferlismeðferð', hlekkur: 1, an: 2, med: 4, h: 'Reglulegar máltíðir, færri lotur', x: 'Byrjað er á föstum matartímum. Síðan er unnið með reglurnar og hugsanir um líkamann.', r: ['rask_bul_ham'], vissa: 'stadfest' },
    { id: 'solt', n: 'Sölt leiðrétt', hlekkur: 3, an: 3, med: 1, h: 'Hjartað fær kalíum aftur', x: 'Alvarlegur skortur er meðhöndlaður á sjúkrahúsi. Það ver hjartað en rýfur ekki hringinn.', r: ['rask_bul_fylgi'], b: 'Ro 296', vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Sést á fólki', adur: 'Átröskun sést á því hve grannt fólk er.', nu: 'Flestir með lotugræðgi eru í venjulegri þyngd og hættan getur samt verið mikil.', vissa: 'stadfest', b: 'Ro 296', r: ['rask_bul_danir'] },
    { n: 'Vægari en lystarstol', adur: 'Lotugræðgi er ekki eins alvarleg.', nu: 'Dánartíðni er líka hækkuð, meðal annars vegna sjálfsvíga. Batahorfur eru samt góðar.', vissa: 'stadfest', r: ['rask_bul_danir', 'rask_bul_bati'] },
  ],
  spurn: [
    { q: 'Hvað gerir lotugræðgi hættulega fyrir hjartað?', o: ['Of lítið kalíum í blóði', 'Of mikið járn', 'Of hár blóðsykur', 'Of margar blóðflögur'], x: 'Það veldur hjartsláttartruflunum.', b: 'Ro 296' },
    { q: 'Hvernig er þyngd fólks með lotugræðgi oftast?', o: ['Venjuleg', 'Mjög lág', 'Mjög há', 'Alltaf breytileg um 20 kg'], x: 'Þess vegna sést röskunin sjaldan utan á.', b: 'Ro 296' },
    { q: 'Hvað er oft fyrsta skrefið í meðferð?', o: ['Reglulegar máltíðir', 'Strangari reglur', 'Nýtt mataræði', 'Fasta'], x: 'Þá minnkar hungrið sem ýtir undir lotur.', r: ['rask_bul_ham'] },
    { q: 'Hvaða hormón hækkar við föstu og eykur hungur?', o: ['Ghrelín', 'Leptín', 'Insúlín', 'Kalsítónín'], x: 'Það kemur úr maganum.', b: 'Gu 848' },
  ],
  visb: ['Tannlæknir sér eyddan glerung hjá ungri konu.', 'Hún er í venjulegri þyngd.', 'Blóðprufa sýnir lágt kalíum.', 'Hún segir að sér finnist hún missa stjórn á mat.'],
}
