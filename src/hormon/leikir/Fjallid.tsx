import { Suspense, useEffect, useMemo, useRef, useState, type PointerEvent, type RefObject } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../../components/Mal'
import { H } from '../../components/Smatt'
import { Kafa } from '../../heilinn/Kafa'
import { Ljomi, SKERPA } from '../../hjarta/Ljomi'
import type { Rammi } from '../../lifur/efni'
import { setjaFellt } from '../../svid/Blad'
import { Klukkan } from '../../svid/hradi'
import { stokkva } from '../../svid/leid'
import { Leiksvid } from '../../svid/Leiksvid'
import { useNytt } from '../../svid/Simi'
import { Garpur } from './FjallGarpur'
import { Fjallsvid, Myndavel } from './FjallLand'
import { Mergur } from './FjallMergur'
import { LB, LH, nystada, utlit, type Leikstada, type Utlit } from './fjall-leid'
import { aLeidinni, BUDIR, dagur, HALF, kraftur, leggjaAf, LOKADAGUR, lokid, nytt, SIROP, skref, snerta, tharf, type Fasi, type Fjall } from './fjall-likan'
import './fjall.css'

const kla = (x: number) => x.toFixed(1).replace('.', ','), metrar = (h: number) => `${Math.round(h / 10) * 10}`.replace(/(\d)(\d{3})$/, '$1.$2')
type Bod = 'byrja' | 'leid' | 'glas' | 'nog' | 'vedur' | 'sirop'
/** Síminn sýnir aðeins fyrri setninguna. */
const BOD: Record<Bod, string[]> = {
  byrja: ['Þú ert EPO', 'Strjúktu yfir ungu frumurnar áður en þær deyja.'],
  leid: ['Þær eru á leiðinni', 'Þær skila sér í blóðið eftir fimm daga eða meira.'],
  glas: ['Fylgstu með glasinu', 'Fáninn sýnir hvað þarf í næstu búðir.', 'Ef rauðkornin verða of mörg breytist blóðið í síróp.'],
  nog: ['Nóg er á leiðinni', 'Láttu nokkrar frumur eiga sig.', 'Röndótti hlutinn í glasinu er enn í mergnum.'],
  vedur: ['Óveður í aðsigi', 'Dagarnir eru að klárast.'],
  sirop: ['Blóðið er að þykkna', 'Hjartað streðar. Ekki snerta fleiri frumur.'],
}
const TAL: Record<string, string[]> = {
  bid: ['Úff, þunnt loft hérna.'], budir: ['Kakó og bið.', 'Geitin starir á mig.', 'Eru rauðkornin ekki að koma?', 'Fínt útsýni samt.'], ganga: ['Þramm, þramm!', 'Létt í dag!', 'Hæ, geit.'], hratt: ['Ég er óstöðvandi!'], modur: ['Púff … púff …', 'Fæturnir eru úr blýi.', 'Aðeins … að anda …'],
  sir: ['Hjartað hamast.', 'Er blóðið mitt síróp?'], rennur: ['Úúúíííí!'], hufa: ['Húfan mín!'], sigur: ['Jááá! … Hæ, geit.'], thyrla: ['Ég get alveg gengið!'], lent: ['Þetta var viljandi.', 'Áts.'],
}

