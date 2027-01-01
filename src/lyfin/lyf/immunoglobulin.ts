import type { Lyfjagogn } from '../gerd'
import { HJ, hjarta } from '../gogn'

const LYF = '#b49cff', MILTA: [number, number, number] = [0.75, 2.3, 0.3], NYRU: [number, number, number] = [-0.82, 1.75, 0]

export const immunoglobulin: Lyfjagogn = {
  id: 'immunoglobulin', n: 'Immúnóglóbúlín', efni: 'Immúnóglóbúlín (IgG úr blóðgjöfum)', heiti: 'Immúnóglóbúlín', flokkur: 'gigt', lina: 'Mótefnaskortur og sumir sjálfsofnæmissjúkdómar', litur: LYF,
  systur: [['Mótefni gegn barnaveikieitri', 'Mótefni gegn slöngueitri', 'Mótefni gegn hundaæði', 'Mótefni gegn hundaæði úr hestum', 'Einstofna mótefni gegn hundaæði'], 'GG 1024', ['datbarna', 'antivenom', 'erig', 'rmabsea']],
  ferd: [
    { id: 'aed', n: 'Í æð', h: 'Mótefni úr þúsundum blóðgjafa', x: 'Lyfið er unnið úr blóðvökva þúsunda blóðgjafa. Yfir 90% þess er IgG, mótefnin sem eru mest í blóðinu. Það er gefið með dreypi í æð.', b: 'GG 1827; Ja 706', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'vefir', n: 'Blóð og vefir', h: 'Endist í nokkrar vikur', x: 'Mótefnin eru í blóðinu og vefjavökvanum. Helmingur þeirra er horfinn eftir um þrjár til fjórar vikur.', b: 'GG 1024', vegur: 'vefir', fra: 'virkt', til: 'virkt', lif: [] },
    { id: 'milta', n: 'Milta', h: 'Átfrumurnar hægja á sér', x: 'Í sumum sjálfsofnæmissjúkdómum festast mótefni á blóðflögur og átfrumur í miltanu éta þær. Mikið af IgG truflar viðtakana sem átfrumurnar grípa með og dregur úr bólgu.', b: 'Ja 661, 707; GG 1024', vegur: 'vefir', merki: 'Miltað', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'blod', n: 'Blóð', p: [-0.45, 3.3, 0.6], hl: -100, lif: ['hjarta'], m: 'Mótefni sem vantaði', an: { h: 'Líkaminn býr ekki til mótefni', x: 'Þegar B-frumur þroskast ekki verða mótefni of fá. Bakteríur sem lifa utan frumna valda þá endurteknum sýkingum.', b: 'Ja 541' }, med: { h: 'Lánuð mótefni', x: 'Mótefnin úr blóðgjöfunum verja gegn sýkingum þar til þau hverfa. Því þarf að gefa þau aftur og aftur.', b: 'Ja 706; GG 1024' } },
    { id: 'hjarta', n: 'Kransæðar', p: [0.15, 3.9, 0.7], hl: 110, lif: ['hjarta'], d: 9, m: 'Færri skemmdir á kransæðum', an: { h: 'Kawasaki-sjúkdómur', x: 'Bólga í æðum hjá börnum. Hún getur valdið gúlum á kransæðunum.', b: 'GG 976' }, med: { h: 'Um fjórðungi færri skemmdir eftir mánuð', x: 'Í samantekt 16 rannsókna á börnum fengu um fjórðungi færri nýjar skemmdir á kransæðum eftir 30 daga með lyfinu. Það virkaði best ef það var gefið á fyrstu 10 dögunum.', r: ['ivigkaw'] } },
    { id: 'milta', n: 'Milta', p: MILTA, hl: -90, lif: [], m: 'Blóðflögum fækkar hægar', an: { h: 'Blóðflögur eyðast', x: 'Í blóðflagnafæð af ónæmisuppruna þekja mótefni blóðflögurnar og miltað fjarlægir þær.', b: 'Ja 661' }, med: { h: 'Átfrumurnar taka færri flögur', x: 'Mikið af IgG truflar viðtakana sem átfrumurnar nota til að grípa mótefnaþaktar frumur.', b: 'Ja 661, 707' } },
  ],
  auka: [
    { id: 'ofn', n: 'Bráðaofnæmi við IgA-skort', p: HJ, kort: 'blod', alv: true, tala: 'Sjaldgæft', h: 'Mótefni gegn IgA', x: 'Fólk sem vantar IgA alveg getur haft mótefni gegn því. Smávegis IgA í lyfinu getur þá valdið bráðaofnæmi.', b: 'GG 1827' },
    { id: 'vokvi', n: 'Of mikill vökvi', p: NYRU, kort: 'blod', tala: 'Við hjarta- eða nýrnabilun', h: 'Mikið rúmmál í æð', x: 'Lyfið er gefið í miklum vökva. Hjá fólki með hjarta- eða nýrnabilun getur það orðið of mikið álag.', b: 'GG 1827' },
    { id: 'smit', n: 'Smit með blóðvörum', p: HJ, kort: 'blod', tala: 'Fræðileg hætta', h: 'Unnið úr blóði', x: 'Gjafar eru skimaðir og veirur hreinsaðar burt, en eins og með allar blóðvörur er fræðileg hætta á smiti.', b: 'GG 1024' },
  ],
  spurn: [
    { q: 'Úr hverju er immúnóglóbúlín unnið?', o: ['Blóðvökva þúsunda blóðgjafa', 'Bakteríum', 'Plöntum', 'Blóði sjúklingsins sjálfs'], x: 'Yfir 90% þess er IgG.', b: 'GG 1827' },
    { q: 'Hvaða fólk getur fengið bráðaofnæmi af lyfinu?', o: ['Fólk sem vantar IgA', 'Fólk með sykursýki', 'Fólk með háþrýsting', 'Börn'], x: 'Það getur haft mótefni gegn IgA.', b: 'GG 1827' },
  ],
}
