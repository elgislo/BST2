import { HOFUD, KVID } from '../aukaverkanir'
import { hjarta, munnur, SMA, THVAG } from '../gogn'
import type { Lyfjagogn } from '../gerd'

export const lamotrigin: Lyfjagogn = {
  id: 'lamotrigin', n: 'Lamótrigín', efni: 'Lamótrigín', serheiti: ['Lamictal'], flokkur: 'heili', lina: 'Flogaveiki og geðhvörf', litur: '#ff8fa8',
  ferd: [
    munnur('Tafla sem er kyngt', 'Næstum allt lyfið í töflunni nýtist líkamanum.', ['lamkin']),
    { id: 'tharmar', n: 'Þarmar', h: 'Frásogast hratt', x: 'Um 98% komast inn í blóðið. Mest er af lyfinu þar innan þriggja klukkustunda.', r: ['lamkin'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Rúmur helmingur er bundinn próteinum í blóðinu.', ['lamkin']),
    { id: 'heili', n: 'Heili', h: 'Kemst vel inn í heilann', x: 'Þar verður styrkur lyfsins svipaður og í blóðinu.', r: ['lamkin'], vegur: 'heili', merki: 'Heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'lifur', n: 'Lifur', h: 'Fær sykursýru festa á sig', x: 'Þannig hættir lyfið að virka og verður vatnsleysanlegt. Það helmingast á rúmum sólarhring.', r: ['lamlifur', 'lamkin'], vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Fer út með þvagi', x: 'Nýrun skila mestu af lyfinu út, þá nær eingöngu sem óvirku efni.', r: ['lamkin'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Natríumgöngin', g: 'mark', h: 'Lyfið stíflar göngin á tveimur stöðum', x: 'Ein sameind sest í miðholið og önnur rétt undir hliðinu. Natríum kemst þá ekki í gegn.', r: ['lambygg'], an: ['Natríum kveikir taugaboðið', 'Þegar göngin opnast streymir natríum inn í taugina. Spennan snýst við og boðið æðir af stað.', '230'], smatt: 'Raunveruleg bygging ganga úr mönnum með lamótrigíni, skorin í tvennt. Þessi gerð er í útlægum taugum. Gerðirnar í heilanum eru náskyldar.' },
    { t: 'Skothrinan', g: 'vefur', sena: 'Natriumbylgjur', hluti: 'Skothrina', horn: { fra: [1.6, 2.2, 14.5], a: [0.45, -0.1, 0] }, h: 'Stök boð sleppa, hrinan stöðvast', x: 'Lyfið festist helst í göngum sem eru í stöðugri notkun. Fyrstu boðin komast í gegn en svo stíflast göngin.', r: ['lamnotkun', 'lamskot', 'lamgong'], an: ['Göngin opnast aftur og aftur', 'Í flogi skýtur taugin hverju boðinu á eftir öðru. Göngin ná sér á milli og opnast strax á ný.', '230, 236'], lykill: [['#6fb7ff', 'Natríum'], ['#fff3b0', 'Taugaboð'], ['#ff8fa8', 'Lamótrigín', { medLyfi: true }]], smatt: 'Göngin eru raunveruleg bygging. Hraði og fjöldi eru einfölduð.' },
    { t: 'Flogið', g: 'vefur', sena: 'Stormur', horn: { fra: [1.2, 0.8, 14.5], a: [0.45, -0.1, 0] }, ked: 'flog', h: 'Hrinan breiðist ekki út', x: 'Taugarnar geta enn sent stök boð. Þær losa hins vegar minna af örvandi boðefninu glútamati, svo nágrannarnir smitast síður.', r: ['lamskot', 'lamglut'], an: ['Stormur í heilanum', 'Í flogi skjóta milljónir taugafruma í takt. Hrinan getur byrjað á einum litlum stað og breiðst út til beggja heilahvela.', '236'], smatt: 'Einfölduð mynd af neti taugafruma.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: { flog: [['Nokkrar taugafrumur skjóta hratt.', 'Glútamat flæðir til næstu fruma.', 'Þær fara að skjóta í takt.', 'Flogið breiðist út.'], ['Lyfið stíflar göngin í hrinunni.', 'Minna glútamat losnar.', 'Nágrannarnir halda ró sinni.', 'Hrinan deyr út.']] },
  mark: { skra: 'lamotrigin', teg: 'gong', skali: 0.92, himna: 3.1, litir: ['#7f86d0', '#363c86', '#ccd0f4'], n: ['Natríumgöng', [2.4, 0.9, 0.3], 60], inn: ['#6fb7ff', 'Natríum'], lyf: ['Lamótrigín', 130], uti: 'Utan frumu', inni: 'Inni í taugafrumu' },
  ahrif: [
    { id: 'flog', n: 'Flog', p: HOFUD, hl: 90, lif: ['heili'], d: 8, m: 'Færri flog', an: { h: 'Flogin halda áfram', x: 'Hjá hluta fólks duga önnur flogalyf ekki ein og sér.', r: ['lamcoch'] }, med: { h: 'Flogum fækkar oftar um helming', x: 'Lyfinu var bætt við önnur flogalyf hjá 1322 manns. Þá var 1,8 sinnum algengara að flogum fækkaði um helming eða meira en með lyfleysu.', r: ['lamcoch'] } },
    { id: 'skap', n: 'Geðhvörf', p: HOFUD, hl: -90, lif: ['heili'], m: 'Lengra á milli sveiflna', an: { h: '86 dagar', x: 'Svo langur tími leið að miðgildi þar til fólk á lyfleysu þurfti nýja meðferð vegna þunglyndis eða oflætis.', r: ['lamskap'] }, med: { h: '197 dagar', x: 'Tíminn rúmlega tvöfaldaðist. Lyfið varði fólk betur fyrir þunglyndi en oflæti.', r: ['lamskap'] } },
    { id: 'onnur', n: 'Önnur lyf', p: [-0.55, 2.7, 0.8], hl: -90, lif: ['lifur'], m: 'Breyta magninu', med: { h: 'Lifrin ræður magninu', x: 'Hjá konum á samsettri getnaðarvarnapillu var styrkur lyfsins innan við helmingur þess sem annars mældist. Valpróat hefur öfug áhrif og tvöfaldar um það bil helmingunartímann.', r: ['lampillan', 'lamkin'] } },
  ],
  auka: [
    { id: 'jafnvaegi', n: 'Svimi og óstöðugleiki', p: HOFUD, tala: 'Svimi 1,8 sinnum algengari', hopur: 'Fólk með flogaveiki sem tók líka önnur flogalyf, borið saman við lyfleysu. Óstöðugar hreyfingar voru 3,3 sinnum algengari.', rh: ['lamcoch'], h: 'Heilbrigðar taugar róast líka', x: 'Sömu natríumgöngin eru um allan heilann. Lyfið getur því truflað boð sem stýra jafnvægi og hreyfingum.', r: ['lamgong', 'lamcoch'] },
    { id: 'tvisyni', n: 'Tvísýni', kort: 'jafnvaegi', tala: '3,8 sinnum algengari', hopur: '944 þátttakendur í þremur rannsóknum, borið saman við lyfleysu.', rh: ['lamcoch'], h: 'Augun missa samstillinguna', x: 'Fólk sér tvær myndir af sama hlut.', r: ['lamcoch'] },
    { id: 'ogledi', n: 'Ógleði', p: KVID, tala: '1,8 sinnum algengari', hopur: '1486 þátttakendur, borið saman við lyfleysu.', rh: ['lamcoch'], h: 'Óþægindi í maga', x: 'Ógleðin var algengari hjá þeim sem fengu lyfið en hjá þeim sem fengu lyfleysu.', r: ['lamcoch'] },
    { id: 'utbrot', n: 'Væg útbrot', p: [-1.45, 2.1, 0.5], ley: 6, lyf: 8, hopur: 'Fólk með þunglyndi eða geðhvörf í samanburðarrannsóknum.', rh: ['lamgeds'], h: 'Ónæmiskerfið bregst við lyfinu', x: 'Útbrotin koma yfirleitt á fyrstu átta vikunum.', r: ['lamutbrot'] },
    { id: 'alvutbrot', n: 'Alvarleg útbrot', kort: 'utbrot', alv: true, tala: 'Um 1 af 300 fullorðnum', hopur: 'Fólk með flogaveiki í rannsóknum. Hjá börnum var það um 1 af 100.', rh: ['lamutbrot'], h: 'Húðin getur losnað frá', x: 'Til dæmis í Stevens-Johnson heilkenni. Það gerðist oftar þegar skammturinn var aukinn hratt og þegar fólk tók líka valpróat.', r: ['lamutbrot'] },
    { id: 'hlh', n: 'Ofsafengið ónæmissvar', p: [0.5, 2.4, 0.6], alv: true, tala: 'Örfá tilfelli skráð', hopur: 'Átta staðfest tilfelli í bandarískum gagnagrunni og fræðigreinum.', rh: ['lamhlh'], h: 'Ónæmisfrumur ráðast á eigin vefi', x: 'Þetta byrjaði innan 24 daga frá fyrsta skammti. Sjö af átta batnaði eftir að lyfinu var hætt.', r: ['lamhlh'] },
  ],
  spurn: [
    { q: 'Hvaða göngum lokar lamótrigín?', o: ['Natríumgöngum', 'Klóríðgöngum', 'Vatnsgöngum', 'Prótónugöngum'], x: 'Natríum sem streymir inn kveikir taugaboðið.', b: '230', r: ['lambygg'] },
    { q: 'Af hverju stöðvast flogahrinan en ekki öll boð?', o: ['Lyfið festist helst í göngum sem eru mikið notuð', 'Lyfið kemst aðeins í veikar taugar', 'Lyfið virkar bara á nóttunni', 'Lyfið drepur flogataugar'], x: 'Fyrstu boðin komast í gegn.', r: ['lamnotkun', 'lamskot'] },
    { q: 'Hvað gerist í flogi?', o: ['Fjöldi taugafruma skýtur í takt', 'Blóðflæði til heilans stöðvast', 'Mýelín losnar af taugum', 'Heilavökvi storknar'], x: 'Hrinan getur haldið sig á einum stað eða náð til beggja heilahvela.', b: '236' },
    { q: 'Hvernig losnar líkaminn við lyfið?', o: ['Lifrin festir á það sykursýru', 'Það gufar út um lungun', 'Magasýra brýtur það niður', 'Það safnast í bein'], x: 'Svo fer það út með þvagi.', r: ['lamlifur', 'lamkin'] },
  ],
}
