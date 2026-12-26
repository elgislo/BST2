import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../../components/Smatt'
import { Mal } from '../../components/Mal'
import { Kafa } from '../../heilinn/Kafa'
import '../../heilinn/heilinn.css'
import type { Rammi } from '../../lifur/efni'
import { useFellt } from '../../svid/Blad'
import { HR } from '../../svid/hradi'
import { stokkva } from '../../svid/leid'
import { Leiksvid, Strigi } from '../../svid/Leiksvid'
import { LAUST, useNytt } from '../../svid/Simi'
import { DAGAR, JODLAUST, KULDI, kuldi, hradi, ny, SALT, skref, skvetta, type Lok, type Stada } from './hradi-likan'
import { HITI, klemma, lerp, slaki, SV } from './hrad-form'
import { merkiHrada, teikna, Uppgjor, versta } from './HradFilma'
import Manneskja from './HradManneskja'
import Kirtill from './HradKirtill'
import { Svid, type Salt } from './HradSvid'
import { spilaLag } from './hrad-hljod'
import './hradinn.css'

type Fasi = 'profa' | 'leikur' | 'lok'
type P3 = [number, number, number]
const KIRTILL: Record<'tolva' | 'simi', P3> = { tolva: [3.3, 2.4, 0.3], simi: [0, -0.7, 3] }, SVIF: Record<'tolva' | 'simi', P3> = { tolva: [-1.75, 2.45, 1.1], simi: [-1.25, 0.75, 2.4] }
/** Sleðinn: 0 er ekkert hormón, 0,42 til 0,52 er passlegt og 1 er allt of mikið. */
const urSleda = (v: number) => (v < 0.47 ? (v / 0.47) * 1 : 1 + ((v - 0.47) / 0.53) * 1.55)
const rolegt = matchMedia('(prefers-reduced-motion: reduce)')

/** Það sem gerist utan Reacts: hermunin, merkin og hljóðið. */
interface Bord { sim: Stada; kreista: boolean; sledi: number; t: number; lokT: number }

/** Myndavélin rammar inn það sem skiptir máli, hver sem lögun skjásins er. */
function Myndavel({ kassi, plass }: { kassi: { x: [number, number]; y: [number, number] }; plass: (b: number, h: number) => [number, number, number, number] }) {
  const { camera, size, controls } = useThree(), c = useRef<{ x: number; y: number; d: number } | null>(null), hall = useRef({ x: 0, y: 0 })
  useEffect(() => { const f = (e: PointerEvent) => { if (e.pointerType === 'mouse') hall.current = { x: e.clientX / innerWidth - 0.5, y: e.clientY / innerHeight - 0.5 } }; addEventListener('pointermove', f); return () => removeEventListener('pointermove', f) }, [])
  useEffect(() => { const k = controls as { enabled?: boolean } | null; if (k) k.enabled = false; return () => { if (k) k.enabled = true } }, [controls])
  const sj = useRef({ x: 0, y: 0 })
  // Myndavél rammans hliðrar myndinni eftir að merkin hafa lesið staðinn. Hér er ein myndavél og hliðrunin því tekin af.
  useEffect(() => { const k = camera as Partial<THREE.PerspectiveCamera>; k.setViewOffset = () => {}; return () => { delete k.setViewOffset } }, [camera])
  // Á eftir stýringunni (-1) og á undan merkjunum (0), svo merkin sitji rétt.
  useFrame(() => {
    const k = camera as THREE.PerspectiveCamera, [l, t, r, b] = plass(size.width, size.height), pb = Math.max(80, r - l), ph = Math.max(80, b - t), TAN = Math.tan((k.fov * Math.PI) / 360)
    const px = Math.max((kassi.x[1] - kassi.x[0]) / pb, (kassi.y[1] - kassi.y[0]) / ph), d = (px * size.height) / (2 * TAN)
    const mx = (kassi.x[0] + kassi.x[1]) / 2 - ((l + r) / 2 - size.width / 2) * px, my = (kassi.y[0] + kassi.y[1]) / 2 + ((t + b) / 2 - size.height / 2) * px
    const q = (c.current ??= { x: mx, y: my, d }), a = slaki(4, HR.raun); q.x += (mx - q.x) * a; q.y += (my - q.y) * a; q.d += (d - q.d) * a
    const s = sj.current, st = rolegt.matches ? 0 : 1; s.x += (hall.current.x * st - s.x) * slaki(3, HR.raun); s.y += (hall.current.y * st - s.y) * slaki(3, HR.raun)
    k.clearViewOffset(); k.position.set(q.x + s.x * 1.5, q.y + 0.12 * q.d - s.y * 0.8, q.d); k.lookAt(q.x, q.y, 0); k.updateMatrixWorld()
  }, -0.5)
  return null
}