/** Rekur hermunina áfram og hreyfir EPO. Er á undan öllu öðru í hverjum ramma. */
function Stjorn({ L, lyklar, onBod, onLok }: { L: Leikstada; lyklar: RefObject<Set<string>>; onBod: (b: Bod) => void; onLok: (f: Fasi) => void }) {
  const bod = useRef<Bod>('byrja'), bid = useRef(0)
  useFrame((_, dt0) => {
    const F = L.F, dt = Math.min(dt0, 0.1), e = L.epo, k = lyklar.current
    L.atvik = []
    if (dt > 0) {
      const lx = (k.has('ArrowRight') || k.has('d') ? 1 : 0) - (k.has('ArrowLeft') || k.has('a') ? 1 : 0), ly = (k.has('ArrowUp') || k.has('w') ? 1 : 0) - (k.has('ArrowDown') || k.has('s') ? 1 : 0)
      if (lx || ly) { e.virkt = true; e.tx = THREE.MathUtils.clamp(e.tx + lx * dt * 1.25, -HALF, HALF); e.ty = THREE.MathUtils.clamp(e.ty + ly * dt * 1.1, 0.1, 0.98) }
      // Áður en þú tekur við sveimar EPO við frumurnar og sýnir handtakið.
      if (!e.virkt && F.fasi === 'bid') { bid.current += dt; const w = bid.current * 1.5; e.tx = 0.02 + 0.36 * Math.sin(w); e.ty = 0.62 + 0.06 * Math.cos(w * 2) }
      const x0 = e.x, y0 = e.y, m = 1 - Math.exp(-dt * 24); e.x += (e.tx - e.x) * m; e.y += (e.ty - e.y) * m; e.vx = (e.x - x0) / dt; e.vy = (e.y - y0) / dt
      const n = Math.max(1, Math.ceil(Math.hypot(e.x - x0, e.y - y0) / 0.05)); let b = 0
      if (e.virkt) for (let i = 1; i <= n; i++) b += snerta(F, x0 + ((e.x - x0) * i) / n, y0 + ((e.y - y0) * i) / n, 0.062, e.vx, e.vy)
      if (b) e.pulsar = 1
      for (let r = dt; r > 0; r -= 1 / 60) skref(F, Math.min(r, 1 / 60))
    }
    L.atvik = F.atvik; F.atvik = []
    for (const a of L.atvik) { if (a.t === 'hufa') { L.hufuT = 0; L.hristir = 1 } if (a.t === 'lok') { onLok(F.fasi); L.hristir = F.fasi === 'sigur' ? 0 : 1 } }
    if (lokid(F)) L.lokT += dt
    const d = dagur(F), spa = F.hct + aLeidinni(F), nu: Bod = F.fasi === 'bid' || !F.bjorg.length ? 'byrja' : F.hct > SIROP - 1.5 ? 'sirop' : spa > SIROP - 1 ? 'nog' : d > LOKADAGUR - 9 ? 'vedur' : F.fyrstaUt >= 0 ? 'glas' : 'leid'
    if (nu !== bod.current) { bod.current = nu; onBod(nu) }
  }, -2)
  return null
}

