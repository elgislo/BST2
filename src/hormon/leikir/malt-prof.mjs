// Próf á hermuninni: node src/hormon/leikir/malt-prof.mjs
import assert from 'node:assert/strict'
import * as L from './malt-likan.ts'

/** Staðir fyrir ferðatíma leikmannsins, í einingum sem passa við heiminn í MaltForm. */
const STADIR = { g: [0.5, -1.5], gall: [-2.3, 0.1], portur: [-0.75, -1.18] }
const DUOD = [[-0.75, -1.18], [-1.7, -1.1], [-2.0, -2.0], [-1.0, -3.35], [1.2, -3.0], [1.55, -2.2]]
const duod = (s) => { const u = Math.min(0.9999, s) * (DUOD.length - 1), i = Math.floor(u), f = u - i; return [DUOD[i][0] + (DUOD[i + 1][0] - DUOD[i][0]) * f, DUOD[i][1] + (DUOD[i + 1][1] - DUOD[i][1]) * f] }

/** Leikmaður sem hugsar á `seinn` sekúndna fresti, fer með hraða `hradi` og gerir mistök með líkum `mist`. */
function spila({ fra = 1, tegund = 'aefdur', seinn = 0.3, hradi = 9, mist = 0, maxT = 200, bann = [] }) {
  const M = L.nytt(fra), R = L.teningur(fra + 77)
  let pos = [0, 0], mark = null, bid = 0, val = { z: 'bid' }, leid = 0
  const tel = { g: 0, sprey: 0, kreista: 0, portur: 0 }
  while (M.fasi === 'leikur' && M.t < maxT) {
    bid -= 1 / 60
    if (bid <= 0) { bid = seinn; val = ihuga(M, tegund, R, mist); if (bann.includes(val.z)) val = { z: 'bid' }; mark = val.p ?? null }
    let inn = L.ENGIN
    if (mark) {
      const dx = mark[0] - pos[0], dy = mark[1] - pos[1], d = Math.hypot(dx, dy), s = hradi / 60
      if (d > s) { pos = [pos[0] + (dx / d) * s, pos[1] + (dy / d) * s] } else { pos = mark; if (val.z === 'g') { inn = { ...L.ENGIN, gastrin: val.k }; tel.g++ } else if (val.z === 'sprey') { inn = { ...L.ENGIN, sprey: val.s }; tel.sprey++ } else if (val.z === 'gall') { inn = { ...L.ENGIN, kreista: true }; tel.kreista++ } else if (val.z === 'portur') { inn = { ...L.ENGIN, portur: true }; tel.portur++ } }
    }
    if (process.env.DBG && Math.round(M.t * 60) % 120 === 0) console.log(M.t.toFixed(0), 'S', M.S.toFixed(2), 'C', M.C.toFixed(2), 'pH', L.phM(M).toFixed(1), 'gl', M.gl.toFixed(2), 'sec', M.sec.toFixed(2), 'cck', M.cck.toFixed(2), 'gb', M.gb.toFixed(2), 'glob', M.globs.length, 'E', Math.max(...M.E).toFixed(2), 'B', Math.max(...M.B).toFixed(2), 'maxdmg', Math.max(...M.dmg).toFixed(2), val.z)
    if (process.env.DBG2 && Math.round(M.t * 60) % 60 === 0 && M.t > 56) console.log(M.t.toFixed(0), M.globs.map((g) => `${g.agna ? 'd' : 'G'}${(g.s * L.N).toFixed(0)}:E${M.E[Math.min(L.N - 1, Math.floor(g.s * L.N))].toFixed(2)}:pH${L.phD(M, Math.min(L.N - 1, Math.floor(g.s * L.N))).toFixed(1)}:V${M.V[Math.min(L.N - 1, Math.floor(g.s * L.N))].toFixed(2)}`).join(' '), val.z)
    M.inn = inn; L.skref(M, 1 / 60); for (const a of M.atvik) { tel[a.t] = (tel[a.t] || 0) + 1; if (a.t === 'fitaut') tel[a.agna ? 'lekiAgna' : 'lekiStor'] = (tel[a.agna ? 'lekiAgna' : 'lekiStor'] || 0) + 1 } M.atvik.length = 0
  }
  return { M, tel }
}
function ihuga(M, tegund, R, mist) {
  if (tegund === 'tomur') return { z: 'bid' }
  if (tegund === 'blindur') { const z = ['g', 'sprey', 'gall', 'portur'][Math.floor(R() * 4)]; return z === 'g' ? { z, k: Math.floor(R() * 4), p: STADIR.g } : z === 'sprey' ? { z, s: R(), p: duod(R()) } : z === 'gall' ? { z, p: STADIR.gall } : { z, p: STADIR.portur } }
  if (R() < mist) return { z: 'bid' }
  // sýra í skeifugörninni
  let imax = -1, amax = 0
  for (let i = 0; i < 22; i++) if (M.V[i] > 0.004 && L.styrkur(M, i) > 0.45) { imax = i; amax = L.styrkur(M, i); break }
  if (imax >= 0 && amax > 0.45 && M.sec > 0.15) { const s = Math.min(0.95, (imax + 1.5) / L.N); return { z: 'sprey', s, p: duod(s) } }
  const stor = M.globs.filter((g) => !g.agna && g.s > 0.15 && g.s < 0.37).length
  if (stor && M.gb > 0.04 && M.cck > 0.25) return { z: 'gall', p: STADIR.gall }
  const fe = L.fitaIGorn(M)
  if (fe > 0.3 && M.gb < 0.08 && M.V[0] > 0) return { z: 'portur', p: STADIR.portur }
  if ((L.phM(M) > 3.0 && M.S > 0.04) || L.phM(M) > 4.2) if (L.rum(M) > 0.06) { let k = 0; for (let j = 1; j < 4; j++) if (M.g[j] > M.g[k]) k = j; if (M.g[k] > 0.25) return { z: 'g', k, p: STADIR.g } }
  
  return { z: 'bid' }
}
const lysa = (n, r) => { const M = r.M; console.log(n.padEnd(26), (M.orsok ?? '?').padEnd(7), `t ${M.t.toFixed(0).padStart(3)}`, `sár ${M.mesti.toFixed(2)}`, `fita ${M.leki.toFixed(2)}`, `minpH ${M.minPhM.toFixed(1)}`, `stj ${L.stjornur(M)}`, `gb ${M.gb.toFixed(2)}`, JSON.stringify(r.tel)) }
const fleiri = (n, o, krafa, fra = [1, 2, 3, 4, 5, 6, 7, 8]) => { const u = []; for (const f of fra) { const r = spila({ ...o, fra: f }); u.push(r); if (f <= 2) lysa(n, r) } krafa(u) }
const hlutfall = (u, f) => u.filter((r) => f(r.M)).length / u.length

