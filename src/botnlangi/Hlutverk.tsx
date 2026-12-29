import { Suspense, useMemo, useRef, useState, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Utlina } from '../magi/Likami'
import { useVef } from '../sjukdomar/Senur'
import { Eintok } from '../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { geisli, HLUTAR, LEID } from '../tharmar/form'
import { FERLAR, HRINGIR, MJO } from './form'
import { Kvidur, Totan } from './Likon'
import { hol, kim, NK, Thversnid, type Eitlar } from './Thversnid'

type Syn = 'vorn' | 'geymsla'
/* ---------- Vörnin: baktería tekin inn, kímstöðin svarar og IgA fer út ---------- */
const K = kim(1), HK = Math.atan2(K[1], K[0]), LEIDIR = [1, 0, 2].map((i) => { const k = kim(i); return { h: Math.atan2(k[1], k[0]), r: Math.hypot(k[0], k[1]) } })
function Vornin() {
  const e = useRef<Eitlar>({ n: NK, k: 1 }), mf = useVef({ a: '#58c8b8', b: '#227a70', tid: 5, hryf: 0.02, gljai: 0.8 }), bakt = useVef({ a: '#7ad060', b: '#38822c', tid: 6, hryf: 0.01, gljai: 0.8 }), iga = useVef({ a: '#ffd24a', b: '#d08c18', tid: 6, hryf: 0.005, gljai: 0.8 })
  const g = useMemo(() => { const s = (a: number, l: number, x: number, y: number) => { const c = new THREE.CapsuleGeometry(0.014, l, 5, 10); c.rotateZ(a); c.translate(x, y, 0); return c }; return { Y: mergeGeometries([s(0, 0.075, 0, -0.045), s(0.7, 0.07, -0.032, 0.035), s(-0.7, 0.07, 0.032, 0.035)])!, stafur: new THREE.CapsuleGeometry(0.028, 0.08, 6, 14), kula: new THREE.SphereGeometry(1, 30, 22) } }, [])
  useFrame(({ clock }) => { iga.emissive.set('#ffb020'); iga.emissiveIntensity = 0.3 + 0.1 * Math.sin(clock.elapsedTime * 2) })
  return <><Thversnid eitlar={e} />
    {/* M-frumur í þekjunni beint framan við kímstöðvarnar */}
    <Eintok n={3} geo={g.kula} efni={mf} f={(i, o, t) => { const { h } = LEIDIR[i], r = hol(h) + 0.075; o.position.set(Math.cos(h) * r, Math.sin(h) * r, 0.67); o.rotation.z = h; o.scale.set(0.11, 0.075 + 0.004 * Math.sin(t * 2 + i), 0.07) }} />
    <Eintok n={MJO ? 40 : 70} geo={g.stafur} efni={bakt} f={(i, o, t) => { const a = slembi(i, 20) * 6.283 + 0.12 * Math.sin(t * 0.4 + i), r = (hol(a) - 0.06) * Math.sqrt(slembi(i, 21)); o.position.set(Math.cos(a) * r, Math.sin(a) * r, 0.1 + 0.6 * slembi(i, 22)); o.rotation.set(slembi(i, 23) * 2, 0, i + 0.4 * Math.sin(t * 0.7 + i)) }} />
    <Eintok n={9} geo={g.stafur} efni={bakt} f={(i, o, t) => { const u = (i / 9 + t * 0.055) % 1, { h, r } = LEIDIR[i % 3], a = hol(h) - 0.12, q = THREE.MathUtils.lerp(a, r - 0.05, mjuk(0.05, 0.85, u)); o.position.set(Math.cos(h) * q, Math.sin(h) * q, THREE.MathUtils.lerp(0.74, 0.62, u)); o.rotation.z = h + u * 5; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <Eintok n={MJO ? 36 : 60} geo={g.Y} efni={iga} f={(i, o, t) => { const u = (slembi(i, 24) + t * 0.05) % 1, { h, r } = LEIDIR[i % 3], b = h + (slembi(i, 25) - 0.5) * 0.75, q = THREE.MathUtils.lerp(r + 0.1, 0.12 + 0.2 * slembi(i, 26), mjuk(0, 0.8, u)); o.position.set(Math.cos(b) * q, Math.sin(b) * q, 0.68 + 0.05 * Math.sin(i + t)); o.rotation.set(0.3 * Math.sin(t + i), 0, b + Math.PI / 2 + 0.4 * Math.sin(t * 0.8 + i)); o.scale.setScalar(1.15 * Math.min(1, u * 7, (1 - u) * 5)) }} />
    <Merki position={[Math.cos(HK) * (hol(HK) + 0.08), Math.sin(HK) * (hol(HK) + 0.08), 0.72]} hlid={-110} texti="M-fruma" flokkur="lina" /><Merki position={[K[0], K[1], 0.6]} hlid={110} texti="Kímstöð" flokkur="lina fremst" /><Merki position={[-0.12, -0.1, 0.7]} hlid={-130} texti="Bakteríur" flokkur="lina" /><Merki position={[0.55, 0.42, 0.75]} hlid={120} texti="IgA" flokkur="lina" /></>
}

/* ---------- Bakteríurnar í ristlinum ---------- */
const FRA = HLUTAR.find((h) => h.id === 'botnristill')!.fra, FJ = LEID.length - 3 - FRA
/** T er tíminn frá því að niðurgangurinn byrjaði, í sekúndum. Neikvæður þegar ekkert er í gangi. */
function Geymslan({ T }: { T: RefObject<number> }) {
  const n = MJO ? 520 : 900
  useFrame((_, dt) => { if (T.current! >= 0) { T.current! += Math.min(dt, 0.05); if (T.current! > 20) T.current = -1 } })
  return <><Utlina styrkur={0.18} /><Kvidur birta={0.1} ristill={0.3} /><Totan lega="likan" birta={0.42} ljos={0.12} />
    <Agnir n={n} litur="#6fe08a" ljos={0.35} f={(i, t, o) => { const u = slembi(i, 30), s = T.current!, d = s < 0 ? 0 : mjuk(0, 4.5, s) * 0.5, sest = s < 0 ? 1 : s < 6 ? mjuk(-0.02, 0.06, u - s / 4.2) : mjuk(0.05, -0.02, u - (s - 6.5) / 11), v = Math.min(0.999, u + (s < 6 ? d * (1 - sest) : 0)); if (sest < 0.02) return false; const k = FRA + v * FJ, a = Math.floor(k), h = slembi(i, 31) * 6.283 + 0.25 * Math.sin(t * 0.6 + i), r = geisli(a, h) * 0.72 * Math.sqrt(slembi(i, 32)); o.position.copy(LEID[a]).lerp(LEID[a + 1], k - a); o.position.x += Math.cos(h) * r; o.position.y += (slembi(i, 33) - 0.5) * r; o.position.z += Math.sin(h) * r; o.rotation.set(i, i * 2 + t * 0.3, i * 3); o.scale.setScalar(sest) }}><capsuleGeometry args={[0.012, 0.034, 4, 8]} /></Agnir>
    <Agnir n={70} litur="#ffd24a" ljos={0.6} f={(i, t, o) => { const u = 0.08 + 0.88 * slembi(i, 34), k = u * HRINGIR, a = Math.floor(k), h = slembi(i, 35) * 6.283, r = 0.024 * Math.sqrt(slembi(i, 36)); o.position.copy(FERLAR.likan[a]).lerp(FERLAR.likan[Math.min(HRINGIR, a + 1)], k - a); o.position.y += Math.cos(h) * r + 0.003 * Math.sin(t + i); o.position.z += Math.sin(h) * r; o.rotation.set(i, i * 2, i + t * 0.2) }}><capsuleGeometry args={[0.008, 0.022, 4, 8]} /></Agnir>
    <Merki position={[-0.35, 0.22, 0.08]} hlid={90} texti="Botnlangi" flokkur="lina fremst" /><Merki position={[-1.05, 1.2, 0.3]} hlid={-60} texti="Ristill" flokkur="lina" /></>
}
const HORN: Record<Syn, Horn> = { vorn: { fra: MJO ? [0.1, 0.5, 8.6] : [-0.9, 0.9, 5.8], a: [MJO ? 0.3 : -0.25, MJO ? -0.35 : 0.42, 0.3] }, geymsla: { fra: [0.2, 1.3, MJO ? 8.8 : 6.6], a: [MJO ? 0 : -0.1, MJO ? 0.35 : 0.8, 0.2] } }
export default function Hlutverk({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['vorn', 'geymsla'] as const, 'vorn')), T = useRef(-1)
  return <Leiksvid {...ramma} lykill={syn} blad={<><Takkar merki="Sýn" kostir={[['vorn', 'Vörnin'], ['geymsla', 'Tilgátan']]} gildi={syn} velja={setSyn} />
    {syn === 'vorn' ? <><h2>Botnlanginn fylgist með bakteríunum</h2><Mal>M-frumur í þekjunni grípa bakteríur úr holinu og rétta þær eitilvefnum fyrir innan. Í kímstöðvunum fjölgar B-frumum sem þekkja þær. <H b="Ja 497, 498" r={['kooij16']} /></Mal><Mal>Sumar þeirra framleiða mótefnið IgA. Það fer út í slímið og heldur bakteríunum frá veggnum. <H b="477; Ja 521" r={['kooij16']} /></Mal><Mal className="smatt">Hálskirtlar og eitlablettir í smáþörmunum eru sams konar vefur. <H b="Ja 22, 497" /></Mal></>
      : <><h2>Varabirgðir af bakteríum?</h2><Mal>Botnlanginn er utan við strauminn. Hugmyndin er að góðar bakteríur geti lifað þar af niðurgang og sáð sér svo aftur í ristilinn. <H r={['smith09b', 'vitetta22']} /></Mal><div className="takkar"><button type="button" className="adal" onClick={() => { T.current = 0 }}>Hvað ef þú færð niðurgang?</button></div>
        <Mal className="smatt">Þetta er ekki sannað. Rannsóknum ber ekki saman um hvort það skipti máli í C. difficile-sýkingu að hafa misst botnlangann. <H r={['shaikh21', 'sadik22']} /></Mal><Mal className="smatt">Botnlangi hefur orðið til oftar en einu sinni hjá spendýrum og haldist í að minnsta kosti 80 milljón ár. Það bendir til að hann geri gagn. <H r={['smith09b']} /></Mal></>}</>}>
    <Strigi key={syn} horn={HORN[syn]} hlidrun={0.12} min={2} max={30} lysing={syn === 'vorn' ? 'Eitilvefur í vegg botnlangans' : 'Bakteríur í ristli og botnlanga'}><Suspense fallback={null}>{syn === 'vorn' ? <Vornin /> : <Geymslan T={T} />}</Suspense></Strigi>
  </Leiksvid>
}