const GB = 30, GT = 72, gy = (p: number) => 100 - (100 * (Math.min(GT, Math.max(GB, p)) - GB)) / (GT - GB)
/** Glas með blóði eins og úr skilvindu: rauða súlan er blóðkornaskilin og röndótti hlutinn það sem er enn í mergnum. */
function Glas({ r }: { r: RefObject<SVGSVGElement | null> }) {
  return <svg ref={r} className="fjallglas" viewBox="0 0 44 128" role="img" aria-label="Blóðkornaskil">
    <defs><linearGradient id="fjgl" x1="0" x2="1"><stop offset="0" stopColor="#8a0f18" /><stop offset=".35" stopColor="#e2343a" /><stop offset="1" stopColor="#96121b" /></linearGradient><linearGradient id="fjpl" x1="0" x2="1"><stop offset="0" stopColor="#b98a3a" /><stop offset=".35" stopColor="#ffe0a0" /><stop offset="1" stopColor="#c29444" /></linearGradient>
      <pattern id="fjrond" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#e2343a" opacity=".28" /><rect width="3" height="6" fill="#ff5a55" /></pattern><clipPath id="fjclip"><path d="M13 4h18v98a9 9 0 0 1-18 0z" /></clipPath></defs>
    <g clipPath="url(#fjclip)"><rect x="13" y="4" width="18" height="112" fill="url(#fjpl)" opacity=".85" /><rect x="13" y="4" width="18" height={gy(SIROP) + 0} fill="#4a0d22" opacity=".62" /><rect data-h="leid" x="13" width="18" fill="url(#fjrond)" /><rect data-h="raud" x="13" width="18" fill="url(#fjgl)" /><rect data-h="hvit" x="13" width="18" height="1.6" fill="#fff4e6" /></g>
    <path d="M13 2v100a9 9 0 0 0 18 0V2" fill="none" stroke="#fdeee9" strokeOpacity=".75" strokeWidth="1.6" strokeLinecap="round" /><path d="M17 8v88" stroke="#fff" strokeOpacity=".45" strokeWidth="1.6" strokeLinecap="round" />
    <text x="22" y="13" textAnchor="middle" className="fjsir">Síróp</text>
    <g data-h="fani"><path d="M31 0h11M42 0v-9h-9l2.5 3L33-3h9" fill="#ffc45a" stroke="#ffc45a" strokeWidth="1.4" strokeLinejoin="round" /></g>
    <text data-h="tala" x="22" y="125" textAnchor="middle" className="fjtala">45%</text>
  </svg>
}
/** Allt sem er skrifað beint í DOM í hverjum ramma: glasið, dagarnir, hæðin, hnappurinn og talbólan. */
function Maelar({ L, glas, dag, haed, hnapp, tal, linsa }: { L: Leikstada; glas: RefObject<SVGSVGElement | null>; dag: RefObject<HTMLElement | null>; haed: RefObject<HTMLElement | null>; hnapp: RefObject<HTMLButtonElement | null>; tal: RefObject<HTMLSpanElement | null>; linsa: RefObject<HTMLDivElement | null> }) {
  const { camera, size } = useThree(), v = useMemo(() => new THREE.Vector3(), []), s = useRef({ t: 0, tal: '', fl: '', fr: 0, n: -1, hct: 45, spa: 45 })
  useFrame((_, dt) => {
    const F = L.F, q = s.current, g = glas.current, k = Math.min(1, dt * 8), lok = lokid(F); q.t += dt
    if (g) {
      q.hct += (F.hct - q.hct) * k; q.spa += (F.hct + aLeidinni(F) - q.spa) * k
      const e = (n: string) => g.querySelector<SVGElement>(`[data-h="${n}"]`)!, y = 4 + gy(q.hct), y2 = 4 + gy(q.spa), set = (n: string, a: number, b: number) => { e(n).setAttribute('y', String(a)); e(n).setAttribute('height', String(Math.max(0, b - a))) }
      set('raud', y, 118); set('leid', y2, y); e('hvit').setAttribute('y', String(y - 1.4)); e('fani').setAttribute('transform', `translate(0 ${4 + gy(tharf(F.bud + 1))})`); e('fani').style.opacity = F.bud < BUDIR.length - 1 ? '1' : '0'
      const t = `${Math.round(F.hct)}%`; if (e('tala').textContent !== t) e('tala').textContent = t
      g.classList.toggle('haetta', F.hct > SIROP - 1.5); g.classList.toggle('naer', q.spa > SIROP)
    }
    const d = `${Math.floor(dagur(F))}`, h = metrar(F.haed); if (dag.current && dag.current.textContent !== d) dag.current.textContent = d; if (haed.current && haed.current.textContent !== h) haed.current.textContent = h
    const b = hnapp.current; if (b) {
      const ma = F.fasi === 'budir' || F.fasi === 'bid', nog = kraftur(F.hct, BUDIR[Math.min(F.bud + 1, BUDIR.length - 1)]) > 0.42, texti = lok ? '' : ma ? (F.bud === BUDIR.length - 2 ? 'Upp á tindinn' : 'Upp í næstu búðir') : F.fasi === 'rennur' ? 'Úbbs …' : 'Á leiðinni …'
      const i = b.firstElementChild!; if (i.textContent !== texti) i.textContent = texti
      b.disabled = !ma; b.classList.toggle('klar', ma && nog && F.fasi !== 'bid'); b.dataset.vantar = ma && !nog ? '1' : ''
    }
    if (linsa.current) linsa.current.dataset.fasi = F.fasi === 'bid' ? 'bid' : ''
    // Talbólan fylgir höfðinu og skiptir um setningu þegar eitthvað breytist.
    const sir = F.hct > SIROP - 0.5, kr = kraftur(F.hct, F.haed), fl = F.fasi === 'sirop' ? 'thyrla' : F.fasi === 'sigur' ? 'sigur' : F.fasi === 'thunnt' || F.fasi === 'timi' ? (L.garpur.y < 0.56 ? 'lent' : 'rennur') : F.fasi === 'rennur' ? (L.hufuT < 1.1 ? 'hufa' : 'rennur') : sir ? 'sir' : F.fasi === 'ganga' ? (kr < 0.3 ? 'modur' : kr > 0.95 ? 'hratt' : 'ganga') : F.fasi
    if (fl !== q.fl || q.t - q.fr > 6.5) { if (fl !== q.fl || !lok) { q.n++; const u = TAL[fl]; q.tal = u[q.n % u.length]; q.fr = q.t; q.fl = fl } }
    const e = tal.current; if (e) {
      const synt = q.t > 2.2 && (q.t - q.fr < 2.6 || lok); if (e.textContent !== q.tal) e.textContent = q.tal
      v.copy(L.hofud); v.y += 0.12; v.project(camera); const x = ((v.x + 1) / 2) * size.width, y = ((1 - v.y) / 2) * size.height, b = e.offsetWidth / 2, simi = size.width < 760
      e.style.opacity = synt && v.z < 1 ? '1' : '0'; e.style.transform = `translate(${THREE.MathUtils.clamp(x, b + (simi ? 6 : 400), size.width - b - 6)}px,${Math.max(simi ? 100 : 60, y - 8)}px) translate(-50%,-100%)`
    }
  })
  return null
}

