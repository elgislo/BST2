import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import { Canvas } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../../components/Mal'
import { H } from '../../components/Smatt'
import { Kafa } from '../../heilinn/Kafa'
import { Ljomi, SKERPA } from '../../hjarta/Ljomi'
import type { Rammi as LeiksRammi } from '../../lifur/efni'
import { setjaFellt } from '../../svid/Blad'
import { Klukkan } from '../../svid/hradi'
import { stokkva } from '../../svid/leid'
import { Leiksvid } from '../../svid/Leiksvid'
import { useNytt } from '../../svid/Simi'
import { N, LEKI_MAX, RETTIR, eftir, fitaIGorn, orvun, hemlun, phD, phM, rum, stjornur, styrkur, type Mal as MalGerd, type Orsok } from './malt-likan'
import * as FORM from './malt-form'
import { GALL, PORTUR } from './malt-form'
import { nystada, vistLitur, type Stada } from './malt-stada'
import { rammi, Svid, type Rammi } from './MaltSena'
import './malt.css'

const kla = (x: number) => x.toFixed(1).replace('.', ',')
type Bod = 'upphaf' | 'rettur' | 'gastrin' | 'hemur' | 'sprey' | 'fita' | 'portur' | 'bid'
/** Hver ábending hefur fyrirsögn og tvær stuttar setningar. Síminn sýnir bara þá fyrri. */
const BOD: Record<Exclude<Bod, 'rettur'>, [string, string, string]> = {
  upphaf: ['Máltíðin', 'Þrír réttir koma niður og þú ert gastrín, sekretín og CCK.', 'Þú gerir með höndunum það sem hormónin gera.'],
  gastrin: ['Gastrín', 'Prótein og þan í maganum kveikja á G-frumunum.', 'Haltu á þeim sem ljóma og sýran kemur.'],
  hemur: ['Sýran hemur gastrín', 'Nóg sýra er komin og G-frumurnar þegja.', 'Bíddu þar til maukið fer niður í skeifugörnina.'],
  sprey: ['Sekretín', 'Súrt mauk brennir vegginn.', 'Haltu á skeifugörninni og úðaðu bíkarbónati á það.'],
  fita: ['CCK', 'Fitan kemur í stórum kúlum.', 'Haltu á gallblöðrunni þegar þær fara hjá papillunni.'],
  portur: ['CCK', 'Gallið er á þrotum.', 'Haltu á portverðinum svo meiri fita komi ekki strax.'],
  bid: ['Fylgstu með', 'Maginn, skeifugörnin og gallblaðran þurfa þig á víxl.', 'Færðu þig þangað sem eitthvað ljómar.'],
}
const LOKATEXTI: Record<Orsok, [string, string, string]> = {
  sigur: ['Máltíðin er melt', 'Sýran nægði fyrir kjötið, bíkarbónatið varði vegginn og gallið kom fitunni til skila.', 'Gu 758, 782, 783, 785'],
  sar: ['Sár í veggnum', 'Sýran sat of lengi á skeifugörninni án bíkarbónats. Slímhúð smáþarmanna þolir ekki súran magasafann.', 'Gu 783, 800'],
  fita: ['Fitan slapp ómelt í gegn', 'Án galls sundrast fitan ekki og án brissafa kemst lípasinn ekki að henni. Þá fer hún áfram.', 'Gu 783, 785, 801'],
  magi: ['Maginn fylltist', 'Of mikið mauk beið í maganum. Í leiknum má halda portverðinum lokuðum en ekki lengi í einu.', 'Gu 768'],
  fastur: ['Kjötið sat fast', 'Pepsín virkar ekki nema í súru. Án gastríns kom of lítil sýra og kjötið hélst í maganum.', 'Gu 778, 779, 800'],
}
const KAFA: [string, React.ReactNode][] = [
  ['Hvað kveikir á gastríni?', <>G-frumur í portvarðarhluta magans losa það þegar maginn þenst, þegar prótein og niðurbrotsefni þeirra eru í honum og þegar vagustaugin örvar kirtlana. Sýra í maganum hemur losunina. <H b="Gu 758, 779; 479" /></>],
  ['Hvernig býr gastrín til sýru?', <>Það berst með blóði til ECL-frumna í kirtlum magans. Þær losa histamín sem örvar parietal frumurnar, og þær einar mynda saltsýru. Sýran er allt að pH 0,8 þegar hún kemur úr frumunum. <H b="Gu 779" /></>],
  ['Af hverju þarf sýru til að melta kjöt?', <>Pepsínógen verður að pepsíni þegar það mætir saltsýru. Pepsín virkar best við pH 1,8 til 3,5 og nánast ekkert yfir pH 5. Án sýru dugar það ekki, þótt frumurnar séu heilar. <H b="Gu 778, 779, 800" /></>],
  ['Hvað gerir sekretín?', <>S-frumur í skeifugörninni losa það þegar pH er komið undir 4,5 til 5,0, og losunin eykst mikið að pH 3. Það lætur gangafrumur brissins seyta vökva með mikið af bíkarbónati sem hlutleysir sýruna. Safinn er um pH 8,0. Sekretín hemur líka magasýruna. <H b="Gu 758, 780, 782, 783" /></>],
  ['Hvað gerir CCK?', <>I-frumur losa það þegar fita (og niðurbrotsefni próteina) kemur í skeifugörnina. Það dregur gallblöðruna saman, slakar á hringvöðva Oddi, lætur brisið seyta ensímum og hægir á magatæmingunni svo fitan fái tíma. CCK á þátt í 70 til 80% af ensímseytingu brissins eftir máltíð. <H b="Gu 758, 768, 783, 785" /></>],
  ['Af hverju þarf gall til að melta fitu?', <>Gallsýrurnar sundra stórum fitukúlum í örsmáar agnir og lípasi úr brisinu vinnur á yfirborði þeirra. Þær hjálpa líka við upptökuna. Án gallsalta tapast allt að 40% fitunnar og án brissafa allt að 60%. <H b="Gu 783, 785, 801" /></>],
  ['Af hverju kemur sár í skeifugörnina?', <>Slímhúð smáþarmanna þolir ekki súran magasafann. Hún er varin af slími úr Brunner-kirtlum, bíkarbónati úr brisi og galli og af því að súrt mauk hægir á magatæmingunni. Sár koma þegar jafnvægið raskast, oftast innan fárra sentimetra frá portverðinum. Í minnst 75% tilvika er langvinn sýking undir, oftast af völdum Helicobacter pylori. <H b="Gu 783, 786, 800, 801" /></>],
]
const LEIDIR: [string, string][] = [['Maginn', '/magi'], ['Brisið', '/bris'], ['Gallblaðran', '/lifur/gall'], ['Magasár', '/sjukdomar/magasar'], ['Gallsteinar', '/sjukdomar/gallsteinar'], ['Brisbólga', '/sjukdomar/brisbolga']]

