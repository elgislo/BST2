import { Suspense, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { useGler } from '../hormon/Ahrif'
import { MJO, ror, Takkar, undirslod, useLifur, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useMjukt, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { stokkva } from '../svid/leid'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'
import { lerp, LIT, Maelir, pakka } from './efni'

const HAMIR = ['edlilegt', 'vantar', 'insulin', 'offita'] as const
type Ham = (typeof HAMIR)[number]
/** fjoldi og staerd fitufrumna, fitusýrur og þríglýseríð í blóði, fita í lifur og ketónar. Allt til skýringar, ekki mældar tölur. */
interface Stada { n: string; fj: number; st: number; fs: number; tg: number; lif: number; ket: number; h: string; x: string; b: string; r?: string[]; smatt: string; sb?: string; sr?: string[]; til?: [string, string]; ord: [string, string, string] }
const T: Record<Ham, Stada> = {
  edlilegt: { n: 'Eðlilegt', fj: 0.72, st: 0.8, fs: 0.22, tg: 0.18, lif: 0.08, ket: 0, h: 'Fitan er örugg í geymslunni', x: 'Fituvefurinn tekur við fitunni eftir máltíð og skilar henni smám saman. Þess vegna safnast lítið af henni í blóð og lifur.', b: 'Gu 820, 821', smatt: 'Veldu hér fyrir ofan hvað bilar og fylgstu með lifrinni.', ord: ['eðlilegur', 'í lagi', 'lítil'] },
  vantar: { n: 'Fituvef vantar', fj: 0.1, st: 0.62, fs: 0.3, tg: 0.95, lif: 0.95, ket: 0, h: 'Engin geymsla og fitan endar í lifrinni', x: 'Í lipodystrophy vantar fituvef að hluta eða öllu leyti, frá fæðingu eða síðar. Fitan á engan samastað og safnast í blóð og lifur. Insúlín virkar líka mjög illa.', b: 'Gu 822, 952', r: ['safarzadeh13'], smatt: 'Leptínið er líka lágt. Þegar fólk fékk leptín sem lyf lækkaði blóðfitan, blóðsykurinn batnaði og fitan í lifrinni minnkaði.', sr: ['oral02', 'safarzadeh13'], til: ['Sjá fitulifur', '/sjukdomar/fitulifur'], ord: ['lítill', 'mjög há', 'mjög mikil'] },
  insulin: { n: 'Insúlín vantar', fj: 0.72, st: 0.5, fs: 1, tg: 0.5, lif: 0.42, ket: 1, h: 'Enginn heldur aftur af losuninni', x: 'Án insúlíns er ekkert sem hemur ensímið sem klýfur fituna. Fitusýrur flæða út í blóðið og lifrin býr til ketóna úr þeim. Þeir eru súrir og geta sýrt blóðið hættulega mikið.', b: 'Gu 943, 944; 490', smatt: 'Þetta gerist í sykursýki 1 ef insúlín vantar. Þess vegna léttist fólk oft hratt áður en hún greinist.', sb: 'Gu 951', til: ['Sjá sykursýki 1', '/sjukdomar/sykursyki1'], ord: ['rýrnar', 'mjög há', 'nokkur'] },
  offita: { n: 'Mikil offita', fj: 1, st: 1.12, fs: 0.62, tg: 0.6, lif: 0.66, ket: 0, h: 'Fita fer líka þangað sem hún á ekki heima', x: 'Frumurnar stækka og þeim getur fjölgað. Fita safnast þá oft líka í lifur og vöðva og þar truflar hún boð insúlíns.', b: 'Gu 850, 951', smatt: 'Bæði of lítill fituvefur og of mikill geta því endað eins: með fitu í lifrinni og insúlíni sem virkar illa.', sb: 'Gu 951, 952', til: ['Sjá offitu', '/sjukdomar/offita'], ord: ['mikill', 'há', 'mikil'] },
}
const FRUMUR = pakka(MJO ? 26 : 34, [2.35, 2.5, 1.5], 0.46, 0.74, 9), FM = new THREE.Vector3(-3.9, -0.2, 0), LM = new THREE.Vector3(4.1, 0.1, -0.4)
const AED: P3[] = [[-2.6, -1.5, 0.6], [-1.4, -0.5, 0.7], [0.2, 0.1, 0.6], [1.7, -0.3, 0.6], [2.9, -0.1, 0.5]]

function Senan({ s }: { s: Stada }) {
  const g = useLifur(), N = useMjukt(s.fj, 1.2), S = useMjukt(s.st, 1), F = useMjukt(s.fs, 1.2), G = useMjukt(s.tg, 1.2), L = useMjukt(s.lif, 0.7), K = useMjukt(s.ket, 1), glas = useGler('#ff7a70', 0.8), aed = useMemo(() => ror(AED, 0.5, 120, 28), []), leid = useMemo(() => new THREE.CatmullRomCurve3(AED.map((p) => new THREE.Vector3(...p)), false, 'centripetal'), []), v = useMemo(() => new THREE.Vector3(), [])
  const lif = useMemo(() => { const m = vefjaefni({ a: '#8c3a30', b: '#5a1d1a', tid: 2.6, hryf: 0.012, gljai: 0.55, gegn: 0.99 }); m.opacity = 0.5; m.depthWrite = false; return m }, []), c = useMemo(() => [new THREE.Color('#8c3a30'), new THREE.Color('#d8a860')], [])
  const inni = useMemo(() => { const p = g.heil.attributes.position, m = new THREE.Vector3(-0.55, 0.35, 0.75), w = new THREE.Vector3(); return Array.from({ length: 230 }, (_, i) => w.fromBufferAttribute(p, Math.floor(slembi(i, 50) * p.count)).lerp(m, 0.12 + 0.8 * Math.sqrt(slembi(i, 51))).clone()) }, [g])
  useFrame(() => { lif.color.copy(c[0]).lerp(c[1], 0.75 * L.current) })
  const rad = (i: number) => { const u = mjuk((i - 1) / FRUMUR.length, (i + 1.5) / FRUMUR.length, N.current * 1.04); return FRUMUR[i].r * S.current * u }
  return <group>
    <group position={FM}>
      <Agnir n={FRUMUR.length} litur={LIT.fita} ljos={0.06} f={(i, t, o) => { const r = rad(i); if (r < 0.02) return false; o.position.copy(FRUMUR[i].p); o.scale.setScalar(r * (1 + 0.012 * Math.sin(t * 1.2 + i))) }}><sphereGeometry args={[1, 40, 30]} /></Agnir>
      <Agnir n={FRUMUR.length} litur={LIT.kjarni} ljos={0.06} f={(i, _t, o) => { const r = rad(i); if (r < 0.2) return false; const w = slembi(i, 6) * 6.283; v.set(Math.cos(w) * 0.8, Math.sin(w) * 0.8, 0.6).normalize(); o.position.copy(FRUMUR[i].p).addScaledVector(v, r * 0.98); o.quaternion.setFromUnitVectors(Z, v); o.scale.set(0.13, 0.1, 0.04) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
    </group>
    <mesh geometry={aed} material={glas} raycast={() => null} renderOrder={5} />
    <Agnir n={16} litur="#c8262c" f={(i, t, o) => { const u = (slembi(i, 7) + t * 0.08) % 1; leid.getPoint(u, o.position); o.position.y += 0.5 * (slembi(i, 8) - 0.5); o.position.z += 0.4 * (slembi(i, 9) - 0.5); o.rotation.set(t * 0.6 + i, i, 0); const q = 0.17 * Math.min(1, u * 9, (1 - u) * 9); o.scale.set(q, q * 0.45, q) }}><sphereGeometry args={[1, 18, 12]} /></Agnir>
    {/* Fitusýrur úr fituvefnum og þríglýseríð sem sveima í blóðinu */}
    <Agnir n={110} litur={LIT.fitusyra} ljos={0.8} r={0.075} f={(i, t, o) => { if (slembi(i, 12) > F.current) return false; const u = (slembi(i, 13) + t * 0.12) % 1, p = FRUMUR[Math.floor(slembi(i, 14) * FRUMUR.length * Math.max(0.12, N.current * 0.95))].p; if (u < 0.35) { const k = u / 0.35; o.position.set(lerp(p.x + FM.x, AED[0][0], k), lerp(p.y + FM.y, AED[0][1], k), lerp(p.z + 0.7, 0.6, k)) } else { leid.getPoint((u - 0.35) / 0.65, o.position); o.position.y += 0.55 * (slembi(i, 15) - 0.5); o.position.z += 0.4 * (slembi(i, 16) - 0.5) } o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }} />
    <Agnir n={26} litur={LIT.kylo} ljos={0.2} f={(i, t, o) => { if (slembi(i, 17) > G.current) return false; const u = (slembi(i, 18) + t * 0.05) % 1; leid.getPoint(u, o.position); o.position.y += 0.45 * (slembi(i, 19) - 0.5); o.position.z += 0.3 * slembi(i, 20); o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)) }}><sphereGeometry args={[0.17, 24, 18]} /></Agnir>
    <group position={LM} scale={MJO ? 0.86 : 0.92}>
      <mesh geometry={g.heil} material={lif} raycast={() => null} renderOrder={4} />
      <Agnir n={230} litur={LIT.fita} ljos={0.12} f={(i, t, o) => { const k = mjuk(0, 0.12, L.current - slembi(i, 52) * 0.92); if (k < 0.02) return false; o.position.copy(inni[i]); o.scale.setScalar(k * (0.11 + 0.1 * slembi(i, 53)) * (1 + 0.03 * Math.sin(t * 1.5 + i))) }}><sphereGeometry args={[1, 20, 14]} /></Agnir>
      {/* Ketónar út úr lifrinni */}
      <Agnir n={80} litur={LIT.ketonar} ljos={0.9} f={(i, t, o) => { if (slembi(i, 54) > K.current) return false; const u = (slembi(i, 55) + t * 0.14) % 1, p = inni[i]; o.position.set(p.x + 0.4 * u, p.y + 3.6 * u, p.z + 0.8 * u); o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5)) }}><tetrahedronGeometry args={[0.15, 0]} /></Agnir>
    </group>
    <Merki position={[FM.x, FM.y - 2.9, 0.5]} texti="Fituvefur" flokkur="daufur" /><Merki position={[0.2, 1.05, 0.7]} texti="Blóð" flokkur="daufur" /><Merki position={[LM.x, LM.y - 2.7, 0.5]} texti="Lifur" flokkur="daufur" />
    {s.ket > 0.3 && <Merki position={[LM.x + 0.2, 3.2, 0.6]} hlid={MJO ? 0 : -60} texti="Ketónar" flokkur={MJO ? 'fremst' : 'lina fremst'} />}
  </group>
}
const Z = new THREE.Vector3(0, 0, 1)
const HORN: Horn = MJO ? { fra: [0.2, 1.4, 36], a: [0.2, 0, 0] } : { fra: [0.3, 1.4, 21.5], a: [0.3, 0, 0] }
export default function Bilun({ ramma }: { ramma: Rammi }) {
  const [h, setH] = useState<Ham>(() => undirslod(HAMIR, 'edlilegt')), s = T[h]
  return <Leiksvid {...ramma} lykill={h} blad={<>
    <h2>{s.h}</h2><Mal>{s.x} <H b={s.b} r={s.r} /></Mal>
    <Takkar merki="Hvað bilar" kostir={HAMIR.map((k) => [k, T[k].n] as [Ham, string])} gildi={h} velja={setH} />
    <div className="lifrarmaelar"><Maelir n="Fituvefur" v={(s.fj * s.st) / 1.2} texti={s.ord[0]} c={LIT.fita} /><Maelir n="Fita í blóði" v={Math.max(s.fs, s.tg)} texti={s.ord[1]} illa={h !== 'edlilegt'} c={LIT.fitusyra} /><Maelir n="Fita í lifur" v={s.lif} texti={s.ord[2]} illa={h !== 'edlilegt'} c="#d8a860" /></div>
    {s.til && <div className="takkar"><button type="button" onClick={() => stokkva(s.til![1])}>{s.til[0]}</button></div>}
    <Mal className="smatt">{s.smatt} {(s.sb || s.sr) && <H b={s.sb} r={s.sr} />}</Mal></>}>
    <Strigi horn={HORN} hlidrun={0.12} min={5} max={40} ljomi={0.22} lysing="Fituvefur, blóðæð og lifur sem sýna hvert fitan fer þegar geymslan bilar"><Suspense fallback={null}><Senan s={s} /></Suspense></Strigi>
  </Leiksvid>
}
