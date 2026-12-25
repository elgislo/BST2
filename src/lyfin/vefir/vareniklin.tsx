import { useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { Glas, grein, lerp, type P3 } from './sameiginlegt/grunnur'

const LYF = '#5fdcb0', NIK = '#ffd24a', JON = '#7fb8ff', DOP = '#ff9ad0', BOD = '#fff3b0'

/* ---------- Dópamínfruman: sígaretta gefur topp, lyfið gefur jafna losun ---------- */
const HRING = 14, BOLUR: P3 = [-1.75, 0.95, 0], R = 1.12, ENDI: P3 = [2.05, -0.75, 0.1], NID: P3 = [2.45, -2.95, 0]
/** Taugabolurinn: ójöfn kúla. Sama fall gefur viðtökunum hæðina svo þeir sitji á himnunni. */
const haed = (v: THREE.Vector3) => R * (1 + 0.05 * Math.sin(v.x * 4 + 1) * Math.cos(v.y * 3.4) + 0.03 * Math.sin(v.z * 7 + v.y * 5))
const VID = ([[-0.75, 0.55, 0.6], [-0.2, 0.93, 0.5], [0.5, 0.72, 0.62], [-0.28, 0.32, 1], [0.42, 0.05, 1], [-0.78, -0.18, 0.72], [-0.2, -0.5, 0.92], [0.4, -0.75, 0.62]] as P3[]).map((p) => {
  const n = new THREE.Vector3(...p).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), n)
  return { n, q, h: haed(n), a: new THREE.Vector3(1, 0, 0).applyQuaternion(q), b: new THREE.Vector3(0, 0, 1).applyQuaternion(q) }
}), NV = VID.length
const SIMI: P3[] = [[-1.05, 0.5, 0], [-0.35, 0.1, 0.1], [0.55, 0.1, 0.05], [1.3, -0.3, 0], ENDI]
const GRIPLUR: P3[][] = [[[-2.5, 1.5, 0], [-3, 2.1, -0.2], [-3.3, 2.8, -0.3]], [[-2.1, 1.85, -0.2], [-2.05, 2.5, -0.3], [-1.6, 3.1, -0.4]], [[-2.7, 0.7, 0], [-3.3, 0.45, 0.1], [-3.8, 0.7, 0]], [[-2.4, 0.2, 0], [-2.9, -0.5, 0.1], [-3, -1.2, 0]]]
/** Nikótín úr einni sígarettu: kemur hratt og hverfur svo. */
const reykur = (w: number) => mjuk(3, 4.2, w) * (1 - mjuk(8.5, 11, w))

