import { Suspense, useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir } from '../svid/Agnir'
import { tifa } from '../svid/hradi'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Magaop, Matur, MJO, Nagrannar, Opinn } from './efni'
import { BYLGJUR, bylgjustadur, dypt, HVILD, innan, PORT, SKEIF, utan, type P3, type Stada } from './form'

type Syn = 'fylla' | 'blanda' | 'taema'
type Ref<T> = MutableRefObject<T>
const V = new THREE.Vector3(), W = new THREE.Vector3()
/** Staður í skurðfletinum: x er -1 við stærri bugðuna og 1 við þá minni. fram ýtir honum að áhorfanda. */
const iSkurdi = (s: number, x: number, q: Stada, ut: THREE.Vector3, fram = 0.12) => { innan(s, x > 0 ? Math.PI / 2 : Math.PI * 1.5, Math.abs(x), q, ut); innan(s, 0, fram, q, W); innan(s, 0, 0, q, V); return ut.add(W).sub(V) }
const VEL = new THREE.CatmullRomCurve3([[-1.55, 6.2, -1.9], [-1.5, 4.4, -2.1], [-1.35, 3, -1.8], [-0.95, 2.1, -0.9], [-0.35, 1.75, -0.1]].map((p) => new THREE.Vector3(...(p as P3))), false, 'centripetal')

