import { KVID } from '../aukaverkanir'
import type { Lyfjagogn } from '../gerd'
import { hjarta } from '../gogn'

const LYF = '#c0a0ff'

export const cytarabin: Lyfjagogn = {
  id: 'cytarabin', n: 'Cýtarabín', efni: 'Cýtarabín', flokkur: 'krabbi', lina: 'Bráðahvítblæði', litur: LYF,
  systur: [['Gemcítabín', 'Flúdarabín'], 'RD 724'],
  ferd: [
    { id: 'handleggur', n: 'Æð', h: 'Ekki í töflum', x: 'Ensím í slímhúð þarma og í lifur brjóta lyfið niður. Aðeins um fimmtungur af töflu kæmist í blóðið. Þess vegna er það gefið í æð.', b: 'GG 1699', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    { ...hjarta(' Það hverfur úr blóðinu á nokkrum mínútum.'), b: '367; GG 1699' },
    { id: 'heili', n: 'Mænuvökvi', h: 'Lítið í mænuvökva', x: 'Lítið berst í mænuvökvann úr blóðinu. Þegar hvítblæði hefur borist í heilahimnur er lyfinu því sprautað beint í mænuvökvann.', b: 'GG 1699', vegur: 'heili', fra: 'virkt', til: 'virkt', lif: ['heili'] },
    { id: 'nyru', n: 'Nýru', h: 'Óvirkt efni út með þvagi', x: 'Mest fer út með þvagi sem óvirkt niðurbrotsefni. Minna en 10 af hundraði fara óbreytt út.', b: 'GG 1699', vegur: 'nyru', fra: 'ovirkt', til: 'ovirkt', lif: ['nyru'] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'dna', n: 'DNA', p: [0.15, 2.2, 0.5], hl: 100, lif: [], m: 'DNA-strengurinn lengist ekki', an: { h: 'Fruman smíðar DNA', x: 'Fyrir skiptingu raðar DNA-pólýmerasi byggingareiningum í nýjan streng. Ein þeirra heitir deoxýcýtidín.', b: 'GG 1698' }, med: { h: 'Fölsk byggingareining', x: 'Lyfið líkist deoxýcýtidíni. Fruman virkjar það og setur það í strenginn. Þá getur pólýmerasinn ekki haldið áfram. Ef brotið er ekki lagað deyr fruman. Magn virka efnisins, ara-CTP, í frumunum er mjög misjafnt milli sjúklinga. Það ræðst af genum fyrir flutningsprótein og ensím sem virkja og brjóta niður lyfið, og tengist því hve vel meðferðin virkar.', b: 'GG 1698, 1699; RD 724', r: ['cytgen'] } },
    { id: 'mergur', n: 'Beinmergur', p: [0.85, -2.6, 0.5], hl: -90, lif: ['beinmergur'], m: 'Mikilvægasta lyfið við bráðu mergfrumuhvítblæði', an: { h: 'Bráðahvítblæði', x: 'Í bráðu mergfrumuhvítblæði fylla óþroskaðar frumur beinmerginn.', b: 'GG 1698' }, med: { h: 'Hreinsar merginn', x: 'Ekkert eitt lyf kemur fleirum í sjúkdómshlé. Hvítblæðisfrumur brjóta lyfið hægar niður en margar heilbrigðar frumur.', b: 'GG 1698, 1699' } },
  ],
  auka: [
    { id: 'blod', n: 'Mergbæling', p: [0.25, 3.8, 0.6], alv: true, tala: 'Helsta aukaverkunin', h: 'Öllum blóðfrumum fækkar', x: 'Beinmergurinn bælist mikið. Hvítum blóðkornum, blóðflögum og rauðum blóðkornum fækkar. Þá er hætta á sýkingum og blæðingum.', b: 'GG 1700; RD 724' },
    { id: 'magi', n: 'Meltingarvegur', p: KVID, tala: 'Algengt', h: 'Ógleði og munnsár', x: 'Frumur í slímhúð meltingarvegarins skipta sér hratt og skaðast líka.', b: 'GG 1700; RD 724' },
    { id: 'augu', n: 'Augu', p: [0.33, 6.75, 0.65], tala: 'Kemur fyrir', h: 'Tárubólga', x: 'Augun geta orðið rauð og aum.', b: 'GG 1700' },
    { id: 'lungu', n: 'Lungu', p: [0.75, 3.9, 0.4], alv: true, tala: 'Eftir stóra skammta', h: 'Vökvi í lungum', x: 'Mæði og hiti geta komið fram einni til tveimur vikum eftir meðferð. Það getur verið lífshættulegt.', b: 'GG 1700' },
  ],
  spurn: [
    { q: 'Hvers vegna er cýtarabín gefið í æð en ekki í töflum?', o: ['Ensím í þörmum og lifur brjóta það niður', 'Það ertir magann', 'Það leysist ekki upp', 'Það er of stórt til að frásogast'], x: 'Aðeins um fimmtungur kæmist í blóðið.', b: 'GG 1699' },
    { q: 'Hvernig stöðvar cýtarabín frumuna?', o: ['Það fer inn í DNA og stöðvar lengingu strengsins', 'Það hindrar örpíplur', 'Það brýtur DNA með súrefnisstökum', 'Það hemur tópóísómerasa II'], x: 'Pólýmerasinn kemst ekki lengra.', b: 'GG 1699' },
  ],
}
