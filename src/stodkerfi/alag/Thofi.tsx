import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi, Slanga } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { um } from '../lidir/beinasafn'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { V, kula, pipa } from '../sameiginlegt/form'
import { skel, skurdarefni, strik } from './skurdur'

/** Hryggþófi milli L4 og L5. vokvi: vatn 0–1, stell: líkamsstaða, rifa 0–1 í trefjahringnum, gromt: hve mikið af brjósklosinu hefur eyðst. ut og thrystir eru mæld í senunni. */
export const TF = { vokvi: 1, stell: 1, rifa: 0, gromt: 0, ut: 0, thrystir: 0, p: 0 }
/** halli: hve mikið hryggurinn hallar á skjánum, boginn: beygja milli liða, p: þrýstingur í MPa. */
export const STELL = [{ n: 'Liggja', halli: -Math.PI / 2, boginn: -0.02, p: 0.1 }, { n: 'Standa', halli: 0, boginn: 0, p: 0.5 }, { n: 'Sitja', halli: 0.06, boginn: 0.07, p: 0.46 }, { n: 'Lyfta 20 kg boginn', halli: 0.95, boginn: 0.15, p: 2.3 }]
const simi = matchMedia('(max-width: 760px)').matches, C = 0.07, D = [0, -0.575, 0.835], D3 = [0, -0.28, 0.94], Xx = new THREE.Vector3(1, 0, 0), RX = 0.235, A0 = Math.asin(C / RX), BIL = 0.035
const NU = 90, NW = 22, NF = 90
/** Efri og neðri brún þófans í skurðinum eftir u, 0 aftast og 1 fremst. */
function brunir(l4: THREE.BufferGeometry, l5: THREE.BufferGeometry) {
  const lesa = (S: ReturnType<typeof strik>, z: number, s: number) => { let m = -9 * s; for (const [a, b] of S) if ((a[0] - z) * (b[0] - z) <= 0) { const y = a[1] + ((b[1] - a[1]) * (z - a[0])) / (b[0] - a[0] || 1e-6); if (s > 0 ? y > m : y < m) m = y } return m }
  const n = 24, A = strik(l4, C), B = strik(l5, C), T = Array.from({ length: n + 1 }, (_, i) => { const u = i / n; return [0.69 + 0.32 * u, lesa(A, 0.695 + 0.3 * u, -1), 0.655 + 0.315 * u, lesa(B, 0.665 + 0.295 * u, 1)] })
  for (let k = 0; k < 4; k++) for (let i = 1; i < n; i++) for (const j of [1, 3]) T[i][j] = (T[i - 1][j] + 2 * T[i][j] + T[i + 1][j]) / 4
  return (u: number) => { const x = Math.min(n - 1e-6, Math.max(0, u * n)), i = Math.floor(x), f = x - i; return T[i].map((v, k) => v + (T[i + 1][k] - v) * f) }
}
/** Grannþófarnir eru þynntir þvert á flötinn svo þeir skerist ekki inn í beinin. h er hallinn í radíönum. */
function thynna(g0: THREE.BufferGeometry, h: number, k: number) {
  const g = g0.clone(), p = g.attributes.position, ny = Math.cos(h), nz = Math.sin(h); g.computeBoundingBox(); const c = g.boundingBox!.getCenter(new THREE.Vector3())
  for (let i = 0; i < p.count; i++) { const d = ((p.getY(i) - c.y) * ny + (p.getZ(i) - c.z) * nz) * (k - 1); p.setY(i, p.getY(i) + d * ny); p.setZ(i, p.getZ(i) + d * nz) }
  return g
}
function thofaefni() {
  const m = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.34, clearcoat: 0.55, clearcoatRoughness: 0.3, envMapIntensity: 0.28, side: THREE.DoubleSide })
  const u = { tV: { value: 1 }, tP: { value: 0 }, tR: { value: 0 }, tT: { value: 0 } }; m.userData.u = u; m.customProgramCacheKey = () => 'thofi'
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 tU;varying vec3 vTu;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvTu=tU;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vTu;uniform float tV,tP,tR,tT;float tG;')
      .replace('#include <color_fragment>', `#include <color_fragment>
{float a=vTu.x*2.-1.,h=vTu.y*2.-1.;vec3 c;tG=0.;
float rho=(a+.1)*(a>-.1?1.:1.22)*(1.-.16*(1.-h*h));float ra=abs(rho);float q=fract((ra-.36)*11.);float bn=smoothstep(.0,.12,q)*smoothstep(1.,.8,q);
float skra=sin((vTu.x*150.+h*(mod(floor((ra-.36)*11.),2.)>.5?16.:-16.)));vec3 hr=mix(vec3(.20,.12,.07),mix(vec3(.50,.36,.22),vec3(.60,.46,.30),.5+.5*skra),bn);
float kj=length(vec2(ra/.40,h/.86));float gel=smoothstep(1.04,.93,kj);float th=sin(a*34.+sin(h*5.+a*9.)*2.)*sin(h*9.+a*21.);
vec3 kjl=mix(vec3(.34,.24,.13),vec3(.10,.30,.40),tV)*(1.+.12*th);kjl=mix(kjl,vec3(.42,.09,.02),tP*.95);
c=mix(hr,kjl,gel);tG=gel*tP;
float brj=smoothstep(.86,.93,abs(h));c=mix(c,vec3(.30,.46,.50),brj*.85);
float ha=-.05+.16*sin(a*13.)*smoothstep(-1.,-.6,a);float br=.17*tR*smoothstep(-.36-.72*tR,-.36-.72*tR+.16,a)*step(a,-.3);float rf=smoothstep(br,br*.55,abs(h-ha))*step(.001,br);
c=mix(c,kjl*mix(.45,1.,smoothstep(.35,.6,tR)),rf);tG=max(tG,rf*tP*tR);
if(vTu.z>.5){float r2=fract(vTu.y*4.);c=mix(vec3(.36,.25,.15),vec3(.5,.37,.23),.5+.5*sin(vTu.x*160.+vTu.y*22.));tG=0.;}
diffuseColor.rgb=c;}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(1.,.32,.08)*tG*(.42+.1*sin(tT*5.));')
  }
  return m
}
export function Thofi({ ham }: { ham: 'dagur' | 'stada' | 'los' }) {
  const { nodes: H } = useLikanskra('./models/stod-hryggur.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => {
    const L = ['l3', 'l4', 'l5', 'spjald'].map((n) => ({ n, g: H[n].geometry, s: skel(H[n].geometry, C) })), T = ([['d_l3', 0.139, 0.7], ['d_l5', 0.5, 0.62]] as const).map(([n, h, k]) => { const g = thynna(H[n].geometry, h, k); return { n, g, s: skel(g, C, 0.004) } })
    const g = new THREE.BufferGeometry(), N = (NU + 1) * (NW + 1) + (NF + 1) * (NW + 1), U = new Float32Array(N * 3), ix: number[] = []; let q = 0
    for (let i = 0; i <= NU; i++) for (let j = 0; j <= NW; j++) { U[q++] = 0.5 + 0.5 * Math.cos(A0) * ((i / NU) * 2 - 1); U[q++] = j / NW; U[q++] = 0 }
    for (let i = 0; i <= NF; i++) for (let j = 0; j <= NW; j++) { U[q++] = A0 - ((Math.PI + 2 * A0) * i) / NF; U[q++] = j / NW; U[q++] = 1 }
    for (const [o, n] of [[0, NU], [(NU + 1) * (NW + 1), NF]]) for (let i = 0; i < n; i++) for (let j = 0; j < NW; j++) { const a = o + i * (NW + 1) + j, b = a + NW + 1; ix.push(a, b, a + 1, a + 1, b, b + 1) }
    const U2 = U.slice(); for (let i = (NU + 1) * (NW + 1); i < N; i++) U2[i * 3] = 0.5 + 0.5 * Math.cos(U[i * 3])
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(N * 3), 3)); g.setAttribute('tU', new THREE.BufferAttribute(U2, 3)); g.setIndex(ix)
    const blod = kula([0, 0, 0], 1, 40, 28), p = blod.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.09 * Math.sin(x * 3 + y * 2) * Math.sin(y * 3 + z * 3); p.setXYZ(i, x * k, y * k, z * k) } blod.computeVertexNormals()
    // Taugarætur í mænugöngunum. Ræturnar liggja lausar í vökva neðan við mænuna.
    const M: [number, number][] = [[0.15, 0.725], [-0.1, 0.7], [-0.35, 0.68], [-0.55, 0.635], [-0.75, 0.575], [-0.95, 0.53]], raetur = Array.from({ length: 11 }, (_, i) => pipa(M.map(([y, z], k) => V(-0.055 + 0.105 * slembi(i, 1) + 0.008 * Math.sin(k * 2 + i), y, z + (slembi(i, 2) - 0.5) * 0.05 + 0.005 * Math.sin(k * 3 + i * 2))), 0.0075, 50, 7))
    return { L, T, g, U, blod, raetur, br: brunir(H.l4.geometry, H.l5.geometry) }
  }, [H])
  const E = useMemo(() => ({ bein: skurdarefni(C), skel: efni('#bda57c', { emissiveIntensity: 0.03 }), d3: skurdarefni(C, '#7d6a4c', 40, 0.004, [0.94, 0]), d5: skurdarefni(C, '#7d6a4c', 40, 0.004, [0.73, 0]), dskel: efni('#5a7f86', { emissiveIntensity: 0.03 }), thof: thofaefni(), blod: efni('#1f6172', { roughness: 0.25, emissive: '#ff5a20', emissiveIntensity: 0 }), rot: efni('#c9a544', { emissiveIntensity: 0.05 }), taug: efni('#d8b04a', { emissive: '#ff2a18', emissiveIntensity: 0 }), vatn: efni('#4fb4ff', { emissiveIntensity: 0.75, roughness: 0.15 }), bod: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ff5a30').multiplyScalar(1.6) }), or: new THREE.MeshBasicMaterial({ color: new THREE.Color('#ffb14a').multiplyScalar(1.15) }) }), [])
  const geoK = useMemo(() => new THREE.SphereGeometry(1, 12, 9), []), taug = useMemo(() => new Slanga(46, 9), [])
  const allt = useRef<THREE.Group>(null), l4 = useRef<THREE.Group>(null), l3 = useRef<THREE.Group>(null), bl = useRef<THREE.Mesh>(null), or = useRef<THREE.Group>(null), s = useRef({ v: 1, b: 0, h: 0, p: 0.5, r: 0, g: 0, t: 0, d: 0, ut: 0 }), q = useMemo(() => new THREE.Quaternion(), []), w = useMemo(() => ({ a: new THREE.Vector3(), b: new THREE.Vector3() }), []), rot = useRef(-Math.PI / 2 + 0.3)
  /** Punktur í þófanum: u aftast–fremst, h neðst–efst, x til hliðar. */
  const punkt = (u: number, h: number, x: number, o: THREE.Vector3, ut = 0) => {
    const [zt, yt, zb, yb] = G.br(u), c = s.current; w.a.set(x, yt + 0.004, zt).applyMatrix4(l4.current!.matrix); w.b.set(x, yb - 0.004, zb); o.lerpVectors(w.b, w.a, h)
    const B = (0.012 + 0.034 * c.d) * 4 * h * (1 - h) * ut, e = u * 2 - 1; o.z += B * e; o.x += (B * x) / RX; return o
  }
  const o = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), c = s.current, k = 1 - Math.exp(-dt * 4), S = STELL[ham === 'stada' ? TF.stell : 1]; c.t += dt
    c.v += ((ham === 'dagur' ? TF.vokvi : 1) - c.v) * k * 1.5; c.h += (S.halli - c.h) * k * 0.7; c.b += (S.boginn - c.b) * k; c.p += (S.p - c.p) * k; c.r += ((ham === 'los' ? TF.rifa : 0) - c.r) * k; c.g += (TF.gromt - c.g) * k; TF.p = c.p
    const ut = mjuk(0.55, 1, c.r) * (1 - 0.88 * c.g); c.ut = TF.ut = ut
    // Þófinn lækkar þegar vatnið fer og þegar þrýst er á hann.
    const lag = Math.min(1, 0.75 * (1 - c.v) + 0.22 * Math.max(0, c.p - 0.5) + 0.12 * c.r); c.d = lag
    um(l4.current!, D, q.setFromAxisAngle(Xx, c.b)); l4.current!.position.y += BIL - 0.06 * lag; l4.current!.position.z += 0.02 * lag; l4.current!.updateMatrix(); um(l3.current!, D3, q.setFromAxisAngle(Xx, c.b * 0.8))
    const P = G.g.attributes.position, n0 = (NU + 1) * (NW + 1)
    for (let i = 0; i < P.count; i++) { const a = G.U[i * 3], h = G.U[i * 3 + 1]; if (i < n0) { const e = Math.abs(a * 2 - 1); punkt(a, h, C, o, e * e * e * e) } else punkt(0.5 + 0.5 * Math.cos(a), h, RX * Math.sin(a), o, 1); P.setXYZ(i, o.x, o.y, o.z) }
    P.needsUpdate = true; G.g.computeVertexNormals(); const u = E.thof.userData.u; u.tV.value = c.v; u.tP.value = Math.min(1, Math.max(0, (c.p - 0.6) / 1.7)) ; u.tR.value = c.r; u.tT.value = c.t
    punkt(0.03, 0.48, C - 0.012, o, 1); const m = bl.current!; m.visible = ut > 0.01; m.position.set(o.x, o.y - 0.028 * ut, o.z - 0.022 * ut); m.scale.set(0.055 * ut, 0.075 * ut, 0.045 * ut); E.blod.emissiveIntensity = 0.03 * ut
    // Taugarótin liggur rétt aftan við þófann og ýtist aftur undan brjósklosinu.
    const T = mjuk(0.25, 0.8, ut); TF.thrystir = T; const pt = taug.p; for (let i = 0; i < 46; i++) { const v = i / 45, y = 0.16 - 1.02 * v, z = 0.7 - 0.02 * v - 0.105 * v * v, f = Math.exp(-(((y + 0.55) / 0.085) ** 2)), nid = mjuk(0.78, 1, v); pt[i * 3] = 0.03 + 0.045 * mjuk(0.2, 0.6, v) + 0.12 * nid + 0.018 * f * ut; pt[i * 3 + 1] = y; pt[i * 3 + 2] = z - 0.052 * f * ut + 0.05 * nid }
    taug.uppfaera((v) => 0.0125 * (1 - 0.4 * T * Math.exp(-(((v - 0.696) / 0.06) ** 2)))); E.taug.emissiveIntensity = 0.75 * T * (0.7 + 0.3 * Math.sin(c.t * 6))
    const A = allt.current!; A.rotation.z = c.h; A.position.set((simi ? 0.95 : 0.9) - (simi ? 0.3 : 0.65) * Math.sin(c.h), (simi ? -0.45 : 0.05) + (ham === 'stada' ? 0.35 * Math.abs(Math.sin(c.h)) : 0), 0); A.scale.setScalar((simi ? (ham === 'stada' ? 3.1 : ham === 'los' ? 4.3 : 3.8) : ham === 'stada' ? 3.7 : ham === 'los' ? 5.6 : 4.8))
    or.current!.visible = ham === 'stada'; const f = c.p / 2.3; or.current!.scale.set(0.5 + 0.7 * f, 0.18 + 0.95 * f, 0.5 + 0.7 * f); or.current!.position.y = 0.12 + 0.02 * Math.sin(c.t * 5) * f
  })
  const Bein = ({ L }: { L: { n: string; g: THREE.BufferGeometry; s: THREE.BufferGeometry } }) => <><mesh geometry={L.g} material={L.n === 'd_l3' ? E.d3 : L.n === 'd_l5' ? E.d5 : E.bein} raycast={() => null} /><mesh geometry={L.s} material={L.n[0] === 'd' ? E.dskel : E.skel} raycast={() => null} /></>
  return <group ref={allt}><group rotation={[0.06, 0, 0]}><group rotation={[0, rot.current, 0]}><group position={[-C, 0.56, -0.78]}>
    {Bein({ L: G.L[2] })}{Bein({ L: G.L[3] })}{Bein({ L: G.T[1] })}
    <group ref={l4}>{Bein({ L: G.L[1] })}{Bein({ L: G.T[0] })}<group ref={l3}>{Bein({ L: G.L[0] })}
      <group ref={or} position={[0, 0.17, 0.95]}><mesh material={E.or} position={[0, 0.2, 0]} raycast={() => null}><cylinderGeometry args={[0.02, 0.02, 0.24, 12]} /></mesh><mesh material={E.or} position={[0, 0.045, 0]} rotation={[Math.PI, 0, 0]} raycast={() => null}><coneGeometry args={[0.05, 0.09, 18]} /></mesh></group></group></group>
    <mesh geometry={G.g} material={E.thof} frustumCulled={false} raycast={() => null} /><mesh ref={bl} geometry={G.blod} material={E.blod} raycast={() => null} />
    {G.raetur.map((g, i) => <mesh key={i} geometry={g} material={E.rot} raycast={() => null} />)}<mesh geometry={taug.geo} material={E.taug} frustumCulled={false} raycast={() => null} />
    {ham === 'dagur' && <Eintok n={110} geo={geoK} efni={E.vatn} f={(i, q2, t) => {
      // Vatnið fer út um endaplöturnar og jaðarinn yfir daginn og sogast inn aftur á nóttunni.
      const c = s.current, e = mjuk(slembi(i, 3) * 0.75, slembi(i, 3) * 0.75 + 0.25, 1 - c.v), u0 = 0.14 + 0.72 * slembi(i, 1), h0 = 0.16 + 0.68 * slembi(i, 2), upp = slembi(i, 4) > 0.5, hl = slembi(i, 5) > 0.72
      punkt(u0 + (hl ? e * (slembi(i, 6) > 0.6 ? 1.02 - u0 : -0.04 - u0) : 0.004 * Math.sin(t * 2 + i)), hl ? h0 : h0 + e * (upp ? 1.75 - h0 : -0.75 - h0), C + 0.008, q2.position); q2.scale.setScalar(0.0065 * (1 - 0.55 * e))
    }} />}
    {ham === 'los' && <Eintok n={5} geo={geoK} efni={E.bod} f={(i, q2, t) => { const T = TF.thrystir; if (T < 0.15) return false; const v = 0.7 + 0.3 * ((t * 0.55 + i / 5) % 1), j = Math.min(44, Math.floor(v * 45)), P = taug.p; q2.position.set(P[j * 3], P[j * 3 + 1], P[j * 3 + 2]); q2.scale.setScalar(0.0135 * T) }} />}
    <Merki position={[C, -0.4, 0.95]} texti="L4" flokkur="lina" hlid={-60} /><Merki position={[C, -0.8, 0.86]} texti="L5" flokkur="lina" hlid={-60} />
    {ham === 'los' ? <Merki position={[0.075, -0.33, 0.66]} texti="Taugarót" flokkur="lina" hlid={90} /> : <Merki position={[0.05, -0.2, 0.69]} texti="Taugarætur" flokkur="lina" hlid={90} />}
    <Merki position={[C, -0.6, 0.83]} texti="Hlaupkjarni" flokkur="lina" hlid={simi ? 0 : 180} breyta={(e) => { e.style.opacity = innerWidth > 760 && TF.ut < 0.1 ? '1' : '0' }} /><Merki position={[C, -0.64, 0.965]} texti="Trefjahringur" flokkur="lina" hlid={-90} />
    {ham === 'los' && <Merki position={[0.09, -0.6, 0.625]} texti="Brjósklos" flokkur="lina" hlid={110} breyta={(e) => { e.style.opacity = TF.ut > 0.2 ? '1' : '0' }} />}
  </group></group></group></group>
}
