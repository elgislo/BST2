import { useEffect, useMemo, useRef } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import { useLikanskra } from '../svid/net'
import * as THREE from 'three'
import { Agnir } from '../svid/Agnir'
import { glerefni, mjuk, slembi, type Horn } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import type { Hlutur } from '../svid/Nafnaleikur'
import { vefjaefni, type Vefjagerd } from '../svid/vefur'

type P3 = [number, number, number]
export interface Vegur extends Hlutur { net: string[]; stort: boolean; horn: Horn; p: P3; hl: number; brjosk: 'skeifa' | 'plata' | ''; vodvi: number; thekja: string; har: number; hed: number; hluti: string }
export const VEGIR: Vegur[] = [
  { id: 'barki', n: 'Barki', x: 'Sveigjanleg pípa frá barkakýli niður að brjóstholi. C-laga brjóskskeifur ná um fimm sjöttu hringsins og halda honum opnum, en afturveggurinn er sléttur vöðvi við vélindað. Slím grípur agnir og bifhár slá 10 til 20 sinnum á sekúndu til að sópa þeim upp í kok.', b: 'Gu 472, 473; Gr 172', net: ['barki'], stort: true, horn: { fra: [1.2, 4.9, 5], a: [0, 4.55, 0] }, p: [0.13, 4.95, 0.05], hl: 60, brjosk: 'skeifa', vodvi: 0.2, thekja: 'Falskt lagskipt stuðlaþekja', har: 1, hed: 1, hluti: 'Leiðsluhluti' },
  { id: 'adal', n: 'Aðalberkjur', x: 'Barkinn klofnar í hægri og vinstri aðalberkju sem ganga inn um hilum ásamt æðum og taugum. Sú hægri er víðari og brattari, svo aðskotahlutir sem svelgjast niður lenda oftar þar.', b: 'Gr 172, 173', net: ['adalberkjaH', 'adalberkjaV'], stort: true, horn: { fra: [0.7, 4.5, 4], a: [0.05, 4.15, 0] }, p: [0.3, 4.24, -0.03], hl: 70, brjosk: 'skeifa', vodvi: 0.25, thekja: 'Falskt lagskipt stuðlaþekja', har: 1, hed: 1, hluti: 'Leiðsluhluti' },
  { id: 'blad', n: 'Blaðberkjur', x: 'Aðalberkjurnar greinast strax í blaðberkjur, eina fyrir hvert lungnablað: þrjár í hægra lunganu en tvær í því vinstra. Brjóskið breytist hér í óreglulegar plötur svo lungað geti þanist út og dregist saman.', b: 'Gu 472; Gr 170, 171, 173', net: ['bladberkjur'], stort: true, horn: { fra: [-0.5, 4.2, 4.2], a: [0.02, 3.95, 0] }, p: [-0.38, 4.02, 0], hl: -70, brjosk: 'plata', vodvi: 0.35, thekja: 'Falskt lagskipt stuðlaþekja', har: 1, hed: 0.95, hluti: 'Leiðsluhluti' },
  { id: 'geira', n: 'Geiraberkjur', x: 'Hver blaðberkja skiptist í geiraberkjur sem sjá um sinn sjálfstæða lungnageira, tíu í hvoru lunga. Brjóskplöturnar smækka með hverri greiningu en slétti vöðvinn í veggnum verður meira áberandi.', b: 'Gu 472; Gr 173', net: ['geiraberkjur', 'smaberkjur'], stort: true, horn: { fra: [-0.9, 4, 4.6], a: [-0.05, 3.8, 0] }, p: [0.72, 3.62, 0.2], hl: 80, brjosk: 'plata', vodvi: 0.45, thekja: 'Falskt lagskipt stuðlaþekja', har: 1, hed: 0.9, hluti: 'Leiðsluhluti' },
  { id: 'berkl', n: 'Berklingar', x: 'Þegar þvermálið fer undir 1,5 mm hverfur brjóskið alveg og veggurinn er nær eintómur sléttur vöðvi. Það er togið í nærliggjandi lungnavef sem heldur þeim opnum, og krampi í vöðvanum getur þrengt þá harkalega í astmakasti.', b: 'Gu 472, 473, 520; Gr 173', net: ['berklingar'], stort: true, horn: { fra: [1, 4, 5.4], a: [0.05, 3.8, 0] }, p: [1.05, 3.1, 0.1], hl: 60, brjosk: '', vodvi: 1, thekja: 'Einföld stuðlaþekja, síðar teningsþekja', har: 0.7, hed: 0.7, hluti: 'Leiðsluhluti' },
  { id: 'enda', n: 'Endaberklingur', x: 'Um 65.000 endaberklingar mynda síðasta áfangann í leiðsluhlutanum. Hingað til hafa engin loftskipti orðið og hér enda bifhárin og slímlagið sem hreinsa loftið.', b: 'Gu 471, 473', net: ['berklingur'], stort: false, horn: { fra: [0.4, 5.2, 11], a: [-0.1, 4.3, 0] }, p: [-0.1, 5.5, 0.4], hl: 90, brjosk: '', vodvi: 0.8, thekja: 'Einföld teningsþekja, að mestu án bifhára', har: 0.15, hed: 0.5, hluti: 'Leiðsluhluti' },
  { id: 'ond', n: 'Öndunarberklingur', x: 'Úr endaberklingnum tekur öndunarberklingurinn við. Veggurinn þynnist niður í lungnaþekju með stöku vöðvaþráðum og fyrstu lungnablöðrurnar spretta út úr honum. Hér hefjast loftskiptin.', b: 'Gu 471, 472, 489', net: ['ondunarblodrur', 'berklingur'], stort: false, horn: { fra: [-0.3, 2.6, 10], a: [-0.2, 2.1, 0] }, p: [-1, 1.75, 0.5], hl: -90, brjosk: '', vodvi: 0.4, thekja: 'Einföld teningsþekja án bifhára', har: 0, hed: 0.4, hluti: 'Öndunarhluti' },
  { id: 'sytra', n: 'Blöðrusytra', x: 'Öndunarberklingurinn opnast í blöðrusytrur sem leiða loftið út í blöðrusekki og sjálfar lungnablöðrurnar. Saman mynda þessir endahlutar eina öndunareiningu.', b: 'Gu 471, 489', net: ['opinn'], stort: false, horn: { fra: [3.2, 0.6, 9], a: [2, 0.1, 0.2] }, p: [2.42, -0.1, 0.62], hl: 110, brjosk: '', vodvi: 0.08, thekja: 'Einföld flöguþekja', har: 0, hed: 0.15, hluti: 'Öndunarhluti' },
  { id: 'blodrur', n: 'Lungnablöðrur', x: 'Um 480 milljónir örþunnra blaðra, hver um 0,2 mm í þvermál, vafðar þéttu háræðaneti sem myndar nær samfellda blóðfilmu. Fjöldinn er á bilinu 270 til 790 milljónir, mestur í stórum lungum. Tortora segir um 300 milljónir. Yfirborðsspennuefni frá gerð II-frumum hindrar að þær falli saman við útöndun.', b: 'Gu 468, 489, 490; 436', r: ['ochs04'], net: ['blodrur', 'haraedar', 'opinn'], stort: false, horn: { fra: [0.8, 0.9, 15], a: [0.1, 0.9, 0] }, p: [-3.3, -0.05, 0.9], hl: -60, brjosk: '', vodvi: 0, thekja: 'Einföld flöguþekja, frumur af gerð I', har: 0, hed: 0.1, hluti: 'Öndunarhluti' },
]
/** Myndavélin þegar öll nöfn sjást: berklingurinn og blöðrurnar, og svo berkjutréð. */
export const VHORN: [Horn, Horn] = [{ fra: [0.8, 2, 15.5], a: [0.1, 1.9, 0] }, { fra: [0.8, 4.3, 6.4], a: [0, 3.95, 0] }]
const mot = (url: string) => { const { scene } = useLikanskra(url); return useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene]) }
const LITUR: Record<string, string> = { barki: '#e8b45c', adal: '#ff8a4c', blad: '#ff5f78', geira: '#b678ff', berkl: '#58b4ff' }
const lifa = (m: THREE.MeshPhysicalMaterial, o: number, e: number, k: number) => { m.opacity += (o - m.opacity) * k; m.depthWrite = m.opacity > 0.5; m.emissiveIntensity += (e - m.emissiveIntensity) * k; m.visible = m.opacity > 0.02 }

