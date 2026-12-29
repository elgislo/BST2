import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Blodrur, lerp, type P2 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Skel } from '../../lyfin/vefir/sameiginlegt/taugaendi'
import { Andlitid, svipur } from '../../maena/Andlitid'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useVef } from '../../sjukdomar/Senur'
import type { Senueigindi } from '../gerd'
import { Barn } from './sameiginlegt/Barn'
import { ekki, stada, Svid, toppur, useSima } from './sameiginlegt/Heilanet'

/** da: dópamín sem losnar, bl: hlutfall viðtaka sem lyfið lokar, ny: nýir viðtakar, blada: fylling í blöðrum. dys, par, oro og sid: hve mikið sést af hverri röskun. */
const STIG = [
  { da: 0.6, bl: 0, ny: 0, blada: 1, dys: 0, par: 0, oro: 0, sid: 0, m: 'Mjúk hreyfing', t: 'Dópamín sest á viðtakana' },
  { da: 0.6, bl: 0.85, ny: 0, blada: 1, dys: 1, par: 0, oro: 0, sid: 0, m: 'Hálsinn festist', t: 'Lyfið lokar viðtökunum' },
  { da: 0.6, bl: 0.85, ny: 0, blada: 1, dys: 0, par: 1, oro: 0, sid: 0, m: 'Stirt og hægt', t: 'Dópamínið kemst ekki að' },
  { da: 0.6, bl: 0.7, ny: 0, blada: 1, dys: 0, par: 0, oro: 1, sid: 0, m: 'Getur ekki verið kyrr', t: 'Orsökin er óviss' },
  { da: 0.75, bl: 0.45, ny: 1, blada: 1, dys: 0, par: 0, oro: 0, sid: 1, m: 'Ósjálfráðar hreyfingar', t: 'Fleiri og næmari viðtakar' },
  { da: 0.22, bl: 0.45, ny: 1, blada: 0.25, dys: 0, par: 0, oro: 0, sid: 0.18, m: 'Minni hreyfingar', t: 'Minna dópamín í blöðrunum' },
]
const TENDI: P2[] = [[0, 0.28], [1.1, 0.3], [1.85, 0.5], [2.3, 1.05], [2.15, 1.75], [1.35, 2.4], [0.72, 2.95], [0.55, 3.6]], VID: P2[] = [[0.6, -3.2], [0.85, -2.9], [1.7, -2.5], [2.5, -1.95], [2.75, -1.35], [2.35, -0.78], [1.3, -0.62], [0, -0.6]]
/** Fyrstu átta viðtakarnir eru þar alltaf, hinir sjö bætast við. */
const SAETI = Array.from({ length: 15 }, (_, i) => ({ x: -2.94 + i * 0.42, nyr: i % 2 === 1 })), FJ = 70, BR = 1.5

/** Peysan felur hvar hálsinn endar. */
const PEYSA: P2[] = [[6.6, -7.7], [7.2, -7.6], [7.4, -8.2], [8.6, -9], [11.6, -10], [13.6, -11.6], [14, -13.6], [13, -15], [0, -15.4]]

