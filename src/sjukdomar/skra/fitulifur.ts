import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#a4503a', 'Lifrarfruma'], ['#f0c04c', 'Fitudropi'], ['#6a4ab0', 'Bólgufruma'], ['#ecdcc0', 'Bandvefur'], ['#c8262c', 'Rauð blóðkorn']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const fitulifur: Sjukdomur = {
  id: 'fitulifur', n: 'Fitulifur', flokkur: 'melting', iBlodi: true, lina: 'Fita safnast í lifrarfrumur og getur valdið bólgu', litur: '#d8a030', leit: 'fatty liver steatosis nafld nash masld mash fituhrörnun lifrar steatohepatitis fitubólga insúlínviðnám',
  hvar: {
    h: 'Í frumum lifrarinnar', x: 'Um þriðjungur fullorðinna er með fitulifur sem tengist efnaskiptum. Smelltu á stað.', r: ['fit_lancet', 'fit_nrdp'],
    stadir: [
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.9, 0.6], hl: -90, lif: ['lifur'], m: 'Stór, gul og mjúk', an: { h: 'Um 1,4 kg', x: 'Hún er dökkrauð og vinnur úr næringu frá þörmunum.', b: '468–469' }, med: { h: 'Fitudropar fylla frumurnar', x: 'Mjög fitug lifur getur orðið 4–6 kg.', b: 'Ro 621' } },
      { id: 'fita', n: 'Kviðfita', p: [0.1, 0.9, 0.85], hl: 90, sv: 'blettur', d: 10, m: 'Sendir fitusýrur í blóðið', med: { h: 'Fitan berst til lifrar', x: 'Fitusýrur losna úr fituvef, fara með blóðinu og verða aftur að þríglýseríðum í lifrinni.', b: 'Gu 822; Ro 625' } },
      { id: 'bris', n: 'Bris', p: [0.1, 1.95, 0.55], hl: 90, lif: ['bris'], d: 7, m: 'Insúlínið dugar verr', an: { h: 'Losar insúlín eftir mat', x: 'Það lætur frumur taka við sykri.', b: '320–321' }, med: { h: 'Oft tengt sykursýki 2', x: 'Fitulifur fylgir insúlínviðnámi.', b: 'Ro 625' } },
      { id: 'hjarta', n: 'Hjarta og æðar', p: [0.2, 3.95, 0.8], hl: 90, lif: ['hjarta'], d: 9, m: 'Meiri hætta á kransæðasjúkdómi', med: { h: 'Sömu áhættuþættir', x: 'Offita, háþrýstingur og röng blóðfita fylgja oft fitulifur. Kransæðasjúkdómur er því algengari.', b: 'Ro 625' } },
    ],
  },
  bilun: {
    sena: 'Fitufrumur', horn: HORN, lykill: LYKILL,
    heil: { h: 'Frumurnar vinna úr fitunni', x: 'Fita kemur með blóðinu, er brennt eða send áfram.', b: 'Gu 821–822' },
    sjuk: { h: 'Fitan hrannast upp', x: 'Droparnir renna saman og ýta kjarnanum út að brún. Sumar frumur bólgna og bólgufrumur koma á staðinn.', b: 'Ro 621–622' },
  },
  framvinda: {
    sena: 'Fitufrumur', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Lítil sem engin fita', x: 'Blóðið rennur milli frumuraða að miðbláæð.', b: '469' },
      { n: 'Fita', h: 'Droparnir stækka', x: 'Þetta byrjar oft næst miðbláæðinni. Fitan getur horfið aftur.', b: 'Ro 621, 623' },
      { n: 'Fitubólga', h: 'Frumur bólgna og deyja', x: 'Daufkyrningar safnast að skemmdu frumunum.', b: 'Ro 622' },
      { n: 'Örvefur', h: 'Þræðir vefjast um frumurnar', x: 'Netið minnir á hænsnavír. Magn örvefs segir mest um hvernig fer.', b: 'Ro 622', r: ['fit_lancet'] },
      { n: 'Skorpulifur', h: 'Hnútar og hörð lifur', x: 'Aðeins lítill hluti fólks með fitulifur kemst á þetta stig. Þá er líka hætta á krabbameini í lifur.', b: 'Ro 622, 638', r: ['fit_lancet'] },
    ],
    smatt: 'Áfengi getur valdið sömu breytingum. Í smásjá er ekki hægt að sjá hvor orsökin er á ferð.',
  },
  einkenni: [
    { id: 'ekkert', n: 'Oftast engin', p: [-0.95, 2.6, 0.75], x: 'Fitulifur finnst oft af tilviljun í blóðprufu eða myndatöku.', kedja: ['Lifrin sinnir verkum sínum áfram.', 'Fitan truflar frumurnar lítið í fyrstu.'], b: 'Ro 625' },
    { id: 'threyta', n: 'Þreyta', p: [0.3, 6.7, 0.8], x: 'Algeng en segir lítið ein og sér. Ástæðan er ekki að fullu þekkt.', kedja: ['Vöðvar og heili fá önnur boð en áður.', 'Bólga er í líkamanum.', 'Fita ertir lifrarfrumurnar.'], r: ['fit_threyta'] },
    { id: 'gula', n: 'Gula og vökvi í kvið', p: [-0.1, 0.9, 0.85], x: 'Kemur ekki fyrr en lifrin er mjög skemmd.', kedja: ['Lifrin nær ekki að sinna verkum sínum.', 'Örvefur þrengir að blóðinu.', 'Langvinn bólga skildi eftir ör.'], b: 'Ro 604, 609' },
  ],
  maeling: {
    h: 'Hvernig finnst hún?', x: 'Fita og örvefur eru mæld hvort í sínu lagi.', b: 'Ro 625',
    lidir: [
      { id: 'ensim', n: 'ALAT og ASAT', heil: 'Lítið er af þeim í blóði.', x: 'Þau leka út þegar frumur skaðast. Fitulifur er algengasta skýringin þegar hækkunin finnst af tilviljun.', b: 'Ro 604, 625', s: 0.5 },
      { id: 'stifni', n: 'Stífnimæling', heil: 'Bylgjan fer hægt um mjúka lifur.', x: 'Titringi er beint að lifrinni. Því stífari sem hún er, því meiri örvefur. Sama tæki metur fituna.', r: ['fit_stifni'], s: 0.75 },
      { id: 'syni', n: 'Vefjasýni', heil: 'Jafnar frumur og grannir þræðir.', x: 'Smásjá sýnir fitudropa, bólgnar frumur og örvef.', b: 'Ro 622, 625', s: 0.5 },
    ],
  },
  kedja: ['Frumur svara insúlíni illa', 'Fita safnast í lifrarfrumur', 'Frumur skaðast og bólga kviknar', 'Örvefur vex á milli frumna'],
  lyf: [{ id: 'semaglutid', skref: 'Áhrifin', hlekkur: 0 }],
  inngrip: [
    { id: 'thyngd', n: 'Þyngdartap', hlekkur: 1, an: 2, med: 5, h: 'Fitan fer úr frumunum', x: 'Í rannsókn á fitubólgu batnaði vefurinn mest hjá þeim sem léttust um 10% eða meira. Hjá sumum minnkaði örvefurinn líka.', r: ['fit_thyngd'] },
    { id: 'resmetirom', n: 'Resmetírom', hlekkur: 1, an: 3, med: 6, h: 'Kveikir á fitubrennslu í lifur', x: 'Lyfið sest á viðtaka skjaldkirtilshormóns í lifrinni. Bólgan hvarf hjá 26–30 af 100 á einu ári en 10 af 100 á lyfleysu.', r: ['fit_resm'] },
    { id: 'sema', n: 'Semaglútíð', hlekkur: 2, an: 2, med: 7, h: 'Bólgan hjaðnar', x: 'Hún hvarf hjá 63 af 100 á lyfinu og 34 af 100 á lyfleysu eftir 72 vikur. Þyngdartap skýrir stóran hluta áhrifanna.', r: ['fit_sema', 'fit_semkerfi'] },
  ],
  spurn: [
    { q: 'Hvað segir mest um hvernig fitulifur þróast?', o: ['Magn örvefs', 'Litur húðar', 'Stærð gallblöðru', 'Fjöldi rauðra blóðkorna'], x: 'Fita getur horfið aftur en mikill örvefur boðar verri horfur.', r: ['fit_lancet'] },
    { q: 'Hvað verður um kjarnann þegar fitudropi fyllir frumuna?', o: ['Hann ýtist út að brún', 'Hann skiptir sér', 'Hann leysist upp í fitunni', 'Hann fer út í blóðið'], x: 'Einn stór dropi tekur mest allt plássið.', b: 'Ro 621' },
    { q: 'Hvaðan kemur stór hluti fitunnar í lifrinni við insúlínviðnám?', o: ['Úr fituvef með blóðinu', 'Úr beinmerg', 'Úr nýrum', 'Úr galli'], x: 'Fitusýrur losna úr fituvef og lifrin geymir þær sem þríglýseríð.', b: 'Gu 822' },
    { q: 'Hvernig má greina á milli fitulifrar af áfengi og fitulifrar af efnaskiptum?', o: ['Með sögu fólks, ekki smásjá', 'Á lit fitudropanna', 'Á fjölda kjarna', 'Á lögun miðbláæðar'], x: 'Vefurinn lítur eins út.', b: 'Ro 621–622' },
  ],
  tenglar: [['Þegar fituvefurinn bilar', '#/fitan/bilun']],
  visb: ['Hún finnur ekki fyrir neinu.', 'Hún er með sykursýki 2.', 'ALAT er hækkað í blóðprufu.', 'Vefjasýni sýnir gula dropa inni í lifrarfrumum.'],
}