/** Blóðkornaskilin dag fyrir dag og strikin þar sem ungri frumu var bjargað. Bilið á milli er tíminn sem þroskinn tekur. */
function Dagarit({ F }: { F: Fjall }) {
  const B = 320, Hh = 116, d1 = Math.max(12, dagur(F)), x = (d: number) => 30 + ((B - 38) * d) / d1, y = (p: number) => 82 - (72 * (Math.min(70, Math.max(28, p)) - 28)) / 42, lina = F.saga.map((s) => `${x(s.d).toFixed(1)},${y(s.hct).toFixed(1)}`).join(' ')
  const a = F.bjorg[0], b = F.fyrstaUt
  return <figure className="fjallrit"><svg viewBox={`0 0 ${B} ${Hh}`} role="img" aria-label={`Blóðkornaskilin fóru úr 45 í ${Math.round(F.hct)}% á ${Math.floor(dagur(F))} dögum`}>
    <rect x="30" y={y(70)} width={B - 38} height={y(SIROP) - y(70)} fill="#e8463f" opacity=".16" /><text x="35" y={y(70) + 10}>síróp</text>
    {[30, 45, 60].map((p) => <g key={p}><path d={`M30 ${y(p)}H${B - 8}`} stroke="#ffe1d7" strokeOpacity=".15" /><text x="25" y={y(p) + 4} textAnchor="end">{p}%</text></g>)}
    {a !== undefined && b > 0 && <><rect x={x(a)} y="86" width={x(b) - x(a)} height="10" fill="#ffc45a" opacity=".22" /><path d={`M${x(b)} ${y(45) + 14}V96`} stroke="#ffc45a" strokeDasharray="2 3" /></>}
    {F.bjorg.map((d, i) => <path key={i} d={`M${x(d)} 86v10`} stroke="#ffc45a" strokeWidth="1.8" />)}<polyline points={lina} fill="none" stroke="#ff5a55" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round" />
    <text x="30" y="110">dagur 0</text><text x={B - 8} y="110" textAnchor="end">dagur {Math.floor(dagur(F))}</text>
  </svg><figcaption><span className="fjr">Blóðkornaskil</span>{F.bjorg.length > 0 && <span className="fjg">Frumu bjargað</span>}</figcaption></figure>
}
const KAFA: [string, React.ReactNode][] = [
  ['Hvar verður EPO til?', <>Um 90% í nýrunum og mest af afganginum í lifrinni. Þegar súrefni vantar í nýrnavefinn eykst HIF-1 og það kveikir á geninu fyrir EPO. Myndunin hefst á mínútum til klukkustundum og er komin í hámark innan sólarhrings. <H b="Gu 416" /></>],
  ['Hvað gerir EPO í mergnum?', <>Það sest á viðtaka á forverum rauðkorna. Fleiri þeirra lifa af, þeir fjölga sér og fara hraðar í gegnum þroskann. Frumurnar skipta sér, fyllast af blóðrauða og kjarninn þéttist og fer. Ungu rauðkornin smjúga svo út í háræðarnar og eru fullþroskuð eftir einn til tvo daga. <H b="Gu 415, 416; GG 1069, 1071" /></>],
  ['Af hverju tekur þetta svona langan tíma?', <>EPO nær hámarki á sólarhring en nánast engin ný rauðkorn sjást í blóðinu fyrr en eftir um fimm daga. Í þunnu lofti hækka blóðkornaskilin þess vegna hægt, á nokkrum vikum, úr 40 til 45% í um 60% að meðaltali. <H b="Gu 416, 529" /></>],
  ['Hvað bjargar fyrstu dagana?', <>Öndunin. Skynjarar í slagæðum finna súrefnisskortinn og öndunin eykst innan sekúndna, mest um 65%. Á nokkrum dögum getur hún orðið um fimmföld. Hjartað dælir líka oft um 30% meira í byrjun en það gengur til baka þegar rauðkornunum fjölgar. <H b="Gu 529" /></>],
  ['Hvers vegna er of mikið hættulegt?', <>Þegar vefirnir fá nóg súrefni minnkar EPO í líkamanum af sjálfu sér, en hér ræður þú því. Eðlilegt blóð er um þrisvar sinnum seigara en vatn. Þegar blóðkornaskilin eru komin í 60 til 70% getur það orðið tíu sinnum seigara. Þá rennur það hægt og hjartað á erfiðara með að dæla því. Of mikið EPO sem lyf hækkar blóðþrýsting og eykur hættu á blóðtöppum, hjartaáfalli og heilablóðfalli. <H b="Gu 165, 417, 421; 338; GG 1071, 1072" /></>],
  ['Gerist þetta hjá fólki á fjöllum?', <>Já, stundum hjá þeim sem dvelja of lengi hátt uppi. Það heitir langvinn háfjallaveiki (chronic mountain sickness). Rauðkornin verða allt of mörg, hægri hluti hjartans stækkar og getur gefið sig. Flestir jafna sig á dögum eða vikum þegar þeir komast neðar. <H b="Gu 530, 531" /></>],
  ['Hvað ef nýrun bila?', <>Þá vantar EPO og blóðleysi fylgir nær alltaf. Það sem verður til annars staðar dugar aðeins í þriðjung til helming þeirra rauðkorna sem líkaminn þarf. <H b="Gu 416" /></>],
]
const LEIDIR: [string, string][] = [['Beinmergurinn', '/sogaedar/liffaeri/0'], ['Blóðið', '/blodid'], ['Nýrun', '/nyrun'], ['Járnskortsblóðleysi', '/sjukdomar/blodleysi'], ['Nýrnabilun', '/sjukdomar/nyrnabilun']]

