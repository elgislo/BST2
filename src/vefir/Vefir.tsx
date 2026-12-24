import { Suspense, useEffect, useMemo, useState, type ReactNode } from 'react'
import { H } from '../components/Smatt'
import { Leiksvid, Strigi, type Horn } from '../svid/Leiksvid'
import { useNafnaleikur } from '../svid/Nafnaleikur'
import { Prof } from '../svid/Prof'
import { HIMNUR, HLUTAR_LAUS, LIFF, SPURN, STOD, SYNI, THEKJUR, val, VEFNOFN, VERKEFNI, VODVAR, type Lagfj, type Liffaeri, type Logun, type Vefur } from './gogn'
import { Himna, Rontgen } from './Himnur'
import { KubbSena, MERKI, TOGANLEGT, type Kubbur } from './Kubbar'
import { blanda, GERDIR, Thekja } from './Thekja'

type Ham = 'thekja' | 'stod' | 'vodvi' | 'himnur' | 'rontgen' | 'greina' | 'prof'
const HORN: Record<string, Horn> = {
  thekja: { fra: [2.6, 3.1, 12.4], a: [-0.5, 0.15, -0.6] }, kubb: { fra: [2.9, 2.3, 12.4], a: [-0.5, -0.15, -0.6] }, breitt: { fra: [3, 2.4, 15], a: [-0.5, -0.2, -0.6] }, bein: { fra: [9.6, 3.4, 8], a: [-0.5, -0.1, -1.5] },
  h0: { fra: [2.6, 3.1, 13], a: [-0.5, 0.2, -0.6] }, h1: { fra: [2.4, 1.6, 13.4], a: [-0.5, -0.2, -0.6] }, h2: { fra: [2.6, 2, 14], a: [-0.5, 0, 0] }, h3: { fra: [1.2, 0.6, 12.6], a: [-0.3, -0.25, 0] },
  barki: { fra: [0.4, 1, 11.4], a: [-0.4, -0.2, 0] }, magi: { fra: [5.2, 4.6, 10], a: [-0.3, -0.2, -0.8] }, hjarta: { fra: [0.6, 0.9, 11], a: [-0.4, -0.2, 0] }, hud: { fra: [3, 1.6, 13], a: [-0.4, -0.2, -0.6] },
}
/** Í síma er sýnið í miðju og aðeins fjær. */
if (innerWidth < 760) for (const k in HORN) { const { fra, a } = HORN[k]; HORN[k] = { a: [0.1, a[1] - 0.2, a[2]], fra: [fra[0] * 1.1 + 0.6, fra[1] * 1.1 - 0.2, fra[2] * 1.12] } }
const LOG: [Logun, string][] = [['flogu', 'Flögulaga'], ['ten', 'Teningslaga'], ['stu', 'Stuðlalaga'], ['breyti', 'Breytileg']], FJ: [Lagfj, string][] = [['einf', 'Einföld'], ['marg', 'Marglaga'], ['falsk', 'Fölsk marglaga']]
const stokka = <T,>(a: T[]) => a.map((x) => [Math.random(), x] as const).sort((p, q) => p[0] - q[0]).map((x) => x[1])

