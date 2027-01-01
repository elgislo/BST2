import type { Lyfjagogn } from '../gerd'

export const silfurflur: Lyfjagogn = {
  id: 'silfurflur', n: 'Silver diamine fluoride', efni: 'Silfur, ammóníak og flúoríð í lausn', flokkur: 'melting', lina: 'Tannskemmdir', litur: '#a0a0a8', stadbundid: 'Lyfið verkar á tönnunum', ekkiBlod: true,
  systur: [['Glass ionomer cement', 'Resin composite'], '', ['gicfail', 'gicfluor']],
  ferd: [
    { id: 'munnur', n: 'Tennurnar', h: 'Borið á skemmdina', x: 'Lausninni er strokið á tannskemmdina. Ekki þarf að bora.', r: ['sdfbarn'], vegur: 'munnur', fra: 'virkt', til: 'virkt', lif: ['tunga'] },
    { id: 'frumur', n: 'Glerungurinn', h: 'Flúoríð í tönninni', x: 'Talið er að flúor setjist í kristalla glerungsins og dragi úr því að bakteríur skemmi hann.', b: 'Gu 857, 971', vegur: 'frumur', fra: 'virkt', til: 'virkt', lif: [] },
  ],
  skref: [
    { t: 'Ferðin', g: 'ferd' },
    { t: 'Áhrifin', g: 'ahrif' },
  ],
  ahrif: [
    { id: 'tennur', n: 'Tennurnar', p: [0.05, 6.75, 0.75], hl: 90, sv: 'blettur', d: 9, m: 'Skemmdin stöðvast', an: { h: 'Tannskemmd', x: 'Bakteríur leysa upp glerung og tannbein og gat myndast.', b: 'Gu 971' }, med: { h: '81% stöðvuðust', x: 'Í átta rannsóknum á barnatönnum stöðvuðust 81% virkra skemmda í tannbeini.', r: ['sdfbarn'] }, lif: [] },
  ],
  auka: [
    { id: 'svart', n: 'Svartur litur', p: [0.05, 6.75, 0.75], tala: 'Algengt', h: 'Skemmdin verður svört', x: 'Skemmdin sem stöðvast verður svört. Aðrir alvarlegir fylgikvillar fundust ekki hjá börnum.', r: ['sdfbarn'] },
  ],
  spurn: [
    { q: 'Hvað verður um skemmdina eftir meðferð?', o: ['Hún stöðvast og verður svört', 'Hún hverfur alveg', 'Hún stækkar', 'Hún verður hvít'], x: '81% stöðvuðust.', r: ['sdfbarn'] },
    { q: 'Þarf að bora tönnina?', o: ['Nei', 'Já, alltaf', 'Aðeins í fullorðnum', 'Aðeins framtennur'], x: 'Lausninni er strokið á.', r: ['sdfbarn'] },
  ],
}
