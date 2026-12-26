/** Undirsíðan Viðtakarnir: notandinn kastar þremur boðefnum á líffærin og sér í nærmynd hvort þau setjast og hvað gerist. */
import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Kafa } from '../heilinn/Kafa'
import type { Rammi } from '../lifur/efni'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { liffaeraefni } from './flottaefni'
import { Flottalikami, hvild, LIDFYLKI, type Likamsastand } from './Flottalikami'
import { TOM } from './flottahlaup'
import { mota } from './flottmot'
import { beita, type Org } from './dulherma'
import { Dultaugar, Fest, Liffaerin } from './DulLiffaeri'
import { ROLEGT } from './DulReipi'
import { iTexta, Simaspjald } from './DulSpjald'
import { EIND, Linsa, SAMEIND } from './DulLinsa'
import { BOD, BODROD, kasta, leita, nyttVidt, SEST, STADIR, STADROD, svarar, SVOR, VIDROD, VIDTAKAR, type Bod, type Kast, type Stadur, type Vid, type Vidt } from './dulvidt'

type Skjar = Partial<Record<Stadur, [number, number]>>
const ORGAR: Org[] = ['auga', 'hjarta', 'berkjur', 'lifur', 'magi', 'bladra', 'sviti', 'merg']
const VEL: Horn = { fra: [1.2, 3.8, 20.6], a: [0, 3.1, 0] }, VEL_S: Horn = { fra: [1, 3.9, 18.4], a: [0, 3.35, 0] }, v3 = new THREE.Vector3()
const HL: Record<Stadur, number> = { auga: 70, hnod: 96, sviti: -40, berkjur: -90, hjarta: 96, vodvi: 40, lifur: -90, merg: -104, magi: 90, aedar: 110, taugaendi: -100, fita: -60, bladra: 90 }

