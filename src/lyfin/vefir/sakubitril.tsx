import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { useMjukt, useNet, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Senueigindi } from '../sena'
import { type P3, lerp, Skurdur } from './sameiginlegt/grunnur'
import { HJH, HK, Hjartahluti } from './sameiginlegt/hjarta'

const LYF = '#a8e04a', PEP = '#6fd0ff', BUT = '#c9b8ac', CGMP = '#ffd84a', ANG = '#ff8fb0'
const bol = (x: number, m: number, b: number) => Math.exp(-(((x - m) / b) ** 2))

/* ---------- Boðefnin: frá hjartanu, framhjá ensíminu og á viðtakann ---------- */
/** Staðir ensímanna á leiðinni. */
const ENS: P3[] = [[-1.2, 1.35, 0.2], [0.45, -0.2, 0.1], [-1.0, -1.85, 0.15]]
/** Staðir viðtaka á æðahringnum, horn frá miðju. */
const VHORN = [2.05, 2.5, 2.95, 3.4, 3.85]

export function Bodin({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), g = useNet('hjarta'), gv = useNet('mark-sakubitril')
  const L = useMjukt(lyf ? 1 : 0, 1), ev = useVef({ a: '#5681b4', b: '#112742', tid: 2.4, hryf: 0.03 })
  const vegg = useVef({ a: '#d08a86', b: '#8a3a40', tid: 3.2, hryf: 0.02, gljai: 0.5, tvihlida: true })
  const s = useRef({ sl: 0, ga: 0 }), fasi = useRef(0), r = useRef(1), hringur = useRef<THREE.Mesh>(null), innri = useRef<THREE.Mesh>(null)
  const AED: P3 = sima ? [0, -3.1, 0] : [4.05, -0.5, 0]
  const vid = useMemo(() => new THREE.SphereGeometry(0.17, 18, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), [])
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05)
    fasi.current = (fasi.current + dt * 1.25) % 1
    const q = fasi.current * 1.5
    s.current.ga = 0.055 * bol(q, 0.1, 0.05); s.current.sl = 0.085 * (mjuk(0.17, 0.27, q) - mjuk(0.38, 0.55, q))
    r.current = lerp(1, 1.42, L.current)
    hringur.current?.scale.set(r.current, r.current, 1)
    innri.current?.scale.set(r.current, r.current, 1)
  })
  /** Staður viðtaka númer k á hringnum. */
  const vp = (k: number, ut: number): P3 => [AED[0] + Math.cos(VHORN[k]) * (1.1 * r.current + ut), AED[1] + Math.sin(VHORN[k]) * (1.1 * r.current + ut), 0.45]
  return <group position={sima ? [0, 1.5, 0] : [0.5, 0.4, 0]} scale={sima ? 0.52 : 0.82}>
    {/* Hjartað sem þenst út og kallar */}
    <group position={sima ? [0, 3.3, 0] : [-4.1, 0.85, 0]} scale={0.42} rotation={[0.05, -0.1, 0]}>
      <group scale={HK}>{Object.keys(HJH).filter((n) => g[n]).map((n) => <Hjartahluti key={n} g={g[n]} n={n} s={s} />)}</group>
    </group>
    {/* Ensímin á leiðinni */}
    {ENS.map((p, i) => <group key={i} position={p} scale={0.17}><mesh geometry={gv.mark} material={ev} raycast={() => null} /><Skurdur g={gv.mark_flotur} litur="#aecbec" /></group>)}
    {/* Lyfið í sætum ensímanna */}
    <Agnir n={ENS.length + 9} litur={LYF} ljos={0.8} f={(i, t, o) => {
      if (L.current < 0.03) return false
      const p = ENS[i % ENS.length]
      if (i < ENS.length) { o.position.set(p[0] + 0.04, p[1] + 0.02, p[2] + 0.3); o.rotation.set(0, 0, 0.5 + i); o.scale.setScalar(1.1 * L.current); return }
      const u = (slembi(i, 2001) + t * 0.15) % 1
      o.position.set(lerp(p[0] + (slembi(i, 2002) - 0.5) * 2.6, p[0], u), lerp(p[1] - 2.2, p[1] + 0.1, u), p[2] + 0.5)
      o.rotation.set(0, 0, i + t * 0.6); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current)
    }}><capsuleGeometry args={[0.07, 0.15, 8, 14]} /></Agnir>
    {/* ANP og BNP frá hjartanu: annaðhvort klippt í bútana eða alla leið á viðtakann */}
    <Agnir n={34} litur={PEP} ljos={0.6} r={0.135} f={(i, t, o) => {
      const u = (slembi(i, 2003) + t * 0.13) % 1, e = ENS[i % ENS.length], klippt = slembi(i, 2004) > L.current * 0.92
      const upp: P3 = sima ? [(slembi(i, 2005) - 0.5) * 2.4, 2.4, 0.3] : [-3.5 + (slembi(i, 2006) - 0.5) * 0.9, 1.1 + (slembi(i, 2007) - 0.5) * 1.4, 0.3]
      if (u < 0.42) { const k = mjuk(0, 0.42, u); o.position.set(lerp(upp[0], e[0], k), lerp(upp[1], e[1] + 0.25, k), lerp(upp[2], e[2] + 0.3, k)); o.scale.setScalar(Math.min(1, u * 9)); return }
      if (klippt) return false
      const v = vp(i % VHORN.length, 0.26), k = mjuk(0.42, 0.9, u)
      o.position.set(lerp(e[0], v[0], k), lerp(e[1] + 0.25, v[1], k), lerp(e[2] + 0.3, v[2], k))
      o.scale.setScalar(1 - mjuk(0.88, 1, u))
    }} />
    {/* Bútarnir sem verða til þegar ensímið klippir */}
    <Agnir n={40} litur={BUT} ljos={0.2} r={0.065} f={(i, t, o) => {
      const j = i >> 1, u = (slembi(j, 2003) + t * 0.13) % 1, e = ENS[j % ENS.length]
      if (u < 0.42 || slembi(j, 2004) <= L.current * 0.92) return false
      const k = mjuk(0.42, 1, u), a = slembi(i, 2008) * 6.283
      o.position.set(e[0] + Math.cos(a) * k * 2.3, e[1] + 0.25 + Math.sin(a) * k * 1.7, e[2] + 0.3)
      o.scale.setScalar(Math.min(1, (u - 0.42) * 12) * (1 - mjuk(0.85, 1, u)))
    }} />
    {/* Þverskurður af slagæð sem víkkar */}
    <group position={AED}>
      <mesh ref={hringur} material={vegg} raycast={() => null}><torusGeometry args={[1.25, 0.3, 16, 56]} /></mesh>
      <mesh ref={innri} rotation={[0, 0, 0]} raycast={() => null}><circleGeometry args={[1.1, 56]} /><meshBasicMaterial color="#3a0e14" transparent opacity={0.55} /></mesh>
    </group>
    {/* Viðtakarnir á æðaveggnum */}
    <Agnir n={VHORN.length} litur="#7ff0e0" ljos={0.45} f={(i, _t, o) => { const v = vp(i, 0.3); o.position.set(v[0], v[1], v[2]); o.rotation.set(0, 0, VHORN[i] - Math.PI / 2) }}><primitive object={vid} attach="geometry" /></Agnir>
    {/* cGMP inni í vöðvalaginu */}
    <Agnir n={26} litur={CGMP} ljos={0.9} r={0.08} f={(i, t, o) => {
      if (i / 26 > L.current * 0.95) return false
      const u = (slembi(i, 2009) + t * 0.3) % 1, a = slembi(i, 2010) * 6.283, d = lerp(1.1, 1.45, slembi(i, 2011)) * r.current
      o.position.set(AED[0] + Math.cos(a) * d, AED[1] + Math.sin(a) * d, 0.5 + 0.1 * Math.sin(t + i))
      o.scale.setScalar(Math.min(1, u * 6, (1 - u) * 6))
    }} />
    <Merki position={sima ? [-0.3, 4.4, 0.6] : [-4.3, 3.1, 0.6]} texti="Þaninn hjartavöðvi losar ANP og BNP" flokkur="lina daufur" hlid={sima ? 0 : 40} />
    <Merki position={sima ? [1.5, 0.3, 0.6] : [1.5, 1.6, 0.6]} hlid={50} texti={lyf ? 'Ensímið er lokað' : 'Neprilýsín klippir þau í sundur'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [-1.3, -2.1, 0.7] : [1.4, -1.9, 0.7]} hlid={-45} texti={lyf ? 'Boðið kemst á viðtakann' : 'Fátt kemst alla leið'} flokkur={lyf ? 'lina fremst' : 'lina daufur'} />
    <Merki position={sima ? [0, -5.1, 0.7] : [4.05, -2.6, 0.7]} texti={lyf ? 'Æðin víkkar' : 'Æðin er þröng'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Tvennt: vogin milli keðjanna tveggja ---------- */
/** Hálfhringur fyrir skálarnar. */
const SKAL = (r: number) => { const s = new THREE.Shape(); s.absarc(0, 0, r, Math.PI, 0, true); return new THREE.ExtrudeGeometry(s, { depth: 0.12, bevelEnabled: false, curveSegments: 40 }) }

export function Tvennt({ lyf }: Senueigindi) {
  const sima = useThree((q) => q.size.width < q.size.height), gv = useNet('mark-sakubitril')
  const L = useMjukt(lyf ? 1 : 0, 1.1), halli = useMjukt(lyf ? -0.02 : 0.2, 1.2)
  const ev = useVef({ a: '#5681b4', b: '#112742', tid: 2.4, hryf: 0.03 })
  const tre = useVef({ a: '#c8b088', b: '#7a5a38', tid: 5, hryf: 0.02, gljai: 0.4 })
  const skal = useMemo(() => SKAL(1.05), []), vid = useMemo(() => new THREE.SphereGeometry(0.2, 18, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5), [])
  const balkur = useRef<THREE.Group>(null), skalar = useRef<(THREE.Group | null)[]>([])
  const BX = 3.1, BY = 0.05, BH = 1.55
  useFrame(() => { if (balkur.current) balkur.current.rotation.z = halli.current; skalar.current.forEach((m) => m?.rotation.set(0, 0, -halli.current)) })
  /** Miðja skálar: +1 vinstri (angíótensín), -1 hægri (peptíð). */
  const sp = (s: number): P3 => { const th = halli.current, x0 = -s * BX; return [x0 * Math.cos(th), x0 * Math.sin(th) + BY - BH, 0] }
  return <group position={sima ? [0, -0.4, 0] : [0.9, 0.3, 0]} scale={sima ? 0.56 : 0.84}>
    {/* Taflan sem klofnar í tvennt */}
    <Agnir n={16} litur={LYF} ljos={0.75} f={(i, t, o) => {
      if (L.current < 0.03) return false
      const s = i % 2 ? 1 : -1, u = (slembi(i, 2012) + t * 0.22) % 1
      o.position.set(lerp(0, -s * BX, u), lerp(4.5, 1.2 - s * 0.5, u), 0.7)
      o.rotation.set(0, 0, i + t * 0.8); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 5) * L.current)
    }}><capsuleGeometry args={[0.08, 0.17, 8, 14]} /></Agnir>
    {/* Vogin */}
    <mesh position={[0, -1.35, -0.3]} material={tre} raycast={() => null}><coneGeometry args={[0.85, 2.5, 4]} /></mesh>
    <group ref={balkur} position={[0, 0.05, -0.2]}>
      <mesh material={tre} raycast={() => null}><boxGeometry args={[BX * 2 + 0.5, 0.17, 0.3]} /></mesh>
      {[1, -1].map((s, j) => <group key={s} ref={(m) => { skalar.current[j] = m }} position={[-s * BX, -BH, 0]}>
        <mesh position={[0, 0.78, 0]} material={tre} raycast={() => null}><cylinderGeometry args={[0.035, 0.035, BH, 8]} /></mesh>
        <mesh geometry={skal} material={tre} raycast={() => null} />
      </group>)}
    </group>
    {/* Angíótensín II í vinstri skálinni */}
    <Agnir n={30} litur={ANG} ljos={0.55} r={0.17} f={(i, t, o) => {
      const laust = i / 30 > 1 - 0.62 * L.current, p = sp(1), a = slembi(i, 2013) * 6.283
      if (laust) { const u = (slembi(i, 2014) + t * 0.2) % 1; o.position.set(p[0] + Math.cos(a) * (0.6 + u * 2.1), p[1] + 0.6 + u * 2.2, 0.4); o.scale.setScalar(Math.min(1, u * 7) * (1 - mjuk(0.7, 1, u))); return }
      const d = Math.sqrt(slembi(i, 2015)) * 0.88
      o.position.set(p[0] + Math.cos(a) * d, p[1] + 0.2 + Math.abs(Math.sin(a)) * 0.3 + 0.04 * Math.sin(t * 2 + i), 0.3)
    }} />
    {/* AT1-viðtakinn í vinstri skálinni og valsartan á honum */}
    <Agnir n={1} litur="#7ff0e0" ljos={0.45} f={(_i, _t, o) => { const p = sp(1); o.position.set(p[0], p[1] + 0.62, 0.5); o.scale.setScalar(1.5) }}><primitive object={vid} attach="geometry" /></Agnir>
    <Agnir n={5} litur={LYF} ljos={0.85} f={(i, t, o) => {
      if (L.current < 0.03) return false
      const p = sp(1)
      if (i === 0) { o.position.set(p[0], p[1] + 0.74, 0.62); o.rotation.set(0, 0, 0.4); o.scale.setScalar(1.3 * L.current); return }
      const u = (slembi(i, 2018) + t * 0.18) % 1
      o.position.set(lerp(p[0] + (slembi(i, 2019) - 0.5) * 2, p[0], u), lerp(p[1] + 2.6, p[1] + 0.8, u), 0.62)
      o.rotation.set(0, 0, i + t * 0.6); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current)
    }}><capsuleGeometry args={[0.075, 0.16, 8, 14]} /></Agnir>
    {/* Peptíðin í hægri skálinni */}
    <Agnir n={30} litur={PEP} ljos={0.6} r={0.145} f={(i, t, o) => {
      if (i / 30 > 0.12 + 0.86 * L.current) return false
      const p = sp(-1), a = slembi(i, 2016) * 6.283, d = Math.sqrt(slembi(i, 2017)) * 0.88
      o.position.set(p[0] + Math.cos(a) * d, p[1] + 0.2 + Math.abs(Math.sin(a)) * 0.3 + 0.04 * Math.sin(t * 2.2 + i), 0.3)
    }} />
    {/* Ensímið við hægri skálina, lokað með lyfinu */}
    <group position={[BX, 2.05, 0.1]} scale={0.15}><mesh geometry={gv.mark} material={ev} raycast={() => null} /><Skurdur g={gv.mark_flotur} litur="#aecbec" /></group>
    <Merki position={sima ? [-0.6, 4.9, 0.8] : [0, 4.1, 0.8]} texti="Ein tafla, tvö efni" flokkur={lyf ? 'fremst' : 'daufur'} />
    <Merki position={sima ? [-0.2, -2.2, 0.6] : [-3.1, -1.5, 0.6]} hlid={-40} texti={lyf ? 'Valsartan lokar viðtakanum' : 'Angíótensín II þrengir æðar'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [1.2, 2.5, 0.6] : [3.4, 2.5, 0.6]} hlid={40} texti={lyf ? 'Ensímið er lokað' : 'Neprilýsín'} flokkur={lyf ? 'lina fremst' : 'lina'} />
    <Merki position={sima ? [1.2, -1.6, 0.6] : [3.5, -1.2, 0.6]} hlid={40} texti={lyf ? 'ANP og BNP safnast upp' : 'Peptíðin eru fá'} flokkur={lyf ? 'lina fremst' : 'lina daufur'} />
    <Merki position={sima ? [0, -4.4, 0.7] : [0, -3.4, 0.7]} texti={lyf ? 'Keðjurnar eru í jafnvægi' : 'Þrengjandi keðjan er yfirsterkari'} flokkur={lyf ? 'fremst' : ''} />
  </group>
}

/* ---------- Tölurnar úr rannsókninni ---------- */
export function Tolurnar() {
  const H: [string, number, string, string][] = [['Enalapril', 26.5, '26,5 af 100', '#c9b8ac'], ['Sakúbítríl og valsartan', 21.8, '21,8 af 100', LYF]]
  return <svg viewBox="0 0 340 108" className="ferilgraf" role="img" aria-label="Hjartadauði eða innlögn vegna hjartabilunar á 27 mánuðum: 26,5 af hverjum 100 á enalaprili og 21,8 af hverjum 100 á sakúbítríli með valsartani.">
    <text x="0" y="12">Hjartadauði eða innlögn á 27 mánuðum</text>
    {H.map(([n, v, t, c], i) => <g key={n}><text x="0" y={38 + i * 38}>{n}</text><rect x="0" y={44 + i * 38} width={(v / 30) * 230} height="17" rx="5" style={{ fill: c }} /><text x={(v / 30) * 230 + 8} y={57 + i * 38} style={{ fill: c }}>{t}</text></g>)}
  </svg>
}