/** Greiningarleikur: sýnið birtist nafnlaust og tíminn telur niður. */
function useGreining() {
  const [rod, setRod] = useState<number[]>([]), [n, setN] = useState(0), [svar, setSvar] = useState<string | null>(null), [stig, setStig] = useState(0), [timi, setTimi] = useState(20), [visb, setVisb] = useState(false), [klukka, setKlukka] = useState(true)
  const s = SYNI[rod[n]], kostir = useMemo(() => (s ? stokka([s.n, ...stokka(SYNI.filter((x) => x.n !== s.n && x.k[0] === s.k[0])).slice(0, 3).map((x) => x.n)]) : []), [s])
  useEffect(() => { if (!s || svar || !klukka) return; const id = setInterval(() => setTimi((t) => { if (t <= 1) { setSvar('-'); return 0 } return t - 1 }), 1000); return () => clearInterval(id) }, [s, svar, klukka])
  const byrja = () => { setRod(stokka(SYNI.map((_, i) => i)).slice(0, 10)); setN(0); setSvar(null); setStig(0); setTimi(20); setVisb(false) }
  const blad: ReactNode = !rod.length ? <><h2>Greindu vefjasýnið</h2><p className="meginmal">Þú færð tíu sýni í smásjána. Hvaða vefur er þetta?</p><div className="takkar"><button type="button" className="adal" onClick={() => { setKlukka(true); byrja() }}>Með klukku</button><button type="button" onClick={() => { setKlukka(false); byrja() }}>Án klukku</button></div></>
    : !s ? <><h2>{stig} af {rod.length} rétt</h2><p className="meginmal">{stig >= 9 ? 'Þetta er á við meinafræðing.' : stig >= 6 ? 'Vel gert. Reyndu við tíu ný sýni.' : 'Skoðaðu kaflana og reyndu aftur.'}</p><div className="takkar"><button type="button" className="adal" onClick={byrja}>Ný sýni</button></div></>
    : <><p className="talning">{n + 1} / {rod.length}, {stig} rétt{klukka && !svar ? `, ${timi} s eftir` : ''}</p><h2>Hvaða vefur er þetta?</h2><div className="valkostir">{kostir.map((x) => <button key={x} type="button" className={svar ? (x === s.n ? 'svar-rett' : x === svar ? 'svar-rangt' : 'dauft') : ''} onClick={() => { if (svar) return; setSvar(x); if (x === s.n) setStig(stig + 1) }}>{x}</button>)}</div>
      {svar ? <><p className={`domur ${svar === s.n ? 'rett' : 'rangt'}`}>{svar === s.n ? 'Rétt' : svar === '-' ? 'Tíminn rann út' : 'Ekki rétt'}</p><p className="meginmal">{s.v}</p><div className="takkar"><button type="button" className="adal" onClick={() => { setN(n + 1); setSvar(null); setTimi(20); setVisb(false) }}>Næsta sýni</button></div></> : visb ? <p className="smatt">{s.v}</p> : <div className="takkar"><button type="button" onClick={() => setVisb(true)}>Vísbending</button></div>}</>
  return { k: s?.k ?? null, blad, lykill: `g${n}${svar ?? ''}${rod.length}${visb}`, haetta: () => setRod([]) }
}

