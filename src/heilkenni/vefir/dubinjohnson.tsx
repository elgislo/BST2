import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Ferlar, Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Rammi, S } from '../Rammi'
import { Vikjandi } from '../Vikjandi'
import { Augad } from './gilbert'

const BILI = '#e8b030', BUID = '#8ac05a', DAELA = '#4aa8b8', VARA = '#e08048', INN = '#7a8ae0', LYF = '#b070d0', GRATT = '#7a7098'
const Gler = ({ c, o = 0.3 }: { c: string; o?: number }) => <meshPhysicalMaterial color={c} transparent opacity={o} depthWrite={false} roughness={0.55} envMapIntensity={0.3} side={THREE.DoubleSide} />

/** Lifrarfruma með blóð til vinstri og gall til hægri.
    ut: dælan út í gall (0 til 1). aftur: varadælan út í blóð. inn: ferjan sem sækir samtengt bilirúbín aftur úr blóðinu. */
interface Staða { ut: number; aftur: number; inn: number; blod: number }
const DY = [0.75, 0.25, -0.25, -0.75]
function Fruman({ s, hratt = BILI, buid = BUID, ferja = false, merki, lykill }: { s: Staða; hratt?: string; buid?: string; ferja?: boolean; merki: string; lykill: number }) {
  const ut = useMjukt(s.ut, 0.9), af = useMjukt(s.aftur, 0.8), inn = useMjukt(s.inn, 0.9), bl = useMjukt(s.blod, 0.6)
  return <Rammi y={0.35} snu={[0.1, -0.16, 0]}>
    <mesh position={[0, 0, -0.1]} scale={[2.2, 1.65, 0.8]} renderOrder={4} raycast={() => null}><icosahedronGeometry args={[1, 5]} /><Gler c="#b0604a" o={0.32} /></mesh>
    <mesh position={[-0.2, -0.75, -0.2]} raycast={() => null}><sphereGeometry args={[0.36, 36, 28]} /><meshPhysicalMaterial color="#6a3a80" roughness={0.6} envMapIntensity={0.3} /></mesh>
    <mesh position={[-2.95, 0, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.62, 0.62, 4.2, 44, 1, true]} /><Gler c="#b04a50" /></mesh>
    <mesh position={[2.85, 0, 0]} renderOrder={4} raycast={() => null}><cylinderGeometry args={[0.42, 0.42, 4.2, 40, 1, true]} /><Gler c="#6a9a4a" /></mesh>
    {/* Dælurnar út í gall, varadælurnar og ferjurnar í himnunni */}
    <Agnir n={8} litur={DAELA} ljos={0.12} f={(i, t, o) => { const k = S(ut.current, 0, 0.6); if (k < 0.03) return false; const y = DY[i >> 1]; o.position.set(2.05 - 0.25 * y * y, y + (i % 2 ? 0.13 : -0.13), 0.35); o.rotation.z = Math.PI / 2 + (i % 2 ? 0.16 : -0.16) * Math.sin(t * 3 + (i >> 1)); o.scale.setScalar(k) }}><capsuleGeometry args={[0.085, 0.42, 10, 18]} /></Agnir>
    <Agnir n={4} litur={VARA} ljos={0.12} f={(i, t, o) => { const y = 0.95 - (i >> 1) * 0.5; o.position.set(-2 + 0.2 * y * y, y + (i % 2 ? 0.13 : -0.13), 0.35); o.rotation.z = Math.PI / 2 + (i % 2 ? 0.16 : -0.16) * Math.sin(t * 3 + i); o.scale.setScalar(0.55 + 0.45 * af.current) }}><capsuleGeometry args={[0.08, 0.36, 10, 18]} /></Agnir>
    {ferja && <Agnir n={4} litur={INN} ljos={0.12} f={(i, _t, o) => { const y = -0.5 - (i >> 1) * 0.45, k = S(inn.current, 0, 0.6); if (k < 0.03) return false; o.position.set(-2 + 0.2 * y * y, y + (i % 2 ? 0.14 : -0.14), 0.35); o.rotation.z = Math.PI / 2; o.scale.setScalar(k) }}><capsuleGeometry args={[0.085, 0.36, 10, 18]} /></Agnir>}
    {/* Efnið sem kemur úr blóðinu og það sem lifrin gerir úr því */}
    <Agnir n={30} litur={hratt} ljos={0.28} r={0.075} f={(i, t, o) => { const u = (slembi(i, 1401) + t * 0.1) % 1; o.position.set(-2.9 + 2.9 * u, (slembi(i, 1402) - 0.5) * 2.2 * (1 - 0.8 * u), 0.5); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 7)) }} />
    <Agnir n={48} litur={buid} ljos={0.28} r={0.08} f={(i, t, o) => { if (slembi(i, 1403) > ut.current) return false; const u = (slembi(i, 1404) + t * 0.12) % 1, y = DY[i % 4], p = S(u, 0, 0.55); o.position.set(0.1 + 2.7 * p, y * S(u, 0.05, 0.35) - 1.4 * S(u, 0.6, 1), 0.5 - 0.35 * p); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }} />
    <Agnir n={30} litur={buid} ljos={0.28} r={0.08} f={(i, t, o) => { if (slembi(i, 1405) > af.current) return false; const u = (slembi(i, 1406) + t * 0.1) % 1, y = 0.95 - (i % 2) * 0.5; o.position.set(0.1 - 3 * S(u, 0, 0.8), y * S(u, 0.05, 0.4), 0.55); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }} />
    {ferja && <Agnir n={26} litur={buid} ljos={0.28} r={0.08} f={(i, t, o) => { if (slembi(i, 1407) > inn.current) return false; const u = (slembi(i, 1408) + t * 0.1) % 1, y = -0.5 - (i % 2) * 0.45; o.position.set(-2.9 + 2.9 * S(u, 0.1, 1), y, 0.55); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 7)) }} />}
    {/* Samtengt efni sem safnast í blóðið */}
    <Agnir n={90} litur={buid} ljos={0.25} r={0.08} f={(i, t, o) => { const k = S(bl.current * 90 - i, 0, 4); if (k < 0.03) return false; const w = slembi(i, 1409) * 6.283, r = 0.5 * Math.sqrt(slembi(i, 1410)); o.position.set(-2.95 + Math.cos(w) * r, ((slembi(i, 1411) - t * 0.04 + 40) % 1) * 4 - 2, Math.sin(w) * r); o.scale.setScalar(k) }} />
    <Merki position={[-2.75, 2.4, 0]} texti="Blóð" flokkur="daufur" /><Merki position={[0, 2, 0]} texti="Lifrarfruma" flokkur="daufur" /><Merki position={[2.75, 2.4, 0]} texti="Gall" flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}
