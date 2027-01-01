import type { Lyfjagogn } from '../gerd'
import { hjarta, THVAG } from '../gogn'

const LYF = '#9fe8d0'

export const ceftazidim: Lyfjagogn = {
  id: 'ceftazidim', n: 'Ceftazidím og avíbaktam', efni: 'Ceftazidím og avíbaktam', flokkur: 'syking', lina: 'Bakteríur sem eru ónæmar fyrir flestum lyfjum', litur: LYF, heiti: 'Lyfin',
  systur: [['Ceftólósan og tasóbaktam', 'Cefíderókól'], '', ['ceftolaspect', 'cefidapeks']],
  ferd: [
    { id: 'aed', n: 'Æð í handlegg', h: 'Gefið í æð', x: 'Lyfin tvö eru gefin saman í æð á sjúkrahúsi.', r: ['reprove'], vegur: 'handleggur', fra: 'virkt', til: 'virkt', lif: [] },
    hjarta(),
    { id: 'nyru', n: 'Út aftur', h: 'Nýrun skila þeim', x: 'Ef nýrun starfa illa þarf að breyta skammtinum.', r: ['reprove'], vegur: 'nyru', fra: 'virkt', til: 'virkt', lif: THVAG },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'lungu', n: 'Lungu', p: [-0.95, 3.9, 0.4], hl: -80, lif: ['lungu'], m: 'Bakteríurnar springa', an: { h: 'Lungnabólga á sjúkrahúsi', x: 'Lungnabólga sem byrjar á sjúkrahúsi stafar oft af gram-neikvæðum bakteríum sem eru ónæmar fyrir mörgum lyfjum, til dæmis Klebsiella og Pseudomonas.', r: ['reprove'] }, med: { h: 'Jafngott og merópenem', x: 'Í rannsókn á 726 manns með slíka lungnabólgu læknuðust 69 af 100 á þessum lyfjum og 73 af 100 á merópenemi. Lyfin töldust ekki síðri.', r: ['reprove'] } },
    { id: 'ensim', n: 'Bakteríurnar', p: [0.25, 3.8, 0.6], hl: 90, lif: ['hjarta'], m: 'Ensímin stöðvast', an: { h: 'Beta-laktamasi klippir lyfið', x: 'Ceftazidím er cefalósporín sem nær líka til Pseudomonas. Margar bakteríur búa til beta-laktamasa sem brýtur það. Sumir slíkir, eins og KPC, brjóta öll penisillín og cefalósporín og líka karbapenem.', b: 'GG 1481, 1493' }, med: { h: 'Avíbaktam festist og losnar hægt', x: 'Avíbaktam er ekki beta-laktam lyf en festist þó í ensíminu á sama stað. Það losnar hægt aftur óskemmt. Málm-beta-laktamasar, sem nota sink, eru þó flestir ónæmir fyrir slíkum hemlum.', r: ['avibygg', 'blihemlar'], b: 'GG 1481' } },
  ],
  auka: [
    { id: 'alvarlegt', n: 'Alvarleg aukaverkun', p: [0.25, 3.8, 0.6], tala: '19 af 100', hopur: '405 manns með lungnabólgu á sjúkrahúsi. Á merópenemi voru það 13 af 100. Aðeins fjórar voru taldar af lyfinu.', rh: ['reprove'], h: 'Flestar ekki af lyfinu', x: 'Aukaverkanir voru álíka algengar og á merópenemi, og flestar vægar.', r: ['reprove'] },
  ],
  spurn: [
    { q: 'Hvernig er avíbaktam ólíkt eldri hemlum?', o: ['Það er ekki beta-laktam og losnar óskemmt aftur', 'Það drepur bakteríur sjálft', 'Það virkar á málm-beta-laktamasa', 'Það er gleypt'], x: 'Það festist í ensíminu en losnar hægt aftur.', r: ['avibygg'] },
    { q: 'Hvaða ensím ráða flestir hemlar ekki við?', o: ['Málm-beta-laktamasa', 'KPC', 'TEM-1', 'Engin'], x: 'Málm-beta-laktamasar nota sink.', r: ['blihemlar'] },
    { q: 'Hvernig stóðu lyfin sig við lungnabólgu á sjúkrahúsi?', o: ['Ekki síðri en merópenem', 'Miklu betri', 'Miklu verri', 'Ekki prófað'], x: '69 af 100 á móti 73 af 100.', r: ['reprove'] },
  ],
}
