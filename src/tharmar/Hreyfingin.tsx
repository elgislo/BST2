import { Suspense, useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Takkar, undirslod, type Rammi } from '../lifur/efni'
import { useVef } from '../sjukdomar/Senur'
import { Leiksvid, mjuk, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { GERD, MJO } from './efni'
import { Renna } from './renna'
import { klipa, Rennsli, type Klipa } from './rennsli'

type Hamur = 'blanda' | 'faera' | 'ristill'
const L = 15, R = 1.15, NK = MJO ? 150 : 230, RIS = 1.55
/** Allt sem breytist í hverjum ramma: klípurnar, blöndunin og hvað er komið út um hægri endann. */
interface Stada { k: Klipa[]; bland: number; ut: number; klar: boolean }
const TAKT: Record<Hamur, number> = { blanda: 3.2, faera: 3.6, ristill: 9 }
function Sena({ ham, sjalf, st, nyr }: { ham: Hamur; sjalf: boolean; st: { current: Stada }; nyr: number }) {
  const ris = ham === 'ristill', N = MJO ? 420 : 760, RR = ris ? RIS : R, W = ris ? 0.13 : 0.1
  const flow = useMemo(() => new Rennsli(NK, L), [ham]), g = useMemo(() => [0, 1, 2].map(() => new Renna(NK, 34, Math.PI * 0.42, Math.PI * 1.58)), [ham]), t = useRef(0), naest = useRef(0.6), rod = useRef(0)
  const m = [useVef({ ...GERD.slim, tvihlida: true }), useVef({ ...GERD.vodvi, tvihlida: true }), useVef({ ...GERD.hala, tvihlida: true })], A = useRef<THREE.InstancedMesh>(null), o = useMemo(() => new THREE.Object3D(), []), snerti = useRef<THREE.Mesh>(null)
  const P = useMemo(() => { const p = new Float32Array(N * 5); return p }, [N])
  const efni = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.42, clearcoat: 0.6, envMapIntensity: 0.4 }), [])
  // Agnirnar byrja aðskildar eftir lit svo blöndunin sjáist.
  const dreifa = () => { const c = new THREE.Color(); for (let i = 0; i < N; i++) { const fj = ham === 'faera' ? 0.42 : ris ? 0.5 : 0.9, u = slembi(i) * fj + (ham === 'blanda' ? 0.05 : 0.04); P[i * 5] = -L / 2 + u * L; P[i * 5 + 1] = Math.sqrt(slembi(i, 1)) * 0.93; P[i * 5 + 2] = slembi(i, 2) * Math.PI * 2; P[i * 5 + 3] = Math.floor(((P[i * 5] + L / 2) / L) * 6) % 2; c.set(ris ? (slembi(i, 4) < 0.5 ? '#9a6a34' : '#7c5228') : P[i * 5 + 3] ? '#e8b040' : '#c4502e'); A.current?.setColorAt(i, c) } if (A.current?.instanceColor) A.current.instanceColor.needsUpdate = true; st.current.k = []; st.current.ut = 0; st.current.bland = 0; st.current.klar = false; t.current = 0; naest.current = 0.6 }
  useEffect(dreifa, [N, ham, nyr])
  const vidd = (x: number) => { let s = 0; for (const k of st.current.k) s = Math.max(s, klipa(k, x)); let h = 0; if (ris) { let f = 0; for (const k of st.current.k) if (k.v) f = Math.max(f, Math.exp(-(((x - k.x - k.v * k.t + 0.6) / 3.4) ** 2)) * mjuk(0, 0.3, k.t / k.l) * (1 - mjuk(0.75, 1, k.t / k.l))); h = 0.34 * (1 - f) * (1 - Math.abs(Math.sin((x + 0.25 * Math.sin(t.current * 0.12)) * 1.22)) ** 0.5) } return RR * Math.max(0.07, 1 - s - h) }
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.04), S = st.current; t.current += dt; for (const k of S.k) k.t += dt; S.k = S.k.filter((k) => k.t < k.l)
    if (sjalf && t.current > naest.current) {
      naest.current = t.current + TAKT[ham]; rod.current++
      if (ham === 'blanda') for (let i = -3; i <= 3; i++) S.k.push({ x: i * 2.3 + (rod.current % 2 ? 1.15 : 0), t: 0, v: 0, b: 0.52, l: 3, d: 0.86 })
      else if (ham === 'faera') { S.k.push({ x: -L / 2 - 0.6 + (rod.current % 3) * 4.6, t: 0, v: 1.9, b: 0.85, l: 4.4, d: 0.88 }); if (S.ut > 0.8) S.klar = true }
      else { S.k.push({ x: -L / 2 - 1.2, t: 0, v: 1.35, b: 1.9, l: 12.5, d: 0.8 }); if (S.ut > 0.8) S.klar = true }
      if (S.klar) dreifa()
    }
    flow.skref(vidd, dt)
    const set = (k: number, ut: THREE.Vector3) => { ut.set(-L / 2 + (L * k) / NK, 0, 0) }, r = (k: number) => Math.sqrt(flow.a[k]), bung = (k: number, h: number) => (ris ? 1 + 0.05 * Math.cos(3 * h) * (r(k) / RR) : 1)
    g[0].uppfaera(set, (k, h) => r(k) * bung(k, h), (k, h) => r(k) * bung(k, h) + W); g[1].uppfaera(set, (k, h) => r(k) * bung(k, h) + W, (k, h) => r(k) * bung(k, h) + W * (2.3 + 1.2 * (1 - r(k) / RR))); g[2].uppfaera(set, (k, h) => r(k) * bung(k, h) + W * (2.3 + 1.2 * (1 - r(k) / RR)), (k, h) => r(k) * bung(k, h) + W * (2.7 + 1.2 * (1 - r(k) / RR)))
    // Agnirnar elta strauminn. Hann er hraðastur í miðjunni og núll við vegginn.
    const M = A.current; if (!M) return; let ut = 0; const B = new Float32Array(48)
    for (let i = 0; i < N; i++) {
      const j = i * 5; let x = P[j], q = P[j + 1]; const u = flow.hradi(x) * 2 * (1 - q * q * 0.9)
      x += Math.max(-9, Math.min(9, u)) * dt; if (Math.abs(u) > 0.3) { q += (slembi(i, Math.floor(t.current * 20)) - 0.5) * 0.9 * dt * Math.min(3, Math.abs(u)); P[j + 2] += (slembi(i, 9) - 0.5) * dt * Math.min(3, Math.abs(u)) }
      x = Math.max(-L / 2 + 0.05, x); if (x > L / 2) { ut++; x = Math.min(x, L / 2 + 1) } P[j] = x; P[j + 1] = Math.min(0.94, Math.abs(q))
      const rr = Math.sqrt(flow.a[Math.min(NK, Math.max(0, Math.round(((x + L / 2) / L) * NK)))]), kr = ris ? 0.17 : 0.115, s = Math.max(0, rr * P[j + 1] - kr * 0.6)
      o.position.set(x, Math.sin(P[j + 2]) * s, Math.cos(P[j + 2]) * s); o.rotation.set(i, i * 2 + x, 0); const z = kr * (0.75 + 0.5 * slembi(i, 6)) * (x > L / 2 - 0.05 ? 0 : 1) * Math.min(1, 0.5 + rr); o.scale.set(z, z * 0.85, z); o.updateMatrix(); M.setMatrixAt(i, o.matrix)
      const b = Math.min(23, Math.max(0, Math.floor(((x + L / 2) / L) * 24))); B[b * 2 + P[j + 3]]++
    }
    M.instanceMatrix.needsUpdate = true; S.ut = ut / N
    let v = 0, n = 0; for (let b = 0; b < 24; b++) { const s = B[b * 2] + B[b * 2 + 1]; if (s > 6) { v += Math.abs(B[b * 2] - B[b * 2 + 1]); n += s } } S.bland = n ? 1 - Math.max(0, v / n - 0.16) / 0.84 : 0
  })
  const smella = (e: ThreeEvent<MouseEvent>) => { if (e.delta < 6) { e.stopPropagation(); const x = e.point.x; if (ham === 'blanda') st.current.k.push({ x, t: 0, v: 0, b: 0.55, l: 1.6, d: 0.88 }); else if (ham === 'faera') st.current.k.push({ x: x - 0.4, t: 0, v: 1.9, b: 0.85, l: 4.2, d: 0.88 }); else st.current.k.push({ x: x - 0.6, t: 0, v: 1.35, b: 1.9, l: 7, d: 0.8 }) } }
  return <group>{g.map((x, i) => <mesh key={i} geometry={x.geo} material={m[i]} raycast={() => null} frustumCulled={false} />)}
    <instancedMesh ref={A} args={[undefined, efni, N]} frustumCulled={false} raycast={() => null}><sphereGeometry args={[1, 16, 12]} /></instancedMesh>
    <mesh ref={snerti} onClick={smella} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[RR * 1.2, RR * 1.2, L, 20]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} colorWrite={false} /></mesh>
    <Merki position={[-L / 2 + (MJO ? 4 : 2.2), -RR - 0.75, 0]} texti={ris ? 'Nær botnristli' : 'Nær maga'} flokkur="daufur" />{!MJO && <Merki position={[L / 2 - 2.2, -RR - 0.75, 0]} texti={ris ? 'Nær endaþarmi' : 'Nær ristli'} flokkur="daufur" />}</group>
}
const TXT: Record<Hamur, { h: string; x: string; b: string; s: string; sb: string }> = {
  blanda: { h: 'Að hnoða og blanda', x: 'Hringvöðvinn klípur þarminn í búta eins og pylsulengju. Næst klípur hann mitt á milli. Maukið fer fram og til baka, blandast safanum og kemst að veggnum.', b: 'Gu 768', s: 'Í skeifugörninni getur þetta gerst allt að tólf sinnum á mínútu en 8 til 9 sinnum í enda dausgarnar.', sb: 'Gu 768' },
  faera: { h: 'Að færa áfram', x: 'Þarmabylgja ýtir maukinu á undan sér í átt að ristlinum. Hver bylgja deyr út eftir fáeina sentimetra. Þess vegna tekur ferðin þrjá til fimm tíma.', b: 'Gu 768', s: 'Taugavefur í veggnum sjálfum stýrir bylgjunum. Ef slímhúðin ertist mikið fer kröftug bylgja langa leið á fáum mínútum og sópar þarminn.', sb: 'Gu 754, 768, 769' },
  ristill: { h: 'Stóra færslan', x: 'Ristillinn hnoðar hægt og sýgur í sig vatn. Einu sinni til þrisvar á dag hverfa pokarnir á um 20 sentimetra kafla. Sá kafli dregst saman í einu lagi og ýtir öllu á undan sér.', b: 'Gu 770', s: 'Þetta gerist oftast á fyrsta klukkutímanum eftir morgunmat. Teygjan í maganum og skeifugörninni setur það af stað.', sb: 'Gu 770, 771' },
}
const HORN: Record<Hamur, Horn> = { blanda: { fra: [1.6, 3, MJO ? 17 : 20], a: [MJO ? 0 : 0.2, MJO ? -0.8 : 0, 0] }, faera: { fra: [1.6, 3, MJO ? 17.01 : 20.01], a: [MJO ? 0 : 0.2, MJO ? -0.8 : 0, 0] }, ristill: { fra: [1.6, 3.4, MJO ? 18.5 : 21], a: [MJO ? 0 : 0.2, MJO ? -1 : 0, 0] } }
export default function Hreyfingin({ ramma }: { ramma: Rammi }) {
  const [ham, setHam] = useState<Hamur>(() => undirslod(['blanda', 'faera', 'ristill'] as const, 'blanda')), [sjalf, setSjalf] = useState(true), [nyr, setNyr] = useState(0), [, tikk] = useState(0), st = useRef<Stada>({ k: [], bland: 0, ut: 0, klar: false }), t = TXT[ham]
  useEffect(() => { const id = setInterval(() => tikk((n) => n + 1), 350); return () => clearInterval(id) }, [])
  const tala = ham === 'blanda' ? `Blandað: ${Math.round(st.current.bland * 100)}%` : `Komið áfram: ${Math.round(st.current.ut * 100)}%`
  const blad = <><Takkar merki="Hreyfing" kostir={[['blanda', 'Blanda'], ['faera', 'Færa'], ['ristill', 'Ristillinn']]} gildi={ham} velja={(h) => { setHam(h); setSjalf(true) }} />{ham === 'blanda' && sjalf && <Mal className="smatt">Maukið þarf bæði að blandast safanum og komast áfram. Þarmurinn hefur sína hreyfinguna fyrir hvort. <H b="Gu 768" /></Mal>}<h2>{t.h}</h2><Mal>{t.x} <H b={t.b} /></Mal>
    <p className="talning" aria-live="off">{tala}</p>
    <div className="takkar"><button type="button" className="adal" onClick={() => { setSjalf(!sjalf); if (sjalf) setNyr(nyr + 1) }}>{sjalf ? 'Klípa sjálf(ur)' : 'Láta þarminn um þetta'}</button><button type="button" onClick={() => setNyr(nyr + 1)}>Aftur</button></div>
    <Mal className="smatt">{sjalf ? <>{t.s} <H b={t.sb} /></> : 'Smelltu á rörið þar sem þú vilt klípa.'}</Mal></>
  return <Leiksvid {...ramma} lykill={`${ham}${sjalf}`} blad={blad}><Strigi horn={HORN[ham]} hlidrun={0.17} lysing="Opinn þarmur sem dregst saman um innihaldið"><Suspense fallback={null}><Sena key={ham} ham={ham} sjalf={sjalf} st={st} nyr={nyr} /></Suspense></Strigi></Leiksvid>
}
