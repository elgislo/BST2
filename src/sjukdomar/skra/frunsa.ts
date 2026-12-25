import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#ff8a2a', 'Veira'], ['#e8c060', 'Taug'], ['#5a3a86', 'Frumukjarni'], ['#5a8ae0', 'T-fruma'], ['#8a4a26', 'Hrúður']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const frunsa: Sjukdomur = {
  id: 'frunsa', n: 'Frunsa', flokkur: 'syking', lina: 'Herpesveira sefur í taug og vaknar aftur og aftur', litur: '#ff9a5a', leit: 'herpes simplex HSV áblástur varaáblástur cold sore blöðrur vör munnur aciclovir dvali þrenndartaug',
  hvar: {
    h: 'Á vörinni og í taug við eyrað', x: 'Blöðrurnar koma á vörina. Á milli kasta er veiran í taugafrumum inni í höfðinu. Smelltu á stað.', b: 'Ro 552; Gr 898', r: ['fru_dvali'],
    stadir: [
      { id: 'vor', n: 'Vör', p: [0.08, 6.02, 0.78], hl: 90, sv: 'blettur', d: 7, m: 'Blöðrur', med: { h: 'Litlar blöðrur í hnapp', x: 'Hver þeirra er 1 til 3 mm. Þær springa og gróa oftast á 7 til 10 dögum.', b: 'Ro 552' } },
      { id: 'hnod', n: 'Hnoð þrenndartaugar', p: [0.32, 6.65, 0.3], hl: 90, sv: 'blettur', d: 7, m: 'Hér sefur veiran', an: { h: 'Frumubolir skyntaugar', x: 'Hnoðið er innan á höfuðkúpunni, framan við eyrað. Símar þaðan ná út í húð andlitsins.', b: 'Gr 898' }, med: { h: 'Veiran er hér alla ævi', x: 'Hún kemst hingað eftir taugasímunum í fyrstu sýkingunni.', r: ['fru_dvali'] } },
      { id: 'munnur', n: 'Munnur', p: [-0.1, 6.02, 0.72], hl: -90, sv: 'blettur', d: 7, m: 'Fyrsta sýkingin', med: { h: 'Oftast finnst ekkert', x: 'Hjá 1 til 2 af hverjum 10 koma sár um allan munninn í fyrsta sinn. Það eru einkum börn.', b: 'Ro 552' } },
    ],
  },
  bilun: {
    sena: 'Vorin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Taugin ber skyn úr vörinni', x: 'Til hægri er ein taugafruma úr hnoðinu stækkuð. Síminn frá henni endar í húðinni á vörinni.', b: 'Gr 898' },
    sjuk: { h: 'Veirur streyma út í vörina', x: 'Þær eru smíðaðar í taugafrumunni og fluttar eftir símanum. Í húðinni skemma þær frumur og blaðra myndast.', b: 'Ro 552', r: ['fru_flutn'] },
  },
  framvinda: {
    sena: 'Vorin', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Ósýkt', h: 'Engin veira', x: 'Áætlað er að tveir af hverjum þremur undir fimmtugu í heiminum beri veiruna.', r: ['fru_tidni'] },
      { n: 'Fyrsta smit', h: 'Veiran fer inn í taugina', x: 'Hún smitast með snertingu, oft í æsku. Frá slímhúðinni fer hún eftir símanum að frumubolnum.', b: 'Ro 552, 678', r: ['fru_dvali'] },
      { n: 'Dvali', h: 'Hún bíður', x: 'Erfðaefnið liggur í kjarnanum og nær engar veirur verða til. T-frumur í hnoðinu halda vörð.', r: ['fru_dvali'] },
      { n: 'Vakning', h: 'Eitthvað vekur hana', x: 'Það getur verið sólarljós, kvef, streita eða áverki. Þá verða til nýjar veirur og þær berast út í vör.', b: 'Ro 552; 108', r: ['fru_flutn'] },
      { n: 'Frunsan', h: 'Blöðrur sem springa', x: 'Vökvinn í þeim er fullur af veirum. Svo kemur hrúður, sárið grær án örs og veiran sefur áfram.', b: 'Ro 552' },
    ],
    smatt: 'Margir sem bera veiruna fá aldrei frunsu. Frunsa nálægt auga, eða hjá fólki með veikt ónæmiskerfi, þarf skoðun.',
  },
  einkenni: [
    { id: 'stingir', n: 'Stingir og kláði', p: [0.08, 6.02, 0.8], x: 'Oft finnst þetta áður en nokkuð sést.', kedja: ['Húðin bólgnar þar sem símarnir enda.', 'Veirur koma út úr taugaendunum.', 'Veiran vaknaði í hnoðinu.'], r: ['fru_flutn', 'fru_krem'] },
    { id: 'blodrur', n: 'Blöðrur á vör', p: [0.12, 6, 0.8], x: 'Þær koma oft á sama stað og síðast.', kedja: ['Vökvi safnast fyrir inni í yfirhúðinni.', 'Sýktar frumur deyja og losna í sundur.', 'Veiran fjölgar sér í þekjunni.', 'Hún kemur alltaf úr sama hnoðinu.'], b: 'Ro 552, 678' },
    { id: 'hiti', n: 'Hiti og sár í munni', p: [-0.1, 6, 0.75], x: 'Þetta fylgir aðeins fyrstu sýkingunni og helst hjá börnum.', kedja: ['Veiran dreifist um alla slímhúðina.', 'Líkaminn á engin mótefni gegn henni enn.', 'Þetta er fyrsta smitið.'], b: 'Ro 552' },
  ],
  maeling: {
    h: 'Hvernig þekkist frunsa?', x: 'Útlitið dugar nær alltaf.', b: 'Ro 552, 678',
    lidir: [
      { id: 'skodun', n: 'Skoðun', heil: 'Heil vör.', x: 'Hnappur af litlum blöðrum eða hrúður á vörinni eða rétt við hana.', b: 'Ro 552', s: 1 },
      { id: 'pcr', n: 'Erfðaefni veirunnar', heil: 'Finnst ekki.', x: 'Strok úr sári er sent í próf ef vafi er. Það er helst gert þegar sýkingin er annars staðar, til dæmis í heila.', b: 'Ro 678', s: 0.75 },
      { id: 'raekt', n: 'Ræktun', heil: 'Engin veira vex.', x: 'Hún finnur margar sýkingar ekki og verður enn lakari þegar sárið fer að gróa.', b: 'Ro 678', s: 0.5 },
    ],
  },
  kedja: ['Veiran sest að í taugafrumu', 'Hún vaknar og fjölgar sér', 'Veirurnar berast út í vörina', 'Blöðrur myndast'],
  lyf: [{ id: 'aciclovir', skref: 'DNA-smíðin', hlekkur: 1 }],
  inngrip: [
    { id: 'krem', n: 'Veirulyf í kremi', hlekkur: 3, an: 4, med: 5, h: 'Um hálfum degi styttra', x: 'Í tveimur rannsóknum stóð kastið í 4,3 og 4,6 daga með aciclovír-kremi. Án þess voru það 4,8 og 5,2 dagar. Blöðrurnar komu samt.', r: ['fru_krem'] },
    { id: 'snerting', n: 'Engin snerting', hlekkur: 0, an: 1, med: 0, h: 'Smitið kemst ekki áfram', x: 'Veiran smitast við beina snertingu og verður fljótt óvirk ef hún þornar. Hún smitast þangað til sárið er gróið.', b: 'Ro 678' },
  ],
  spurn: [
    { q: 'Hvar er veiran á milli kasta?', o: ['Í taugafrumum í hnoði þrenndartaugar', 'Í munnvatnskirtlum', 'Í blóðinu', 'Í húðinni á vörinni'], x: 'Þar er erfðaefni hennar í kjarna frumnanna.', r: ['fru_dvali'] },
    { q: 'Af hverju kemur frunsan oft á sama stað?', o: ['Veiran kemur alltaf úr sama hnoðinu', 'Vörin er alltaf köld þar', 'Örið er svo þunnt', 'Þar er mest af fitukirtlum'], x: 'Símarnir liggja alltaf á sama svæðið í húðinni.', b: 'Ro 552' },
    { q: 'Hvað getur vakið veiruna?', o: ['Sólarljós', 'Of mikið vatn', 'Of mikið járn', 'Kaffi'], x: 'Kvef, streita og áverki geta líka gert það.', b: 'Ro 552; 108' },
    { q: 'Hvernig komast nýjar veirur út í vör?', o: ['Þær eru fluttar eftir taugasímanum', 'Þær synda í munnvatninu', 'Þær berast með blóðinu', 'Þær fara með sogæðum'], x: 'Flutningskerfi frumunnar dregur þær eftir símanum.', r: ['fru_flutn'] },
  ],
  visb: ['Tveir af hverjum þremur bera þetta í sér.', 'Sólarljós getur komið því af stað.', 'Veiran sefur í taug í andlitinu.', 'Litlar blöðrur á vörinni.'],
}
