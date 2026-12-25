import { useEffect, useMemo, useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../../components/Smatt'
import { skot, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Leikeigindi, Senueigindi } from '../gerd'

const useSima = () => useThree((q) => q.size.width < q.size.height)
const TOK = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n'
/** Kippir án takts: stundum tveir saman, stundum bið. Skilar 0 til 1. */
const hvida = (t: number, bil = 1.9, s = 0) => {
  const k = Math.floor(t / bil), a = t - k * bil, b = slembi(k, 41 + s) * bil * 0.45
  return slembi(k, 43 + s) < 0.2 ? 0 : Math.max(skot(a - b), slembi(k, 42 + s) > 0.5 ? skot(a - b - 0.42) : 0)
}

/* ---------- Manneskjan ---------- */
/** Líkami sem getur kippst til. snu og halla: höfuðið, lyft: vinstri öxlin, glod: þörfin í öxlinni. */
function useKroppsefni() {
  return useMemo(() => new THREE.ShaderMaterial({
    transparent: true,
    uniforms: { snu: { value: 0 }, halla: { value: 0 }, lyft: { value: 0 }, c: { value: new THREE.Color('#a78ac0') }, glod: { value: 0 }, gp: { value: new THREE.Vector3(1.15, 5, 0) }, gc: { value: new THREE.Color('#ffb04a') } },
    vertexShader: `uniform float snu,halla,lyft;varying vec3 n,v,q;
      void main(){vec3 p=position,m=normal;q=position;
        float w=smoothstep(5.25,6.15,p.y),a=snu*w,b=halla*w;mat2 R=mat2(cos(a),-sin(a),sin(a),cos(a)),S=mat2(cos(b),-sin(b),sin(b),cos(b));
        p.xz=R*p.xz;m.xz=R*m.xz;p.xy=S*(p.xy-vec2(0.,5.4))+vec2(0.,5.4);m.xy=S*m.xy;
        float l=smoothstep(.5,1.35,q.x)*smoothstep(-1.5,1.,q.y+2.*max(0.,q.x-1.2))*(1.-smoothstep(5.6,6.2,q.y));
        p.y+=lyft*l*.55;p.x-=lyft*l*.12;p.z+=lyft*l*.08;
        vec4 e=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*m);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}`,
    fragmentShader: `uniform vec3 c,gp,gc;uniform float glod;varying vec3 n,v,q;
      void main(){vec3 k=normalize(n);float f=pow(1.-max(0.,dot(k,normalize(v))),2.4),d=.3+.55*max(0.,dot(k,normalize(vec3(-.4,.7,.7))));
        float g=glod*exp(-dot(q-gp,q-gp)*2.6);vec3 r=c*(d*.62+f*.75)+gc*g*1.1;
        gl_FragColor=vec4(r,smoothstep(1.2,3.1,q.y));${TOK}}`,
  }), [])
}
function Kroppur({ e }: { e: THREE.ShaderMaterial }) { const g = useNet('likami'); return <mesh geometry={g.hud} material={e} raycast={() => null} /> }

/** Höfuð með augum og augnlokum. lok() er 0 þegar augun eru opin og 1 þegar þau eru lokuð. */
function Andlit({ lok }: { lok: () => number }) {
  const g = useNet('hofud'), hud = useVef({ a: '#b98a7c', b: '#9d6c62', tid: 0.12, hryf: 0, gljai: 0.3 }), lokin = useRef<(THREE.Mesh | null)[]>([])
  const kupa = useMemo(() => new THREE.SphereGeometry(1.36, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), [])
  useFrame(() => { const k = lok(); lokin.current.forEach((m, i) => { if (m) m.rotation.x = i % 2 ? 3.54 - 0.12 * k : -0.35 + 0.88 * k }) })
  return <group>
    <mesh geometry={g.hud} material={hud} raycast={() => null} /><mesh geometry={g.eyru} material={hud} raycast={() => null} />
    {[-3.1, 3.1].map((x, i) => <group key={x} position={[x, 1.05, 7.05]}>
      <mesh raycast={() => null}><sphereGeometry args={[1.22, 40, 32]} /><meshPhysicalMaterial color="#e6dcd6" roughness={0.35} clearcoat={0.6} envMapIntensity={0.3} /></mesh>
      {([[1.235, 0.5, '#3a8a90'], [1.25, 0.23, '#0a060a']] as const).map(([r, w, c]) => <mesh key={c} rotation={[Math.PI / 2, 0, 0]} raycast={() => null}><sphereGeometry args={[r, 40, 12, 0, Math.PI * 2, 0, w]} /><meshPhysicalMaterial color={c} roughness={0.25} clearcoat={1} envMapIntensity={0.3} /></mesh>)}
      {[0, 1].map((j) => <mesh key={j} ref={(m) => { lokin.current[i * 2 + j] = m }} geometry={kupa} material={hud} raycast={() => null} />)}
    </group>)}
  </group>
}

/* ---------- Tegundir kippa ---------- */
/** v = 0: blikk. v = 1: höfuð og öxl saman. v = 2: hljóð. */
export function Kippir({ v }: Senueigindi) {
  const sima = useSima(), e = useKroppsefni(), t = useRef(0), k = useRef(0), hringir = useRef<(THREE.Mesh | null)[]>([])
  useFrame((_, dt) => {
    t.current += Math.min(dt, 0.05); k.current = hvida(t.current, v === 1 ? 2.3 : 1.9, v)
    e.uniforms.snu.value = -0.5 * k.current; e.uniforms.halla.value = -0.16 * k.current; e.uniforms.lyft.value = k.current
    hringir.current.forEach((m, i) => { if (!m) return; const s = hvida(t.current - i * 0.13, 1.9, v); m.scale.setScalar(1 + i * 0.75); (m.material as THREE.MeshBasicMaterial).opacity = 0.75 * s * (1 - i * 0.2) })
  })
  const lok = () => (v === 0 ? Math.min(1, k.current * 1.5) : 0)
  return <group position={sima ? [0.1, 0.8, 0] : [1.05, 0.1, 0]} scale={sima ? 0.5 : 1}>
    {v === 1 ? <group position={[0, -5.4, 0]} scale={1.05} rotation={[0, -0.25, 0]}><Kroppur e={e} />
      <Merki position={[0.2, 7.95, 0.2]} texti="Höfuðið snýst" flokkur="daufur" /><Merki position={sima ? [3, 6.4, 0.2] : [1.5, 5.2, 0.2]} hlid={sima ? 0 : 40} texti="Öxlin lyftist um leið" flokkur={sima ? 'daufur' : 'lina fremst'} /></group>
      : <group scale={0.2} rotation={[0, v ? -0.85 : -0.3, 0]}>
        <Andlit lok={lok} />
        {v === 2 && <group position={[0, -5.6, 10.6]}>
          {[0, 1, 2, 3].map((i) => <mesh key={i} ref={(m) => { hringir.current[i] = m }} position={[0, 0, 0.8 + i * 2.1]} raycast={() => null}><torusGeometry args={[1.1, 0.12, 12, 60]} /><meshBasicMaterial color="#7fe8d0" transparent opacity={0} depthWrite={false} toneMapped={false} /></mesh>)}
          <Agnir n={70} litur="#7fe8d0" ljos={0.8} r={0.16} f={(i, _t, o) => { const u = (slembi(i, 1) + t.current * 0.9) % 1, s = hvida(t.current - u * 0.5, 1.9, 2); if (s < 0.05) return false; o.position.set((slembi(i, 2) - 0.5) * (1 + u * 4), (slembi(i, 3) - 0.5) * (1 + u * 4), u * 9); o.scale.setScalar(s * (1 - u) + 0.2) }} />
        </group>}
        <Merki position={v ? [0, -9.5, 12] : sima ? [0, -10, 9] : [4.6, 1.6, 7.6]} hlid={sima || v ? 0 : 150} texti={v ? 'Loft fer hratt út og hljóð myndast' : 'Aðeins augnlokin hreyfast'} flokkur={sima || v ? 'fremst' : 'lina fremst'} />
      </group>}
  </group>
}

/* ---------- Þörfin sem byggist upp ---------- */
const NF = 110, FB = 5.6, HEITT = new THREE.Color('#ff7a3a')
/** v = 0: kippurinn fær að koma. v = 1: haldið aftur. v = 2: mótsvar. l[0] = 1: lesandinn er að halda aftur af blikki. */
export function Thorfin({ v, l }: Senueigindi) {
  const sima = useSima(), e = useKroppsefni(), m = l[0] === 1 ? 1 : v, S = useRef({ t: 0, u: 0.2, tk: 9, h: 0, sidast: m, syni: 0 }), F = useMemo(() => ({ y: new Float32Array(NF).fill(0.05), k: new Uint8Array(NF) }), []), mot = useMjukt(m === 2 ? 1 : 0, 3)
  const or = useRef<THREE.Group>(null), oe = useMemo(() => new THREE.MeshBasicMaterial({ color: '#7fe0b0', transparent: true, opacity: 0, depthWrite: false, depthTest: false, toneMapped: false }), [])
  useFrame((_, dt0) => {
    const s = S.current, dt = Math.min(dt0, 0.05); s.t += dt; s.tk += dt
    if (s.sidast !== m) { if (m === 0) s.u = 1; s.h = 0; s.sidast = m }
    let kom = false
    if (m === 0) { s.u += dt / (1.9 + 1.4 * slembi(Math.floor(s.t / 3), 7)); if (s.u >= 1) { s.u = 0.06; s.tk = 0; kom = true } } else { s.h += dt; s.u += ((m === 1 ? 0.96 : 0.8) - s.u) * dt * 0.8 }
    const skjalf = m === 1 ? 0.035 * s.u * Math.sin(s.t * 31) : 0, a = skot(s.tk), U = e.uniforms
    U.lyft.value = a + skjalf - 0.28 * mot.current; U.snu.value = -0.28 * a; U.glod.value = s.u * (0.85 + 0.15 * Math.sin(s.t * 7)); (U.gc.value as THREE.Color).set('#ffd84a').lerp(HEITT, s.u)
    oe.opacity = 0.85 * mot.current * (0.8 + 0.2 * Math.sin(s.t * 4)); if (or.current) or.current.position.y = -0.12 * Math.sin(s.t * 4)
    s.syni += dt; if (kom) F.k[NF - 1] = 1
    if (s.syni > 0.085) { s.syni = 0; F.y.copyWithin(0, 1); F.k.copyWithin(0, 1); F.k[NF - 1] = 0; F.y[NF - 1] = s.u + skjalf * 0.6 }
  })
  const skra = (el: HTMLElement) => { const x = m === 0 ? 'Kippurinn losar þörfina' : `${m === 1 ? 'Haldið aftur' : 'Mótsvar'} í ${Math.floor(S.current.h)} s`; if (el.textContent !== x) el.textContent = x }
  return <group position={sima ? [0.1, 0.8, 0] : [1.05, 0.2, 0]} scale={sima ? 0.5 : 1}>
    <group position={[0, -4.05, 0]} scale={0.93} rotation={[0, -0.2, 0]}><Kroppur e={e} />
      <group ref={or}><mesh position={[1.35, 5.85, 0.3]} rotation={[Math.PI, 0, 0]} material={oe} renderOrder={9} raycast={() => null}><coneGeometry args={[0.16, 0.34, 28]} /></mesh><mesh position={[1.35, 6.2, 0.3]} material={oe} renderOrder={9} raycast={() => null}><cylinderGeometry args={[0.055, 0.055, 0.42, 20]} /></mesh></group>
      <Merki key={m} position={sima ? [3, 6.5, 0.4] : [1.5, 5.05, 0.4]} hlid={sima ? 0 : 50} texti={m === 0 ? 'Kippurinn losar þörfina' : m === 1 ? 'Haldið aftur í 00 s' : 'Mótsvar í 00 s'} breyta={skra} flokkur={`i-leik ${sima ? 'fremst' : 'lina fremst'}`} />
    </group>
    <group position={[0, -2.15, 2.1]}>
      <Agnir n={NF} litur="#fff" lita={(i, c) => { if (F.k[i]) c.set('#ff6a5a'); else c.set('#ffd84a').lerp(HEITT, F.y[i]) }} f={(i, _t, o) => { o.position.set((i / (NF - 1) - 0.5) * FB, F.y[i] * 1.35, 0); o.scale.setScalar(F.k[i] ? 2.6 : 1) }}><sphereGeometry args={[0.05, 14, 10]} /></Agnir>
      <mesh position={[0, -0.1, 0]} raycast={() => null}><boxGeometry args={[FB + 0.3, 0.05, 0.3]} /><meshPhysicalMaterial color="#4a3a58" roughness={0.5} clearcoat={0.4} /></mesh>
      <Merki position={[-FB / 2 + 0.3, 1.75, 0]} texti="Þörfin" flokkur="daufur" /><Merki position={[FB / 2 - 0.3, 1.75, 0]} texti="Núna" flokkur="daufur" />
    </group>
  </group>
}
/** Lesandinn heldur aftur af blikki og finnur þörfina vaxa. l: [1, byrjun] á meðan og [2, sekúndur] á eftir. */
export function Blikk({ l, setjaL }: Leikeigindi) {
  const [s, setS] = useState(0), igangi = l[0] === 1, byrjun = l[1], setja = useRef(setjaL)
  setja.current = setjaL
  useEffect(() => {
    if (!igangi) return
    const f = () => { const x = Math.floor((Date.now() - byrjun) / 1000); setS(x); if (x >= 30) setja.current([2, 30]) }
    f(); const id = setInterval(f, 250); return () => clearInterval(id)
  }, [igangi, byrjun])
  if (igangi) return <><p className="meginmal">Horfðu á skjáinn og reyndu að blikka ekki. <b>{s} s</b></p><div className="takkar"><button type="button" className="adal" onClick={() => setjaL([2, s])}>Ég blikkaði</button></div></>
  return <>{l[0] === 2 && <p className="meginmal" aria-live="polite">{l[1] >= 30 ? 'Hálf mínúta er nóg, hvíldu augun.' : `Það voru ${l[1]} s.`} Þörfin fyrir að blikka vex þótt þú viljir það ekki. Hún líkist um margt þörfinni á undan kipp. <H r={['tour_blikk']} /></p>}
    <div className="takkar"><button type="button" onClick={() => setjaL([1, Date.now()])}>{l[0] === 2 ? 'Reyna aftur' : 'Finndu þörfina: ekki blikka'}</button></div></>
}

/* ---------- Hringrásin í heilanum ---------- */
const kurva = (k: P3[]) => new THREE.CatmullRomCurve3(k.map((p) => new THREE.Vector3(...p)), false, 'centripetal')
const RAK: P3 = [0.21, 7.12, 0.13], STUKA: P3 = [0.1, 7.05, -0.13]
/** Leið hverrar hreyfingar niður í djúpkjarna, og svo áfram um stúku og aftur upp í hreyfibörk. */
const NIDUR: P3[][] = [[0.34, 0.2], [0.4, 0.02], [0.28, 0.36]].map(([x, z]) => [[x, 7.62 - Math.abs(z) * 0.25, z], [x - 0.03, 7.42, z * 0.85 + 0.02], [0.24, 7.25, 0.1 + z * 0.25], RAK])
const UPP: P3[][] = [[0.36, -0.1], [0.24, -0.2]].map(([x, z]) => [RAK, [0.17, 7.02, 0.02], STUKA, [0.16, 7.22, -0.24], [x - 0.04, 7.45, z - 0.06], [x, 7.66, z]])
const UT: P3[] = [[0.24, 7.66, -0.2], [0.21, 7.4, -0.13], [0.15, 7.1, -0.07], [0.08, 6.85, -0.06], [0.05, 6.62, -0.03], [0.03, 6.3, -0.2]]
const MILLI = Array.from({ length: 30 }, (_, i) => { const a = slembi(i, 61) * 6.283, z = slembi(i, 62) * 2 - 1, q = Math.sqrt(1 - z * z), r = 0.7 + 0.45 * slembi(i, 63); return [RAK[0] + Math.cos(a) * q * 0.085 * r, RAK[1] + z * 0.1 * r, RAK[2] + Math.sin(a) * q * 0.14 * r] as P3 })
/** sleppur: hlutfall boða sem komast í gegn þótt þau ættu að bíða. milli: hlutfall millifrumna. dopa: D2-boð, aðeins sýnd með lyfjum. */
function Heilahringur({ sleppur, milli, dopa, blettur, merki }: { sleppur: number; milli: number; dopa?: number; blettur?: boolean; merki: string }) {
  const sima = useSima(), h = useNet('heili'), K = useMjukt(sleppur, 0.9), M = useMjukt(milli, 1.2), D = useMjukt(dopa ?? 0, 1), t = useRef(0)
  const e = useMemo(() => {
    const gl = (c: string, o: number) => new THREE.MeshPhysicalMaterial({ color: c, emissive: c, emissiveIntensity: 0.05, transparent: true, opacity: o, roughness: 0.4, clearcoat: 0.5, depthWrite: false })
    return { gler: gl('#c79ab8', 0.045), hreyfi: gl('#f2b93e', 0.13), djup: gl('#8fa4ff', 0.3), stuka: gl('#ff944d', 0.36), stofn: gl('#d8a8a0', 0.12), braut: new THREE.MeshStandardMaterial({ color: '#6a5a80', roughness: 0.6, transparent: true, opacity: 0.65 }), heit: new THREE.MeshBasicMaterial({ color: '#ff6a5a', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }) }
  }, [])
  const L = useMemo(() => { const n = NIDUR.map(kurva), u = UPP.map(kurva), ut = kurva(UT); return { n, u, ut, g: [...n, ...u, ut].map((c) => new THREE.TubeGeometry(c, 70, 0.0075, 10)) } }, [])
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); const s = K.current * hvida(t.current, 1.9, 5); e.hreyfi.emissiveIntensity = 0.05 + 1.1 * s; e.hreyfi.emissive.set(s > 0.15 ? '#ff6a5a' : '#f2b93e'); e.heit.opacity += ((blettur ? 0.45 + 0.25 * Math.sin(t.current * 5) : 0) - e.heit.opacity) * 0.08 })
  const jadar = (u: number) => Math.min(1, u * 12, (1 - u) * 12)
  return <group position={sima ? [0.1, 1.05, 0] : [1, 0, 0]} scale={sima ? 0.46 : 0.95}><group rotation={[0.08, -1.12, 0]} scale={4.3}><group position={[0, -7.02, 0.06]}>
    {['ennisblad', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'].map((k) => <mesh key={k} geometry={h[k]} material={e.gler} raycast={() => null} renderOrder={5} />)}<mesh geometry={h.hreyfiborkur} material={e.hreyfi} raycast={() => null} renderOrder={5} />
    {['midheili', 'bru', 'maenukylfa'].map((k) => <mesh key={k} geometry={h[k]} material={e.stofn} raycast={() => null} renderOrder={4} />)}<mesh geometry={h.djupkjarnar} material={e.djup} raycast={() => null} renderOrder={4} /><mesh geometry={h.stuka} material={e.stuka} raycast={() => null} renderOrder={4} />
    {L.g.map((g, i) => <mesh key={i} geometry={g} material={e.braut} raycast={() => null} />)}
    {/* Valda hreyfingin fer allan hringinn */}
    <Agnir n={16} litur="#ffd84a" ljos={1} r={0.021} f={(i, tt, o) => { const u = (i / 16 + tt * 0.11) % 1; if (u < 0.45) L.n[0].getPointAt(u / 0.45, o.position); else L.u[0].getPointAt((u - 0.45) / 0.55, o.position); o.scale.setScalar(jadar(u)) }} />
    {/* Hinar stöðvast í djúpkjörnum */}
    <Agnir n={16} litur="#a8b6cc" ljos={0.2} f={(i, tt, o) => { const u = (i / 16 + tt * 0.1) % 1; L.n[1 + (i % 2)].getPointAt(Math.min(0.93, u * 1.15), o.position); o.rotation.set(tt + i, i, 0); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 6)) }}><tetrahedronGeometry args={[0.026, 0]} /></Agnir>
    {/* Boð sem sleppur: upp í hreyfibörk og niður til vöðva */}
    <Agnir n={18} litur="#ff6a5a" ljos={1.2} r={0.026} f={(i, tt, o) => { const x = i / 18 + tt * 0.13, u = x % 1; if (slembi(Math.floor(x) * 18 + i, 71) > K.current) return false; if (u < 0.5) L.u[1].getPointAt(u / 0.5, o.position); else L.ut.getPointAt((u - 0.5) / 0.5, o.position); o.scale.setScalar(jadar(u)) }} />
    <mesh position={[RAK[0] + 0.02, RAK[1], RAK[2] - 0.03]} material={e.heit} raycast={() => null}><sphereGeometry args={[0.052, 28, 20]} /></mesh>
    {dopa === undefined ? <Agnir n={MILLI.length} litur="#7fe0b0" ljos={0.4} f={(i, tt, o) => { const s = Math.min(1, Math.max(0, M.current * MILLI.length - i)); o.position.set(...MILLI[i]); o.rotation.set(i, i * 2, 0); o.scale.setScalar(s * (0.9 + 0.1 * Math.sin(tt * 3 + i))) }}><icosahedronGeometry args={[0.0145, 1]} /></Agnir>
      : <Agnir n={150} litur="#ff7ad0" ljos={1} r={0.0095} f={(i, tt, o) => { if (slembi(i, 81) > D.current) return false; const p = MILLI[i % 30]; o.position.set(p[0] + 0.05 * (slembi(i, 82) - 0.5) + 0.01 * Math.sin(tt * 1.6 + i), p[1] + 0.05 * (slembi(i, 83) - 0.5) + 0.01 * Math.cos(tt * 1.3 + i), p[2] + 0.06 * (slembi(i, 84) - 0.5)); o.scale.setScalar(0.7 + 0.5 * Math.sin(tt * 4 + i * 1.7)) }} />}
    <Merki position={[0.34, 7.76, -0.16]} texti="Hreyfibörkur" flokkur="daufur" />
    <Merki position={[0.25, 7.1, 0.24]} hlid={sima ? -50 : -110} texti="Rákakjarni" flokkur="lina" />
    <Merki position={[0.12, 7.03, -0.17]} hlid={sima ? 55 : 130} texti="Stúka" flokkur="lina" />
    <Merki position={[0.03, 6.28, -0.22]} hlid={sima ? 0 : 60} texti={merki} flokkur={sima ? 'fremst' : 'lina fremst'} />
  </group></group></group>
}
/** v = 0: ein hreyfing valin. v = 1: hömlun brestur á litlum bletti. v = 2: færri millifrumur. */
export const Hringras = ({ v }: Senueigindi) => <Heilahringur sleppur={v ? 0.75 : 0} milli={v === 2 ? 0.5 : 1} blettur={v === 1} merki={v ? 'Boð um kipp til vöðva' : 'Leiðin niður til vöðva'} />
export const Lyfin = ({ v }: Senueigindi) => <Heilahringur sleppur={v ? 0.25 : 0.75} milli={1} dopa={v ? 0.3 : 1} merki={v ? 'Færri kippir' : 'Boð um kipp til vöðva'} />

