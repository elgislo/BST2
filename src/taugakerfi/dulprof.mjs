// Prófar hermunina í Dul: node src/taugakerfi/dulprof.mjs
import { beita, EINHLIDA, jafnvaegi, nyr, nyttTog, ORG, rettTog, skref, skrefTog, styrkur, svar } from './dulherma.ts'
import { BODROD, kasta, leita, LENGD, nyttVidt, PASSAR, SEST, STADIR, STADROD, svarar, SVOR, VIDROD, VIDTAKAR } from './dulvidt.ts'
let villur = 0
const prof = (h, ok, x = '') => { if (!ok) villur++; console.log(`${ok ? 'OK   ' : 'VILLA'} ${h.padEnd(46)} ${x}`) }
const DT = 1 / 60
// ---- Reipið
const lata = (s, n = 6) => { for (let t = 0; t < n; t += DT) skrefTog(s, DT); return s }
const T = (o) => Object.assign(nyttTog(), o)
prof('Bæði toga: hnúturinn í miðju', Math.abs(lata(T({ x: 1 })).x) < 0.02)
prof('Klippt á sef: drif vinnur', lata(T({ klippt: { drif: false, sef: true } })).x > 0.7)
prof('Klippt á drif: sef vinnur', lata(T({ klippt: { drif: true, sef: false } })).x < -0.7)
prof('Bara drif: ekkert tog til sef', lata(T({ einhlida: true, haldid: true, mark: -1 })).x > -0.12)
prof('Tónn: bæði senda alltaf svolítið', [-1, -0.5, 0, 0.5, 1].every((x) => { const k = styrkur(T({ x })); return k.drif > 0 && k.sef > 0 }))
prof('Klippt og einhliða: minna en venjulega', jafnvaegi(T({ einhlida: true, klippt: { drif: true, sef: false } })) < 0)
{ const k = (o, drif, sef, x) => { const s = T({ klippt: { drif, sef } }); if (x !== undefined) Object.assign(s, { haldid: true, mark: x }); return svar(o, lata(s)) }
  prof('Klippt á drif: munnvatn breytist lítið, hjartað mikið', Math.abs(k('munnvatn', true, false)) < 0.15 && k('hjarta', true, false) < -0.7)
  prof('Klippt á sef: munnurinn þornar, lifrin breytist lítið', k('munnvatn', false, true) > 0.7 && Math.abs(k('lifur', false, true)) < 0.15)
  prof('Klippt en togað til fulls: full áhrif', k('munnvatn', true, false, -1) < -0.95) }
