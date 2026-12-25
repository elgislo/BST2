/** Gegnsær heili með brotum einnar minningar og drekanum sem tengir þau. Sama hnitakerfi og í Heilamynd.tsx.
 * MIN geymir hvað er í gangi og er lesið í hverjum ramma. HUGUR er talnaröðin sem haldið er í huga. */
import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { useNet, type P3 } from '../sjukdomar/Senur'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk } from '../svid/Leiksvid'
import { vefjaefni } from '../svid/vefur'
import { Braut } from './Heilamynd'

export type Brot = 'sjon' | 'heyrn' | 'lykt' | 'snerting' | 'gledi'
/** Staður, litur, netið sem lýsir og stærð blettsins. */
export const BROT: Record<Brot, { p: P3; l: string; net: string; r: number }> = {
  sjon: { p: [0.2, 6.95, -0.86], l: '#7fc4ff', net: 'hnakkablad', r: 0.24 },
  heyrn: { p: [0.58, 7.03, -0.2], l: '#7fe0b0', net: 'gagnaugablad', r: 0.19 },
  lykt: { p: [0.22, 6.9, 0.38], l: '#ffd24a', net: 'ennisblad', r: 0.17 },
  snerting: { p: [0.5, 7.52, -0.26], l: '#ff9a6b', net: 'skynborkur', r: 0.2 },
  gledi: { p: [0.25, 6.89, 0.1], l: '#ff7ab8', net: 'mandla', r: 0.2 },
}
export const BROTIN = Object.keys(BROT) as Brot[]
export const DREKI: P3 = [0.27, 6.87, -0.13]
const DREKALITUR = '#c9a0ff', LOBAR = ['ennisblad', 'hreyfiborkur', 'skynborkur', 'hvirfilblad', 'gagnaugablad', 'hnakkablad', 'litliheili'], STOFN = ['midheili', 'bru', 'maenukylfa']

/** Það sem er að gerast: t er tíminn frá því að ýtt var, dr og bo er styrkur drekans og barkarins. */
export const MIN = { teg: '' as '' | 'upplifa' | 'kalla', k: 'lykt' as Brot, t: 99, dr: 0, bo: 0, til: false }
export const LENGD = { upplifa: 4.6, kalla: 6 }
/** Hve sterkt hvert brot lýsir núna. */
function birta(b: Brot) {
  const { teg, t, k, dr, bo } = MIN, dvin = 1 - mjuk(LENGD[teg || 'kalla'] - 1.1, LENGD[teg || 'kalla'], t)
  if (!teg) return 0
  if (teg === 'upplifa') return mjuk(0.05, 0.5, t) * dvin
  if (b === k) return mjuk(0, 0.4, t) * dvin
  return mjuk(1.7, 2.6, t) * dvin * (1 - (1 - dr) * (1 - bo))
}
const drekabirta = () => { const { teg, t, dr } = MIN; return !teg ? 0 : teg === 'upplifa' ? mjuk(0.8, 1.8, t) * (1 - mjuk(3.6, 4.6, t)) : dr * mjuk(0.7, 1.2, t) * (1 - mjuk(4.6, 6, t)) }