/** Línurit af umferðinni: pH í maganum, lægsta pH í skeifugörninni og fitan sem var á ferð. */
function Rit({ M }: { M: MalGerd }) {
  const B = 320, Hh = 118, T = Math.max(30, M.t), x = (t: number) => 26 + ((B - 34) * t) / T, y = (p: number) => 10 + (88 * (8 - Math.min(8, Math.max(1, p)))) / 7
  const a = M.saga.map((s) => `${x(s.t).toFixed(1)},${y(s.phM).toFixed(1)}`).join(' '), b = M.saga.filter((s) => s.phS < 8).map((s) => `${x(s.t).toFixed(1)},${y(s.phS).toFixed(1)}`).join(' ')
  const f = M.saga.map((s) => `${x(s.t).toFixed(1)},${(98 - Math.min(1, s.fita / 0.9) * 32).toFixed(1)}`)
  return <figure className="maltrit"><svg viewBox={`0 0 ${B} ${Hh}`} role="img" aria-label={`pH í maganum og skeifugörninni á ${Math.round(M.t)} sekúndum`}>
    {[1, 3, 5, 7].map((p) => <g key={p}><path d={`M26 ${y(p)}H${B - 8}`} stroke="#ffe1d7" strokeOpacity=".14" /><text x="21" y={y(p) + 3.5} textAnchor="end">{p}</text></g>)}
    <rect x="26" y={y(3.5)} width={B - 34} height={y(1.8) - y(3.5)} fill="#ff7ab8" opacity=".1" /><text x="30" y={y(3.5) + 9} className="mr">pepsín</text>
    {f.length > 1 && <polygon points={`${x(0)},98 ${f.join(' ')} ${x(M.saga[M.saga.length - 1].t)},98`} fill="#ffe27a" opacity=".28" />}
    {[1.2, 22, 43].filter((t) => t < M.t).map((t, i) => <g key={t}><path d={`M${x(t)} 8V100`} stroke="#ffc45a" strokeDasharray="2 3" /><text x={x(t) + 3} y="17" className="mr">{['súpa', 'lamb', 'ís'][i]}</text></g>)}
    <polyline points={a} fill="none" stroke="#ff7ab8" strokeWidth="2.4" strokeLinejoin="round" /><polyline points={b} fill="none" stroke="#ffb02e" strokeWidth="2.4" strokeLinejoin="round" />
    <text x="26" y="113">0 s</text><text x={B - 8} y="113" textAnchor="end">{Math.round(M.t)} s</text>
  </svg><figcaption><span className="mg">pH í maganum</span><span className="ms">lægsta pH í skeifugörn</span><span className="mf">fita á ferð</span></figcaption></figure>
}

