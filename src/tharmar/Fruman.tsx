import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aedabutur } from '../hormon/Ahrif'
import { Takkar } from '../lifur/efni'
import { pudi } from '../magi/pudi'
import { useMjukt, useVef } from '../sjukdomar/Senur'
import { Agnir, Fljot } from '../svid/Agnir'
import { glerefni, mjuk, slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { GERD, LITIR, MJO, type P3 } from './efni'

export type Efni = 'glu' | 'fru' | 'fita'
/** Natríum inni í frumunni í mEq/L. Dælan heldur því nálægt 50, án hennar jafnast það við þarmaholið. */
const NA = { c: 50, l: 0 }
const UTI = 142, geta = () => Math.max(0, (UTI - NA.c) / (UTI - 50))
const TXT: Record<Efni, { h: string; x: string; b: string }> = {
  glu: { h: 'Glúkósi fær far með natríum', x: 'Lítið er af natríum í frumunni og því vill það inn. Flutningspróteinið hleypir því ekki inn nema glúkósi komi með. Þannig knýr natríumdælan upptöku sykursins þótt hún snerti hann aldrei.', b: 'Gu 794–796' },
  fru: { h: 'Frúktósi þarf enga dælu', x: 'Frúktósi rennur niður eigin styrkfallanda um annað prótein. Hann er því óháður natríum en fer líka hægar inn, á um helmingi hraðans.', b: 'Gu 796' },
  fita: { h: 'Fitan smýgur beint inn', x: 'Mísellur úr gallsöltum ferja fituna að frumunni. Fitusýrurnar leysast upp í himnunni og renna í gegn. Inni í frumunni verða þær aftur að þríglýseríðum og fara út sem kýlómíkrón.', b: 'Gu 797' },
}
/** Það sem gerist þegar natríumdælan stöðvast. */
const AN: Record<Efni, { h: string; x: string; b: string }> = {
  glu: { h: 'Hvað ef natríumdælan stöðvast?', x: 'Þá safnast natríum fyrir í frumunni og hættir að streyma inn. Glúkósinn missir farið og verður eftir í þarminum, þótt nóg sé af honum. Dælan gengur fyrir ATP og því kostar það orku að taka upp sykur.', b: 'Gu 53, 794–796' },
  fru: { h: 'Frúktósinn heldur áfram', x: 'Hann rennur niður eigin styrkfallanda og þarf ekki natríum. Dælan skiptir hann því ekki máli hér.', b: 'Gu 796' },
  fita: { h: 'Fitan smýgur samt inn', x: 'Fitusýrurnar leysast upp í himnunni og þurfa hvorki dælu né natríum til að komast inn í frumuna.', b: 'Gu 797' },
}
export function FruBlad({ e, setE, daela, setDaela }: { e: Efni; setE: (e: Efni) => void; daela: boolean; setDaela: (b: boolean) => void }) {
  const [, tikk] = useState(0), t = (daela ? TXT : AN)[e]
  useEffect(() => { const id = setInterval(() => tikk((n) => n + 1), 300); return () => clearInterval(id) }, [])
  return <><h2>{t.h}</h2><Takkar merki="Efni" kostir={[['glu', 'Glúkósi'], ['fru', 'Frúktósi'], ['fita', 'Fita']]} gildi={e} velja={setE} /><Mal>{t.x} <H b={t.b} /></Mal>
    <div className="takkar"><button type="button" className="adal" aria-pressed={!daela} onClick={() => setDaela(!daela)}>{daela ? 'Hvað ef natríumdælan stöðvast?' : 'Kveikja á dælunni aftur'}</button></div>
    <p className="talning" aria-live="off">Natríum í frumunni: {Math.round(NA.c)} mEq/L, í þarminum 142{e === 'glu' ? `. Upptaka glúkósa: ${Math.round(geta() * 100)}%` : ''}</p></>
}
const HB = 2.55, HH = 3
/** Prótein í himnu: tvær skeljar sem ruggast svo opið snýr til skiptis út og inn. */
function Flytjandi({ p, litur, snu = 0, virkt, r = 1 }: { p: P3; litur: string; snu?: number; virkt: () => number; r?: number }) {
  const a = useRef<THREE.Mesh>(null), b = useRef<THREE.Mesh>(null), t = useRef(p[0]), m = useVef({ a: litur, b: new THREE.Color(litur).multiplyScalar(0.55).getStyle(), tid: 5, hryf: 0.03, gljai: 0.9 })
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05) * 3.4 * virkt(); const s = 0.26 * Math.sin(t.current); if (a.current) a.current.rotation.z = s; if (b.current) b.current.rotation.z = -s })
  return <group position={p} rotation={[0, 0, snu]} scale={r}>{[a, b].map((q, i) => <mesh key={i} ref={q} position={[(i ? 1 : -1) * 0.2, 0, 0]} scale={[0.2, 0.46, 0.28]} material={m} raycast={() => null}><sphereGeometry args={[1, 32, 24]} /></mesh>)}</group>
}
const SGLT: P3 = [-1.15, HH - 0.05, 0.9], GLUT5: P3 = [1.15, HH - 0.05, 0.9], GLUT2: P3 = [0.55, -HH + 0.05, 0.9], DAELUR: P3[] = [[-HB, 0.9, 0.9], [-HB, -1.1, 0.9]]
export default function Fruman({ e, daela }: { e: Efni; daela: boolean }) {
  const g = useMemo(() => pudi((u, v, w, p) => { p.set(u * HB, v * HH, w * 1.5) }), []), hlid = useVef(GERD.fruma), kj = useVef(GERD.kjarni), er = useVef({ a: '#e0a05a', b: '#9a5c28', tid: 3, hryf: 0.03, gljai: 0.5 }), to = useVef({ a: '#ffc4ac', b: '#dc8478', tid: 4, hryf: 0.004, gljai: 0.7, brun: 0.5 })
  const gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#f0a894', transparent: true, opacity: 0.3, roughness: 0.25, clearcoat: 1, depthWrite: false, emissive: '#c86a5a', emissiveIntensity: 0.12 }), []), vessi = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#cfe08a', transparent: true, opacity: 0.3, roughness: 0.2, clearcoat: 1, depthWrite: false, emissive: '#8a9a3a', emissiveIntensity: 0.25, side: THREE.DoubleSide }), [])
  const rond = useMemo(() => glerefni('#ffb09c', 1.5), [])
  const fita = useMjukt(e === 'fita' ? 1 : 0, 2)
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); NA.c += ((daela ? 50 : UTI) - NA.c) * (1 - Math.exp(-d / (daela ? 2 : 3.2))) })
  useEffect(() => { NA.c = daela ? 50 : UTI - 30 }, [])
  const na = () => (daela ? 1 : 0) * 0.8, gl = () => (e === 'glu' ? geta() : 0), fr = () => (e === 'fru' ? 0.5 : 0)
  const totur = useMemo(() => { const o: P3[] = []; for (let s = -1; s < 2; s++) for (let a = 0; a < 11; a++) for (let b = 0; b < 4; b++) { const x = (a - 5) * 0.44 + s * (HB * 2 + 0.3); if (s || Math.min(Math.abs(x - SGLT[0]), Math.abs(x - GLUT5[0])) > 0.42 || b < 2) o.push([x, HH - 0.1 - 0.12 * Math.abs(a - 5) ** 2 * 0.05, 0.9 - b * 0.6]) } return o }, [])
  return <group position={[0, 0.4, 0]}>
    <mesh geometry={g} material={gler} raycast={() => null} renderOrder={4} />{[-1, 1].map((s) => <mesh key={s} geometry={g} material={hlid} position={[s * (HB * 2 + 0.3), 0, -0.3]} raycast={() => null} />)}<mesh geometry={g} material={rond} raycast={() => null} renderOrder={5} />
    <Agnir n={totur.length} litur="#ffc4ac" ljos={0} f={(i, t, p) => { const q = totur[i]; p.position.set(q[0], q[1] + 0.52, q[2]); p.rotation.z = 0.05 * Math.sin(t * 1.4 + q[0]) }}><capsuleGeometry args={[0.13, 1, 8, 16]} /><primitive object={to} attach="material" /></Agnir>
    <mesh position={[0.9, -1.4, -0.3]} scale={[0.95, 0.75, 0.7]} material={kj} raycast={() => null}><sphereGeometry args={[1, 48, 36]} /></mesh>
    {[0, 1, 2, 3].map((i) => <mesh key={i} position={[-0.3 + 0.12 * i, 0.55 - i * 0.26, -0.4]} rotation={[Math.PI / 2, 0, 0.2]} scale={[1.15 - i * 0.08, 0.5, 0.6]} material={er} raycast={() => null}><torusGeometry args={[0.8, 0.13, 14, 60]} /></mesh>)}
    <Flytjandi p={SGLT} litur="#ffb03a" virkt={() => gl()} /><Flytjandi p={GLUT5} litur="#6fd08a" virkt={() => fr() * 1.4} /><Flytjandi p={GLUT2} litur="#4fb0ff" virkt={() => Math.max(gl(), fr())} />{DAELUR.map((p, i) => <Flytjandi key={i} p={p} litur="#c478ff" snu={Math.PI / 2} virkt={() => (daela ? 1 : 0)} />)}
    {/* Natríum í holinu og inni í frumunni */}
    <Agnir n={MJO ? 46 : 80} litur={LITIR.na} ljos={0.8} r={0.085} f={(i, t, p) => { p.position.set((slembi(i) - 0.5) * 13 + 0.4 * Math.sin(t * 0.7 + i), 4.6 + slembi(i, 1) * 1.8 + 0.2 * Math.sin(t * 0.9 + i * 2), (slembi(i, 2) - 0.3) * 2) }} />
    <Agnir n={64} litur={LITIR.na} ljos={0.8} r={0.085} f={(i, t, p) => { const s = mjuk(0, 0.05, NA.c / UTI - i / 64); if (!s) return false; p.position.set((slembi(i, 3) - 0.5) * 4.3 + 0.25 * Math.sin(t * 0.8 + i), (slembi(i, 4) - 0.5) * 5 + 0.25 * Math.sin(t * 0.6 + i * 3), 0.2 + slembi(i, 5) * 1); p.scale.setScalar(s) }} />
    <Fljot n={26} litur={LITIR.na} r={0.085} dreif={0.07} hradi={0.17} leid={[[-1.9, 5, 1], [SGLT[0], 3.7, 0.9], SGLT, [-1.2, 1.9, 0.9], [-1.7, 1.1, 0.9], [-2.2, 0.9, 0.9]]} magn={() => (e === 'glu' ? 0.8 * geta() : 0)} />
    {DAELUR.map((p, i) => <Fljot key={i} n={16} litur={LITIR.na} r={0.085} dreif={0.05} hradi={0.2} leid={[[-1.4, p[1] - 0.2, 0.9], [-2.1, p[1], 0.9], p, [-2.85, p[1] - 0.3, 0.9], [-2.75, -3.4, 0.9], [-2.4, -4.6, 0.6]]} magn={na} />)}
    <Fljot n={14} litur={LITIR.k} r={0.09} dreif={0.06} hradi={0.16} leid={[[-3.4, -4.6, 0.7], [-2.85, -2.6, 1], [-2.9, -1.1, 1], [-HB, -1, 1], [-1.8, -0.7, 0.9]]} magn={() => (daela ? 0.7 : 0)} />
    <Fljot n={30} litur={LITIR.glu} r={0.13} dreif={0.08} hradi={0.13} leid={[[-0.4, 5.4, 1], [SGLT[0] + 0.15, 3.8, 0.9], SGLT, [-0.9, 1.6, 0.9], [0.1, -0.6, 1], [GLUT2[0], -2.2, 0.9], GLUT2, [0.7, -4.2, 0.6], [3.6, -4.9, 0.2]]} magn={() => gl() * 0.9} />
    <Fljot n={30} litur="#ff8fb8" r={0.13} dreif={0.08} hradi={0.11} leid={[[1.7, 5.4, 1], [GLUT5[0], 3.8, 0.9], GLUT5, [1.2, 1.6, 0.9], [0.4, -0.6, 1], [GLUT2[0], -2.2, 0.9], GLUT2, [0.7, -4.2, 0.6], [3.6, -4.9, 0.2]]} magn={fr} />
    {e === 'glu' && <Agnir n={26} litur={LITIR.glu} ljos={0.8} r={0.13} f={(i, t, p) => { p.position.set((slembi(i, 7) - 0.5) * 11 + 0.3 * Math.sin(t * 0.6 + i), 4.6 + slembi(i, 8) * 1.7, slembi(i, 9)) }} />}
    {/* Mísellur, fitusýrur og kýlómíkrón */}
    <Agnir n={7} litur="#d8c86a" ljos={0.3} f={(i, t, p) => { if (fita.current < 0.02) return false; const u = (i / 7 + t * 0.05) % 1; p.position.set(THREE.MathUtils.lerp(-5.5, 5.5, u), 4.6 + 0.5 * Math.cos((u - 0.5) * 6) * -1 + 0.4, 0.9); p.rotation.set(t * 0.4, i, 0); p.scale.setScalar(fita.current * Math.min(1, u * 8, (1 - u) * 8)) }}><icosahedronGeometry args={[0.36, 2]} /></Agnir>
    <Fljot n={44} litur="#ffd27a" ljos={0.25} r={0.075} dreif={0.34} hradi={0.16} leid={[[0.2, 5, 0.9], [0.1, 3.9, 0.8], [0, 2.9, 0.8], [-0.2, 1.4, 0.6], [-0.2, 0.3, 0.3]]} magn={() => fita.current} />
    <Agnir n={6} litur="#ffe2a0" ljos={0.12} f={(i, t, p) => { if (fita.current < 0.02) return false; const u = (i / 6 + t * 0.055) % 1; p.position.set(THREE.MathUtils.lerp(-0.4, -1.9, mjuk(0, 0.6, u)) + 4 * mjuk(0.75, 1, u), THREE.MathUtils.lerp(-0.3, -5, mjuk(0.1, 0.8, u)), 0.8); p.scale.setScalar(fita.current * Math.min(1, u * 4, (1 - u) * 8)) }}><sphereGeometry args={[0.28, 28, 20]} /></Agnir>
    <group position={[0, 0, -0.2]}>{e === 'fita' ? <mesh position={[0, -5, 0.8]} rotation={[0, 0, Math.PI / 2]} material={vessi} raycast={() => null} renderOrder={5}><cylinderGeometry args={[0.72, 0.72, 15, 44, 1, true]} /></mesh> : <Aedabutur y={-5} r={0.72} l={15} korn={18} />}</group>
    <Merki position={[0, 5.9, 0]} texti="Þarmahol" flokkur="daufur" /><Merki position={[2.6, -5, 0.6]} texti={e === 'fita' ? 'Vessaæð' : 'Háræð'} flokkur="daufur" />
    {e === 'glu' && <Merki position={[SGLT[0], SGLT[1], 1.2]} hlid={-60} texti="Natríum-glúkósaferja" flokkur="lina" />}{e === 'fru' && <Merki position={[GLUT5[0], GLUT5[1], 1.2]} hlid={60} texti="Frúktósaferja" flokkur="lina" />}{e === 'fita' && <Merki position={[1, 0.3, 0.3]} hlid={60} texti="Frymisnet" flokkur="lina" />}
    <Merki position={[-HB, -0.1, 1.2]} hlid={-50} texti="Natríumdæla" flokkur="lina" />
  </group>
}
