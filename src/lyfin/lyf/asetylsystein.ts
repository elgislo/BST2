import { KVID, MAGI } from '../aukaverkanir'
import { hjarta, munnur, SMA } from '../gogn'
import type { Lyfjagogn } from '../gerd'

const LYF = '#8fe0c8'
const SMIL = '2.540 manns sem höfðu tekið of mikið parasetamól og fengu lyfið um munn.'

export const asetylsystein: Lyfjagogn = {
  id: 'asetylsystein', n: 'Asetýlsýsteín', efni: 'Asetýlsýsteín', serheiti: ['Mucomyst'], flokkur: 'ondun', lina: 'Slímlosandi og móteitur', litur: LYF,
  ferd: [
    munnur('Tekið inn um munn', 'Sem móteitur er lyfið líka gefið í æð.', ['nacheard']),
    { id: 'tharmar', n: 'Þarmar', h: 'Fer í blóðið þrátt fyrir lyfjakol', x: 'Lyfið frásogast nægilega vel þótt lyfjakol hafi verið gefin við eitruninni.', b: 'GG 984', vegur: 'tharmar', fra: 'virkt', til: 'virkt', lif: SMA },
    { id: 'lifur', n: 'Lifur', h: 'Hráefni í glútaþíon', x: 'Lifrarfrumur nota lyfið í stað amínósýrunnar sýsteíns. Úr henni búa þær til glútaþíon, og oft er það sýsteín sem vantar.', b: 'RD 736; GG 984', vegur: 'lifur', fra: 'virkt', til: 'virkt', lif: ['lifur'] },
    hjarta(' Hluti þess berst til lungnanna.'),
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Lifrarfruman', g: 'vefur', sena: 'Napqi', horn: { fra: [1.2, 1.3, 15.5], a: [0.4, -0.35, 0] }, rofi: ['Eitrun án lyfs', 'Með asetýlsýsteíni'], h: 'Vörnin er fyllt á aftur', x: 'Lifrin býr til meira glútaþíon úr lyfinu og það gerir NAPQI óvirkt. Lyfið getur líka bundist NAPQI sjálft í stað glútaþíons.', b: 'GG 984; RD 350, 736', r: ['nacheard'], an: ['Of mikið parasetamól tæmir vörnina', 'Venjulega verður aðeins lítið til af NAPQI og glútaþíon gerir það strax óvirkt. Eftir of stóran skammt klárast glútaþíonið. Þá skemmir NAPQI prótein frumunnar og hún deyr.', 'GG 983; RD 736'], lykill: [['#ffffff', 'Parasetamól'], ['#7fe08a', 'Bundið lyf'], ['#ff4a3a', 'NAPQI'], ['#5ab8ff', 'Glútaþíon']], smatt: 'Myndin er fengin að láni frá parasetamóli. Hún sýnir eitrunina sem lyfið vinnur gegn og glútaþíon fyllt á, en ekki sameind asetýlsýsteíns. Fjöldi sameinda er einfaldaður.' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lifur', n: 'Lifur', p: [-0.85, 2.75, 0.6], hl: -90, lif: ['lifur'], d: 10, m: 'Ver lifrina í parasetamóleitrun', an: { h: 'Lifrarfrumur deyja', x: 'Án meðferðar getur of stór skammtur af parasetamóli eyðilagt lifrina á fáeinum dögum.', b: 'GG 983' }, med: { h: 'Tíminn ræður mestu', x: 'Lifrin skaddaðist hjá 6 af 100 sem fengu lyfið innan 10 tíma frá inntöku. Hjá þeim sem fengu það 10 til 24 tímum síðar var talan 26 af 100.', r: ['nacsmil', 'nacheard'] } },
    { id: 'slim', n: 'Slím í berkjum', p: [-0.75, 3.9, 0.6], hl: -90, lif: ['lungu'], d: 9, m: 'Slímið verður þynnra', an: { h: 'Slím er net úr próteinum', x: 'Sykruð prótein í slíminu eru tengd saman með brúm milli brennisteinsatóma. Því fleiri brýr, því seigara slím.', b: 'GG 1057' }, med: { h: 'Brýrnar rofna', x: 'Lyfið rýfur brennisteinsbrýrnar og slímið verður þynnra. Þetta sést vel í tilraunaglasi.', b: 'GG 1057' } },
    { id: 'teppa', n: 'Langvinn lungnateppa', p: [0.75, 3.7, 0.6], hl: 80, lif: ['lungu'], d: 9, m: 'Rannsóknum ber ekki saman', an: { h: 'Versnanir', x: 'Í lungnateppu koma tímabil þar sem hósti, slím og mæði versna.', b: 'GG 1057' }, med: { h: 'Lítill eða enginn munur', x: 'Samantekt 13 rannsókna fann um fjórðungi færri versnanir, mest hjá fólki án teppu. Ein stór rannsókn fann engin áhrif, og sú nýjasta, á 968 manns með væga eða meðalslæma lungnateppu, ekki heldur.', b: 'GG 1057', r: ['naccazz', 'nacbroncus', 'nacran'] } },
  ],
  auka: [
    { id: 'ogledi', n: 'Ógleði og uppköst', p: MAGI, tala: 'Tíðni ekki gefin upp', h: 'Óþægindi frá maga', x: 'Lyfið getur valdið ógleði og uppköstum, bæði um munn og í æð.', b: 'GG 984; RD 350' },
    { id: 'nidur', n: 'Niðurgangur', p: KVID, tala: 'Tíðni ekki gefin upp', h: 'Niðurgangur', x: 'Hann er nefndur meðal aukaverkana.', b: 'GG 984' },
    { id: 'utbrot', n: 'Útbrot og ofsakláði', p: [0.6, 4.2, 0.6], tala: 'Tíðni ekki gefin upp', h: 'Útbrot á húð', x: 'Ofsakláði þarf ekki að þýða að hætta verði að gefa lyfið.', b: 'GG 984' },
    { id: 'ofnaemi', n: 'Bráð ofnæmislík viðbrögð', p: [0.05, 5.4, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Líkist bráðaofnæmi', x: 'Þetta kemur helst fram þegar lyfið er gefið í æð.', b: 'GG 984; RD 350' },
  ],
  spurn: [
    { q: 'Hvernig ver asetýlsýsteín lifrina í parasetamóleitrun?', o: ['Lifrin býr til meira glútaþíon úr því', 'Það stöðvar upptöku parasetamóls', 'Það eykur útskilnað um nýru', 'Það drepur NAPQI-myndandi frumur'], x: 'Glútaþíon gerir NAPQI óvirkt. Lyfið kemur í stað sýsteíns, sem oft vantar.', b: 'RD 736; GG 984' },
    { q: 'Hvað skiptir mestu fyrir árangur móteitursins?', o: ['Hve snemma það er gefið', 'Hvort það er gefið um munn eða í æð', 'Hvort lyfjakol voru gefin', 'Aldur sjúklings'], x: 'Lifrin skaddaðist mun sjaldnar þegar lyfið kom innan 10 tíma.', r: ['nacsmil'] },
    { q: 'Hvernig þynnir lyfið slím?', o: ['Það rýfur brennisteinsbrýr milli próteina', 'Það eykur vatn í slíminu', 'Það drepur bakteríur', 'Það víkkar berkjurnar'], x: 'Brýrnar halda próteinneti slímsins saman.', b: 'GG 1057' },
  ],
}
