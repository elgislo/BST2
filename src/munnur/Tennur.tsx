import { Suspense, useMemo, useRef, useState, type MutableRefObject, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Mal } from '../components/Mal'
import { H } from '../components/Smatt'
import { Aed, Hluti, ror, Sledi, smellur, Takkar, undirslod, type Rammi } from '../lifur/efni'
import '../lifur/lifur.css'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { HR } from '../svid/hradi'
import { Leiksvid, slembi, Strigi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { Nofn } from '../svid/Nofn'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'
import { Maelar } from '../utkirtlar/Maelar'
import { BEIN, MJO, SLIM, TONN } from './Likon'


/* ---------- Tannboginn ---------- */
type Tegund = 'f' | 'a' | 'j' | 'm'
const TEG: Record<Tegund, { n: string; h: string; x: ReactNode; p: P3; q: P3 }> = {
  f: { n: 'Framtennur', h: 'Klippa', x: <>Átta þunnar tennur með eina rót hver. Þær bíta matinn í sundur eins og skæri. <H b="Gr 1114; 459" /></>, p: [-0.5, -4.6, 9.9], q: [0.4, -6.2, 9.5] },
  a: { n: 'Augntennur', h: 'Grípa og rífa', x: <>Fjórar tennur með einum oddi. Þær eru lengstu tennurnar. <H b="Gr 1114; 459" /></>, p: [-1.9, -4.6, 9], q: [1.6, -6.1, 9] },
  j: { n: 'Framjaxlar', h: 'Merja', x: <>Átta tennur með tveimur hnúðum hver, einum við kinn og öðrum við tungu. Flestar hafa eina rót. <H b="Gr 1114; 459" /></>, p: [2.7, -4.6, 8], q: [2.4, -5.9, 7.6] },
  m: { n: 'Jaxlar', h: 'Mala', x: <>Breiðar tennur með þremur til fimm hnúðum og fleiri en einni rót. Þeir eru tólf þegar allir fjórir endajaxlarnir koma upp en það gerist ekki hjá öllum. Hér sjást þeir ekki. <H b="Gr 1114; Gu 970" /></>, p: [3, -4.3, 6.2], q: [3.1, -5.3, 5.8] },
}
const S = 1.75, M0: P3 = [0.1, 5, -7.2], LIDUR = [-1.6, 0.9], ORD = Object.keys(TEG) as Tegund[], LOTA = 1.15, STIG = 5
interface Bit { t: number; opid: number; hlid: number; stig: number }
function Boginn({ v, onVelja, tyggja, opna, hold, b }: { v: Tegund; onVelja: (t: Tegund) => void; tyggja: boolean; opna: number; hold: boolean; b: MutableRefObject<Bit> }) {
  const g = useNet('tennur'), kj = useRef<THREE.Group>(null)
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), x = b.current; let o = opna, h = 0
    if (tyggja) { x.t += dt; const u = (x.t / LOTA) % 1; o = 0.62 * Math.sin(Math.PI * Math.min(1, u / 0.78)) ** 1.3; h = u < 0.3 ? 0 : 0.24 * Math.sin(((u - 0.3) / 0.7) * Math.PI); x.stig = Math.min(STIG, Math.max(0, x.t / LOTA - 0.75) / 1.6) }
    const k = Math.min(1, dt0 * 14); x.opid += (o - x.opid) * k; x.hlid += (h - x.hlid) * k
    if (kj.current) { const a = x.opid * 0.3, c = Math.cos(a), s = Math.sin(a), [ly, lz] = LIDUR; kj.current.rotation.x = a; kj.current.position.set(x.hlid, ly - (ly * c - lz * s), lz - (ly * s + lz * c)) }
  })
  const tonn = (k: string, t: Tegund) => <Hluti key={k} geo={g[k]} gerd={TONN} valid={v === t} litur={v === t ? '#e8c878' : '#cfc5ae'} dokk={v === t ? '#c89438' : '#b0a282'} onVelja={() => onVelja(t)} />
  return <group scale={S} position={[M0[0] * S, M0[1] * S, M0[2] * S]}>
    {ORD.map((t) => tonn(`efri_${t}`, t))}<Hluti geo={g.efri_g} gerd={SLIM} birta={hold ? 1 : 0.16} />
    <group ref={kj}>{ORD.map((t) => tonn(`nedri_${t}`, t))}<Hluti geo={g.nedri_g} gerd={SLIM} birta={hold ? 1 : 0.16} /><Hluti geo={g.tunga} gerd={{ a: '#d8757a', b: '#a84850', tid: 3, hryf: 0.03, gljai: 0.6 }} birta={hold ? 1 : 0.2} />{tyggja && <Maturinn b={b} />}</group>
    {!MJO && <Nofn key={String(tyggja)} listi={ORD.map((t) => ({ id: t, p: TEG[t].p, texti: TEG[t].n, hlid: t === 'f' || t === 'a' ? -1 : 1, bent: v === t }))} onSmell={(id) => onVelja(id as Tegund)} jadar={40} />}
  </group>
}
/** Hver biti klofnar í tvennt á hverju stigi svo rúmmálið helst en yfirborðið vex. */
function Maturinn({ b }: { b: MutableRefObject<Bit> }) {
  const n = 4 * 2 ** STIG, geo = useMemo(() => { const g = new THREE.IcosahedronGeometry(1, 3), p = g.attributes.position, v = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); v.multiplyScalar(1 + 0.16 * Math.sin(v.x * 5 + 1) * Math.sin(v.y * 4.4) + 0.08 * Math.sin(v.z * 8)); p.setXYZ(i, v.x, v.y, v.z) } g.computeVertexNormals(); return g }, [])
  return <Agnir n={n} litur="#e8a84a" ljos={0.05} f={(i, _t, o) => {
    const x = b.current, h = Math.floor(i / 2 ** STIG); let px = 2.35 + (h % 2) * 0.42 - 0.2, pz = 5.4 + h * 0.52, r = 0.34
    for (let l = 0; l < STIG; l++) { const k = Math.max(0, Math.min(1, x.stig - l)), hop = Math.floor(i / 2 ** (STIG - 1 - l)), f = hop % 2 ? 1 : -1, w = slembi(Math.floor(hop / 2) + l * 61, 3) * 6.283; px += f * Math.cos(w) * r * 0.95 * k; pz += f * Math.sin(w) * r * 0.95 * k; r *= 1 - 0.206 * k }
    const kl = Math.max(0, 0.12 - x.opid) / 0.12; o.position.set(px, -4.7 + r * (0.9 - 0.5 * kl) + 0.07 * slembi(i, 5) * Math.min(1, x.stig), pz); o.rotation.set(i, i * 1.7, 0); o.scale.setScalar(r)
  }}><primitive object={geo} attach="geometry" /></Agnir>
}