/** Fituvefurinn á síðunum. Hann hitnar þegar β3 svarar. */
function Fita({ f }: { f: () => number }) {
  const D = useMemo(() => { const b = (h: number, y: number, r: number) => ({ a: [h * 1.16, y, 0.12] as [number, number, number], b: [h * 1.02, y - 0.12, 0.48] as [number, number, number], r, s: r * 0.85, lidur: 1, litur: '#f3cf62', m: 0.2 }); return { g: [1, -1].map((h) => mota([b(h, 1.28, 0.22), b(h, 0.95, 0.28), b(h, 0.6, 0.31), b(h, 0.28, 0.24)], h > 0 ? [0.6, -0.2, -0.4] : [-1.7, -0.2, -0.4], h > 0 ? [1.7, 1.7, 1] : [-0.6, 1.7, 1], 0.06)), m: liffaeraefni({ a: '#f3cf62', b: '#c98f2e', tid: 6, hryf: 0.012, blodrur: 0.9, btid: 11 }) } }, [])
  useEffect(() => () => { D.g.forEach((g) => g.dispose()); D.m.dispose() }, [D])
  useFrame(() => { D.m.userData.f.uB.value = 0.06 + 1.3 * f(); D.m.userData.f.uV.value = 0.03 * f(); (D.m.userData.f.uBc.value as THREE.Color).set('#ff8a2a') })
  return <Fest l={1}>{D.g.map((g, i) => <mesh key={i} geometry={g} material={D.m} renderOrder={1} raycast={() => null} />)}</Fest>
}
function Sena({ Q, skjar, onStadur, lysa, mark }: { Q: RefObject<Vidt>; skjar: RefObject<Skjar>; onStadur: (s: Stadur) => void; lysa: Vid | null; mark: Stadur | null }) {
  const { camera, size } = useThree(), L = useRef<Likamsastand>({ ...hvild(TOM()), skor: [false, false] }), tt = useRef(0), adr = useRef(0), S = (s: Stadur) => svarar(Q.current, s)
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), l = L.current, s = l.stada, k = Q.current.nu; tt.current += dt; if (k) k.t += dt
    beita(Object.fromEntries(ORGAR.map((o) => [o, S(o as Stadur)])), l); l.kvidblod = Math.min(l.kvidblod, 0.7 - 0.66 * S('aedar')); const m = S('merg'); adr.current = (adr.current + dt * 0.4) % 1; l.ferd = m > 0.05 ? [0, 0.33, 0.66].map((u) => ({ u: ((adr.current + u) % 1) * 1.3, m: 0.75 * m })) : []; l.taug = { mergur: m }
    const an = Math.sin(tt.current * 1.5), kv = S('vodvi'); s.brj[0] = 1.1 * an; for (const h of [0, 1] as const) { s.a[h].z = 9; s.a[h].x = 1.5 * an; s.a[h].oln = 10 } s.a[0].oln += 88 * kv * (ROLEGT ? 1 : 0.86 + 0.14 * Math.sin(tt.current * 26)); s.a[0].z += 16 * kv; l.vodvablod = 0.3
    const F = LIDFYLKI.F; if (F) for (const x of STADROD) { v3.set(...STADIR[x].o).applyMatrix4(F[STADIR[x].l]).project(camera); skjar.current[x] = [((v3.x + 1) / 2) * size.width, ((1 - v3.y) / 2) * size.height] }
  }, -1)
  return <>
    <Flottalikami f={() => L.current} />
    <Liffaerin f={(o) => (ORGAR.includes(o) ? S(o as Stadur) : 0)} valid={lysa ? null : mark === 'bladra' || mark === 'merg' ? mark : null} /><Fita f={() => S('fita')} />
    <Dultaugar f={(o) => ({ drif: Math.max(0.75 * S('hnod'), o === 'magi' ? 0.42 - 0.4 * S('taugaendi') : 0), sef: 0.75 * S('hnod') })} />
    <Agnir n={20} litur="#ff9a4a" ljos={1} gegn={0.8} r={0.05} f={(i, t, o) => { const F = LIDFYLKI.F, x = S('fita'); if (!F || slembi(i, 1) > x) return false; const u = (slembi(i, 2) + t * 0.6) % 1, h = i % 2 ? 1 : -1; o.position.set(h * (1.3 + 0.7 * u), 0.4 + 0.9 * slembi(i, 3) + 0.9 * u, 0.5).applyMatrix4(F[1]); o.position.x += 0.08 * Math.sin(u * 14 + i); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 3)) }} />
    {STADROD.map((s) => <SMerki key={s} s={s} flokkur={`${lysa ? (STADIR[s].v.includes(lysa) ? 'dl-lysir' : 'daufur') : mark === s ? 'dl-lysir' : ''}`} onSmell={() => onStadur(s)} />)}
  </>
}
function SMerki({ s, flokkur, onSmell }: { s: Stadur; flokkur: string; onSmell: () => void }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => { const F = LIDFYLKI.F; if (g.current && F) g.current.position.set(...STADIR[s].o).applyMatrix4(F[STADIR[s].l]) })
  return <group ref={g}><Merki position={[0, 0, 0]} texti={STADIR[s].n} hlid={HL[s]} flokkur={`lina dl-org ${flokkur}`} onSmell={onSmell} /></group>
}
/** Boðefnið teiknað úr sömu hnitum og líkanið. */
function Mynd({ b }: { b: Bod }) {
  const { a, t, m } = SAMEIND[b]
  return <svg viewBox="-5.200 -3.600 10.400 7.200" aria-hidden="true">{t.map(([i, j], k) => <line key={k} x1={a[i][0][0] - m} y1={-a[i][0][1]} x2={a[j][0][0] - m} y2={-a[j][0][1]} stroke={BOD[b].litur} strokeWidth=".5" />)}{a.map(([p, e], i) => <circle key={i} cx={p[0] - m} cy={-p[1]} r={e === 'C' ? 0.55 : 0.74} fill={EIND[e]} />)}</svg>
}