/* ---------- Fylling ---------- */
const HAMARK = 6, ML = 250
function Fylling({ n, q }: { n: number; q: Ref<Stada> }) {
  const bit = useRef({ n, t: 9 })
  useFrame((_, dt) => { const d = Math.min(dt, 0.05), s = q.current; if (bit.current.n !== n) bit.current = { n, t: n > bit.current.n ? 0 : 9 }; bit.current.t += d; const mark = n && bit.current.t < 1 ? (n - 1) / HAMARK : n / HAMARK; s.fylling += (0.06 + mark * 0.94 - s.fylling) * Math.min(1, d * 2.2); s.bylgja += (0 - s.bylgja) * Math.min(1, d * 3); s.spenna *= 1 - Math.min(1, d * 3); s.port += (0.12 - s.port) * Math.min(1, d * 3) })
  return <><Opinn stada={() => q.current} /><Magaop stada={() => q.current} /><Matur stada={() => q.current} n={Math.min(5, n)} yta={() => 0.4 + q.current.fylling * 2.35} birta={n ? 1 : 0} /><Nagrannar opin />
    <Agnir n={1} litur="#d9a35c" ljos={0.15} r={0.26} f={(_i, _t, o) => { const u = bit.current.t / 1.1; if (u >= 1) return false; VEL.getPointAt(u, o.position); o.scale.set(1, 1.25, 1) }} /></>
}
/* ---------- Blöndun ---------- */
const NB = 84
interface Biti { s: Float32Array; x: Float32Array; sh: Float32Array; xh: Float32Array; st: Float32Array; e: Float32Array }
const heimaS = (_: unknown, i: number) => 0.3 + slembi(i) * 0.55, heimaX = (_: unknown, i: number) => (slembi(i, 1) - 0.5) * 1.6
const nyttSett = (): Biti => ({ s: Float32Array.from({ length: NB }, heimaS), x: Float32Array.from({ length: NB }, heimaX), sh: Float32Array.from({ length: NB }, heimaS), xh: Float32Array.from({ length: NB }, heimaX), st: Float32Array.from({ length: NB }, (_, i) => 0.75 + slembi(i, 2) * 0.5), e: new Float32Array(NB).fill(-1) })
/** Bitar sem bylgjurnar ýta á undan sér og þrýsta svo til baka um miðjuna. */
function Bitar({ q, sett, opnun, onStada }: { q: Ref<Stada>; sett: Biti; opnun: () => number; onStada?: (staerd: number, eftir: number) => void }) {
  const c = useMemo(() => ['#d9b46a', '#a8482f', '#e2c06a', '#7f9f45', '#c98a4a', '#d8683e'].map((x) => new THREE.Color(x)), []), siur = useRef(0), a = useRef(0)
  useFrame((_, dt) => { a.current += dt; if (a.current > 0.4 && onStada) { a.current = 0; let m = 0, k = 0; sett.st.forEach((v, i) => { if (sett.e[i] < 0) { m += v; k++ } }); onStada(k ? m / k : 0, k / NB) } siur.current = Math.max(0, siur.current - dt) })
  return <Agnir n={NB} litur="#fff" r={0.12} f={(i, t, o, dt) => {
    const { s, x, sh, xh, st, e } = sett, S = q.current
    if (e[i] >= 0) { e[i] += dt * 0.085; if (e[i] > 0.97) return false; SKEIF.getPointAt(e[i], o.position); o.position.x += (slembi(i, 5) - 0.5) * 0.3; o.position.y += (slembi(i, 6) - 0.5) * 0.3; o.position.z += 0.12; o.scale.setScalar(0.45 * Math.min(1, (1 - e[i]) * 12)); return }
    const m = mjuk(0.55, 0.25, st[i]); let v = (sh[i] + (0.885 - sh[i]) * m - s[i]) * 0.22 + 0.004 * Math.sin(t * 0.7 + i * 2.1), vx = (xh[i] * (1 - 0.6 * m) - x[i]) * 0.7 + 0.05 * Math.sin(t * 0.5 + i)
    if (S.bylgja > 0.05) for (let b = 0; b < BYLGJUR; b++) {
      const w = bylgjustadur(b, S.fasi), D = dypt(w) * S.bylgja, d = s[i] - w; if (d < -0.09 || d > 0.16) continue
      v += 0.05 * (0.5 + D * 1.7) * Math.exp(-(((d - 0.06) / 0.05) ** 2)) * (0.35 + Math.abs(x[i]))
      const thota = D * Math.exp(-(((d - 0.02) / 0.045) ** 2)); v -= 0.34 * thota * mjuk(0.75, 0.1, Math.abs(x[i])); vx -= x[i] * 2.6 * thota; st[i] = Math.max(0.22, st[i] - dt * 0.4 * thota * (0.6 + slembi(i, 3)))
    }
    x[i] = Math.min(0.86, Math.max(-0.86, x[i] + vx * dt)); s[i] = Math.min(0.888, Math.max(0.2, s[i] + v * dt * 1.6))
    if (s[i] > 0.868 && st[i] < 0.42 && siur.current <= 0 && opnun() > 0.02) { e[i] = 0; siur.current = 0.3 / opnun() }
    iSkurdi(s[i], x[i], S, o.position, 0.1 + 0.4 * slembi(i, 4)); o.rotation.set(i + t * 0.2, i * 2, x[i] * 3); const g = st[i] * 1.2, l = mjuk(0.3, 0.8, st[i]); o.scale.set(g * (1 + 0.5 * l * slembi(i, 8)), g * (1 - 0.4 * l * slembi(i, 9)), g)
  }} lita={(i, k) => { k.copy(c[0]).lerp(c[1 + Math.floor(slembi(i, 7) * 5)], mjuk(0.3, 0.75, sett.st[i])) }}><icosahedronGeometry args={[0.14, 1]} /></Agnir>
}
type Hreyfing = 'hvild' | 'hnodar' | 'hungur'
function Blondun({ h, q, sett, onStada }: { h: Hreyfing; q: Ref<Stada>; sett: Biti; onStada: (s: number, e: number) => void }) {
  const r = useRef<THREE.Group>(null), b = useRef(0)
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), s = q.current, k = Math.min(1, d * 2), hu = h === 'hungur'; b.current += d
    s.fylling += ((hu ? 0.02 : 0.5) - s.fylling) * k; s.bylgja += ((h === 'hvild' ? 0 : 1) - s.bylgja) * k; s.spenna += ((hu ? 0.55 + 0.35 * Math.sin(b.current * 1.3) : 0) - s.spenna) * k
    if (h !== 'hvild') s.fasi += d / (hu ? 7 : 12)
    const u = (((s.fasi * BYLGJUR) % 1) + 1) % 1; s.port += ((hu ? 0.1 : h === 'hnodar' ? 0.3 * mjuk(0.45, 0.75, u) * (1 - mjuk(0.85, 0.97, u)) + 0.08 : 0.2) - s.port) * Math.min(1, d * 6)
    if (r.current) { let bw = 0; for (let i = 0; i < BYLGJUR; i++) { const w = bylgjustadur(i, s.fasi); if (w < 0.8) bw = Math.max(bw, w) } utan(bw, 4.71, s, r.current.position, 0.1) }
  })
  return <><Opinn stada={() => q.current} /><Magaop stada={() => q.current} /><Matur stada={() => q.current} yta={() => 0.8} birta={h === 'hungur' ? 0 : 0.96} plata={false} litur="#a87a44" /><Nagrannar opin />
    {h !== 'hungur' && <Bitar q={q} sett={sett} opnun={() => (h === 'hnodar' ? 0.7 : 0)} onStada={onStada} />}
    {h !== 'hvild' && <group ref={r}><Merki position={[0, 0, 0]} hlid={36} texti={h === 'hungur' ? 'Hungursamdráttur' : 'Vöðvabylgja'} flokkur="lina" /></group>}</>
}
/* ---------- Tæming ---------- */
const MALTID = {
  vatn: { n: 'Vatn', c: '#8fc8ee', syra: 0.25, fita: 0 }, braud: { n: 'Brauð', c: '#e0b866', syra: 0.55, fita: 0.05 },
  kjot: { n: 'Magurt kjöt', c: '#b5503a', syra: 0.85, fita: 0.25 }, feitt: { n: 'Feitur matur', c: '#f2dc7a', syra: 0.6, fita: 1 },
}
type Maltid = keyof typeof MALTID
interface Leikur { v: number; ph: number; fita: number; las: number; lokad: number; t: number; dael: boolean; sjalf: boolean; hafin: boolean }
const NYR = (): Leikur => ({ v: 1, ph: 6.6, fita: 0, las: 0, lokad: 0, t: 0, dael: false, sjalf: false, hafin: false })
function Taeming({ m, l, q }: { m: Maltid; l: Ref<Leikur>; q: Ref<Stada> }) {
  const M = MALTID[m], fl = useRef(new Float32Array(46).fill(-1)), bil = useRef(0), nr = useRef(0), litur = useMemo(() => new THREE.Color(M.c), [m]), sur = useMemo(() => new THREE.Color('#d8f04a'), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05), s = q.current, L = l.current, k = Math.min(1, d * 4), g = L.dael && L.las <= 0 && L.v > 0
    s.fylling += (0.08 + L.v * 0.62 - s.fylling) * k; s.spenna *= 1 - k; s.bylgja += ((g ? 1 : L.las > 0 ? 0.05 : 0.3) - s.bylgja) * k; s.fasi += d * (g ? 0.2 : 0.05); s.port += ((L.las > 0 ? 0 : g ? 0.75 : 0.12) - s.port) * Math.min(1, d * 7)
    bil.current += d; if (g && bil.current > 0.09) { bil.current = 0; fl.current[nr.current++ % 46] = 0 }
  })
  return <><Opinn stada={() => q.current} /><Matur key={m} stada={() => q.current} yta={() => -1.45 + l.current.v * 3.1} birta={1} plata={false} litur={M.c} /><Nagrannar opin />
    <Agnir key={`a${m}`} n={46} litur="#fff" r={0.12} f={(i, _t, o, dt) => { const e = fl.current; if (e[i] < 0) return false; e[i] += dt * 0.16; if (e[i] > 0.97) { e[i] = -1; return false } SKEIF.getPointAt(e[i], o.position); o.position.x += (slembi(i, 1) - 0.5) * 0.36; o.position.y += (slembi(i, 2) - 0.5) * 0.36; o.position.z += 0.16 * slembi(i, 3); o.scale.setScalar(Math.min(1, e[i] * 9 + 0.3, (1 - e[i]) * 12)) }} lita={(_i, c) => { c.copy(litur).lerp(sur, mjuk(5.5, 3.6, l.current.ph)) }} />
    {l.current.las > 0 && <Merki position={utan(PORT, 0.1, HVILD, undefined, 0.2).toArray() as P3} hlid={-40} texti="Portvörðurinn lokast" flokkur="lina fremst" />}</>
}
const Maelir = ({ n, v, max = 1, t, illa }: { n: string; v: number; max?: number; t: string; illa?: boolean }) => <div className={illa ? 'illa' : ''}><span>{n}<b>{t}</b></span><i><em style={{ width: `${Math.min(100, (v / max) * 100)}%`, background: illa ? 'rgba(255,120,90,.6)' : undefined }} /></i></div>
const HORN: Record<Syn, Horn> = { fylla: { fra: [2.2, 2.4, MJO ? 21 : 13.6], a: [0, MJO ? -0.7 : 0.35, 0.2] }, blanda: { fra: [0.8, 0.8, MJO ? 21 : 12.4], a: [-0.6, MJO ? -1.5 : -0.35, 0.2] }, taema: { fra: [-0.6, 0.6, MJO ? 24 : 12.6], a: [-0.9, MJO ? -2.6 : -0.9, 0.2] } }

