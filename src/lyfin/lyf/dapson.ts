import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#e8c07a'

export const dapson: Lyfjagogn = {
  id: 'dapson', n: 'Dapsón', efni: 'Dapsón', flokkur: 'syking', lina: 'Holdsveiki', litur: LYF,
  systur: [['Klófasímín'], 'RD 675'],
  ferd: [
    { ...munnur('Töflur', 'Við holdsveiki er dapsón alltaf gefið með rífampisíni og klófasímíni.'), b: '462; GG 1567' },
    { id: 'tharmar', n: 'Þarmar', h: 'Allt fer inn', x: 'Lyfið frásogast að fullu úr þörmunum.', b: 'GG 1564', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Lyfið situr lengi í húð, vöðvum, lifur og nýrum.'), b: '367; GG 1564' },
    { id: 'lifur', n: 'Lifur', h: 'Lifrin breytir því', x: 'Ensím í lifrinni breyta hluta lyfsins í efni sem fer inn í rauð blóðkorn og oxar blóðrauðann. Hluti þess sem fer í gallið er tekinn upp aftur í þörmunum, og því helst lyfið lengi í blóðinu.', b: 'GG 1564', vegur: 'lifur', fra: 'virkt', til: 'ovirkt', lif: ['lifur'] },
    { id: 'nyru', n: 'Út aftur', h: 'Hægt út með þvaginu', x: 'Magnið í blóði helmingast á 20 til 30 tímum. Um 70 til 80% fara út með þvaginu, tengd öðrum efnum.', b: 'GG 1564', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'hud', n: 'Húð og taugar', p: [2.1, 0.2, 0.5], hl: -70, sv: 'blettur', d: 9, m: 'Holdsveikibakterían hættir að vaxa', an: { h: 'Bakteríunni fjölgar hægt', x: 'Holdsveikibakterían lifir inni í frumum og skiptir sér aðeins á um tveggja vikna fresti. Hún skemmir húð og taugar.', b: 'GG 1566, 1567' }, med: { h: 'Fólatsmíðin stöðvast', x: 'Dapsón líkist PABA og keppir við það um ensím sem bakterían þarf til að búa til fólat. Án fólats getur hún ekki búið til DNA. Þrjú lyf saman draga úr hættu á ónæmi og stytta meðferðina. Holdsveiki hefur minnkað um 90% síðan 1985.', b: 'GG 1563, 1566, 1567' } },
    { id: 'bolga', n: 'Bólga í húð', p: [-1.9, 2.6, 0.5], hl: 110, sv: 'blettur', d: 9, m: 'Minni bólga', an: { h: 'Daufkyrningar skemma vef', x: 'Í sumum húðsjúkdómum með blöðrum skemma daufkyrningar húðina.', b: 'GG 1563, 1564' }, med: { h: 'Daufkyrningarnir róast', x: 'Dapsón hemur ensím og eitruð efni daufkyrninga og getur hindrað að þeir fari inn í bólguna. Þess vegna er það líka notað við bólgusjúkdómum í húð.', b: 'GG 1563, 1564' } },
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Forvörn gegn lungnabólgu', an: { h: 'Sveppur í lungum', x: 'Pneumocystis jirovecii er sveppur sem veldur lungnabólgu hjá fólki með veikt ónæmiskerfi, til dæmis vegna HIV.', b: 'GG 1435' }, med: { h: 'Verkar líka á sveppinn', x: 'Sveppurinn býr líka til fólat á sama hátt, svo dapsón hindrar vöxt hans.', b: 'GG 1563, 1564' } },
  ],
  auka: [
    { id: 'blod', n: 'Rauð blóðkorn springa', p: [0.25, 3.8, 0.6], kort: 'blod', alv: true, tala: 'Fer eftir skammti', h: 'Rauð blóðkorn brotna niður', x: 'Dapsón oxar rauð blóðkorn. Fólk með G6PD-skort, sem er nærri hálfur milljarður manna, ver blóðkornin verr og þau springa. Því er prófað fyrir skortinum áður ef hægt er.', b: 'GG 1564' },
    { id: 'methem', n: 'Methemóglóbín í blóði', p: [-0.55, 3.9, 0.8], tala: 'Algengt', h: 'Blóðið flytur minna súrefni', x: 'Efnið sem lifrin býr til breytir blóðrauða svo hann bindur ekki súrefni.', b: 'GG 1564' },
    { id: 'einkirni', n: 'Hiti og eitlabólga', p: [0, 6.0, 0.6], alv: true, tala: 'Sjaldgæft', h: 'Veikindi sem líkjast einkirningasótt', x: 'Stundum koma veikindi sem líkjast einkirningasótt og geta verið banvæn. Í Kína var genið HLA-B*13:01 sterkasti áhættuþátturinn. Hjá þeim sem höfðu það ekki var hættan 0,2% en 1,4% hjá öllum. Genið er algengt í Asíu en nær óþekkt í Evrópu og Afríku.', b: 'GG 1564', r: ['dapshla'] },
  ],
  spurn: [
    { q: 'Hvaða efni líkist dapsón?', o: ['PABA', 'Fólati', 'Glúkósa', 'Kólesteróli'], x: 'Það keppir við PABA um ensím í fólatsmíðinni.', b: 'GG 1563' },
    { q: 'Hverjum er hættast við að rauð blóðkorn springi?', o: ['Fólki með G6PD-skort', 'Börnum', 'Fólki með háan blóðþrýsting', 'Íþróttafólki'], x: 'G6PD ver rauð blóðkorn gegn oxun.', b: 'GG 1564' },
    { q: 'Með hvaða lyfjum er dapsón gefið við holdsveiki?', o: ['Rífampisíni og klófasímíni', 'Penisillíni og gentamísíni', 'Ísóníasíði einu', 'Engu öðru'], x: 'Fleiri lyf saman draga úr ónæmi.', b: 'GG 1567' },
  ],
}
