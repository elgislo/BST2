import { Suspense, useMemo, useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { useGler } from '../hormon/Ahrif'
import { MJO, ror, Sledi, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { grein } from '../lyfin/vefir/sameiginlegt/grunnur'
import { useMjukt, useNet, useVef, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { stokkva } from '../svid/leid'
import { Merki } from '../svid/Merki'
import { Efni, lerp, LIT, Maelir, magnord, pakka } from './efni'

const METT = '#6fe0a0', SVANG = '#ff9a4a'
const LEID: P3[] = [[-3.6, -2.4, 0.5], [-4.3, -0.6, 0.2], [-3.9, 1.2, 0], [-2.2, 2.1, 0], [0.6, 2.05, 0], [3.4, 2.15, 0], [6, 2.5, 0]]
const FRUMUR = pakka(MJO ? 26 : 34, [2.7, 1.8, 1.4], 0.44, 0.68, 5), FM = new THREE.Vector3(-2.3, -3.1, 0)
/** Taugafrumurnar tvær undir æðinni. Sú vinstri dregur úr svengd og sú hægri eykur hana. */
const TAUG: { x: number; c: string }[] = [{ x: -0.55, c: METT }, { x: 2.75, c: SVANG }], TY = 0.25
const GREINAR: P3[][] = [[[0, 0.2, 0], [-0.25, 0.65, 0.1], [-0.6, 1.05, 0.05], [-0.7, 1.35, 0.1]], [[0.05, 0.25, 0], [0.2, 0.7, 0.05], [0.15, 1.05, 0.1], [0.35, 1.38, 0]], [[-0.2, 0.05, 0], [-0.75, 0.25, 0.15], [-1.1, 0.6, 0.1]], [[0.2, 0.05, 0], [0.7, 0.3, -0.1], [1.05, 0.7, 0]]]
const SX = 1.75
const SIMI: P3[][] = TAUG.map((t) => [[t.x, TY - 0.2, 0], [lerp(t.x, SX, 0.25), -0.7, 0.1], [lerp(t.x, SX, 0.7), -1.35, 0.1], [lerp(t.x, SX, 0.88), -2, 0.1]])

function Taug({ k, virkni }: { k: number; virkni: () => number }) {
  const { x, c } = TAUG[k], g = useMemo(() => GREINAR.map((p) => grein(p, 0.13, 0.035)), []), simi = useMemo(() => grein(SIMI[k], 0.12, 0.06), [k]), ferill = useMemo(() => new THREE.CatmullRomCurve3(SIMI[k].map((p) => new THREE.Vector3(...p))), [k])
  const m = useMemo(() => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.1, roughness: 0.42, clearcoat: 0.6, envMapIntensity: 0.35 }), [c]), dauf = useMemo(() => new THREE.Color('#6a5a72'), []), skaer = useMemo(() => new THREE.Color(c), [c])
  useFrame(({ clock }) => { const v = virkni(); m.color.copy(dauf).lerp(skaer, 0.25 + 0.75 * v); m.emissive.copy(m.color); m.emissiveIntensity = 0.06 + 0.4 * v * (0.5 + 0.5 * Math.sin(clock.elapsedTime * (3 + 5 * v) + k)) })
  return <>
    <group position={[x, TY, 0]}><mesh material={m} scale={[0.4, 0.34, 0.34]} raycast={() => null}><sphereGeometry args={[1, 40, 30]} /></mesh>{g.map((q, i) => <mesh key={i} geometry={q} material={m} raycast={() => null} />)}
      <mesh position={[0, 0.02, 0.24]} raycast={() => null}><sphereGeometry args={[0.15, 28, 20]} /><Efni c="#f0e2ff" /></mesh></group>
    <mesh geometry={simi} material={m} raycast={() => null} />
    <Agnir n={16} litur={c} ljos={1.2} r={0.075} f={(i, t, o) => { const v = virkni(); if (slembi(i, 41 + k) > v) return false; const u = (slembi(i, 43 + k) + t * 0.42) % 1; ferill.getPoint(u, o.position); o.position.z += 0.13; o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }} />
  </>
}

function Senan({ f, lep }: { f: number; lep: number }) {
  const F = useMjukt(f, 1.6), L = useMjukt(lep, 1.3), heili = useNet('heili'), glas = useGler('#ff7a70', 0.8), aed = useMemo(() => ror(LEID, 0.42, 160, 28), []), leid = useMemo(() => new THREE.CatmullRomCurve3(LEID.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), []), gler = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#c79ab8', transparent: true, opacity: 0.09, roughness: 0.4, clearcoat: 0.5, depthWrite: false }), [])
  const stofn = useVef({ a: '#c98a90', b: '#6d3a48', tid: 6, hryf: 0.006, gljai: 0.3 }), us = useRef<THREE.MeshPhysicalMaterial>(null), v = useMemo(() => new THREE.Vector3(), []), rad = (i: number) => FRUMUR[i].r * lerp(0.42, 1.04, F.current)
  useFrame(({ clock }) => { if (us.current) us.current.emissiveIntensity = 0.5 + 0.3 * Math.sin(clock.elapsedTime * 2.4) })
  return <group position={[0, 0.3, 0]}>
    {/* Hvar þetta er: undirstúkan í heilanum */}
    <group position={[MJO ? 2.9 : 5, MJO ? 4.3 : -2.2, -1.2]} rotation={[0.05, -1.2, 0]} scale={MJO ? 1.2 : 1.35}><group position={[0, -7, 0.05]}>
      {['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={heili[k]} material={gler} raycast={() => null} renderOrder={3} />)}{['bru', 'midheili', 'maenukylfa', 'heiladingull'].map((k) => <mesh key={k} geometry={heili[k]} material={stofn} raycast={() => null} />)}
      <mesh geometry={heili.undirstuka} raycast={() => null}><meshPhysicalMaterial ref={us} color={LIT.leptin} emissive={LIT.leptin} emissiveIntensity={0.6} roughness={0.4} /></mesh></group></group>
    <group position={FM}>
      <Agnir n={FRUMUR.length} litur={LIT.fita} ljos={0.06} f={(i, t, o) => { o.position.copy(FRUMUR[i].p); o.scale.setScalar(rad(i) * (1 + 0.012 * Math.sin(t * 1.3 + i))) }}><sphereGeometry args={[1, 40, 30]} /></Agnir>
      <Agnir n={FRUMUR.length} litur={LIT.kjarni} ljos={0.06} f={(i, _t, o) => { const r = rad(i), w = slembi(i, 6) * 6.283, c = 0.6; v.set(Math.cos(w) * 0.8, Math.sin(w) * 0.8, c).normalize(); o.position.copy(FRUMUR[i].p).addScaledVector(v, r * 0.98); o.quaternion.setFromUnitVectors(Z, v); o.scale.set(0.13, 0.1, 0.04) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    </group>
    <mesh geometry={aed} material={glas} raycast={() => null} renderOrder={5} />
    <Agnir n={22} litur="#c8262c" f={(i, t, o) => { const u = (slembi(i, 7) + t * 0.05) % 1; leid.getPoint(u, o.position); o.position.y += 0.4 * (slembi(i, 8) - 0.5); o.position.z += 0.4 * (slembi(i, 9) - 0.5); o.rotation.set(t * 0.6 + i, i, 0); const s = 0.16 * Math.min(1, u * 12, (1 - u) * 12); o.scale.set(s, s * 0.45, s) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    {/* Leptín: úr fitufrumunum, upp með blóðinu og niður á taugafrumurnar */}
    <Agnir n={130} litur={LIT.leptin} ljos={0.9} f={(i, t, o) => {
      if (slembi(i, 12) > L.current) return false
      const u = (slembi(i, 13) + t * 0.07) % 1, p = FRUMUR[Math.floor(slembi(i, 14) * FRUMUR.length)].p, k = slembi(i, 15) < 0.5 ? 0 : 1, ut = k ? 0.76 : 0.57
      if (u < 0.2) { const q = u / 0.2; o.position.set(lerp(p.x + FM.x, LEID[0][0], q), lerp(p.y + FM.y, LEID[0][1], q), lerp(p.z + 0.8, LEID[0][2], q)) }
      else if (u < 0.8) { leid.getPoint(((u - 0.2) / 0.6) * ut, o.position); o.position.y += 0.3 * (slembi(i, 16) - 0.5); o.position.z += 0.3 * slembi(i, 17) }
      else { const q = (u - 0.8) / 0.2, a = slembi(i, 18) * 6.283; leid.getPoint(ut, o.position); o.position.lerp(v.set(TAUG[k].x + Math.cos(a) * 0.42, TY + Math.abs(Math.sin(a)) * 0.38, 0.35), mjuk(0, 1, q)) }
      o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 9))
    }}><icosahedronGeometry args={[0.095, 0]} /></Agnir>
    <Taug k={0} virkni={() => L.current} /><Taug k={1} virkni={() => 1 - L.current} />
    <Merki position={[FM.x + 0.4, FM.y - 1.9, 1]} texti="Fituvefur" flokkur="daufur" />{lep > 0.12 && <Merki position={[-4.1, 0.4, 0.4]} hlid={MJO ? 0 : -40} texti="Leptín" flokkur={MJO ? 'daufur' : 'lina'} />}
    <Merki position={[TAUG[0].x, TY - 0.5, 0.4]} texti="POMC-fruma" ord="POMC" flokkur={lep > 0.5 ? 'fremst' : 'daufur'} /><Merki position={[TAUG[1].x, TY - 0.5, 0.4]} texti="NPY-fruma" ord="NPY" flokkur={lep < 0.5 ? 'fremst' : 'daufur'} />
    <Merki position={[SX, -2.35, 0.2]} texti={lep > 0.62 ? 'Minni svengd' : lep > 0.38 ? 'Jafnvægi' : 'Meiri svengd'} flokkur="" /><Merki position={MJO ? [2.9, 4.2, -0.8] : [5, -2.33, -0.8]} hlid={MJO ? 0 : -50} texti="Undirstúka" flokkur={MJO ? 'daufur' : 'lina'} />
  </group>
}
const Z = new THREE.Vector3(0, 0, 1)
const HORN: Horn = MJO ? { fra: [0, 0.4, 27], a: [0.1, 0, 0] } : { fra: [0, 0.6, 16.5], a: [0.4, 0.2, 0] }
export default function Bodin({ ramma }: { ramma: Rammi }) {
  const [f, setF] = useState(0.55), [vant, setVant] = useState(false), lep = vant ? 0 : f
  const h = vant ? (f > 0.4 ? 'Fullar birgðir en heilinn veit það ekki' : 'Engin boð berast') : f > 0.7 ? 'Heilinn fær að vita að nóg sé til' : f < 0.35 ? 'Forðinn minnkar og svengdin eykst' : 'Fitan segir heilanum hve mikið er til'
  return <Leiksvid {...ramma} lykill={`${vant}${f > 0.7}${f < 0.35}`} blad={<>
    <h2>{h}</h2>
    <Mal>{vant ? <>Fáein börn fæðast án leptíns. Undirstúkan telur þá að líkaminn sé að svelta. Þau eru stöðugt svöng og þyngjast mikið frá unga aldri. <H b="RD 424" r={['montague97']} /></> : f < 0.35 ? <>Minni fita þýðir minna leptín. Þá róast POMC-frumurnar og NPY-frumurnar taka við. Svengdin eykst og líkaminn sparar orku. <H b="Gu 846, 847, 849" /></> : <>Fitufrumur losa hormónið leptín, meira eftir því sem fitan er meiri. Í undirstúkunni örvar það frumur sem draga úr svengd og hemur þær sem auka hana. <H b="Gu 846, 847, 849" /></>}</Mal>
    <Sledi n="Fituforði" v={f} set={setF} min={0.05} max={1} gildi={magnord(f)} />
    <div className="lifrarmaelar"><Maelir n="Leptín" v={lep} texti={vant ? 'ekkert' : magnord(lep)} c={LIT.leptin} /><Maelir n="Svengd" v={1 - lep} texti={magnord(1 - lep)} c={SVANG} /><Maelir n="Orkunotkun" v={0.25 + 0.6 * lep} texti={magnord(0.25 + 0.6 * lep)} c={METT} /></div>
    <div className="takkar"><button type="button" className="adal" aria-pressed={vant} onClick={() => { setVant(!vant); if (!vant) setF(0.9) }}>{vant ? 'Láta leptín virka' : 'Taka leptínið burt'}</button><button type="button" onClick={() => stokkva('/sjukdomar/offita')}>Sjá offitu</button></div>
    <Mal className="smatt">{vant ? <>Barn með þennan skort fékk leptín sem lyf. Matarlystin minnkaði og fitan á líkamanum með. <H b="RD 424" r={['farooqi99']} /></> : f > 0.7 ? <>Hjá flestum með offitu er leptínið hátt en heilinn svarar því illa. Það er ekki leptínskortur. <H b="Gu 847, 849; 500" /></> : f < 0.35 ? <>Í svelti fellur leptínið og þá dofna líka varnir líkamans. <H b="Ja 559" /></> : <>Leptín hækkar líka rétt fyrir kynþroska. Það gæti verið merki til heilans um að forðinn dugi. <H b="557" /></>}</Mal></>}>
    <Strigi horn={HORN} hlidrun={0.12} min={5} max={36} ljomi={0.24} lysing="Fitufrumur senda leptín með blóði til tveggja taugafrumna í undirstúku"><Suspense fallback={null}><Senan f={f} lep={lep} /></Suspense></Strigi>
  </Leiksvid>
}