export default function Hnodari({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['fylla', 'blanda', 'taema'] as const, 'fylla')), q = useRef<Stada>({ ...HVILD, fylling: 0.06 })
  const [n, setN] = useState(0), [vidbragd, setVidbragd] = useState(true), ml = n * ML, thrys = vidbragd ? (ml <= 1000 ? 0.12 + ml / 9000 : ml <= 1250 ? 0.42 : 0.8) : Math.min(1, 0.12 + ml / 1100)
  const [h, setH] = useState<Hreyfing>('hnodar'), [sett, setSett] = useState(nyttSett), [bs, setBs] = useState<[number, number]>([1, 1])
  const l = useRef<Leikur>(NYR()), [, tikk] = useState(0), [m, setM] = useState<Maltid>('vatn'), [met, setMet] = useState<Partial<Record<Maltid, { t: number; lokad: number }>>>({})
  const byrja = (x: Maltid) => { l.current = NYR(); setM(x); tikk((k) => k + 1) }
  useEffect(() => {
    if (syn !== 'taema') return
    return tifa(() => {
      const L = l.current, M = MALTID[m], d = 0.1; if (!L.hafin || L.v <= 0) return
      L.t += d; L.ph = Math.min(6.8, L.ph + 0.055); L.fita = Math.max(0, L.fita - 0.006); if (L.las > 0) L.las -= d
      if (L.sjalf) L.dael = L.ph > 4.7
      if (L.dael && L.las <= 0) { const f = 0.013 * (1 - 0.72 * L.fita); L.v = Math.max(0, L.v - f); L.ph -= f * 21 * M.syra; L.fita = Math.min(1, L.fita + f * 3 * M.fita); if (L.ph < 3.8) { L.las = 3; L.lokad++ } }
      if (L.v <= 0) { L.dael = false; if (!L.sjalf) setMet((x) => { const g = x[m]; return !g || L.t < g.t ? { ...x, [m]: { t: L.t, lokad: L.lokad } } : x }) }
      tikk((k) => k + 1)
    }, 100)
  }, [syn, m])
  const L = l.current, buid = L.v <= 0, ytt = (b: boolean) => () => { if (buid) return; L.hafin = true; L.sjalf = false; L.dael = b; tikk((k) => k + 1) }
  const blad = <><Takkar merki="Hreyfingar magans" kostir={[['fylla', 'Fylla'], ['blanda', 'Hnoða'], ['taema', 'Tæma']]} gildi={syn} velja={setSyn} />
    {syn === 'fylla' ? <>
      {vidbragd && <Mal className="smatt">Maginn gerir þrennt við matinn. Hann tekur við honum, hnoðar hann í mauk og hleypir litlu í einu niður í skeifugörnina. <H b="Gu 765, 766" /></Mal>}
      <h2>{vidbragd ? 'Maginn gefur eftir' : 'Hvað ef maginn slaknaði ekki?'}</h2>
      <Mal>{vidbragd ? 'Þegar matur teygir á veggnum fara boð til heilans og til baka með flökkutauginni. Vöðvarnir slaka þá á og þrýstingurinn helst lágur þar til 0,8 til 1,5 lítrar eru komnir.' : 'Þá heldur veggurinn á móti og þrýstingurinn hækkar strax við fyrstu bitana. Borðaðu og berðu saman. Þessi samanburður er einfaldaður.'} <H b="Gu 766" /></Mal>
      <div className="lifrarmaelar"><Maelir n="Rúmmál" v={ml} max={HAMARK * ML} t={`${ml} ml`} /><Maelir n="Þrýstingur" v={thrys} t={thrys > 0.7 ? 'Hár' : thrys > 0.35 ? 'Hækkar' : 'Lágur'} illa={thrys > 0.7} /></div>
      <div className="takkar"><button type="button" className="adal" disabled={n >= HAMARK} onClick={() => setN(n + 1)}>Borða {ML} ml</button>{n > 0 && <button type="button" onClick={() => setN(0)}>Tæma</button>}<button type="button" aria-pressed={!vidbragd} onClick={() => setVidbragd(!vidbragd)}>{vidbragd ? 'Hvað ef maginn slaknaði ekki?' : 'Láta magann slakna'}</button></div>
      <Mal className="smatt">Maturinn leggst í lög. Sá elsti liggur við vegginn og sá nýjasti næst magaopinu. <H b="Gu 766" /></Mal></>
      : syn === 'blanda' ? <>
        <h2>{h === 'hungur' ? 'Hungursamdrættir' : h === 'hvild' ? 'Maginn hvílist' : 'Fram og til baka'}</h2>
        <Mal>{h === 'hungur' ? <>Þegar maginn hefur verið tómur í nokkrar klukkustundir geta bylgjurnar runnið saman í einn sterkan samdrátt sem varir í 2 til 3 mínútur. Lágur blóðsykur magnar þá. <H b="Gu 766" /></> : h === 'hvild' ? <>Án bylgna liggur maturinn kyrr og blandast varla. <H b="Gu 766" /></> : <>Bylgja leggur af stað um miðjan maga á 15 til 20 sekúndna fresti og styrkist á leiðinni. Mest af matnum spýtist til baka um þrengslin. Aðeins nokkrir millilítrar fara í gegn í hvert sinn. <H b="Gu 766" /></>}</Mal>
        <Takkar merki="Hreyfing" kostir={[['hnodar', 'Hnoðar'], ['hvild', 'Hvílist'], ['hungur', 'Tómur og svangur']]} gildi={h} velja={setH} />
        {h !== 'hungur' && <><div className="lifrarmaelar"><Maelir n="Stærð bita" v={bs[0]} t={bs[0] > 0.75 ? 'Stórir' : bs[0] > 0.45 ? 'Minni' : 'Mauk'} /><Maelir n="Eftir í maga" v={bs[1]} t={`${Math.round(bs[1] * 100)}%`} /></div><div className="takkar"><button type="button" onClick={() => setSett(nyttSett())}>Nýr matur</button></div></>}
        <Mal className="smatt">Hér er allt margfalt hraðara en í raun. Gangráðsfrumur í vöðvanum ráða taktinum, um þrjár bylgjur á mínútu. <H b="Gu 754" /></Mal></>
        : <><h2>{buid ? 'Maginn er tómur' : L.las > 0 ? 'Skeifugörnin stöðvar þig' : 'Þú stýrir tæmingunni'}</h2>
          <div style={{ display: 'grid', gap: 10 }}>
            <Mal>{buid ? <>{L.sjalf ? 'Líkaminn' : 'Þú'} tæmdi{L.sjalf ? '' : 'r'} magann á {L.t.toFixed(0)} sekúndum{L.lokad ? ` og skeifugörnin lokaði ${L.lokad} sinnum` : ' án þess að skeifugörnin lokaði'}. {m === 'feitt' ? 'Fitan losar hormónið CCK sem hægir á dælunni.' : m === 'vatn' ? 'Vatn kemst nær hindrunarlaust í gegn.' : 'Sýran í maukinu ræður hraðanum.'} <H b="Gu 767, 768" /></> : L.las > 0 ? <>Maukið er of súrt. Taugaviðbragð lokar þar til bíkarbónat frá brisinu hefur jafnað sýruna. <H b="Gu 767, 768" /></> : <>Haltu takkanum inni til að dæla. Farðu ekki of hratt, því skeifugörnin lokar þegar sýrustigið fellur niður fyrir um 3,5 til 4. <H b="Gu 767" /></>}</Mal>
            <div className="lifrarmaelar"><Maelir n="Eftir í maga" v={L.v} t={`${Math.round(L.v * 100)}%`} /><Maelir n="pH í skeifugörn" v={L.ph - 2} max={5} t={L.ph.toFixed(1).replace('.', ',')} illa={L.ph < 4.3} /><Maelir n="CCK vegna fitu" v={L.fita} t={L.fita > 0.55 ? 'Mikið' : L.fita > 0.15 ? 'Nokkuð' : 'Lítið'} illa={L.fita > 0.55} /><Maelir n="Tími" v={0} t={`${L.t.toFixed(0)} s`} /></div>
            <div className="takkar">{buid ? <button type="button" className="adal" onClick={() => byrja(m)}>Aftur</button> : <button type="button" className="adal" style={{ touchAction: 'none', userSelect: 'none' }} onPointerDown={ytt(true)} onPointerUp={ytt(false)} onPointerLeave={() => { if (L.dael && !L.sjalf) ytt(false)() }} onPointerCancel={ytt(false)} onContextMenu={(e) => e.preventDefault()} onKeyDown={(e) => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); ytt(true)() } }} onKeyUp={(e) => { if (e.key === ' ' || e.key === 'Enter') ytt(false)() }}>Halda inni til að dæla</button>}{!buid && <button type="button" aria-pressed={L.sjalf} onClick={() => { L.hafin = true; L.sjalf = !L.sjalf; L.dael = false; tikk((k) => k + 1) }}>Láta líkamann ráða</button>}</div>
            <Takkar merki="Máltíð" kostir={(Object.keys(MALTID) as Maltid[]).map((k) => [k, met[k] ? `${MALTID[k].n} ${met[k]!.t.toFixed(0)} s` : MALTID[k].n] as [Maltid, string])} gildi={m} velja={byrja} />
            <Mal className="smatt">Leikurinn er miklu hraðari en raunveruleikinn. Vökvi fer fyrst, svo kolvetni og prótein, en fita situr lengst. <H b="466; Gu 767, 768" /></Mal>
          </div></>}</>
  const setjaStada = useRef((s: number, e: number) => setBs([s, e])).current
  return <Leiksvid {...ramma} lykill={`${syn}${h}${vidbragd}${buid}`} blad={blad}>
    <Strigi horn={HORN[syn]} hlidrun={0.12} lysing="Opinn magi með mat"><Suspense fallback={null}>
      {syn === 'fylla' ? <Fylling n={n} q={q} /> : syn === 'blanda' ? <Blondun h={h} q={q} sett={sett} onStada={setjaStada} /> : <Taeming m={m} l={l} q={q} />}
    </Suspense></Strigi>
  </Leiksvid>
}