function Lokablad({ F, aftur }: { F: Fjall; aftur: () => void }) {
  const f = F.fasi, d = Math.floor(dagur(F)), hct = Math.round(F.hct), tof = F.fyrstaUt > 0 && F.bjorg.length ? kla(F.fyrstaUt - F.bjorg[0]) : null
  return <>
    <h2>{f === 'sigur' ? `Á tindinum á degi ${d}` : f === 'sirop' ? 'Blóðið varð að sírópi' : f === 'timi' ? 'Veðrið lokaði fjallinu' : 'Of fá rauðkorn'}</h2>
    <Mal>{f === 'sigur' ? <>Þú bjargaðir {F.bjorg.length} ungum frumum og blóðkornaskilin fóru úr 45 í {hct}%. Fyrstu rauðkornin komu út í blóðið {tof} dögum eftir að þú snertir fyrstu frumuna. <H b="Gu 416, 529" /></>
      : f === 'sirop' ? <>Blóðkornaskilin voru komin í {hct}% og fleiri korn á leiðinni. Svo þykkt blóð rennur hægt og vöðvarnir fá minna súrefni, þótt rauðkornin séu nóg. Þyrlan sótti göngumanninn. <H b="Gu 165, 531" /></>
        : f === 'timi' ? <>Hann komst í {metrar(F.fra)} metra með {hct}% blóðkornaskil. Rauðkornin sem vantaði hefðu þurft að leggja af stað að minnsta kosti fimm dögum fyrr. <H b="Gu 416" /></>
          : <>Blóðkornaskilin enduðu í {hct}%. {F.bjorg.length < 6 ? 'Án EPO verða fá ný rauðkorn til en þau gömlu halda áfram að eyðast, og þunnt blóð í þunnu lofti ber lítið súrefni.' : 'Rauðkornin voru of fá fyrir svona þunnt loft og vöðvarnir fengu ekki nóg súrefni.'} Göngumaðurinn fór niður á rassinum. <H b="Gu 417; 338" /></>}</Mal>
    <div className="takkar"><button type="button" className="adal" onClick={aftur}>{f === 'sigur' ? 'Aftur á fjallið' : 'Reyna aftur'}</button></div>
    <Dagarit F={F} />
    <Mal className="smatt">Hér sérðu bara þátt EPO. Fyrstu viðbrögðin við þunnu lofti eru hraðari öndun. EPO ýtir frumunum ekki heldur bindst þeim og þær sjá um afganginn. Fjallið, gönguhraðinn, þrekið og mörkin þar sem blóðið verður að sírópi eru valin fyrir leikinn. <H b="Gu 529; GG 1069" /></Mal>
    <Kafa sp={KAFA} />
    <div className="takkar fjallleidir">{LEIDIR.map(([n, s]) => <button key={s} type="button" onClick={() => stokkva(s)}>{n}</button>)}</div>
  </>
}

