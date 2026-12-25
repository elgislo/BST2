import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useTimi } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Punktar } from '../Bodin'
import { Sulur } from '../Erfdamerking'
import type { Senueigindi } from '../gerd'
import { Hundrad } from '../Kynlitningar'
import { Mott, Rammi, S, UPP, type P3 } from '../Rammi'
import { Xerfdir } from '../Xerfdir'

const AKTIN = '#d8705a', WASP = '#e8c050', HIMNA = '#8a90d0', TFR = '#7a8ae0', RAUTT = '#b03440', FLAGA = '#d8c49a', GRATT = '#7a7088'

/* ---------- Aktínnetið undir frumuhimnunni ---------- */
interface Thradur { a: THREE.Vector3; q: THREE.Quaternion; l: number; stig: number }
/** Þræðir sem greinast um 70 gráður, frá vinstri til hægri. */
const NET: Thradur[] = (() => {
  const ut: Thradur[] = []; let n = 0
  const vaxa = (a: THREE.Vector3, h: number, stig: number) => {
    const l = 0.62 + 0.35 * slembi(n, 301), d = new THREE.Vector3(Math.cos(h), Math.sin(h), 0.18 * (slembi(n, 302) - 0.5)).normalize(); n++
    ut.push({ a, q: new THREE.Quaternion().setFromUnitVectors(UPP, d), l, stig }); if (stig > 3) return
    const e = a.clone().addScaledVector(d, l * 0.95)
    vaxa(e, h * 0.5 + 0.12 * (slembi(n, 303) - 0.5), stig + 1); if (slembi(n, 304) < 0.62) vaxa(a.clone().addScaledVector(d, l * 0.55), h + (h > 0 ? -1.2 : 1.2), stig + 1)
  }
  for (let i = 0; i < 13; i++) vaxa(new THREE.Vector3(-3.1 + 0.3 * slembi(i, 305), -1.75 + (i * 3.5) / 12, (slembi(i, 306) - 0.5) * 0.9), (slembi(i, 307) - 0.5) * 1.1, 0)
  return ut
})()
/** magn: hve mikið WASp er til, 0 til 1. Himnan ýtist út þar sem þræðirnir vaxa. */
export function Grindin({ v }: Senueigindi) {
  const m = useMjukt([1, 0.45, 0][v], 0.9), o1 = useMemo(() => new THREE.Vector3(), []), brun = (y: number, t: number) => -0.1 + m.current * (1.5 + 0.35 * Math.cos(y * 0.9) + 0.16 * Math.sin(y * 2.3 + t * 0.9)) + 0.05 * Math.sin(y * 3 + t)
  const N = NET.length, vex = (i: number, t: number) => { const s = NET[i], til = s.stig < 1 ? 1 : S(m.current * 1.15 - slembi(i, 308), -0.02, 0.12); return til * S((t * 0.22 + slembi(i, 309) * 0.9 + 1) % 1.6, 0.05 * s.stig, 0.05 * s.stig + 0.25) }
  return <Rammi y={0.35} snu={[0.14, -0.3, 0]}>
    <Agnir n={N} litur={AKTIN} ljos={0.08} f={(i, t, o) => { const s = NET[i], k = vex(i, t); if (k < 0.03) return false; o1.copy(UPP).applyQuaternion(s.q).multiplyScalar((s.l * k) / 2).add(s.a); if (o1.x > brun(o1.y, t) - 0.25) return false; o.position.copy(o1); o.quaternion.copy(s.q); o.scale.set(1, s.l * k, 1) }}><cylinderGeometry args={[0.045, 0.045, 1, 10]} /></Agnir>
    {/* Greiningarprótein þar sem þræðirnir kvíslast */}
    <Agnir n={N} litur="#7ab0a0" ljos={0.12} r={0.085} f={(i, t, o) => { const s = NET[i]; if (!s.stig || vex(i, t) < 0.1 || s.a.x > brun(s.a.y, t) - 0.3) return false; o.position.copy(s.a) }} />
    {/* Tvöfalt lag himnunnar */}
    <Agnir n={2 * 34 * 5} litur={HIMNA} ljos={0.08} r={0.075} f={(i, t, o) => { const h = i % 2, y = -2 + (Math.floor(i / 2) % 34) * 0.121, z = (Math.floor(i / 68) - 2) * 0.27; o.position.set(brun(y, t) + (h ? 0.26 : 0), y, z) }} />
    <Agnir n={34 * 5} litur="#6068a0" ljos={0.04} f={(i, t, o) => { const y = -2 + (i % 34) * 0.121, z = (Math.floor(i / 34) - 2) * 0.27; o.position.set(brun(y, t) + 0.13, y, z); o.rotation.z = Math.PI / 2 }}><capsuleGeometry args={[0.025, 0.14, 4, 8]} /></Agnir>
    <Agnir n={16} litur={WASP} ljos={0.28} f={(i, t, o) => { const k = S(m.current * 16 - i, 0, 1); if (k < 0.03) return false; const y = -1.75 + ((i * 7) % 16) * 0.232 + 0.05 * Math.sin(t * 1.4 + i); o.position.set(brun(y, t) - 0.2, y, (slembi(i, 310) - 0.5) * 1); o.rotation.set(i, t * 0.5, i * 2); o.scale.setScalar(k) }}><icosahedronGeometry args={[0.13, 1]} /></Agnir>
    <Merki position={[-3.2, 2.35, 0]} texti="Inni í frumunni" flokkur="daufur" /><Merki position={[2.4, 2.35, 0]} texti="Frumuhimna" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={['Þétt net ýtir himnunni fram', 'Netið er gisið', 'Grindin nær ekki að greinast'][v]} flokkur="fremst" />
  </Rammi>
}