/** Taugamót í rákakjarna: dópamín, viðtakar og lyfið sem situr á þeim. */
function Mot({ a, sima }: { a: (typeof STIG)[number]; sima: boolean }) {
  const DA = useMjukt(a.da, 0.9), BL = useMjukt(a.bl, 0.9), NY = useMjukt(a.ny, 0.7), FY = useMjukt(a.blada, 0.8)
  const nemi = useVef({ a: '#8fb6e8', b: '#3a5488', tid: 3, hryf: 0.02, gljai: 0.5 }), nyr = useVef({ a: '#ffb066', b: '#a85a28', tid: 3, hryf: 0.02, gljai: 0.5 }), bl = useVef({ a: '#e88ad0', b: '#7a3468', tid: 3, hryf: 0.02, gljai: 0.5 }), R = useRef<(THREE.Group | null)[]>([])
  const y = (x: number) => -0.5 - 0.035 * x * x
  const lokad = (i: number) => mjuk(0, 0.2, BL.current - slembi(i, 77) * 0.98)
  useFrame(() => { SAETI.forEach((q, i) => { const g = R.current[i]; if (g && q.nyr) { const k = mjuk(0, 0.5, NY.current * 1.6 - slembi(i, 12) * 0.9); g.scale.setScalar(Math.max(0.001, k)); g.position.y = y(q.x) - 0.35 * (1 - k) } }) })
  return <group position={[0, -1.55, 0.3]} scale={0.5}>
    <group scale={[BR, 1, 1]}><Skel pk={TENDI} a="#d88ab8" b="#7a3560" /><Skel pk={VID} a="#8d86a8" b="#3f3a5e" /></group>
    {SAETI.map((q, i) => <group key={i} ref={(g) => { R.current[i] = g }} position={[q.x, y(q.x), 0.5]}>{[-0.1, 0.1].map((d) => <mesh key={d} position={[d, 0, 0]} rotation={[0, 0, d * 2.4]} material={q.nyr ? nyr : nemi} raycast={ekki}><capsuleGeometry args={[0.085, 0.32, 10, 18]} /></mesh>)}</group>)}
    <Blodrur n={14} e={bl} f={(i, t, o) => { o.position.set(-2.1 + (i % 7) * 0.7 + 0.04 * Math.sin(t + i), 0.95 + Math.floor(i / 7) * 0.68 + 0.04 * Math.cos(t * 1.2 + i), 0.3); o.scale.setScalar(0.6 + 0.3 * FY.current) }} />
    {/* Dópamín sem bíður í blöðrunum */}
    <Agnir n={56} litur="#ff7ad0" ljos={0.6} r={0.06} f={(i, t, o) => { if (slembi(i, 31) > FY.current) return false; const b = i % 14, w = slembi(i, 32) * 6.28 + t * 0.4; o.position.set(-2.1 + (b % 7) * 0.7 + 0.13 * Math.cos(w), 0.95 + Math.floor(b / 7) * 0.68 + 0.13 * Math.sin(w), 0.62) }} />
    <Agnir n={FJ} litur="#ff7ad0" ljos={0.7} r={0.09} f={(i, t, o) => {
      if (slembi(i, 21) > DA.current) return false
      const u = (t * 0.17 + slembi(i, 20)) % 1, h = (slembi(i, 23) - 0.5) * 5, j = i % 15, q = SAETI[j], til = !q.nyr || NY.current > 0.6, s = til && lokad(j) < 0.3 ? mjuk(0.4, 0.62, u) : 0
      o.position.set(lerp(h + 0.14 * Math.sin(t * 2 + i), q.x, s), lerp(0.24 - 0.38 * mjuk(0, 0.4, u), y(q.x) + 0.2, s) + 0.03 * Math.sin(t * 3 + i), 0.6 + 0.3 * slembi(i, 24) * (1 - s)); o.scale.setScalar(Math.min(1, u * 12, (1 - u) * 6))
    }} />
    <Agnir n={15} litur="#35d08a" ljos={0.6} f={(i, t, o) => { const q = SAETI[i], s = q.nyr && NY.current < 0.6 ? 0 : lokad(i); if (s < 0.02) return false; o.position.set(q.x, y(q.x) + 0.3 + 0.9 * (1 - s), 0.75); o.rotation.set(0.4, t * 0.4 + i, 0); o.scale.setScalar(s) }}><octahedronGeometry args={[0.22, 0]} /></Agnir>
    <Merki position={[sima ? 0 : 2.6, sima ? -3.7 : -0.5, 1.2]} hlid={sima ? 0 : 60} texti={a.t} flokkur={sima ? '' : 'lina'} />
  </group>
}

