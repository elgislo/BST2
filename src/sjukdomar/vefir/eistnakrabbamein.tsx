import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { Gluggi, hnudur, hreint } from './sameiginlegt/gluggi'

/** ae: stærð hnútsins. fy: afbrigðilegar kímfrumur fylla sáðpípluna. ut: þær vaxa út úr henni. eista: eistað er á sínum stað. leid: glugginn sýnir leiðina upp í kvið og lungu. ei: eitlar. lu: lungu. pt: cisplatín. */
const STIG = [
  { ae: 0, fy: 0, ut: 0, eista: 1, leid: 0, ei: 0, lu: 0, pt: 0, merki: 'Sáðpíplur í sneið', nar: 'Sáðfrumur þroskast' },
  { ae: 0.18, fy: 0.6, ut: 0, eista: 1, leid: 0, ei: 0, lu: 0, pt: 0, merki: 'Lítið sést að utan', nar: 'Stórar frumur' },
  { ae: 0.6, fy: 1, ut: 1, eista: 1, leid: 0, ei: 0, lu: 0, pt: 0, merki: 'Harður hnútur', nar: 'Frumur brjótast út' },
  { ae: 0.85, fy: 1, ut: 1, eista: 1, leid: 1, ei: 0.8, lu: 0, pt: 0, merki: 'Hnúturinn stækkar', nar: 'Eitlar stækka' },
  { ae: 0.95, fy: 1, ut: 1, eista: 1, leid: 1, ei: 1, lu: 1, pt: 0, merki: 'Hnúturinn fyllir eistað', nar: 'Meinvörp í lungum' },
  { ae: 0, fy: 1, ut: 1, eista: 0, leid: 1, ei: 0, lu: 0, pt: 0, merki: 'Eistað er farið', nar: 'Engin dreifing' },
  { ae: 0, fy: 1, ut: 1, eista: 0, leid: 1, ei: 0.12, lu: 0.1, pt: 1, merki: 'Eistað er farið', nar: 'Cisplatín eyðir hnútunum' },
]
const PI = Math.PI, HNUTUR: P3 = [3.1, -7.1, 0], EITLAR: P3[] = [[0.3, 1.55, 0.35], [-0.06, 1.75, 0.4], [0.36, 1.95, 0.35], [-0.02, 2.2, 0.42], [0.34, 2.4, 0.3], [0.02, 1.35, 0.42]]
const LUNGU: P3[] = [[-0.75, 3.6, 0.95], [-0.55, 4.4, 0.75], [0.75, 3.5, 0.95], [0.6, 4.3, 0.85], [-0.85, 3.05, 0.75], [0.9, 3.05, 0.6], [-0.4, 3.45, 1.0]]
/** Lög af kímfrumum í sáðpíplunni, frá veggnum og inn að miðju. */
const HK = [0.62, 0.46, 0.31, 0.18], HN = [24, 18, 12, 8], KR = [0.078, 0.07, 0.055, 0.034], KIM = HK.flatMap((r, l) => Array.from({ length: HN[l] }, (_, i) => ({ r, l, w: ((i + 0.5 * (l % 2)) / HN[l]) * 2 * PI, m: slembi(i + l * 40, 1) })))
const ILL = Array.from({ length: 74 }, (_, i) => ({ r: 0.62 * (1 - Math.sqrt(i / 74) * 0.98), w: i * 2.399963, m: (i / 74) * 0.75, ut: i % 3 === 0 }))
/** Aðeins sá hluti formsins sem er neðan við y1. */
function nedan(g0: THREE.BufferGeometry, y1: number) { const g = hreint(g0), P = g.attributes.position, ix = g.index!, u: number[] = []; for (let i = 0; i < ix.count; i += 3) { const k = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (k.every((q) => P.getY(q) < y1)) u.push(...k) } g.setIndex(u); return g }
/** Skorið eista með hnút sem vex í sneiðinni. Glugginn sýnir eina sáðpíplu og svo leiðina upp að ósæð og í lungu. */
export function Eistad({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('aexlun'), at = useNet('atlas'), on = useNet('ondun'), ka = useNet('karl')
  const AE = useMjukt(a.ae, 0.8), FY = useMjukt(a.fy, 0.5), UT = useMjukt(a.ut, 0.5), ES = useMjukt(a.eista, 1.2), LE = useMjukt(a.leid, 1.6), EI = useMjukt(a.ei, 0.5), LU = useMjukt(a.lu, 0.5), PT = useMjukt(a.pt, 0.6), T = useRef(0), allt = useRef<THREE.Group>(null), hn = useRef<THREE.Group>(null), pipla = useRef<THREE.Group>(null), leidin = useRef<THREE.Group>(null)
  const eista = useVef({ a: '#d8c8bc', b: '#a88c84', tid: 1.5, hryf: 0.01, tvihlida: true }), flotur = useVef({ a: '#d4b8a4', b: '#b08c78', tid: 3, hryf: 0.01, gljai: 0.35, brun: 0 }), piplur = useVef({ a: '#d89a7c', b: '#9c5844', tid: 3, hryf: 0.015, gljai: 0.6 }), lyppa = useVef({ a: '#d87868', b: '#983c34', tid: 3, hryf: 0.015, gljai: 0.6 }), ras = useVef({ a: '#7c9cd4', b: '#40609c', tid: 2, hryf: 0.01 }), mein = useVef({ a: '#9868b4', b: '#5c3c78', tid: 2.6, hryf: 0.05, gljai: 0.6 }), mein2 = useVef({ a: '#b080c8', b: '#704c88', tid: 2.6, hryf: 0.05, gljai: 0.6 })
  const veggur = useVef({ a: '#b06a68', b: '#783c40', tid: 5, hryf: 0.02 }), kim = useVef({ a: '#d8a088', b: '#a0685c', tid: 5, hryf: 0.02, gljai: 0.4 }), ill = useVef({ a: '#b088c8', b: '#745090', tid: 5, hryf: 0.02, gljai: 0.4 }), kj = useVef({ a: '#5a2f6e', b: '#341444', tid: 5, hryf: 0.03 }), slag = useVef({ a: '#c83438', b: '#8a1a20', tid: 4, hryf: 0.01 }), blaa = useVef({ a: '#4a6cb0', b: '#2c4478', tid: 4, hryf: 0.01 }), lunga = useVef({ a: '#c88088', b: '#945058', tid: 4, hryf: 0.01, gegn: 0.55 }), nyra = useVef({ a: '#a04c40', b: '#6c2824', tid: 4, hryf: 0.01 }), eitill = useVef({ a: '#7aa06c', b: '#4a6c44', tid: 6, hryf: 0.02 }), hali = useVef({ a: '#c8a89c', b: '#98786c', tid: 5, hryf: 0.01 })
  const G = useMemo(() => { lunga.depthWrite = false; return { ras: nedan(g.sadras, -2.7), hn: hnudur(1.4), kula: new THREE.SphereGeometry(1, 20, 16), fr: new THREE.IcosahedronGeometry(1, 4), hali: new THREE.CapsuleGeometry(0.0055, 0.15, 4, 6).translate(0, -0.09, 0) } }, [g])
  useFrame((_, dt) => {
    T.current += Math.min(dt, 0.05); const t = T.current, e = ES.current, l = LE.current
    if (allt.current) { allt.current.visible = e > 0.03; allt.current.scale.setScalar(Math.max(0.001, 0.92 * lerp(0.7, 1, e))); allt.current.position.set(0, 1.6 * (1 - e), 2 * (1 - e)); for (const m of [eista, flotur, piplur, lyppa, ras, mein]) { m.transparent = e < 0.98; m.opacity = e } }
    if (hn.current) { const q = 1.75 * AE.current * e; hn.current.visible = q > 0.02; hn.current.scale.set(q * 0.92 * (1 + 0.006 * Math.sin(t * 1.7)) + 0.001, q * 1.12 + 0.001, Math.min(q * 0.5, 0.55) + 0.001) }
    if (pipla.current) { pipla.current.visible = l < 0.97; pipla.current.scale.setScalar(Math.max(0.001, 1 - l)) }
    if (leidin.current) { leidin.current.visible = l > 0.03; leidin.current.scale.setScalar(Math.max(0.001, 0.335 * l)) }
  })
  const virk = stig || s, IP: P3 = sima ? [-1.25, -4.08, 0] : [4.15, 0.45, 0], IK = sima ? 1.08 : 1.1
  /** Heilbrigðar kímfrumur víkja þegar þær afbrigðilegu fylla pípluna. */
  const kimf = (i: number, o: THREE.Object3D, t: number) => { const f = KIM[i], m = 0.05 + 0.5 * (1 - f.r / 0.62) + 0.3 * f.m, q = 1 - mjuk(m, m + 0.2, FY.current); if (q < 0.04) return 0; const w = f.w + 0.03 * Math.sin(t * 0.4 + f.l); o.position.set(Math.cos(w) * f.r, Math.sin(w) * f.r, 0.05); o.rotation.z = w; return q }
  const illf = (i: number, o: THREE.Object3D, t: number) => { const f = ILL[i], q = mjuk(f.m, f.m + 0.2, FY.current); if (q < 0.04) return 0; const r = lerp(f.r, Math.min(0.84, f.r + 0.3), f.ut ? UT.current : 0); o.position.set(Math.cos(f.w) * r, Math.sin(f.w) * r, 0.08 + 0.05 * (i % 3) + 0.003 * Math.sin(t + i)); o.rotation.z = i; return q }
  return <group position={sima ? [0.05, 2.6, 0] : [-0.2, -0.2, 0]} scale={sima ? 0.64 : 1}>
    <group ref={allt} rotation={[0.05, 0.12, 0]} scale={0.92}><group position={[-2.75, 6.25, 0]}>
      <mesh geometry={g.eista} material={eista} raycast={() => null} /><mesh geometry={g.eista_flotur} material={flotur} position={[0, 0, -0.35]} raycast={() => null} /><mesh geometry={g.sadpiplur} material={piplur} raycast={() => null} /><mesh geometry={g.eistnalyppa} material={lyppa} raycast={() => null} /><mesh geometry={G.ras} material={ras} raycast={() => null} />
      <group ref={hn} position={HNUTUR} visible={false}><mesh geometry={G.hn} material={mein} raycast={() => null} /></group>
      <Eintok n={14} geo={G.hn} efni={mein} f={(i, o) => { const w = i * 2.4, q = mjuk(0.3 + 0.04 * i, 0.55 + 0.04 * i, AE.current) * ES.current; if (q < 0.03) return false; const r = 1.55 * AE.current + 0.15; o.position.set(HNUTUR[0] + Math.cos(w) * r * 0.85, HNUTUR[1] + Math.sin(w) * r * 1.1, 0); if (Math.hypot((o.position.x - 3.05) / 1.35, (o.position.y + 6.4) / 2.15) > 1) return false; o.rotation.set(i, i, 0); o.scale.set(0.24 * q, 0.24 * q, 0.16 * q) }} />
    </group></group>
    <Gluggi p={IP} k={IK} sima={sima}>
      <group ref={pipla}>
        <mesh material={veggur} raycast={() => null}><torusGeometry args={[0.74, 0.05, 12, 90]} /></mesh>
        {[0, 1].map((m) => <Eintok key={m} n={KIM.length} geo={m ? G.kula : G.fr} efni={m ? kj : kim} f={(i, o, t) => { const q = kimf(i, o, t); if (!q) return false; const k = KR[KIM[i].l] * q; if (m) { o.position.z += 0.05; o.scale.set(k * 0.5, k * 0.5, 0.02) } else o.scale.set(k, k, k * 0.7) }} />)}
        <Eintok n={HN[3]} geo={G.hali} efni={hali} f={(i, o, t) => { const j = KIM.length - HN[3] + i, q = kimf(j, o, t); if (!q) return false; o.rotation.z = KIM[j].w - PI / 2 + 0.25 * Math.sin(t * 4 + i); o.scale.setScalar(q) }} />
        {[0, 1].map((m) => <Eintok key={m} n={ILL.length} geo={m ? G.kula : G.fr} efni={m ? kj : ill} f={(i, o, t) => { const q = illf(i, o, t); if (!q) return false; if (m) { o.position.z += 0.075; o.scale.set(0.047 * q, 0.047 * q, 0.02) } else o.scale.set(0.09 * q, 0.09 * q, 0.07 * q) }} />)}
      </group>
      <group ref={leidin} position={[0, 0, 0.05]}><group position={[0, -2.95, 0]}>
        <mesh geometry={at.osaed} material={slag} raycast={() => null} /><mesh geometry={at.holaedar} material={blaa} raycast={() => null} /><mesh geometry={ka.nyru} material={nyra} raycast={() => null} />{['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => <mesh key={n} geometry={on[n]} material={lunga} renderOrder={2} raycast={() => null} />)}
        <Eintok n={EITLAR.length} geo={G.kula} efni={eitill} f={(i, o) => { o.position.set(...EITLAR[i]); o.scale.set(0.085, 0.11, 0.08) }} />
        <Eintok n={EITLAR.length} geo={G.hn} efni={mein2} f={(i, o, t) => { const q = mjuk(i * 0.09, i * 0.09 + 0.45, EI.current); if (q < 0.03) return false; o.position.set(...EITLAR[i]); o.position.z += 0.08; o.scale.setScalar((0.14 + 0.09 * slembi(i, 3)) * q * (1 + 0.02 * Math.sin(t * 2 + i))) }} />
        <Eintok n={LUNGU.length} geo={G.hn} efni={mein2} f={(i, o, t) => { const q = mjuk(i * 0.07, i * 0.07 + 0.45, LU.current); if (q < 0.03) return false; o.position.set(...LUNGU[i]); o.scale.setScalar((0.13 + 0.08 * slembi(i, 4)) * q * (1 + 0.02 * Math.sin(t * 2 + i))) }} />
        <Agnir n={44} litur="#c890e0" ljos={0.5} r={0.045} f={(i, t, o) => { if (slembi(i, 5) > Math.max(EI.current, LU.current) * (1 - PT.current) * ES.current) return false; const n = i % 2 && LU.current > 0.2 ? LUNGU[i % 7] : EITLAR[i % 6], q = (slembi(i, 6) + t * 0.09) % 1; o.position.set(lerp(i % 4 < 2 ? 0.75 : 0.5, n[0], mjuk(0, 1, q)), lerp(0.25, n[1], q), n[2] + 0.2); o.scale.setScalar(Math.min(1, q * 9, (1 - q) * 9)) }} />
        <Agnir n={70} litur="#5ad0c0" ljos={0.5} r={0.05} f={(i, t, o) => { if (slembi(i, 7) > PT.current) return false; const n = i % 2 ? LUNGU[i % 7] : EITLAR[i % 6], q = (slembi(i, 8) + t * 0.14) % 1, r = mjuk(0.35, 1, q); o.position.set(lerp(0.14, n[0], r) + 0.05 * Math.sin(i + t), lerp(lerp(4.3, 2.6, q), n[1], r), lerp(0.4, n[2] + 0.2, r)); o.scale.setScalar(Math.min(1, q * 9, (1 - q) * 9)) }} />
      </group></group>
    </Gluggi>
    <Merki position={[0.1, -2.8, 0.6]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
    {a.eista > 0 && <Merki position={[-1.6, 1.4, 0.4]} hlid={sima ? 0 : -60} texti="Eistnalyppa" flokkur={sima ? 'daufur' : 'lina daufur'} />}{a.eista > 0 && !sima && <Merki position={[1.45, 1.3, 0.2]} hlid={40} texti="Eista" flokkur="lina daufur" />}
    <Merki position={[IP[0], IP[1] - (sima ? 1.14 : 1.24) * IK, 0.4]} texti={a.nar} flokkur={virk ? '' : 'daufur'} />
  </group>
}