/* ---------- Blóðflögurnar ---------- */
/** Æð með litlu gati. v = 1: flögurnar eru fáar og smáar og gatið lekur. */
export function Flogurnar({ v }: Senueigindi) {
  const g = useNet('blodfrumur'), t0 = useTimi(v), k = useMjukt(v, 1.2), GAT = 0.62
  const vegg = useMemo(() => { const q = new THREE.CylinderGeometry(1.15, 1.15, 7.4, 220, 260, true); q.rotateZ(Math.PI / 2); const p = q.attributes.position, ix = q.index!, ut: number[] = []; for (let i = 0; i < ix.count; i += 3) { const s = [0, 1, 2].map((j) => ix.getX(i + j)); if (s.every((n) => p.getZ(n) < 0 || p.getY(n) > 0 || Math.hypot(p.getX(n) - 0.3, p.getZ(n) - 0.62) > GAT)) ut.push(...s) } q.setIndex(ut); return q }, [])
  const flaga = (i: number, t: number, o: THREE.Object3D) => { const n = v ? 5 : 26, s = 0.27 * (1 - 0.45 * k.current); if (i < n) { const u = S(t0.current, 0.3 + i * (v ? 0.5 : 0.12), 1.6 + i * (v ? 0.5 : 0.12)), a = i * 2.4, r = 0.56 * Math.sqrt((i + 0.5) / 26); o.position.set(-3.4 + u * (3.7 + Math.cos(a) * r), -0.2 - u * 0.78 + 0.1 * Math.sin(i), 0.3 + u * (0.34 + Math.sin(a) * r)); o.rotation.set(0.5 + 0.3 * Math.sin(i), a, 0); o.scale.setScalar(s * 1.15); return } if (v && i > 32) return false; const u = (slembi(i, 311) + t * 0.09) % 1; o.position.set(-3.6 + 7.2 * u, (slembi(i, 312) - 0.5) * 1.6, (slembi(i, 313) - 0.5) * 1.5); o.rotation.set(t + i, i, 0); o.scale.setScalar(s * Math.min(1, u * 9, (1 - u) * 9)) }
  return <Rammi y={0.5} snu={[-0.22, -0.25, 0]}>
    <mesh geometry={vegg} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#b8505a" transparent opacity={0.34} depthWrite={false} side={THREE.DoubleSide} roughness={0.6} envMapIntensity={0.3} /></mesh>
    <Agnir n={46} litur={RAUTT} ljos={0.08} f={(i, t, o) => { const u = (slembi(i, 314) + t * 0.09) % 1; o.position.set(-3.6 + 7.2 * u, (slembi(i, 315) - 0.5) * 1.5, (slembi(i, 316) - 0.5) * 1.5); o.rotation.set(i, t * 0.4 + i, 0); o.scale.setScalar(0.24 * Math.min(1, u * 9, (1 - u) * 9)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    {/* Lekinn út um gatið */}
    <Agnir n={26} litur={RAUTT} ljos={0.08} f={(i, t, o) => { const opid = v ? 1 : 1 - S(t0.current, 1.5, 3.5); if (slembi(i, 317) > opid) return false; const u = (slembi(i, 318) + t * 0.16) % 1; o.position.set(0.3 + (slembi(i, 319) - 0.5) * (0.5 + 1.8 * u), -0.8 - 1.5 * u, 0.62 + (slembi(i, 320) - 0.5) * 0.6); o.rotation.set(i, t + i, 0); o.scale.setScalar(0.23 * Math.min(1, u * 6, (1 - u) * 4)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir>
    <Agnir n={52} litur={FLAGA} ljos={0.12} f={flaga}><primitive object={g.flaga} attach="geometry" /></Agnir>
    <Merki position={[-3.2, 1.6, 0]} texti="Æð með litlu gati" flokkur="daufur" />
    <Merki key={v} position={[0, -2.9, 0]} texti={v ? 'Fáar og smáar flögur' : 'Flögurnar loka gatinu'} flokkur="fremst" />
  </Rammi>
}

/* ---------- Samskeyti T-frumu og sýktrar frumu ---------- */
export const FRUMA = (() => { const k = new THREE.IcosahedronGeometry(1, 14), p = k.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.03 * Math.sin(v.x * 5 + v.y * 3) * Math.sin(v.y * 4 + v.z * 6)); p.setXYZ(i, v.x, v.y, v.z) } k.computeVertexNormals(); return k })()
export function Samskeytin({ v }: Senueigindi) {
  const k = useMjukt(v ? 0 : 1, 0.8), hop = useRef<THREE.Group>(null), mark = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { const t = clock.elapsedTime, q = k.current; if (hop.current) { hop.current.position.x = -1.75 + 0.22 * q + 0.02 * Math.sin(t); hop.current.scale.set(1.5 - 0.12 * q, 1.5 + 0.08 * q, 1.4) } if (mark.current) mark.current.scale.setScalar(1 - 0.12 * q * (0.6 + 0.4 * Math.sin(t * 1.7))) })
  return <Rammi y={0.4} snu={[0.08, -0.15, 0]}>
    <group ref={hop} position={[-1.6, 0, 0]}><mesh geometry={FRUMA} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color={TFR} transparent opacity={0.34} depthWrite={false} roughness={0.6} envMapIntensity={0.3} /></mesh></group>
    <mesh position={[-2.35, 0.1, -0.2]} scale={0.72} geometry={FRUMA} raycast={() => null}><Mott c="#4a58a8" /></mesh>
    <group ref={mark} position={[1.45, 0, 0]}><mesh geometry={FRUMA} scale={1.45} renderOrder={4} raycast={() => null}><meshPhysicalMaterial color="#b88a68" transparent opacity={0.42} depthWrite={false} roughness={0.7} envMapIntensity={0.3} /></mesh><mesh geometry={FRUMA} scale={0.6} position={[0.3, 0, 0]} raycast={() => null}><Mott c="#7a5040" /></mesh>
      <Agnir n={18} litur="#90b050" ljos={0.12} f={(i, t, o) => { const a = i * 2.4, y = 1 - (i + 0.5) / 9, r = Math.sqrt(1 - y * y); o.position.set(0.25 + Math.cos(a) * r * 0.95, y * 0.95, Math.sin(a) * r * 0.95); o.rotation.set(t * 0.3 + i, i, 0) }}><icosahedronGeometry args={[0.1, 0]} /></Agnir></group>
    {/* Aktínhringur við snertiflötinn */}
    <Agnir n={60} litur={AKTIN} ljos={0.12} f={(i, t, o) => { const s = S(k.current * 60 - i, 0, 5); if (s < 0.03) return false; const a = i * 0.8378 + t * 0.2, r = 0.78 + 0.13 * (i % 3); o.position.set(-0.28 - 0.08 * (i % 3), Math.sin(a) * r, Math.cos(a) * r); o.rotation.set(-a, 0, 0); o.scale.setScalar(s) }}><capsuleGeometry args={[0.035, 0.24, 5, 8]} /></Agnir>
    {/* Kornin með eitruðu efnunum raðast að snertifletinum */}
    <Agnir n={34} litur="#f0a050" ljos={0.2} r={0.1} f={(i, t, o) => { const q = S(k.current, 0.2 + 0.4 * slembi(i, 321), 0.6 + 0.4 * slembi(i, 321)), a = i * 2.4, y = 1 - (i + 0.5) / 17, r = Math.sqrt(1 - y * y), rr = 1 + 0.12 * Math.sin(i * 3); o.position.set(-1.8 + Math.cos(a) * r * rr * (1 - q) + q * (1.25 - 0.3 * slembi(i, 322)), (y * rr) * (1 - q) + q * (slembi(i, 323) - 0.5) * 0.9 + 0.03 * Math.sin(t * 2 + i), Math.sin(a) * r * (1 - q) * 0.95 + q * (slembi(i, 324) - 0.5) * 0.9) }} />
    <Agnir n={40} litur="#f07858" ljos={0.3} r={0.05} f={(i, t, o) => { if (slembi(i, 325) > S(k.current, 0.7, 1)) return false; const u = (slembi(i, 326) + t * 0.35) % 1; o.position.set(-0.3 + 1.3 * u, (slembi(i, 327) - 0.5) * (0.7 + 0.8 * u), (slembi(i, 328) - 0.5) * 0.8); o.scale.setScalar(Math.min(1, u * 7, (1 - u) * 4)) }} />
    <Merki position={[-1.9, 1.95, 0]} texti="T-drápsfruma" flokkur="daufur" /><Merki position={[1.6, 1.95, 0]} texti="Sýkt fruma" flokkur="daufur" />
    <Merki key={v} position={[0, -2.6, 0]} texti={v ? 'Kornin rata ekki á réttan stað' : 'Kornin raðast að sýktu frumunni'} flokkur="fremst" />
  </Rammi>
}

export const Erfdir = ({ v }: Senueigindi) => <Xerfdir v={v} haed={0.28} merki={[['Heilt gen', 'Wiskott-Aldrich'], ['Heilt gen', 'Arfberi']]} />

/* ---------- Ný blóðfrumuverksmiðja ---------- */
const GJAFI = '#5aa8c8'
/** v: 0 stuðningur, 1 stofnfrumur úr gjafa, 2 genameðferð. */
export function Laekning({ v, smatt = 0.65, merki }: Senueigindi & { smatt?: number; merki?: string }) {
  const g = useNet('blodfrumur'), t0 = useTimi(v), nytt = useMjukt(v ? 1 : 0, 0.5), gen = useMjukt(v === 2 ? 1 : 0, 0.8), gjof = useMjukt(v ? 0 : 1, 1), gra = useMemo(() => new THREE.Color(GRATT), []), a = useMemo(() => new THREE.Color(v === 1 ? GJAFI : '#d0a040'), [v])
  const hlut = v === 2 ? 0.75 : 0.97, ST: P3[] = useMemo(() => Array.from({ length: 7 }, (_, i): P3 => { const h = i * 2.4; return [-2.25 + 0.55 * Math.cos(h) * Math.sqrt(i / 7), 0.05 + 1.05 * Math.sin(h) * Math.sqrt(i / 7), 0.35 + 0.2 * Math.sin(i * 3)] }), [])
  const bein = useMemo(() => { const s = [[1.0, -2], [1.12, -1.2], [1.04, 0], [1.12, 1.2], [1.0, 2]].map(([x, y]) => new THREE.Vector3(x, y, 0)); return new THREE.LatheGeometry(new THREE.CatmullRomCurve3(s).getPoints(50).map((q) => new THREE.Vector2(q.x, q.y)), 60, 0.35, Math.PI * 2 - 2.2) }, [])
  const litun = (r: number, c: THREE.Color) => { c.copy(gra); if (r < hlut) c.lerp(a, S(nytt.current, 0.35 + 0.4 * r, 0.6 + 0.4 * r)) }
  const HLUT = [['eitilfruma', 0.2], ['neutrofill', 0.2], ['flaga', 0.2]] as const
  return <Rammi y={0.35} snu={[0.1, -0.2, 0]}>
    <mesh geometry={bein} position={[-2.25, 0, -0.1]} rotation={[0, 0.75, 0]} raycast={() => null}><meshStandardMaterial color="#8a7a68" roughness={0.95} side={THREE.DoubleSide} envMapIntensity={0.2} /></mesh>
    <Agnir n={7} litur="#fff" ljos={0} lita={(i, c) => litun(i / 7.2, c)} f={(i, t, o) => { const p = ST[i], flug = v === 1 ? 1 - S(t0.current, 0.2 + i * 0.22, 1.7 + i * 0.22) : 0; o.position.set(p[0] - 1.2 * flug, p[1] + 2.6 * flug + 0.03 * Math.sin(t * 1.5 + i), p[2]); o.rotation.set(0.2 * t, i, 0); o.scale.setScalar(0.42) }}><primitive object={g.stofnfruma} attach="geometry" /></Agnir>
    {/* Ferjurnar sem bera genið inn */}
    <Agnir n={14} litur="#f0c850" ljos={0.3} f={(i, t, o) => { if (gen.current < 0.05) return false; const p = ST[i % 7], u = (slembi(i, 331) + t * 0.16) % 1, h = i * 2.1, r = 1.5 * (1 - u); o.position.set(p[0] + Math.cos(h) * r, p[1] + Math.sin(h) * r, p[2] + 0.35 + 0.3 * (1 - u)); o.rotation.set(t, i, 0); o.scale.setScalar(gen.current * Math.min(1, u * 6, (1 - u) * 6)) }}><icosahedronGeometry args={[0.085, 0]} /></Agnir>
    {HLUT.map(([n, s], j) => <Agnir key={n} n={15} litur="#fff" ljos={0} lita={(i, c) => litun(slembi(i * 3 + j, 332), c)} f={(i, t, o) => { const u = (i / 15 + j * 0.031 + t * 0.045) % 1; o.position.set(-1.6 + 5 * u, (1.1 - j * 1.1) * S(u, 0, 0.35) + 0.16 * Math.sin(i * 2.7), 0.5 + 0.25 * Math.sin(i * 1.9)); o.rotation.set(t * 0.4 + i, i, 0); const f = n === 'flaga' ? smatt + (1 - smatt) * nytt.current : 1; o.scale.setScalar(s * 1.25 * f * Math.min(1, u * 8, (1 - u) * 8)) }}><primitive object={g[n]} attach="geometry" /></Agnir>)}
    {/* Mótefni og sýklalyf styðja varnirnar */}
    <Agnir n={26} litur="#8a7ae0" ljos={0.2} f={(i, t, o) => { if (gjof.current < 0.05) return false; const u = (slembi(i, 333) + t * 0.07) % 1; o.position.set(-0.4 + 3.7 * u, 1.7 - 3.3 * slembi(i, 334), 0.95); o.rotation.set(t * 0.3 + i, i, i); o.scale.setScalar(gjof.current * Math.min(1, u * 6, (1 - u) * 6)) }}><tetrahedronGeometry args={[0.1, 0]} /></Agnir>
    <Merki position={[-2.4, 2.35, 0]} texti="Beinmergur" flokkur="daufur" /><Merki position={[2.2, 2.15, 0]} texti="Blóðfrumur" flokkur="daufur" />
    <Merki key={v} position={[0, -2.75, 0]} texti={merki ?? ['Mótefni og sýklalyf verja', 'Frumur úr gjafa taka við', 'Eigin frumur fá heilt gen'][v]} flokkur="fremst" />
  </Rammi>
}
export const Arangur = ({ v }: Senueigindi) => <Sulur s={(v ? [2, 0.8, 0.02] : [2, 0.15, 0.05]).map((x, i) => ({ n: ['Fyrir: 2 á ári', v ? 'Fyrsta árið: 0,8' : 'Eftir hálft ár: 0,15', v ? 'Eftir 5 ár: 0,02' : 'Eftir 5 ár: 0,05'][i], h: x / 2.1, c: ['#c86a5a', '#c8a050', '#6aa890'][i] }))} merki={v ? 'Blæðingar á mann á ári' : 'Alvarlegar sýkingar á mann á ári'} />
export const Horfur = ({ v }: Senueigindi) => <Hundrad hlutlaust fjoldi={[97, 96][v]} lit={[GJAFI, '#d0a040'][v]} />
export const Fjoldinn = () => <Punktar n={1000} b={40} lit={1} c={WASP} merki="1 af 50.000 til 250.000" />