/** Skjátextinn meðan á leiknum stendur. Einn í einu og aðeins þegar hann segir eitthvað nýtt. */
function skjatexti(s: Stada, kreist: boolean): string {
  if (!s.jod && s.t >= SALT) return 'Joðsaltið er komið. Smelltu á það nokkrum sinnum.'
  if (!s.jod && s.t > JODLAUST + 1.2) return 'Joðið er búið. Kirtillinn stækkar en nær ekki að búa til hormón.'
  if (s.skvett && s.jod && s.t < SALT + 9) return 'Joðið er komið aftur í kirtilinn. Nú má kreista.'
  if (kreist && s.tsh < 0.35) return 'TSH er þagnað. Blóðið er þegar fullt af hormóni.'
  if (s.bruni > 0.3) return 'Allt æðir áfram. Bíddu, hormónið er lengi að fara.'
  if (s.syfja > 0.3) return s.tsh > 1.1 ? 'Allt er að hægja á sér. Kreistu.' : 'Allt er hægt en hormónið er á leiðinni.'
  if (s.t > KULDI[0] - 2 && s.t < KULDI[0] + 5) return 'Það kólnar. Nú þarf líkaminn meiri bruna.'
  if (!s.kreist.length) return 'Bleiku boðin eru TSH. Þegar þau hamast vantar hormón.'
  if (s.t - s.kreist[0].t < 4.5) return 'Hormónið er lagt af stað. Áhrifin byrja eftir 2 til 3 daga.'
  return ''
}

