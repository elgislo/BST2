import { Suspense, useMemo, useState } from 'react'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Hofud } from '../eyra/Hofud'
import { Aed, Hluti, ror, Takkar, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { glerefni, Leiksvid, slembi, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { MJO } from './Likon'

/** Hnit heilans eins og í heili.glb: 1 eining = 10 cm. Höfuðið er í hnitum hofud.glb og fært á sinn stað. */
const K = 10, O: P3 = [0, 6.92, 0.1], HOFUD: P3 = [0, 6.58, -0.07]
type Leid = 'allar' | 'gamla' | 'eldri' | 'nyja'
const LIT: Record<Exclude<Leid, 'allar'>, string> = { gamla: '#ff9a5a', eldri: '#ffd84a', nyja: '#6fc4ff' }
const LEIDIR: Record<Leid, { h: string; x: string; b: string; s?: string }> = {
  allar: { h: 'Lyktin sleppir millistöðinni', x: 'Önnur skynfæri senda boðin fyrst í stúkuna. Lyktin fer beint í heilabörkinn við gagnaugað.', b: 'Gu 651', s: 'Lyktarklumban er ekki venjuleg taug. Hún er hluti af heilanum sjálfum sem teygir sig fram yfir nefið.' },
  gamla: { h: 'Elsta leiðin kveikir viðbrögð', x: 'Hún liggur til kjarna framan við undirstúkuna. Munnvatnið rennur og þú sleikir út um þegar þú finnur matarlykt.', b: 'Gu 651', s: 'Þetta gerist líka hjá dýrum sem hafa aðeins þessa leið eftir.' },
  eldri: { h: 'Hér lærist hvað er gott og vont', x: 'Hún fer í möndluna og piriform cortex og þaðan í drekann. Þess vegna getur þér boðið við mat sem þú ældir einu sinni af.', b: 'Gu 651', s: 'Möndlan og drekinn tengjast líka tilfinningum og minni.' },
  nyja: { h: 'Yngsta leiðin greinir lyktina', x: 'Hún kemur við í stúkunni og endar neðst á ennisblaðinu. Þar áttar þú þig á því hvaða lykt þetta er.', b: 'Gu 651', s: 'Þetta er að mestu þekkt úr rannsóknum á öpum.' },
}
const KL: P3 = [0.05, 6.845, 0.6], SKIPTI: P3 = [0.12, 6.86, 0.2], V = { septum: [0.035, 6.98, 0.2], undir: [0.05, 6.93, 0.1], piri: [0.27, 6.85, 0.16], mandla: [0.23, 6.88, 0.08], dreki: [0.29, 6.86, -0.08], stuka: [0.08, 7.05, -0.06], enni: [0.26, 6.92, 0.42] } as Record<string, P3>
const NEF: P3[] = [[0.03, 6.68, 0.6], [0.035, 6.68, 0.55], [0.03, 6.68, 0.65], [0.05, 6.69, 0.58]]
function leidir() {
  const u = { stofn: [] as THREE.BufferGeometry[], gamla: [] as THREE.BufferGeometry[], eldri: [] as THREE.BufferGeometry[], nyja: [] as THREE.BufferGeometry[] }
  for (const h of [-1, 1]) for (let i = 0; i < 6; i++) {
    const d = (p: P3, k = 1): P3 => [h * (p[0] + (slembi(i, 1) - 0.5) * 0.02 * k), p[1] + (slembi(i, 2) - 0.5) * 0.016 * k, p[2] + (slembi(i, 3) - 0.5) * 0.02 * k], R = (l: P3[], r = 0.0036) => ror(l, r, 90, 8)
    u.stofn.push(R([d([KL[0], KL[1], KL[2] - 0.05], 0.8), d([0.06, 6.835, 0.45], 0.7), d([0.08, 6.85, 0.32], 0.7), d(SKIPTI, 0.8)]))
    if (i < 3) { u.gamla.push(R([d(SKIPTI), d([0.07, 6.93, 0.21]), d(V.septum)]), R([d(V.septum), d([0.04, 6.96, 0.15]), d(V.undir)])) }
    u.eldri.push(R([d(SKIPTI), d([0.2, 6.83, 0.19]), d(V.piri, 1.6), d(V.mandla, 2)])); if (i < 4) u.eldri.push(R([d(V.mandla, 2), d([0.27, 6.85, 0.02], 1.4), d(V.dreki, 1.6), d([0.31, 6.87, -0.18], 1.4)]))
    if (i < 4) u.nyja.push(R([d(V.piri, 1.4), d([0.2, 6.95, 0.06]), d([0.1, 7.02, 0]), d(V.stuka, 1.4)]), R([d(V.stuka, 1.4), d([0.12, 7.12, 0.08]), d([0.22, 7.08, 0.26]), d(V.enni, 3)]))
  }
  return Object.fromEntries(Object.entries(u).map(([k, l]) => [k, mergeGeometries(l)!])) as Record<keyof typeof u, THREE.BufferGeometry>
}
const thraedir = () => mergeGeometries([-1, 1].flatMap((h) => NEF.map((p, i) => ror([[h * p[0], p[1], p[2]], [h * (p[0] + 0.004), 6.75, p[2] - 0.005], [h * (0.045 + 0.01 * (i % 2)), 6.835, 0.56 + (p[2] - 0.6) * 0.6]], 0.003, 30, 7))))!
function Senan({ leid }: { leid: Leid }) {
  const h = useNet('heili'), L = useMemo(leidir, []), T = useMemo(thraedir, []), gler = useMemo(() => glerefni('#ff9a90', 0.075), []), kul = useMemo(() => new THREE.SphereGeometry(1, 32, 24), []), a = (k: Leid) => leid === 'allar' || leid === k, b = (k: Leid) => (a(k) ? 1 : 0.14)
  return <group scale={K} position={O.map((x) => -x * K) as P3}>
    <group position={HOFUD} scale={0.1}><Hofud gler styrkur={0.28} /></group>
    {['ennisblad', 'hreyfiborkur', 'skynborkur', 'gagnaugablad', 'hvirfilblad', 'hnakkablad', 'litliheili', 'bru', 'midheili', 'maenukylfa'].map((n) => <mesh key={n} geometry={h[n]} material={gler} raycast={() => null} renderOrder={6} />)}
    <Hluti geo={h.mandla} gerd={{ a: '#f0a03c', b: '#a05a1c', tid: 30, hryf: 0.001 }} birta={a('eldri') ? 0.95 : 0.12} /><Hluti geo={h.dreki} gerd={{ a: '#e8c84a', b: '#a0801c', tid: 30, hryf: 0.001 }} birta={a('eldri') ? 0.8 : 0.1} /><Hluti geo={h.stuka} gerd={{ a: '#7ab4e8', b: '#3a6aa0', tid: 30, hryf: 0.001 }} birta={leid === 'nyja' ? 0.7 : 0.12} /><Hluti geo={h.undirstuka} gerd={{ a: '#ff9a7a', b: '#a84a3a', tid: 30, hryf: 0.001 }} birta={a('gamla') ? 0.85 : 0.12} />
    <Aed geo={T} litur="#f6e6a0" ljos="#ffe27a" puls={1.2} hradi={1} /><Aed geo={L.stofn} litur="#f6dc7a" ljos="#ffe27a" puls={1.2} hradi={0.9} />
    {(['gamla', 'eldri', 'nyja'] as const).map((k) => <Aed key={k} geo={L[k]} litur={LIT[k]} ljos={LIT[k]} puls={a(k) ? 1.3 : 0} birta={b(k)} hradi={0.9} />)}
    {[-1, 1].map((s) => <group key={s}><mesh geometry={kul} position={[s * KL[0], KL[1], KL[2] - 0.01]} scale={[0.022, 0.016, 0.062]} raycast={() => null}><meshPhysicalMaterial color="#f6dc7a" emissive="#c09020" emissiveIntensity={0.2} roughness={0.35} clearcoat={0.6} /></mesh>
      <mesh geometry={kul} position={[s * V.piri[0], V.piri[1], V.piri[2]]} scale={[0.055, 0.022, 0.07]} raycast={() => null}><meshPhysicalMaterial color={LIT.eldri} emissive={LIT.eldri} emissiveIntensity={0.12} transparent opacity={a('eldri') ? 0.65 : 0.1} roughness={0.4} /></mesh>
      <mesh geometry={kul} position={[s * V.enni[0], V.enni[1], V.enni[2]]} scale={[0.1, 0.026, 0.09]} raycast={() => null}><meshPhysicalMaterial color={LIT.nyja} emissive={LIT.nyja} emissiveIntensity={0.15} transparent opacity={a('nyja') ? 0.6 : 0.08} roughness={0.4} /></mesh></group>)}
    <Merki position={[-0.05, 6.84, 0.63]} hlid={MJO ? 90 : 40} texti="Lyktarklumba" flokkur={leid === 'allar' ? 'lina fremst' : 'lina'} />
    {leid === 'gamla' && <Merki position={[-0.05, 6.93, 0.12]} hlid={100} texti="Undirstúka" flokkur="lina fremst" />}
    {(leid === 'eldri' || (leid === 'allar' && !MJO)) && <><Merki position={[-0.23, 6.88, 0.08]} hlid={-110} texti="Mandla" flokkur="lina" /><Merki position={[-0.28, 6.85, 0.2]} hlid={-60} texti="Piriform cortex" flokkur="lina" />{leid === 'eldri' && <Merki position={[-0.3, 6.87, -0.16]} hlid={-140} texti="Dreki" flokkur="lina" />}</>}
    {leid === 'nyja' && <><Merki position={[-0.1, 7.06, -0.08]} hlid={130} texti="Stúka" flokkur="lina" /><Merki position={[-0.28, 6.92, 0.46]} hlid={60} texti="Orbitofrontal cortex" flokkur="lina fremst" /></>}
  </group>
}
export default function Braut({ ramma }: { ramma: Rammi }) {
  const [leid, setL] = useState<Leid>('allar'), l = LEIDIR[leid]
  return <Leiksvid {...ramma} lykill={leid} blad={<><Takkar merki="Leið" kostir={[['allar', 'Allar'], ['gamla', 'Elsta'], ['eldri', 'Sú næsta'], ['nyja', 'Yngsta']]} gildi={leid} velja={setL} /><h2>{l.h}</h2>
    <Mal>{l.x} <H b={l.b} /></Mal>{l.s && <Mal className="smatt">{l.s} <H b={leid === 'eldri' ? 'Gu 718, 719' : l.b === 'Gu 651' && leid === 'allar' ? 'Gu 650' : 'Gu 651'} /></Mal>}</>}>
    <Strigi horn={{ fra: MJO ? [-22, 5, 32] : [-19, 4.5, 17], a: [0, MJO ? -3 : 0, MJO ? 0 : 0.6] }} hlidrun={0.12} min={5} max={110} ljomi={0.26} lysing="Leiðir lyktarinnar frá nefinu inn í heilann"><Suspense fallback={null}><Senan leid={leid} /></Suspense></Strigi>
  </Leiksvid>
}
