import type { Lyfjagogn } from '../gerd'
import { hjarta, HJ, THVAG } from '../gogn'

const LYF = '#ff9aa8'

export const oxytosin: Lyfjagogn = {
  id: 'oxytosin', n: 'Oxýtósín', efni: 'Oxýtósín', serheiti: ['Syntocinon'], flokkur: 'hormon', lina: 'Fæðing og blæðing eftir fæðingu', litur: LYF,
  systur: [['Karbetósín'], 'GG 1851'],
  ferd: [
    { id: 'aed', n: 'Bláæð', h: 'Dreypi í æð', x: 'Oxýtósín er hormón úr aftari hluta heiladinguls, stutt peptíð úr níu amínósýrum. Það er oftast gefið hægt í æð, en líka má sprauta því í vöðva.', b: 'RD 465', vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'leg', n: 'Legið', h: 'Legið er næmast í lok meðgöngu', x: 'Estrógen fjölgar oxýtósínviðtökum í leginu. Því svarar legið hormóninu mest þegar komið er að fæðingu.', b: 'RD 465; GG 1125', vegur: 'leg', fra: 'virkt', til: 'virkt', lif: ['leg'] },
    { id: 'nyru', n: 'Niðurbrot', h: 'Horfið á nokkrum mínútum', x: 'Lifur, nýru og ensím frá fylgjunni brjóta hormónið niður. Magnið helmingast á 12 til 15 mínútum, svo áhrifin dvína fljótt þegar dreypið er stöðvað.', b: 'RD 465; GG 1850', vegur: 'nyru', fra: 'virkt', til: 'ovirkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Viðtakinn', g: 'mark', h: 'Hormónið kveikir á viðtakanum', x: 'Oxýtósín sest í oxýtósínviðtakann og heldur magnesíumjón á milli sín og viðtakans. Viðtakinn virkjar Gq-prótein. Kalsíum hækkar í vöðvafrumum legsins og þær dragast saman.', b: 'GG 1125', r: ['oxybygg'], an: ['Samdrættir í fæðingu', 'Þegar leghálsinn víkkar og barn sýgur brjóst losnar oxýtósín úr heiladinglinum. Það lætur legið og mjólkurkirtlana dragast saman.', 'RD 465'], smatt: [['Raunveruleg bygging oxýtósínviðtaka úr mönnum með oxýtósíni og G-próteini, skorin í tvennt.', ['oxybygg']]] },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  mark: { skra: 'oxytosin', teg: 'orvi', skali: 0.72, x: 0.3, y: 0.8, himna: 1.5, litir: ['#e89aa8', '#7a3040', '#f8d4dc'], n: ['Oxýtósínviðtaki', [1.3, -0.2, 0.3], 60], inn: ['#7fd4ff', 'Kalsíum'], lyf: ['Oxýtósín', 130], uti: 'Utan frumu', inni: 'Inni í vöðvafrumu' },
  ahrif: [
    { id: 'leg', n: 'Legið', p: [-0.1, -0.1, 0.5], hl: 90, lif: ['leg'], d: 8, m: 'Reglulegir samdrættir', an: { h: 'Hríðirnar duga ekki', x: 'Stundum dregst legið of lítið saman í fæðingu.', b: 'RD 467' }, med: { h: 'Fæðingin fer af stað', x: 'Samdrættirnir berast frá botni legsins niður að leghálsi. Með meira hormóni verða þeir tíðari og sterkari.', b: 'RD 465, 467' } },
    { id: 'blaeding', n: 'Blæðing', p: [0.35, -0.6, 0.4], hl: -90, lif: ['leg'], m: 'Minni blæðing eftir fæðingu', med: { h: 'Legið dregst saman', x: 'Oxýtósín er notað til að draga úr blæðingu eftir fæðingu. Í 196 rannsóknum á yfir 135.000 konum dró oxýtósín úr blæðingu miðað við enga meðferð.', b: 'RD 467', r: ['oxypph'] } },
    { id: 'mjolk', n: 'Brjóstin', p: [0.45, 4.2, 0.7], hl: 90, lif: [], m: 'Mjólkin rennur', med: { h: 'Kirtilfrumur dragast saman', x: 'Oxýtósín lætur frumur utan um mjólkurkirtlana dragast saman og þrýsta mjólkinni út.', b: 'RD 465' } },
  ],
  auka: [
    { id: 'of', n: 'Of sterkir samdrættir', p: [-0.1, -0.1, 0.5], tala: 'Ef of mikið', h: 'Legið slakar ekki á', x: 'Of mikið hormón gerir samdrættina svo þétta að legið nær ekki að slaka á. Þá minnkar blóðflæði til fylgjunnar og barnið getur fengið of lítið súrefni.', b: 'RD 465; GG 1850' },
    { id: 'vatn', n: 'Vatnssöfnun', p: [0.3, 1.2, 0.6], tala: 'Stundum', h: 'Líkaminn heldur í vatn', x: 'Oxýtósín líkist vasópressíni og getur sest á viðtaka þess í nýrunum. Mikið vatn í æð með hormóninu getur þynnt blóðið hættulega.', b: 'RD 465; GG 1125' },
    { id: 'thryst', n: 'Blóðþrýstingur', p: HJ, tala: 'Stundum', h: 'Æðar víkka', x: 'Hormónið víkkar æðar og blóðþrýstingurinn getur fallið.', b: 'RD 465' },
  ],
  spurn: [
    { q: 'Hvers vegna svarar legið oxýtósíni mest í lok meðgöngu?', o: ['Estrógen fjölgar viðtökunum', 'Prógesterón eykst', 'Legið stækkar', 'Fylgjan losar hormónið'], x: 'Viðtökunum fjölgar þegar fæðing nálgast.', b: 'RD 465' },
    { q: 'Hvaða G-prótein virkjar oxýtósínviðtakinn í leginu?', o: ['Gq', 'Gs', 'Gi', 'Ekkert'], x: 'Gq hækkar kalsíum í vöðvafrumunum.', b: 'GG 1125' },
    { q: 'Hvers vegna dvína áhrifin fljótt þegar dreypið er stöðvað?', o: ['Magnið helmingast á 12 til 15 mínútum', 'Viðtakarnir hverfa', 'Lifrin geymir það', 'Það fer í brjóstin'], x: 'Hormónið brotnar hratt niður.', b: 'GG 1850' },
  ],
}