/* ---------- Hundrað manns ---------- */
const ROLEG = new THREE.Color('#8f76a0'), LITIL = new THREE.Color('#5fd0b8'), MIKIL = new THREE.Color('#ff9a4a')
/** Hópur þar sem hver og einn kippist til í hlutfalli við styrk sinn. styrkur og lita eru gildi fyrir manneskju i. */
function Hundrad({ styrkur, lita, haed }: { styrkur: (i: number) => number; lita: (i: number, s: number, c: THREE.Color) => void; haed: number }) {
  const g = useNet('folk'), ref = useRef<THREE.InstancedMesh>(null), sima = useSima(), stor = useMjukt(haed, 1.6), W = useMemo(() => ({ o: new THREE.Object3D(), c: new THREE.Color(), t: 0, s: new Float32Array(100) }), [])
  const net = useMemo(() => { const x = g.mid.clone(); x.setAttribute('lit', new THREE.InstancedBufferAttribute(new Float32Array(300).fill(0.12), 3)); return x }, [g])
  const e = useMemo(() => new THREE.ShaderMaterial({
    vertexShader: 'attribute vec3 lit;varying vec3 l,n,v;varying float h;void main(){l=lit;h=position.y;vec4 q=modelViewMatrix*instanceMatrix*vec4(position,1.);n=normalize(normalMatrix*mat3(instanceMatrix)*normal);v=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: `varying vec3 l,n,v;varying float h;void main(){vec3 k=normalize(n);float f=pow(1.-max(0.,dot(k,normalize(v))),2.),d=.45+.55*max(0.,dot(k,normalize(vec3(.35,.8,.6))));gl_FragColor=vec4(l*(d*.85+f*.65)*(.72+.28*smoothstep(-8.,2.,h)),1.);${TOK}}`,
  }), [])
  useFrame((_, dt0) => {
    const m = ref.current, dt = Math.min(dt0, 0.05); if (!m) return; W.t += dt; const L = net.attributes.lit.array as Float32Array, k = 0.075 * stor.current
    for (let i = 0; i < 100; i++) {
      W.s[i] += (styrkur(i) - W.s[i]) * Math.min(1, dt * 2.2)
      const s = W.s[i], a = s > 0.04 ? hvida(W.t * (0.5 + 0.5 * s) + slembi(i, 91) * 40, 2.4, i % 7) * s : 0, x = i % 10, z = Math.floor(i / 10), hr = Math.min(1, dt * 6), b = 1 + a * 0.5
      lita(i, s, W.c); L[i * 3] += (W.c.r * b - L[i * 3]) * hr; L[i * 3 + 1] += (W.c.g * b - L[i * 3 + 1]) * hr; L[i * 3 + 2] += (W.c.b * b - L[i * 3 + 2]) * hr
      W.o.position.set((x - 4.5 + (slembi(i, 92) - 0.5) * 0.2) * 0.72, 8 * k + a * 0.1, (4.5 - z + (slembi(i, 93) - 0.5) * 0.2) * 0.82); W.o.rotation.set(0, (slembi(i, 94) - 0.5) * 0.4 + a * 0.75, -a * 0.16); W.o.scale.setScalar(k); W.o.updateMatrix(); m.setMatrixAt(i, W.o.matrix)
    }
    net.attributes.lit.needsUpdate = true; m.instanceMatrix.needsUpdate = true
  })
  return <group position={sima ? [0.2, 0.6, 0] : [0.8, -0.8, 0]} scale={sima ? 0.52 : 0.9}>
    <instancedMesh ref={ref} args={[net, e, 100]} frustumCulled={false} raycast={() => null} />
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.12, 0]} raycast={() => null}><circleGeometry args={[6, 72]} /><shaderMaterial transparent depthWrite={false} vertexShader="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}" fragmentShader="varying vec2 u;void main(){gl_FragColor=vec4(.2,.12,.26,.8*smoothstep(.5,.2,length(u-.5)));}" /></mesh>
  </group>
}
/** Dreifir hópunum um reitinn en heldur fjöldanum réttum: hver manneskja fær eitt númer frá 0 til 99. */
const ROD = (() => { const u = new Array<number>(100); Array.from({ length: 100 }, (_, i) => ({ i, r: slembi(i, 95) })).sort((a, b) => a.r - b.r).forEach((q, n) => { u[q.i] = n }); return u })()
/** Styrkur kippa eftir aldri. Við tvítugt eru 36 án kippa, 39 með litla og 25 með meiri kippi. */
const ALDUR = [(n: number) => (slembi(n, 96) < 0.65 ? 0.2 + 0.25 * slembi(n, 97) : 0), (n: number) => 0.7 + 0.3 * slembi(n, 97), (n: number) => (n < 14 ? 0 : n < 50 ? 0.3 : 0.45 + 0.3 * slembi(n, 97)), (n: number) => (n < 36 ? 0 : n < 75 ? 0.2 : 0.55 + 0.25 * slembi(n, 97))]
const styrklitur = (_i: number, s: number, c: THREE.Color) => { if (s < 0.2) c.copy(ROLEG).lerp(LITIL, s / 0.2); else c.copy(LITIL).lerp(MIKIL, Math.min(1, (s - 0.2) / 0.45)) }
export const Aevin = ({ v }: Senueigindi) => <Hundrad styrkur={(i) => ALDUR[v](ROD[i])} lita={styrklitur} haed={[0.68, 0.86, 0.98, 1][v]} />
const BATI = [19, 53], GOTT = new THREE.Color('#7fe0b0'), HLYTT = new THREE.Color('#ffc890')
/** v = 0 og 1: hve mörgum af 100 batnaði mikið. v = 2: allir fá að vera eins og þeir eru. */
export const Studningur = ({ v }: Senueigindi) => <Hundrad styrkur={(i) => (v === 2 ? 0.4 : ROD[i] < BATI[v] ? 0.1 : 0.65)} lita={(i, _s, c) => { c.copy(v === 2 ? HLYTT : ROD[i] < BATI[v] ? GOTT : ROLEG) }} haed={0.86} />