/** Mjúkur bjartur blettur á yfirborði nets. */
function Blettur({ geo, p, r, litur, v }: { geo: THREE.BufferGeometry; p: P3; r: number; litur: string; v: () => number }) {
  const m = useMemo(() => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { c: { value: new THREE.Color(litur) }, p: { value: new THREE.Vector3(...p) }, r: { value: r }, v: { value: 0 } },
    vertexShader: 'varying vec3 o,n,w;void main(){o=position;vec4 q=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);w=normalize(-q.xyz);gl_Position=projectionMatrix*q;}',
    fragmentShader: 'uniform vec3 c,p;uniform float r,v;varying vec3 o,n,w;void main(){float d=length(o-p)/r,a=exp(-d*d*1.6),l=.45+.55*abs(dot(normalize(n),normalize(w)));gl_FragColor=vec4(c*l*(.8+v*1.5),a*(.34+.66*v));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}' }), [geo, litur, r])
  useFrame((_, dt) => { m.uniforms.v.value += (v() - m.uniforms.v.value) * Math.min(1, dt * 9) })
  return <mesh geometry={geo} material={m} raycast={() => null} renderOrder={4} />
}
const GLERIN = () => ({ gler: glerefni('#ffb0a4', 0.1), stofn: glerefni('#ffd9b0', 0.22) })
function Skel() {
  const g = useNet('heili'), e = useMemo(GLERIN, [])
  return <>{LOBAR.map((n) => <mesh key={n} geometry={g[n]} material={e.gler} raycast={() => null} renderOrder={6} />)}{STOFN.map((n) => <mesh key={n} geometry={g[n]} material={e.stofn} raycast={() => null} renderOrder={5} />)}</>
}
const bogi = (a: P3, b: P3, ut: number): P3[] => { const m = [0, 1, 2].map((i) => (a[i] + b[i]) / 2) as P3, d = new THREE.Vector3(m[0], m[1] - 7.05, m[2]).normalize().multiplyScalar(ut); return [a, [m[0] + d.x, m[1] + d.y, m[2] + d.z], b] }
const HRINGUR: [Brot, Brot][] = [['lykt', 'snerting'], ['snerting', 'heyrn'], ['heyrn', 'sjon'], ['snerting', 'sjon'], ['lykt', 'heyrn']]

/** dreki false: drekinn er fjarlægður úr myndinni. */
export function Minnisheili({ dreki, onSmell, children }: { dreki: boolean; onSmell: (b: Brot) => void; children?: ReactNode }) {
  const g = useNet('heili'), efni = useMemo(() => { const m = vefjaefni({ a: DREKALITUR, b: '#6a4a9a', tid: 9, hryf: 0.006, gljai: 0.6, brun: 0.4 }); m.transparent = true; m.emissive.set(DREKALITUR); return m }, []), k = useRef(1)
  const L = useMemo(() => ({ inn: BROTIN.map((b) => bogi(BROT[b].p, DREKI, b === 'gledi' ? 0.03 : 0.09)), ut: BROTIN.map((b) => bogi(DREKI, BROT[b].p, b === 'gledi' ? -0.03 : -0.02)), hr: HRINGUR.map(([a, b]) => bogi(BROT[a].p, BROT[b].p, 0.22)) }), [])
  useFrame((_, dt) => {
    const d = Math.min(dt, 0.05); MIN.t += d; if (MIN.teg && MIN.t > LENGD[MIN.teg]) MIN.teg = ''
    k.current += ((dreki ? 1 : 0) - k.current) * Math.min(1, d * 4); efni.opacity = 0.05 + 0.95 * k.current; efni.depthWrite = k.current > 0.5; efni.emissiveIntensity += ((dreki ? 0.06 + 0.75 * drekabirta() : 0) - efni.emissiveIntensity) * Math.min(1, d * 8)
  })
  return <group>
    <Skel />
    <mesh geometry={g.dreki} material={efni} raycast={() => null} renderOrder={2} />
    {BROTIN.map((b, i) => { const q = BROT[b], bein = () => { const { teg, t } = MIN; if (!teg) return 0; return teg === 'upplifa' ? mjuk(0.3, 0.7, t) * (1 - mjuk(2.6, 3.4, t)) : b === MIN.k ? MIN.dr * mjuk(0.2, 0.5, t) * (1 - mjuk(1.3, 1.9, t)) : 0 }
      return <group key={b}><Blettur geo={g[q.net]} p={q.p} r={q.r} litur={q.l} v={() => birta(b)} />
        <Braut p={L.inn[i]} litur={q.l} magn={() => bein() * (dreki ? 1 : 0.25)} n={9} hradi={0.6} r={0.007} />
        <Braut p={L.ut[i]} litur={q.l} magn={() => { const { teg, t } = MIN; return teg === 'kalla' && b !== MIN.k ? MIN.dr * mjuk(1.1, 1.5, t) * (1 - mjuk(3.6, 4.6, t)) : 0 }} n={9} hradi={0.6} r={0.004} />
        <mesh position={q.p} onClick={(e) => { e.stopPropagation(); onSmell(b) }} onPointerOver={() => { document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }}><sphereGeometry args={[b === 'gledi' ? 0.09 : 0.13, 12, 10]} /><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh></group> })}
    {HRINGUR.map(([a, b], i) => <Hringbraut key={a + b} p={L.hr[i]} />)}
    {children}
  </group>
}
/** Bein tengsl innan barkarins. Þau þykkna með aldri minningarinnar. */
function Hringbraut({ p }: { p: P3[] }) {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#fff0d8', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }), []), g = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p.map((x) => new THREE.Vector3(...x)), false, 'centripetal'), 50, 0.007, 8), [p])
  useFrame((_, dt) => { const { teg, t, bo } = MIN; m.opacity += (bo * (0.42 + (teg === 'kalla' ? 0.5 * mjuk(0.6, 1.4, t) * (1 - mjuk(4.6, 6, t)) : 0)) - m.opacity) * Math.min(1, dt * 5) })
  return <mesh geometry={g} material={m} raycast={() => null} renderOrder={5} />
}

