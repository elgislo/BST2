import type { Lyfjagogn } from '../gerd'
import { hjarta, munnur, SMA, THVAG } from '../gogn'

const LYF = '#ffb8a0'

export const kladribin: Lyfjagogn = {
  id: 'kladribin', n: 'Kladribín', efni: 'Kladribín', flokkur: 'heili', lina: 'MS og hárfrumuhvítblæði', litur: LYF,
  ferd: [
    { ...munnur('Töflur eða í æð', 'Við MS eru töflur teknar í stuttum lotum. Við hvítblæði er lyfið gefið í æð.'), b: '462; GG 1703; RD 529', r: ['kladclar'] },
    { id: 'tharmar', n: 'Þarmar', h: 'Rúmur helmingur frásogast', x: 'Um 55 af hundraði frásogast úr þörmunum.', b: 'GG 1703', vegur: 'tharmar', fra: 'tafla', til: 'virkt', lif: SMA },
    { ...hjarta(' Það kemst í mænuvökvann og nær þar um fjórðungi styrksins í blóði.'), b: '367; GG 1703' },
    { id: 'nyru', n: 'Nýru', h: 'Út með þvagi', x: 'Lyfið fer út um nýrun.', b: 'GG 1703', vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'eitilfrumur', n: 'Eitilfrumur', p: [0.95, 2.75, 0.2], hl: 90, lif: ['milta'], m: 'Eitilfrumum fækkar', an: { h: 'Falskt núkleósíð', x: 'Lyfið líkist adenósíni. Ensímið deoxýcýtidínkínasi virkjar það inni í frumunni.', b: 'GG 1703; RD 529' }, med: { h: 'DNA brotnar', x: 'Fruman virkjar lyfið og setur það inn í DNA. Strengirnir brotna og fruman deyr, jafnvel þótt hún sé ekki að skipta sér. Eitilfrumum fækkar.', b: 'GG 1703; RD 529' } },
    { id: 'heili', n: 'Heili og mæna', p: [0.05, 7.4, 0.6], hl: 90, lif: ['heili'], m: 'Um 80 af 100 án kasta', an: { h: 'MS með köstum', x: 'Í MS ráðast eitilfrumur á mýlín í heila og mænu.', r: ['kladclar'] }, med: { h: '1326 manns í tvö ár', x: 'Á lyfinu voru um 80 af hundraði án kasta en 61 á lyfleysu. Færri nýjar skemmdir sáust á segulómun.', r: ['kladclar'] } },
    { id: 'harfrumu', n: 'Beinmergur', p: [0.85, -2.6, 0.5], hl: -90, lif: ['beinmergur'], m: 'Hárfrumuhvítblæði', an: { h: 'Hárfrumuhvítblæði', x: 'Sjaldgæf tegund hvítblæðis í B-eitilfrumum.', b: 'GG 1703' }, med: { h: 'Ein lota', x: 'Um 80 af hundraði fá fullt sjúkdómshlé eftir eina lotu.', b: 'GG 1704' } },
  ],
  auka: [
    { id: 'eitilfaed', n: 'Fáar eitilfrumur', p: [0.15, 2.2, 0.5], alv: true, tala: '22 til 32 af 100', h: 'Sýkingar', x: 'Eitilfrumum fækkaði of mikið hjá 22 til 32 af hundraði. Fleiri fengu ristil (herpes zoster) en á lyfleysu.', r: ['kladclar'] },
    { id: 'mergur', n: 'Mergbæling', p: [0.25, 3.8, 0.6], alv: true, tala: 'Við hvítblæði', h: 'Færri blóðfrumur', x: 'Í stærri skömmtum bælist beinmergurinn. Tækifærissýkingar verða algengar.', b: 'GG 1704' },
  ],
  spurn: [
    { q: 'Hvað gerist þegar kladribín fer inn í DNA?', o: ['Strengirnir brotna og fruman deyr', 'Fruman skiptir sér hraðar', 'DNA lagast', 'Ekkert'], x: 'Það gerist jafnvel þótt fruman sé ekki að skipta sér.', b: 'GG 1703' },
  ],
}
