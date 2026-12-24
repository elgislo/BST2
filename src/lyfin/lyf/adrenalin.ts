import { hjarta, HJ, THVAG } from '../gogn'
import type { NyttLyf } from '../skra'

export const adrenalin: NyttLyf = {
  id: 'adrenalin', n: 'Adrenalín', efni: 'Adrenalín', flokkur: 'ondun', lina: 'Bráðaofnæmi', litur: '#6fe39a', form: { virkt: 'Adrenalín', ovirkt: 'Niðurbrotsefni' },
  ferd: [
    { id: 'laeri', n: 'Lærvöðvi', h: 'Sprautað í vöðva', x: 'Lyfið fer í vöðvann utan á miðju læri. Þaðan skilaði það sér betur út í blóðið en úr upphandlegg.', r: ['adrlaeri', 'adrwao'], vegur: 'laeri', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(' Fyrri toppur í blóði kemur oftast eftir 5 til 10 mínútur og annar síðar.', ['adrpk']),
    { id: 'lungu', n: 'Lungu', h: 'Berkjurnar opnast', x: 'Lyfið berst með blóðinu að sléttum vöðva í berklingum. Þar slakar á vöðvanum.', b: '328', r: ['adrclt'], vegur: 'lungu', fra: 'virkt', til: 'virkt', lif: ['lungu'] },
    { id: 'vefir', n: 'Æðar', h: 'Æðarnar þrengjast', x: 'Í bráðaofnæmi víkka æðar um allan líkamann í einu. Lyfið nær til þeirra allra með blóðinu.', b: '425', r: ['adrclt'], vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: ['hjarta'] },
    { id: 'nyru', n: 'Út aftur', h: 'Hverfur á fáum mínútum', x: 'Vefirnir taka lyfið upp og ensím gera það óvirkt. Hjá sjúklingum á gjörgæslu helmingaðist það í blóði á um 3,5 mínútum. Niðurbrotsefnin fara með þvagi.', r: ['adrkin', 'adrthvag'], vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', h: '', x: '', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Sama efni og nýrnahetturnar losa', x: 'Lyfið sest á beta-1-viðtaka í hjartanu og kveikir á honum. G-próteinið losnar í sundur og cAMP hækkar í frumunni. Hjartað slær þá hraðar og fastar.', b: '272', r: ['beta1'], an: ['Viðtakinn bíður', 'Beta-1-viðtakinn situr í himnu hjartavöðvafrumna. Adrenalín og noradrenalín kveikja á honum. Á meðan sætið er tómt myndast lítið cAMP.', '272', ['beta1']], lykill: [['#ffd24a', 'Adrenalín'], ['#ffe27a', 'cAMP']], smatt: 'Raunveruleg bygging beta-1-viðtaka úr mönnum með adrenalíni í sætinu. G-próteinið er sett við eftir skyldri byggingu af beta-2-viðtaka.' },
    { t: 'Æðarnar', g: 'vefur', sena: 'ofnaemislost', ked: 'ofnaemislost', h: 'Æðin þrengist og lekinn minnkar', x: 'Á sléttum vöðva í æðum eru alfa-1-viðtakar. Þegar lyfið sest á þá herpist vöðvinn og blóðþrýstingur hækkar. Á beta-2-viðtökum dregur lyfið úr losun úr mastfrumum og í músum hélt það líka æðaveggnum þéttari.', b: '271', r: ['adrcsaci', 'adrb2'], an: ['Æðar víkka og leka', 'Mastfrumur losa histamín og fleiri efni um allan líkamann í einu. Æðar víkka og vökvi lekur út í vefina. Í skráðum tilfellum hvarf allt að 35% af vökvanum úr æðunum á 10 mínútum.', '425', ['adrleki', 'thekjubil']], lykill: [['#ff5fae', 'Histamín'], ['#f0c65a', 'Vökvi sem lekur'], ['#6fe39a', 'Adrenalín']], smatt: 'Stærðir og glufur eru ýktar svo þær sjáist.' },
    { t: 'Berkjurnar', g: 'vefur', sena: 'berkjuherping', ked: 'berkjuherping', h: 'Vöðvinn slaknar', x: 'Í berklingum eru beta-2-viðtakar. Sama lyf og herpir æðavöðva slakar hér á vöðvanum, af því að viðtakinn er annar. Loftið kemst aftur í lungnablöðrurnar.', b: '272', r: ['adrcsaci'], an: ['Berklingurinn herpist', 'Efnin úr mastfrumunum láta slétta vöðvann dragast saman. Slím safnast fyrir, það hvín í lungunum og erfitt verður að anda.', '425'], lykill: [['#7fb4ff', 'Koltvísýringur'], ['#ff7a6a', 'Súrefni'], ['#6fe39a', 'Adrenalín']] },
    { t: 'Áhrifin', h: '', x: '', g: 'ahrif' },
  ],
  kedjur: {
    ofnaemislost: [['Ofnæmisvaldur hittir mastfrumu.', 'Hún losar histamín.', 'Æðarnar víkka og glufur opnast.', 'Vökvi lekur út og blóðþrýstingur fellur.'], ['Lyfið sest á viðtaka í æðaveggnum.', 'Vöðvinn herpist og æðin þrengist.', 'Mastfrumur losa minna.', 'Lekinn minnkar og blóðþrýstingur hækkar.']],
    berkjuherping: [['Histamín nær til berklingsins.', 'Vöðvinn dregst saman.', 'Slím þrengir enn meira að.', 'Minna súrefni kemst í blóðið.'], ['Lyfið sest á beta-2-viðtaka.', 'cAMP hækkar í vöðvanum.', 'Vöðvinn slaknar.', 'Loftið streymir aftur inn.']],
  },
  mark: { skra: 'adrenalin', teg: 'orvi', skali: 0.78, y: 1.5, himna: 1.5, litir: ['#d08a5a', '#6e3c20', '#f4d4bc'], n: ['Beta-1-viðtaki', [1.2, 0.9, 0.3], 60], inn: ['#ffe27a', 'cAMP'], lyf: ['Adrenalín', 130], uti: 'Utan frumu', inni: 'Inni í hjartavöðvafrumu' },
  ahrif: [
    { id: 'hjarta', n: 'Hjarta og blóðþrýstingur', p: HJ, hl: 110, lif: ['hjarta'], m: 'Þrýstingur hækkar', an: { h: 'Blóðþrýstingur fellur', x: 'Æðarnar eru of víðar og vökvi hefur lekið úr þeim. Þá fær hjartað of lítið blóð til að dæla.', b: '402', r: ['adrleki'] }, med: { h: 'Meira blóð til líffæra', x: 'Hjartað slær fastar og hraðar og æðarnar þrengjast. Blóðþrýstingurinn hækkar.', b: '271', r: ['adrcsaci'] } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Berkjur opnast', an: { h: 'Andþyngsli og hvæs', x: 'Berkjurnar herpast. Í breskri skrá yfir dauðsföll olli matur alltaf öndunarerfiðleikum.', b: '425', r: ['adrfatal'] }, med: { h: 'Loftið kemst í gegn', x: 'Vöðvinn í berkjunum slaknar og öndunin verður léttari.', b: '328', r: ['adrclt'] } },
    { id: 'hals', n: 'Varir og kok', p: [0.05, 5.95, 0.75], hl: 80, lif: ['tunga'], m: 'Bólgan minnkar', an: { h: 'Bólga getur lokað loftveginum', x: 'Vökvi safnast í slímhúðina. Varir, tunga og kok bólgna.', r: ['adrwao'] }, med: { h: 'Æðar slímhúðarinnar þrengjast', x: 'Minni vökvi lekur út og bólgan hjaðnar.', r: ['adrcsaci', 'adrclt'] } },
    { id: 'hud', n: 'Húð', p: [2.05, 2.9, 0.3], hl: 40, sv: 'blettur', d: 9, m: 'Húðin fölnar', an: { h: 'Útbrot og roði', x: 'Histamín víkkar æðar í húðinni. Hún roðnar, bólgnar upp í útbrot og klæjar.', r: ['adrwao'] }, med: { h: 'Húðin getur orðið föl', x: 'Æðar húðarinnar þrengjast. Fölvi er því eðlilegur hluti af verkuninni.', r: ['adrcvd', 'adrclt'] } },
    { id: 'timi', n: 'Tíminn', p: [0.1, 7.6, 0.5], hl: 90, lif: ['heili'], m: 'Mínútur skipta máli', an: { h: 'Þetta gerist hratt', x: 'Í breskri skrá yfir dauðsföll liðu að miðgildi 30 mínútur að öndunar- eða hjartastoppi eftir mat en 15 eftir stungu.', r: ['adrfatal'] }, med: { h: 'Kastið getur komið aftur', x: 'Lyfið endist stutt og einkenni koma stundum aftur. Þess vegna er fylgst með fólki í nokkrar klukkustundir á eftir.', r: ['adrtvi'] } },
  ],
  spurn: [
    { q: 'Af hverju fellur blóðþrýstingur í bráðaofnæmi?', o: ['Æðar víkka og vökvi lekur úr þeim', 'Hjartað hættir að taka við blóði', 'Nýrun losa of mikið vatn', 'Rauð blóðkorn springa'], x: 'Histamín og fleiri efni verka á æðar um allan líkamann í einu.', b: '425', r: ['adrleki'] },
    { q: 'Hvernig getur adrenalín þrengt æðar en opnað berkjur?', o: ['Viðtakarnir eru ekki þeir sömu', 'Það breytist í annað efni í lungunum', 'Berkjur hafa engan vöðva', 'Það virkar aðeins á taugar'], x: 'Alfa-1-viðtakar herpa æðavöðva en beta-2-viðtakar slaka á berkjuvöðva.', b: '271, 272', r: ['adrcsaci'] },
    { q: 'Hvar losar líkaminn sjálfur adrenalín út í blóðið?', o: ['Í nýrnahettumerg', 'Í briskirtli', 'Í skjaldkirtli', 'Í milta'], x: 'Frumur í merg nýrnahettna losa það við áreynslu og álag.', b: '324' },
  ],
}