function Lokablad({ S, aftur }: { S: Stada; aftur: () => void }) {
  const M = S.M, o = M.orsok ?? 'sigur', [h, x, b] = LOKATEXTI[o], st = stjornur(M), sar = Math.round(Math.min(1, M.mesti) * 100), fi = Math.round((M.leki / Math.max(0.01, M.fitaIn)) * 100)
  return <>
    <h2>{h}{o === 'sigur' && <span className="maltstjornur" aria-label={`${st} af 3`}>{'★'.repeat(st)}{'☆'.repeat(3 - st)}</span>}</h2>
    <Mal>{x} <H b={b} /></Mal>
    <div className="takkar"><button type="button" className="adal" onClick={aftur}>{o === 'sigur' ? 'Önnur máltíð' : 'Reyna aftur'}</button></div>
    <Rit M={M} />
    <Mal className="smatt">Mesta skemmd á vegg: {sar}%. Fita sem slapp ómelt: {fi}% af fitunni sem kom úr maganum. Á tíma {Math.round(M.t)} sekúndna.</Mal>
    <Mal className="smatt">Hér er margt einfaldað. Bíkarbónatið kemur í raun inn á einum stað, papillunni, en þú færir það þangað sem brennur. Hormónin gera fleira en sést hér og aðeins fita kveikir á CCK í leiknum. Maturinn fer um líkamann á klukkustundum en hér tekur það um mínútu. Hraði, stærðir og tölur eru valin fyrir leikinn. <H b="Gu 758, 782, 783, 785" /></Mal>
    <Kafa sp={KAFA} />
    <div className="takkar maltleidir">{LEIDIR.map(([n, s]) => <button key={s} type="button" onClick={() => stokkva(s)}>{n}</button>)}</div>
  </>
}

const useStaerd = () => { const [s, setS] = useState(() => [innerWidth, innerHeight]); useEffect(() => { const f = () => setS([innerWidth, innerHeight]); addEventListener('resize', f); return () => removeEventListener('resize', f) }, []); return s }
const ANKER = { magi: [2.0, 1.55], skeif: [0.4, -4.0], gall: [-2.2, -0.05], bris: [2.45, -2.6], portur: [PORTUR.x - 0.2, PORTUR.y + 0.65], fita: [2.3, -3.0] } as const
const IDENT = (v: number) => `${Math.max(0, Math.min(100, v * 100)).toFixed(0)}%`

