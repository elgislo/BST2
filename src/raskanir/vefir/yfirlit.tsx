import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt } from '../../sjukdomar/Senur'
import { ekki, Ferill, Grunnlina, Heili, lysa, Manneskja, Svid, toppur, useSima } from './sameiginlegt/Heilanet'

const lina = (c: string) => lysa(c, 0.5)
/** Sama viðbragðið hjá mörgum. v færir manneskjuna eftir rófinu. */
export function Rofid({ v }: { v: number }) {
  const X = useMjukt([-1.7, 0.6, 3][v], 1.4), r = useRef<THREE.Group>(null), sima = useSima(), l = useMemo(() => lina('#ffb45a'), [])
  useFrame(() => { if (r.current) { r.current.position.x = X.current; r.current.position.y = -1.9 + 3 * toppur((X.current + 4.6) / 9.2, 0.36, 0.2) + 0.98 } })
  return <Svid>
    <Ferill x={[-4.6, 4.6]} y={-1.9} h={3} lit="#8fb0ff" r={0.06} f={(u) => toppur(u, 0.36, 0.2)} /><Grunnlina y={-1.9} />
    <Agnir n={150} litur="#c9b8e8" ljos={0.3} r={0.075} f={(i, t, o) => { const u = Math.min(0.98, Math.max(0.02, 0.36 + 0.142 * Math.sqrt(-2 * Math.log(slembi(i, 1) * 0.999 + 0.0005)) * Math.cos(6.283 * slembi(i, 2)))); o.position.set(-4.6 + 9.2 * u, -1.85 + 2.85 * toppur(u, 0.36, 0.2) * slembi(i, 3) + 0.03 * Math.sin(t * 1.5 + i), 0.15 + 0.3 * slembi(i, 4)) }} />
    <mesh position={[1.55, -0.3, 0]} material={l} raycast={ekki}><boxGeometry args={[0.05, 3.2, 0.5]} /></mesh>
    <group ref={r}><Manneskja s={0.105} litur={['#9fd8b0', '#ffd27a', '#ff8a7a'][v]} stelling={(t) => ({ hofud: [0, 0.15, 0.5][v], titr: [0, 0.2, 1][v], armarF: 0.1 * Math.sin(t * 2) })} /></group>
    <Merki position={[-1.3, -2.35, 0]} texti="Gagnlegt" flokkur="daufur" /><Merki position={[3.1, -2.35, 0]} texti="Hamlar lífinu" flokkur="daufur" /><Merki position={[1.55, 1.75, 0]} texti={sima ? 'Mörkin' : 'Mörkin eru samkomulag'} flokkur="fremst" />
  </Svid>
}
/** Sjúkdómur er með þekkta skemmd, röskun er mynstur í kerfinu og heilkenni er safn einkenna sem fylgjast að. */
export function Ordin({ v }: { v: number }) {
  const hop = useMemo(() => Array.from({ length: 7 }, (_, i) => [2.1 * Math.cos((i / 7) * 6.283), 1.3 * Math.sin((i / 7) * 6.283)]), []), S = useMjukt(v === 2 ? 1 : 0, 1.6)
  return <Svid>
    <Heili p={[0, 0.2, 0]} s={3} ljos={v === 0 ? { midheili: ['#ff5a4a', 1] } : v === 1 ? { ennisblad: ['#8fb0ff', 0.8], mandla: ['#ffb45a', 0.9], gyrdill: ['#8fb0ff', 0.8], dreki: ['#c98aff', 0.7] } : {}} leidir={v === 1 ? [{ k: [[0.25, 6.87, 0.1], [0.2, 7.2, 0.5], [0.12, 7.5, 0.6]], litur: '#ffb45a', magn: 1 }, { k: [[0.05, 7.4, 0.35], [0.15, 7.1, 0.25], [0.25, 6.87, 0.1]], litur: '#8fb0ff', magn: 0.4 }, { k: [[0.35, 6.85, 0], [0.3, 7, -0.2], [0.1, 7.35, 0]], litur: '#c98aff', magn: 0.7 }] : []}
      merki={v === 0 ? [{ p: [0.06, 6.72, -0.08], t: 'Skemmd sem sést', hlid: 100, f: 'fremst', sima: true }] : v === 1 ? [{ p: [0.12, 7.5, 0.6], t: 'Kerfi sem vinna ólíkt', hlid: 100, f: 'fremst', sima: true }] : []} />
    <Agnir n={7} litur="#7ae0b0" ljos={0.5} r={0.26} f={(i, t, o) => { if (S.current < 0.02) return false; const [x, y] = hop[i]; o.position.set(x * (2 - S.current), y * (2 - S.current) + 0.2 + 0.06 * Math.sin(t * 1.4 + i), 1.2); o.scale.setScalar(S.current) }} />
    {v === 2 && hop.map(([x, y], i) => i % 2 === 0 && <Merki key={i} position={[x, y + 0.62, 1.2]} texti={`Einkenni ${i / 2 + 1}`} flokkur="daufur" />)}
  </Svid>
}
/** Rannsóknir hrannast upp. v er hve vel þær eru sammála. */
export function Vissan({ v }: { v: number }) {
  const V = useMjukt([1, 0.55, 0.12][v], 1.2), litir = ['#7ae0b0', '#ffd27a', '#ff9a8a']
  const n = 90
  return <Svid>
    <Grunnlina y={-2} /><Agnir n={n} litur={litir[v]} ljos={0.1} r={0.17} f={(i, t, o) => {
      const q = V.current, rod = Math.floor(i / 9), dalk = i % 9, sx = -4 + 8 * slembi(i, 1), sy = -1.6 + 4.4 * slembi(i, 2), e = Math.min(1, Math.max(0, q * 1.35 - 0.35 * slembi(i, 3))); o.position.set(sx + ((dalk - 4) * 0.4 - sx) * e, sy + (-1.75 + rod * 0.4 - sy) * e + (1 - e) * 0.12 * Math.sin(t + i), (slembi(i, 5) - 0.5) * (1 - e)); o.scale.setScalar(0.6 + 0.4 * e)
    }}><boxGeometry args={[0.34, 0.34, 0.34]} /></Agnir>
    <Merki position={[0, -2.5, 0]} texti={['Margar rannsóknir, sama svar', 'Flestar benda sömu leið', 'Fáar eða ósammála'][v]} flokkur="fremst" />
  </Svid>
}
const LITIR = ['#c98aff', '#ff8a7a', '#ffd27a']
/** Tankur sem fyllist af erfðum, reynslu og streitu. Einkenni koma þegar flæðir yfir. */
export function Tankurinn({ v }: { v: number }) {
  const m = [[0.7, 0.35, 0.3], [1.35, 1.15, 0.95], [1.35, 0.6, 0.35]][v], a = useMjukt(m[0], 1.1), b = useMjukt(m[1], 1.1), c = useMjukt(m[2], 1.1), r = useRef<(THREE.Mesh | null)[]>([]), sima = useSima()
  const g = useMemo(() => ({ gl: new THREE.MeshPhysicalMaterial({ color: '#cfe0ff', transparent: true, opacity: 0.16, roughness: 0.05, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false }), l: LITIR.map((x) => lysa(x, 0.25)) }), []), h = useRef(0)
  useFrame(() => { let y = -2; [a, b, c].forEach((q, i) => { const s = r.current[i]; if (s) { s.scale.y = Math.max(0.01, q.current); s.position.y = y + q.current / 2 } y += q.current }); h.current = y })
  return <Svid x={0.6}>
    <mesh position={[0, -0.45, 0]} material={g.gl} raycast={ekki} renderOrder={4}><cylinderGeometry args={[1.35, 1.35, 3.1, 64, 1, true]} /></mesh><mesh position={[0, 1.1, 0]} rotation={[Math.PI / 2, 0, 0]} raycast={ekki}><torusGeometry args={[1.35, 0.05, 16, 80]} /><meshPhysicalMaterial color="#e8f0ff" roughness={0.2} clearcoat={1} /></mesh>
    {LITIR.map((_, i) => <mesh key={i} ref={(q) => { r.current[i] = q }} material={g.l[i]} raycast={ekki}><cylinderGeometry args={[1.28, 1.28, 1, 64]} /></mesh>)}
    <Agnir n={70} litur="#ffd27a" ljos={0.5} r={0.08} f={(i, t, o) => { if (h.current < 1.1) return false; const u = (slembi(i, 1) + t * 0.35) % 1, w = slembi(i, 2) * 6.28; o.position.set(Math.cos(w) * (1.38 + 0.35 * u), 1.15 - 3.2 * u * u, Math.sin(w) * (1.38 + 0.35 * u)); o.scale.setScalar(1 - 0.5 * u) }} />
    <Merki position={[0, -1.6, 1.3]} hlid={sima ? 60 : 130} texti="Erfðir" flokkur="lina daufur" /><Merki position={[0, -0.5 + (v === 0 ? -0.55 : 0), 1.3]} hlid={sima ? -60 : -130} texti="Reynsla" flokkur="lina daufur" /><Merki position={[0, v === 1 ? 0.85 : v === 2 ? 0.1 : -0.75, 1.3]} hlid={sima ? 60 : 130} texti="Álag og svefnleysi" flokkur="lina daufur" />
    <Merki position={[0, 1.6, 0]} texti={v === 1 ? 'Flæðir yfir: einkenni' : 'Pláss eftir'} flokkur={v === 1 ? 'fremst' : ''} />
  </Svid>
}
