import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { lerp } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { HJH, Hjartahluti } from '../../lyfin/vefir/sameiginlegt/hjarta'
import { Eintok } from '../../stodkerfi/sameiginlegt/Eintok'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { gull, useMjukt, useNet, useVef } from '../Senur'
import type { Senueigindi } from '../sena'

/** ve: veirur. tf: T-frumur. sk: skemmdar vöðvafrumur. ar: örvefur. kr: slagkraftur. vi: vídd hjartans. bil: sekúndur milli slaga. orr: óregla í takti. da: dæla. */
const STIG = [
  { ve: 0, tf: 0, sk: 0, ar: 0, kr: 1, vi: 1, bil: 0.9, orr: 0, da: 0, merki: 'Frumurnar toga allar í einu', nd: 'Kröftugt slag' },
  { ve: 1, tf: 0.15, sk: 0.08, ar: 0, kr: 0.92, vi: 1, bil: 0.8, orr: 0, da: 0, merki: 'Veirur í vöðvafrumum', nd: 'Slagið er enn gott' },
  { ve: 0.7, tf: 1, sk: 0.62, ar: 0, kr: 0.5, vi: 1.04, bil: 0.68, orr: 0.25, da: 0, merki: 'T-frumur ráðast á sýktar frumur', nd: 'Slagið er veikara' },
  { ve: 0, tf: 0.2, sk: 0.1, ar: 0.1, kr: 0.9, vi: 1.01, bil: 0.85, orr: 0, da: 0, merki: 'Bólgan hjaðnar', nd: 'Slagið styrkist' },
  { ve: 0, tf: 0.1, sk: 0.55, ar: 1, kr: 0.45, vi: 1.15, bil: 0.72, orr: 0.15, da: 0, merki: 'Örvefur dregst ekki saman', nd: 'Hjartað er víkkað' },
  { ve: 0.5, tf: 1, sk: 0.85, ar: 0, kr: 0.2, vi: 1.08, bil: 0.55, orr: 0.3, da: 0, merki: 'Flestar frumur eru lamaðar', nd: 'Hjartað dælir of litlu' },
  { ve: 0.15, tf: 0.6, sk: 0.6, ar: 0, kr: 0.3, vi: 1.03, bil: 0.7, orr: 0, da: 1, merki: 'Vöðvinn fær tíma', nd: 'Dælan sér um hluta af verkinu' },
]
const L = 0.96, RAD = 0.18, DALKAR = 5, RADIR = 7, BILY = 0.45
/** Vöðvafrumurnar. hv er hve snemma hver þeirra skemmist. Skemmdirnar koma í tveimur blettum. */
const FR = (() => { const u: { x: number; y: number; z: number; hv: number }[] = []; for (const z of [0, -0.42]) for (let r = 0; r < RADIR; r++) for (let d = 0; d < DALKAR; d++) { const x = (d - (DALKAR - 1) / 2) * L + (r % 2 ? L / 4 : -L / 4), y = (r - (RADIR - 1) / 2) * BILY + (z ? 0.2 : 0), q = Math.min(Math.hypot(x + 0.9, y - 0.65), Math.hypot(x - 1.05, y + 0.55)); u.push({ x, y, z, hv: Math.min(0.99, 0.05 + q * 0.42 + 0.18 * slembi(u.length, 1)) }) } return u })()
const NF = FR.length, FRAM = NF / 2, MARK = FR.map((f, i) => ({ f, i })).filter(({ f }) => f.z === 0).sort((a, b) => a.f.hv - b.f.hv).slice(0, 14).map(({ i }) => i)
const AED = -1.98, UPP = new THREE.Vector3(0, 1, 0)
export function Hjartavodvinn({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 2 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), bf = useNet('blodfrumur')
  const VE = useMjukt(a.ve, a.ve < 0.1 ? 2 : 0.8), TF = useMjukt(a.tf, 0.7), SK = useMjukt(a.sk, 0.7), AR = useMjukt(a.ar, 0.5), KR = useMjukt(a.kr, 0.8), VI = useMjukt(a.vi, 0.5), DA = useMjukt(a.da, 1)
  const T = useRef(0), sidast = useRef(-1), naest = useRef(0), nu = useRef(0), hreyf = useRef({ sl: 0, ga: 0 }), hjarta = useRef<THREE.Group>(null), daela = useRef<THREE.Group>(null), hjol = useRef<THREE.Mesh>(null)
  const heil = useVef({ a: '#c85048', b: '#84262c', tid: 3, hryf: 0.01, gljai: 0.5 }), sjuk = useVef({ a: '#a89084', b: '#6a5450', tid: 4, hryf: 0.04, gljai: 0.2 }), eit = useVef({ a: '#6aa0e0', b: '#3a62a8', tid: 4, hryf: 0.02, gljai: 0.5 }), or = useVef({ a: '#d8cdb8', b: '#a09478', tid: 5, hryf: 0.01, gljai: 0.4 }), aed = useVef({ a: '#d8403e', b: '#94202a', tid: 5, hryf: 0.008, gljai: 0.7 })
  const e = useMemo(() => { const m = (c: string, x: THREE.MeshPhysicalMaterialParameters = {}) => new THREE.MeshPhysicalMaterial({ color: c, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.4, ...x }); return { skifa: m('#5a141c'), kj: m('#4a2a78'), veira: m('#6fd06a', { emissive: '#1c6a24', emissiveIntensity: 0.45 }), trop: m('#f0c050', { emissive: '#906010', emissiveIntensity: 0.4 }), blettur: m('#dc8a50', { roughness: 0.6, clearcoat: 0.2 }), raud: m('#e8403c'), slanga: m('#c8d4dc', { transparent: true, opacity: 0.45, roughness: 0.08, depthWrite: false }), hus: m('#9aa6b0', { metalness: 0.7, roughness: 0.3 }) } }, [])
  const G = useMemo(() => {
    const p: THREE.Vector2[] = [new THREE.Vector2(0, -0.5)]; for (let i = 0; i <= 90; i++) { const u = i / 90, endi = Math.min(1, u * 12, (1 - u) * 12); p.push(new THREE.Vector2((0.86 + 0.14 * Math.sqrt(endi)) * (1 + 0.045 * Math.cos(u * Math.PI * 2 * 14)), u - 0.5)) } p.push(new THREE.Vector2(0, 0.5))
    const k = new THREE.CatmullRomCurve3([[0.34, -0.5, 0.2], [0.46, -0.82, 0.3], [0.1, -0.98, 0.45], [-0.42, -0.75, 0.6], [-0.56, -0.2, 0.62], [-0.38, 0.28, 0.52], [-0.12, 0.48, 0.28]].map(([x, y, z]) => new THREE.Vector3(x, y, z)))
    return { vod: new THREE.LatheGeometry(p, 28).rotateZ(Math.PI / 2), skifa: new THREE.CylinderGeometry(1, 1, 1, 24).rotateZ(Math.PI / 2), kula: new THREE.SphereGeometry(1, 20, 14), veira: new THREE.IcosahedronGeometry(1, 2), grein: new THREE.CapsuleGeometry(0.5, 1, 6, 14), or: [0, 1, 2].map((j) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(Array.from({ length: 9 }, (_, i) => new THREE.Vector3(i / 8 - 0.5, 0.05 * Math.sin(i * 1.7 + j * 2), 0.05 * Math.cos(i * 1.3 + j)))), 40, 0.028, 8)), aed: new THREE.CylinderGeometry(0.17, 0.17, DALKAR * L + 0.6, 28).rotateZ(Math.PI / 2), k, slanga: new THREE.TubeGeometry(k, 90, 0.05, 16), veirud: gull(9) }
  }, [])
  const hlutar = useMemo(() => Object.keys(HJH).filter((n) => g[n] && !/^lungna(slag|blaa)/.test(n)), [g])
  /** Bólgublettir á yfirborði sleglanna. */
  const BL = useMemo(() => {
    const p = g.sleglaveggur.attributes.position as THREE.BufferAttribute, q = g.sleglaveggur.attributes.normal as THREE.BufferAttribute, c = [[0.02, 0.05], [0.3, -0.22], [0.02, -0.38], [0.42, 0.08]], u: { p: THREE.Vector3; r: THREE.Quaternion; h: number }[] = []
    for (let i = 0; u.length < 150 && i < 60000; i++) { const j = Math.floor(slembi(i, 31) * p.count), v = new THREE.Vector3().fromBufferAttribute(p, j), n = new THREE.Vector3().fromBufferAttribute(q, j).normalize(); if (n.z < 0.3 || v.z < 0.05) continue; const d = Math.min(...c.map(([x, y]) => Math.hypot(v.x - x, v.y - y))); if (d > 0.15) continue; u.push({ p: v, r: new THREE.Quaternion().setFromUnitVectors(UPP, n), h: Math.min(0.95, d * 4 + 0.3 * slembi(i, 32)) }) }
    return u
  }, [g])
  const BOLGA = useMemo(() => new THREE.Color('#dc8a50'), []), ORL = useMemo(() => new THREE.Color('#d8cdb8'), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); T.current += d; const t = T.current
    if (t >= naest.current) { sidast.current = t; naest.current = t + a.bil * (1 + a.orr * (slembi(Math.floor(t * 10), 33) - 0.35) * 2) }
    const f = t - sidast.current; nu.current = mjuk(0.16, 0.3, f) - mjuk(0.38, 0.58, f)
    hreyf.current.sl = 0.115 * KR.current * nu.current; hreyf.current.ga = 0.07 * (mjuk(0, 0.08, f) - mjuk(0.16, 0.3, f)); hjarta.current?.scale.setScalar(VI.current)
    e.blettur.color.copy(BOLGA).lerp(ORL, AR.current); if (daela.current) daela.current.visible = DA.current > 0.05; e.slanga.opacity = 0.45 * DA.current; if (hjol.current) hjol.current.rotation.y += d * 9
  })
  const virk = stig || s, veik = (i: number) => FR[i].hv < SK.current, orud = (i: number) => mjuk(FR[i].hv * 0.8, FR[i].hv * 0.8 + 0.25, AR.current * SK.current * 1.6)
  /** Staða frumu eftir samdrátt. */
  const setja = (i: number, o: THREE.Object3D) => { const c = 0.17 * KR.current * nu.current; o.position.set(FR[i].x * (1 - c), FR[i].y * (1 + c * 0.25), FR[i].z); return c }
  return <group>
    <group position={sima ? [0, 1.42, 0] : [-1.1, 0.3, 0]} rotation={[0.08, -0.1, 0]} scale={sima ? 1.08 : 2.2}>
      <group ref={hjarta}>
        {hlutar.map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={hreyf} />)}
        <Eintok n={BL.length} geo={G.kula} efni={e.blettur} f={(i, o) => { const k = mjuk(BL[i].h * 0.8, BL[i].h * 0.8 + 0.2, SK.current); if (k < 0.03) return false; const c = 1 - hreyf.current.sl; o.position.copy(BL[i].p).multiplyScalar(c); o.quaternion.copy(BL[i].r); const r = 0.032 + 0.02 * slembi(i, 34); o.scale.set(r * k, 0.007, r * k) }} />
      </group>
      <group ref={daela}><mesh geometry={G.slanga} material={e.slanga} renderOrder={5} raycast={() => null} /><mesh ref={hjol} material={e.hus} position={[-0.16, -0.92, 0.53]} raycast={() => null}><cylinderGeometry args={[0.13, 0.13, 0.13, 10]} /></mesh>
        <Agnir n={34} litur="#e8403c" ljos={0.15} f={(i, t, o) => { if (DA.current < 0.4) return false; const u = (i / 34 + t * 0.16) % 1; G.k.getPointAt(u, o.position); o.position.z += 0.01; o.scale.setScalar(Math.min(1, u * 15, (1 - u) * 15)) }}><sphereGeometry args={[0.028, 12, 9]} /></Agnir></group>
      {!sima && <Merki position={[0, -1.24, 0.3]} texti={a.nd} flokkur={virk ? 'fremst' : ''} />}
    </group>
    <group position={sima ? [0, -0.42, 0] : [2.95, 0.3, 0]} rotation={[0.08, -0.16, 0]} scale={sima ? 0.55 : 0.86}>
      <Eintok n={NF} geo={G.vod} efni={heil} f={(i, o) => { if (veik(i)) return false; const c = setja(i, o); o.scale.set(L * 0.985 * (1 - c), RAD * (1 + c * 0.6), RAD * (1 + c * 0.6)) }} />
      <Eintok n={NF} geo={G.vod} efni={sjuk} f={(i, o, t) => { if (!veik(i)) return false; const c = setja(i, o) * 0.15, k = 1 - orud(i), m = 0.8 + 0.04 * Math.sin(t * 1.5 + i); if (k < 0.04) return false; o.rotation.z = (slembi(i, 2) - 0.5) * 0.12; o.scale.set(L * 0.93 * (1 - c), RAD * m * k, RAD * m * k) }} />
      {/* Skífur þar sem frumurnar tengjast */}
      <Eintok n={NF} geo={G.skifa} efni={e.skifa} f={(i, o) => { if (veik(i)) return false; const c = setja(i, o); o.position.x += (L / 2) * (1 - c); o.scale.set(0.03, RAD * 0.93, RAD * 0.93) }} />
      <Eintok n={FRAM} geo={G.kula} efni={e.kj} f={(i, o) => { const v = veik(i), k = v ? 0.6 * (1 - orud(i)) : 1; if (k < 0.05) return false; setja(i, o); o.position.z += RAD * (v ? 0.76 : 0.97); o.scale.set(0.1 * k, 0.05 * k, 0.025 * k) }} />
      {/* Greinar á milli raða */}
      <Eintok n={FRAM} geo={G.grein} efni={heil} f={(i, o) => { if (i + DALKAR >= FRAM || i % 2 || veik(i) || veik(i + DALKAR)) return false; const c = setja(i, o); o.position.x += 0.12; o.position.y += BILY / 2; o.position.z -= 0.03; o.rotation.z = -0.75; o.scale.set(0.15 * (1 + c), 0.22, 0.15) }} />
      {/* Örvefur */}
      {G.or.map((q, j) => <Eintok key={j} n={NF} geo={q} efni={or} f={(i, o) => { const k = veik(i) ? orud(i) : 0; if (k < 0.03) return false; o.position.set(FR[i].x + (slembi(i, j + 3) - 0.5) * 0.12, FR[i].y + (j - 1) * 0.13, FR[i].z + 0.05 * (j - 1)); o.rotation.z = (slembi(i, j + 6) - 0.5) * 0.25; o.scale.set(L * 1.15 * k, 1.1 * k, 1.1 * k) }} />)}
      <Eintok n={54} geo={G.veira} efni={e.veira} f={(i, o, t) => { if (slembi(i, 10) > VE.current) return false; const j = MARK[i % 9], v = G.veirud[Math.floor(i / 9) % 9]; setja(j, o); o.position.x += v.x * 0.38 + 0.02 * Math.sin(t + i); o.position.y += v.y * 0.12; o.position.z += RAD + 0.05; o.rotation.set(t * 0.4 + i, i, 0); o.scale.setScalar(0.048) }} />
      <Eintok n={22} geo={bf.eitilfruma} efni={eit} f={(i, o, t) => { const k = mjuk(slembi(i, 11) * 0.7, slembi(i, 11) * 0.7 + 0.3, TF.current); if (k < 0.05) return false; const f = FR[MARK[i % MARK.length]], w = i * 2.4; o.position.set(lerp(f.x * 0.6, f.x + Math.cos(w) * 0.32, k) + 0.03 * Math.sin(t * 0.9 + i), lerp(AED, f.y + Math.sin(w) * 0.2, k) + 0.03 * Math.cos(t * 0.8 + i), RAD + 0.17); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(0.125 * Math.min(1, k * 2)) }} />
      <mesh geometry={G.aed} material={aed} position={[0, AED, 0]} raycast={() => null} />
      {/* Trópónín lekur úr skemmdum frumum niður í æðina */}
      <Eintok n={64} geo={G.kula} efni={e.trop} f={(i, o, t) => { const j = MARK[i % MARK.length], f = FR[j]; if (!veik(j) || AR.current > 0.5 || slembi(i, 12) > SK.current * 1.3) return false; const u = (slembi(i, 13) + t * 0.1) % 1, ut = mjuk(0.55, 0.62, u); o.position.set(f.x + (slembi(i, 14) - 0.5) * 0.7 + 1.4 * ut * (u - 0.55) * 2, lerp(f.y - 0.1, AED + 0.05 * Math.sin(i), mjuk(0, 0.6, u)), RAD + 0.09); o.scale.setScalar(0.034 * Math.min(1, u * 8, (1 - u) * 6)) }} />
      <Eintok n={30} geo={bf.raudkorn_ein} efni={e.raud} f={(i, o, t) => { const u = (slembi(i, 15) + t * 0.07) % 1; o.position.set(lerp(-2.6, 2.6, u), AED + (slembi(i, 16) - 0.5) * 0.2, 0.17); o.rotation.set(t + i, i, 0); o.scale.setScalar(0.06) }} />
      <Merki position={[0, sima ? -2.55 : 2.0, 0.3]} texti={a.merki} flokkur={virk ? 'fremst' : ''} />
      {!sima && <Merki position={[0, AED - 0.42, 0.3]} texti="Blóðið" flokkur="daufur" />}
    </group>
  </group>
}
