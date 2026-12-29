import { Suspense, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Agnir, Fljot } from '../svid/Agnir'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { LITIR, MJO } from './efni'
import { HVILD, ILIKAMA, innan, SKEIF, type P3, type Stada } from './form'
import { Heili, MagiILikama, Skreyja, SKREYJA, Utlina } from './Likami'
import * as THREE from 'three'

type Fasi = 'hvild' | 'hofud' | 'magi' | 'tharmur' | 'hemlun'
const SENUR: { id: Fasi; t: string; h: string; x: string; b: string; horn: Horn }[] = [
  { id: 'hvild', t: 'Milli mála', h: 'Næstum engin sýra', x: 'Tómur magi losar aðeins nokkra millilítra á klukkustund, mest slím. Streita getur þó aukið seytið í 50 ml eða meira.', b: 'Gu 780', horn: { fra: [1.8, 4.4, MJO ? 19 : 15], a: [0.1, MJO ? 3.5 : 4.35, 0] } },
  { id: 'hofud', t: 'Þú finnur matarlykt', h: 'Höfuðfasinn', x: 'Lykt, bragð eða bara tilhugsunin um mat kveikir á maganum áður en fyrsti bitinn kemur. Heilinn sendir boðin niður flökkutaugina.', b: 'Gu 779', horn: { fra: [1.8, 4.4, MJO ? 19 : 15], a: [0.1, MJO ? 3.5 : 4.35, 0] } },
  { id: 'magi', t: 'Maturinn er kominn', h: 'Magafasinn', x: 'Nú losnar mest. Teygja á veggnum sendir boð til heilans og til baka. Prótein í matnum losar gastrín neðst í maganum og það berst með blóðinu upp í bolinn.', b: 'Gu 779', horn: { fra: [0.9, 2.7, MJO ? 9 : 6], a: [0.28, MJO ? 1.9 : 2.42, 0.3] } },
  { id: 'tharmur', t: 'Maukið nær skeifugörn', h: 'Þarmafasinn', x: 'Skeifugörnin heldur maganum aðeins gangandi, líklega með dálitlu gastríni úr eigin slímhúð.', b: 'Gu 779', horn: { fra: [0.2, 2.5, MJO ? 9 : 6], a: [0.1, MJO ? 1.7 : 2.25, 0.3] } },
  { id: 'hemlun', t: 'Þarmurinn er fullur', h: 'Þarmurinn hemlar', x: 'Sýra, fita og teygja í smáþörmunum senda gagnstæð boð. Taugaviðbragð og hormón eins og sekretín draga úr seytinu og hægja á tæmingunni. Þannig fær þarmurinn tíma til að eyða sýrunni og melta það sem er komið.', b: 'Gu 767, 768, 780', horn: { fra: [0.2, 2.5, MJO ? 9 : 6], a: [0.1, MJO ? 1.7 : 2.25, 0.3] } },
]
const HLUTI: { id: Fasi; n: string; p: number; c: string }[] = [{ id: 'hofud', n: 'Höfuðfasi', p: 30, c: '#6fc8ff' }, { id: 'magi', n: 'Magafasi', p: 60, c: '#e6ff4a' }, { id: 'tharmur', n: 'Þarmafasi', p: 10, c: '#ffb03a' }]
const V = new THREE.Vector3(), B = new THREE.Vector3(...ILIKAMA.position)
/** Staður í maga sem hnit í líkamanum. */
const iMaga = (s: number, h: number, k: number): P3 => { innan(s, h, k, HVILD, V); return V.multiplyScalar(ILIKAMA.scale).add(B).toArray() as P3 }
const iSkeif = (u: number, z = 0): P3 => { SKEIF.getPointAt(u, V); return V.multiplyScalar(ILIKAMA.scale).add(B).toArray().map((x, i) => x + (i === 2 ? z : 0)) as P3 }
const upp = (p: P3[]) => [...p].reverse()
const GASTRIN: P3[] = [iMaga(0.8, 0, 1.15), [-0.05, 1.98, 0.86], [0.2, 1.8, 0.95], [0.75, 1.98, 0.98], [0.95, 2.4, 0.95], iMaga(0.4, 0.2, 1.12)]
const SEYTI: Record<Fasi, number> = { hvild: 0.05, hofud: 0.4, magi: 1, tharmur: 0.22, hemlun: 0.06 }
function Sena({ f }: { f: Fasi }) {
  const q = useRef<Stada>({ ...HVILD, fylling: 0.1 }), s = useRef(0.05)
  useFrame((_, dt) => { const d = Math.min(dt, 0.05), k = Math.min(1, d * 1.6), S = q.current; S.fylling += ((f === 'magi' ? 0.85 : f === 'tharmur' ? 0.55 : f === 'hemlun' ? 0.5 : 0.1) - S.fylling) * k; S.bylgja += ((f === 'magi' || f === 'tharmur' ? 0.9 : 0) - S.bylgja) * k; S.fasi += d / 12; s.current += (SEYTI[f] - s.current) * k })
  return <>
    <Utlina /><Heili ljos={f === 'hofud' ? 0.22 : 0} stofn={f === 'hofud' || f === 'magi' ? 0.5 : 0.05} /><Skreyja ljos={f === 'hofud' || f === 'magi' ? 0.35 : 0.04} /><MagiILikama stada={() => q.current} birta={0.42} />
    {/* Sýran inni í maganum */}
    <Agnir n={190} litur={LITIR.syra} ljos={0.9} r={0.017} f={(i, t, o) => { if (slembi(i, 3) > s.current) return false; const u = (slembi(i) + t * 0.12) % 1; innan(0.14 + slembi(i, 1) * 0.55, slembi(i, 2) * 6.283, 1 - 0.75 * u, q.current, o.position); o.position.multiplyScalar(ILIKAMA.scale).add(B); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 4)) }} />
    {SKREYJA.map((p, i) => <Fljot key={`n${i}`} leid={p} n={46} litur={LITIR.ach} magn={() => (f === 'hofud' || f === 'magi' ? 0.9 : 0)} r={0.03} ljos={1.1} dreif={0.012} hradi={0.3} />)}
    {SKREYJA.map((p, i) => <Fljot key={`u${i}`} leid={upp(p)} n={30} litur="#ffffff" magn={() => (f === 'magi' ? 0.8 : 0)} r={0.024} ljos={0.9} dreif={0.02} hradi={0.3} />)}
    <Fljot leid={GASTRIN} n={44} litur={LITIR.gastrin} magn={() => (f === 'magi' ? 1 : 0)} r={0.024} ljos={1} dreif={0.035} hradi={0.2} />
    <Fljot leid={[iSkeif(0.35, 0.12), [-0.3, 2.0, 0.9], [0.1, 1.9, 0.98], iMaga(0.55, 0.1, 1.1)]} n={18} litur={LITIR.gastrin} magn={() => (f === 'tharmur' ? 1 : 0)} r={0.024} ljos={1} dreif={0.03} hradi={0.2} />
    <Fljot leid={[iSkeif(0.42, 0.12), iSkeif(0.2, 0.2), iMaga(0.88, 0.2, 1.2), iMaga(0.6, 0.1, 1.15), iMaga(0.36, 0.1, 1.1)]} n={54} litur="#ff6a5a" magn={() => (f === 'hemlun' ? 1 : 0)} r={0.026} ljos={1} dreif={0.03} hradi={0.22} />
    <Agnir n={40} litur={LITIR.mauk} r={0.03} f={(i, t, o) => { if (f !== 'tharmur' && f !== 'hemlun') return false; const u = (slembi(i) + t * (f === 'hemlun' ? 0.015 : 0.06)) % 1; SKEIF.getPointAt(u * 0.97, o.position); o.position.multiplyScalar(ILIKAMA.scale).add(B); o.position.x += (slembi(i, 1) - 0.5) * 0.12; o.position.z += (slembi(i, 2) - 0.5) * 0.12; o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 12)) }} />
    {(f === 'hofud' || f === 'hvild') && <><Merki position={[0.55, 7.2, 0.1]} hlid={50} texti="Heili" flokkur="lina" /><Merki position={[0.24, 5.3, 0.04]} hlid={90} texti="Flökkutaug" flokkur={f === 'hofud' ? 'lina fremst' : 'lina'} /><Merki position={iMaga(0.4, 4.7, 1)} hlid={50} texti="Magi" flokkur="lina" /></>}
    {f === 'magi' && <><Merki position={iMaga(0.8, 0, 1.15)} hlid={-46} texti="Gastrín losnar hér" flokkur="lina fremst" /><Merki position={iMaga(0.4, 4.71, 1)} hlid={40} texti="Sýra losnar hér" flokkur="lina" /><Merki position={[0.16, 2.98, 0.12]} hlid={-60} texti="Flökkutaug" flokkur="lina" /></>}
    {(f === 'tharmur' || f === 'hemlun') && <Merki position={iSkeif(0.42)} hlid={-36} texti="Skeifugörn" flokkur="lina fremst" />}
  </>
}
export default function Kveikja({ ramma }: { ramma: Rammi }) {
  const [f, setF] = useState<Fasi>(() => undirslod(['hvild', 'hofud', 'magi', 'tharmur', 'hemlun'] as const, 'hofud')), S = SENUR.find((x) => x.id === f)!
  const blad = <>{f === 'hofud' && <Mal className="smatt">Sýran kemur að gagni þegar matur er í maganum en getur skaðað hann þess á milli. Þess vegna eykst seytið í þrepum með máltíðinni. <H b="Gu 779, 780, 800" /></Mal>}<h2>{S.h}</h2><Mal>{S.x} <H b={S.b} /></Mal>
    <div className={MJO ? 'valkostir i-rod' : 'valkostir'} role="group" aria-label="Hvað er að gerast?">{SENUR.map((x) => <button key={x.id} type="button" aria-pressed={x.id === f} onClick={() => setF(x.id)}>{x.t}</button>)}</div>
    <div role="img" aria-label="Höfuðfasi 30%, magafasi 60% og þarmafasi 10% af seytinu" style={{ display: 'flex', gap: 3, fontSize: 13 }}>{HLUTI.map((h) => <div key={h.id} style={{ flex: h.p + 9, opacity: f === h.id ? 1 : 0.5, transition: 'opacity .3s' }}><div style={{ height: 12, borderRadius: 6, background: h.c }} />{h.n}<br /><b>{h.p}%</b></div>)}</div>
    <Mal className="smatt">Hlutur hvers fasa í seytinu eftir máltíð. Á sólarhring losnar um einn og hálfur lítri af magasafa. <H b="Gu 779" /></Mal></>
  return <Leiksvid {...ramma} lykill={f} blad={blad}><Strigi horn={S.horn} hlidrun={0.1} min={1.5} max={30} lysing="Magi, flökkutaug og heili í líkamanum"><Suspense fallback={null}><Sena f={f} /></Suspense></Strigi></Leiksvid>
}
