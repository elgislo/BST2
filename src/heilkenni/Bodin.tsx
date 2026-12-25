/** Senur um boðefni og hita sem fleiri en eitt heilkenni nota: taugamót, líkami sem hitnar og kippist til, tímalína, punktar og gegnsær heili. */
import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { FYRRI, SEINNI, Skel } from '../lyfin/vefir/sameiginlegt/taugaendi'
import { useMjukt, useNet, useTimi } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { slembi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { useSima } from './Litningar'
import { Mott, Rammi, S } from './Rammi'

/** magn: boðefni í bilinu. ferja: hve mikið fer aftur upp. brot: hve mikið er brotið niður uppi. los: hraði losunar. tappar: lyf sem sitja á viðtökunum. ferjulyf: lyf á ferjunum. */
export interface Mot { magn: number; ferja: number; brot: number; los: number; tappar?: number; ferjulyf?: number }
const VX = [-1.75, -1.05, -0.35, 0.35, 1.05, 1.75], FX = [-1.72, 1.72]
export function Taugamot({ m, litur, vidt, efni, vidtaki, merki, lykill }: { m: Mot; litur: string; vidt: string; efni: string; vidtaki: string; merki: string; lykill: number }) {
  const magn = useMjukt(m.magn, 0.9), ferja = useMjukt(m.ferja, 1.4), brot = useMjukt(m.brot, 1.2), los = useMjukt(m.los, 1.2), tap = useMjukt(m.tappar ?? 0, 1.1), fl = useMjukt(m.ferjulyf ?? 0, 1.2), fas = useRef(0), glod = useRef<(THREE.MeshPhysicalMaterial | null)[]>([])
  useFrame((_, dt) => { fas.current += Math.min(dt, 0.05) * (0.25 + 0.55 * los.current); const g = Math.min(1, magn.current) * (1 - tap.current); glod.current.forEach((e, i) => { if (e) e.emissiveIntensity = 0.05 + 0.42 * g * (0.6 + 0.4 * Math.sin(fas.current * 9 + i * 1.7)) }) })
  return <Rammi y={0.1} snu={[0.08, 0, 0]}>
    <group scale={0.98}>
      <Skel pk={FYRRI} a="#8a6ab8" b="#5a3f88" /><Skel pk={SEINNI} a="#5a7ab0" b="#38507e" />
      {/* Blöðrur í taugaendanum sem tæmast í bilið */}
      <Agnir n={11} litur="#a088c8" ljos={0.05} gegn={0.45} r={0.27} f={(i, t, o) => { const u = (slembi(i, 1) + fas.current * 0.3) % 1, x = (slembi(i, 2) - 0.5) * 2.3; o.position.set(x, 1.95 - S(u, 0.4, 1) * 1.45 - 0.25 * slembi(i, 3), 0.15 + 0.4 * slembi(i, 4)); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 9) * (0.98 + 0.02 * Math.sin(t * 3))) }} />
      <Agnir n={44} litur={litur} ljos={0.15} r={0.07} f={(i, _t, o) => { const b = i % 11, u = (slembi(b, 1) + fas.current * 0.3) % 1, x = (slembi(b, 2) - 0.5) * 2.3, a = i * 2.4; o.position.set(x + 0.12 * Math.cos(a), 1.95 - S(u, 0.4, 1) * 1.45 - 0.25 * slembi(b, 3) + 0.12 * Math.sin(a), 0.15 + 0.4 * slembi(b, 4)); o.scale.setScalar(Math.min(1, u * 5, (1 - u) * 9)) }} />
      {/* Boðefnið í bilinu */}
      <Agnir n={90} litur={litur} ljos={0.22} r={0.085} f={(i, t, o) => { const s = S(magn.current * 90 - i, 0, 4); if (s < 0.02) return false; o.position.set((slembi(i, 5) - 0.5) * 4.1 + 0.12 * Math.sin(t * 1.3 + i), -0.13 + (slembi(i, 6) - 0.5) * 0.5 + 0.05 * Math.sin(t * 1.9 + i * 2), 0.2 + slembi(i, 7) * 1.1); o.scale.setScalar(s) }} />
      {/* Það sem er tekið upp aftur og brotið niður */}
      <Agnir n={16} litur={litur} ljos={0.2} r={0.08} f={(i, _t, o) => { const u = (i / 16 + fas.current * 0.35) % 1, h = i % 2; if (slembi(i, 8) > ferja.current) return false; const e = u > 0.62 ? brot.current : 0; o.position.set(FX[h] * (1 - 0.25 * u), -0.05 + u * 1.75, 0.75 - 0.35 * u); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * (1 - 0.75 * e * S(u, 0.62, 0.8))) }} />
      {FX.map((x) => <mesh key={x} position={[x, 0.52, 0.75]} rotation={[0, 0, x > 0 ? 0.35 : -0.35]} raycast={() => null}><cylinderGeometry args={[0.24, 0.2, 0.55, 28, 1, true]} /><Mott c="#c89048" /></mesh>)}
      <Agnir n={2} litur="#d04a3c" ljos={0.12} f={(i, t, o) => { if (fl.current < 0.03) return false; o.position.set(FX[i], 0.12 - (1 - fl.current) * 0.9, 0.85); o.rotation.set(t * 0.2, i, 0); o.scale.setScalar(fl.current) }}><icosahedronGeometry args={[0.25, 1]} /></Agnir>
      {/* Viðtakar með skál efst */}
      {VX.map((x, i) => <group key={x} position={[x, -0.78, 0.85 - 0.12 * Math.abs(x)]}><mesh raycast={() => null}><capsuleGeometry args={[0.13, 0.42, 10, 18]} /><meshPhysicalMaterial ref={(e) => { glod.current[i] = e }} color={vidt} emissive={vidt} emissiveIntensity={0.1} roughness={0.55} envMapIntensity={0.3} /></mesh><mesh position={[0, 0.34, 0]} rotation={[Math.PI, 0, 0]} raycast={() => null}><sphereGeometry args={[0.2, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mott c={vidt} /></mesh></group>)}
      <Agnir n={6} litur="#d04a3c" ljos={0.12} f={(i, t, o) => { const k = S(tap.current, i * 0.1, i * 0.1 + 0.4); if (k < 0.03) return false; o.position.set(VX[i], -0.38 + (1 - k) * 0.7, 0.9 - 0.12 * Math.abs(VX[i])); o.rotation.set(0.2 * Math.sin(t + i), i, 0); o.scale.setScalar(k) }}><icosahedronGeometry args={[0.2, 1]} /></Agnir>
    </group>
    <Merki position={[-2.9, -0.1, 0.6]} texti={efni} flokkur="daufur" /><Merki position={[2.95, -0.95, 0.6]} texti={vidtaki} flokkur="daufur" />
    <Merki key={lykill} position={[0, -2.75, 1]} texti={merki} flokkur="fremst" />
  </Rammi>
}

/** Líkami. hiti: 0 til 1. kippir: hve mikið hann kippist til, mest í fótum. stif: spenntir vöðvar. hofud: lýsir í höfði. sviti: dropar. */
export interface Astand { hiti?: number; kippir?: number; stif?: number; hofud?: number; sviti?: number; kvid?: number }
export function Kroppur({ a, merki, lykill, my }: { a: Astand; merki: string; lykill: number; my: number }) {
  const sima = useSima(), g = useNet('likami'), hi = useMjukt(a.hiti ?? 0, 0.9), ki = useMjukt(a.kippir ?? 0, 1.4), st = useMjukt(a.stif ?? 0, 1.2), ho = useMjukt(a.hofud ?? 0, 1.4), sv = useMjukt(a.sviti ?? 0, 1.4), kv = useMjukt(a.kvid ?? 0, 1.4), snu = useRef<THREE.Group>(null), t = useRef(0)
  const e = useMemo(() => new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, hi: { value: 0 }, ki: { value: 0 }, st: { value: 0 }, ho: { value: 0 }, kv: { value: 0 } },
    vertexShader: `uniform float t,ki;varying vec3 n,v,q;void main(){q=position;vec3 p=position;
      float f=1.-smoothstep(-6.,-.5,p.y),h=smoothstep(1.2,2.8,abs(p.x))*smoothstep(-3.,0.,p.y)*.6,s=p.x>0.?1.:-1.;
      float k=max(0.,sin(t*26.+s))*step(.35,sin(t*1.9+s*.8));p.z+=ki*k*(f*.32+h*.22);p.y+=ki*k*f*.05;
      vec4 e=modelViewMatrix*vec4(p,1.);n=normalize(normalMatrix*normal);v=normalize(-e.xyz);gl_Position=projectionMatrix*e;}`,
    fragmentShader: `uniform float t,hi,ki,st,ho,kv;varying vec3 n,v,q;
      void main(){vec3 k=normalize(n);float f=pow(1.-max(0.,dot(k,normalize(v))),2.2),d=.25+.6*max(0.,dot(k,normalize(vec3(-.4,.7,.7))));
        vec3 c=mix(vec3(.42,.34,.55),vec3(.9,.24,.1),hi*(.75+.25*sin(t*1.7+q.y)));
        float fotur=1.-smoothstep(-1.5,0.,q.y),utl=max(fotur,smoothstep(1.2,2.,abs(q.x)));
        c=mix(c,vec3(.85,.5,.18),max(ki*fotur*.75,st*(.45+.4*utl)*(.7+.3*sin(q.y*9.+q.x*7.))));
        c=mix(c,vec3(.55,.5,.95),ho*smoothstep(5.9,6.7,q.y));c=mix(c,vec3(.8,.62,.25),kv*exp(-dot(q.xy-vec2(0.,.9),q.xy-vec2(0.,.9))*.7)*step(0.,q.z));
        gl_FragColor=vec4(c*(d*.75+f*.55),1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), [])
  useFrame((_, dt) => { t.current += Math.min(dt, 0.05); const u = e.uniforms; u.t.value = t.current; u.hi.value = hi.current; u.ki.value = ki.current; u.st.value = st.current; u.ho.value = ho.current; u.kv.value = kv.current; if (snu.current) snu.current.rotation.y = 0.3 * Math.sin(t.current * 0.4) })
  const s = sima ? 0.145 : 0.32
  return <group position={sima ? [0.1, 1.15, 0] : [1.05, 0.15, 0]}><group ref={snu} scale={s}><group position={[0, 0.7, 0]}>
    <mesh geometry={g.hud} material={e} raycast={() => null} />
    <Agnir n={46} litur="#7ab8e0" ljos={0.12} r={0.1} f={(i, tt, o) => { if (sv.current < 0.05) return false; const u = (slembi(i, 11) + tt * 0.22) % 1, w = (slembi(i, 12) - 0.5) * 2.2, h = i % 4 === 0; o.position.set(h ? w * 0.35 : w * 0.55, (h ? 7.3 : 4.6) - slembi(i, 13) * (h ? 0.8 : 4.5) - u * 0.5, h ? 0.85 : 1.15); o.scale.setScalar(sv.current * Math.min(1, u * 5, (1 - u) * 5)) }} />
  </group></group>
    <Merki key={lykill} position={sima ? [0, -1.6, 0] : [2.25, my, 0]} texti={merki} flokkur="fremst" />
  </group>
}

/** Tvær ferlar á sömu tímalínu. f(u) er hæð 0 til 1 á tíma 0 til 1. */
export function Ferlar({ l, v, merki, dagar }: { l: { f: (u: number) => number; c: string; n: string }[]; v: number; merki: string; dagar: [number, string][] }) {
  const t0 = useTimi(v), B = 6.2, H = 3
  return <Rammi y={0.3} snu={[0.04, -0.12, 0]}><group position={[-B / 2, -1.4, 0]}>
    <mesh position={[B / 2, -0.05, 0]} raycast={() => null}><boxGeometry args={[B, 0.05, 0.4]} /><Mott c="#6a5a88" /></mesh>
    {l.map((q, j) => <Agnir key={j} n={260} litur={q.c} ljos={v === j ? 0.3 : 0.04} f={(i, _t, o) => { const u = i / 260, k = v === j ? S(t0.current * 0.42, u - 0.02, u + 0.02) : 1; if (k < 0.05) return false; const y0 = q.f(u) * H, dy = q.f(u + 1 / 260) * H - y0, dx = B / 260; o.position.set(u * B, y0 + dy / 2, j * 0.16); o.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; const b = v === j ? 1 : 0.5; o.scale.set(b, Math.hypot(dx, dy) + 0.01, b) }}><cylinderGeometry args={[0.05, 0.05, 1, 10]} /></Agnir>)}
    {dagar.map(([u, n]) => <group key={n} position={[u * B, -0.05, 0]}><mesh raycast={() => null}><boxGeometry args={[0.05, 0.22, 0.45]} /><Mott c="#a090c0" /></mesh><Merki position={[0, -0.4, 0]} texti={n} flokkur="daufur" /></group>)}
    <Merki key={v} position={[B / 2, -1.35, 0]} texti={merki} flokkur="fremst" /></group>
  </Rammi>
}

/** n punktar í breidd b þar sem lit þeirra lýsa. */
export function Punktar({ n, b, lit, c, merki }: { n: number; b: number; lit: number; c: string; merki: string }) {
  const h = Math.ceil(n / b), sk = 6 / b, gra = useMemo(() => new THREE.Color('#5a5478'), []), ljos = useMemo(() => new THREE.Color(c), [c])
  const valdir = useMemo(() => { const s = new Set<number>(); for (let i = 1; s.size < lit; i++) s.add(Math.floor(slembi(i, 17) * n)); return s }, [n, lit])
  return <Rammi y={0.35} snu={[0, -0.12, 0]}><Agnir key={n} n={n} litur="#fff" r={sk * 0.36} lita={(i, q) => { q.copy(valdir.has(i) ? ljos : gra) }} f={(i, t, o) => { o.position.set((i % b - (b - 1) / 2) * sk, ((h - 1) / 2 - Math.floor(i / b)) * sk, 0); if (valdir.has(i)) { o.position.z = 0.12; o.scale.setScalar((n > 200 && lit < n ? 2 : 1.05) + 0.15 * Math.sin(t * 3 + i)) } }} />
    <Merki key={merki} position={[0, -2.75, 0]} texti={merki} flokkur="fremst" />
  </Rammi>
}

const YTRI = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili', 'bru', 'maenukylfa', 'midheili']
/** Gegnsær heili með hlutum sem lýsa. ljos: heiti hluta og styrkur 0 til 1. bolga: 0 til 1 stækkar hann. */
export function Glerheili({ ljos, bolga = 0, ytri = '#c8a0b4', children }: { ljos: Record<string, [number, string]>; bolga?: number; ytri?: string; children?: ReactNode }) {
  const sima = useSima(), h = useNet('heili'), snun = useRef<THREE.Group>(null), b = useMjukt(bolga, 0.6), e = useMemo(() => new THREE.MeshPhysicalMaterial({ transparent: true, opacity: 0.14, roughness: 0.75, depthWrite: false }), []), mark = useMemo(() => new THREE.Color(ytri), [ytri])
  useFrame(({ clock }) => { e.color.lerp(mark, 0.05); if (snun.current) { snun.current.rotation.y = -0.95 + 0.4 * Math.sin(clock.elapsedTime * 0.3); snun.current.scale.setScalar(3.6 * (1 + 0.1 * b.current + 0.008 * b.current * Math.sin(clock.elapsedTime * 3))) } })
  return <group position={sima ? [0.1, 1.05, 0] : [1.05, 0.5, 0]} scale={sima ? 0.46 : 0.94}><group ref={snun} scale={3.6}><group position={[0, -7.02, 0.08]}>
    {YTRI.map((n) => <mesh key={n} geometry={h[n]} material={e} renderOrder={4} raycast={() => null} />)}
    {Object.entries(ljos).map(([n, [k, c]]) => <Hluti key={n} g={h[n]} k={k} c={c} />)}{children}
  </group></group></group>
}
function Hluti({ g, k, c }: { g: THREE.BufferGeometry; k: number; c: string }) {
  const q = useMjukt(k, 1.6), e = useMemo(() => new THREE.MeshPhysicalMaterial({ roughness: 0.6, envMapIntensity: 0.3 }), []), a = useMemo(() => new THREE.Color('#6a5a70'), []), b = useMemo(() => new THREE.Color(c), [c])
  useFrame(({ clock }) => { e.color.copy(a).lerp(b, q.current); e.emissive.copy(b); e.emissiveIntensity = 0.28 * q.current * (0.8 + 0.2 * Math.sin(clock.elapsedTime * 2.4)) })
  return <mesh geometry={g} material={e} raycast={() => null} />
}
/** Merki undir heila, á réttum stað í síma og á skjá. */
export function Undir({ k, texti }: { k: number; texti: string }) { const sima = useSima(); return <Merki key={k} position={sima ? [0.1, -0.25, 0] : [1.05, -2.35, 0]} texti={texti} flokkur="fremst" /> }
