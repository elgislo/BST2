/** Undirsíðan Togið: reipi á milli drifs og sefs sem notandinn grípur í og togar. Líffærið svarar um leið. */
import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Kafa } from '../heilinn/Kafa'
import type { Rammi } from '../lifur/efni'
import { Leiksvid, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useNytt } from '../svid/Simi'
import { stokkva } from '../svid/leid'
import { Flottalikami, hvild, LIDFYLKI, type Likamsastand } from './Flottalikami'
import { TOM } from './flottahlaup'
import { beita, EINHLIDA, nyttTog, ORG, MUNAR, skrefTog, styrkur, svar, type Org, type Tog } from './dulherma'
import { AHRIF, HORN, YFIRLIT } from './dulgogn'
import { Dultaugar, Liffaerin } from './DulLiffaeri'
import { Reipi, SLAG } from './DulReipi'
import { iTexta, Simaspjald, svaedid, useBotn, useDrag } from './DulSpjald'

type Hlid = 'drif' | 'sef'
interface Gogn { tog: Record<Org, Tog>; allt: Tog; valid: Org | null; L: Likamsastand; skjar: Partial<Record<Org, [number, number]>>; adr: number; reynt: Record<Org, { drif: boolean; sef: boolean }>; lykill: -1 | 0 | 1; L0: number; tt: number }
const nytt = (): Gogn => ({ tog: Object.fromEntries(ORG.map((o) => [o, nyttTog(EINHLIDA.includes(o))])) as Gogn['tog'], allt: nyttTog(), valid: null, L: { ...hvild(TOM()), skor: [false, false] }, skjar: {}, adr: 0, reynt: Object.fromEntries(ORG.map((o) => [o, { drif: false, sef: EINHLIDA.includes(o) }])) as Gogn['reynt'], lykill: 0, L0: 300, tt: 0 })
const LIDUR = (o: Org) => (o === 'auga' || o === 'munnvatn' ? 3 : o === 'bladra' ? 0 : 2), w = new THREE.Vector3()
const MERKIHLID: Record<Org, number> = { auga: 70, munnvatn: -60, hjarta: 90, berkjur: -90, lifur: -84, magi: 84, bris: 120, bladra: 90, merg: -110, sviti: -40 }

