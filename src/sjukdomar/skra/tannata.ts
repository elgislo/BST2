import type { Lykill, Sjukdomur } from '../gerd'

const LYKILL: Lykill = [['#7ab84a', 'Baktería'], ['#ff5a3a', 'Sýra'], ['#7ad0e8', 'Kalk og fosfat'], ['#5af0a0', 'Flúor'], ['#ffe45a', 'Verkjaboð']]
const HORN: Sjukdomur['bilun']['horn'] = { fra: [0.6, 0.6, 14], a: [0.4, 0, 0] }
export const tannata: Sjukdomur = {
  id: 'tannata', n: 'Tannáta', flokkur: 'melting', lina: 'Sýra leysir tönnina upp', litur: '#e0c87a', leit: 'tannskemmdir tannskemmd karíus caries hola tannpína tannverkur flúor rótfylling glerungur sykur tannlæknir',
  hvar: {
    h: 'Á yfirborði tannanna', x: 'Bakteríur búa til sýru úr kolvetnum sem við borðum. Hún leysir steinefnin úr tönninni. Smelltu á stað.', b: 'Gu 971; 482', r: ['tann_ani'],
    stadir: [
      { id: 'tonn', n: 'Tennur', p: [0.05, 6.05, 0.75], hl: 90, sv: 'blettur', d: 7, m: 'Hola í glerungi', an: { h: 'Harðasta efni líkamans', x: 'Glerungurinn er um 95% kalksölt. Undir honum er tannbein og innst er tannkvika með æðum og taugum.', b: '460; Gu 970' }, med: { h: 'Glerungurinn lætur undan', x: 'Líkaminn getur ekki búið til nýjan glerung eftir að tönnin er komin upp.', b: 'Gu 969, 971', r: ['tann_ani'] } },
      { id: 'munnvatn', n: 'Munnvatnskirtlar', p: [0.45, 5.95, 0.4], hl: 90, sv: 'blettur', d: 8, m: 'Vörnin', an: { h: 'Munnvatnið ver tennurnar', x: 'Það skolar burt mat og bakteríum, dregur úr sýrunni og kemur með kalk og fosfat.', b: 'Gu 776', r: ['tann_ani'] }, med: { h: 'Munnþurrkur eykur hættuna', x: 'Minna munnvatn þýðir að sýran liggur lengur á tönnunum. Mörg lyf valda munnþurrki.', b: 'Ro 555', r: ['tann_ani'] } },
      { id: 'kjalki', n: 'Kjálkabein', p: [0.3, 5.8, 0.6], hl: -90, sv: 'blettur', d: 8, m: 'Ígerð við rótina', med: { h: 'Sýkingin kemst út um rótarendann', x: 'Þá getur myndast ígerð í beininu í kringum rótina.', b: '482; Ro 558' } },
    ],
  },
  bilun: {
    sena: 'Jaxl', horn: HORN, lykill: LYKILL,
    heil: { h: 'Jafnvægi á yfirborðinu', x: 'Steinefni losna úr glerungnum þegar við borðum og koma aftur með munnvatninu.', b: 'Gu 776', r: ['tann_ani'] },
    sjuk: { h: 'Holan nær inn í tannkvikuna', x: 'Bakteríurnar komast að æðum og taugum. Kvikan bólgnar en hefur ekkert rými til að þenjast út.', b: '482' },
  },
  framvinda: {
    sena: 'Jaxl', horn: HORN, lykill: LYKILL,
    stig: [
      { n: 'Heilbrigt', h: 'Heill glerungur', x: 'Hann er miklu tregari til að leysast upp en tannbeinið því kristallar hans eru stærri og þéttari.', b: 'Gu 970, 971' },
      { n: 'Hvítur blettur', h: 'Kalkið lekur út', x: 'Undir pH 5,5 leysist glerungurinn upp. Fyrst tapast kalk undir yfirborðinu og bletturinn verður mattur. Þetta getur enn gengið til baka.', r: ['tann_ani'] },
      { n: 'Hola', h: 'Miklu hraðar í tannbeini', x: 'Þegar gat er komið á glerunginn breiðist skemmdin út í tannbeininu fyrir innan.', b: 'Gu 971; 482' },
      { n: 'Kvikubólga', h: 'Nú kemur tannpínan', x: 'Bakteríur komast í kvikuna og hún bólgnar. Taugarnar senda sterk verkjaboð.', b: '482; Gu 970' },
      { n: 'Ígerð', h: 'Kvikan deyr', x: 'Sýkingin fer niður rótina og út í beinið. Þar safnast gröftur.', b: '482; Ro 558' },
    ],
    smatt: 'Það skiptir meira máli hve oft er borðað af sykri en hve mikið. Í hvert sinn fá bakteríurnar nýja næringu.',
  },
  einkenni: [
    { id: 'kul', n: 'Kul í tönn', p: [0.05, 6.05, 0.75], x: 'Kalt, heitt eða sætt stingur.', kedja: ['Áreitið berst að taugum í kvikunni.', 'Tannbeinið er bert og í því eru örmjó göng.', 'Glerungurinn er farinn á blettinum.'], b: 'Gu 970, 971' },
    { id: 'pina', n: 'Tannpína', p: [0.2, 6, 0.7], x: 'Stöðugur eða sláandi verkur.', kedja: ['Taugarnar í kvikunni senda verkjaboð.', 'Kvikan er bólgin inni í hörðu hylki.', 'Bakteríur komust í gegnum tannbeinið.'], b: '482; Gu 970' },
    { id: 'bolga', n: 'Bólga í kjálka', p: [0.35, 5.8, 0.6], x: 'Aumt er að bíta saman og kinnin getur bólgnað.', kedja: ['Gröftur þrýstir á beinið í kringum rótina.', 'Bakteríur fóru út um rótarendann.', 'Kvikan er dauð.'], b: '482; Ro 558' },
  ],
  maeling: {
    h: 'Hvað sér tannlæknirinn?', x: 'Byrjunin sést ekki alltaf með berum augum. Hún meiðir ekki heldur.', r: ['tann_ani', 'tann_fal'],
    lidir: [
      { id: 'skodun', n: 'Skoðun', heil: 'Glansandi og hálfgagnsær glerungur.', x: 'Mattur hvítur blettur eða brún hola. Bletturinn sést þegar um 10% steinefnanna eru farin.', r: ['tann_ani'], s: 0.8 },
      { id: 'ph', n: 'pH í tannsýklu', heil: 'Nálægt 7.', x: 'Fellur undir 5,5 eftir sykur. Munnvatnið hækkar það svo aftur.', r: ['tann_ani'], s: 0.7 },
      { id: 'mynd', n: 'Röntgenmynd', heil: 'Tönnin er jafnþétt og ljós.', x: 'Dökkt svæði þar sem steinefnin vantar. Dökkur blettur við rótarendann bendir til ígerðar.', b: 'Gr 5', s: 1 },
    ],
  },
  kedja: ['Bakteríur búa til sýru úr kolvetnum', 'Glerungurinn tapar steinefnum', 'Hola myndast og stækkar í tannbeini', 'Kvikan sýkist'],
  lyf: [],
  inngrip: [
    { id: 'fluor', n: 'Flúor', hlekkur: 1, an: 1, med: 5, h: 'Glerungurinn harðnar aftur', x: 'Flúor fer inn í kristallana og þeir leysast síður upp. Steinefni úr munnvatni setjast aftur í hvíta blettinn.', b: 'Gu 971', r: ['tann_ani'] },
    { id: 'fylling', n: 'Fylling', hlekkur: 2, an: 2, med: 6, h: 'Holan er hreinsuð og lokað', x: 'Skemmdin er tekin burt og fyllt í gatið. Bakteríurnar komast þá ekki lengra inn.', r: ['tann_fal'] },
    { id: 'rot', n: 'Rótfylling', hlekkur: 3, an: 4, med: 7, h: 'Sýkta kvikan er tekin', x: 'Rótargöngin eru hreinsuð og fyllt. Tönnin er þá taugalaus en getur staðið áfram.', b: '482', r: ['tann_fal'] },
  ],
  spurn: [
    { q: 'Hvað leysir glerunginn upp?', o: ['Sýra úr bakteríum', 'Sykurinn sjálfur', 'Ensím úr munnvatni', 'Kalk úr mjólk'], x: 'Bakteríurnar gerja kolvetni og mynda einkum mjólkursýru.', b: 'Gu 971', r: ['tann_ani'] },
    { q: 'Af hverju breiðist skemmdin hraðar út í tannbeini en glerungi?', o: ['Tannbeinið leysist auðveldar upp', 'Þar er meiri sykur', 'Þar eru engin steinefni', 'Þar er meira munnvatn'], x: 'Kristallarnir í glerungi eru þéttir og miklu stærri.', b: 'Gu 971' },
    { q: 'Á hvaða stigi getur skemmdin gengið til baka?', o: ['Hvítur blettur', 'Hola í tannbeini', 'Kvikubólga', 'Ígerð'], x: 'Yfirborðið er þá enn heilt og steinefni geta sest aftur.', r: ['tann_ani'] },
    { q: 'Hvað gerir flúor?', o: ['Glerungurinn leysist síður upp', 'Það deyfir taugina í tönninni', 'Það fyllir holur', 'Það þurrkar upp munnvatnið'], x: 'Flúorjónir koma í stað hýdroxýljóna í kristöllunum.', b: 'Gu 971' },
  ],
  visb: ['Þetta er mjög algengt og byrjar án verkja.', 'Bakteríur og kolvetni koma við sögu.', 'Mattur hvítur blettur er fyrsta merkið.', 'Þetta gerist í hörðustu vefjum líkamans.'],
}