export function Dopaminid({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), L = useMjukt(lyf ? 1 : 0, 0.8), T = useRef(0), virkni = useRef(0.1), D = useRef(0.12), [stig, setStig] = useState(0), sid = useRef(0)
  const him = useVef({ a: '#b07ab8', b: '#5e3370', tid: 2.6, hryf: 0.04, gljai: 0.3 }), nem = useVef({ a: '#d89a78', b: '#7c4630', tid: 2.6, hryf: 0.04, gljai: 0.3 })
  const bolur = useMemo(() => { const g = new THREE.SphereGeometry(1, 72, 52), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).normalize(); const h = haed(v); p.setXYZ(i, v.x * h, v.y * h, v.z * h) } g.computeVertexNormals(); return g }, [])
  const simi = useMemo(() => grein(SIMI, 0.5, 0.16, 0.45), []), griplur = useMemo(() => GRIPLUR.map((k) => grein(k, 0.34, 0.07, 0.6)), []), mottaka = useMemo(() => [grein([[0.6, -4.1, -0.2], [1.5, -3.5, -0.1], NID, [3.6, -3.1, -0.1], [4.6, -3.9, -0.2]], 0.42, 0.42)], [])
  const leid = useMemo(() => new THREE.CatmullRomCurve3(SIMI.map((p) => new THREE.Vector3(...p))), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05); T.current += dt; const n = reykur(T.current % HRING)
    virkni.current = lerp(0.1 + 0.85 * n, 0.5, L.current); D.current += (virkni.current - D.current) * Math.min(1, dt * 1.3)
    const s = n > 0.4 ? 1 : 0; if (s !== sid.current) { sid.current = s; setStig(s) }
  })
  /** Hve opin göng númer k eru núna. Nikótín heldur þeim opnum, lyfið opnar þau aðeins af og til. */
  const opid = (k: number) => { const f = (T.current * 0.5 + slembi(k, 1800)) % 1; return Math.max(reykur(T.current % HRING) * (1 - L.current), L.current * mjuk(0, 0.12, f) * (1 - mjuk(0.38, 0.5, f))) }
  const a = (o: THREE.Object3D, k: number, h: number, x = 0, z = 0) => { const v = VID[k], r = v.h + h; o.position.set(BOLUR[0] + v.n.x * r + v.a.x * x + v.b.x * z, BOLUR[1] + v.n.y * r + v.a.y * x + v.b.y * z, v.n.z * r + v.a.z * x + v.b.z * z) }
  return <group position={sima ? [-0.1, 1.35, 0] : [0.85, 0.35, 0]} scale={sima ? 0.52 : 0.98}>
    <mesh geometry={bolur} material={him} position={BOLUR} raycast={() => null} />
    <mesh geometry={simi} material={him} raycast={() => null} />{griplur.map((g, i) => <mesh key={i} geometry={g} material={him} raycast={() => null} />)}
    <mesh material={him} position={ENDI} scale={[1.15, 0.8, 1]} raycast={() => null}><sphereGeometry args={[0.6, 44, 30]} /></mesh>
    {mottaka.map((g, i) => <mesh key={i} geometry={g} material={nem} raycast={() => null} />)}
    <mesh material={nem} position={[2.3, -2.5, 0]} scale={[1.25, 0.6, 1]} raycast={() => null}><sphereGeometry args={[0.62, 40, 28]} /></mesh>
    {/* Hver viðtaki er hringur úr fimm einingum af tveimur gerðum */}
    {[0, 1].map((teg) => <Agnir key={teg} n={NV * 5} litur={teg ? '#4f78d0' : '#9cc4f4'} ljos={0.12} f={(i, _t, o) => {
      const k = Math.floor(i / 5), j = i % 5; if ((j % 2 === 0) !== (teg === 0)) return false
      const h = (j / 5) * Math.PI * 2, r = 0.13 + 0.05 * opid(k); a(o, k, 0.1, Math.cos(h) * r, Math.sin(h) * r); o.quaternion.copy(VID[k].q)
    }}><capsuleGeometry args={[0.085, 0.3, 6, 14]} /></Agnir>)}
    {/* Jónir streyma inn um opin göng */}
    <Agnir n={NV * 9} litur={JON} ljos={0.7} r={0.05} f={(i, _t, o) => { const k = i % NV, u = (slembi(i, 1801) + T.current * 0.8) % 1; if (slembi(i, 1802) > opid(k)) return false; const v = 0.55 * (1 - u); a(o, k, lerp(1.15, -0.05, u), (slembi(i, 1803) - 0.5) * v, (slembi(i, 1804) - 0.5) * v); o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 8)) }} />
    {/* Nikótín kemur með reyknum. Tvær sameindir setjast á hvern viðtaka ef sætin eru laus, annars hrekjast þær frá. */}
    <Agnir n={NV * 5} litur={NIK} ljos={0.65} f={(i, t, o) => {
      const n = reykur(T.current % HRING); if (n < 0.03) return false
      const k = i % NV, l = Math.floor(i / NV), sest = l < 2, naer = sest ? lerp(0.3, 0.75 + 0.18 * Math.sin(t * 2.2 + i), L.current) : 0.75 + slembi(i, 1805) * 1.1 + 0.12 * Math.sin(t * 1.1 + i)
      const hl = sest ? lerp(l ? 0.17 : -0.17, (slembi(i, 1806) - 0.5) * 0.9, L.current) : (slembi(i, 1807) - 0.5) * 1.6; a(o, k, naer + (1 - n) * 1.8, hl, (slembi(i, 1808) - 0.5) * (sest ? 0.5 * L.current : 1.2)); o.rotation.set(t * 0.6 + i, i, 0); o.scale.setScalar(Math.min(1, n * 1.6))
    }}><octahedronGeometry args={[0.095, 1]} /></Agnir>
    {/* Lyfið situr í sætunum */}
    <Agnir n={NV * 2} litur={LYF} ljos={0.45} f={(i, t, o) => { const k = i % NV, s = mjuk(slembi(i, 1809) * 0.45, 0.5 + slembi(i, 1809) * 0.45, L.current); if (s < 0.03) return false; a(o, k, 0.3 + (1 - s) * 1.3, i < NV ? -0.17 : 0.17, 0.02 * Math.sin(t + i)); o.scale.setScalar(s) }}><icosahedronGeometry args={[0.105, 2]} /></Agnir>
    {/* Taugaboð eftir símanum */}
    <Agnir n={9} litur={BOD} ljos={1.1} f={(i, _t, o) => { const w = T.current * 0.42 + i / 9, u = w % 1; if (slembi(i, 1810 + (Math.floor(w) % 7)) > virkni.current) return false; leid.getPoint(u, o.position); o.position.z += lerp(0.5, 0.2, Math.min(1, u * 2)); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 8)) }}><sphereGeometry args={[0.1, 18, 12]} /></Agnir>
    {/* Dópamín losnar í accumbens-kjarna */}
    <Agnir n={70} litur={DOP} ljos={0.55} r={0.07} f={(i, t, o) => { if (slembi(i, 1817) > D.current) return false; const u = (slembi(i, 1818) + t * 0.32) % 1, d = 0.45 + 0.35 * u; o.position.set(lerp(ENDI[0], 2.3, u) + (slembi(i, 1819) - 0.5) * 2 * d, lerp(-1.15, -2.2, u), 0.2 + slembi(i, 1820) * 0.6); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6)) }} />
    <group position={[3.05, 1.45, 0]} scale={0.62}><Glas c={DOP} magn={() => D.current} /></group>
    <Merki position={sima ? [-0.5, 4.1, 0.4] : [-1.4, 3.3, 0]} texti={stig ? 'Sígaretta: nikótín kemur' : lyf ? 'Engin sígaretta' : 'Milli sígaretta'} flokkur={stig ? 'fremst' : 'daufur'} />
    <Merki position={[3.05, 2.95, 0]} texti={lyf ? 'Dópamín: jafnt' : stig ? 'Dópamín: toppur' : 'Dópamín: lítið'} flokkur="fremst" />
    <Merki position={sima ? [-1.9, -0.85, 0.6] : [-2.35, 0.1, 0.8]} hlid={sima ? 0 : -140} texti="Dópamínfruma" flokkur={sima ? 'daufur' : 'lina daufur'} />
    <Merki position={sima ? [0.6, -3.5, 0.6] : [1.2, -3.55, 0.3]} hlid={sima ? 0 : -110} texti="Fruma í accumbens-kjarna" flokkur={sima ? 'daufur' : 'lina daufur'} />
  </group>
}

