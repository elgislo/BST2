import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff5a5a', 'Hraða leiðin'], ['#8fd0ff', 'Hæga leiðin um heilabörk'], ['#ffb347', 'Ótti eða blóðþrýstingur']]
export const faelni: Roskun = {
  id: 'faelni', n: 'Sértæk fælni', flokkur: 'kvidi', lina: 'Mandlan bregst við áður en hugsunin kemst að', litur: '#ff8f6b', leit: 'fælni fóbía phobia köngulær hæðir flughræðsla sprautuhræðsla blóðfælni lofthræðsla innilokunarkennd', hjalp: 'lidan', tenglar: [['Ofsakvíði', '#/raskanir/ofsakvidi'], ['Augað', '#/auga']],
  hvar: {
    h: 'Hraður ótti og hæg skynsemi', x: 'Fólk veit oft að hættan er lítil. Líkaminn svarar samt á augabragði. Smelltu á stað.', b: 'Me 581',
    stadir: [
      stad('mandla', 'Bregst strax við', { h: 'Tekur við boðum úr stúku og berki', x: 'Hún getur svarað áður en heilabörkurinn hefur greint hvað þetta er.', b: 'Me 561' }, { h: 'Svarar of sterkt', x: 'Virkni í möndlu og eyjarberki er aukin þegar fólk sér það sem það óttast.', b: 'Me 582', r: ['rask_fae_mynd'], vissa: 'stadfest' }),
      stad('hnakki', 'Sér hvað þetta er', { h: 'Greinir smáatriði', x: 'Sjónbörkurinn vinnur nákvæma mynd en er lengur að því.', b: 'Gu 623' }, { h: 'Kemur of seint', x: 'Myndin er rétt en óttinn er þegar farinn af stað.', b: 'Me 561', r: ['rask_fae_hratt'], vissa: 'liklegt' }, undefined, 105),
      stad('framheili', 'Veit betur', { h: 'Leiðréttir viðbragð', x: 'Framheilinn getur dempað möndluna þegar engin hætta er á ferð.', b: 'Me 580' }, { h: 'Nær ekki að róa', x: 'Fólk segir „ég veit þetta er kjánalegt“ og óttast samt.', b: 'Me 581', vissa: 'liklegt' }, undefined, 60),
      stad('hjarta', 'Blóðfælni er öðruvísi', { h: 'Hraðar sér í ótta', x: 'Í flestri fælni hækka púls og blóðþrýstingur.', b: 'Gu 739' }, { h: 'Hækkar og hrapar svo', x: 'Þegar fólk með blóðfælni sér blóð hægir á hjartanu og þrýstingurinn fellur. Þá getur liðið yfir það.', b: 'Gu 204', vissa: 'stadfest' }),
    ],
  },
  bilun: {
    sena: 'Leidirnar', horn: HORN, lykill: LYKILL,
    heil: { h: 'Kipptist við og hló svo', x: 'Hraða leiðin varar við. Hæga leiðin sér að þetta er bara lítil könguló og róar.', b: 'Me 561' },
    sjuk: { h: 'Óttinn heldur áfram', x: 'Hraða leiðin yfirgnæfir. Fólk flýr áður en líkaminn fær að róast.', b: 'Me 561, 581', r: ['rask_fae_mynd', 'rask_fae_hratt'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Leidirnar', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Varkárni', h: 'Hjálpar okkur að lifa', x: 'Margir óttast hæðir og dýr dálítið. Það er gagnlegt.', r: ['rask_faelni_yf'] },
      { n: 'Áreiti', h: 'Mandlan á undan', x: 'Mandlan svaraði hræddum andlitum á 74 þúsundustu úr sekúndu í mælingum innan úr heila.', r: ['rask_fae_hratt'], vissa: 'liklegt' },
      { n: 'Fælni', h: 'Flótti og forðun', x: 'Milli 3 og 15% fólks fá sértæka fælni einhvern tíma. Hæðir og dýr eru algengust.', r: ['rask_faelni_yf'], vissa: 'stadfest' },
      { n: 'Blóðfælni', h: 'Fyrst upp, svo hratt niður', x: 'Flökkutaugin hægir á hjartanu og æðar í vöðvum víkka. Heilinn fær of lítið blóð í smástund.', b: 'Gu 204' },
      { n: 'Meðferð', h: 'Minni ótti í hvert sinn', x: 'Fólk nálgast það sem það óttast og bíður þar til kvíðinn hnígur. Ein löng meðferðarlota getur dugað.', r: ['rask_faelni_yf', 'rask_fae_medf'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Leiðirnar tvær eru einföldun. Fræðimenn greina á um hve mikið hraða leiðin ein og sér skýrir ótta hjá fólki.',
  },
  einkenni: [
    { id: 'kipp', n: 'Kippist við og flýr', p: pt('mandla'), x: 'Líkaminn er farinn af stað áður en hugsunin kemur.', kedja: ['Boðin fara beint úr stúku í möndlu.', 'Mandlan ræsir varnarviðbragð.'], b: 'Me 561' },
    { id: 'hjart', n: 'Hjartsláttur og sviti', p: pt('hjarta'), x: 'Kemur um leið og áreitið sést, stundum bara af mynd.', kedja: ['Driftaugakerfið fer í gang.', 'Undirstúkan fékk boð frá möndlu.'], b: 'Me 561; Gu 739' },
    { id: 'fordun', n: 'Skipuleggur lífið í kringum óttann', p: pt('framheili'), x: 'Fólk sleppir ferðalögum, bólusetningum eða lyftum.', kedja: ['Forðun gefur létti.', 'Mandlan lærir aldrei að hættan er lítil.'], b: 'Me 581, 582' },
    { id: 'yfirlid', n: 'Yfirlið við blóð eða sprautu', p: pt('stofn'), x: 'Fölvi, ógleði og svo líður yfir fólk.', kedja: ['Blóðþrýstingurinn fellur.', 'Flökkutaugin hægir á hjartanu.', 'Sterk tilfinning setti viðbragðið af stað.'], b: 'Gu 204' },
  ],
  maeling: {
    h: 'Hræðsla eða fælni?', x: 'Greiningin fer eftir því hve mikið óttinn takmarkar lífið.', r: ['rask_faelni_yf'],
    lidir: [
      { id: 'otti', n: 'Ótti', heil: 'Óþægilegt en gerlegt.', x: 'Kemur nær alltaf og er langt umfram hættuna.', b: 'Me 581', r: ['rask_faelni_yf'], s: 0.5 },
      { id: 'fordun', n: 'Forðun', heil: 'Lítil sem engin.', x: 'Aðstæður eru forðaðar eða þoldar með miklum kvíða í marga mánuði.', r: ['rask_faelni_yf'], s: 0.5 },
      { id: 'thryst', n: 'Blóðþrýstingur', heil: 'Hækkar í ótta.', x: 'Í blóðfælni fellur hann eftir stutta hækkun. Þetta breytir meðferðinni.', b: 'Gu 204', s: 0.75 },
    ],
  },
  kedja: ['Áreiti sést eða heyrist', 'Mandla svarar strax', 'Flótti áður en börkurinn róar', 'Forðun festir óttann'],
  lyf: [],
  inngrip: [
    { id: 'berskj', n: 'Berskjöldun', hlekkur: 3, an: 2, med: 4, h: 'Heilinn lærir að hættan er lítil', x: 'Nálgunin er hægt aukin. Virkni í möndlu og eyjarberki minnkar þegar meðferðin tekst.', b: 'Me 582', r: ['rask_fae_medf'], vissa: 'stadfest' },
    { id: 'spenna', n: 'Vöðvar spenntir', hlekkur: 1, an: 3, med: 4, h: 'Heldur blóðþrýstingi uppi', x: 'Fólk með blóðfælni lærir að spenna stóra vöðva áður en þrýstingurinn fellur. Í lítilli rannsókn gátu 70% látið taka úr sér blóð eftir meðferð.', r: ['rask_fae_blod'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Að henda í djúpu laugina', adur: 'Best er að neyða fólk til að horfast í augu við óttann.', nu: 'Nálgunin virkar þegar fólk ræður ferðinni og er nógu lengi til að finna óttann hníga.', vissa: 'stadfest', b: 'Me 582', r: ['rask_fae_medf'] },
    { n: 'Óttastöðin', adur: 'Mandlan er óttastöð heilans.', nu: 'Mandlan ræsir varnarviðbragð. Sjálf upplifunin af ótta verður líklega til í heilaberki.', vissa: 'liklegt', r: ['rask_fae_tvo'] },
  ],
  spurn: [
    { q: 'Hvað er sérstakt við blóðfælni?', o: ['Blóðþrýstingur fellur og fólk getur fallið í yfirlið', 'Púlsinn breytist ekkert', 'Hún læknast með svefni', 'Hún kemur aðeins hjá börnum'], x: 'Flökkutaugin hægir á hjartanu.', b: 'Gu 204' },
    { q: 'Hvers vegna kemur óttinn á undan hugsuninni?', o: ['Boð geta farið beint úr stúku í möndlu', 'Augun vinna hægt', 'Framheilinn sefur', 'Mænan ákveður óttann'], x: 'Leiðin um heilabörkinn er lengri.', b: 'Me 561' },
    { q: 'Hver er kjarninn í meðferð við fælni?', o: ['Berskjöldun', 'Forðun', 'Langtímalyf', 'Skurðaðgerð'], x: 'Lyf eru sjaldan notuð.', b: 'Me 582' },
    { q: 'Hvers vegna spennir fólk með blóðfælni vöðvana?', o: ['Til að halda blóðþrýstingi uppi', 'Til að sofna', 'Til að lækka púls', 'Til að kólna'], x: 'Þá er minni hætta á yfirliði.', r: ['rask_fae_blod'] },
  ],
  visb: ['Kona hleypur út úr sturtunni vegna lítillar köngulóar.', 'Hún veit vel að köngulóin er hættulaus.', 'Hjartað hamast samt í tíu mínútur.', 'Hún athugar alltaf baðherbergið áður en hún fer inn.'],
}