function Stjorn({ bord, fasi, rot, filma, onTexti, onSalt, onLok, losad, spa, hljod, onAbending }: { bord: { current: Bord }; fasi: Fasi; rot: { current: HTMLDivElement | null }; filma: { current: HTMLCanvasElement | null }; onTexti: (t: string) => void; onSalt: (s: Salt) => void; onLok: (l: Lok) => void; losad: { n: number }; spa: boolean; hljod: boolean; onAbending: (a: boolean) => void }) {
  const sidast = useRef({ t: '', salt: '' as string, ab: null as boolean | null, lokid: false, teiknad: 0 })
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), b = bord.current, s = b.sim, S = SV, e = rot.current; b.t += dt
    if (fasi === 'leikur') { skref(s, dt, b.kreista); losad.n += s.losad }
    const profa = fasi === 'profa', X = profa ? urSleda(b.sledi) : s.X
    S.X += (X - S.X) * slaki(profa ? 5 : 30, dt); S.bid = profa ? 0 : s.bid + s.leid.reduce((a, l) => a + l[1], 0); S.kuldi += ((profa ? 0 : kuldi(s.t)) - S.kuldi) * slaki(3, dt)
    S.kreist = fasi === 'leikur' && b.kreista ? 1 : 0; S.staerd += ((profa ? 1 : s.staerd) - S.staerd) * slaki(6, dt); S.fordi = profa ? 1 : s.fordi; S.tsh = profa ? Math.max(0, 2 - S.X * 1.2) : fasi === 'lok' ? 0 : s.tsh; S.jod = profa || s.jod ? 1 : 0; S.skvetta = Math.max(0, S.skvetta - dt * 1.6)
    let r = hradi(S.X); b.lokT = fasi === 'lok' ? b.lokT + dt : 0
    if (fasi === 'lok') { if (s.lok === 'haegt') r = lerp(r, 0.13, klemma(b.lokT)); if (s.lok === 'hratt') r = b.lokT < 1.7 ? 3.4 : lerp(3.4, 0.75, klemma((b.lokT - 1.7) * 1.4)) }
    S.sofin += ((fasi === 'lok' && s.lok === 'haegt' ? 1 : 0) - S.sofin) * slaki(1.6, dt); S.orproem += ((fasi === 'lok' && s.lok === 'hratt' && b.lokT > 1.7 ? 1 : 0) - S.orproem) * slaki(2.5, dt)
    S.r += (r - S.r) * slaki(4, dt); S.W += dt; S.T += dt * S.r
    const hiti = profa ? klemma((S.X - 1) * (S.X > 1 ? 0.8 : 1.1), -1) : fasi === 'lok' && s.lok === 'hratt' ? 1 : s.hiti; HITI.value += (hiti - HITI.value) * slaki(2, dt)
    if (hljod && dt > 0) spilaLag(dt, S.r)
    const M = sidast.current
    if (e) {
      const st = e.style, L = fasi === 'lok'
      st.setProperty('--s', String(L ? (s.lok === 'haegt' ? lerp(0.5, 0.14, klemma(b.lokT - 1)) : 0) : klemma((s.syfja - 0.12) * 0.72))); st.setProperty('--b', String(L ? (s.lok === 'hratt' ? 0.55 : 0) : profa ? 0 : klemma(s.bruni * 1.1 - 0.05))); st.setProperty('--f', String(klemma((S.r - 1.9) / 1.2)))
      const h = e.querySelector('.hrad-tala'); if (h) { const t = merkiHrada(S.r); if (h.textContent !== t) h.textContent = t } const i = e.querySelector('.hrad-merki'); if (i) { const t = S.r > 1.6 ? '▶▶' : S.r < 0.6 ? '▎▶' : '▶'; if (i.textContent !== t) i.textContent = t }
      st.setProperty('--puls', `${50 + 44 * klemma((S.r - 1) / 1.6 - 0.9 * Math.max(0, 1 - S.r), -1)}%`); st.setProperty('--hiti', `${50 + 44 * klemma(HITI.value, -1)}%`); st.setProperty('--thyngd', `${50 + 44 * klemma(s.thyngd * 1.3, -1)}%`)
      const v = e.querySelector('.hrad-vika'); if (v) { const t = `Vika ${Math.min(9, Math.floor(s.t / 7) + 1)} af 9`; if (v.textContent !== t) v.textContent = t }
    }
    if (filma.current && b.t - M.teiknad > 0.03) { teikna(filma.current, s, { spa }); M.teiknad = b.t }
    const gat = e?.querySelector<HTMLCanvasElement>('.hrad-gat'); if (gat) brenna(gat, fasi === 'lok' && s.lok === 'hratt' ? b.lokT : 0)
    const t = fasi === 'leikur' ? skjatexti(s, b.kreista) : ''; if (t !== M.t) { M.t = t; onTexti(t) }
    const sa: Salt = profa || s.jod ? 'a-bordi' : s.t >= SALT ? 'komid' : 'tomt'; if (sa !== M.salt) { M.salt = sa; onSalt(sa) }
    const ab = fasi === 'leikur' && !s.kreist.length; if (ab !== M.ab) { M.ab = ab; onAbending(ab) }
    if (fasi === 'leikur' && s.lok && !M.lokid) { M.lokid = true; onLok(s.lok) } if (fasi !== 'leikur') M.lokid = false
  })
  return null
}
/** Gat brennur í filmuna: óreglulegur jaðar með glóð sem þenst út og hverfur svo. */
function brenna(c: HTMLCanvasElement, t: number) {
  const x = c.getContext('2d'); if (!x) return
  if (!t || t > 2.6 || rolegt.matches) { if (c.dataset.a) { x.clearRect(0, 0, c.width, c.height); delete c.dataset.a } return }
  const b = (c.width = Math.round(c.clientWidth / 2)), h = (c.height = Math.round(c.clientHeight / 2)); c.dataset.a = '1'
  const k = t < 1.6 ? (t / 1.6) ** 1.8 : 1, R = k * Math.hypot(b, h) * 0.62, form = (s: number, f: number) => { x.beginPath(); for (let i = 0; i <= 90; i++) { const a = (i / 90) * 6.2832, r = R * s * (1 + 0.13 * Math.sin(a * 5 + f) + 0.07 * Math.sin(a * 11 - f * 2) + 0.04 * Math.sin(a * 23 + f)); x.lineTo(b * 0.6 + Math.cos(a) * r, h * 0.45 + Math.sin(a) * r) } x.closePath() }
  x.globalAlpha = t > 1.7 ? Math.max(0, 1 - (t - 1.7) / 0.8) : 1; x.shadowBlur = 0
  form(1.16, 1); x.fillStyle = 'rgba(40,12,4,.75)'; x.fill(); form(1.08, 1.4); x.fillStyle = '#7a2408'; x.fill(); form(1.02, 1.8); x.fillStyle = '#ff7a1c'; x.fill(); form(0.96, 2.1); x.fillStyle = '#ffd98a'; x.fill(); form(0.86, 2.3); x.fillStyle = '#fff8ea'; x.fill()
}