export const Daelan = ({ v }: Senueigindi) => <Fruman s={v ? { ut: 0, aftur: 1, inn: 0, blod: 0.8 } : { ut: 1, aftur: 0.1, inn: 0, blod: 0.05 }} lykill={v} merki={v ? 'Fer aftur út í blóðið' : 'Dælan skilar því í gallið'} />
export const Lyfin = ({ v }: Senueigindi) => <Fruman hratt={LYF} buid={LYF} s={v ? { ut: 0, aftur: 0.7, inn: 0, blod: 0.6 } : { ut: 1, aftur: 0.1, inn: 0, blod: 0.05 }} lykill={v} merki={v ? 'Lyfið gæti verið lengur í líkamanum' : 'Dælan losar líka lyf'} />
export const Rotor = ({ v }: Senueigindi) => <Fruman ferja s={v ? { ut: 0.5, aftur: 0.6, inn: 0, blod: 0.75 } : { ut: 0.8, aftur: 0.5, inn: 1, blod: 0.12 }} lykill={v} merki={v ? 'Ekkert er sótt til baka' : 'Lifrin sækir það sem slapp út'} />

/* ---------- Dökka lifrin ---------- */
export function Lifrin({ v }: Senueigindi) {
  const g = useNet('lifur'), k = useMjukt(v, 0.7), rot = useRef<THREE.Group>(null), e = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.5, clearcoat: 0.4, envMapIntensity: 0.3 }), []), a = useMemo(() => new THREE.Color('#8a4038'), []), b = useMemo(() => new THREE.Color('#2c2426'), [])
  useFrame(({ clock }) => { e.color.copy(a).lerp(b, k.current); if (rot.current) rot.current.rotation.y = 0.16 * Math.sin(clock.elapsedTime * 0.4) })
  return <Rammi y={0.45} snu={[0.12, -0.12, 0]}>
    <group position={[-0.9, 0.35, -0.3]} scale={0.85}><group ref={rot}><mesh geometry={g.heil} material={e} raycast={() => null} /></group></group>
    {/* Ein fruma stækkuð */}
    <group position={[2.05, -0.75, 0.9]}>
      <mesh renderOrder={5} raycast={() => null}><icosahedronGeometry args={[0.95, 4]} /><Gler c="#c87860" o={0.24} /></mesh>
      <mesh position={[0.1, 0.05, -0.1]} raycast={() => null}><sphereGeometry args={[0.3, 32, 24]} /><meshPhysicalMaterial color="#7a4a90" roughness={0.6} envMapIntensity={0.3} /></mesh>
      <Agnir n={60} litur="#241c20" r={0.06} f={(i, t, o) => { const q = S(k.current * 60 - i, 0, 5); if (q < 0.03) return false; const w = i * 2.39996, y = 1 - (2 * (i + 0.5)) / 60, r = Math.sqrt(1 - y * y), d = 0.48 + 0.3 * slembi(i, 1421); o.position.set(Math.cos(w) * r * d, y * d + 0.012 * Math.sin(t * 1.4 + i), Math.sin(w) * r * d); o.scale.setScalar(q * (0.8 + 0.7 * slembi(i, 1422))) }} />
      <Merki position={[0, -1.2, 0]} texti="Lifrarfruma" flokkur="daufur" />
    </group>
    <Merki key={v} position={[0, -2.85, 0]} texti={v ? 'Dökkt litarefni safnast í frumurnar' : 'Rauðbrún lifur'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Litur, gerð bilirúbíns, þvag, nýburar, erfðir og fjöldi ---------- */
export const Gulan = (q: Senueigindi) => <Augad {...q} />
export const Gerdin = ({ v }: Senueigindi) => <Sulur s={[{ n: 'Ósamtengt', h: v ? 0.12 : 0.85, c: BILI }, { n: 'Samtengt', h: v ? 0.85 : 0.06, c: BUID }]} merki={v ? 'Dubin-Johnson' : 'Gilbert'} />
export const Thvagid = () => <Sulur s={[{ n: 'Gerð I: 88%', h: 0.88, c: '#d06a8a' }, { n: 'Gerð III: 12%', h: 0.12, c: GRATT }]} merki="Kóproporfýrín í þvagi" />
export const Nyburar = ({ v }: Senueigindi) => <Ferlar v={v} dagar={[[0.03, 'Fæðing'], [0.51, '6 mánaða'], [0.85, 'Seinna']]} l={[{ f: (u) => 0.08 + 0.78 * S(u, 0.01, 0.1) * (1 - S(u, 0.14, 0.5)), c: BILI, n: 'Gula' }, { f: (u) => 0.08 + 0.42 * Math.exp(-(((u - 0.7) / 0.035) ** 2)) + 0.34 * Math.exp(-(((u - 0.9) / 0.03) ** 2)), c: '#e08048', n: 'Endurtekin gula' }]} merki={v ? 'Gulan getur komið aftur' : 'Gulan hverfur á 3 til 6 mánuðum'} />
export const Erfdir = ({ v }: Senueigindi) => <Vikjandi v={v} nr={10} haed={-0.22} merki={['Tvö heil gen: 25% líkur', 'Eitt breytt gen, arfberi: 50% líkur', 'Tvö breytt gen: 25% líkur']} />
export const Fjoldinn = ({ v }: Senueigindi) => <Punktar n={1000} b={40} lit={1} c={BILI} merki={v ? 'Einn í þremur svona hópum' : 'Færri en einn í 100 svona hópum'} />
