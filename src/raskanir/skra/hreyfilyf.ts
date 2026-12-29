import { HORN } from '../horn'
import type { Lykill, Roskun } from '../gerd'
import { pt, stad } from '../stadir'

const LYKILL: Lykill = [['#ff7ad0', 'Dópamín'], ['#8fb6e8', 'D2-viðtaki'], ['#35d08a', 'Geðrofslyf'], ['#ffb066', 'Nýr og næmur viðtaki']]
export const hreyfilyf: Roskun = {
  id: 'hreyfilyf', n: 'Hreyfiraskanir af geðrofslyfjum', flokkur: 'gedrof', lina: 'Þegar lyfið lokar líka brautinni sem stýrir hreyfingum', litur: '#8fd0b8', leit: 'síðkomin hreyfitruflun tardive dyskinesia hvíldaróþol akathisia vöðvaspennutruflun dystonia parkinson-einkenni parkinsonism utanstrýtueinkenni extrapyramidal eps aukaverkanir geðrofslyfja neuroleptic malignant syndrome nms', hjalp: 'lidan', tenglar: [['Geðklofi', '#/raskanir/gedklofi'], ['Quetiapin', '#/lyf/quetiapin'], ['Aripiprasol', '#/lyf/aripiprasol']],
  hvar: {
    h: 'Ein sameind, margar brautir', x: 'Geðrofslyf loka D2-viðtökum. Það dregur úr geðrofi en sömu viðtakar eru líka í kjörnunum sem stilla hreyfingar. Smelltu á stað.', b: 'RD 599; GG 437, 438',
    stadir: [
      stad('djupkjarnar', 'Of mörgum viðtökum lokað', { h: 'Stilla hreyfingar', x: 'Dópamín hjálpar djúpkjörnunum að hleypa réttri hreyfingu af stað og halda öðrum niðri.', b: 'Gu 689; Me 166' }, { h: 'Boðin raskast', x: 'Þegar meira en 78% D2-viðtakanna í rákakjarna eru setin geta komið einkenni sem líkjast Parkinson-sjúkdómi.', b: 'GG 437' }),
      stad('munnur', 'Ósjálfráðar hreyfingar', { h: 'Kyrr þegar enginn talar', x: 'Tunga, varir og kjálki vinna saman og hvílast á milli.' }, { h: 'Oft fyrst hér', x: 'Síðkomin hreyfitruflun sést mest í andliti, munni og tungu.', b: 'GG 438; RD 599' }),
      stad('hals', 'Vöðvakrampi', { h: 'Vöðvar togast á', x: 'Vöðvar á báðum hliðum hálsins halda höfðinu beinu.' }, { h: 'Höfuðið snýst og festist', x: 'Bráð vöðvaspennutruflun er langur krampi, oft í hálsi, augum og tungu.', b: 'Go 1036' }),
      stad('fotur', 'Fæturnir fá ekki frið', { h: 'Geta hvílst', x: 'Fæturnir eru kyrrir þegar setið er.' }, { h: 'Hvíldaróþol', x: 'Fólk ruggar sér, gengur um eða krossar fætur aftur og aftur. Óróinn er líka innra með því.', b: 'Go 1036' }),
    ],
  },
  bilun: {
    sena: 'Hreyfingin', horn: HORN, lykill: LYKILL,
    heil: { h: 'Dópamínið kemst að', x: 'Viðtakarnir eru lausir. Hreyfingin er mjúk og svipurinn lifandi.', b: 'Gu 689; Me 166' },
    sjuk: { h: 'Lyfið situr í sætinu', x: 'Dópamínið kemst ekki að. Minna dópamín þýðir meira asetýlkólín, og hreyfingin verður hæg og stíf.', b: 'RD 599; Me 658' },
  },
  framvinda: {
    sena: 'Hreyfingin', horn: HORN, lykill: LYKILL, heiti: 'Tímalínan',
    stig: [
      { n: 'Áður', h: 'Fyrir lyfið', x: 'Dópamín sest á viðtakana í djúpkjörnunum og hreyfingin er mjúk.', b: 'Me 166' },
      { n: 'Dagar', h: 'Bráð vöðvaspennutruflun', x: 'Kemur oftast á 1 til 5 dögum. Háls, augu eða tunga festast í krampa. Algengast hjá ungu fólki sem er nýtt á lyfinu. Gengur til baka.', b: 'GG 437; Go 1036' },
      { n: 'Vikur', h: 'Parkinson-einkenni', x: 'Kemur á 5 til 30 dögum: hægar hreyfingar, stirðleiki, skjálfti og stíft andlit. Algengast hjá eldra fólki. Það má ekki rugla þessu saman við þunglyndi.', b: 'GG 437, 438' },
      { n: 'Óeirð', h: 'Hvíldaróþol', x: 'Kemur á 5 til 60 dögum. Fólk getur ekki verið kyrrt. Þetta er stundum tekið fyrir versnandi geðrof.', b: 'GG 437; Go 1036' },
      { n: 'Ár', h: 'Síðkomin hreyfitruflun', x: 'Kemur eftir mánuði eða ár. Talið er að heilinn bæti við viðtökum og þeir verði of næmir. Hreyfingarnar hverfa í svefni og aukast við streitu.', b: 'GG 437, 438; RD 599', r: ['rask_hrl_pet'], vissa: 'liklegt' },
    ],
    smatt: 'Skýringarmynd. Enginn fær þetta allt og margir fá ekkert af þessu. Hár hiti, mikill stirðleiki og rugl á geðrofslyfi er bráðatilfelli: 112.',
  },
  einkenni: [
    { id: 'kjalki', n: 'Hreyfingar í munni', p: pt('munnur'), x: 'Tunga, varir eða kjálki hreyfast án þess að fólk ráði við það.', kedja: ['Djúpkjarnarnir hleypa of mörgum hreyfingum í gegn.', 'Viðtakarnir eru fleiri og næmari.', 'Þeim var lokað lengi.'], b: 'GG 438; RD 599' },
    { id: 'hals', n: 'Snúinn háls', p: pt('hals'), x: 'Höfuðið dregst til hliðar og það getur verið sárt og ógnvekjandi.', kedja: ['Vöðvar dragast saman og slaka ekki á.', 'Jafnvægi dópamíns og asetýlkólíns raskast.', 'Lyfið lokaði D2-viðtökum snögglega.'], b: 'Go 1036, 1037; GG 437' },
    { id: 'oro', n: 'Órói', p: pt('fotur'), x: 'Það er eins og ekki sé hægt að vera í eigin líkama. Hreyfing léttir á.', kedja: ['Orsökin er ekki að fullu þekkt.', 'Líklega koma aðrar brautir að en í hinum röskununum.'], b: 'Go 1036; GG 438' },
    { id: 'stift', n: 'Stíft andlit', p: pt('andlit'), x: 'Svipurinn verður daufur þótt tilfinningarnar séu þar.', kedja: ['Hreyfingar verða hægar og litlar.', 'Of mörgum D2-viðtökum er lokað í rákakjarna.'], b: 'GG 437, 438' },
  ],
  maeling: {
    h: 'Hvenær byrjaði það?', x: 'Tíminn frá því að lyfið byrjaði segir mikið um hvað er á ferð. Læknir skoðar hreyfingarnar reglulega svo þær finnist snemma.', b: 'GG 437; Go 1037',
    lidir: [
      { id: 'timi', n: 'Tíminn', heil: 'Engar nýjar hreyfingar eftir að lyfið byrjaði.', x: 'Dagar benda til vöðvaspennutruflunar, vikur til parkinson-einkenna eða hvíldaróþols og mánuðir eða ár til síðkominnar hreyfitruflunar.', b: 'GG 437', s: 0.25 },
      { id: 'skodun', n: 'Skoðun', heil: 'Andlit, hendur og fætur eru kyrr í hvíld.', x: 'Fylgst er með andliti, tungu, höndum, fótum og göngulagi.', b: 'GG 437, 438', s: 1 },
      { id: 'fleiri', n: 'Önnur lyf', heil: 'Ekkert annað lyf skýrir einkennin.', x: 'Ógleðilyfið metóklópramíð lokar líka D2-viðtökum og getur valdið þessu.', b: 'Go 215, 1036', s: 0.25 },
      { id: 'rugl', n: 'Það sem líkist', heil: 'Á ekki við.', x: 'Hvíldaróþol getur litið út eins og kvíði eða geðrof og parkinson-einkenni eins og þunglyndi.', b: 'Go 1036; GG 438', s: 0.75 },
    ],
  },
  kedja: ['Lyf lokar D2-viðtökum', 'Djúpkjarnarnir fá minna dópamín', 'Stirðleiki, krampi eða órói', 'Viðtökum fjölgar með árunum'],
  lyf: [],
  inngrip: [
    { id: 'breyting', n: 'Læknir breytir meðferðinni', hlekkur: 0, an: 2, med: 0, h: 'Færri viðtakar lokaðir', x: 'Minni skammtur eða annað lyf losar viðtaka í rákakjarna. Að hætta skyndilega á eigin spýtur er áhætta: geðrofið getur komið aftur og hreyfingarnar versnað.', b: 'GG 437; RD 599; Me 659', vissa: 'liklegt' },
    { id: 'andkol', n: 'Andkólínvirk lyf', hlekkur: 1, an: 1, med: 0, h: 'Jafna asetýlkólínið', x: 'Þau loka viðtökum asetýlkólíns. Bráð vöðvaspennutruflun gengur þá hratt til baka. Við síðkominni hreyfitruflun er gagnið ósannað.', b: 'Go 1036; RD 599', r: ['rask_hrl_andkol'], vissa: 'stadfest' },
    { id: 'vmat', n: 'VMAT2-hemlar', hlekkur: 3, an: 4, med: 5, h: 'Minna dópamín í blöðrunum', x: 'Þeir hindra að dópamíni sé pakkað í blöðrur, svo minna losnar á næmu viðtakana. Í rannsókn í sex vikur minnkuðu hreyfingarnar um 3,2 stig á móti 0,1 með lyfleysu. Þær lækna ekki undirrótina.', b: 'Me 161; Go 1037', r: ['rask_hrl_kinect', 'rask_hrl_vmat'], vissa: 'stadfest' },
  ],
  breytt: [
    { n: 'Nýrri lyf', adur: 'Nýrri geðrofslyf voru talin laus við þessar aukaverkanir.', nu: 'Hættan er minni en ekki engin. Í 57 rannsóknum fengu um 2,6% síðkomna hreyfitruflun á ári á nýrri lyfjum en 6,5% á eldri.', vissa: 'stadfest', b: 'RD 599', r: ['rask_hrl_munur'] },
    { n: 'Ólæknandi?', adur: 'Lengi var ekkert til sem hafði sannað gagn við síðkominni hreyfitruflun.', nu: 'VMAT2-hemlar draga úr hreyfingunum á meðan þeir eru teknir.', vissa: 'stadfest', b: 'Go 1037', r: ['rask_hrl_kinect', 'rask_hrl_vmat'] },
    { n: 'Næmir viðtakar', adur: 'Hugmyndin um fleiri D2-viðtaka byggði á dýrum.', nu: 'Heilamyndir sýndu meiri D2-bindingu hjá fólki eftir langa meðferð. Orsökin er samt ekki að fullu þekkt.', vissa: 'liklegt', b: 'Me 659', r: ['rask_hrl_pet'] },
    { n: '„Bara útlitið“', adur: 'Hreyfingarnar þóttu trufla aðra meira en manneskjuna sjálfa.', nu: 'Í könnun í fimm löndum sögðu um 85% af 435 manns að þær hefðu miðlungs eða mikil áhrif á lífsgæði.', vissa: 'liklegt', r: ['rask_hrl_byrdi'] },
  ],
  spurn: [
    { q: 'Hvaða viðtökum loka geðrofslyf þegar þau trufla hreyfingar?', o: ['D2-viðtökum í rákakjarna', 'Insúlínviðtökum í vöðvum', 'Beta-2-viðtökum í lungum', 'Ópíóíðviðtökum í mænu'], x: 'Parkinson-einkenni koma þegar meira en 78% viðtakanna eru setin.', b: 'GG 437' },
    { q: 'Höfuðið snýst og festist tveimur dögum eftir fyrsta skammt. Hvað er líklegast?', o: ['Bráð vöðvaspennutruflun', 'Síðkomin hreyfitruflun', 'Hvíldaróþol', 'Flogaveiki'], x: 'Hún kemur á fyrstu dögunum og svarar andkólínvirkum lyfjum hratt.', b: 'GG 437; Go 1036' },
    { q: 'Hver er líklegasta skýringin á síðkominni hreyfitruflun?', o: ['Fleiri og næmari D2-viðtakar', 'Of lítið af viðtökum í vöðvum', 'Bólga í litla heila', 'Skortur á kalki'], x: 'Heilinn bregst við langri lokun. Skýringin er líkleg en ekki fullsönnuð.', b: 'GG 438; Me 659', r: ['rask_hrl_pet'] },
    { q: 'Hvað einkennir hvíldaróþol?', o: ['Innri órói og þörf fyrir að hreyfa sig', 'Djúpur svefn', 'Lömun öðrum megin', 'Sjóntap'], x: 'Það er stundum ranglega tekið fyrir kvíða eða versnandi geðrof.', b: 'Go 1036' },
    { q: 'Hvernig virka VMAT2-hemlar?', o: ['Minna dópamín fer í blöðrurnar', 'Þeir fjölga D2-viðtökum', 'Þeir eyða asetýlkólíni', 'Þeir lama vöðvann'], x: 'Þá losnar minna dópamín á næmu viðtakana.', b: 'Me 161; Go 1037' },
  ],
  visb: ['Manneskjan hefur tekið sama lyfið í mörg ár.', 'Varir og tunga hreyfast þótt hún þegi.', 'Hreyfingarnar aukast við streitu en hverfa í svefni.', 'Lyfið lokar D2-viðtökum.'],
}