/** Andlit og klædd manneskja sem sýna hvernig hreyfingin breytist, og taugamótin sem valda því. */
export function Hreyfingin(e: Senueigindi) {
  const a = stada(STIG, e, 2), sima = useSima(), D = useMjukt(a.dys, 1.4), P = useMjukt(a.par, 1.2), O = useMjukt(a.oro, 1.2), S = useMjukt(a.sid, 1.2), T = useRef(0), hof = useRef<THREE.Group>(null), sv = useMemo(svipur, [])
  const [peysa, pe] = useMemo(() => [new THREE.LatheGeometry(new THREE.SplineCurve(PEYSA.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(60), 72), new THREE.MeshPhysicalMaterial({ color: '#5a8a9a', roughness: 0.75, side: THREE.DoubleSide })], [])
  const andlit = (dt: number) => {
    T.current += dt; const t = T.current, d = D.current, p = P.current, o = O.current, s = S.current
    /* Hreyfingar í munni koma óreglulega: tveir taktar sem ganga ekki upp hvor í annan */
    const munnur = s * Math.max(0, 0.55 * Math.sin(t * 2.3) + 0.45 * Math.sin(t * 3.7 + 1)), blik = Math.max(toppur((t / lerp(3.4, 9, p)) % 1, 0.5, 0.025), s * toppur((t / 1.3) % 1, 0.5, 0.12) * (slembi(Math.floor(t / 1.3), 5) > 0.5 ? 1 : 0))
    const leit = 0.16 * (1 - p) * (1 - d) * Math.sin(t * lerp(0.6, 2.4, o))
    sv.h = [leit, 0.05 + 0.5 * d]; sv.v = [leit, 0.05 + 0.5 * d]; sv.lok = [blik, blik]
    const bros = 0.35 * (1 - p) * (1 - d) * (1 - o) * (1 - s) * (0.6 + 0.4 * Math.sin(t * 0.8))
    sv.bros = [bros + 0.55 * d + 0.5 * s * Math.max(0, Math.sin(t * 1.9)), bros + 0.15 * d + 0.4 * s * Math.max(0, Math.sin(t * 2.6 + 2))]
    const brun = 0.6 * o + 0.4 * d; sv.brun = [brun, brun]; sv.sig = [0.3 * p, 0.3 * p]; sv.tunga = [0.5 * munnur + 0.12 * d, 0.28 * s * Math.sin(t * 1.7)]
    if (hof.current) hof.current.rotation.set(0.12 * p - 0.16 * d + 0.012 * p * Math.sin(t * 27), -0.25 + 0.62 * d + 0.1 * o * Math.sin(t * 1.5) + 0.05 * s * Math.sin(t * 2.1), 0.36 * d * (1 + 0.05 * Math.sin(t * 5)) + 0.05 * s * Math.sin(t * 1.3))
    return sv
  }
  const stelling = (t: number) => {
    const p = P.current, o = O.current, d = D.current, s = S.current, w = t * lerp(2.6, 5.2, o), g = 0.34 * (1 - 0.72 * p) * (1 - 0.9 * d) * (1 - 0.8 * s)
    return { haegri: g * Math.sin(w), vinstri: -g * Math.sin(w), armarF: 0.3 * p + 0.35 * p * Math.sin(t * 27) + 0.12 * o * Math.sin(t * 4) + 0.12 * s * Math.sin(t * 2.7), armarU: 0.05 * o + 0.12 * s * Math.max(0, Math.sin(t * 2)), hofud: 0.34 * p - 0.2 * d }
  }
  return <Svid>
    <group position={[-1.75, 2.05, 0]} scale={0.112}><mesh geometry={peysa} material={pe} position={[0, 0, -2.2]} scale={[1, 1, 0.95]} raycast={ekki} /><group position={[0, -9, 0]}><group ref={hof}><group position={[0, 9, 0]}><Andlitid f={andlit} /></group></group></group></group>
    <Barn fullord s={1.55} p={[1.95, 0.42, 0]} snun={[0, -0.45, 0]} stelling={stelling} bolur="#5a8a9a" buxur="#3a4668" hreyfa={(g, t) => { g.rotation.x = 0.1 * P.current; g.position.x = 0.1 * O.current * Math.sin(t * 2.6); g.rotation.z = 0.05 * O.current * Math.sin(t * 2.6) + 0.03 * S.current * Math.sin(t * 1.4) + 0.08 * D.current }} />
    <Merki position={[1.95, 3.45, 0]} texti={a.m} flokkur="fremst" />
    <Mot a={a} sima={sima} />
  </Svid>
}