const SP: [string, React.ReactNode][] = [
  ['T4 verður að T3 inni í frumunum', <>Um 93% af því sem kirtillinn losar er T4, með fjögur joðatóm. Í vefjunum missir það eitt joðatóm og verður T3, sem er um fjórum sinnum sterkara. <H b="Gu 907, 910; 314" /></>],
  ['Hvernig kveikir T3 á bruna?', <>Viðtakinn fyrir T3 situr við DNA í frumukjarnanum. Þegar T3 binst honum fara mörg gen í gang og fruman býr til ný prótein. Hvatberum fjölgar og Na⁺-K⁺-dælan vinnur meira, og um leið eykst súrefnisnotkun og varmi. <H b="Gu 910–912" /></>],
  ['Af hverju er töfin svona löng?', <>Meira en 99% af hormónunum eru bundin próteinum í blóðinu og losna hægt þaðan. Um helmingur af T4 í blóðinu fer til frumnanna á hverjum 6 dögum. Inni í frumunum bindast þau aftur próteinum og svo tekur tíma að búa til nýju próteinin. <H b="Gu 909, 910" /><br /><br />Eftir einn stóran skammt af T4 sést ekkert í 2 til 3 daga. Áhrifin eru mest eftir 10 til 12 daga og helmingast svo á um 15 dögum. T3 byrjar að verka eftir 6 til 12 tíma. <H b="Gu 910" /></>],
  ['Af hverju stækkar kirtillinn við joðskort?', <>Án joðs verða hvorki til T3 né T4 og þá er ekkert sem heldur aftur af TSH. Það örvar kirtilinn stanslaust. Hann fyllir eggbúin af þýróglóbúlíni og stækkar, stundum tífalt til tuttugufalt. Það kallast struma. <H b="Gu 917" /></>],
  ['Hvað breytist þegar hormónið er of lítið eða of mikið?', <>Án hormónsins falla grunnefnaskiptin um 40 til 50%. Hjartað slær hægar, þarmarnir hreyfast minna, vöðvarnir slaka hægt á og svefninn getur orðið 12 til 14 tímar á sólarhring. <H b="Gu 907, 913, 917" /><br /><br />Mjög mikið hormón getur aukið grunnefnaskiptin um 60 til 100%. Hjartað slær hraðar, meltingin flýtir sér, fólk svitnar, þolir illa hita og á erfitt með svefn. Hendurnar skjálfa fíngert, 10 til 15 sinnum á sekúndu, og það sést vel á blaði sem liggur á fingrunum. <H b="Gu 907, 913, 916" /></>],
  ['Hvað er einfaldað hér?', <>Ein sekúnda er einn dagur og töfin á T4 fylgir bókinni. Hraðinn á myndinni er ýktur svo hann sjáist. Eðlilegur kirtill geymir hormón til 2 til 3 mánaða, svo joðskortur segir miklu seinna til sín en hér. Kirtillinn stækkar líka hægar. <H b="Gu 909, 910" /> Kuldakastið er ýkt. Kirtillinn þarf nokkrar vikur í kulda til að auka losunina að ráði. Það er best þekkt í dýrum og óvíst hve miklu það munar hjá fólki. <H b="Gu 873, 915" /></>],
]
const LYSING: [number, string, string, string][] = [
  [0.22, 'Allt of lítið', 'Hjartað slær hægt, þarmarnir hreyfast lítið og líkaminn vill bara sofa.', 'Gu 913, 917'],
  [0.4, 'Of lítið', 'Allt tekur aðeins lengri tíma. Líkaminn brennir minna og kólnar.', 'Gu 907; 329'],
  [0.57, 'Passlegt', 'Frumurnar brenna jafnt og boltinn hittir á fótinn.', 'Gu 914'],
  [0.78, 'Of mikið', 'Hjartað og meltingin herða á sér. Líkaminn brennir meiru og hitnar.', 'Gu 912, 913'],
  [2, 'Allt of mikið', 'Hjartað hamast, svitinn sprettur fram og blaðið á hendinni nötrar.', 'Gu 913, 916'],
]