function Sena({ G, botn, velja, valid, buin, onHlid }: { G: RefObject<Gogn>; botn: RefObject<number>; valid: Org | null; buin: string; velja: (o: Org) => void; onHlid: (h: Hlid | null) => void }) {
  const { camera, size } = useThree(), fyrri = useRef('')
  useFrame((_, dt0) => {
    const g = G.current, dt = Math.min(dt0, 0.05), L = g.L, S = L.stada; g.tt += dt
    const T = g.valid ? g.tog[g.valid] : g.allt; if (g.lykill) { T.haldid = true; T.mark = g.lykill }
    skrefTog(g.allt, dt); const A: Partial<Record<Org, number>> = {}
    for (const o of ORG) { const t = g.tog[o]; if (!g.valid && (g.allt.haldid || Math.abs(g.allt.x) > 0.02 || Math.abs(g.allt.v) > 0.05)) { t.haldid = true; t.mark = g.allt.x } else if (o !== g.valid) t.haldid = false; skrefTog(t, dt); A[o] = svar(o, t) }
    beita(A, L); if (g.valid === 'auga' || g.valid === 'munnvatn') L.dypt = -0.4 // Annars fyllir andardrátturinn myndina.
    const m = Math.max(0, A.merg ?? 0), st = styrkur(g.tog.merg).drif; g.adr = (g.adr + dt * (0.16 + 0.24 * m)) % 1
    L.ferd = st > 0.05 ? [0, 0.33, 0.66].map((k) => ({ u: ((g.adr + k) % 1) * 1.3, m: 0.75 * m - 0.12 + 0.12 * Math.min(1, st * 3) })) : []; L.taug = { mergur: 0.12 + 0.88 * m }
    const an = Math.sin(g.tt * 1.5); S.brj[0] = 1.1 * an; S.hof[0] = -0.6 * an; for (const h of [0, 1] as const) { S.a[h].z = 9; S.a[h].x = 1.5 * an; S.a[h].oln = 10 }
    // Svipurinn á líkamanum fylgir toginu í heild: sperrtur í drifi, slakur í sefi.
    const a = g.allt.x; S.hof[0] += a < 0 ? -9 * a : -3 * a; S.brj[0] += a < 0 ? -3 * a : -2.5 * a; for (const h of [0, 1] as const) { S.a[h].z += 14 * Math.max(0, a); S.a[h].oln += 46 * Math.max(0, a) }
    const F = LIDFYLKI.F; if (F) for (const o of ORG) { w.set(...AHRIF[o].o).applyMatrix4(F[LIDUR(o)]).project(camera); g.skjar[o] = [((w.x + 1) / 2) * size.width, ((1 - w.y) / 2) * size.height] }
    const h: Hlid | null = T.x > 0.34 ? 'drif' : T.x < -0.34 ? 'sef' : null
    if (h) for (const o of g.valid ? [g.valid] : []) if (Math.abs(T.x) > 0.55) g.reynt[o][h] = true
    const ly = `${g.valid}${h}`; if (ly !== fyrri.current) { fyrri.current = ly; onHlid(h) }
  }, -1)
  return <>
    <Flottalikami f={() => G.current.L} />
    <Liffaerin f={(o) => svar(o, G.current.tog[o])} valid={valid} />
    <Dultaugar f={(o) => { const g = G.current, s = styrkur(g.tog[o]); return g.valid ? (g.valid === o ? { drif: s.drif + 0.12 * +!g.tog[o].klippt.drif, sef: s.sef + 0.12 * +!g.tog[o].klippt.sef } : null) : { drif: s.drif * 0.4, sef: s.sef * 0.4 } }} />
    {!valid && ORG.map((o) => <LMerki key={o} o={o} buid={buin.includes(o)} velja={velja} />)}
    <Reipi f={() => {
      const g = G.current, v = svaedid(size.width, size.height, botn.current ?? 90), t = g.valid ? g.tog[g.valid] : g.allt, s = styrkur(t); g.L0 = v.L
      return { cx: v.cx, cy: v.cy, L: v.L, x: t.x, ...s, klippt: t.klippt, einhlida: t.einhlida, til: g.valid ? g.skjar[g.valid] ?? null : null, stor: v.mjo ? 0.92 : 1, uppi: v.mjo }
    }} />
  </>
}
function LMerki({ o, buid, velja }: { o: Org; buid: boolean; velja: (o: Org) => void }) {
  const g = useRef<THREE.Group>(null)
  useFrame(() => { const F = LIDFYLKI.F; if (g.current && F) g.current.position.set(...AHRIF[o].o).applyMatrix4(F[LIDUR(o)]) })
  return <group ref={g}><Merki position={[0, 0, 0]} texti={AHRIF[o].n + (buid ? ' ✓' : '')} hlid={MERKIHLID[o]} flokkur={`lina dl-org ${buid ? 'dl-buid' : ''}`} onSmell={() => velja(o)} /></group>
}