const SPURT: [string, ReactNode][] = [
  ['Hvaðan kemur hvert boðefni?', <>Noradrenalín kemur úr eftirhnoðafrumum drifsins, nema þeim sem fara í flesta svitakirtla. Adrenalín kemur aðallega úr nýrnahettumergnum og berst með blóðinu á sömu viðtaka. Seftaugakerfið notar asetýlkólín alls staðar. Drifið notar það líka í hnoðunum, við nýrnahettumerginn og í flesta svitakirtla. <H b="Gu 731, 736; GG 181" /></>],
  ['Hver er munurinn á adrenalíni og noradrenalíni?', <>Einn metýlhópur, guli hnötturinn á endanum. Adrenalín örvar α- og β-viðtaka nokkurn veginn jafnt. Noradrenalín örvar aðallega α-viðtaka og β-viðtaka minna. Munurinn er mestur á β2. Á β1 í hjartanu eru þau álíka sterk. <H b="Gu 732, 733; GG 201" /></>],
  ['Af hverju heita þeir múskarín og nikótín?', <>Eftir efnum sem velja á milli þeirra. Múskarín er eitur úr sveppum og virkar bara á aðra gerðina, nikótín bara á hina. Asetýlkólín virkar á báðar. <H b="Gu 733" /></>],
  ['Er α alltaf örvandi og β hemjandi?', <>Nei. Hvort tveggja er til í báðum hópum. β1 herðir á hjartanu en β2 slakar á berkjunum. Það fer eftir viðtakanum og frumunni sem hann situr í. <H b="Gu 733" /></>],
  ['Hverju er sleppt hér?', <>Aðeins helstu viðtakarnir á hverjum stað eru sýndir og flest líffæri hafa fleiri gerðir. Viðtakarnir og himnan eru einfölduð líkön. Þótt boðefni hrökkvi af hér getur það haft áhrif um viðtaka sem eru ekki sýndir. <H b="GG 178, 179, 180" /></>],
]