const L = (o, x) => { const l = {}; beita({ [o]: x }, l); return l }
prof('Líffærin breytast í gagnstæðar áttir', ORG.filter((o) => ['auga', 'hjarta', 'berkjur', 'magi'].includes(o)).every((o) => { const [a, b, c] = [-1, 0, 1].map((x) => JSON.stringify(L(o, x))); return a !== b && b !== c && a !== c }) && EINHLIDA.length === 2)
// ---- Leikurinn. Spilari sér þrýstinginn með töf og færir hnútinn með takmörkuðum hraða.
function spila({ tof = 0.35, naem = 1, hradi = 4, sudar = 0, veit = 0, fra = 7, dagur = 1, fast = null, slemb = 0 } = {}) {
  const s = nyr(dagur, fra); let f = fra * 77 + 1; const r = () => { f = (f * 16807) % 2147483647; return f / 2147483647 }; const S = []; let m = 0, naest = 0, sm = 0
  while (!s.lok && s.t < 120) {
    S.push([s.p, rettTog(s)]); const [p] = S[Math.max(0, S.length - 1 - Math.round(tof / DT))], [, re] = S[Math.max(0, S.length - 1 - Math.round(tof / DT))]
    if (fast !== null) { s.haldid = true; s.mark = fast }
    else if (slemb) { if (s.t > naest) { naest = s.t + slemb * (0.5 + r()); sm = r() * 2 - 1 } s.haldid = true; s.mark = sm }
    else {
      // Óvön hönd: færir hnútinn á móti því sem hún sá síðast. Sá sem þekkir stellingarnar togar strax á réttan stað.
      if (s.t > naest) { naest = s.t + 0.3; sm = (r() - 0.5) * 2 * sudar }
      const ov = m + Math.max(-1, Math.min(1, -p * naem + sm)) * hradi * DT, ve = m + Math.max(-hradi * DT, Math.min(hradi * DT, re + sm * 0.5 - p * 0.3 - m)); m = Math.max(-1, Math.min(1, veit * ve + (1 - veit) * ov)); s.haldid = true; s.mark = m
    }
    skref(s, DT)
  }
  return s
}
const hlutfall = (o, n = 200) => { let v = 0, t = 0; for (let i = 1; i <= n; i++) { const s = spila({ ...o, fra: i * 13 + 5 }); v += s.lok === 'vann' ? 1 : 0; t += s.t } return [v / n, t / n] }
const syna = ([v, t]) => `vinnur ${(v * 100).toFixed(0)}%, ${t.toFixed(0)} s`
for (const u of [-1, -0.6, -0.3, 0, 0.2, 0.35, 0.5, 0.65, 0.8, 1]) { const x = hlutfall({ fast: u }, 40); prof(`Blindur, heldur í ${u}`, x[0] === 0, syna(x)) }
{ const s = nyr(); while (!s.lok) skref(s, DT); prof('Snertir ekkert', s.lok === 'tapadi' && s.hlid === 'lagt' && s.orsok === 'upp', `${s.t.toFixed(1)} s ${s.orsok}`) }
for (const b of [0.4, 0.9, 2]) { const x = hlutfall({ slemb: b }); prof(`Togar út í bláinn á ${b} s fresti`, x[0] < 0.04, syna(x)) }
const N = [['Fyrsta tilraun, sein viðbrögð', { tof: 0.38, naem: 1, hradi: 2, sudar: 0.45, veit: 0.18 }, 0.1, 0.7], ['Önnur tilraun, kann á reipið', { tof: 0.34, naem: 1, hradi: 2, sudar: 0.38, veit: 0.26 }, 0.55, 1], ['Þjálfuð hönd', { tof: 0.28, naem: 1.2, hradi: 3.5, sudar: 0.15, veit: 0.5 }, 0.95, 1]]
for (const [h, o, a, b] of N) { const x = hlutfall(o); prof(h, x[0] >= a && x[0] <= b, syna(x)) }
{ const a = hlutfall({ ...N[1][1], dagur: 1 })[0], b = hlutfall({ ...N[1][1], dagur: 4 })[0]; prof('Erfiðara eftir því sem dagarnir líða', b < a, `${a.toFixed(2)} > ${b.toFixed(2)}`) }
{ const o = {}; for (let i = 1; i < 400; i++) { const s = spila({ ...N[0][1], fra: i }); if (s.orsok) o[s.orsok] = (o[s.orsok] ?? 0) + 1 } for (const x of [-1, 0, 0.5, 1]) { const s = spila({ fast: x }); o[s.orsok] = (o[s.orsok] ?? 0) + 1 } prof('Fleiri en ein skýring á tapi', Object.keys(o).length >= 3, JSON.stringify(o)) }
{ const s = spila({ tof: 0.1, naem: 1, veit: 0.8, hradi: 6 }); prof('Lengd leiksins', s.lok === 'vann' && s.t > 38 && s.t < 60, `${s.t.toFixed(0)} s, ${s.rod.length} atburðir, grænt ${(100 * s.graent / s.t).toFixed(0)}%`) }
if (process.argv.includes('--leit')) for (const h of [0.9,1.3,1.8,2.4]) for (const v of [0,0.1,0.2,0.35]) for (const tof of [0.3,0.42]) console.log(h, v, tof, syna(hlutfall({ tof, naem: 1, hradi: h, sudar: 0.4, veit: v }, 80)))
// ---- Viðtakarnir
{ const q = nyttVidt(); for (const b of BODROD) for (const s of STADROD) kasta(q, b, s); prof('Allir sjö viðtakarnir finnast', q.fundnir.length === 7 && VIDROD.every((v) => VIDTAKAR[v].t && VIDTAKAR[v].b), q.fundnir.join(' ')) }
prof('Hver viðtaki hefur stað og svar', VIDROD.every((v) => STADROD.some((s) => STADIR[s].v.includes(v))) && STADROD.every((s) => STADIR[s].v.every((v) => SVOR[`${s}:${v}`]?.b)))
prof('Ekkert svar án viðtaka á staðnum', Object.keys(SVOR).every((k) => { const [s, v] = k.split(':'); return STADIR[s].v.includes(v) }))
prof('Boðefni sest aldrei þar sem það passar ekki', BODROD.every((b) => STADROD.every((s) => { const { v, u } = leita(b, s); return v ? !!PASSAR[v][b] : u === 'hrekkur' && STADIR[s].v.every((x) => !PASSAR[x][b]) })))
prof('Sum köst hrökkva af', BODROD.every((b) => STADROD.some((s) => leita(b, s).u === 'hrekkur')))
for (const b of ['A', 'ACh', 'NA']) { const q = nyttVidt(); let h = null; for (const s of ['aedar', 'berkjur', 'hjarta', 'magi']) { kasta(q, b, s); if (q.thversogn) h = [...(h ?? []), s] } prof(`${b}: sama boðefni, gagnstætt svar`, h?.length === 1, JSON.stringify(q.svor[b])) }
{ const q = nyttVidt(); kasta(q, 'A', 'berkjur'); const a = svarar(q, 'berkjur'); q.nu.t = SEST + 1; const x = svarar(q, 'berkjur'), y = svarar(q, 'hjarta'); q.nu.t = LENGD + 1; prof('Svarið kemur þegar boðefnið er sest og fjarar út', a === 0 && x === 1 && y === 0 && svarar(q, 'berkjur') === 0) }
{ const q = nyttVidt(); kasta(q, 'NA', 'berkjur'); q.nu.t = SEST + 1; prof('Noradrenalín örvar β2 lítið og telst ekki fundið', q.nu.u === 'laust' && svarar(q, 'berkjur') < 0.5 && !q.fundnir.length) }
console.log(`${villur} villur`); process.exit(villur ? 1 : 0)
