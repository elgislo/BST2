import { hjarta, THVAG } from '../../lyfin/gogn'
import { AN, LANGT, VIMA, type Efni } from '../gerd'

const HOFUD: [number, number, number] = [0.1, 7.5, 0.4], NEF: [number, number, number] = [0.05, 6.38, 1.5], HJ: [number, number, number] = [0.25, 3.8, 0.6]

export const kokain: Efni = {
  id: 'kokain', n: 'Kókaín', virkt: 'Kókaín', flokkur: 'orvandi', lina: 'Hjartað, nefið og fíknin', leit: 'kók', litur: '#7fe8ff',
  vorur: [{
    id: 'kokain', n: 'Kókaín',
    ferd: [
      { id: 'nef', n: 'Nef', h: 'Beint í æðarnar', x: 'Slímhúðin í nefinu er þunn og full af æðum. Kókaín fer þar í gegn og út í blóðið. Um leið herpast æðarnar í slímhúðinni saman.', r: ['kokyfir'], vegur: 'nef', fra: 'virkt', til: 'virkt', lif: [] },
      { ...hjarta(), x: 'Blóðið fer í gegnum hjartað og lungun og þaðan um allan líkamann. Hjartað verður því fyrir áhrifum nánast um leið og heilinn.' },
      { id: 'heili', n: 'Heili', h: 'Fljótt í heilann', x: 'Fituleysanleg efni komast auðveldlega yfir blóð-heila-þröskuldinn. Víman fylgir magninu í heilanum: hún rís hratt og fellur hratt.', b: '245', r: ['kokpet'], vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
      { id: 'lifur', n: 'Lifur', h: 'Klippt í óvirk efni', x: 'Ensím í blóði og lifur brjóta kókaín niður. Magnið í blóðinu helmingast á um klukkustund.', r: ['kokyfir', 'kokkin'], vegur: 'lifurslag', fra: 'virkt', til: 'ovirkt', hlut: 0.85, lif: ['lifur'] },
      { id: 'nyru', n: 'Út aftur', h: 'Leifarnar fara út með þvagi', x: 'Niðurbrotsefnin finnast í þvagi í einn til tvo sólarhringa. Þá er víman löngu horfin.', r: ['kokyfir'], vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
    ],
    skref: [
      { t: 'Ferðin', g: 'ferd' },
      { t: 'Ferjan', g: 'mark', lykill: [['#ff9ad0', 'Dópamín'], ['#ffd24a', 'Kókaín']], smatt: 'Raunveruleg bygging dópamínferju úr mönnum með kókaíni, skorin í tvennt. Ferð dópamínsins er einfölduð.', st: [
        { n: AN, h: 'Ferjan hreinsar upp', x: 'Þegar taugafruma hefur sent boð með dópamíni sýgur ferjan það aftur inn. Þannig tekur boðið enda.', b: '234', r: ['kokdat'] },
        { n: VIMA, h: 'Kókaín stíflar ferjuna', x: 'Kókaín sest í miðja ferjuna, þar sem dópamín á að vera, og festir hana opna út á við. Dópamín kemst ekki inn.', r: ['kokdat'] }] },
      { t: 'Taugamótin', g: 'mot', lykill: [['#ff9ad0', 'Dópamín'], ['#e8d24a', 'Ferja']], st: [
        { n: AN, h: 'Stutt og skýr boð', x: 'Dópamín tekur þátt í tilfinningum, ánægju og stjórn vöðva. Venjulega varir hvert boð aðeins augnablik.', b: '234, 235' },
        { n: VIMA, h: 'Boðið hættir ekki', x: 'Dópamín hleðst upp og örvar næstu frumu aftur og aftur. Það er víman. Fólk fann fyrir henni þegar um helmingur ferjanna var lokaður.', b: '235', r: ['kokpet'] }] },
      { t: 'Dofinn', g: 'sena', sena: 'dofinn', lykill: [['#7ee0a0', 'Natríum'], ['#ffe07a', 'Taugaboð'], ['#7fe8ff', 'Kókaín']], smatt: 'Skýringarmynd. Fjöldi ganga og stærð þeirra er ýkt. Kókaín er líka staðdeyfilyf og er stöku sinnum notað í aðgerðum á nefi og augum.', st: [
        { n: AN, h: 'Boðið hleypur eftir tauginni', x: 'Natríumgöng opnast hvert á fætur öðru. Natríum streymir inn og ýtir boðinu áfram eins og dómínókubbar sem falla.', b: '230, 231' },
        { n: VIMA, h: 'Taugin dofnar', x: 'Kókaín lokar natríumgöngunum. Verkjaboðið stöðvast og nefið dofnar. Lyfin sem tannlæknar nota til að deyfa voru þróuð út frá kókaíni. Dofinn felur líka sárin sem eru að myndast.', b: '232', r: ['bkokme'] },
        { n: 'Í hjartanu', h: 'Hjartað er með náskyld göng', x: 'Þegar þau lokast fer rafboðið hægar og ójafnt um hjartavöðvann. Þá getur takturinn ruglast og hjartað hætt að dæla.', b: '359, 360', r: ['bkokgf'] }] },
      { t: 'Kransæðin', g: 'sena', sena: 'kransaed', lykill: [['#e0483e', 'Rauð blóðkorn'], ['#f4e6c0', 'Blóðflögur'], ['#9fe0ff', 'Súrefni']], smatt: 'Þrengingin er ýkt svo hún sjáist. Mæld þrenging eftir litla skammta á sjúkrahúsi var 8 til 12%.', st: [
        { n: AN, h: 'Hjartað fær nóg súrefni', x: 'Kransæðarnar næra sjálfan hjartavöðvann. Æðin er víð og blóðið rennur óhindrað.', b: '358' },
        { n: VIMA, h: 'Meiri vinna, minna blóð', x: 'Hjartað slær hraðar og þarf meira súrefni. Á sama tíma herpist kransæðin og blóðflögur loða saman. Fyrsta klukkutímann er hættan á hjartaáfalli um 24-föld.', r: ['kokkrans', 'kokyfir', 'kokmi'] },
        { n: LANGT, h: 'Skemmd æð og blóðtappi', x: 'Æðaþelið skemmist og fita safnast í vegginn. Þar getur blóðtappi myndast og lokað æðinni. Vöðvinn fyrir aftan deyr ef hann fær ekki súrefni.', b: '355', r: ['kokyfir'] }] },
      { t: 'Líkaminn', g: 'likami' },
      { t: 'Nefið', g: 'sena', sena: 'midsnesi', lykill: [['#ff5a52', 'Blóð'], ['#dfe6ee', 'Brjósk']], smatt: 'Miðsnesið séð frá hlið. Gatið er teiknað eftir lýsingum en ekki eftir einum sjúklingi.', st: [
        { n: AN, h: 'Brjóskið lifir á slímhúðinni', x: 'Miðsnesið skilur að nasirnar. Í brjóskinu sjálfu eru engar æðar, svo það fær næringu frá slímhúðinni utan um.', b: '84' },
        { n: VIMA, h: 'Æðarnar lokast', x: 'Kókaín herpir æðarnar. Slímhúðin fölnar og fær lítið blóð á meðan.', r: ['kokyfir'] },
        { n: LANGT, h: 'Gat á miðsnesinu', x: 'Slímhúðin og brjóskið deyja smám saman. Skemmdin getur náð upp í góminn og að augntóftinni. Hún stöðvast aðeins ef neyslunni er hætt.', r: ['koknef'] }] },
      { t: 'Fíknin', g: 'sena', sena: 'umbun', lykill: [['#ff9ad0', 'Dópamín'], ['#6fb0ff', 'Viðtaki'], ['#ffe07a', 'Boð áfram']], smatt: 'Þrír af hverjum 20 viðtökum hverfa á myndinni, eða 15% eins og mældist. Óvíst er hvort fækkunin er öll afleiðing neyslunnar eða var að hluta til staðar áður.', st: [
        { n: AN, h: 'Umbun fyrir það sem skiptir máli', x: 'Umbunarstöðvar heilans nota dópamín. Boðin eru hófleg og viðtakarnir margir.', b: '235' },
        { n: VIMA, h: 'Flóð af dópamíni', x: 'Dópamín hleðst upp og boðin verða óvenju sterk. Heilinn lærir að tengja vímuna við fólk, staði og hluti.', r: ['kokpet', 'kokcue'] },
        { n: LANGT, h: 'Daufari heimur', x: 'Viðtakarnir eru um 15% færri og mun minna dópamín losnar. Venjuleg ánægja dofnar og 77 af 100 sjúklingum fundu fyrir depurð þegar þeir hættu. Myndir af neyslu dugðu til að kveikja löngunina.', r: ['kokd2', 'koklosun', 'kokdepr', 'kokcue'] }] },
      { t: 'Í tölum', g: 'tolur' },
      { t: 'Bráð hætta', g: 'brad' },
    ],
    ahrif: [
      { id: 'heili', n: 'Heili', p: HOFUD, hl: 90, lif: ['heili'], m: 'Stutt víma, svo fall', an: { h: 'Heilinn í jafnvægi', x: 'Dópamín losnar í litlum skömmtum og er hreinsað upp jafnóðum.', b: '234, 235' }, med: { h: 'Sæla sem endist stutt', x: 'Dópamín hleðst upp og veldur sterkri sælutilfinningu. Hún hverfur um leið og efnið fer úr heilanum. Þá kemur löngun í meira.', b: '235', r: ['kokpet'] } },
      { id: 'slag', n: 'Æðar heilans', p: [-0.35, 6.9, 0.3], hl: -90, lif: ['heili'], sv: 'aedar', m: 'Hætta á heilablóðfalli', an: { h: 'Heilinn þolir enga bið', x: 'Heilinn þarf stöðugt blóðflæði. Taugafrumur deyja fljótt án súrefnis.', b: '245, 255' }, med: { h: 'Um sexföld hætta sama sólarhring', x: 'Hjá fólki á aldrinum 15 til 49 ára voru líkur á blóðþurrðarslagi um sexfaldar næsta sólarhringinn eftir neyslu.', b: '255', r: ['kokslag'] } },
      { id: 'hjarta', n: 'Hjarta', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hraður og óreglulegur sláttur', an: { h: 'Reglulegur taktur', x: 'Gangráðurinn ræður taktinum og rafboðið fer alltaf sömu leið um hjartað.', b: '359, 360' }, med: { h: 'Taktinum raskað á tvo vegu', x: 'Noradrenalín hleðst upp og rekur hjartað áfram. Kókaín lokar líka natríum- og kalíumgöngum í hjartavöðvanum. Þá getur hjartslátturinn orðið lífshættulega óreglulegur.', b: '365', r: ['kokyfir', 'bkokgf'] } },
      { id: 'hiti', n: 'Líkamshiti', p: [-0.7, 4.7, 0.6], hl: -90, m: 'Líkaminn ofhitnar', sv: 'blettur', an: { h: 'Hitinn helst um 37 °C', x: 'Líkaminn losar sig við hita með svita og með því að víkka æðar í húðinni.', b: '375, 500' }, med: { h: 'Hitinn hækkar og æðarnar lokast', x: 'Efnið hækkar líkamshitann. Í New York létust þriðjungi fleiri úr ofskömmtun kókaíns á dag þegar hitinn fór yfir 31 °C.', r: ['kokyfir', 'kokhiti'] } },
    ],
    langt: [
      { id: 'gedrof', n: 'Ofsóknaræði', p: HOFUD, hl: 90, lif: ['heili'], m: 'Ofsóknaræði og ofskynjanir', med: { h: 'Raunveruleikinn brenglast', x: 'Í hópi fólks í meðferð höfðu um tveir af hverjum þremur fengið geðrofseinkenni af kókaíni. Sumum finnst pöddur skríða undir húðinni. Þetta gengur oftast yfir en getur komið aftur.', r: ['kokgedrof', 'bkokme'] } },
      { id: 'nef', n: 'Nef', p: NEF, hl: -90, sv: 'blettur', blettur: 0.2, m: 'Gat á miðsnesi', med: { h: 'Vefurinn deyr', x: 'Miðsnesið getur eyðst og gat komið í góminn. Þefskynið dofnar.', r: ['koknef'] } },
      { id: 'hjartavodvi', n: 'Hjartavöðvi', p: HJ, hl: 90, lif: ['hjarta'], m: 'Hjartað stækkar og slappast', med: { h: 'Á leið í hjartabilun', x: 'Langvarandi neysla getur þykkt vegg vinstri slegils. Hún getur líka þanið hjartað út svo það dæli verr. Það getur endað í hjartabilun.', r: ['kokyfir'] } },
      { id: 'aedar', n: 'Slagæðar', p: [0.1, 2, 0.4], hl: -90, sv: 'aedar', m: 'Æðakölkun', med: { h: 'Æðarnar eldast fyrir aldur fram', x: 'Kókaín skemmir æðaþelið og flýtir æðakölkun. Rannsóknum ber ekki alveg saman, en skaðinn virðist mestur hjá þeim sem eru í áhættu fyrir.', r: ['kokyfir'] } },
      { id: 'fostur', n: 'Fóstur', p: [0, 0.75, 0.9], hl: 90, sv: 'blettur', blettur: 0.45, m: 'Skaðar fóstur', med: { h: 'Heilinn verður minni', x: 'Heili barnsins stækkar minna og vansköpun er algengari. Fylgjan getur líka losnað of snemma. Erfitt er að mæla þetta nákvæmlega því margar mæður nota fleiri efni.', b: '583', r: ['bkokrd', 'bkokgf'] } },
      { id: 'iblondun', n: 'Íblöndun', p: [-0.9, -0.2, 0.1], hl: -90, lif: ['beinmergur'], m: 'Hvít blóðkorn hrynja', med: { h: 'Ormalyf í kókaíninu', x: 'Kókaín er oft blandað með levamísóli, lyfi gegn ormum. Það getur eytt hvítum blóðkornum svo líkaminn ræður ekki við sýkingar. Það getur líka valdið æðabólgu og blæðingum í húð. Árið 2009 var það í um 69% kókaíns samkvæmt bandarísku fíkniefnalögreglunni.', r: ['bkoklev'] } },
    ],
    brad: [
      { id: 'brjost', n: 'Brjóstverkur', p: HJ, hl: 90, lif: ['hjarta'], m: 'Verkur fyrir brjósti', med: { h: 'Getur verið hjartaáfall', x: 'Kókaín hefur komið af stað hjartaáfalli hjá fólki með heilbrigðar kransæðar. Í stórri rannsókn á hjartaáföllum voru þeir sem höfðu notað kókaín 44 ára að meðaltali en hinir 61 árs.', r: ['kokmi'] } },
      { id: 'osaed', n: 'Ósæðin rifnar', p: [0.05, 2.9, 0.3], hl: -90, sv: 'aedar', m: 'Ósæðin getur rifnað', med: { h: 'Rifa í stærstu slagæðinni', x: 'Veggur ósæðarinnar getur rifnað. Það er ein þeirra orsaka brjóstverks eftir kókaín sem læknar þurfa að útiloka. Þess vegna þarf alltaf að láta skoða brjóstverk.', r: ['bkokrd', 'bkokgf'] } },
      { id: 'lomun', n: 'Lömun', p: HOFUD, hl: 90, lif: ['heili'], m: 'Lömun, skakkt andlit, óskýrt tal', med: { h: 'Getur verið heilablóðfall', x: 'Hver mínúta skiptir máli. Taugafrumur geta skaðast varanlega eftir fjórar mínútur án súrefnis.', b: '245, 255', r: ['kokslag'] } },
      { id: 'flog', n: 'Krampaflog', p: [-0.3, 6.9, 0.3], hl: -90, lif: ['heili'], m: 'Krampaflog', med: { h: 'Heilinn ofertur', x: 'Flog geta komið eftir neyslu. Þau ganga oftast yfir af sjálfu sér en geta orðið langvinn og lífshættuleg.', r: ['kokflog'] } },
      { id: 'ofhitnun', n: 'Ofhitnun', p: [-0.7, 4.7, 0.6], hl: -90, sv: 'blettur', m: 'Mjög heit húð, rugl og æsingur', med: { h: 'Hitinn getur drepið', x: 'Ofhitnun skemmir líffæri og eykur hættu á takttruflunum. Hún er hættulegust í hita og þrengslum.', r: ['kokyfir', 'kokhiti'] } },
      { id: 'afengi', n: 'Með áfengi', p: [-0.85, 2.6, 0.6], hl: -90, lif: ['lifur'], m: 'Kókaetýlen myndast', med: { h: 'Nýtt eitur verður til', x: 'Ef áfengi er líka í blóðinu myndar líkaminn kókaetýlen, sem endist lengur en kókaín. Á tveimur bráðamóttökum fóru 3 af 49 með bæði efnin í hjartastopp en 1 af 150 með kókaín eitt.', r: ['koketyl'] } },
    ],
    tolur: [
      { id: 'fikn', n: 'Fíkn', p: HOFUD, lyf: 21, hopur: 'Áætlun út frá könnun í Bandaríkjunum. 2.259 þátttakendur höfðu prófað kókaín.', rh: ['kokfikn'], h: 'Einn af hverjum fimm ánetjast', x: 'Enginn veit fyrir fram hver það verður. Hjá helmingi þeirra sem ánetjuðust gerðist það innan um fjögurra ára.', r: ['kokfikn'], yfir: 'Já, flestir losna úr fíkninni með tímanum. Helmingur gerði það á um fimm árum. Umbunarmeðferð er meðal þess sem virkar best.', ry: ['kokbati', 'kokcm'] },
      { id: 'gedrof', n: 'Geðrofseinkenni', p: HOFUD, lyf: 65, hopur: '231 sjúklingur sem leitaði meðferðar við kókaínfíkn. Talan á ekki við alla sem prófa efnið.', rh: ['kokgedrof'], h: 'Ofsóknaræði og ofskynjanir', x: 'Fólk verður sannfært um að einhver elti það eða sér og heyrir það sem er ekki til staðar.', r: ['kokgedrof'], alv: true },
      { id: 'nef', n: 'Skemmd í miðju andliti', p: NEF, lyf: 5, hopur: 'Yfirlitsgrein um kókaínneytendur. Talan er áætluð.', rh: ['koknef'], h: 'Vefur í nefi og gómi eyðist', x: 'Skorpur, sár og verkir í andliti geta verið fyrstu merkin.', r: ['koknef'], yfir: 'Skemmdin hættir að stækka ef neyslunni er hætt. Gatið lokast ekki af sjálfu sér.', ry: ['koknef'], alv: true },
    ],
  }],
  mark: { skra: 'kokain', teg: 'sog', skali: 0.98, y: -0.25, himna: 1.9, litir: ['#6a8fd8', '#33508f', '#a9c0ee'], n: ['Dópamínferja', [1.35, -0.9, 0.3], 60], inn: ['#ff9ad0', 'Dópamín'], lyf: ['Kókaín', -120], uti: 'Taugamótabil', inni: 'Inni í taugaendanum' },
  spurn: [
    { q: 'Hvers vegna dofnar nefið af kókaíni?', o: ['Það lokar natríumgöngum svo taugaboð berast ekki', 'Það eyðir taugunum í nefinu', 'Það sest á ópíóíðviðtaka', 'Það kælir slímhúðina'], x: 'Staðdeyfilyf virka á sama hátt. Náskyld göng eru í hjartavöðvanum og þar er lokunin hættuleg.', b: '232', r: ['bkokme', 'bkokgf'] },
    { q: 'Hvernig verkar kókaín á dópamín?', o: ['Það lokar ferjunni sem sýgur dópamín aftur inn', 'Það brýtur dópamín niður', 'Það sest á dópamínviðtaka og líkir eftir dópamíni', 'Það lætur lifrina mynda dópamín'], x: 'Dópamín situr þá lengur í taugamótabilinu og örvar næstu frumu aftur og aftur.', b: '235', r: ['kokdat'] },
    { q: 'Af hverju er kókaín svona hættulegt hjartanu?', o: ['Hjartað þarf meira súrefni en fær minna blóð', 'Það lækkar blóðþrýsting niður úr öllu valdi', 'Það leysir upp hjartalokurnar', 'Það lokar bláæðum í fótum'], x: 'Hjartað slær hraðar um leið og kransæðarnar herpast og blóðflögur loða saman.', r: ['kokkrans', 'kokyfir'] },
    { q: 'Hve mikið eykst hætta á hjartaáfalli fyrsta klukkutímann eftir neyslu?', o: ['Um það bil 24-falt', 'Um 24%', 'Tvöfalt', 'Hún eykst ekki'], x: 'Hættan er mest strax eftir neyslu og minnkar svo hratt.', r: ['kokmi'] },
    { q: 'Af hverju kemur gat á miðsnesið?', o: ['Æðarnar herpast og vefurinn deyr', 'Efnið er súrt og leysir upp bein', 'Bakteríur í efninu éta brjóskið', 'Slímhúðin vex of hratt'], x: 'Brjóskið hefur engar eigin æðar og er háð slímhúðinni.', b: '84', r: ['koknef'] },
    { q: 'Hvað mældist í heila fólks með kókaínfíkn?', o: ['Færri dópamínviðtakar og minni losun', 'Fleiri dópamínviðtakar og meiri losun', 'Stærri dópamínferjur', 'Ekkert dópamín'], x: 'Það gæti skýrt af hverju venjuleg ánægja dofnar.', r: ['kokd2', 'koklosun'] },
  ],
}