const SPURT: [string, ReactNode][] = [
  ['Af hverju eru bæði kerfin alltaf kveikt?', <>Þá er hægt að breyta í báðar áttir með sama reipinu. Æðarnar eru venjulega hálfsamandregnar af því að drifið sendir stöðugt. Sendi það meira þrengjast þær, sendi það minna víkka þær. Þetta stöðuga tog er kallað tónn. <H b="Gu 737" /></>],
  ['Hvað gerist ef taugin er skorin?', <>Tónninn frá tauginni hverfur um leið. Séu driftaugar til æða skornar víkka þær næstum til fulls á 5 til 30 sekúndum. Líffærið jafnar sig þó að miklu leyti, stundum á mínútum og stundum á mörgum mánuðum, því það bætir sér tapið upp sjálft. <H b="Gu 737" /></>],
  ['Hvar skiptir taugin um frumu?', <>Boðin fara nær alltaf um tvær taugafrumur sem mætast í hnoði. Hnoð drifsins liggja við hrygginn eða framan við hann í kviðnum, svo fyrri fruman er stutt og sú seinni löng. Hnoð sefsins eru yfirleitt við líffærið sjálft og þar er þessu öfugt farið. Nýrnahettumergurinn er undantekning: þangað nær fyrri fruman alla leið. <H b="Gu 729, 730, 731; Me 68" /></>],
  ['Hvað gerir hvort kerfi fyrir líkamann?', <>Drif býr hann undir átök. Orkuforðinn opnast, púls og blóðþrýstingur hækka og blóðið fer til vöðvanna. Í hræðslu togar það í flest í einu. Sef sparar orku, hægir á hjartanu og ýtir undir meltinguna. Það beinist oftast að einum stað, til dæmis bara hjartanu. Skyld viðbrögð fara þó oft saman, eins og munnvatn og magasafi. <H b="Gu 734, 735, 738" /></>],
  ['Hverju er sleppt hér?', <>Líffærin fá mismikið af hvoru kerfi og svara mishratt, en hér er reipið jafn langt alls staðar. Púlsinn og hraðinn á myndinni eru valdir svo munurinn sjáist. <H b="Gu 734, 736" /></>],
]
export function DulTog({ ramma, undir, onLeikur }: { ramma: Rammi; undir: ReactNode; onLeikur: () => void }) {
  const G = useRef<Gogn>(null as unknown as Gogn); G.current ??= nytt(); const botn = useBotn(), ny = useNytt()
  const [valid, setValid] = useState<Org | null>(null), [hlid, setHlid] = useState<Hlid | null>(null), [klippt, setKlippt] = useState({ drif: false, sef: false }), [buin, setBuin] = useState(''), [meira, setMeira] = useState(false)
  const klara = useCallback(() => setBuin(ORG.filter((o) => G.current.reynt[o].drif && G.current.reynt[o].sef).join()), [])
  const velja = useCallback((o: Org | null) => { const g = G.current; if (g.valid) { const t = g.tog[g.valid]; t.haldid = false; t.klippt = { drif: false, sef: false } } g.allt.haldid = false; if (o) g.tog[o].haldid = false; g.valid = o; g.lykill = 0; setValid(o); setKlippt({ drif: false, sef: false }); setHlid(null); setMeira(false); klara() }, [klara])
  const naest = useCallback((d: number) => { const i = G.current.valid ? ORG.indexOf(G.current.valid) : d > 0 ? -1 : ORG.length; velja(ORG[(i + d + ORG.length) % ORG.length]) }, [velja])
  const klippa = (h: Hlid) => { const g = G.current; if (!g.valid) return; const t = g.tog[g.valid]; t.klippt = { ...t.klippt, [h]: !t.klippt[h] }; t.haldid = false; setKlippt(t.klippt) }
  const T = () => (G.current.valid ? G.current.tog[G.current.valid] : G.current.allt), x0 = useRef(0)
  useDrag({
    byrja: (x) => { if (x < svaedid(innerWidth, innerHeight, 0).x0) return false; const t = T(); x0.current = t.x; t.mark = t.x; t.haldid = true; return true },
    dreg: (dx) => { T().mark = Math.max(-1.1, Math.min(1.1, x0.current + dx / (G.current.L0 * SLAG))) },
    sleppa: (smellur, x, y) => { T().haldid = false; klara(); if (!smellur || G.current.valid) return; let b = 44, o: Org | null = null; for (const k of ORG) { const s = G.current.skjar[k]; if (s) { const r = Math.hypot(s[0] - x, s[1] - y); if (r < b) { b = r; o = k } } } if (o) velja(o) },
  })
  useEffect(() => {
    const n = (e: KeyboardEvent) => { if (iTexta(e)) return; const k = e.key; if (k === 'ArrowLeft' || k === 'ArrowRight') { e.preventDefault(); G.current.lykill = k === 'ArrowRight' ? 1 : -1 } else if ((k === 'ArrowDown' || k === 'ArrowUp') && !e.repeat) { e.preventDefault(); naest(k === 'ArrowDown' ? 1 : -1) } }
    const u = (e: KeyboardEvent) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { G.current.lykill = 0; T().haldid = false; klara() } }, bl = () => { G.current.lykill = 0; T().haldid = false }
    addEventListener('keydown', n); addEventListener('keyup', u); addEventListener('blur', bl); return () => { removeEventListener('keydown', n); removeEventListener('keyup', u); removeEventListener('blur', bl) }
  }, [naest, klara])
  const A = valid && AHRIF[valid], ein = !!valid && EINHLIDA.includes(valid), n = buin ? buin.split(',').length : 0
  const texti = !A ? null : klippt.drif && klippt.sef ? ['Engin boð', 'Klippt er á báða þræðina. Líffærið vinnur áfram án þessara tauga, en adrenalín úr blóðinu nær enn til þess.', 'Gu 736, 737']
    : klippt.drif ? (ein ? ['Engin boð', A.kd!, A.kb!] : [MUNAR[valid!]?.drif ? 'Lítið breytist' : 'Sefið vinnur', A.kd ?? `${A.s}. Sefið togar áfram og enginn togar á móti.`, A.kbd ?? A.kb ?? 'Gu 737'])
    : klippt.sef ? [MUNAR[valid!]?.sef ? 'Lítið breytist' : 'Drifið vinnur', A.ks ?? `${A.d}. Drifið togar áfram og enginn togar á móti.`, A.kb ?? 'Gu 737']
    : hlid === 'drif' ? [A.d, A.dx, A.b] : hlid === 'sef' ? [A.s, A.sx, A.b]
    : ein ? ['Bara eitt reipi', A.sx, A.b] : ['Bæði toga', 'Drif og sef senda bæði boð núna og halda hvort á móti öðru. Togaðu í reipið.', 'Gu 737']
  const blad = <div className="dl-blad">{A && texti ? <>
    <div className="dl-haus"><h2>{A.n}</h2><button type="button" className="dl-bak" onClick={() => velja(null)}>Allur líkaminn</button></div>
    <p className={`dl-svar ${klippt.drif || klippt.sef ? 'dl-klippt' : hlid ?? ''}`} role="status">{texti[0]}</p>
    <Mal>{texti[1]} <H b={texti[2]} /></Mal>
  </> : <>
    <h2>{hlid === 'drif' ? 'Drif: líkaminn í viðbragðsstöðu' : hlid === 'sef' ? 'Sef: ró og melting' : 'Reiptogið'}</h2>
    <Mal>{hlid === 'drif' ? <>Púlsinn hækkar, orkan losnar og blóðið fer úr meltingunni til vöðvanna. <H b="Gu 734, 738" /></> : hlid === 'sef' ? <>Hjartað hægir á sér og meltingin tekur við. Í alvöru velur sefið oftast eitt líffæri í einu. <H b="Gu 738" /></> : <>Í flestum líffærunum þínum toga drif og sef hvort á móti öðru, allan sólarhringinn, en oftast ræður annað þeirra mestu. Gríptu í reipið eða veldu eitt líffæri. <H b="Gu 735, 737" /></>}</Mal>
    <div className="takkar"><button type="button" className="adal dl-leika" onClick={onLeikur}>Leikur: Upp úr rúminu</button></div>
    {n > 0 && <p className="dl-rad">{n === ORG.length ? 'Þú hefur togað í allt sem hægt er að toga í.' : `Líffæri toguð í báðar áttir: ${n} af ${ORG.length}`}</p>}
  </>}
    {(!ny || !A) && (ny && !meira ? <button type="button" className="dl-meira" onClick={() => setMeira(true)}>Meira um reiptogið</button> : (!A || !ny) && <><Kafa sp={SPURT} />{!A && <div className="takkar dl-tenglar"><button type="button" onClick={() => stokkva('/heili/drif')}>Drif: Flóttinn</button><button type="button" onClick={() => stokkva('/heili/sef')}>Sef</button></div>}</>)}
  </div>
  const nidri = <div className="dl-takkar">{A ? <><button type="button" aria-label="Fyrra líffæri" className="dl-or" onClick={() => naest(-1)}>‹</button>
    {!ein && <button type="button" className="dl-klippa dl-s" aria-pressed={klippt.sef} onClick={() => klippa('sef')}><Skaeri />{klippt.sef ? 'Tengja sef' : 'Klippa á sef'}</button>}
    <button type="button" className="dl-klippa dl-d" aria-pressed={klippt.drif} onClick={() => klippa('drif')}><Skaeri />{klippt.drif ? 'Tengja drif' : 'Klippa á drif'}</button>
    <button type="button" aria-label="Næsta líffæri" className="dl-or" onClick={() => naest(1)}>›</button></> : <p className="dl-hvad">Dragðu til hliðar</p>}{ny && !A && undir}</div>
  const horn = valid ? HORN[valid] : YFIRLIT, H0 = useMemo(() => ny ? { ...horn, fra: horn.fra } : horn, [horn, ny])
  return <Leiksvid {...ramma} stadur={A ? A.n : 'Togið'} lykill={`togid${valid ?? ''}`} blad={<>{undir}{blad}</>} simablad={<Simaspjald auka={112}>{blad}</Simaspjald>} nidri={nidri}>
    <Strigi horn={H0} hlidrun={0.12} ljomi={0.36} bakgrunnur="#150c1c" min={2} max={40} maela={false} simavidd={valid ? 0.8 : 1} lysing="Líkami með sýnilegum líffærum og reipi milli driftaugakerfisins og seftaugakerfisins.">
      <Suspense fallback={null}><Sena G={G} botn={botn} valid={valid} buin={buin} velja={velja} onHlid={setHlid} /></Suspense></Strigi>
  </Leiksvid>
}
const Skaeri = () => <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="5" cy="5.500" r="2.500" /><circle cx="5" cy="14.500" r="2.500" /><path d="M7 7l10 7.500M7 13L17 5.500" /></g></svg>
