import { HJ, hjarta, munnur, SMA, THVAG } from '../gogn'
import { HOFUD, LAERI } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'

export const furosemid: Lyfjagogn = {
  id: 'furosemid', n: 'Fúrósemíð', efni: 'Fúrósemíð', serheiti: ['Lasix'], flokkur: 'hjarta', lina: 'Bjúgur og hjartabilun', litur: '#ffd24a',
  systur: [['Búmetaníð', 'Tórasemíð'], 'RD 389; GG 682'],
  ferd: [
    munnur('Taflan er gleypt', 'Lyfið er líka gefið beint í æð þegar mikið liggur á.'),
    { id: 'tharmar', n: 'Þarmar', h: 'Misjafnt hve mikið nýtist', x: 'Að meðaltali kemst um helmingur af töflunni í blóðið. Það er mjög breytilegt milli manna. Bjúgur í þarmaveggnum hægir líka á.', r: ['jcmdiu'], vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    hjarta(' Lyfið er að mestu bundið við próteinið albúmín.'),
    { id: 'nyru', n: 'Nýru', h: 'Lyfið kemur að innanverðu', x: 'Frumur í nýrnapíplunum dæla lyfinu úr blóðinu í þvagvökvann. Þaðan nær það til ferjunnar sem það stíflar. Verkunin byrjar innan klukkustundar eftir töflu.', b: '513', r: ['jcmdiu'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Saltferjan', g: 'mark', h: 'Lyfið lokar innganginum', x: 'Fúrósemíð sest í leiðina sem jónirnar fara. Það lokar eina kalíumjón inni með sér. Saltið verður eftir í þvagvökvanum.', r: ['zhaonkcc'], an: ['Fjórar jónir í hverri ferð', 'Ferjan tekur eina natríumjón, eina kalíumjón og tvær klóríðjónir úr þvagvökvanum. Natríum rennur inn í frumuna og dregur hinar með sér.', '512', ['zhaonkcc']], lykill: [['#ffa06a', 'Natríum'], ['#b98aff', 'Kalíum'], ['#7ee0a0', 'Klóríð'], ['#ffd24a', 'Fúrósemíð']], smatt: 'Raunveruleg bygging ferjunnar NKCC1 úr mönnum með fúrósemíði, skorin í tvennt. Í nýrum er náskyld ferja, NKCC2.' },
    { t: 'Nýrungurinn', g: 'vefur', sena: 'Lykkjan', horn: { fra: [0.6, 0.6, 13.6], a: [0.4, 0, 0] }, ked: 'lykkjan', h: 'Saltið heldur vatninu eftir', x: 'Mergurinn missir seltuna sem dró vatnið til sín. Vatn og salt fara þá áfram út með þvaginu.', b: '512, 513', r: ['jcmdiu', 'sandsl'], an: ['Saltið togar vatnið til baka', 'Hækkandi armur lykkjunnar dælir salti út í merginn. Seltan þar dregur vatn úr safnpíplunni og það fer aftur í blóðið. Um 99% af vatninu skila sér.', '511, 512', ['sandsl']], lykill: [['#ffa06a', 'Natríum'], ['#49c6ff', 'Vatn'], ['#ffd23d', 'Þvag']], smatt: 'Einn nýrungur. Magn er ýkt svo munurinn sjáist.' },
    { t: 'Lungun', g: 'vefur', sena: 'Lungnabjugur', horn: { fra: [0.9, 1.2, 12.8], a: [0.4, -0.2, 0] }, ked: 'lungnabjugur', h: 'Vökvinn fer aftur í æðarnar', x: 'Þegar vökvi fer með þvagi lækkar þrýstingurinn í háræðunum. Vökvinn í lungunum leitar þá til baka. Súrefnið á aftur stutta leið í blóðið.', b: '406, 452', r: ['jcmdiu'], an: ['Blóð safnast fyrir í lungum', 'Ef vinstri helmingur hjartans hefur ekki undan safnast blóð fyrir í lungunum. Þrýstingurinn ýtir vökva út í lungnablöðrurnar og súrefni kemst verr í blóðið.', '363, 452'], lykill: [['#6fc3ea', 'Vökvi'], ['#ff5a4a', 'Súrefni'], ['#c8262c', 'Rauð blóðkorn']], smatt: 'Lyfið minnkar vökvann en gerir ekki við hjartað.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  kedjur: {
    lykkjan: [['Salt fer út úr hækkandi arminum.', 'Mergurinn verður saltur.', 'Saltið dregur vatn úr safnpíplunni.', 'Lítið og dökkt þvag.'], ['Ferjan í arminum er stífluð.', 'Mergurinn missir seltu.', 'Vatnið verður eftir í pípunum.', 'Mikið og ljóst þvag.']],
    lungnabjugur: [['Hjartað dælir of litlu.', 'Þrýstingur hækkar í háræðum lungna.', 'Vökvi lekur út í blöðrurnar.', 'Súrefni kemst verr í blóðið.'], ['Vökvi fer út með þvagi.', 'Þrýstingur í háræðum lækkar.', 'Vökvinn fer aftur í blóðið.', 'Súrefni kemst greiðlega yfir.']],
  },
  mark: { skra: 'furosemid', teg: 'samferja', skali: 0.9, y: -0.15, himna: 2.1, litir: ['#4fae9e', '#23655c', '#b4e2d8'], n: ['Saltferjan', [-1.2, 1.2, 0.6], -60], inn: ['#ffa06a', 'Þvagvökvi með salti'], lyf: ['Fúrósemíð', 40], uti: 'Í nýrnapíplu', inni: 'Inni í frumu' },
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [0.75, 4.3, 0.6], hl: 90, lif: ['lungu'], m: 'Léttara að anda', an: { h: 'Vökvi í lungum', x: 'Algengasta einkennið er erfið eða sársaukafull öndun.', b: '452' }, med: { h: 'Minni vökvi', x: 'Í rannsókn á fólki með bráða hjartabilun varð mæðin minni hjá þeim sem fengu stærri skammta. Þeir misstu líka meiri vökva.', r: ['jcmdiu'] } },
    { id: 'nyru', n: 'Nýru', p: [-0.75, 1.8, 0], hl: -90, lif: ['nyru'], m: 'Meira þvag', an: { h: 'Nær allt vatnið er sótt aftur', x: 'Um 1% af vatninu sem síast fer út með þvagi.', b: '511' }, med: { h: 'Meira salt og vatn út', x: 'Lyfið verkar í hækkandi armi nýrungslykkjunnar. Lyf í þessum flokki heita þess vegna lykkjuþvagræsilyf.', r: ['jcmdiu'] } },
    { id: 'faetur', n: 'Ökklar', p: [-0.95, -5.9, 0.3], hl: -90, sv: 'blettur', d: 9, m: 'Minni bjúgur', an: { h: 'Bjúgur á fótum', x: 'Ef hægri helmingur hjartans bilar safnast blóð fyrir í bláæðum líkamans. Vökvi lekur út í vefina og ökklarnir bólgna.', b: '363, 406' }, med: { h: 'Vökvinn leitar aftur í æðarnar', x: 'Blóðrúmmálið minnkar og þrýstingur í háræðum lækkar.', b: '400, 406' } },
    { id: 'hjarta', n: 'Hjarta', p: HJ, hl: -100, lif: ['hjarta'], m: 'Kalíum getur fallið', med: { h: 'Kalíum tapast með þvaginu', x: 'Meira natríum berst í safnpípluna og þar fer kalíum út í staðinn. Of lítið kalíum getur truflað hjartsláttinn.', b: '529', r: ['jcmdiu'] } },
  ],
  auka: [
    { id: 'thurrkur', n: 'Vökvaskortur', p: HOFUD, lyf: 15, hopur: '585 sjúklingar á sjúkrahúsi sem fengu fúrósemíð. Enginn lyfleysuhópur.', rh: ['lowe79'], h: 'Of mikill vökvi fer út', x: 'Þegar blóðrúmmálið minnkar um of lækkar blóðþrýstingurinn. Þá getur komið svimi þegar staðið er upp.', b: '400, 402' },
    { id: 'thvagsyra', n: 'Há þvagsýra', p: [0.95, -5.9, 0.4], lyf: 9, hopur: '585 sjúklingar á sjúkrahúsi sem fengu fúrósemíð. Enginn lyfleysuhópur.', rh: ['lowe79'], h: 'Getur leitt til þvagsýrugigtar', x: 'Nýrun taka meiri þvagsýru til baka á lyfinu. Þá safnast hún fyrir í blóðinu og hættan á þvagsýrugigt í liðum eykst.', r: ['jcmdiu'] },
    { id: 'kalium', n: 'Lágt kalíum', p: LAERI, lyf: 4, hopur: '585 sjúklingar á sjúkrahúsi sem fengu fúrósemíð. Enginn lyfleysuhópur.', rh: ['lowe79'], h: 'Vöðvar og hjarta finna fyrir því', x: 'Kalíum tapast með þvaginu. Þá geta komið vöðvaþreyta, slappleiki og truflanir á hjartalínuriti.', b: '529', r: ['jcmdiu'] },
    { id: 'heyrn', n: 'Suð eða heyrnartap', p: HOFUD, alv: true, tala: 'Sjaldgæft', h: 'Helst við stóra skammta í æð', x: 'Heyrnin kemur oftast aftur en tapið getur í sjaldgæfum tilfellum orðið varanlegt. Hættan er meiri ef nýrun starfa illa.', r: ['jcmdiu', 'baldwin08'] },
  ],
  spurn: [
    { q: 'Hvar í nýrungnum verkar fúrósemíð?', o: ['Í hækkandi armi lykkjunnar', 'Í æðahnoðranum', 'Í bugapíplu nær', 'Í þvagblöðrunni'], x: 'Þar er ferjan sem flytur natríum, kalíum og klóríð.', r: ['jcmdiu'] },
    { q: 'Hvað flytur ferjan sem lyfið stíflar?', o: ['Natríum, kalíum og tvær klóríðjónir', 'Glúkósa og natríum', 'Vatn', 'Kalsíum og fosfat'], x: 'Allar fjórar jónirnar fara saman.', r: ['zhaonkcc'] },
    { q: 'Hvað gerist þegar vinstri hluti hjartans bilar?', o: ['Blóð safnast fyrir í lungunum', 'Blóð safnast fyrir í heilanum', 'Þvagmagn tvöfaldast', 'Lifrin rýrnar'], x: 'Vökvi lekur þá út í lungnablöðrurnar.', b: '363' },
    { q: 'Hvaða jón getur orðið of lítil í blóði vegna lyfsins?', o: ['Kalíum', 'Járn', 'Joð', 'Flúor'], x: 'Bókin nefnir fúrósemíð sem dæmi um orsök.', b: '529' },
  ],
}