const useStaerd = () => { const [s, setS] = useState(() => [innerWidth, innerHeight]); useEffect(() => { const f = () => setS([innerWidth, innerHeight]); addEventListener('resize', f); return () => removeEventListener('resize', f) }, []); return s }

export default function Fjallid({ ramma }: { ramma: Rammi }) {
  const [lota, setLota] = useState(0), [bod, setBod] = useState<Bod>('byrja'), [lok, setLok] = useState<Fasi | null>(null), [opid, setOpid] = useState(false), ny = useNytt(), [w, h] = useStaerd(), u: Utlit = utlit(w, h)
  const L = useMemo(() => nystada(nytt()), [lota]), lyklar = useRef(new Set<string>()), linsa = useRef<HTMLDivElement>(null)
  const glas = useRef<SVGSVGElement>(null), dag = useRef<HTMLElement>(null), haed = useRef<HTMLElement>(null), hnapp = useRef<HTMLButtonElement>(null), tal = useRef<HTMLSpanElement>(null)
  const aftur = () => { setLok(null); setOpid(false); setBod('byrja'); setLota((n) => n + 1); if (ny) setjaFellt(true) }
  // Spjaldið með niðurstöðunni bíður þar til atriðið á fjallinu er búið að njóta sín.
  useEffect(() => { if (!lok) return; const id = setTimeout(() => { setOpid(true); if (ny) requestAnimationFrame(() => setjaFellt(false)) }, lok === 'sigur' ? 2600 : 3400); return () => clearTimeout(id) }, [lok, ny])
  useEffect(() => {
    if (import.meta.env.DEV) Object.assign(window, { FJALL: L })
    const n = (e: KeyboardEvent) => { if ((e.target as Element).closest?.('button, a, input, dialog') && e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return; if (e.key.startsWith('Arrow') || 'wasd'.includes(e.key)) { lyklar.current.add(e.key); if (!lokid(L.F)) e.preventDefault() } else if (e.key === ' ' && !lokid(L.F)) { e.preventDefault(); leggjaAf(L.F) } }
    const upp = (e: KeyboardEvent) => lyklar.current.delete(e.key), blur = () => lyklar.current.clear()
    addEventListener('keydown', n); addEventListener('keyup', upp); addEventListener('blur', blur)
    return () => { removeEventListener('keydown', n); removeEventListener('keyup', upp); removeEventListener('blur', blur) }
  }, [L])
  const faera = (e: PointerEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(), fing = e.pointerType === 'touch' ? 26 : 0; L.epo.virkt = true; L.epo.tx = THREE.MathUtils.clamp((e.clientX - r.left - r.width / 2) / u.lp, -HALF, HALF); L.epo.ty = THREE.MathUtils.clamp(0.5 - (e.clientY - fing - r.top - r.height / 2) / u.lp, 0.1, 0.99) }
  const lb = u.lp * LB, lh = u.lp * LH, gb = u.simi ? 46 : 68, topp = u.ly - lh / 2, vinstri = u.lx - lb / 2, [h2, ...x] = BOD[bod]
  return (
    <Leiksvid {...ramma} lykill={`fjallid${opid ? 'lok' : ''}`} blad={opid ? <Lokablad F={L.F} aftur={aftur} /> : <><h2>{lok ? { sigur: 'Tindinum er náð!', sirop: 'Hjartað ræður ekki við þetta', thunnt: 'Loftlaus!', timi: 'Óveðrið er komið' }[lok as string] : h2}</h2>{!lok && x.map((t) => <p key={t} className="meginmal">{t}</p>)}</>}>
      <Canvas key={lota} shadows dpr={SKERPA} camera={{ fov: 32, near: 0.1, far: 220 }} gl={{ antialias: false, toneMapping: THREE.ACESFilmicToneMapping }} scene={{ environmentIntensity: 0.2 }} role="img" aria-label="Göngumaður á leið upp á tind og nærmynd af beinmergnum í honum">
        <Klukkan /><color attach="background" args={['#241f52']} />
        <Stjorn L={L} lyklar={lyklar} onBod={setBod} onLok={setLok} /><Myndavel L={L} />
        <Suspense fallback={null}><Fjallsvid L={L} /><Garpur L={L} /><Mergur L={L} /></Suspense>
        <Maelar L={L} glas={glas} dag={dag} haed={haed} hnapp={hnapp} tal={tal} linsa={linsa} /><Ljomi styrkur={0.22} throskuldur={1} />
      </Canvas>
      <span className="fjalltal" ref={tal} aria-hidden="true" />
      <div className={`fjallhud ${lok ? 'lokid' : ''} ${opid ? 'opid' : ''}`}>
        <div ref={linsa} className="fjalllinsa" style={{ left: vinstri, top: topp, width: lb, height: lh }} onPointerDown={(e) => { if (e.pointerType === 'touch') e.currentTarget.setPointerCapture(e.pointerId); faera(e) }} onPointerMove={faera}>
          <i className="fjalldagar" style={{ top: 0.2 * u.lp + (lh - u.lp) / 2, height: 0.55 * u.lp }}><b>0</b><em>dagar</em><b>5</b></i>
        </div>
        <div className="fjallglaskassi" style={{ left: vinstri - gb, top: topp + 4, width: gb - 4, height: lh - 8 }}><Glas r={glas} /></div>
        <div className="fjallrod" style={{ left: vinstri - gb + 4, width: lb + gb - 4, top: topp - 52 }}>
          <p><span>Dagur <b ref={dag as RefObject<HTMLElement>}>0</b><small> af {LOKADAGUR}</small></span><span><b ref={haed as RefObject<HTMLElement>}>3.000</b> m</span></p>
          <button type="button" ref={hnapp} className="fjallupp" onClick={() => { leggjaAf(L.F) }}><span>Upp í næstu búðir</span></button>
        </div>
      </div>
    </Leiksvid>
  )
}