/* ---------- Tölur ---------- */
/** Losun dópamíns í rottum miðað við nikótín eitt sér. */
export function Hlutfall() {
  return <svg viewBox="0 0 340 112" className="ferilgraf" role="img" aria-label="Vareniklín losaði 40 til 60 prósent af því dópamíni sem nikótín losaði. Bæði saman losuðu jafn mikið og vareniklín eitt.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Dópamín sem losnar, miðað við nikótín</text>
    <text x="14" y="40">Nikótín</text><rect x="126" y="30" width="150" height="10" rx="5" style={{ fill: NIK }} /><text x="284" y="40" style={{ fill: NIK }}>100%</text>
    {['Vareniklín', 'Bæði saman'].map((n, i) => <g key={n}><text x="14" y={64 + i * 24}>{n}</text><rect x="126" y={54 + i * 24} width="90" height="10" rx="5" style={{ fill: LYF, opacity: 0.4 }} /><rect x="126" y={54 + i * 24} width="60" height="10" rx="5" style={{ fill: LYF }} /><text x="224" y={64 + i * 24} style={{ fill: LYF }}>40 til 60%</text></g>)}
    <text x="14" y="108" style={{ fill: '#9aa4b8' }}>Rottur og sneiðar úr heila þeirra</text>
  </svg>
}
/** Hundrað manns: hve margir voru reyklausir hálfu ári eftir byrjun eða síðar. */
export function Hundrad() {
  const H: [string, number, string][] = [['Lyfleysa', 10, '#efe2c8'], ['Vareniklín', 23, LYF]]
  return <svg viewBox="0 0 340 172" className="ferilgraf" role="img" aria-label="Af hverjum 100 voru 10 reyklausir á lyfleysu og 23 á vareniklíni.">
    <text x="14" y="14" style={{ fill: '#fff' }}>Reyklausir af hverjum 100</text>
    {H.map(([n, v, c], k) => <g key={n} transform={`translate(${18 + k * 172} 32)`}>
      {Array.from({ length: 100 }, (_, i) => <circle key={i} cx={(i % 10) * 13.5} cy={Math.floor(i / 10) * 11.4} r="4.4" style={{ fill: i < v ? c : '#4a4458' }} />)}
      <text x="0" y="128" style={{ fill: c }}>{n}: {v}</text>
    </g>)}
  </svg>
}
