import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../../components/Smatt'
import { useGler } from '../../hormon/Ahrif'
import { gull, Helix, useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { lerp } from './sameiginlegt/grunnur'

const YY = new THREE.Vector3(0, 1, 0)
const NL = 12
function Spunaskipting({ lyf }: { lyf: boolean }) {
  const T = useTimi(lyf), gl = useGler('#c8a0ff', 0.9), P = useMemo(() => (lyf ? [new THREE.Vector3(-2.5, 1.3, 0), new THREE.Vector3(2.5, 1.5, 0), new THREE.Vector3(0.2, -2.7, 0)] : [new THREE.Vector3(-2.7, 0, 0), new THREE.Vector3(2.7, 0, 0)]), [lyf])
  const kr = useMemo(() => Array.from({ length: NL }, (_, i) => { const a = (i / NL) * 6.283, r = 0.5 + slembi(i, 1) * 1.3, m = lyf ? new THREE.Vector3((slembi(i, 2) - 0.5) * 1.6, (slembi(i, 3) - 0.5) * 1.5, (slembi(i, 4) - 0.5) * 1.2) : new THREE.Vector3(0, Math.sin(a) * r, Math.cos(a) * r * 0.8), p1 = lyf ? Math.floor(slembi(i, 5) ** 1.7 * 3) : 0, p2 = lyf ? (p1 + 1 + Math.floor(slembi(i, 6) * 1.99)) % 3 : 1; return { m, p: [p1, p2] } }), [lyf]), LI = useMemo(() => ['#ff6a7a', '#5ab0ff', '#ffc24a', '#7fe08a', '#c48aff', '#ff9ad0'].map((c) => new THREE.Color(c)), [])
  const st = (i: number, o: THREE.Vector3) => { const k = kr[i >> 1], u = mjuk(2.2, 5.2, T.current % 8), q = P[k.p[i % 2]]; o.copy(k.m).lerp(q, u * 0.86); o.x += (i % 2 ? 0.1 : -0.1) * (1 - u); o.y += (slembi(i, 7) - 0.5) * u * 0.9; o.z += (slembi(i, 8) - 0.5) * u * 0.9; return q }
  const a = useMemo(() => new THREE.Vector3(), []), d = useMemo(() => new THREE.Vector3(), [])
  return <group scale={0.84}>
    <mesh material={gl} renderOrder={6} raycast={() => null}><sphereGeometry args={[3.6, 64, 48]} /></mesh>
    <Agnir n={P.length} litur="#fff0b0" ljos={1.4} r={0.2} f={(i, _t, o) => { o.position.copy(P[i]) }} />
    <Agnir n={NL * 2} litur="#ffe6a0" ljos={0.5} f={(i, _t, o) => { const q = st(i, a); d.copy(q).sub(a); const l = d.length(); o.position.copy(a).addScaledVector(d, 0.5); o.quaternion.setFromUnitVectors(YY, d.normalize()); o.scale.set(1, l, 1) }}><cylinderGeometry args={[0.022, 0.022, 1, 6]} /></Agnir>
    <Agnir n={P.length * 26} litur="#e8c868" ljos={0.35} f={(i, _t, o) => { const k = i % P.length, n = gull(26)[Math.floor(i / P.length)]; d.copy(P[k]).multiplyScalar(-1).normalize().addScaledVector(n, 0.9).normalize(); const l = 1 + slembi(i) * 1; o.position.copy(P[k]).addScaledVector(d, l / 2); o.quaternion.setFromUnitVectors(YY, d); o.scale.set(1, l, 1) }}><cylinderGeometry args={[0.016, 0.016, 1, 5]} /></Agnir>
    <Agnir n={NL * 2} litur="#fff" lita={(i, c) => { c.copy(LI[(i >> 1) % 6]) }} f={(i, _t, o) => { st(i, o.position); o.rotation.set(0.3 * i, 0, (i % 2 ? 1 : -1) * 0.35 + (i >> 1)) }}><capsuleGeometry args={[0.13, 0.55, 8, 16]} /></Agnir>
    {lyf && <Agnir n={60} litur="#5ff0e0" ljos={0.9} r={0.055} f={(i, t, o) => { const k = i % 3, n = gull(60)[i]; o.position.copy(P[k]).multiplyScalar(0.55 + 0.4 * slembi(i)).addScaledVector(n, 0.6); o.position.y += 0.05 * Math.sin(t * 2 + i) }} />}
    <Merki position={[P[0].x, P[0].y + 0.55, 0.2]} texti="Skaut spólunnar" flokkur="daufur" />{lyf && <Merki position={[P[2].x, P[2].y + 0.62, 0.3]} hlid={80} texti="Aukaskaut" flokkur="lina fremst" />}<Merki position={[0, 3.95, 0]} texti={lyf ? 'Litningarnir skiptast ójafnt' : 'Litningarnir skiptast jafnt'} />
  </group>
}
function Erfdaefni({ lyf, hver }: { lyf: boolean; hver: 'cisplatin' | 'doxorubisin' }) {
  const L = useMjukt(lyf ? 1 : 0, 0.9), dox = hver === 'doxorubisin'
  const f = (u: number, o: THREE.Vector3) => { o.set((u - 0.5) * 9.5, 0.35 * Math.sin(u * 7) + (dox ? 0 : L.current * 0.9 * Math.exp(-((u - 0.5) ** 2) / 0.02)), 0) }, p = useMemo(() => new THREE.Vector3(), [])
  const BR = [0.3, 0.64], ST = [0.2, 0.5, 0.79]
  return <group>
    <Helix f={f} n={110} r={0.95} k={0.17} snun={34} syna={(u) => !dox || L.current < 0.6 || BR.every((b) => Math.abs(u - b) > 0.028)} />
    {!dox && <Agnir n={ST.length * 3} litur="#e6eef8" ljos={0.35} f={(i, t, o) => { const u = ST[Math.floor(i / 3)], k = i % 3; if (L.current < 0.02) return false; f(u, p); const a = u * 34 + 0.5; o.position.set(p.x + (k - 1) * 0.3 * (k ? 1 : 1), p.y + Math.sin(a) * 0.9 + (1 - L.current) * 4 + (k === 1 ? 0.24 : 0), Math.abs(Math.cos(a)) * 0.9 + 0.35); o.scale.setScalar((k === 1 ? 1.5 : 0.8) * L.current); o.rotation.y = t }}><sphereGeometry args={[0.17, 24, 18]} /></Agnir>}
    {dox && <><Agnir n={26} litur="#ff5a2a" ljos={0.7} f={(i, t, o) => { if (L.current < 0.05) return false; const u = 0.06 + (i / 26) * 0.88; f(u, p); const a = t * 0.7 + i * 2.1, r = 1.5 + 0.35 * Math.sin(t + i); o.position.set(p.x, p.y + Math.cos(a) * r + (1 - L.current) * 4, Math.sin(a) * r); o.rotation.set(a, i, 0); o.scale.setScalar(L.current) }}><boxGeometry args={[0.34, 0.05, 0.16]} /></Agnir>
      <Agnir n={70} litur="#fff06a" ljos={2} r={0.05} f={(i, t, o) => { const u = (slembi(i) + t * 0.7) % 1; if (slembi(i, 4) > L.current) return false; f(BR[i % 2], p); const n = gull(70)[i]; o.position.copy(p).addScaledVector(n, 0.3 + u * 1.5); o.scale.setScalar(1 - u) }} /></>}
    <Merki position={[-2.4, -1.6, 0.5]} texti="DNA krabbameinsfrumu" flokkur="daufur" />{lyf && !dox && <Merki position={[0.1, 2.35, 0.9]} texti="Cisplatín bindur púrínbasa saman" flokkur="fremst" />}{lyf && dox && <><Merki position={[(BR[0] - 0.5) * 9.5, 1.95, 0.5]} texti="DNA skemmist" flokkur="fremst" /><Merki position={[2.9, -1.9, 0.6]} texti="Hvarfgjarnt súrefni" /></>}
  </group>
}
export const Aras = ({ id: hver, lyf }: Senueigindi) => <group position={[0.9, 0, 0]}>{hver === 'paklitaxel' ? <Spunaskipting key={String(lyf)} lyf={lyf} /> : <Erfdaefni key={hver} lyf={lyf} hver={hver as 'cisplatin' | 'doxorubisin'} />}</group>
/** Einfaldað líkan af lyfjagjöf. Tímaeining er dagur, stærðir eru hlutföll. */
const KM0 = () => ({ t: 0, S: 0.32, R: 0.002, hvit: 1, har: 1, thekja: 1, c: 0, tvo: false, skammtar: [] as number[], saga: [[0, 0.32, 1]] as [number, number, number][], stada: 'gengur' as 'gengur' | 'laeknad' | 'syking' | 'vaxid', ts: 0, faest: 1, keyra: false })
const KM = KM0()
const nullaKM = () => { const tvo = KM.tvo; Object.assign(KM, KM0(), { tvo }) }
function gefa() { if (KM.stada !== 'gengur') return; KM.keyra = true; const a = KM.tvo; KM.S *= a ? 0.075 : 0.1; KM.R *= a ? 0.14 : 1; KM.hvit *= a ? 0.3 : 0.38; KM.har *= 0.62; KM.thekja *= 0.5; KM.c = 1; KM.skammtar.push(KM.t) }
function tifKM(dt: number) {
  if (!KM.keyra || KM.stada !== 'gengur') { KM.c *= Math.exp(-dt); return }
  const d = dt * 2.6, N = KM.S + KM.R; KM.t += d; KM.S += KM.S * 0.05 * (1 - N) * d; KM.R += KM.R * 0.05 * (1 - N) * d; KM.hvit += (1 - KM.hvit) * 0.09 * d; KM.har += (1 - KM.har) * 0.009 * d; KM.thekja += (1 - KM.thekja) * 0.2 * d; KM.c *= Math.exp(-d * 0.6); KM.faest = Math.min(KM.faest, KM.hvit); KM.ts += d
  if (KM.ts > 0.7) { KM.ts = 0; KM.saga.push([KM.t, N, KM.hvit]) }
  if (KM.hvit < 0.17) KM.stada = 'syking'; else if (N < 0.0004) KM.stada = 'laeknad'; else if (N > 0.8) KM.stada = 'vaxid'
}
const KP = Array.from({ length: 150 }, (_, i) => { let v = 0, f = 0.5; for (let k = i + 1; k; k >>= 1, f /= 2) v += f * (k & 1); const y = 1 - 2 * v, q = Math.sqrt(1 - y * y), a = i * 2.399963, r = i ? 0.4 * Math.cbrt(i + 1) : 0; return new THREE.Vector3(Math.cos(a) * q * r, y * r, Math.sin(a) * q * r) })
export function Medferd() {
  const g = useNet('sjuk'), st = useMemo(() => new Float32Array(150), []), A = useMemo(() => new THREE.Color('#9a5fb0'), []), B = useMemo(() => new THREE.Color('#ff9a2a'), []), n = useRef([0, 0])
  useEffect(() => { nullaKM() }, [])
  useFrame((_, dt) => { tifKM(Math.min(dt, 0.05)); const N = KM.S + KM.R, k = N < 0.0004 ? 0 : Math.ceil(150 * Math.min(1, N) ** 0.42); n.current = [k, KM.R < 1e-5 ? 0 : Math.max(1, Math.round(k * (KM.R / N) ** 0.75))]; for (let i = 0; i < 150; i++) st[i] += ((i < k ? 1 : 0) - st[i]) * Math.min(1, dt * 3) })
  return <group>
    <group position={[-0.2, 0.5, 0]}><Agnir n={150} litur="#fff" lita={(i, c) => { const [k, r] = n.current; c.copy((i * 7) % Math.max(1, k) < r && i < k ? B : A) }} f={(i, t, o) => { o.position.copy(KP[i]); o.rotation.set(i, i * 2 + 0.05 * t, 0); o.scale.setScalar(0.37 * st[i] * (1 + 0.03 * Math.sin(t * 2 + i))) }}><primitive object={g.krabbi1} attach="geometry" /></Agnir>
      <Agnir n={110} litur="#5ff0e0" ljos={1.1} r={0.06} f={(i, t, o) => { if (slembi(i) > KM.c * 1.4) return false; const u = (slembi(i, 1) + t * 0.5) % 1, v = gull(110)[i]; o.position.copy(v).multiplyScalar(lerp(4.6, 0.8, u)); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 5)) }} /></group>
    {/* Beinmergur og hvít blóðkorn, hár og þarmaþekja */}
    <group position={[5, 2.3, 0]}><Agnir n={22} litur="#efe2b8" ljos={0.1} f={(i, t, o) => { const v = gull(22)[i]; o.position.set(v.x * 1.15 + 0.06 * Math.sin(t + i), v.y * 0.8 + 0.06 * Math.cos(t + i), v.z * 0.6); o.scale.setScalar(0.24 * Math.min(1, Math.max(0, KM.hvit * 22 - i))) }}><primitive object={g.tfruma_sma} attach="geometry" /></Agnir><Merki position={[0, -1.15, 0.4]} texti="Hvít blóðkorn" flokkur="daufur" /></group>
    <group position={[5, -0.2, 0]}><Agnir n={15} litur="#8a5a3a" ljos={0.05} f={(i, t, o) => { const h = 1.25 * Math.min(1, Math.max(0.03, KM.har * 15 - ((i * 7) % 15))); o.position.set((i - 7) * 0.16, -0.5 + h / 2, 0.1 * Math.sin(i * 3)); o.rotation.z = (i - 7) * 0.02 + 0.03 * Math.sin(t + i); o.scale.set(1, h, 1) }}><cylinderGeometry args={[0.025, 0.045, 1, 8]} /></Agnir><mesh position={[0, -0.62, 0]}><boxGeometry args={[2.6, 0.24, 0.9]} /><meshPhysicalMaterial color="#e0a58e" roughness={0.5} /></mesh><Merki position={[0, -1.05, 0.4]} texti="Hár" flokkur="daufur" /></group>
    <group position={[5, -2.35, 0]}><Agnir n={8} litur="#e88f7f" ljos={0.05} f={(i, _t, o) => { o.position.set((i - 3.5) * 0.34, 0, 0); o.scale.set(0.36, 0.5 * (0.15 + 0.85 * KM.thekja), 0.36) }}><primitive object={g.thekja} attach="geometry" /></Agnir><Merki position={[0, -0.72, 0.4]} texti="Þekja í meltingarvegi" flokkur="daufur" /></group>
    <Merki position={[-0.2, 3.5, 0.3]} texti="Æxlið" />
  </group>
}
function Medferdargraf() {
  const T = Math.max(126, KM.t), X = (t: number) => 12 + (t / T) * 316, Y = (n: number) => 108 - (Math.max(0, Math.log10(Math.max(n, 3e-4)) + 3.52) / 3.52) * 92, YH = (h: number) => 108 - h * 92, d = (k: 1 | 2) => KM.saga.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${(k === 1 ? Y(p[1]) : YH(p[2])).toFixed(1)}`).join('')
  return <svg viewBox="0 0 340 134" className="ferilgraf" role="img" aria-label="Stærð æxlis og fjöldi hvítra blóðkorna yfir tíma"><path className="as" d="M12 12V108H330" /><path d={`M12 ${YH(0.17)}H328`} stroke="#efe2b8" strokeDasharray="4 5" opacity=".5" />{KM.skammtar.map((t) => <path key={t} d={`M${X(t)} 12V108`} stroke="#5ff0e0" strokeWidth="1.5" opacity=".6" />)}<path d={d(1)} fill="none" stroke="#c48aff" strokeWidth="3.5" /><path d={d(2)} fill="none" stroke="#efe2b8" strokeWidth="2.5" /><text x="150" y="20" style={{ fill: '#c48aff' }}>Æxli</text><text x="196" y="20" style={{ fill: '#efe2b8' }}>Hvít blóðkorn</text><text x="12" y="127">Dagur 0</text><text x="328" y="127" textAnchor="end">Dagur {Math.round(T)}</text></svg>
}
/** Stjórnborð leiksins. Líkanið tifar í senunni, svo textinn er lesinn aftur nokkrum sinnum á sekúndu. */
export function Stjorn() {
  const [, tik] = useState(0)
  useEffect(() => { const id = setInterval(() => tik((n) => n + 1), 120); return () => clearInterval(id) }, [])
  const st = KM.stada, n = KM.skammtar.length, sid = n ? KM.t - KM.skammtar[n - 1] : 99, thol = KM.R / (KM.S + KM.R)
  return <><h2>{st === 'laeknad' ? 'Æxlið er horfið' : st === 'syking' ? 'Alvarleg sýking' : st === 'vaxid' ? 'Æxlið vann' : n === 0 ? 'Þú stýrir meðferðinni' : thol > 0.6 ? 'Þolnar frumur taka yfir' : KM.hvit < 0.75 ? 'Mergurinn þarf hvíld' : 'Tími fyrir næsta skammt'}</h2>
    <p className="meginmal">{st === 'laeknad' ? `Það tók ${n} skammta. Hvíldin á milli bjargaði hvítu blóðkornunum.` : st === 'syking' ? 'Skammtarnir komu of þétt. Hvítu blóðkornin kláruðust og líkaminn réð ekki við sýkingu.' : st === 'vaxid' ? (KM.tvo ? 'Of langt leið á milli skammta.' : 'Eitt lyf drap næmu frumurnar en þær þolnu fjölguðu sér. Prófaðu tvö lyf saman.') : n === 0 ? 'Lyfin hitta frumur sem skipta sér hratt. Það eru líka frumur í beinmerg, hársekkjum og meltingarvegi. Eyddu æxlinu án þess að hvítu blóðkornin klárist.' : thol > 0.6 ? 'Appelsínugulu frumurnar þola lyfið. Fleiri skammtar af því sama breyta engu.' : KM.hvit < 0.75 ? `${Math.round(sid)} dagar frá síðasta skammti. Hvítum blóðkornum fjölgar aftur á um þremur vikum hér.` : 'Hvítu blóðkornin hafa náð sér. Ekki bíða of lengi, æxlið vex líka.'} <H b="63" /></p>
    <Medferdargraf />
    <div className="takkar">{st === 'gengur' ? <button type="button" className="adal" onClick={() => gefa()}>Gefa skammt</button> : <button type="button" className="adal" onClick={() => nullaKM()}>Reyna aftur</button>}<button type="button" aria-pressed={KM.tvo} disabled={st !== 'gengur' || n > 0} onClick={() => { KM.tvo = !KM.tvo }}>Tvö lyf saman</button></div><p className="smatt">Leikur með tilbúnum tölum.</p></>
}
