import { Suspense, useEffect, useMemo, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, ror, Sledi, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { Bitur, Utlina } from '../magi/Likami'
import { useNet } from '../sjukdomar/Senur'
import { Leiksvid, mjuk, Strigi } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { ahud, MJO, NAFLI, PUNKTUR, type P3 } from './form'
import { Hryggur, Kvidur, Mjadmagrind, Totan } from './Likon'

const VS = 'varying float u;void main(){u=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}'
const FS = 'varying float u;uniform vec3 c;uniform float s,t,k;void main(){float e=max(0.,1.-u),a=mix(pow(e,1.3),1.-smoothstep(.45,1.,u),k);float h=(1.-smoothstep(0.,.12,abs(u-fract(t))))*e*.5;gl_FragColor=vec4(c,min(1.,(a*.8+h)*s));\n#include <colorspace_fragment>\n}'
/** Verkjablettur sem leggst á húðina. a og b eru hálfásarnir. */
function Blettur({ x, y, a, b, litur, styrkur, takt, skarpt = 0 }: { x: number; y: number; a: number; b: number; litur: string; styrkur: number; takt: number; skarpt?: number }) {
  const L = useNet('likami'), g = useMemo(() => {
    const f = ahud(L.hud, 0.02), n = 44, r = 12, P: number[] = [], U: number[] = [], I: number[] = []
    for (let i = 0; i <= r; i++) for (let j = 0; j <= n; j++) { const h = (j / n) * Math.PI * 2, u = i / r; P.push(...f(x + Math.cos(h) * a * u, y + Math.sin(h) * b * u)); U.push(u, j / n); if (i < r && j < n) { const q = i * (n + 1) + j; I.push(q, q + n + 1, q + 1, q + 1, q + n + 1, q + n + 2) } }
    const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); o.setIndex(I); return o
  }, [L, x, y, a, b])
  const m = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(litur) }, s: { value: 0 }, t: { value: 0 }, k: { value: skarpt } }, vertexShader: VS, fragmentShader: FS }), [litur, skarpt])
  useEffect(() => () => { g.dispose(); m.dispose() }, [g, m])
  useFrame((_, dt) => { const u = m.uniforms; u.t.value += Math.min(dt, 0.05) * takt; u.s.value += (styrkur - u.s.value) * Math.min(1, dt * 5) })
  return <mesh geometry={g} material={m} renderOrder={12} raycast={() => null} />
}
const MAENA: P3[] = [[0, 2.1, -0.36], [0, 2.75, -0.45], [0, 3.5, -0.56], [0, 4.3, -0.56], [0, 5.2, -0.36], [0, 5.9, -0.26], [0, 6.6, -0.08]]
const INNYFLI: P3[] = [[-0.5, 0.25, 0.17], [-0.5, 0.5, 0.26], [-0.54, 0.85, 0.32], [-0.3, 1.35, 0.4], [-0.08, 1.9, 0.26], [-0.2, 2.25, 0.02], [-0.32, 2.6, -0.3], [-0.14, 2.75, -0.45], [0, 2.8, -0.45]]
const HUDTAUG: P3[] = [[0, 2.75, -0.45], [-0.4, 2.66, -0.62], [-0.95, 2.35, -0.5], [-1.2, 1.95, 0], [-1.08, 1.5, 0.6], [-0.62, 1.12, 0.98], [-0.2, 0.97, 1.1]]
const VEGGTAUG: P3[] = [[-0.86, 0.6, 0.86], [-1.12, 0.85, 0.6], [-1.2, 1.25, 0.15], [-0.85, 1.7, -0.3], [-0.35, 2.02, -0.45], [0, 2.1, -0.36]]
function Senan({ t }: { t: number }) {
  const h = useNet('hryggjarsula'), v = 1 - mjuk(6, 10, t), p = mjuk(6, 10, t), byrja = mjuk(0, 1, t), i = byrja * v, G = '#ffd24a', R = '#ff5a4a'
  const g = useMemo(() => ({ upp: ror(MAENA.slice(1), 0.045, 160, 14), nedst: ror(MAENA.slice(0, 2), 0.045, 40, 14), inn: ror(INNYFLI, 0.024, 160, 12), hud: ror(HUDTAUG, 0.018, 140, 10), vegg: ror(VEGGTAUG, 0.028, 120, 12) }), [])
  return <><Utlina styrkur={0.42} /><Mjadmagrind birta={0.16} /><Hryggur birta={0.24} /><Kvidur birta={0.04} ristill={0.28} />
    <Totan lega="likan" bolga={0.25 * byrja + 0.75 * mjuk(2, 14, t)} />
    <Bitur geo={h.t10} gerd={{ a: '#ffdf90', b: '#c89840', tid: 5, hryf: 0.01 }} birta={0.35 + 0.6 * i} ljos={0.35 * i} /><Bitur geo={h.l1} gerd={{ a: '#ffb0a0', b: '#c86050', tid: 5, hryf: 0.01 }} birta={0.35 + 0.6 * p} ljos={0.35 * p} />
    <Aed geo={g.upp} litur={p > 0.5 ? '#e8786a' : '#e8c060'} ljos={p > 0.5 ? R : G} puls={byrja} hradi={0.9} /><Aed geo={g.nedst} litur="#e8786a" ljos={R} puls={p} hradi={0.9} birta={0.25 + 0.75 * p} />
    <Aed geo={g.inn} litur="#e8c060" ljos={G} puls={i} hradi={0.7} birta={0.25 + 0.75 * i} /><Aed geo={g.hud} litur="#cbb890" ljos={G} puls={0} birta={0.12 + 0.45 * i} /><Aed geo={g.vegg} litur="#e8786a" ljos={R} puls={p} hradi={1.1} birta={0.12 + 0.88 * p} />
    <Blettur x={NAFLI[0]} y={NAFLI[1]} a={0.72} b={0.42} litur={G} styrkur={i * 0.95} takt={0.45} /><Blettur x={PUNKTUR[0]} y={PUNKTUR[1]} a={0.23} b={0.23} litur={R} styrkur={p} takt={0.9} skarpt={1} />
    {i > 0.4 && <><Merki position={[0.3, 1.05, 1.14]} hlid={90} texti="Verkur við naflann" flokkur="lina fremst" /><Merki position={[0.2, 2.8, -0.3]} hlid={110} texti="T10" flokkur="lina" /></>}{p > 0.6 && <><Merki position={[PUNKTUR[0], PUNKTUR[1], 0.95]} hlid={-60} texti="Sár verkur hér" flokkur="lina fremst" /><Merki position={[0.2, 1.95, -0.2]} hlid={110} texti="L1" flokkur="lina" /></>}
    {!MJO && <Merki position={[0, 4.7, -0.45]} hlid={110} texti="Mæna" flokkur="lina daufur" />}</>
}
const klst = (t: number) => { const k = Math.round(t); return k % 10 === 1 && k !== 11 ? `${k} klukkustund` : `${k} klukkustundir` }
export default function Verkurinn({ ramma }: { ramma: Rammi }) {
  const [t, setT] = useState(0), [spila, setSpila] = useState(false), f = t < 0.5 ? 0 : t < 6 ? 1 : t < 10 ? 2 : 3
  useEffect(() => { if (!spila) return; let id = 0, s = performance.now(); const g = (n: number) => { const d = Math.min(0.05, (n - s) / 1000); s = n; setT((q) => Math.min(24, q + d * 1.7)); id = requestAnimationFrame(g) }; id = requestAnimationFrame(g); return () => cancelAnimationFrame(id) }, [spila])
  useEffect(() => { if (t >= 24) setSpila(false) }, [t])
  return <Leiksvid {...ramma} lykill={`${f}`} blad={<><h2>{['Enginn verkur enn', 'Fyrst er verkurinn við naflann', 'Verkurinn færist', 'Nú er hann neðst til hægri'][f]}</h2>
    <Mal>{f === 0 ? <>Verkurinn byrjar á einum stað og endar á öðrum. Hér sérðu af hverju. Botnlanginn er að stíflast. Ýttu á Spila eða dragðu sleðann yfir einn sólarhring. <H b="Gr 322" /></> : f === 1 ? <>Boðin fara inn í mænuna við T10. Þangað koma líka boð frá húðinni við naflann. Heilinn þekkir ekki muninn og verkurinn er óljós og gengur í bylgjum. <H b="Gr 50; Gu 590" /></> : f === 2 ? <>Bólgan nær út í gegnum vegginn og snertir lífhimnuna á kviðveggnum. Þetta gerist oftast eftir 6 til 10 tíma. <H b="Gr 50, 322" /></> : <>Taugarnar í lífhimnunni segja nákvæmlega hvar ertingin er. Þess vegna er verkurinn stöðugur, sár og á einum stað. <H b="Gr 50; Gu 590" /></>}</Mal>
    <Sledi n="Tími frá upphafi" v={t / 24} set={(x) => { setSpila(false); setT(x * 24) }} gildi={klst(t)} /><div className="takkar"><button type="button" className="adal" onClick={() => { if (!spila && t >= 23.9) setT(0); setSpila(!spila) }}>{spila ? 'Stöðva' : 'Spila'}</button></div>
    <Mal className="smatt">Þetta er dæmigerða sagan en hún er oft öðruvísi. Liggi botnlanginn bak við ristilinn snertir hann kannski aldrei kviðvegginn að framan. <H b="Gr 50; Ro 601" /></Mal></>}>
    <Strigi horn={{ fra: MJO ? [-2.4, 3, 13.5] : [-2.6, 2.6, 9.6], a: [MJO ? -0.1 : 0, MJO ? 1.2 : 2.05, 0.2] }} hlidrun={0.12} min={2} max={40} lysing="Taugaboð frá botnlanga til mænu"><Suspense fallback={null}><Senan t={t} /></Suspense></Strigi>
  </Leiksvid>
}
