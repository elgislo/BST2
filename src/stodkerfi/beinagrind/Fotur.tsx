import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { V, type P3 } from '../sameiginlegt/form'
import { grindefni, sameina } from '../sameiginlegt/grindefni'
import { Knippi } from '../sameiginlegt/Knippi'
import { Perlur } from '../sameiginlegt/Perlur'

/** Fótboginn. alag 0–1, flatur og fell (iljarfell heilt) eru rofar, hlaup lætur álagið sveiflast. sig er lækkun bogans í mm og tog í iljarfelli 0–1. */
export const FO = { alag: 0.3, flatur: 0, fell: 1, hlaup: 0, sig: 0, tog: 0, nu: 0 }
// Stefna fótarins í líkaninu, frá hæl að tá.
const D = V(-0.33, 0, 0.944).normalize(), HA = V(0.4, 0.03, -0.78), T1 = V(0.3, 0.5, -0.33), M1 = V(0.03, 0.05, 0.5), T2 = V(0.12, 0.3, -0.42), M2 = V(-0.28, 0.03, 0.14)
// Á síma er ekki pláss fyrir öll nöfnin.
const simi = (e: HTMLElement) => { e.style.opacity = innerWidth < 760 ? '0' : '1' }
const AX = V(0, 1, 0).cross(D).normalize()
export function Fotur() {
  const { nodes: F } = useLikanskra('./models/stod-fotur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => ({ hael: F.haelbein.geometry, vala: F.volubein.geometry, inn: sameina(['batsbein', 'fleygbein1', 'fleygbein2', 'fleygbein3', 'rist1', 'rist2', 'rist3'].map((n) => F[n].geometry)), ut: sameina(['teningsbein', 'rist4', 'rist5'].map((n) => F[n].geometry)), tI: sameina(['ta1', 'ta2', 'ta3'].map((n) => F[n].geometry)), tU: sameina(['ta4', 'ta5'].map((n) => F[n].geometry)), leg: sameina([F.skoflungur.geometry, F.dalkur.geometry]) }), [F])
  const E = useMemo(() => ({ hael: grindefni({ litur: '#c08a5c' }), vala: grindefni({ litur: '#d3b679' }), fram: grindefni({ litur: '#c4ad82' }), ta: grindefni({ litur: '#b3a184' }), leg: grindefni({ litur: '#94866f' }) }), [])
  const gH = useRef<THREE.Group>(null), gI = useRef<THREE.Group>(null), gU = useRef<THREE.Group>(null), tI = useRef<THREE.Group>(null), tU = useRef<THREE.Group>(null), leg = useRef<THREE.Group>(null)
  const MH = useMemo(() => new THREE.Matrix4(), []), MI = useMemo(() => new THREE.Matrix4(), []), MU = useMemo(() => new THREE.Matrix4(), []), a = useMemo(() => new THREE.Matrix4(), []), b = useMemo(() => new THREE.Matrix4(), []), p = useMemo(() => V(0, 0, 0), []), q = useMemo(() => V(0, 0, 0), [])
  const s = useRef({ d: 0.05, v: 0, fl: 0, fe: 1, t: 0 })
  const spor = useMemo(() => {
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uF: { value: 0 }, uA: { value: 0 }, uS: { value: 0 } },
      vertexShader: 'varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
      fragmentShader: `varying vec2 p;uniform float uF,uA,uS;
float hy(vec2 q,vec2 a,vec2 b,float ra,float rb){vec2 d=b-a;float t=clamp(dot(q-a,d)/dot(d,d),0.,1.);return length(q-a-d*t)-mix(ra,rb,t);}
float mi(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
void main(){vec2 d=normalize(vec2(-.33,.944));vec2 q=p-d*uS*smoothstep(-.4,.2,dot(p,d));float e=.025*uA;
float h=hy(q,vec2(.42,-.82),vec2(.36,-.62),.19+e,.2+e),k=hy(q,vec2(.06,.5),vec2(-.3,.18),.17+e,.15+e),l=hy(q,vec2(.24,-.6),vec2(-.24,.1),.07+.05*uA,.1+.05*uA),m=hy(q,vec2(.3,-.5),vec2(.06,.4),.19*uF-.06,.2*uF-.06);
float f=mi(mi(h,l,.12),k,.12);f=mi(f,m,.1);
f=min(f,length(q-vec2(-.08,.96))-.1);f=min(f,length(q-vec2(-.31,.95))-.07);f=min(f,length(q-vec2(-.42,.84))-.062);f=min(f,length(q-vec2(-.52,.68))-.055);f=min(f,length(q-vec2(-.58,.5))-.05);
float i=smoothstep(.02,-.02,f),br=smoothstep(.05,.0,abs(f));float th=mix(.25,.75,uA)*smoothstep(.0,-.14,f);vec3 c=mix(vec3(.16,.42,.55),vec3(1.,.5,.2),th);gl_FragColor=vec4(c*(.75+.5*br),i*(.55+.3*th)+br*.12*i);
#include <colorspace_fragment>
}` })
    const g = new THREE.PlaneGeometry(2.6, 3); g.rotateX(-Math.PI / 2); return { m, g }
  }, [])
  const L = useMemo(() => ({ nid: [V(0.35, 3.6, -0.5), V(0.36, 1.8, -0.48), V(0.36, 0.95, -0.5), V(0.37, 0.58, -0.52)], hael: [V(0.37, 0.58, -0.52), V(0.37, 0.4, -0.6), V(0.42, 0.2, -0.72), V(0.42, -0.02, -0.82)], fram: [V(0.37, 0.58, -0.5), V(0.28, 0.5, -0.2), V(0.18, 0.32, 0.2), V(0.05, 0.02, 0.5)], fram2: [V(0.3, 0.54, -0.5), V(0.1, 0.35, -0.32), V(-0.12, 0.2, -0.05), V(-0.3, 0, 0.16)] }), [])
  const L0 = useMemo(() => Object.fromEntries(Object.entries(L).map(([k, v]) => [k, v.map((x) => x.clone())])) as typeof L, [L])
  const fellF = useMemo<P3[]>(() => Array.from({ length: 15 }, (_, i) => [0.4 + 0.0055 * (i - 7), 0.045, -0.8 + 0.004 * i]), []), fellT = useMemo<P3[]>(() => Array.from({ length: 15 }, (_, i) => { const u = i / 14, r = [[0.12, 0.03, 0.56], [-0.06, 0.03, 0.56], [-0.2, 0.03, 0.46], [-0.28, 0.02, 0.34], [-0.37, 0.01, 0.2]], j = Math.min(3, Math.floor(u * 4)), f = u * 4 - j; return [0, 1, 2].map((k) => r[j][k] + (r[j + 1][k] - r[j][k]) * f) as P3 }), [])
  // Tvær stífar stangir sem mætast í boganum. Hællinn snýst á sínum stað og framfóturinn rennur fram þegar boginn sígur.
  const stong = (T: THREE.Vector3, M: THREE.Vector3, al: number, ut: THREE.Matrix4) => {
    p.copy(T).sub(HA).applyAxisAngle(AX, al).add(HA); q.copy(M).sub(T); const x = q.dot(D), y = q.y, r = Math.hypot(x, y), be = Math.asin(Math.max(-1, Math.min(1, (M.y - p.y) / r))) - Math.atan2(y, x)
    return ut.makeTranslation(p.x, p.y, p.z).multiply(a.makeRotationAxis(AX, -be)).multiply(b.makeTranslation(-T.x, -T.y, -T.z))
  }
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.04), c = s.current, k = 1 - Math.exp(-dt * 5); c.t += dt; c.fl += (FO.flatur - c.fl) * k; c.fe += (FO.fell - c.fe) * k
    const f = (c.t * 1.3) % 1, al = FO.hlaup ? 0.02 + 1.05 * Math.pow(Math.sin(Math.PI * mjuk(0, 0.62, f)), 1.4) : FO.alag; FO.nu = al
    const mark = 0.012 + al * (0.105 + 0.07 * c.fl + 0.06 * (1 - c.fe)) + 0.1 * c.fl; c.v += ((mark - c.d) * 420 - c.v * 19) * dt; c.d += c.v * dt
    const al1 = c.d / 0.47; MH.makeTranslation(HA.x, HA.y, HA.z).multiply(a.makeRotationAxis(AX, al1)).multiply(b.makeTranslation(-HA.x, -HA.y, -HA.z)); gH.current!.matrix.copy(MH)
    gI.current!.matrix.copy(stong(T1, M1, al1, MI)); gU.current!.matrix.copy(stong(T2, M2, al1, MU))
    q.copy(M1).applyMatrix4(MI).sub(M1); tI.current!.position.copy(q); const ut = q.dot(D); q.copy(M2).applyMatrix4(MU).sub(M2); tU.current!.position.copy(q)
    q.set(0.36, 0.7, -0.5).applyMatrix4(MH).sub(p.set(0.36, 0.7, -0.5)); leg.current!.position.copy(q)
    for (const n of ['nid', 'hael', 'fram', 'fram2'] as const) L[n].forEach((v, i) => { v.copy(L0[n][i]); if (n === 'nid') v.add(q); else if (n === 'hael') v.applyMatrix4(MH); else if (i < 1) v.applyMatrix4(MH); else v.applyMatrix4(n === 'fram' ? MI : MU) })
    const u = spor.m.uniforms; u.uF.value = mjuk(0.03, 0.27, c.d); u.uA.value = Math.min(1, al); u.uS.value = ut
    FO.sig = c.d * 100 * 0.45; FO.tog = c.fe * Math.min(1, al * (1 - 0.35 * c.fl))
  })
  const magn = () => Math.min(1, 0.15 + FO.nu * 0.6)
  return <group position={[0.75, -1.3, 0]} rotation={[0.12, -1.0, 0]} scale={2.15}>
    <mesh geometry={spor.g} material={spor.m} position={[0, -0.03, 0]} raycast={() => null} renderOrder={1} />
    <group ref={gH} matrixAutoUpdate={false}><mesh geometry={G.hael} material={E.hael} raycast={() => null} /><mesh geometry={G.vala} material={E.vala} raycast={() => null} /></group>
    <group ref={gI} matrixAutoUpdate={false}><mesh geometry={G.inn} material={E.fram} raycast={() => null} /></group><group ref={gU} matrixAutoUpdate={false}><mesh geometry={G.ut} material={E.fram} raycast={() => null} /></group>
    <group ref={tI}><mesh geometry={G.tI} material={E.ta} raycast={() => null} /></group><group ref={tU}><mesh geometry={G.tU} material={E.ta} raycast={() => null} /></group><group ref={leg}><mesh geometry={G.leg} material={E.leg} raycast={() => null} /></group>
    {FO.fell > 0 && <Knippi fra={fellF} til={fellT} mid={[0, 0.03, 0]} r={0.02} fA={(v) => { v.applyMatrix4(MH) }} fB={(v) => { v.applyMatrix4(MI); v.y = Math.max(0.02, v.y) }} virkni={() => FO.tog} litur="#b9b09a" virkur="#ff7a2a" bunga={0.15} sin={0} />}
    <Perlur leid={L.nid} n={24} r={0.03} hradi={0.35} magn={magn} /><Perlur leid={L.hael} n={12} r={0.03} hradi={0.6} magn={magn} /><Perlur leid={L.fram} n={14} r={0.024} hradi={0.45} magn={magn} /><Perlur leid={L.fram2} n={12} r={0.02} hradi={0.45} magn={magn} />
    <Merki position={[0.4, 0.62, -0.5]} texti="Völubein" hlid={-120} flokkur="lina" /><Merki position={[0.45, 0.25, -0.95]} texti="Hælbein" hlid={-60} flokkur="lina" /><Merki position={[0.32, 0.58, -0.18]} texti="Bátsbein" hlid={90} flokkur="lina" breyta={simi} /><Merki position={[0.2, 0.06, -0.1]} texti="Iljarfell" hlid={-40} flokkur="lina" breyta={(e) => { e.style.opacity = FO.fell ? '1' : '0' }} /><Merki position={[0.15, 0.3, 0.45]} texti="Ristarbein" hlid={70} flokkur="lina" breyta={simi} />
  </group>
}