/* ---------- Þversniðið ---------- */
interface Hl { id: string; n: string; l: string; x: string; b: string; g: Vefjagerd; p: P3; hl: -1 | 1 }
const HL: Hl[] = [
  { id: 'glerungur', n: 'Glerungur', l: 'Enamelum', x: 'Harðasta efni líkamans. Frumurnar sem mynda hann hverfa þegar tönnin kemur upp svo nýr glerungur verður aldrei til.', b: 'Gu 969; 460', g: { a: '#cdc9c0', b: '#aaa89e', tid: 1.4, hryf: 0.002, gljai: 1 }, p: [0.45, 0.45, 0], hl: 1 },
  { id: 'tannbein', n: 'Tannbein', l: 'Dentinum', x: 'Aðalefni tannarinnar. Það er þéttara en bein. Frumur í kvikunni næra það í gegnum örfín göng.', b: 'Gu 970', g: { a: '#ecd49a', b: '#c8a462', tid: 5, hryf: 0.004, gljai: 0.5 }, p: [-0.33, 0.12, 0], hl: -1 },
  { id: 'kvika', n: 'Tannkvika', l: 'Pulpa dentis', x: 'Mjúkur bandvefur í miðju tannarinnar með taugum, æðum og vessaæðum. Þær koma inn um lítið gat neðst á hverri rót.', b: 'Gu 970; 460', g: { a: '#d8505a', b: '#8a2430', tid: 6, hryf: 0.01, gljai: 0.7 }, p: [0, 0.08, 0], hl: 1 },
  { id: 'gomur', n: 'Tannhold', l: 'Gingiva', x: 'Slímhúð sem liggur þétt að tönninni og hylur beinið í kring.', b: 'Gr 1114', g: SLIM, p: [-0.72, 0, 0], hl: -1 },
  { id: 'sement', n: 'Steinungur', l: 'Cementum', x: 'Þunnt beinkennt lag utan á rótinni. Hann þykknar við álag og með aldri.', b: 'Gu 970', g: { a: '#c89a5a', b: '#96683a', tid: 6, hryf: 0.01, gljai: 0.3 }, p: [0.46, -0.5, 0], hl: 1 },
  { id: 'slidur', n: 'Periodontal ligament', l: 'Ligamentum periodontale', x: 'Kollagenþræðir sem ganga úr kjálkabeininu í steinunginn og halda tönninni fastri.', b: 'Gu 970; 460', g: { a: '#f0a0a0', b: '#b8545c', tid: 9, hryf: 0.02, gljai: 0.4 }, p: [-0.5, -0.7, 0], hl: -1 },
  { id: 'bein', n: 'Kjálkabein', l: 'Processus alveolaris', x: 'Rótin situr í holu í beininu. Ef tönnin er tekin eyðist beinið í kringum hana smám saman.', b: 'Gr 1114', g: BEIN, p: [0.85, -1, 0], hl: 1 },
]
const ST = 5.6, Y0 = 0.56, hnit = (x: number, y: number, z = 0.02): P3 => [x * ST, (y + Y0) * ST, z * ST]
interface Holu { hA: { value: THREE.Vector3 }; hAr: { value: THREE.Vector3 }; hB: { value: THREE.Vector3 }; hBr: { value: THREE.Vector3 } }
/** Holan er tveir sporbaugar. Skuggarinn finnur botn hennar með því að fylgja sjónlínunni inn í tönnina. */
function holuefni(gerd: Vefjagerd, u: Holu) {
  const m = vefjaefni(gerd), f = m.onBeforeCompile
  m.customProgramCacheKey = () => `hola${(gerd.blodrur ?? 0) > 0}`
  m.onBeforeCompile = (s, r) => {
    f.call(m, s, r); Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('varying vec3 vO;', 'varying vec3 vO;varying vec3 vG;').replace('vO=position;', 'vO=position;vG=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;')
    s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', 'varying vec3 vO;varying vec3 vG;uniform vec3 hA,hAr,hB,hBr;uniform mat3 normalMatrix;vec3 hN;float hI=0.;\nvoid utur(inout vec3 p,vec3 d,vec3 c,vec3 r){vec3 o=(p-c)/r,e=d/r;float k=dot(o,o);if(k<.998){float a=dot(e,e),b=dot(o,e);p+=d*(-b+sqrt(b*b-a*(k-1.)))/a;hN=-normalize((p-c)/(r*r));hI=1.;}}')
      .replace('#include <roughnessmap_fragment>', `{vec3 d=normalize(vO-vG),p=vO;float w=(vf(vO*26.)-.5)*.16;
        for(int i=0;i<3;i++){utur(p,d,hA,hAr*(1.+w));utur(p,d,hB,hBr*(1.+w));}
        float jA=(length((vO-hA)/hAr)-1.)*min(hAr.x,hAr.y),jB=(length((vO-hB)/hBr)-1.)*min(hBr.x,hBr.y),e=min(jA,jB);
        diffuseColor.rgb=mix(vec3(.36,.19,.07),diffuseColor.rgb,mix(1.,smoothstep(-.005,.055,e+w*.08),step(.012,hAr.x)));
        if(hI>.5)diffuseColor.rgb=mix(vec3(.07,.03,.015),vec3(.4,.22,.09),vf(p*22.));}
        #include <roughnessmap_fragment>`)
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(hI>.5)normal=normalize(normalMatrix*hN);')
  }
  return m
}
const TOPP: [number, number][] = [[-0.44, 0.67], [-0.3, 0.74], [-0.16, 0.66], [-0.01, 0.58], [0.15, 0.64], [0.29, 0.72], [0.43, 0.67]]
const topp = (x: number) => { for (let i = 1; i < TOPP.length; i++) if (x <= TOPP[i][0]) { const [a, b] = [TOPP[i - 1], TOPP[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]) } return TOPP[6][1] }
interface Aeti { p: number; syra: number; dagur: number; gangur: boolean }
function Tonnin({ valid, onVelja, a, tidni, fluor, daemi }: { valid: string; onVelja: (id: string) => void; a: MutableRefObject<Aeti>; tidni: number; fluor: boolean; daemi: boolean }) {
  const g = useNet('tonn'), u = useMemo<Holu>(() => ({ hA: { value: new THREE.Vector3(-0.008, 0.6, 0) }, hAr: { value: new THREE.Vector3(0.001, 0.001, 0.001) }, hB: { value: new THREE.Vector3(-0.01, 0.33, 0) }, hBr: { value: new THREE.Vector3(0.001, 0.001, 0.001) } }), [])
  const m = useMemo(() => Object.fromEntries(HL.map((x) => [x.id, ['glerungur', 'tannbein', 'kvika'].includes(x.id) ? holuefni(x.g, u) : vefjaefni(x.g)])), [u]), yfir = useRef('')
  const taug = useMemo(() => ([[-1, '#e84a4a'], [0, '#ffd84a'], [1, '#4a7ae0']] as const).map(([o, c]) => ({ c, g: [-1, 1].map((f) => ror(([[0.1 * f, -1.9], [0.28 * f, -1.55], [0.3 * f, -1.2], [0.285 * f, -0.85], [0.22 * f, -0.45], [0.11 * f, -0.12], [0.13 * f, 0.08], [0.2 * f, 0.24]] as [number, number][]).map(([x, y], i) => hnit(x + o * (i < 5 ? 0.013 : 0.026), y, 0.012)), 0.036, 90, 10)) })), [])
  useFrame((_, dt0) => {
    const dt = HR.stopp ? 0 : Math.min(dt0, 0.05), x = a.current
    if (daemi && x.gangur && x.p < 1) {
      const d0 = Math.floor(x.dagur * tidni); x.dagur += dt / 5; if (Math.floor(x.dagur * tidni) > d0) x.syra = 1
      x.syra *= Math.exp(-dt / 0.55); const vorn = fluor ? 1 / 3 : 1, hr = 0.075 * x.syra * vorn * (x.p < 0.5 ? 1 : 3.4) - (x.p < 0.12 ? 0.006 * (fluor ? 2 : 1) * (1 - x.syra) : 0); x.p = Math.max(0, Math.min(1, x.p + hr * dt))
    } else x.syra *= Math.exp(-dt / 0.55)
    const p = daemi ? x.p : 0, e = Math.min(1, p / 0.5), d = Math.max(0, (p - 0.45) / 0.55), k = p > 0.005 ? 1 : 0
    u.hAr.value.set(0.001 + k * (0.02 + 0.09 * e + 0.03 * d), 0.001 + k * (0.03 + 0.2 * e), 0.001 + k * (0.03 + 0.12 * e)); u.hBr.value.set(0.001 + 0.31 * d ** 0.8, 0.001 + 0.17 * d ** 0.8, 0.001 + 0.26 * d ** 0.8); u.hB.value.y = 0.38 - 0.06 * d
    for (const q of HL) { const w = m[q.id]; w.emissive.copy(w.color); w.emissiveIntensity += ((!daemi && valid === q.id ? 0.24 : yfir.current === q.id ? 0.14 : 0.01) + (q.id === 'kvika' && p > 0.9 ? 0.3 + 0.2 * Math.sin(performance.now() / 160) : 0) - w.emissiveIntensity) * Math.min(1, dt0 * 6) }
  })
  return <group>
    <group scale={ST} position={[0, Y0 * ST, 0]}>{HL.map((x) => <mesh key={x.id} geometry={g[x.id]} material={m[x.id]} {...smellur({ onVelja: daemi ? undefined : () => onVelja(x.id), yfir: (b) => { yfir.current = b ? x.id : '' } })} />)}</group>
    {taug.map((t) => t.g.map((geo, i) => <Aed key={t.c + i} geo={geo} litur={t.c} puls={0.5} hradi={0.5} att={t.c === '#4a7ae0' ? -1 : 1} />))}
    {daemi && <Agnir n={110} litur="#a8d86a" ljos={0.2} f={(i, t, o) => {
      const x = (slembi(i) - 0.5) * 0.6, z = -0.3 * slembi(i, 1) + 0.02, p = a.current.p; if (slembi(i, 2) > 0.25 + 0.06 * tidni + 0.2 * p) return false
      const inni = p > 0.1 && Math.abs(x) < 0.02 + 0.09 * Math.min(1, p * 2), y = inni ? 0.6 - 0.2 * Math.min(1, p * 2) * slembi(i, 3) : topp(x) - 1.4 * z * z + 0.012; const [X, Y, Z] = hnit(x, y, inni ? 0.02 - 0.05 * slembi(i, 4) : z)
      o.position.set(X, Y + 0.015 * Math.sin(t * 3 + i), Z); o.rotation.set(i, i * 2.1, i * 0.7); o.scale.setScalar(0.8 + 0.6 * slembi(i, 5) + 0.35 * a.current.syra)
    }}><capsuleGeometry args={[0.035, 0.07, 6, 12]} /></Agnir>}
    {daemi && <Agnir n={70} litur="#ff8a4a" ljos={0.6} f={(i, t, o) => { if (slembi(i, 1) > a.current.syra * 1.1) return false; const u1 = (slembi(i) + t * 0.5) % 1, x = (slembi(i, 2) - 0.5) * 0.5, [X, Y, Z] = hnit(x, topp(x) + 0.14 - 0.15 * u1, 0.05 - 0.2 * slembi(i, 3)); o.position.set(X, Y, Z); o.scale.setScalar(Math.min(1, u1 * 6, (1 - u1) * 5)) }}><sphereGeometry args={[0.035, 12, 10]} /></Agnir>}
  </group>
}
const STADA = (p: number): [string, ReactNode] => p < 0.02 ? ['Sýklarnir bíða eftir sykri', <>Sýklar lifa í skán á tönninni. Þegar þeir fá sykur mynda þeir sýru sem leysir upp kalksöltin. <H b="Gu 971" /></>]
  : p < 0.47 ? ['Glerungurinn leysist hægt upp', <>Kristallarnir í glerungnum eru stórir og þéttir. Þeir standast sýruna miklu betur en tannbeinið. <H b="Gu 971" /></>]
  : p < 0.9 ? ['Nú gengur allt miklu hraðar', <>Sýran er komin í tannbeinið. Söltin þar leysast auðveldlega upp og sýklarnir melta kollagenið sem verður eftir. Holan breiðir úr sér undir glerungnum. <H b="Gu 971" /></>]
  : ['Holan nær inn í kvikuna', <>Þar eru taugar og æðar. Glerungurinn getur ekki vaxið aftur. <H b="Gu 969, 970" /></>]
