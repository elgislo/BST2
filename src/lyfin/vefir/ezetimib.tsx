import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, Kjarni, lerp, OpinFruma, Skurdur } from './sameiginlegt/grunnur'
import { Tharmaveggur } from './sameiginlegt/tharmur'

const LYF = '#6fd0ff', KOL = '#ffcf5a', MIS = '#c8e0a0', VIDT = '#4fd8c8'

/* ---------- Þarmafruman: mísellur bera kólesteról að burstaröndinni ---------- */
/** Staðir flutningsprótínanna á burstaröndinni. */
const HLID: P3[] = [-3.1, -1.55, 0, 1.55, 3.1].map((x) => [x, -0.72, 0.42] as P3)
const MISELLA: P3[] = Array.from({ length: 13 }, (_, i) => [-4.3 + slembi(i, 1959) * 8.6, 0.6 + slembi(i, 1960) * 1.9, -0.4 + slembi(i, 1961) * 1.3])

export function Burstarond({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), gv = useNet('mark-ezetimib'), L = useMjukt(lyf ? 1 : 0, 0.9)
  const ev = useVef({ a: '#8fc07a', b: '#2f5e3a', tid: 2.6, hryf: 0.03 })
  return <group position={sima ? [0, 0.35, 0] : [0.4, 1.3, 0]} scale={sima ? 0.62 : 0.88}>
    <Tharmaveggur />
    {/* Flutningsprótínin á burstaröndinni */}
    {HLID.map((p, i) => <group key={i} position={p} scale={0.11}><mesh geometry={gv.mark} material={ev} raycast={() => null} /><Skurdur g={gv.mark_flotur} litur="#b9d8a8" /></group>)}
    {/* Mísellur í þarmaholinu */}
    <Agnir n={MISELLA.length} litur={MIS} ljos={0.22} f={(i, t, o) => { const q = MISELLA[i]; o.position.set(q[0] + 0.3 * Math.sin(t * 0.4 + i), q[1] + 0.18 * Math.sin(t * 0.3 + i * 2), q[2]); o.scale.setScalar(1) }}><sphereGeometry args={[0.3, 20, 14]} /></Agnir>
    {/* Kólesteról: inn um hliðið, eða áfram niður þarminn */}
    <Agnir n={46} litur={KOL} ljos={0.5} r={0.13} f={(i, t, o) => {
      const h = HLID[i % HLID.length], stopp = L.current > slembi(i, 1962), u = (slembi(i, 1963) + t * 0.16) % 1
      if (stopp) { // kemst ekki inn og heldur áfram niður þarminn
        o.position.set(-5 + u * 10, 0.4 + 0.45 * Math.sin(u * 7 + i) + slembi(i, 1964) * 1.5, -0.3 + slembi(i, 1965) * 1.1)
        o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9)); return
      }
      const k = mjuk(0, 0.45, u), v = mjuk(0.5, 1, u)
      if (u < 0.45) o.position.set(lerp(h[0] + (slembi(i, 1966) - 0.5) * 3.2, h[0], k), lerp(1.5 + slembi(i, 1967) * 1.3, h[1] + 0.3, k), lerp(0.3 + slembi(i, 1968) * 0.8, h[2], k))
      else o.position.set(lerp(h[0], (slembi(i, 1969) - 0.5) * 6.4, v), lerp(h[1] - 0.35, -3.2, v), lerp(h[2], -0.3, v))
      o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 9))
    }} />
    {/* Lyfið á hliðunum */}
    <Agnir n={HLID.length + 10} litur={LYF} ljos={0.75} f={(i, t, o) => {
      if (L.current < 0.03) return false
      const h = HLID[i % HLID.length]
      if (i < HLID.length) { o.position.set(h[0], h[1] + 0.26, h[2] + 0.18); o.rotation.set(0, 0, 0.5 + i); o.scale.setScalar(1 * L.current); return }
      const u = (slembi(i, 1970) + t * 0.13) % 1
      o.position.set(lerp(h[0] + (slembi(i, 1971) - 0.5) * 3, h[0], u), lerp(h[1] + 2.4, h[1] + 0.3, u), h[2] + 0.35 * (1 - u))
      o.rotation.set(0, 0, i + t * 0.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current)
    }}><capsuleGeometry args={[0.07, 0.15, 8, 14]} /></Agnir>
    <Merki position={sima ? [1.2, 3.1, 0.9] : [2.2, 1.95, 0.9]} hlid={sima ? 0 : 60} texti="Mísellur með kólesteróli" flokkur="lina" />
    <Merki position={sima ? [-1.1, 1.35, 0.9] : [-3.6, 0.45, 0.9]} hlid={-60} texti={lyf ? 'Hliðið er lokað' : 'NPC1L1 á burstaröndinni'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    {!sima && <Merki position={[2.5, -2.45, 0.6]} hlid={60} texti="Þarmafrumur" flokkur="lina daufur" />}
    <Merki position={[0.2, -4.3, 0.6]} texti={lyf ? 'Kólesterólið fer áfram niður þarminn' : 'Kólesterólið fer út í blóðið'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Kranarnir tveir: fæðan og eigin smíði ---------- */
const VID = Array.from({ length: 9 }, (_, i) => ({ x: -2.4 + i * 0.6, rod: [0, 4, 2, 7, 1, 8, 3, 6, 5].indexOf(i) }))

export function Kranar({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), gv = useNet('mark-ezetimib'), T = useTimi(lyf)
  const L = useMjukt(lyf ? 1 : 0, 1.1), v = useMjukt(lyf ? 9 : 2.5, 1), bl = useMjukt(lyf ? 0.35 : 1, 0.5)
  const ev = useVef({ a: '#8fc07a', b: '#2f5e3a', tid: 2.6, hryf: 0.03 })
  const bolli = useMemo(() => new THREE.SphereGeometry(0.16, 20, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), [])
  const aed = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d4707c', roughness: 0.3, clearcoat: 0.6, transparent: true, opacity: 0.26, side: THREE.DoubleSide, depthWrite: false }), [])
  const smidi = useRef(1)
  useFrame(() => { smidi.current = 1 + 0.9 * L.current * mjuk(0.6, 3, T.current) })
  const hve = (k: number) => Math.min(1, Math.max(0, v.current - VID[k].rod))
  return <group position={sima ? [0, -1.1, 0] : [1.5, 0.2, 0]} scale={sima ? 0.62 : 0.82}>
    {/* Æðin með LDL */}
    <mesh position={[0, 2.6, -0.6]} rotation={[0, 0, Math.PI / 2]} material={aed} renderOrder={3} raycast={() => null}><cylinderGeometry args={[1.15, 1.15, 12, 40, 1, true]} /></mesh>
    <Agnir n={60} litur={KOL} ljos={0.35} r={0.17} f={(i, t, o) => { if (slembi(i, 1972) > bl.current) return false; const u = (slembi(i, 1973) + t * 0.05) % 1; o.position.set((u - 0.5) * 11.6, 2.6 + (slembi(i, 1974) - 0.5) * 1.4, -0.6 + (slembi(i, 1975) - 0.5) * 1.1); o.scale.setScalar(Math.min(1, u * 14, (1 - u) * 14)) }} />
    {/* Lifrarfruman */}
    <OpinFruma y={-1.9} w={7.2} h={4.4} a="#a5543f" b="#6a2a26" himna="#e09a76" />
    <Kjarni p={[2.3, -2.4, -0.4]} r={0.68} />
    {/* LDL-viðtakar */}
    <Agnir n={9} litur={VIDT} ljos={0.35} f={(i, _t, o) => { const k = hve(i); o.position.set(VID[i].x, 0.42 + 0.3 * k, -0.35); o.scale.setScalar(Math.max(0.001, k)) }}><cylinderGeometry args={[0.045, 0.045, 0.5, 10]} /></Agnir>
    <Agnir n={9} litur="#7ff0e0" ljos={0.45} f={(i, _t, o) => { const k = hve(i); o.position.set(VID[i].x, 0.78 + 0.24 * k, -0.35); o.scale.setScalar(Math.max(0.001, k)) }}><primitive object={bolli} attach="geometry" /></Agnir>
    {/* LDL dregst inn um viðtakana */}
    <Agnir n={18} litur={KOL} ljos={0.4} r={0.17} f={(i, t, o) => {
      const k = i % 9; if (hve(k) < 0.9) return false; const u = (slembi(i, 1976) + t * 0.08) % 1, x = VID[k].x, q = mjuk(0.5, 0.85, u)
      if (u < 0.35) { const s = mjuk(0, 0.35, u); o.position.set(x - 1.1 * (1 - s), lerp(2.2, 1.08, s), -0.35) } else o.position.set(x + (slembi(i, 1977) - 0.5) * q, lerp(1.08, -1.4 - slembi(i, 1978) * 1.2, q), lerp(-0.35, -0.3, q))
      o.scale.setScalar(Math.min(1, u * 9) * (1 - mjuk(0.86, 1, u)))
    }} />
    {/* Krani 1: kólesteról úr fæðunni, gegnum þarmafrumuna */}
    <group position={[-3.7, 0.1, 0.3]} scale={0.1}><mesh geometry={gv.mark} material={ev} raycast={() => null} /><Skurdur g={gv.mark_flotur} litur="#b9d8a8" /></group>
    <Agnir n={26} litur={KOL} ljos={0.5} r={0.14} f={(i, t, o) => {
      if (i / 26 > 1 - 0.78 * L.current) return false
      const u = (slembi(i, 1979) + t * 0.17) % 1
      o.position.set(lerp(-5.9 + slembi(i, 1980) * 0.6, -1.6 + slembi(i, 1981) * 1.4, u), lerp(0.1 + (slembi(i, 1982) - 0.5) * 0.7, -2.2 - slembi(i, 1983) * 1.2, u), lerp(0.3, -0.2, u))
      o.scale.setScalar(Math.min(1, u * 9, (1 - u) * 6))
    }} />
    {/* Lyfið á kranann úr fæðunni */}
    <Agnir n={8} litur={LYF} ljos={0.75} f={(i, t, o) => {
      if (L.current < 0.03) return false
      if (i < 2) { o.position.set(-3.7 + (i - 0.5) * 0.16, 0.42, 0.45); o.rotation.set(0, 0, 0.6 + i); o.scale.setScalar(1.2 * L.current); return }
      const u = (slembi(i, 1984) + t * 0.14) % 1
      o.position.set(lerp(-3.7 + (slembi(i, 1985) - 0.5) * 2.6, -3.7, u), lerp(-1.6, 0.35, u), 0.45); o.rotation.set(0, 0, i + t * 0.5); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current)
    }}><capsuleGeometry args={[0.07, 0.15, 8, 14]} /></Agnir>
    {/* Krani 2: eigin smíði lifrarinnar, eykst á móti */}
    <Agnir n={30} litur="#fff0a8" ljos={0.5} f={(i, t, o) => {
      if (i / 30 > smidi.current / 1.9) return false
      const u = (slembi(i, 1986) + t * 0.14) % 1, a = slembi(i, 1987) * 6.283
      o.position.set(3.0 + Math.cos(a) * (0.3 + u * 1.5), -2.5 + Math.sin(a) * (0.25 + u * 1.1), -0.2)
      o.rotation.set(t + i, i, 0); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 5))
    }}><octahedronGeometry args={[0.1, 0]} /></Agnir>
    <Merki position={sima ? [-1.5, 4.1, 0.6] : [-4.2, 3.9, 0.6]} texti={lyf ? 'Minna LDL í blóðinu' : 'LDL í blóðinu'} flokkur={lyf ? 'fremst' : ''} />
    <Merki position={sima ? [-0.3, 1.3, 0.1] : [1.5, 1.15, 0.1]} hlid={55} texti={lyf ? 'Fleiri LDL-viðtakar' : 'LDL-viðtakar'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [-2.2, 1.7, 0.6] : [-4.3, 1.15, 0.6]} hlid={-55} texti={lyf ? 'Kraninn úr fæðunni lokast' : 'Kólesteról úr fæðunni'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [0.4, -1.7, 0.3] : [3.2, -1.35, 0.3]} hlid={60} texti={lyf ? 'Lifrin smíðar meira á móti' : 'Lifrin smíðar sitt eigið'} flokkur={lyf ? 'lina fremst' : 'lina daufur'} />
    {!sima && <Merki position={[3.3, -4.3, 0.3]} texti="Lifrarfruma" flokkur="daufur" />}
  </group>
}