fleiri('Gerir ekkert', { tegund: 'tomur' }, (u) => assert.ok(hlutfall(u, (M) => M.orsok !== 'sigur') === 1))
fleiri('Blindur', { tegund: 'blindur', seinn: 0.5 }, (u) => assert.ok(hlutfall(u, (M) => M.orsok !== 'sigur') >= 0.75, 'blindur vinnur of oft'))
fleiri('Byrjandi', { tegund: 'aefdur', seinn: 1.1, hradi: 5.5, mist: 0.25 }, (u) => console.log('  byrjandi vinnur', hlutfall(u, (M) => M.orsok === 'sigur')))
fleiri('Miðlungs', { tegund: 'aefdur', seinn: 0.6, hradi: 7, mist: 0.1 }, (u) => console.log('  miðlungs vinnur', hlutfall(u, (M) => M.orsok === 'sigur')))
fleiri('Æfður', { tegund: 'aefdur', seinn: 0.3, hradi: 9, mist: 0 }, (u) => console.log('  æfður vinnur', hlutfall(u, (M) => M.orsok === 'sigur'), 'með 3 stjörnur', hlutfall(u, (M) => L.stjornur(M) === 3)))
fleiri('Sprautar aldrei', { bann: ['sprey'] }, (u) => { const n = hlutfall(u, (M) => M.orsok === 'sar'); console.log('  sár hjá þeim sem sprauta aldrei', n); assert.ok(hlutfall(u, (M) => M.orsok === 'sigur') <= 0.25, 'vinnst án sekretíns') })
fleiri('Kreistir aldrei', { bann: ['gall'] }, (u) => assert.ok(hlutfall(u, (M) => M.orsok === 'sigur') === 0, 'vinnst án CCK'))
fleiri('Gefur aldrei gastrín', { bann: ['g'] }, (u) => assert.ok(hlutfall(u, (M) => M.orsok === 'sigur') === 0, 'vinnst án gastríns'))
console.log('í lagi')