type Syn = 'bogi' | 'snid' | 'aeta'
const HORN: Record<'bogi' | 'snid', Horn> = { bogi: { fra: MJO ? [14, 5, 34] : [12, 4, 24], a: [0, MJO ? -2.6 : 0, 0] }, snid: { fra: MJO ? [2, 5, 44] : [3, 4.6, 27], a: [0, MJO ? -0.4 : 0.9, 0] } }
export default function Tennur({ ramma }: { ramma: Rammi }) {
  const [syn, setSyn] = useState<Syn>(() => undirslod(['bogi', 'snid', 'aeta'] as const, 'bogi')), [v, setV] = useState<Tegund>('f'), [opna, setOpna] = useState(0.35), [tyggja, setT] = useState(false), [hold, setHold] = useState(true), [hl, setHl] = useState('glerungur'), b = useRef<Bit>({ t: 0, opid: 0, hlid: 0, stig: 0 })
  const [tidni, setTidni] = useState(3), [fluor, setF] = useState(false), [gangur, setG] = useState(false), a = useRef<Aeti>({ p: 0, syra: 0, dagur: 0, gangur: false }), [bil, setBil] = useState(0), L = HL.find((x) => x.id === hl)!
  a.current.gangur = gangur; const p = a.current.p, S1 = STADA(p)
  const takki = <Takkar merki="Sýn" kostir={[['bogi', 'Tannboginn'], ['snid', 'Ein tönn'], ['aeta', 'Tannáta']]} gildi={syn} velja={setSyn} />
  const blad = syn === 'bogi' ? tyggja ? <>{takki}<h2>Yfirborðið stækkar við hvert bit</h2><Mal>Meltingarensím vinna bara á yfirborði matarins. Því smærri sem bitarnir eru, þeim mun hraðar gengur meltingin. <H b="Gu 763" /></Mal><Maelar merki={[['Yfirborð', '#ffc86a']]} f={() => [[1.26 ** b.current.stig / 1.26 ** STIG, `${(1.26 ** b.current.stig).toFixed(1).replace('.', ',')}-falt`]]} />
      <div className="takkar"><button type="button" className="adal" onClick={() => { setT(false) }}>Hætta að tyggja</button><button type="button" onClick={() => { b.current.t = 0; b.current.stig = 0 }}>Nýr biti</button></div>
      <Mal className="smatt">Bitinn sjálfur kveikir á viðbragðinu. Kjálkinn sígur, vöðvarnir teygjast og kippa honum upp aftur. Á jöxlunum getur krafturinn orðið yfir 65 kg. <H b="Gu 763, 969" /></Mal></>
    : <>{takki}<Mal className="smatt">Tennurnar hafa mismunandi lögun því hver gerð vinnur sitt verk. Veldu tegund og láttu hana svo tyggja. <H b="Gu 763" /></Mal><h2>{TEG[v].n}: {TEG[v].h.toLowerCase()}</h2><Mal>{TEG[v].x}</Mal><Takkar merki="Tennur" kostir={ORD.map((t) => [t, TEG[t].n])} gildi={v} velja={setV} /><Sledi n="Opna munninn" v={opna} set={setOpna} />
      <div className="takkar"><button type="button" className="adal" onClick={() => { b.current.t = 0; b.current.stig = 0; setT(true) }}>Tyggja</button><button type="button" aria-pressed={!hold} onClick={() => setHold(!hold)}>{hold ? 'Sjá ræturnar' : 'Sýna tannholdið'}</button></div>
      <Mal className="smatt">Barnatennurnar eru 20 og fullorðinstennurnar 28 til 32. <H b="Gu 970" /></Mal></>
    : syn === 'snid' ? <>{takki}<h2>{L.n}</h2><p className="latina">{L.l}</p><Mal>{L.x} <H b={L.b} /></Mal></>
    : <>{takki}<Mal className="smatt">Sýklar í tannskán breyta sykri í sýru sem leysir upp glerunginn. Stilltu hve oft er borðaður sykur og láttu tímann líða. <H b="Gu 971" /></Mal><h2>{S1[0]}</h2><Mal>{S1[1]}</Mal><Sledi n="Sykur" v={tidni} min={1} max={10} step={1} set={setTidni} gildi={`${tidni} sinnum á dag`} /><Takkar merki="Flúor" kostir={[['nei', 'Án flúors'], ['ja', 'Með flúor']]} gildi={fluor ? 'ja' : 'nei'} velja={(x) => setF(x === 'ja')} />
      <Maelar merki={[['Sýra', '#ff8a4a'], ['Dýpt holunnar', '#c89a5a']]} f={() => { const q = a.current.p, n = q < 0.02 ? 0 : q < 0.47 ? 1 : q < 0.9 ? 2 : 3; if (n !== bil) setBil(n); return [[a.current.syra], [q]] }} />
      <div className="takkar"><button type="button" className="adal" onClick={() => setG(!gangur)}>{gangur ? 'Stöðva tímann' : 'Láta tímann líða'}</button><button type="button" onClick={() => { a.current.p = 0; a.current.dagur = 0; setG(false); setBil(0) }}>Ný tönn</button></div>
      <Mal className="smatt">Það skiptir meira máli hve oft þú borðar sykur en hve mikið. Flúor gerir glerunginn torleystari og ver hann um það bil þrefalt. Hraðinn hér er ýktur. <H b="Gu 971" /></Mal></>
  return <Leiksvid {...ramma} lykill={`${syn}${v}${tyggja}${hl}${syn === 'aeta' ? bil : ''}`} blad={blad}>
    <Strigi key={syn === 'bogi' ? 'b' : 's'} horn={syn === 'bogi' ? HORN.bogi : HORN.snid} hlidrun={0.13} min={5} max={90} ljomi={0.2} lysing={syn === 'bogi' ? 'Tennur í efri og neðri gómi' : 'Jaxl skorinn í tvennt'}><Suspense fallback={null}>
      {syn === 'bogi' ? <Boginn v={v} onVelja={setV} tyggja={tyggja} opna={opna} hold={hold} b={b} /> : <><Tonnin valid={hl} onVelja={setHl} a={a} tidni={tidni} fluor={fluor} daemi={syn === 'aeta'} />
        {syn === 'snid' ? <Nofn listi={HL.filter((x) => !MJO || x.id === hl).map((x) => ({ id: x.id, p: hnit(x.p[0], x.p[1]), texti: x.n, hlid: x.hl, bent: x.id === hl }))} onSmell={setHl} jadar={40} /> : !MJO && <><Merki position={hnit(0.2, 0.7)} hlid={80} texti="Sýklar í skán" flokkur="lina" /><Merki position={hnit(-0.25, 0.05)} hlid={-90} texti="Taug og æðar" flokkur="lina" /></>}</>}
    </Suspense></Strigi>
  </Leiksvid>
}