/* ---------- Hvað lyfið lækkar ---------- */
export function Laekkunin() {
  const H: [string, [string, number, string, string][]][] = [['Kólesteról sem frásogast', [['Án lyfs', 50, 'um 50%', '#c9b8ac'], ['Með lyfi', 23, 'um 23%', LYF]]], ['LDL í blóði', [['Án lyfs', 100, '100%', '#c9b8ac'], ['Með lyfi', 81.4, 'lækkar um 18,6%', LYF]]]]
  return <svg viewBox="0 0 340 138" className="ferilgraf" role="img" aria-label="Um 50 prósent af kólesteróli frásogast án lyfs en um 23 prósent með lyfi. LDL í blóði lækkar um 18,6 prósent að meðaltali.">
    {H.map(([n, R], j) => <g key={n} transform={`translate(0 ${j * 70})`}><text x="86" y="14">{n}</text>{R.map(([m, v, t, c], i) => <g key={m}><text x="78" y={35 + i * 21} textAnchor="end">{m}</text><rect x="86" y={22 + i * 21} width={(v / 100) * 150} height="17" rx="5" style={{ fill: c }} /><text x={94 + (v / 100) * 150} y={35 + i * 21} style={{ fill: c }}>{t}</text></g>)}</g>)}
  </svg>
}
