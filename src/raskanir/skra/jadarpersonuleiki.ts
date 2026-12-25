import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff6a8a', 'Tilfinningabylgjan'], ['#8fb0ff', 'Dæmigerð bylgja til samanburðar'], ['#7ee0c0', 'Bremsa framheila']]
export const jadarpersonuleiki: Roskun = {
  id: 'jadarpersonuleiki', n: 'Jaðarpersónuleikaröskun', flokkur: 'personuleiki', lina: 'Bylgjan rís hraðar, fer hærra og lengi er að lægja', litur: '#ff8fb0', leit: 'borderline BPD jaðar tilfinningasveiflur óstöðugleiki höfnun DBT díalektísk atferlismeðferð EUPD', hjalp: 'sjalfsvig', tenglar: [['Persónuleikaraskanir', '#/raskanir/personuleiki'], ['Flókin áfallastreituröskun', '#/raskanir/flokinafallastreita'], ['Geðhvörf', '#/raskanir/gedhvorf']],
  hvar: {
    h: 'Tilfinning og stjórn tala illa saman', x: 'Tengingar milli framheila og randkerfis vinna öðruvísi. Orsökin er bæði í erfðum og reynslu. Smelltu á stað.', b: 'Me 78', r: ['rask_jad_lancet'],
    stadir: [
      stad('framheili', 'Bremsan kemur seint', { h: 'Velur viðbragð', x: 'Framheilinn vegur og metur áður en brugðist er við.', b: 'Me 78' }, { h: 'Virkjast minna', x: 'Hluti framheilans var minna virkur þegar fólk upplifði neikvæðar tilfinningar.', b: 'Me 78', r: ['rask_jad_tilf'], vissa: 'liklegt' }),
      stad('eyja', 'Finnur allt sterkt', { h: 'Les líðan úr líkamanum', x: 'Eyjarbörkurinn segir hvernig okkur líður.', b: 'Me 295' }, { h: 'Virkjast meira', x: 'Virknin var meiri en hjá öðrum í samantekt á heilamyndum.', r: ['rask_jad_tilf'], vissa: 'liklegt' }),
      stad('mandla', 'Niðurstöður stangast á', { h: 'Varar við ógn', x: 'Mandlan ræsir viðbragð við höfnun og hættu.', b: 'Me 561' }, { h: 'Ekki einfaldlega ofvirk', x: 'Fyrstu rannsóknir sýndu meiri virkni en samantekt sýndi minni. Þetta er enn óljóst.', r: ['rask_jad_tilf'], vissa: 'ovist' }),
    ],
  },
  bilun: {
    sena: 'Bylgjan', horn: HORN, lykill: LYKILL,
    heil: { h: 'Rís og hnígur', x: 'Vinur svarar ekki. Það er leiðinlegt og svo líður það hjá.', r: ['rask_jad_prim'] },
    sjuk: { h: 'Rís hratt og hátt', x: 'Vinur svarar ekki og það er eins og allt sé búið. Nýtt áreiti kemur áður en bylgjan er hnigin.', r: ['rask_jad_prim', 'rask_jad_hofnun'], vissa: 'liklegt' },
  },
  framvinda: {
    sena: 'Bylgjan', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Tengsl', h: 'Nánd er góð', x: 'Vonbrigði meiða en breyta ekki sýn á manneskjuna.', r: ['rask_jad_prim'] },
      { n: 'Næmi', h: 'Erfðir og uppvöxtur', x: 'Röskunin tengist erfðum og erfiðri reynslu í æsku. Ekki hafa þó allir orðið fyrir áfalli.', r: ['rask_jad_yf', 'rask_jad_lancet'], vissa: 'stadfest' },
      { n: 'Höfnun', h: 'Lítið merki, stór bylgja', x: 'Ótti við að vera yfirgefin er mikill. Milli 1 og 3% fullorðinna eru með röskunina.', r: ['rask_jad_yf', 'rask_jad_hofnun'], vissa: 'stadfest' },
      { n: 'Kreppa', h: 'Leitað að einhverju sem lægir', x: 'Hvatvísi og sjálfsskaði eru oft tilraun til að stöðva óbærilega tilfinningu. Þá þarf hjálp, ekki skammir.', b: 'Go 376', r: ['rask_jad_yf'], vissa: 'stadfest' },
      { n: 'Meðferð og bati', h: 'Bylgjan verður lægri', x: 'Yfir 16 ár fóru einkenni niður fyrir greiningarmörk í að minnsta kosti tvö ár hjá nær öllum. Um 60% náðu líka góðri virkni.', r: ['rask_jad_bati'], vissa: 'stadfest' },
    ],
    smatt: 'Skýringarmynd. Píeta 552-2218, Hjálparsíminn 1717 og netspjallið 1717.is eru opin allan sólarhringinn. 112 í neyð.',
  },
  einkenni: [
    { id: 'sveifl', n: 'Hraðar sveiflur', p: pt('eyja'), x: 'Líðan breytist á klukkustundum frekar en vikum.', kedja: ['Tilfinningin rís hratt.', 'Framheilinn nær seint að tempra.'], b: 'Me 78', r: ['rask_jad_tilf'] },
    { id: 'hofnun', n: 'Ótti við höfnun', p: pt('mandla'), x: 'Seint svar í síma getur vakið ofsahræðslu.', kedja: ['Merki um höfnun eru lesin hratt.', 'Óvissa er túlkuð sem höfnun.'], r: ['rask_jad_hofnun'] },
    { id: 'svart', n: 'Allt eða ekkert', p: pt('framheili'), x: 'Sama manneskjan er best í heimi í dag og verst á morgun.', kedja: ['Sterk tilfinning litar alla myndina.', 'Erfitt er að halda tveimur hliðum í huga.'], r: ['rask_jad_prim'] },
    { id: 'tom', n: 'Tómleiki', p: pt('hjarta'), x: 'Fólki finnst það ekki vita hver það er.', kedja: ['Sjálfsmyndin breytist með aðstæðum.'], r: ['rask_jad_yf'] },
  ],
  maeling: {
    h: 'Hvað er skoðað?', x: 'Greint er í ítarlegu viðtali. Oft er annað með, svo sem þunglyndi, kvíði eða fíkn.', r: ['rask_jad_yf'],
    lidir: [
      { id: 'monstur', n: 'Mynstur', heil: 'Stöðug sjálfsmynd og tengsl.', x: 'Óstöðug tengsl, sjálfsmynd og tilfinningar auk hvatvísi.', r: ['rask_jad_yf'], s: 0.5 },
      { id: 'timi', n: 'Hve lengi varir hver sveifla?', heil: 'Skap er oftast stöðugt.', x: 'Klukkustundir til daga. Í geðhvörfum varir hún í daga eða vikur.', r: ['rask_jad_prim'], s: 0.5 },
      { id: 'oryggi', n: 'Öryggi', heil: 'Engar hugsanir um sjálfsvíg.', x: 'Alltaf er spurt beint um sjálfsvígshugsanir. Það eykur ekki hættuna.', r: ['rask_jad_yf'], s: 0.75 },
    ],
  },
  kedja: ['Merki um höfnun eða vonbrigði', 'Tilfinningin rís hratt og hátt', 'Framheilinn nær ekki að tempra', 'Viðbragð sem skaðar tengslin eða manneskjuna sjálfa'],
  lyf: [],
  inngrip: [
    { id: 'dbt', n: 'Díalektísk atferlismeðferð', hlekkur: 2, an: 2, med: 4, h: 'Bremsan æfð', x: 'Kennd er núvitund, að þola vanlíðan, tilfinningastjórn og samskipti. Sjálfsskaði minnkaði meira en með venjulegri meðferð.', r: ['rask_jad_medf', 'rask_jad_yf'], vissa: 'liklegt' },
    { id: 'mbt', n: 'Hugarstarfsmiðuð meðferð', hlekkur: 0, an: 2, med: 4, h: 'Hvað er hinn að hugsa?', x: 'Fólk æfir sig í að staldra við og velta fyrir sér hug annarra og eigin. Sjálfsskaði minnkaði hér líka.', r: ['rask_jad_medf'], vissa: 'liklegt' },
  ],
  breytt: [
    { n: 'Lyf', adur: 'Mörg lyf voru gefin við röskuninni sjálfri.', nu: 'Ekkert lyf virðist virka á kjarna hennar. Lyf eru gefin við öðru sem fylgir, svo sem þunglyndi.', vissa: 'stadfest', r: ['rask_jad_lyf', 'rask_jad_yf'] },
    { n: 'Vonlaust', adur: 'Fólk með röskunina nær ekki bata.', nu: 'Horfur eru góðar til lengri tíma þótt vinna og tengsl þurfi oft meiri tíma.', vissa: 'stadfest', r: ['rask_jad_bati'] },
  ],
  spurn: [
    { q: 'Hvernig er tilfinningabylgjan í jaðarpersónuleikaröskun?', o: ['Rís hratt, fer hátt og hnígur hægt', 'Er alltaf flöt', 'Kemur aðeins á nóttunni', 'Rís einu sinni á ári'], x: 'Þess vegna er tilfinningastjórn þjálfuð.', r: ['rask_jad_prim'] },
    { q: 'Hver er aðalmeðferðin?', o: ['Sérhæfð samtalsmeðferð', 'Sýklalyf', 'Svefnlyf til langs tíma', 'Engin meðferð er til'], x: 'Díalektísk atferlismeðferð er mest rannsökuð.', r: ['rask_jad_yf', 'rask_jad_medf'] },
    { q: 'Hvernig eru horfur yfir langan tíma?', o: ['Einkenni minnka hjá langflestum', 'Þau versna alltaf', 'Enginn nær bata', 'Það er óþekkt'], x: 'Þetta sást í 16 ára rannsókn.', r: ['rask_jad_bati'] },
    { q: 'Hvað greinir sveiflurnar frá geðhvörfum?', o: ['Þær vara í klukkustundir frekar en daga eða vikur', 'Þær koma aðeins á sumrin', 'Þeim fylgir alltaf hiti', 'Ekkert'], x: 'Þær tengjast líka oft samskiptum.', r: ['rask_jad_prim'] },
  ],
  visb: ['Kona fær ekki svar við skilaboðum í tvo tíma.', 'Hún er viss um að vinkona sín hati hana.', 'Hún sendir reið skilaboð og sér svo mikið eftir því.', 'Um kvöldið líður henni vel aftur.'],
}
