import { useMemo, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { VO } from '../stodkerfi/vodvar/Likami'
import { faera } from '../stodkerfi/vodvar/likan'
import { LEIDIR, type Grein } from '../stodkerfi/vodvar/leidir'
import { ID, STRENGIR, nr, type Id, type Leikur, type Strengur } from './ut-likan'

/** Hvar strengirnir eru á skjánum núna, í punktum á síðunni. Smellur á líkamann leitar hér. */
export interface Skjar { p: [number, number][]; trunk: boolean }
export const SKJAR = new Map<Id, Skjar[]>()
/** Taugin er knippi af þráðum sem vindast hver um annan. NT þræðir, NS bútar eftir endilöngu og NH hliðar á hverjum þræði. */
const NT = 6, NS = 48, NH = 5, NV = (NS + 1) * NH
const ferill = new THREE.CatmullRomCurve3([], false, 'centripetal'), P = new THREE.Vector3(), T = new THREE.Vector3(), Nn = new THREE.Vector3(), B = new THREE.Vector3(), upp = new THREE.Vector3(0.3, 0.1, 1).normalize(), V = new THREE.Vector3()
const lit = new THREE.Color()

/** Ein grein taugar, ein hlið. Hún er teiknuð tvisvar: þar sem hún sést og dauft í gegnum það sem hylur hana.
 *  Þar sem taugin endar í vöðva (endi) breiða þræðirnir úr sér og mjókka. */
function Grein1({ s, g, hl, rod, G, fyrst, endi }: { s: Strengur; g: Grein; hl: 0 | 1; rod: number; G: RefObject<Leikur>; fyrst: boolean; endi: boolean }) {
  const i = nr(s.id)
  const D = useMemo(() => {
    const geo = new THREE.BufferGeometry(), n = NV * NT, I: number[] = [], u = new Float32Array(n), thr = new Float32Array(n)
    for (let f = 0; f < NT; f++) for (let a = 0; a <= NS; a++) for (let j = 0; j < NH; j++) { const o = f * NV + a * NH; u[o + j] = a / NS; thr[o + j] = f / NT; if (a < NS) { const p = o + j, q = o + ((j + 1) % NH); I.push(p, q, p + NH, q, q + NH, p + NH) } }
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute('aU', new THREE.BufferAttribute(u, 1)); geo.setAttribute('aF', new THREE.BufferAttribute(thr, 1)); geo.setIndex(I)
    const uni = { uT: { value: 0 }, uH: { value: 0 }, uK: { value: 0 }, uS: { value: 0 }, uC: { value: new THREE.Color(s.litur) }, uD: { value: 0 } }
    const efni = (skin: boolean) => new THREE.ShaderMaterial({
      transparent: true, depthTest: !skin, depthWrite: !skin, uniforms: { ...uni, uA: { value: skin ? 0.2 : 1 } },
      vertexShader: 'attribute float aU,aF;varying float vU,vF;varying vec3 vN;varying vec3 vV;void main(){vU=aU;vF=aF;vec4 m=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
      fragmentShader: `varying float vU,vF;varying vec3 vN;varying vec3 vV;uniform float uT,uH,uK,uS,uA,uD;uniform vec3 uC;void main(){
float d=max(0.,dot(normalize(vN),vV)),dautt=uK*(uS<=0.?1.:step(uS,vU));
if(uS>0.&&uK>.5&&abs(vU-uS)<.012)discard;
float ljos=.3+.7*max(0.,dot(normalize(vN),normalize(vec3(-.35,.75,.55))));
vec3 vefur=mix(vec3(.86,.76,.56),uC,.5+.14*sin(vF*19.));
vec3 c=mix(vefur,vec3(.24,.2,.19),dautt)*ljos*(.55+.45*d)*(.82+.18*sin(vF*41.));
float bod=pow(.5+.5*sin(vU*22.-uT*9.+vF*5.),18.)*uH*(1.-dautt);
c+=uC*uH*.22*(1.-dautt)+mix(uC,vec3(1.,.95,.82),.6)*bod*1.1;
float sar=uS>0.?uK*(1.-smoothstep(.012,.04,abs(vU-uS))):0.;c=mix(c,vec3(.95,.2,.13)*(1.+.35*sin(uT*6.)),sar);
c+=uC*uD*.4*(.5+.5*sin(uT*5.));
gl_FragColor=vec4(c,uA*(1.-.4*dautt));}`,
    })
    const a = new THREE.Mesh(geo, efni(true)), b = new THREE.Mesh(geo, efni(false)); for (const m of [a, b]) { m.frustumCulled = false; m.raycast = () => {} } a.renderOrder = 6; b.renderOrder = 7
    const D = { a, b, geo, uni, pt: g.p.map(() => new THREE.Vector3()), skj: g.p.map((): [number, number] => [0, 0]), rec: null as unknown as Skjar }
    D.rec = { p: D.skj, trunk: fyrst && hl === 0 }
    return D
  }, [g, s.litur, fyrst, hl])
  useFrame((st) => {
    const L = G.current, u = D.uni, a = Math.min(1, Math.max(0, L.a[i])), kl = L.klippt[i]
    u.uT.value = st.clock.elapsedTime; u.uH.value = kl ? 0 : a; u.uK.value += ((kl ? 1 : 0) - u.uK.value) * 0.25; u.uS.value = fyrst ? L.klippStad[i] : 0
    u.uD.value += ((L.fasi === 'spil' && !L.buid && !kl && L.kall.includes(s.id) && L.nidri[i] === 0 ? 1 : 0) - u.uD.value) * 0.12
    g.p.forEach(([l, x, y, z], k) => faera(VO.F, hl, l, [x, y, z], D.pt[k])); ferill.points = D.pt
    const pos = D.geo.attributes.position.array as Float32Array, nor = D.geo.attributes.normal.array as Float32Array, mj = (g.mjo ?? 1) * (innerWidth < 760 ? 1.45 : 1.1)
    for (let k = 0; k <= NS; k++) {
      const u = k / NS, e = endi ? Math.max(0, (u - 0.72) / 0.28) : 0
      ferill.getPoint(u, P); ferill.getTangent(u, T); Nn.crossVectors(T, upp).normalize(); B.crossVectors(T, Nn)
      for (let f = 0; f < NT; f++) {
        // Þráður 0 er í miðjunni, hinir liggja í kringum hann og færast örlítið til eftir endilöngu.
        const v = (f / (NT - 1)) * Math.PI * 2 + u * 5 + 0.5 * Math.sin(u * 9 + f * 2.3), rb = f ? (0.062 + 0.012 * Math.sin(u * 13 + f * 1.7)) * mj + e * e * (0.07 + 0.03 * (f % 3)) : 0, r = (0.036 + 0.006 * a) * mj * (1 - 0.72 * e)
        const cx = Math.cos(v) * rb, cy = Math.sin(v) * rb
        for (let j = 0; j < NH; j++) { const h = (j / NH) * Math.PI * 2, c = Math.cos(h), t = Math.sin(h), o = (f * NV + k * NH + j) * 3; for (let q = 0; q < 3; q++) { const n = Nn.getComponent(q), b = B.getComponent(q), w = n * c + b * t; nor[o + q] = w; pos[o + q] = P.getComponent(q) + n * cx + b * cy + w * r } }
      }
    }
    D.geo.attributes.position.needsUpdate = true; D.geo.attributes.normal.needsUpdate = true
    // Punktar á skjánum fyrir smell á líkamann
    const cam = st.camera, rect = st.gl.domElement.getBoundingClientRect(), liste = SKJAR.get(s.id) ?? [], idx = rod
    D.a.updateWorldMatrix(true, false)
    D.pt.forEach((p, k) => { V.copy(p).applyMatrix4(D.a.matrixWorld).project(cam); D.skj[k][0] = rect.left + (V.x * 0.5 + 0.5) * rect.width; D.skj[k][1] = rect.top + (-V.y * 0.5 + 0.5) * rect.height })
    liste[idx] = D.rec; SKJAR.set(s.id, liste)
  })
  return <><primitive object={D.a} /><primitive object={D.b} /></>
}

/** Strengir taugarinnar, á þeim hliðum sem hún nær til. */
export function Strengir({ G }: { G: RefObject<Leikur> }) {
  return <>{STRENGIR.map((s) => { const gr = LEIDIR[s.id]; let n = 0; return s.hlidar.flatMap((hl) => gr.map((g, k) => <Grein1 key={`${s.id}${hl}${k}`} s={s} g={g} hl={hl} rod={n++} G={G} fyrst={k === 0} endi={!gr.some((x) => x !== g && x.p[0].join() === g.p[g.p.length - 1].join())} />)) })}</>
}
export { ID, lit }
