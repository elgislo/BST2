import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import './eyra.css'
import { MJO } from './Eyra'
import { Augu, BOGAR, EYRAX, Hofud, Kupa, speglun, VM, Voelundur } from './Hofud'

type As = 'snua' | 'kinka' | 'halla'
interface Stada { hradi: number; svif: number; w: THREE.Vector3; fl: number[]; c: number[]; fi: number[]; auga: THREE.Vector3; horn: number; t: number }
const K = 4
const HAMARK = 1.9, ASAR = [...BOGAR.map((b) => b.as), ...BOGAR.map((b) => speglun(b.as))]
const nyr = (): Stada => ({ hradi: 0, svif: 0, w: new THREE.Vector3(), fl: Array(6).fill(0), c: Array(6).fill(0), fi: Array(6).fill(0), auga: new THREE.Vector3(), horn: 0, t: 0 })
/** Boð á sekúndu í hverri hárfrumu, um 100 í hvíld. */
const bod = (c: number) => Math.max(0, Math.min(400, 100 + (c > 0 ? 260 : 170) * c))
export type Punktur = [number, number, number]

function Vokvi({ i, s }: { i: number; s: React.RefObject<Stada> }) {
  const b = BOGAR[i % 3], p = useMemo(() => b.ferill.getSpacedPoints(200), [b]), N = 34
  return <Agnir n={N} litur={b.litur} r={0.017} ljos={0.9} f={(k, _t, o) => { const u = (((k + slembi(k, 4) * 0.7) / N + s.current!.fi[i]) % 1 + 1) % 1, q = u * 199, n = Math.floor(q); o.position.copy(p[n]).lerp(p[n + 1], q - n); o.position.x += 0.035 * (slembi(k, 1) - 0.5); o.position.y += 0.035 * (slembi(k, 2) - 0.5); o.position.z += 0.035 * (slembi(k, 3) - 0.5) }} />
}
function Hreyfing({ ax, att, kyrr, s, onM }: { ax: As; kyrr: boolean; att: -1 | 0 | 1; s: React.RefObject<Stada>; onM: (p: Punktur, c: number) => void }) {
  const g = useRef<THREE.Group>(null), e = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), S = s.current!; S.t += dt; const fyrir = S.horn
    if (ax === 'snua') { S.hradi += ((att ? -att * HAMARK : 0) - S.hradi) * Math.min(1, dt * 3.5); S.horn += S.hradi * dt }
    else { S.svif += ((att ? 1 : 0) - S.svif) * Math.min(1, dt * 2); S.hradi += dt * 2.1; S.horn = 0.42 * S.svif * Math.sin(S.hradi) }
    const w = dt > 0 ? (S.horn - fyrir) / dt : 0; S.w.set(ax === 'kinka' ? w : 0, ax === 'snua' ? w : 0, ax === 'halla' ? w : 0)
    e.set(0, 0, 0)
    for (let i = 0; i < 6; i++) { const m = S.w.dot(ASAR[i]), rel = m - S.fl[i]; S.fl[i] += rel * Math.min(1, dt / 1.1); S.fi[i] -= rel * dt * 0.16; S.c[i] += (rel / (HAMARK * 0.75) - S.c[i] / 6.5) * dt; if (dt === 0) continue; if (i < 3) e.addScaledVector(ASAR[i], S.c[i]) }
    // Augun fara jafn hratt á móti og stökkva til baka þegar þau komast ekki lengra.
    S.auga.addScaledVector(e, -HAMARK * 0.9 * dt).multiplyScalar(1 - dt * 0.25); if (S.auga.length() > 0.42) S.auga.multiplyScalar(-0.35)
    g.current?.rotation.set(ax === 'kinka' ? S.horn : 0, ax === 'snua' ? S.horn : 0, ax === 'halla' ? S.horn : 0)
    if (Math.floor(S.t * 6) !== Math.floor((S.t - dt) * 6)) { const c = S.c, p: [number, number] = ax === 'snua' ? [c[0], c[3]] : ax === 'kinka' ? [(c[1] + c[4]) / 2, (c[2] + c[5]) / 2] : [(c[1] + c[2]) / 2, (c[4] + c[5]) / 2]; onM([S.t, bod(p[0] * (ax === 'snua' ? 1 : 1.5)), bod(p[1] * (ax === 'snua' ? 1 : 1.5))], c[0]) }
  })
  const dofna = ax === 'snua' ? (['fremri', 'aftari'] as const) : (['hlidlaeg'] as const)
  return <group ref={g}><Hofud gler styrkur={0.42} /><Augu f={() => s.current!.auga} />
    {([-1, 1] as const).map((h) => <Voelundur key={h} hlid={h} k={K} dofna={[...dofna]}>{BOGAR.map((b, i) => { const j = i + (h > 0 ? 3 : 0); return <group key={b.id}><Kupa b={b} c={() => s.current!.c[j]} />{!(dofna as readonly string[]).includes(b.id) && <Vokvi i={j} s={s} />}</group> })}</Voelundur>)}
    {!MJO && kyrr && BOGAR.map((b, i) => { const p = b.ferill.getPointAt([0.42, 0.4, 0.55][i]); return <Merki key={b.id} position={[-EYRAX + VM[0] + (p.x - VM[0]) * K, VM[1] + (p.y - VM[1]) * K, VM[2] + (p.z - VM[2]) * K]} hlid={[-150, -120, -170][i]} texti={b.nafn} flokkur="lina" /> })}
  </group>
}
const LINUR: Record<As, [string, string]> = { snua: ['Hægra eyra', 'Vinstra eyra'], kinka: ['Fremri göngin', 'Aftari göngin'], halla: ['Hægra eyra', 'Vinstra eyra'] }
function Bodlinurit({ p, ax }: { p: Punktur[]; ax: As }) {
  const T = 45, n = p.at(-1)?.[0] ?? 0, x = (t: number) => 30 + 228 * (1 - (n - t) / T), y = (v: number) => 116 - v * 0.26, l = (k: 1 | 2) => p.filter((q) => n - q[0] < T).map((q, i) => `${i ? 'L' : 'M'}${x(q[0]).toFixed(1)},${y(q[k]).toFixed(1)}`).join('')
  return <figure className="heyrnarlinurit"><svg viewBox="0 0 270 124" role="img" aria-label="Boð á sekúndu yfir tíma">{[0, 100, 200, 300, 400].map((v) => <g key={v}><line x1="30" x2="258" y1={y(v)} y2={y(v)} stroke="#fff" opacity={v === 100 ? 0.3 : 0.09} strokeDasharray={v === 100 ? '4 4' : undefined} /><text x="25" y={y(v) + 3.4} textAnchor="end" style={{ fill: '#bfa09b' }} fontSize="9.5">{v}</text></g>)}<path d={l(1)} fill="none" stroke="#ffbe4a" strokeWidth="2.2" /><path d={l(2)} fill="none" stroke="#7fc4ff" strokeWidth="2.2" /></svg><figcaption><span style={{ color: '#ffbe4a' }}>{LINUR[ax][0]}</span> <span style={{ color: '#7fc4ff' }}>{LINUR[ax][1]}</span> <span>boð á sekúndu</span></figcaption></figure>
}
export default function Bogagongin({ ramma }: { ramma: Rammi }) {
  const [ax, setAx] = useState<As>(() => undirslod(['snua', 'kinka', 'halla'] as const, 'snua')), [att, setAtt] = useState<-1 | 0 | 1>(0), [saga, setSaga] = useState<Punktur[]>([]), [c, setC] = useState(0), s = useRef<Stada>(nyr()), [byrjad, setB] = useState(false)
  const velja = (a: As) => { s.current = nyr(); setSaga([]); setAtt(0); setC(0); setB(false); setAx(a) }
  const fasi = ax !== 'snua' ? (att ? 'takt' : 'hvild') : Math.abs(c) < 0.16 ? (att ? 'vanur' : 'hvild') : att ? 'byrja' : 'stopp', til = att > 0 ? 'hægri' : 'vinstri'
  const T: Record<string, [string, string, string, string[]?]> = {
    hvild: ax === 'snua' ? ['Þrír hringir í þremur flötum', 'Þeir segja heilanum hvernig höfuðið snýst, svo þú haldir jafnvægi og sjónin haldist skýr. Hver hringur er fullur af vökva og nemur snúning í sínum fleti. Í hvíld sendir hver hárfruma um 100 boð á sekúndu.', 'Gu 676, 677, 678'] : ax === 'kinka' ? ['Kinkað kolli', 'Kinkaðu kolli. Fremri göngin í báðum eyrum taka við sér þegar nefið fer niður og þau aftari þegar það fer upp.', 'Gu 676', ['huang24']] : ['Eyra að öxl', 'Hallaðu höfðinu til hliðar. Lóðréttu göngin tvö þeim megin sem þú hallar örvast saman.', 'Gu 676', ['huang24']],
    byrja: ['Vökvinn situr eftir', `Höfuðið snýst til ${til} en vökvinn er tregur af stað. Hann þrýstir á hlaupblöðkuna (cupula) og hárin svigna. ${att > 0 ? 'Hægra' : 'Vinstra'} eyrað sendir meira og hitt minna.`, 'Gu 676, 677', ['hageman20']],
    vanur: ['Nú er eins og ekkert gerist', 'Vökvinn er kominn á sama hraða og göngin og cupula hefur rétt úr sér. Göngin nema breytingu á snúningi en ekki jafnan snúning.', 'Gu 677'],
    stopp: ['Vökvinn heldur áfram', 'Höfuðið stöðvast en vökvinn rennur áfram og ýtir hlaupblöðkunni í hina áttina. Boðin eru eins og þú snúist öfugt.', 'Gu 677'],
    takt: ax === 'kinka' ? ['Upp og niður á víxl', 'Línurnar tvær sveiflast hvor á móti annarri. Fremri göng annars vegar og aftari göng hins vegar vinna saman sem par.', '', ['hageman20', 'huang24']] : ['Hlið á móti hlið', 'Þegar boðin aukast öðrum megin minnka þau hinum megin. Heilinn les muninn.', '', ['hageman20', 'huang24']],
  }
  const [h, x, b, r] = T[fasi]
  const blad = <><Takkar merki="Hreyfing" kostir={[['snua', 'Snúa'], ['kinka', 'Kinka kolli'], ['halla', 'Halla']]} gildi={ax} velja={velja} /><h2>{h}</h2><Mal>{x} <H b={b || undefined} r={r} /></Mal>
    <div className="takkar">{ax === 'snua' ? <><button type="button" className={att ? '' : 'adal'} aria-pressed={att === 1} onClick={() => { setAtt(1); setB(true) }}>Snúa til hægri</button><button type="button" aria-pressed={att === -1} onClick={() => { setAtt(-1); setB(true) }}>Til vinstri</button>{att !== 0 && <button type="button" className="adal" onClick={() => setAtt(0)}>Stoppa</button>}</> : <button type="button" className="adal" onClick={() => { setAtt(att ? 0 : 1); setB(true) }}>{att ? 'Stoppa' : ax === 'kinka' ? 'Kinka kolli' : 'Halla til hliðanna'}</button>}</div>
    <Bodlinurit p={saga} ax={ax} />
    <Mal className="smatt">Horfðu á augun. Þau snúast jafn hratt á móti höfðinu svo myndin haldist kyrr. Í löngum snúningi stökkva þau til baka og byrja aftur. Það heitir augntin (nystagmus). <H b="Gu 677" r={['huang24']} /></Mal></>
  return <Leiksvid {...ramma} lykill={`${ax}${att}${fasi}`} blad={blad}>
    <Strigi horn={{ fra: MJO ? [0, 31, 38] : [-8, 27, 35], a: [0, MJO ? -5 : 0.6, 0] }} hlidrun={0.12} min={8} max={110} ljomi={0.25} lysing="Bogagöngin stækkuð inni í höfðinu"><Suspense fallback={null}>
      <Hreyfing key={ax} ax={ax} att={att} kyrr={!att && !byrjad} s={s} onM={(p, c) => { setSaga((g) => [...g.slice(-280), p]); setC(c) }} />
    </Suspense></Strigi>
  </Leiksvid>
}