export default function Maltidin({ ramma }: { ramma: LeiksRammi }) {
  const [lota, setLota] = useState(0), [stig, setStig] = useState<'bid' | 'leikur' | 'lok'>('bid'), [opid, setOpid] = useState(false), [bod, setBod] = useState<Bod>('upphaf'), [rettur, setRettur] = useState(0)
  const ny = useNytt(), [w, h] = useStaerd(), S = useMemo(() => nystada(), [lota]), ganga = useRef(false), ra = useRef<Rammi>(rammi(w, h)), hud = useRef<HTMLDivElement>(null)
  ra.current = rammi(w, h)
  const byrja = () => { ganga.current = true; setStig('leikur'); setBod('rettur') }
  const aftur = () => { ganga.current = false; setStig('bid'); setOpid(false); setBod('upphaf'); setRettur(0); setLota((n) => n + 1); if (ny) setjaFellt(true) }
  const onLok = useCallback(() => { setStig('lok') }, [])
  useEffect(() => { if (import.meta.env.DEV) Object.assign(window, { MALT: S, MALTF: FORM }) }, [S])
  // spjaldið með niðurstöðunni bíður þar til atriðið er búið að njóta sín
  useEffect(() => { if (stig !== 'lok') return; const id = setTimeout(() => { setOpid(true); if (ny) requestAnimationFrame(() => setjaFellt(false)) }, S.M.orsok === 'sigur' ? 1800 : 2600); return () => clearTimeout(id) }, [stig, ny, S])
  // lyklaborðið: örvar færa hormónið, bil heldur niðri
  useEffect(() => {
    const nid = (e: KeyboardEvent) => { if ((e.target as Element).closest?.('button, a, input, dialog, [role=dialog]')) return; const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; if (k.startsWith('Arrow') || 'wasd'.includes(k) || k === ' ' || k === 'Enter') { S.lyklar.add(k); e.preventDefault() } }
    const upp = (e: KeyboardEvent) => { const k = e.key.length === 1 ? e.key.toLowerCase() : e.key; S.lyklar.delete(k); if ((k === ' ' || k === 'Enter') && !S.lyklar.has('mus')) S.h.nidri = false }
    const blur = () => { S.lyklar.clear(); S.h.nidri = false }
    addEventListener('keydown', nid); addEventListener('keyup', upp); addEventListener('blur', blur)
    return () => { removeEventListener('keydown', nid); removeEventListener('keyup', upp); removeEventListener('blur', blur) }
  }, [S])
  const bendill = (e: PointerEvent<HTMLDivElement>, nidur?: boolean) => {
    const r = e.currentTarget.getBoundingClientRect(), fing = e.pointerType === 'touch' ? 38 : 0, [x, y] = S.unproj(e.clientX - r.left, e.clientY - r.top - fing)
    S.h.tx = x; S.h.ty = y; if (nidur !== undefined) { S.h.nidri = nidur; if (nidur) S.lyklar.add('mus'); else S.lyklar.delete('mus') }
    if (e.pointerType === 'touch' && nidur) { S.h.x = S.h.tx; S.h.y = S.h.ty }
  }
  // ábendingar og mælar: lesið úr hermuninni nokkrum sinnum á sekúndu og aðeins skrifað í DOM þegar eitthvað breytist
  useEffect(() => {
    let raf = 0, last = 0, sidast = -9, kom = 0, kt = 0
    const q = (k: string) => hud.current?.querySelector<HTMLElement>(`[data-k="${k}"]`), setT = (e: Element | null | undefined, t: string) => { if (e && e.textContent !== t) e.textContent = t }
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      const M = S.M, dt = Math.min(0.1, (now - last) / 1000); last = now
      for (const k of Object.keys(ANKER) as (keyof typeof ANKER)[]) {
        const e = q(k); if (!e) continue; const [px, py] = S.proj(ANKER[k][0], ANKER[k][1]); e.style.transform = `translate(${px.toFixed(1)}px,${py.toFixed(1)}px) translate(-50%,-50%)`
      }
      const bar = (k: string, v: number) => { const e = hud.current?.querySelector<HTMLElement>(`[data-b="${k}"] u`); if (e) e.style.width = IDENT(v) }
      const ph = phM(M), [r, g, b] = vistLitur(ph), chip = q('magi')?.querySelector<HTMLElement>('.mph')
      if (chip) { setT(chip, `pH ${kla(ph)}`); chip.style.background = `rgb(${r * 255 | 0},${g * 255 | 0},${b * 255 | 0})` }
      let mn = 8; for (let i = 0; i < N; i++) if (M.V[i] > 0.004) mn = Math.min(mn, phD(M, i))
      const c2 = q('skeif')?.querySelector<HTMLElement>('.mph'); if (c2) { const [r2, g2, b2] = vistLitur(mn); setT(c2, mn < 8 ? `pH ${kla(mn)}` : 'tómt'); c2.style.background = mn < 8 ? `rgb(${r2 * 255 | 0},${g2 * 255 | 0},${b2 * 255 | 0})` : 'rgba(255,255,255,.18)' }
      bar('gl', M.gl / 1.6); bar('sec', M.sec); bar('cck', M.cck); bar('gb', M.gb); bar('veggur', 1 - M.maxDmg); bar('fita', M.leki / LEKI_MAX)
      const ft = hud.current?.querySelector<HTMLElement>('[data-k="fita"]'); if (ft) ft.classList.toggle('hatta', M.leki / LEKI_MAX > 0.6)
      const vg = hud.current?.querySelector<HTMLElement>('[data-b="veggur"]'); if (vg) vg.classList.toggle('hatta', M.maxDmg > 0.5)
      // hormónið: nafn og hvað það gerir hér
      const tg = q('tag'), sv = S.h.sv, hh = S.h
      if (tg) {
        const [px, py] = S.proj(hh.x, hh.y), nafn = !sv ? '' : sv.t === 'g' ? 'Gastrín' : sv.t === 'sprey' ? 'Sekretín' : 'CCK', verk = !sv ? '' : sv.t === 'g' ? 'losar sýru í maganum' : sv.t === 'sprey' ? 'úðar bíkarbónati' : sv.t === 'gall' ? 'kreistir gallblöðruna' : 'hægir á maganum'
        const e1 = tg.firstElementChild, e2 = tg.lastElementChild; setT(e1, nafn); setT(e2, verk); tg.dataset.z = sv?.t ?? ''; tg.style.opacity = sv ? '1' : '0'
        const nidri = sv?.t === 'gall'; tg.style.transform = `translate(${px.toFixed(1)}px,${(py + (nidri ? (S.simi ? 60 : 44) : -(S.simi ? 74 : 52))).toFixed(1)}px) translate(-50%,${nidri ? '0' : '-100%'})`
      }
      // ábending á spjaldið
      if (!ganga.current) return
      kt += dt; if (M.komid !== kom) { kom = M.komid; kt = 0; setRettur(Math.max(0, M.komid - 1)) }
      if (now - sidast < 450) return; sidast = now
      let n: Bod = 'bid'
      const bulb = Math.max(...Array.from({ length: 18 }, (_, i) => (M.V[i] > 0.004 ? styrkur(M, i) : 0))), stor = M.globs.some((x) => !x.agna && x.s > 0.12 && x.s < 0.4)
      if (bulb > 0.45 && M.sec > 0.1) n = 'sprey'
      else if (stor && M.gb > 0.08) n = 'fita'
      else if (fitaIGorn(M) > 0.3 && M.gb < 0.1) n = 'portur'
      else if (kt < 4.5 && M.komid > 0) n = 'rettur'
      else if (ph > 3.2 && rum(M) > 0.15 && M.g.some((v) => v * orvun(M) > 0.2)) n = 'gastrin'
      else if (ph < 2.3 && M.S > 0.05) n = 'hemur'
      setBod((o) => (o === n ? o : n)); void eftir; void hemlun
    }
    raf = requestAnimationFrame((t) => { last = t; tick(t) }); return () => cancelAnimationFrame(raf)
  }, [S, stig])
  const [h2, a, b2] = bod === 'rettur' ? [`${RETTIR[rettur].nafn} kemur niður`, RETTIR[rettur].lysing, ''] : BOD[bod]
  const blad = opid ? <Lokablad S={S} aftur={aftur} /> : <><h2>{stig === 'lok' ? LOKATEXTI[S.M.orsok ?? 'sigur'][0] : h2}</h2>{stig !== 'lok' && <p className="meginmal">{a}</p>}{stig !== 'lok' && b2 && !ny && <p className="meginmal">{b2}</p>}{stig === 'bid' && <div className="takkar"><button type="button" className="adal" onClick={byrja}>Byrja máltíðina</button></div>}</>
  void GALL
  return (
    <Leiksvid {...ramma} lykill={`maltidin${stig === 'bid' ? 'b' : ''}${opid ? 'lok' : ''}`} stadur="Máltíðin" blad={blad}>
      <Canvas key={lota} dpr={SKERPA} camera={{ fov: 28, near: 0.1, far: 80, position: [0, 0, 20] }} gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }} scene={{ environmentIntensity: 0.22 }} role="img" aria-label="Opið þversnið af maga, skeifugörn, gallblöðru og brisi, og hormón sem gerir það sem gastrín, sekretín og CCK gera">
        <Klukkan /><color attach="background" args={['#14040c']} />
        <Suspense fallback={null}><Svid S={S} ganga={ganga} ra={ra} onLok={onLok} /></Suspense>
        <Ljomi styrkur={0.32} throskuldur={0.8} />
      </Canvas>
      <div className={`malthud ${stig}`} ref={hud}>
        <div className="maltflaedi" onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); bendill(e, true) }} onPointerMove={(e) => bendill(e)} onPointerUp={(e) => bendill(e, false)} onPointerCancel={(e) => bendill(e, false)} onPointerLeave={(e) => { if (e.pointerType === 'mouse' && !S.h.nidri) bendill(e) }} />
        <ol className="maltrettir" aria-label="Réttirnir">{RETTIR.map((r, i) => <li key={r.id} className={i < S.M.komid ? (i === S.M.komid - 1 ? 'nu' : 'buid') : ''}>{r.nafn}</li>)}</ol>
        <div className="mlabel" data-k="magi"><b>Maginn</b><span className="mph">pH</span><i data-b="gl" className="bgl"><em>Gastrín</em><u /></i></div>
        <div className="mlabel" data-k="skeif"><b>Skeifugörn</b><span className="mph">pH</span><i data-b="sec" className="bsec"><em>Sekretín</em><u /></i><i data-b="veggur" className="bveg"><em>Veggur</em><u /></i></div>
        <div className="mlabel" data-k="gall"><b>Gallblaðra</b><i data-b="gb" className="bgb"><em>Gall</em><u /></i><i data-b="cck" className="bcck"><em>CCK</em><u /></i></div>
        <div className="mlabel dauf" data-k="bris"><b>Brisið</b></div>
        <div className="mlabel dauf" data-k="portur"><b>Portvörður</b></div>
        <div className="mlabel" data-k="fita"><b>Ómelt fita</b><i data-b="fita" className="bfita"><u /></i></div>
        <div className="maltkvardi" aria-hidden="true"><i /><span>1</span><span>3</span><span>5</span><span>7</span><b>pH</b></div>
        <div className="malttag" data-k="tag"><b /><small /></div>
      </div>
    </Leiksvid>
  )
}
