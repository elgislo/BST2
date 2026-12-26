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
const NS = 56, NH = 7
const ferill = new THREE.CatmullRomCurve3([], false, 'centripetal'), P = new THREE.Vector3(), T = new THREE.Vector3(), Nn = new THREE.Vector3(), B = new THREE.Vector3(), upp = new THREE.Vector3(0.3, 0.1, 1).normalize(), V = new THREE.Vector3()
const lit = new THREE.Color()

/** Ein grein taugar, ein hlið. Strengurinn er teiknaður tvisvar: þar sem hann sést og dauft í gegnum það sem hylur hann. */
function Grein1({ s, g, hl, rod, G, fyrst }: { s: Strengur; g: Grein; hl: 0 | 1; rod: number; G: RefObject<Leikur>; fyrst: boolean }) {
  const i = nr(s.id)
  const D = useMemo(() => {
    const geo = new THREE.BufferGeometry(), n = (NS + 1) * NH, I: number[] = [], u = new Float32Array(n)
    for (let a = 0; a <= NS; a++) for (let j = 0; j < NH; j++) { u[a * NH + j] = a / NS; if (a < NS) { const p = a * NH + j, q = a * NH + ((j + 1) % NH); I.push(p, q, p + NH, q, q + NH, p + NH) } }
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); geo.setAttribute('aU', new THREE.BufferAttribute(u, 1)); geo.setIndex(I)
    const uni = { uT: { value: 0 }, uH: { value: 0 }, uK: { value: 0 }, uS: { value: 0 }, uC: { value: new THREE.Color(s.litur) }, uD: { value: 0 } }
    const efni = (skin: boolean) => new THREE.ShaderMaterial({
      transparent: true, depthTest: !skin, depthWrite: false, uniforms: { ...uni, uA: { value: skin ? 0.5 : 1 } },
      vertexShader: 'attribute float aU;varying float vU;varying vec3 vN;varying vec3 vV;void main(){vU=aU;vec4 m=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',
      fragmentShader: `varying float vU;varying vec3 vN;varying vec3 vV;uniform float uT,uH,uK,uS,uA,uD;uniform vec3 uC;void main(){
float d=max(0.,dot(normalize(vN),vV)),dautt=uK*(uS<=0.?1.:step(uS,vU));
if(uS>0.&&uK>.5&&abs(vU-uS)<.012)discard;
float bod=pow(.5+.5*sin(vU*30.-uT*10.),12.)*uH*(1.-dautt);
vec3 grunn=mix(uC*.85,uC*1.5,uH);vec3 c=mix(grunn,vec3(.25,.22,.22),dautt)*(.4+.6*d)*(1.+.9*uH)+vec3(1.,.95,.8)*bod*1.8;
float sar=uS>0.?uK*(1.-smoothstep(.012,.05,abs(vU-uS))):0.;c=mix(c,vec3(1.,.22,.14)*(1.2+.5*sin(uT*6.)),sar);
c+=uC*uD*.5*(.5+.5*sin(uT*5.+vU*6.));
gl_FragColor=vec4(c,uA*(1.-.5*dautt)*(.78+.22*uH));}`,
    })
    const a = new THREE.Mesh(geo, efni(true)), b = new THREE.Mesh(geo, efni(false)); for (const m of [a, b]) { m.frustumCulled = false; m.raycast = () => {} } a.renderOrder = 6; b.renderOrder = 7
    const D = { a, b, geo, uni, pt: g.p.map(() => new THREE.Vector3()), skj: g.p.map((): [number, number] => [0, 0]), rec: null as unknown as Skjar }
    D.rec = { p: D.skj, trunk: fyrst && hl === 0 }
    return D
  }, [g, s.litur, fyrst, hl])
  useFrame((st) => {
    const L = G.current, u = D.uni, a = Math.min(1, Math.max(0, L.a[i])), kl = L.klippt[i]
    u.uT.value = st.clock.elapsedTime; u.uH.value = kl ? 0 : a; u.uK.value += ((kl ? 1 : 0) - u.uK.value) * 0.25; u.uS.value = fyrst ? L.klippStad[i] : 0
    u.uD.value += ((L.fasi === 'spil' && L.tafir <= 0 && !kl && L.kall.includes(s.id) && L.nidri[i] === 0 ? 1 : 0) - u.uD.value) * 0.12
    g.p.forEach(([l, x, y, z], k) => faera(VO.F, hl, l, [x, y, z], D.pt[k])); ferill.points = D.pt
    const pos = D.geo.attributes.position.array as Float32Array, nor = D.geo.attributes.normal.array as Float32Array, r = (0.16 + 0.05 * a) * (g.mjo ?? 1)
    for (let k = 0; k <= NS; k++) {
      ferill.getPoint(k / NS, P); ferill.getTangent(k / NS, T); Nn.crossVectors(T, upp).normalize(); B.crossVectors(T, Nn)
      for (let j = 0; j < NH; j++) { const v = (j / NH) * Math.PI * 2, c = Math.cos(v), e = Math.sin(v), o = (k * NH + j) * 3; for (let q = 0; q < 3; q++) { const w = Nn.getComponent(q) * c + B.getComponent(q) * e; nor[o + q] = w; pos[o + q] = P.getComponent(q) + w * r } }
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
  return <>{STRENGIR.map((s) => { const gr = LEIDIR[s.id]; let n = 0; return s.hlidar.flatMap((hl) => gr.map((g, k) => <Grein1 key={`${s.id}${hl}${k}`} s={s} g={g} hl={hl} rod={n++} G={G} fyrst={k === 0} />)) })}</>
}
export { ID, lit }
