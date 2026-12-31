import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#4a8ae0', 'Þáttur IX'], ['#4ab868', 'Þáttur VIII'], ['#e89038', 'Þáttur X'], ['#e8c890', 'Blóðflaga'], ['#f2e6c0', 'Fíbrín']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const dreyrasyki: Sjukdomur = {
  id: 'dreyrasyki', n: 'Dreyrasýki', flokkur: 'hjarta', lina: 'Storkuþátt vantar og fíbrínnetið myndast ekki', litur: '#b8323a', leit: 'hemophilia haemophilia blæðari blæðarasjúkdómur storkuþáttur VIII IX storknun liðblæðing arfgengur X-litningur emicizumab',
  hvar: {
    h: 'Í blóðinu', x: 'Um 1 af hverjum 4.000 drengjum fæðist með algengustu gerðina, þar sem þátt VIII vantar. Smelltu á stað.', b: 'Gu 458', r: ['iorio19'],
    stadir: [
      { id: 'hne', n: 'Hné', p: [0.82, -4.5, 0.2], hl: 80, sv: 'blettur', d: 10, m: 'Blæðir inn í liðinn', an: { h: 'Verður fyrir álagi', x: 'Liðhimnan inni í liðnum er full af litlum æðum.', b: 'Ro 455' }, med: { h: 'Algengasti blæðingarstaðurinn er liður', x: 'Sjö til átta af hverjum tíu blæðingum eru í liði, oftast í hné, ökkla eða olnboga.', r: ['drs_lid', 'drs_einkenni'] } },
      { id: 'lifur', n: 'Lifur', p: [-0.95, 2.9, 0.6], hl: -90, lif: ['lifur'], d: 10, m: 'Þáttur VIII verður til hér', an: { h: 'Býr til flesta storkuþætti', x: 'Þáttur VIII ferðast svo í blóðinu bundinn við annað prótein, vWF.', b: 'Ro 454' }, med: { h: 'Uppskriftin er gölluð', x: 'Genið fyrir þátt VIII er á X-litningi. Um 3 af hverjum 10 tilfellum eru nýjar stökkbreytingar.', b: 'Ro 455' } },
      { id: 'munnur', n: 'Munnur', p: [-0.1, 6.02, 0.72], hl: -90, sv: 'blettur', d: 7, m: 'Tanndráttur', med: { h: 'Blæðing sem hættir ekki', x: 'Það getur blætt dögum saman eftir að tönn er dregin.', b: 'Gu 458' } },
    ],
  },
  bilun: {
    sena: 'Storknun', horn: HORN, lykill: LYKILL,
    heil: { h: 'Þáttur VIII tengir IX og X', x: 'Þá virkjast þáttur X og fíbrínþræðir myndast. Þeir festa blóðflögurnar í gatinu.', b: '342–343; Ro 454' },
    sjuk: { h: 'Keðjan slitnar', x: 'Blóðflögurnar koma en fíbrínið vantar. Tappinn er laus og það blæðir áfram.', b: 'Ro 454–455' },
  },
  framvinda: {
    sena: 'Storknun', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Gatið lokast', x: 'Fyrst kemur tappi úr blóðflögum. Svo bindur fíbrínnet hann fastan.', b: '342–343' },
      { n: 'Laus tappi', h: 'Blóðflögurnar virka vel', x: 'Þær límast saman í gatinu. Netið sem á að halda þeim föstum myndast varla.', b: 'Ro 455; 342' },
      { n: 'Blæðir aftur', h: 'Tappinn gefur eftir', x: 'Lítið högg getur dugað til að það blæði lengi.', b: 'Gu 458' },
      { n: 'Blóð í lið', h: 'Liðurinn fyllist', x: 'Hann verður heitur, bólginn og stirður. Þetta getur gerst án þess að neitt hafi komið fyrir.', b: 'Ro 455', r: ['drs_einkenni'] },
      { n: 'Liðskemmd', h: 'Járn úr blóðinu skemmir liðinn', x: 'Liðhimnan þykknar og bólgnar og brjóskfrumur deyja. Nýjar æðar í himnunni blæða síðan auðveldlega.', r: ['drs_jarn', 'drs_lid'] },
    ],
    smatt: 'Dreyrasýki A er skortur á þætti VIII og B skortur á þætti IX. Einkennin eru þau sömu en A er mun algengari. Hve mikið er eftir af þættinum ræður því hve alvarlegt þetta er.',
  },
  einkenni: [
    { id: 'lidir', n: 'Blæðing í liði', p: [0.82, -4.5, 0.3], x: 'Um 9 af hverjum 10 með svæsna gerð hafa fengið hana um fjögurra ára aldur.', kedja: ['Blóð safnast fyrir í liðnum.', 'Smárifa í æð lokast ekki.', 'Fíbrín vantar.', 'Þáttur X virkjast ekki.'], b: 'Ro 455', r: ['drs_lid'] },
    { id: 'mar', n: 'Stór marblettur', p: [1.7, 2.1, 0.4], x: 'Hann kemur eftir lítið högg.', kedja: ['Blóð lekur lengi út í vefinn.', 'Blóðflögutappinn losnar.', 'Netið vantar.'], b: 'Ro 455' },
    { id: 'tonn', n: 'Löng blæðing eftir aðgerð', p: [-0.1, 6.02, 0.75], x: 'Hún getur varað í marga daga.', kedja: ['Tappinn úr blóðflögum heldur illa.', 'Fíbrín vantar til að festa hann.'], b: 'Gu 458; Ro 455' },
  ],
  maeling: {
    h: 'Hvernig finnst dreyrasýki?', x: 'Blóðprufa sýnir hvar í keðjunni bilunin er.', b: 'Ro 455',
    lidir: [
      { id: 'ptt', n: 'Storkutími, PTT', heil: 'Eðlilegur tími.', x: 'Innri leið storknunar er of hæg. Tíminn lagast ef eðlilegu plasma er blandað við sýnið.', b: 'Ro 455', s: 0.25 },
      { id: 'flogur', n: 'Blóðflögur', heil: '150.000 til 400.000 í míkrólítra.', x: 'Fjöldinn er eðlilegur. Þess vegna sjást ekki örsmáar punktblæðingar í húð.', b: 'Ro 455; 340', r: ['mounce24'], s: 0.25 },
      { id: 'virkni', n: 'Virkni þáttar VIII', heil: 'Allt að 100%.', x: 'Undir 1% telst svæsin dreyrasýki. Með meira en það blæðir helst eftir högg eða aðgerð.', b: 'Ro 455', s: 0.75 },
    ],
  },
  kedja: ['Genið á X-litningi er gallað', 'Þáttur VIII virkjar ekki X', 'Fíbrínnetið vantar', 'Blóð í liðum skemmir brjósk'],
  lyf: [],
  inngrip: [
    { id: 'thattur', n: 'Storkuþáttur í æð', hlekkur: 1, an: 3, med: 0, h: 'Þátturinn sem vantar er gefinn', x: 'Hann endist stutt og er því gefinn nokkrum sinnum í viku. Af drengjum sem fengu hann reglulega voru 93% með heila liði við sex ára aldur en 55% þeirra sem fengu hann aðeins eftir blæðingu.', b: 'Gu 458', r: ['drs_fyrir', 'drs_lid'] },
    { id: 'emicizumab', n: 'Emicizumab', hlekkur: 1, an: 3, med: 5, h: 'Mótefni kemur í stað þáttar VIII', x: 'Annar armurinn heldur í þátt IX og hinn í þátt X. Þá virkjast X. Blæðingum fækkaði um 96% miðað við enga forvörn.', r: ['drs_emi', 'drs_lid'] },
  ],
  spurn: [
    { q: 'Hvað gerir þáttur VIII?', o: ['Hjálpar þætti IX að virkja X', 'Dregur æðina saman', 'Býr til blóðflögur', 'Leysir upp blóðtappa'], x: 'Án hans verður of lítið fíbrín til.', b: 'Ro 454' },
    { q: 'Af hverju fá nær eingöngu karlar dreyrasýki?', o: ['Þeir hafa bara einn X-litning', 'Þeir meiðast oftar', 'Estrógen eyðir þætti VIII', 'Blóð þeirra er þynnra'], x: 'Kona með gallað gen á öðrum X-litningnum hefur oftast heilt gen á hinum.', b: 'Gu 458; Ro 455' },
    { q: 'Hvar blæðir oftast?', o: ['Í liði', 'Í lungu', 'Í húðinni sem punktar', 'Í auga'], x: 'Sjö til átta af hverjum tíu blæðingum eru þar.', r: ['drs_lid'] },
    { q: 'Hvað er eðlilegt í dreyrasýki?', o: ['Fjöldi blóðflagna', 'PTT-storkutíminn', 'Magn þáttar VIII', 'Fíbrínnetið'], x: 'Blóðflögurnar mynda tappa en netið sem á að festa hann vantar.', b: 'Ro 455' },
  ],
  visb: ['Arfgengt og mun algengara hjá körlum.', 'Hné, ökklar og olnbogar verða verst úti.', 'Genið er á X-litningi.', 'Það blæðir lengi því storkuþátt vantar.'],
}