export function DulVidtakar({ ramma, undir }: { ramma: Rammi; undir: ReactNode }) {
  const Q = useRef<Vidt>(null as unknown as Vidt); Q.current ??= nyttVidt(); const skjar = useRef<Skjar>({}), ny = useNytt()
  const [bod, setBod] = useState<Bod>('NA'), [kast, setKast] = useState<Kast | null>(null), [svarad, setSvarad] = useState(false), [vid, setVid] = useState<Vid | null>(null), [mark, setMark] = useState<Stadur | null>(null), [meira, setMeira] = useState(false), [vegur, setVegur] = useState(-1)
  const takkar = useRef<Partial<Record<Bod, HTMLButtonElement | null>>>({}), dregid = useRef<HTMLDivElement>(null), [dreg, setDreg] = useState<Bod | null>(null)
  const henda = useCallback((b: Bod, s: Stadur, fra?: [number, number]) => {
    const til = skjar.current[s], r = takkar.current[b]?.getBoundingClientRect(), a = fra ?? (r ? [r.left + r.width / 2, r.top + r.height / 2] as [number, number] : null)
    if (til && a && !ROLEGT) { const e = document.createElement('i'); e.className = 'dl-flug'; e.style.background = BOD[b].litur; document.querySelector('.dulid')?.append(e); e.animate([{ transform: `translate(${a[0]}px,${a[1]}px) scale(1.6)` }, { transform: `translate(${(a[0] + til[0]) / 2}px,${Math.min(a[1], til[1]) - 40 + Math.abs(a[1] - til[1]) * 0.3}px) scale(1.3)`, offset: 0.5 }, { transform: `translate(${til[0]}px,${til[1]}px) scale(.5)`, opacity: 0.6 }], { duration: 400, easing: 'ease-in' }).finished.finally(() => e.remove()) }
    setKast({ ...kasta(Q.current, b, s) }); setSvarad(false); setVid(null); setMark(s); setMeira(false)
  }, [])
  // Skýringin birtist þegar boðefnið er sest eða hefur hrokkið af.
  useEffect(() => { if (!kast) return; let id = 0; const f = () => { if ((Q.current.nu?.t ?? 9) >= SEST) setSvarad(true); else id = requestAnimationFrame(f) }; f(); return () => cancelAnimationFrame(id) }, [kast])
  const naestur = (x: number, y: number, r0: number): Stadur | null => { let r = r0, o: Stadur | null = null; for (const s of STADROD) { const p = skjar.current[s]; if (p) { const d = Math.hypot(p[0] - x, p[1] - y); if (d < r) { r = d; o = s } } } return o }
  // Staðurinn sem kastið stefnir á: sem næst stefnunni og í þeirri fjarlægð sem hraðinn dugar til.
  const iStefnu = (x: number, y: number, vx: number, vy: number): Stadur | null => { const v = Math.hypot(vx, vy); if (v < 0.35) return null; let r = 150, o: Stadur | null = null; for (const s of STADROD) { const p = skjar.current[s]; if (!p) continue; const a = p[0] - x, c = p[1] - y, fram = (a * vx + c * vy) / v, hlid = Math.abs(a * vy - c * vx) / v, d = hlid + Math.abs(fram - v * 170) * 0.25; if (fram > 0 && hlid < 90 && d < r) { r = d; o = s } } return o }
  const byrja = (b: Bod, e: React.PointerEvent) => {
    if (e.button) return; setBod(b); const x0 = e.clientX, y0 = e.clientY, S: [number, number, number][] = [[x0, y0, e.timeStamp]], id = e.pointerId; let a = false
    const f = (q: PointerEvent) => { if (q.pointerId !== id) return; if (!a && Math.hypot(q.clientX - x0, q.clientY - y0) > 8) { a = true; setDreg(b) } S.push([q.clientX, q.clientY, q.timeStamp]); if (S.length > 6) S.shift(); if (a) { q.preventDefault(); setMark(naestur(q.clientX, q.clientY, 64)); if (dregid.current) dregid.current.style.transform = `translate(${q.clientX}px,${q.clientY}px)` } }
    const u = (q: PointerEvent) => {
      if (q.pointerId !== id) return; removeEventListener('pointermove', f); removeEventListener('pointerup', u); removeEventListener('pointercancel', u); setDreg(null); if (!a || q.type === 'pointercancel') { if (a) setMark(null); return }
      // Sleppt á ferð: boðefnið flýgur áfram í sömu átt.
      const [x, y] = [q.clientX, q.clientY], p = S[0], dt = Math.max(16, q.timeStamp - p[2]), vx = (x - p[0]) / dt, vy = (y - p[1]) / dt, s = naestur(x, y, 64) ?? iStefnu(x, y, vx, vy); if (s) henda(b, s, [x, y]); else setMark(null)
    }
    addEventListener('pointermove', f, { passive: false }); addEventListener('pointerup', u); addEventListener('pointercancel', u)
  }
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (iTexta(e)) return; const i = +e.key - 1, h = e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : e.key === 'ArrowUp' || e.key === 'ArrowLeft' ? -1 : 0
      if (BODROD[i]) setBod(BODROD[i]); else if (h) { e.preventDefault(); const n = (vegur + h + STADROD.length) % STADROD.length; setVegur(n); setMark(STADROD[n]); setVid(null) } else if ((e.key === 'Enter' || e.key === ' ') && vegur >= 0 && !(e.target instanceof HTMLElement && e.target.closest('button, a'))) { e.preventDefault(); henda(bod, STADROD[vegur]) }
    }
    addEventListener('keydown', k); return () => removeEventListener('keydown', k)
  }, [vegur, bod, henda])
  // Beinn smellur á líffærið sjálft, ekki bara á nafnið.
  useEffect(() => { const s = document.querySelector<HTMLElement>('.dulid .svidsmynd'); if (!s) return; let x = 0, y = 0; const n = (e: PointerEvent) => { x = e.clientX; y = e.clientY }, u = (e: MouseEvent) => { if ((e.target as HTMLElement).closest('.merki') || Math.hypot(e.clientX - x, e.clientY - y) > 7) return; const o = naestur(e.clientX, e.clientY, 34); if (o) henda(bod, o) }; s.addEventListener('pointerdown', n, true); s.addEventListener('click', u); return () => { s.removeEventListener('pointerdown', n, true); s.removeEventListener('click', u) } }, [bod, henda])
  const q = Q.current, sv = kast?.v && SVOR[`${kast.s}:${kast.v}`], stadur = (vid && STADROD.find((s) => STADIR[s].v[0] === vid)) ?? kast?.s ?? 'berkjur', allir = q.fundnir.length === VIDROD.length, X = vid && VIDTAKAR[vid], tv = svarad && kast && q.thversogn === kast.b ? q.svor[kast.b] : null
  const eda = (V: Vid[]) => V.map((v) => VIDTAKAR[v].ef).join(' eða ')
  const texti = X ? <><h2>{X.n}{vid === 'm' || vid === 'n' ? '' : '-viðtaki'}</h2><Mal>{X.t} <H b={X.b} /></Mal><p className="dl-rad">Boðefni: {X.bod.toLowerCase()} · {((k) => k === 1 ? '1 staður lýsir' : `${k} staðir lýsa`)(STADROD.filter((s) => STADIR[s].v.includes(vid!)).length)}</p></>
    : !kast ? <><h2>Viðtakinn ræður</h2><Mal>Boðefnið segir líffærinu ekki hvað það á að gera. Það gerir viðtakinn. Kastaðu boðefni á líffæri og sjáðu hvort það passar. <H b="Gu 733" /></Mal></>
    : <><p className="talning">{BOD[kast.b].n} → {STADIR[kast.s].n}</p>{!svarad ? <h2>Passar það?</h2> : !sv ? <><h2>Hrekkur af</h2><Mal>{BOD[kast.b].n} passar ekki í {eda(STADIR[kast.s].v)}, svo viðtakinn svarar ekki. <H b="Gu 733" /></Mal></>
      : kast.u === 'laust' ? <><h2>Tollir illa</h2><Mal>Noradrenalín örvar {VIDTAKAR[kast.v!].ef} lítið. Adrenalín gerir það mun betur. <H b="RD 199; GG 201" /></Mal></>
      : <><h2>{sv.h}</h2><Mal>{sv.t} <H b={sv.b} /></Mal></>}
      {tv?.p && tv.m && <div className="dl-thver"><b>Sama boðefni, gagnstætt svar</b><span><em>Örvar</em>{svarH(kast.b, tv.p)}</span><span><em>Hemur</em>{svarH(kast.b, tv.m)}</span></div>}</>
  const flogur = <div className="dl-flogur" role="group" aria-label="Viðtakarnir sjö">{VIDROD.map((v) => <button key={v} type="button" aria-pressed={vid === v} className={q.fundnir.includes(v) && (svarad || kast?.v !== v) ? 'fundinn' : ''} style={{ '--c': VIDTAKAR[v].litur } as CSSProperties} onClick={() => { Q.current.nu = null; setVid(vid === v ? null : v); setMark(null) }}>{VIDTAKAR[v].n}</button>)}</div>
  const lok = <>{flogur}<p className="dl-rad">{allir && svarad ? 'Þú hefur fundið alla sjö viðtakana.' : `Fundnir viðtakar: ${q.fundnir.length - (!svarad && kast?.v && kast.u === 'vel' ? 1 : 0)} af 7`}</p></>
  const blad = <div className="dl-blad"><Linsa q={Q} s={stadur} />{texti}{lok}
    {ny && !meira ? <button type="button" className="dl-meira" onClick={() => setMeira(true)}>Meira um viðtakana</button> : <><Kafa sp={SPURT} /><div className="takkar dl-tenglar"><button type="button" onClick={() => stokkva('/heili/drif')}>Drif: Flóttinn</button><button type="button" onClick={() => stokkva('/heili/sef')}>Sef</button></div></>}</div>
  const bakki = <div className="dl-bakki" role="group" aria-label="Boðefnin">{BODROD.map((b, i) => <button key={b} type="button" ref={(e) => { takkar.current[b] = e }} aria-pressed={bod === b} className={dreg === b ? 'burt' : ''} style={{ '--c': BOD[b].litur } as CSSProperties} onPointerDown={(e) => byrja(b, e)} onClick={() => setBod(b)}><Mynd b={b} /><b>{BOD[b].n}</b><small>{BOD[b].s}</small><kbd>{i + 1}</kbd></button>)}</div>
  return <><Leiksvid {...ramma} stadur="Viðtakarnir" lykill="vidtakar" blad={<>{undir}{blad}</>} simablad={<Simaspjald>{blad}</Simaspjald>} nidri={<>{bakki}{ny && <div className="dl-undir">{undir}</div>}</>}>
    <Strigi horn={ny ? VEL_S : VEL} hlidrun={0.12} ljomi={0.34} bakgrunnur="#150c1c" min={6} max={34} maela={false} lysing="Líkami með sýnilegum líffærum sem taka við boðefnum.">
      <Suspense fallback={null}><Sena Q={Q} skjar={skjar} lysa={vid} mark={mark} onStadur={(s) => henda(bod, s)} /></Suspense></Strigi>
  </Leiksvid>{dreg && <div className="dl-dreg" ref={dregid} aria-hidden="true"><Mynd b={dreg} /></div>}</>
}
/** Svarið í samanburðinum. */
const svarH = (b: Bod, s: Stadur) => { const { v } = leita(b, s); return v ? SVOR[`${s}:${v}`]!.h : '' }