/* ---------- Í huganum ---------- */
export const HUGUR = { n: 0, fallid: false }
const LYKKJA: P3[] = [[0.36, 7.42, 0.46], [0.5, 7.5, 0.12], [0.56, 7.44, -0.25], [0.5, 7.32, -0.6], [0.56, 7.16, -0.36], [0.55, 7.14, 0.02], [0.47, 7.24, 0.36]]
export function Hugurinn({ children }: { children?: ReactNode }) {
  const g = useNet('heili'), c = useMemo(() => new THREE.CatmullRomCurve3(LYKKJA.map((p) => new THREE.Vector3(...p)), true, 'centripetal'), []), rofi = useMemo(() => new THREE.TubeGeometry(c, 120, 0.006, 8, true), [c]), st = useRef(new Float32Array(12)), fall = useRef(0), u = useRef(0), litir = useMemo(() => Array.from({ length: 12 }, (_, i) => new THREE.Color().setHSL(0.09 + i * 0.075, 0.8, 0.66)), [])
  useFrame((_, dt) => { const d = Math.min(dt, 0.05); u.current += d * 0.11; fall.current = HUGUR.fallid ? Math.min(1, fall.current + d * 0.6) : 0 })
  const virkt = () => Math.min(1, HUGUR.n / 5) * (1 - fall.current)
  return <group><Skel />
    <Blettur geo={g.ennisblad} p={LYKKJA[0]} r={0.3} litur="#ff9a6b" v={virkt} /><Blettur geo={g.hvirfilblad} p={LYKKJA[3]} r={0.26} litur="#ff9a6b" v={() => virkt() * 0.7} />
    <mesh geometry={rofi} raycast={() => null} renderOrder={5}><meshBasicMaterial color="#ffd8b0" transparent opacity={0.35} depthWrite={false} /></mesh>
    <Agnir n={12} litur="#fff" ljos={0} lita={(i, l) => { l.copy(litir[i]) }} f={(i, _t, o, dt) => { const s = st.current; s[i] += ((i < HUGUR.n ? 1 : 0) - s[i]) * Math.min(1, dt * 5); if (s[i] < 0.02) return false; c.getPointAt((u.current + i / Math.max(8, HUGUR.n)) % 1, o.position); const f = i > 2 ? fall.current : 0; o.position.y -= f * f * 0.9; o.scale.setScalar(s[i] * (1 - f)) }}><sphereGeometry args={[0.042, 24, 18]} /></Agnir>
    {children}</group>
}