/** Berkjutréð. Valda greinin fær lit og hinar dofna. */
export function Tred({ valid, onVelja, allir, nofn = true }: { valid: string | null; onVelja: (id: string) => void; allir: boolean; nofn?: boolean }) {
  const g = mot('./models/loft.glb'), l = mot('./models/ondun.glb'), stor = VEGIR.filter((x) => x.stort)
  const e = useMemo(() => Object.fromEntries(stor.map((x) => { const m = vefjaefni({ a: LITUR[x.id], tid: 14, hryf: 0.006, gegn: 0.99, brun: 0.3, tvihlida: true }); m.userData.l = new THREE.Color(LITUR[x.id]); m.userData.d = new THREE.Color('#a88a78'); return [x.id, m] })), []), gl = useMemo(() => glerefni('#ff9aa8', 0.5), []), bk = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#d9c79a', roughness: 0.6 }), [])
  useFrame((_, dt) => { const k = Math.min(1, dt * 5); for (const x of stor) { const v = valid === x.id, m = e[x.id]; m.color.lerp(v || allir ? m.userData.l : m.userData.d, k); m.userData.u.vB.value.copy(m.color).multiplyScalar(0.5); lifa(m, v || allir || !valid ? 1 : x.id === 'berkl' ? 0.16 : 0.62, v ? 0.28 : 0.02, k) } })
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return (
    <group>
      <mesh geometry={l.barkakyli} material={bk} raycast={() => null} />
      {['lungaHE', 'lungaHM', 'lungaHN', 'lungaVE', 'lungaVN'].map((n) => <mesh key={n} geometry={l[n]} material={gl} renderOrder={5} raycast={() => null} />)}
      {stor.flatMap((x) => x.net.map((n) => <mesh key={n} geometry={g[n]} material={e[x.id]} onClick={(q: ThreeEvent<MouseEvent>) => { if (q.delta < 6) { q.stopPropagation(); onVelja(x.id) } }} onPointerOver={(q) => { q.stopPropagation(); document.body.style.cursor = 'pointer' }} onPointerOut={() => { document.body.style.cursor = '' }} />))}
      {nofn && stor.filter((x) => allir || x.id === valid).map((x) => <Merki key={x.id} position={x.p} hlid={x.hl} texti={allir ? x.n : x.n} flokkur={`lina ${x.id === valid ? 'fremst' : ''}`} onSmell={() => onVelja(x.id)} />)}
    </group>
  )
}
const SMATT: Record<string, Vefjagerd> = {
  berklingur: { a: '#d99a86', b: '#a86454', tid: 3, hryf: 0.05 }, vodvi: { a: '#b8383a', b: '#7c1f26', tid: 6, hryf: 0.03 }, ondunarblodrur: { a: '#eaa79a', b: '#c4736c', tid: 3, hryf: 0.04 }, blodrur: { a: '#efaca2', b: '#c9766f', tid: 2.4, hryf: 0.05, brun: 0.4 }, opinn: { a: '#d98a80', b: '#a95a58', tid: 3, hryf: 0.04, brun: 0.15, gljai: 0.25 },
  slagaedlingur: { a: '#3f63d8', b: '#24389a', tid: 5, hryf: 0.02 }, blaaedlingur: { a: '#d8323a', b: '#921c26', tid: 5, hryf: 0.02 }, haraedar: { a: '#a33a86', b: '#c02a48', tid: 0.7, hryf: 0.01 },
}
const HVER: Record<string, string> = { berklingur: 'enda', vodvi: 'enda', ondunarblodrur: 'ond', blodrur: 'blodrur', haraedar: 'blodrur', opinn: 'sytra' }
/** Endi loftvegarins, stækkaður um nokkur hundruð sinnum. Einn klasi er opinn. */
export function Endinn({ valid, onVelja, allir, nofn = true }: { valid: string | null; onVelja: (id: string) => void; allir: boolean; nofn?: boolean }) {
  const g = mot('./models/blodrur.glb'), e = useMemo(() => Object.fromEntries(Object.entries(SMATT).map(([n, x]) => [n, vefjaefni({ ...x, gegn: 0.99 })])) as Record<string, THREE.MeshPhysicalMaterial>, []), hop = useRef<THREE.Group>(null)
  const v = VEGIR.find((x) => x.id === valid), smar = VEGIR.filter((x) => !x.stort)
  const leid = useMemo(() => [[[-0.5, 6.2, 0], [-0.15, 3.9, 0], [0, 3, 0], [-1.2, 1.5, 0.15], [-1.9, 0.8, 0.1], [-3.5, 0.1, 0.35]], [[-0.5, 6.2, 0], [-0.15, 3.9, 0], [0, 3, 0], [1.3, 1.75, 0], [2, 1.3, 0.1], [2.3, 0.3, 0.3], [2.5, -0.8, 0.5]]].map((p) => new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...(q as P3))), false, 'centripetal')), [])
  useFrame(({ clock }, dt) => { const k = Math.min(1, dt * 5), a = !v || allir; for (const n in e) { const min = v?.net.includes(n), aed = n.endsWith('aedlingur'); lifa(e[n], a || min || (valid === 'enda' && n === 'vodvi') ? 1 : aed ? (valid === 'blodrur' ? 1 : 0.35) : 0.34, min && !allir ? 0.1 : 0.01, k) } if (hop.current) hop.current.scale.setScalar(1 + 0.014 * Math.sin(clock.elapsedTime * 1.5)) })
  return (
    <group ref={hop}>
      {Object.keys(SMATT).map((n) => <mesh key={n} geometry={g[n]} material={e[n]} renderOrder={n === 'haraedar' ? 2 : 1} {...(HVER[n] ? { onClick: (q: ThreeEvent<MouseEvent>) => { if (q.delta < 6) { q.stopPropagation(); onVelja(n === 'berklingur' && q.point.y < 2.9 ? 'ond' : HVER[n]) } }, onPointerOver: () => { document.body.style.cursor = 'pointer' }, onPointerOut: () => { document.body.style.cursor = '' } } : { raycast: () => null })} />)}
      <Agnir n={26} litur="#bfe6ff" r={0.055} ljos={0.9} f={(i, t, o) => { const u = (slembi(i) + t * 0.11) % 1; leid[1].getPoint(u, o.position); if (o.position.y > 0.9) return false; o.position.x += (slembi(i, 1) - 0.5) * 0.5 * mjuk(0.7, 1, u); o.position.y += (slembi(i, 2) - 0.5) * 0.7 * mjuk(0.7, 1, u); o.position.z += 0.1; o.scale.setScalar(1 - mjuk(0.93, 1, u)) }} />
      {nofn && smar.filter((x) => allir || x.id === valid).map((x) => <Merki key={x.id} position={x.p} hlid={x.hl} texti={x.n} flokkur={`lina ${x.id === valid ? 'fremst' : ''}`} onSmell={() => onVelja(x.id)} />)}
      {nofn && (valid === 'blodrur' || allir) && <><Merki position={[-1.05, 3.2, 0.9]} hlid={-70} texti="Slagæðlingur" flokkur="lina daufur" /><Merki position={[1.15, 0.7, 0.7]} hlid={-40} texti="Bláæðlingur" flokkur="lina daufur" /></>}
      {nofn && valid === 'enda' && <Merki position={[-0.75, 4.6, 0.3]} hlid={-60} texti="Sléttur vöðvi" flokkur="lina daufur" />}
    </group>
  )
}
/** Þversnið af veggnum. Sýnir hvernig brjósk hverfur og vöðvi tekur við. */
export function Veggur({ v }: { v: Vegur }) {
  const n = v.har > 0.5 ? 40 : v.hed > 0.3 ? 30 : 12, R = 44, h = 3 + v.hed * 11, M = 1.5 + v.vodvi * 9, r1 = R + h, r2 = r1 + 3 + M
  const pt = (r: number, a: number) => `${70 + r * Math.cos(a)},${70 + r * Math.sin(a)}`
  return (
    <figure className="thversnid"><svg viewBox="0 0 140 140" role="img" aria-label={`Þversnið: ${v.thekja}. ${v.brjosk ? 'Brjósk í vegg.' : 'Ekkert brjósk.'}`}>
      <circle cx="70" cy="70" r={r2 + 1.5} fill="#5b2a30" /><circle cx="70" cy="70" r={r1 + 2 + M / 2} fill="none" stroke="#c23b40" strokeWidth={M} strokeDasharray="7 1.2" />
      {v.brjosk === 'skeifa' && <path d={`M${pt(r2 + 5, 2.1)} A${r2 + 5},${r2 + 5} 0 1 1 ${pt(r2 + 5, 1.04)}`} fill="none" stroke="#a9d6e8" strokeWidth="8" strokeLinecap="round" transform="rotate(180 70 70)" />}
      {v.brjosk === 'plata' && [0.3, 1.7, 2.9, 4.3, 5.3].map((a, i) => <path key={a} d={`M${pt(r2 + 4, a)} A${r2 + 4},${r2 + 4} 0 0 1 ${pt(r2 + 4, a + 0.5 + 0.15 * (i % 2))}`} fill="none" stroke="#a9d6e8" strokeWidth="6" strokeLinecap="round" />)}
      <circle cx="70" cy="70" r={r1} fill="#f0a79a" /><circle cx="70" cy="70" r={R} fill="#140b12" />
      {Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.2832; return <g key={i}><line x1={pt(R, a).split(',')[0]} y1={pt(R, a).split(',')[1]} x2={pt(r1, a).split(',')[0]} y2={pt(r1, a).split(',')[1]} stroke="#b9655c" strokeWidth="0.7" /><ellipse cx={70 + (R + h * (v.har === 1 && i % 2 ? 0.68 : 0.42)) * Math.cos(a + 3.14 / n)} cy={70 + (R + h * (v.har === 1 && i % 2 ? 0.68 : 0.42)) * Math.sin(a + 3.14 / n)} rx={Math.min(2, h * 0.28)} ry="1.7" fill="#6b2f7a" />{slembi(i, 3) < v.har && [-0.03, 0, 0.03].map((d) => <line key={d} className="bifhar" style={{ animationDelay: `${-i * 0.06}s`, transformOrigin: `${pt(R, a + d).split(',').join('px ')}px` }} x1={pt(R, a + d + 0.05).split(',')[0]} y1={pt(R, a + d + 0.05).split(',')[1]} x2={pt(R - 5, a + d + 0.05).split(',')[0]} y2={pt(R - 5, a + d + 0.05).split(',')[1]} stroke="#ffe0d2" strokeWidth="0.7" />)}</g> })}
    </svg><figcaption><b>Veggurinn í þversniði</b><span><i style={{ background: '#f0a79a' }} />{v.thekja}</span>{v.vodvi > 0 && <span><i style={{ background: '#c23b40' }} />Sléttur vöðvi{v.vodvi > 0.7 ? ', mikill' : ''}</span>}{v.brjosk && <span><i style={{ background: '#a9d6e8' }} />{v.brjosk === 'skeifa' ? 'Brjóskskeifa' : 'Brjóskplötur'}</span>}</figcaption></figure>
  )
}