export default function Vefir({ heim }: { heim: () => void }) {
  const [ham, setHam] = useState<Ham>('thekja'), [i, setI] = useState(0), [j, setJ] = useState(0), [lg, setLg] = useState<Logun>('flogu'), [fj, setFj] = useState<Lagfj>('einf'), [bif, setBif] = useState(true), [ker, setKer] = useState(true), [nae, setNae] = useState(false), [fyll, setFyll] = useState(0), [tog, setTog] = useState(0), [spenna, setSpenna] = useState(false), [valid, setValid] = useState<string | null>(null), [sja, setSja] = useState(() => innerWidth >= 760), [v, setV] = useState<Vefur | null>(null)
  const [verk, setVerk] = useState<{ r: number[]; n: number; s: boolean | null; st: number } | null>(null)
  const leikur = useNafnaleikur(HLUTAR_LAUS, { fjoldi: 8 }), gr = useGreining(), fara = (n: number) => { setI(n); setJ(0); setTog(0); setValid(null); setSpenna(false); leikur.haetta() }
  const strengur = (s: string[], val2 = i, f = fara) => <ol className="leidarkort">{s.map((x, n) => <li key={x} className={n < val2 ? 'rautt' : 'skipti'}><button type="button" aria-pressed={n === val2} onClick={() => f(n)}>{x}</button></li>)}</ol>
  const id = val(lg, fj, bif, ker), sidast = useMemo(() => ({ v: 'flogu1' }), []); if (id) sidast.v = id
  const mark = useMemo(() => (sidast.v === 'breytiS' ? blanda('breytiS', 'breytiT', fyll) : blanda(sidast.v, sidast.v, 0)), [sidast.v, fyll])
  let blad: ReactNode, sena: ReactNode, horn = HORN.kubb, nidri: ReactNode = null, lyk = `${ham}${i}`, sk: string = ham
  const nafnTakki = <button type="button" aria-pressed={sja} onClick={() => setSja(!sja)}>Sýna nöfn</button>
  if (ham === 'thekja') {
    const smida = <><div className="takkar">{LOG.map(([k, n]) => <button key={k} type="button" aria-pressed={lg === k} onClick={() => { setLg(k); if (k === 'breyti') setFj('marg'); if (verk?.s !== null && verk) setVerk({ ...verk, s: null }) }}>{n}</button>)}</div>{((lg === 'stu' && fj !== 'marg') || (lg === 'flogu' && fj === 'marg')) && <div className="takkar">{lg === 'stu' ? <button type="button" aria-pressed={bif} onClick={() => setBif(!bif)}>Bifhár</button> : <button type="button" aria-pressed={ker} onClick={() => setKer(!ker)}>Keratín</button>}</div>}</>
    nidri = strengur(FJ.map((x) => x[1]), FJ.findIndex((x) => x[0] === fj), (n) => { setFj(FJ[n][0]); if (lg === 'breyti' && n !== 1) setLg('stu'); if (verk && verk.s !== null) setVerk({ ...verk, s: null }) }); horn = HORN.thekja
    sena = <Thekja mark={mark} naering={nae && !verk} nofn={sja && !verk} />; const V = id ? THEKJUR[id] : null
    if (verk) {
      const q = VERKEFNI[verk.r[verk.n]]; lyk = `v${verk.n}${verk.s}`
      blad = !q ? <><h2>{verk.st} af {verk.r.length} rétt</h2><p className="meginmal">Lögunin segir hvað þekjan gerir. Þunn þekja hleypir í gegn, há seytir og sogar, marglaga ver.</p><div className="takkar"><button type="button" className="adal" onClick={() => setVerk({ r: stokka(VERKEFNI.map((_, k) => k)), n: 0, s: null, st: 0 })}>Aftur</button><button type="button" onClick={() => setVerk(null)}>Hætta</button></div></>
        : <><p className="talning">{verk.n + 1} / {verk.r.length}, {verk.st} rétt</p><h2>Byggðu: {q.q}</h2><p className="meginmal">{q.s}</p>{smida}{verk.s === null ? <div className="takkar"><button type="button" className="adal" disabled={!id} onClick={() => { const ok = id === q.v; setVerk({ ...verk, s: ok, st: verk.st + (ok ? 1 : 0) }) }}>Athuga</button><button type="button" onClick={() => setVerk(null)}>Hætta</button></div>
          : <><p className={`domur ${verk.s ? 'rett' : 'rangt'}`}>{verk.s ? `Rétt, ${THEKJUR[q.v].n.toLowerCase()}` : `Rétt svar er ${THEKJUR[q.v].n.toLowerCase()}`} <H b={THEKJUR[q.v].b} /></p><div className="takkar"><button type="button" className="adal" onClick={() => setVerk({ ...verk, n: verk.n + 1, s: null })}>Næsta</button></div></>}</>
    } else {
      lyk = `t${id}`
      blad = V ? <><h2>{V.n}</h2><p className="undirtitill">{V.h}</p><p className="meginmal">{V.x} <H b={V.b} /></p><p className="smatt">Hvar? {V.st}</p>{smida}{lg === 'breyti' && <label className="styrkur"><span>Fylling</span><input type="range" min={0} max={1} step={0.01} value={fyll} onChange={(e) => setFyll(+e.target.value)} aria-label="Fylling blöðrunnar" /></label>}<div className="takkar"><button type="button" className="adal" onClick={() => setVerk({ r: stokka(VERKEFNI.map((_, k) => k)), n: 0, s: null, st: 0 })}>Áskorun</button><button type="button" aria-pressed={nae} onClick={() => setNae(!nae)}>Næring</button>{nafnTakki}</div></>
        : <><h2>Þessi þekja er ekki til</h2><p className="meginmal">Fölsk marglaga þekja er alltaf úr stuðlafrumum. <H b="69, 73" /></p>{smida}</>
    }
  } else if (ham === 'stod') {
    const S = STOD[i], t = S.g[j]; nidri = strengur(STOD.map((x) => x.n)); lyk += j + (leikur.lykill || (valid ?? '')); sk = t.k; horn = t.k === 'bein' ? HORN.bein : HORN.breitt
    const hv = t.k === 'laus' && valid ? HLUTAR_LAUS.find((x) => x.id === valid) : null, nm = (MERKI[t.k] ?? []).map((x) => x.id)
    sena = <KubbSena k={t.k} tog={tog} valid={leikur.virkt ? leikur.lyst : valid} nofn={leikur.virkt ? (leikur.nofn && leikur.nu ? [leikur.nu] : []) : valid ? [valid] : sja ? nm : []} sveima={!leikur.virkt} onVelja={(x) => { if (leikur.virkt) leikur.smella(x); else if (nm.includes(x)) setValid(valid === x ? null : x) }} />
    blad = leikur.virkt ? leikur.blad : hv ? <><button type="button" className="til-baka" onClick={() => setValid(null)}>Laus bandvefur</button><h2>{hv.n}</h2><p className="meginmal">{hv.x} <H b={hv.b} /></p><div className="takkar"><button type="button" className="adal" onClick={() => setValid(HLUTAR_LAUS[(HLUTAR_LAUS.indexOf(hv) + 1) % HLUTAR_LAUS.length].id)}>Næsti hluti</button></div></>
      : <><h2>{t.n}</h2><p className="undirtitill">{t.h}</p><p className="meginmal">{t.x} <H b={t.b} /></p><p className="smatt">Hvar? {t.st}</p>{S.g.length > 1 && <div className="takkar">{S.g.map((x, n) => <button key={x.k} type="button" aria-pressed={n === j} onClick={() => { setJ(n); setTog(0); setValid(null) }}>{x.s}</button>)}</div>}{TOGANLEGT(t.k) && <label className="styrkur"><span>Tog</span><input type="range" min={0} max={1} step={0.01} value={tog} onChange={(e) => setTog(+e.target.value)} onPointerUp={() => setTog(0)} aria-label="Toga í vefinn" /></label>}<div className="takkar">{t.k === 'laus' && <button type="button" className="adal" onClick={() => { setTog(0); leikur.byrja() }}>Nafnaleikur</button>}{nafnTakki}</div></>
  } else if (ham === 'vodvi') {
    const t = VODVAR[i]; nidri = strengur(VODVAR.map((x) => x.s)); sk = t.k; lyk += valid ?? ''
    sena = <KubbSena k={t.k} spenna={t.k === 'beinagr' ? (spenna ? 1 : 0) : t.k === 'taug' ? 0 : -1} valid={valid} nofn={valid ? [valid] : sja ? (MERKI[t.k] ?? []).map((x) => x.id) : []} sveima onVelja={(x) => setValid(valid === x ? null : x)} />
    blad = <><h2>{t.n}</h2><p className="undirtitill">{t.h}</p><p className="meginmal">{t.x} <H b={t.b} /></p>{t.m.length > 0 && <div className="maelar">{t.m.map(([a, b]) => <div key={a}><span>{a}</span><b>{b}</b></div>)}</div>}<div className="takkar">{t.k === 'beinagr' && <button type="button" className="adal" aria-pressed={spenna} onClick={() => setSpenna(!spenna)}>{spenna ? 'Slaka' : 'Draga saman'}</button>}{nafnTakki}</div></>
  } else if (ham === 'himnur') {
    const t = HIMNUR[i]; nidri = strengur(HIMNUR.map((x) => x.n)); horn = HORN[`h${i}`]; sk = `h${i}`; sena = <Himna i={i} />
    blad = <><h2>{t.n}</h2><p className="undirtitill">{t.h}</p><p className="meginmal">{t.x} <H b={t.b} /></p><p className="smatt">Hvar? {t.st}</p></>
  } else if (ham === 'rontgen') {
    const L = LIFF[i], K: (Vefur | null)[] = [null, 'thekja', 'stod', 'vodvi', 'taug']; nidri = strengur(['Allt', 'Þekja', 'Stoð', 'Vöðvi', 'Taug'], K.indexOf(v), (n) => setV(K[n])); lyk = `r${L.id}${v}`; sk = L.id; horn = HORN[L.id]
    sena = <Rontgen l={L.id as Liffaeri} v={v} />
    blad = <><h2>{L.n}</h2><p className="undirtitill">{v ? VEFNOFN[v] : 'Fjórir vefir í einu líffæri'}</p><p className="meginmal">{v ? L.v[v].x : L.x} <H b={v ? L.v[v].b : L.b} /></p><div className="takkar">{LIFF.map((x, n) => <button key={x.id} type="button" aria-pressed={n === i} onClick={() => setI(n)}>{x.n}</button>)}</div></>
  } else if (ham === 'greina') { const k = gr.k; blad = gr.blad; lyk = gr.lykill; sk = k ?? 'enginn'; horn = k === 'k:bein' ? HORN.bein : k?.startsWith('k') ? HORN.kubb : HORN.thekja; sena = !k ? <Thekja mark={blanda('falskB', 'falskB', 0)} /> : k[0] === 't' ? <Thekja mark={blanda(k.slice(2) as keyof typeof GERDIR, k.slice(2), 0)} /> : <KubbSena k={k.slice(2) as Kubbur} spenna={0} /> }
  else { blad = <Prof spurningar={SPURN} />; sena = <KubbSena k="laus" />; horn = HORN.breitt }
  return (
    <Leiksvid titill="Vefirnir" heim={heim} ham={ham} hamir={[['thekja', 'Þekjusmiður'], ['stod', 'Stoðvefur'], ['vodvi', 'Vöðvi og taug'], ['himnur', 'Himnur'], ['rontgen', 'Líffæri'], ['greina', 'Greindu sýnið'], ['prof', 'Prófa mig']]} onHam={(x) => { setHam(x); fara(0); setV(null); setVerk(null); gr.haetta() }} lykill={lyk} blad={blad} nidri={nidri}>
      <Strigi horn={horn} hlidrun={0.1} ljomi={0.3} min={3} max={30} lysing="Þrívíddarmynd af vefjasýni"><Suspense fallback={null}><group key={sk}>{sena}</group></Suspense></Strigi>
    </Leiksvid>
  )
}
