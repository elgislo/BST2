// Prófar hermunina í Flóttanum: node src/taugakerfi/flottaprof.mjs
import { nyr, skref, nidur, upp, vandi, HAND, BREKKA, GIRDING, SPRETTUR } from './flotti.ts'
const DT = 1 / 60, tolur = process.argv.includes('--tolur')
/** Spilari með einn fingur. bil er tíminn á milli handtaka, ekki er það sem hann snertir aldrei. */
function spila({ ekki = [], bil = 0.45, blindur = false, leti = 0, fra = 1 } = {}) {
  const s = nyr(); let laus = fra, held = null, til = 0
  const val = (s) => {
    const e = s.e, brk = s.x > BREKKA[0] - 25 && s.x < BREKKA[1], L = [
      ['mergur', s.birgdir > 0.75 && s.adr + s.ferd.reduce((a, f) => a + f.m, 0) < (brk ? 0.75 : 0.6) ? 1.6 : 0], ['berkjur', (0.9 - s.sur) * 0.5 * (s.n.berkjur < 0.7 ? 1 : 0)],
      ['hjarta', 0.95 - e.hjarta], ['aedar', 0.92 - e.aedar], ['melting', (0.7 - e.melting) * 0.8], ['lifur', (0.75 - s.ork) * 1.6 - s.n.lifur * 0.5]]
    return L.filter(([l]) => !ekki.includes(l)).sort((a, b) => b[1] - a[1])[0]
  }
  while (!s.lok && s.t < 200) {
    if (!blindur) {
      if (held && s.t >= til) { upp(s, held); held = null; laus = s.t + bil }
      if (!held && s.t >= laus) { const [l, m] = val(s); if (m > 0.12 + leti) { nidur(s, l); if (HAND[l] === 'sla') laus = s.t + bil; else { held = l; til = s.t + (l === 'mergur' ? 1.1 : 0.9) } } else laus = s.t + 0.1 }
    }
    skref(s, DT)
    if (tolur && Math.abs(s.t % 2) < DT) console.log(`  ${s.t.toFixed(0).padStart(3)}s x${s.x.toFixed(0).padStart(4)} bil ${(s.x - s.hundur).toFixed(1).padStart(5)} v ${s.v.toFixed(1)} K ${s.kraftur.toFixed(2)} sur ${s.sur.toFixed(2)} blod ${s.f.blod.toFixed(2)} ork ${s.ork.toFixed(2)} | ${Object.values(s.e).map((x) => x.toFixed(2)).join(' ')} A ${s.adr.toFixed(2)} ${vandi(s) ?? ''}`)
  }
  return s
}
/** Sá sem spilar í fyrsta sinn: fylgir takkanum sem kallar, annars þeim hring sem er tómastur, og er lengi að hugsa. */
function byrjandi(bil, ekki = []) {
  const s = nyr(); let laus = 1.5, held = null, til = 0
  while (!s.lok && s.t < 200) {
    if (held && s.t >= til) { upp(s, held); held = null; laus = s.t + bil }
    if (!held && s.t >= laus) {
      const v = s.t > 2.5 ? vandi(s) : 'hjarta', k = { loft: s.birgdir > 0.6 && !s.ferd.length ? 'mergur' : 'berkjur', orka: 'lifur' }[v] ?? v, L = Object.entries(s.e).filter(([q]) => !ekki.includes(q)).sort((a, b) => a[1] - b[1])[0]
      const l = k && !ekki.includes(k) ? k : L[1] < 0.6 ? L[0] : s.birgdir > 0.9 && !ekki.includes('mergur') ? 'mergur' : null
      if (l) { nidur(s, l); if (HAND[l] === 'sla') laus = s.t + bil; else { held = l; til = s.t + 0.9 } } else laus = s.t + 0.2
    }
    skref(s, DT)
  }
  return s
}
let villur = 0
const prof = (heiti, s, skilyrdi, vaent) => { const ok = skilyrdi(s); if (!ok) villur++; console.log(`${ok ? 'OK   ' : 'VILLA'} ${heiti.padEnd(34)} ${s.lok.padEnd(8)} ${s.t.toFixed(1).padStart(5)} s  ${(s.orsok ?? '').padEnd(8)} minnsta bil ${s.minnst.toFixed(1)}  (${vaent})`) }
const tap = (o, a, b) => (s) => s.lok === 'tapadi' && o.includes(s.orsok) && s.t >= a && s.t <= b
prof('Gerir ekkert', spila({ blindur: true }), tap(['loft', 'hjarta', 'aedar'], 9, 20), 'tapar fljótt')
prof('Sæmileg spilun', spila({ bil: 0.55 }), (s) => s.lok === 'vann' && s.t > 45 && s.t < 62, 'vinnur')
prof('Hæg spilun', spila({ bil: 0.95, fra: 2 }), (s) => s.lok === 'vann' && s.t < 75, 'vinnur naumlega')
prof('Hröð spilun', spila({ bil: 0.2, fra: 0.5 }), (s) => s.lok === 'vann' && s.t < spila({ bil: 0.95, fra: 2 }).t, 'vinnur á betri tíma')
prof('Byrjandi', byrjandi(0.6), (s) => s.lok === 'vann', 'vinnur')
prof('Hægur byrjandi', byrjandi(0.9), (s) => s.t > 25, 'kemst langt eða vinnur')
prof('Mjög hægur byrjandi', byrjandi(1.5), (s) => s.t > 15, 'kemst eitthvað')
prof('Sleppir berkjum og merg', spila({ ekki: ['berkjur', 'mergur'] }), tap(['loft'], 12, 32), 'tapar, vantar loft')
prof('Sleppir mergnum', spila({ ekki: ['mergur'] }), tap(['loft'], 14, 50), 'taugin í berkjunum dugar ekki')
prof('Sleppir æðum', spila({ ekki: ['aedar'] }), tap(['aedar'], 12, 50), 'tapar, vantar blóð')
prof('Sleppir æðum og meltingu', spila({ ekki: ['aedar', 'melting'] }), tap(['aedar', 'melting'], 10, 35), 'tapar fyrr')
prof('Sleppir hjartanu og merg', spila({ ekki: ['hjarta', 'mergur'] }), tap(['hjarta', 'loft'], 10, 35), 'tapar')
prof('Sleppir lifrinni og merg', spila({ ekki: ['lifur', 'mergur'] }), (s) => s.lok === 'tapadi', 'tapar')
prof('Sleppir lifrinni', spila({ ekki: ['lifur'], bil: 0.55 }), (s) => s.t > 30, 'orkan þrýtur seint eða tíminn versnar')
console.log(`Brekka ${BREKKA}, girðing ${GIRDING}, sprettur ${SPRETTUR}. ${villur} villur`)
process.exit(villur ? 1 : 0)