export default function Hradinn({ ramma }: { ramma: Rammi }) {
  const [fasi, setFasi] = useState<Fasi>('profa'), [texti, setTexti] = useState(''), [salt, setSalt] = useState<Salt>('a-bordi'), [ab, setAb] = useState(false), [lok, setLok] = useState<Stada | null>(null), [spa, setSpa] = useState(false), [hljod, setHljod] = useState(false), [lag, setLag] = useState(2), [nr, setNr] = useState(0), [kreist, setKreist] = useState(false)
  const bord = useRef<Bord>({ sim: ny(), kreista: false, sledi: 0.47, t: 0, lokT: 0 }), rot = useRef<HTMLDivElement>(null), filma = useRef<HTMLCanvasElement>(null), losad = useMemo(() => ({ n: 0 }), []), simi = useNytt(), fellt = useFellt(), k = simi ? 'simi' : 'tolva'
  const kreista = useCallback((a: boolean) => { bord.current.kreista = a; setKreist(a) }, [])
  const byrja = () => { bord.current.sim = ny(); kreista(false); setLok(null); setFasi('leikur'); setNr((n) => n + 1) }
  const profa = () => { bord.current.sim = ny(); bord.current.sledi = 0.47; setLag(2); setLok(null); setFasi('profa'); setNr((n) => n + 1) }
  const onLok = useCallback((l: Lok) => { kreista(false); setLok(bord.current.sim); setFasi('lok'); if (l !== 'sigur') setSpa(true) }, [kreista])
  const onSkvetta = useCallback(() => { if (skvetta(bord.current.sim)) SV.skvetta = 1 }, [])
  useEffect(() => { Object.assign(SV, { r: 1, T: 0.4, X: 1, bid: 0.2, kuldi: 0, sofin: 0, orproem: 0, staerd: 1, fordi: 1, tsh: 1, jod: 1, skvetta: 0 }); HITI.value = 0 }, [])
  useEffect(() => {
    if (fasi !== 'leikur') return
    LAUST.blad = simi ? 0 : LAUST.blad
    const bil = (e: KeyboardEvent) => e.key === ' ' || e.key === 'ArrowDown', t = (e: KeyboardEvent) => (e.target as HTMLElement).closest?.('button, a, input') && !(e.target as HTMLElement).closest('.hrad')
    const n = (e: KeyboardEvent) => { if (t(e)) return; if (bil(e)) { e.preventDefault(); kreista(true) } else if ((e.key === 's' || e.key === 'S' || e.key === 'Enter') && !e.repeat) onSkvetta() }, u = (e: KeyboardEvent) => { if (bil(e)) kreista(false) }, s = () => kreista(false)
    addEventListener('keydown', n); addEventListener('keyup', u); addEventListener('blur', s); addEventListener('pointerup', s); addEventListener('pointercancel', s)
    return () => { removeEventListener('keydown', n); removeEventListener('keyup', u); removeEventListener('blur', s); removeEventListener('pointerup', s); removeEventListener('pointercancel', s) }
  }, [fasi, simi, kreista, onSkvetta])
  const plass = useCallback((b: number, h: number): [number, number, number, number] => simi ? (fasi === 'leikur' ? [6, 196, b - 6, h - LAUST.nedst - 66] : [6, 84, b - 6, h - LAUST.nedst - LAUST.blad - (fasi === 'profa' ? 118 : 16)]) : [Math.min(370, b * 0.3) + 72, fasi === 'lok' ? 60 : 34, b - 34, h - (fasi === 'lok' ? 40 : 168)], [simi, fasi])
  const kassi = useMemo(() => ({ x: (simi ? (fasi === 'leikur' ? [-2.05, 2.05] : [-2.2, 2.2]) : fasi === 'profa' ? [-2.75, 2.75] : [-2.65, 4.75]) as [number, number], y: (simi && fasi === 'leikur' ? [-2.6, 4.85] : [-0.35, 4.95]) as [number, number] }), [simi, fasi])
  const L = LYSING[lag], v = lok && versta(lok), prosent = lok ? Math.round((lok.rett / DAGAR) * 100) : 0

  const tengt = <div className="hrad-tengt">{([['Vanvirkur skjaldkirtill', '/sjukdomar/skjaldkirtill'], ['Ofvirkur skjaldkirtill', '/sjukdomar/graves'], ['Levótýroxín', '/lyf/levotyroxin'], ['Afturvirknin', '/kirtlar/as']] as const).map(([t, s]) => <button key={s} type="button" onClick={() => stokkva(s)}>{t}</button>)}</div>
  const blad = fasi === 'profa' ? <>
    <h2>Hraðinn</h2><Mal>T3 og T4 úr skjaldkirtlinum ráða hve hratt líkaminn gengur. Færðu sleðann og sjáðu allt fylgja með. <H b="Gu 907, 911" /></Mal>
    <div><h3 className="lidan">{L[1]}</h3><Mal>{L[2]} <H b={L[3]} /></Mal></div>
    <div className="takkar"><button type="button" className="adal" onClick={byrja}>Spila</button></div>
    <Kafa sp={SP} /></>
    : fasi === 'leikur' ? <><h2>Hraðinn</h2><Mal>Kreistu kirtilinn þegar TSH hamast og haltu línunni á græna bandinu í níu vikur. Ein sekúnda er einn dagur.</Mal><div className="takkar"><button type="button" onClick={profa}>Hætta</button></div></>
      : lok && <>
        <h2>{lok.lok === 'sigur' ? (prosent > 85 ? 'Níu vikur á réttum hraða' : 'Níu vikur, með smá hiksta') : lok.lok === 'haegt' ? (lok.jod ? 'Líkaminn sofnaði' : 'Ekkert joð, ekkert hormón') : 'Filman brann yfir'}</h2>
        <Mal>{lok.lok === 'sigur' ? <>Hraðinn var réttur {Math.round(lok.rett)} daga af {DAGAR}. Þannig vinnur heilbrigður líkami alla daga: TSH eykst þegar vantar og dofnar þegar nóg er komið. <H b="Gu 914, 915" /></>
          : lok.lok === 'haegt' ? (lok.jod ? <>Of lítið hormón. Áhrifin koma dögum eftir að þú kreistir, svo það er of seint að byrja þegar allt er orðið hægt. <H b="Gu 910" /></> : <>TSH hamaðist og kirtillinn stækkaði, en án joðs verða hvorki til T3 né T4. Saltið hefði bjargað því. <H b="Gu 917" /></>)
            : <>Of mikið hormón í einu.{v && (v.kreist < 1.5 && v.mest > 1.2 ? <> Þú kreistir næstum stanslaust frá byrjun og áhrifin hrönnuðust upp dögum síðar.</> : <> Þú kreistir mest í kringum dag {Math.round(v.kreist)} en áhrifin voru mest á degi {Math.round(v.topp)}.</>)} Það sem er farið af stað verður ekki stöðvað. <H b="Gu 910" /></>}</Mal>
        <Uppgjor s={lok} />
        <div className="takkar"><button type="button" className="adal" onClick={byrja}>{lok.lok === 'sigur' ? 'Spila aftur' : 'Reyna aftur'}</button><button type="button" onClick={profa}>Prófa hraðann</button></div>
        {lok.lok !== 'sigur' && <Mal className="smatt">Næst sýnir punktalínan á filmunni það sem er á leiðinni.</Mal>}
        {tengt}<Kafa sp={[SP[2], SP[3], SP[5]]} /></>

  return (
    <Leiksvid {...ramma} lykill={`hradinn${fasi}${nr}`} stadur="Hraðinn" blad={blad} simablad={fasi === 'leikur' ? <></> : undefined}>
      <div className={`hrad ${fasi} ${kreist ? 'kreist' : ''}`} ref={rot} onPointerDown={(e) => { if (fasi === 'leikur' && e.target instanceof HTMLCanvasElement && !e.button) kreista(true) }} onContextMenu={(e) => { if (fasi === 'leikur') e.preventDefault() }}>
        <Strigi horn={{ fra: [0, 3, 16], a: [0, 2.3, 0] }} bakgrunnur="#1c1016" ljomi={0.32} maela={false} max={60} lysing="Manneskja borðar graut og heldur bolta á lofti. Hjartað, lungun og meltingin sjást í gegnum bolinn og allt gengur á þeim hraða sem skjaldkirtilshormónin ráða.">
          <Suspense fallback={null}>
            <Stjorn bord={bord} fasi={fasi} rot={rot} filma={filma} onTexti={setTexti} onSalt={setSalt} onLok={onLok} losad={losad} spa={spa} hljod={hljod} onAbending={setAb} />
            <Myndavel kassi={kassi} plass={plass} />
            <Manneskja /><Svid salt={salt} svif={SVIF[k]} simi={simi} onSkvetta={onSkvetta} />
            {fasi !== 'profa' && !(simi && fasi === 'lok') && <Kirtill stadur={KIRTILL[k]} staerd={simi ? 3 : 3.5} abending={ab} losad={losad} />}
          </Suspense>
        </Strigi>
        <div className="hrad-yfir">
          <div className="hrad-rondur" /><div className="hrad-hiti" /><div className="hrad-lok efra" /><div className="hrad-lok nedra" /><canvas className="hrad-gat" aria-hidden="true" />
          {fasi === 'leikur' && <><div className="hrad-filma"><div className="hrad-spilari"><span><i className="hrad-merki">▶</i><span className="hrad-tala">1,0×</span></span><small className="hrad-vika">Vika 1 af 9</small></div><canvas ref={filma} role="img" aria-label="Filmuræma með græna bandinu sem hraðinn á að halda sig á" /><div className="hrad-maelar">{([['Púls', 'puls'], ['Hiti', 'hiti'], ['Þyngd', 'thyngd']] as const).map(([t, i]) => <div key={i}><span>{t}</span><i><u style={{ left: `var(--${i}, 50%)` }} /></i></div>)}</div></div>
            <div className="hrad-texti" aria-live="polite">{texti && <span key={texti}>{texti}</span>}</div><button type="button" className="hrad-leynt" onKeyDown={(e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); kreista(true) } }} onKeyUp={() => kreista(false)}>Kreista kirtilinn, haltu bilslánni inni</button></>}
          {fasi === 'profa' && <div className={`hrad-spola ${simi && !fellt ? 'falin' : ''}`}><b><span className="hrad-tala">1,0×</span></b><label><span><em>Of lítið hormón</em><em>Of mikið</em></span><input type="range" min="0" max="1" step="0.005" defaultValue="0.47" key={nr} aria-label="Magn T3 og T4" aria-valuetext={L[1]} onInput={(e) => { const x = +e.currentTarget.value; bord.current.sledi = x; setLag(LYSING.findIndex((l) => x < l[0])) }} /></label></div>}
          {(fasi !== 'leikur' || !simi) && <button type="button" className="hrad-tonn" aria-pressed={hljod} onClick={() => setHljod(!hljod)}>♪ Lag</button>}
        </div>
      </div>
    </Leiksvid>
  )
}
