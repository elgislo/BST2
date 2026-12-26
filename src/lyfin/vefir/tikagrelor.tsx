import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { useMjukt, useNet, useTimi, useVef } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import type { Hlutaeigindi, Senueigindi } from '../sena'
import { type P3, lerp, Skurdur } from './sameiginlegt/grunnur'
import { Fitulag } from './sameiginlegt/himna'
import { Kurfa } from './sameiginlegt/kurfa'

const LYF = '#ff8fd8', ADP = '#8fd0ff', ADENO = '#ffc46a', KLO = '#6be0a0', BOD = '#ffd84a'
const CYS = '#ffb03a', ENT = '#c88a6a'
const useSima = () => useThree((q) => q.size.width < q.size.height)

/* ---------- Afturkræft: sami viðtaki, tvenns konar tengi ---------- */
const RS = 0.6, RX = [-2.4, 0, 2.4]
/** Vasinn á viðtakanum, færður með kvarðanum. */
const V: P3 = [-0.111 * RS, 0.682 * RS, 0.193 * RS]
const saeti = (k: number): P3 => [RX[k] + V[0], V[1], V[2] + 0.1]
/** Magn lyfsins í blóðinu rís og fellur á um átján sekúndum. */
const styrkur = (t: number) => { const w = (t * 0.055) % 1; return mjuk(0, 0.18, w) * (1 - mjuk(0.5, 0.78, w)) }

export function Afturkraeft({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-tikagrelor'), L = useMjukt(lyf ? 1 : 0, 1.4), T = useTimi(lyf)
  const e = useVef({ a: '#6f8ec0', b: '#22345e', tid: 2.6, hryf: 0.03 })
  const [horfid, setHorfid] = useState(false), sid = useRef(false)
  useFrame(({ clock }) => { const n = styrkur(clock.elapsedTime) < 0.25; if (n !== sid.current) { sid.current = n; setHorfid(n) } })
  /** Hve upptekinn viðtaki k er, 0 til 1. Klópídógrel sleppir ekki, tíkagrelor fylgir magninu í blóðinu. */
  const upptekinn = (k: number, t: number) => L.current > 0.5
    ? Math.min(mjuk(0.3, 1.3, T.current), mjuk(0.1, 0.32, styrkur(t - k * 0.5)))
    : mjuk(1.1 + k * 0.4, 2.3 + k * 0.4, T.current)
  return <group position={sima ? [0.05, 0.85, 0] : [0.95, 0.25, 0]} rotation={[0.05, sima ? -0.05 : -0.14, 0]} scale={sima ? 0.58 : 0.9}>
    <Fitulag w={sima ? 7.4 : 8.8} d={1.5} k={0.95} gat={(x, z) => RX.some((r) => Math.abs(x - r) < 0.92) && z > -1.4} />
    {RX.map((x) => <group key={x} position={[x, 0, 0]} scale={RS}>
      <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#b9cdf0" />
    </group>)}
    {/* Virka efnið úr klópídógreli: kemur og fer aldrei af */}
    <Agnir n={3} litur={KLO} ljos={0.7} f={(i, t, o) => {
      if (L.current > 0.5) return false
      const u = upptekinn(i, t), s = saeti(i)
      o.position.set(lerp(s[0] - 0.4, s[0], u), lerp(2.3, s[1], u), lerp(1.3, s[2], u))
      o.rotation.set(0, 0, i + (1 - u) * 3); o.scale.setScalar(0.6 + 0.4 * u)
    }}><icosahedronGeometry args={[0.16, 2]} /></Agnir>
    {/* Brennisteinsbrúin sem heldur því föstu */}
    <Agnir n={3} litur={CYS} ljos={0.6} f={(i, t, o) => {
      if (L.current > 0.5 || upptekinn(i, t) < 0.85) return false
      const s = saeti(i); o.position.set(s[0] + 0.2, s[1] - 0.14, s[2]); o.scale.setScalar(0.9)
    }}><sphereGeometry args={[0.085, 14, 10]} /></Agnir>
    {/* Tíkagrelor: sest í vasann og fer af aftur þegar lyfið hverfur úr blóðinu */}
    <Agnir n={3} litur={LYF} ljos={0.8} f={(i, t, o) => {
      const u = upptekinn(i, t); if (L.current < 0.5 || u < 0.03) return false
      const s = saeti(i)
      o.position.set(lerp(s[0] - 0.5, s[0], u), lerp(2.3, s[1], u), lerp(1.3, s[2], u))
      o.rotation.set(0, 0, i + (1 - u) * 3); o.scale.setScalar(Math.min(1, u * 3))
    }}><capsuleGeometry args={[0.09, 0.21, 8, 14]} /></Agnir>
    {/* Lyfið á floti í blóðvökvanum */}
    <Agnir n={14} litur={lyf ? LYF : KLO} ljos={0.45} f={(i, t, o) => {
      const s = styrkur(t); if (slembi(i, 2050) > s) return false
      o.position.set((slembi(i, 2051) - 0.5) * 7.2 + 0.2 * Math.sin(t * 0.7 + i), 1.9 + slembi(i, 2052) * 1.1 + 0.12 * Math.cos(t + i), 0.9 + slembi(i, 2053) * 0.9)
      o.rotation.set(0, 0, i + t * 0.4); o.scale.setScalar(0.85 * Math.min(1, s * 3))
    }}><capsuleGeometry args={[0.08, 0.18, 8, 14]} /></Agnir>
    {/* ADP leitar að lausum viðtaka */}
    <Agnir n={18} litur={ADP} ljos={0.55} f={(i, t, o) => {
      const k = i % 3, u = (slembi(i, 2054) + t * 0.19) % 1, s = saeti(k), laus = 1 - upptekinn(k, t)
      const inn = slembi(i, 2055) < laus, x0 = s[0] + (slembi(i, 2056) - 0.5) * 1.8, y0 = 2.1 + slembi(i, 2057) * 0.9
      const nidur = mjuk(0, 0.45, u), aftur = mjuk(0.5, 1, u), stad = inn ? 1 : 0.62
      if (u < 0.48) o.position.set(lerp(x0, s[0], nidur * stad), lerp(y0, s[1], nidur * stad), lerp(1.2, s[2], nidur * stad))
      else if (inn) return false
      else o.position.set(lerp(lerp(x0, s[0], stad), x0 * 1.15, aftur), lerp(lerp(y0, s[1], stad), y0 + 0.5, aftur), 1.2)
      o.rotation.set(0, 0, i + t * 0.6); o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 10) * 0.95)
    }}><icosahedronGeometry args={[0.1, 2]} /></Agnir>
    {/* Boðin inni í flögunni, aðeins frá viðtökum sem eru lausir */}
    <Agnir n={24} litur={BOD} ljos={0.6} r={0.07} f={(i, t, o) => {
      const k = i % 3, u = (slembi(i, 2058) + t * 0.32) % 1
      if (slembi(i, 2059) > 1 - upptekinn(k, t)) return false
      const s = saeti(k); o.position.set(s[0] + (slembi(i, 2060) - 0.5) * 1.3 * u, lerp(s[1] - 0.9, -2.9, u), s[2] + (slembi(i, 2061) - 0.5) * 0.9 * u)
      o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6))
    }} />
    <Merki position={sima ? [-0.4, 3.2, 1] : [-2.8, 2.5, 1]} hlid={sima ? 0 : -50} texti={lyf ? 'Tíkagrelor fer af aftur' : 'Tengið rofnar aldrei'} flokkur="lina fremst" ord={lyf ? 'Tíkagrelor' : 'P2Y12-viðtaki'} />
    <Merki position={sima ? [0.9, 1.9, 1] : [1.7, 2.1, 1]} hlid={sima ? 0 : 50} texti={horfid ? 'Lyfið er horfið úr blóðinu' : 'Lyf í blóðinu'} flokkur="lina daufur" />
    <Merki position={sima ? [0, -2.9, 0.6] : [-0.9, -2.8, 0.6]} hlid={sima ? 0 : -40} texti={lyf && horfid ? 'Flagan svarar ADP á ný' : 'Engin boð inn í flöguna'} flokkur={lyf && horfid ? 'fremst' : 'daufur'} />
    <Merki position={sima ? [1.3, 0.5, 0.6] : [1.8, -0.8, 0.6]} hlid={sima ? 0 : 45} texti="P2Y12 á blóðflögunni" flokkur={sima ? 'daufur' : 'lina daufur'} />
  </group>
}

/* ---------- Mæðin: ferjan ENT1 á rauðu blóðkorni ---------- */
const ES = 0.62, EX = [-2.1, 2.1]
const EV: P3 = [0.018 * ES, 0.294 * ES, 0.066 * ES]
const gangur = (k: number): P3 => [EX[k] + EV[0], EV[1], EV[2] + 0.1]
export function Maedin({ lyf }: Senueigindi) {
  const sima = useSima(), g = useNet('mark-ent1'), L = useMjukt(lyf ? 1 : 0, 1.2)
  const e = useVef({ a: '#b06a44', b: '#56220e', tid: 2.6, hryf: 0.03 })
  return <group position={sima ? [0.05, 0.85, 0] : [0.95, 0.25, 0]} rotation={[0.05, sima ? -0.05 : -0.14, 0]} scale={sima ? 0.58 : 0.9}>
    <Fitulag w={sima ? 7.4 : 8.8} d={1.5} k={0.95} gat={(x, z) => EX.some((r) => Math.abs(x - r) < 1) && z > -1.4} />
    {EX.map((x) => <group key={x} position={[x, 0, 0]} scale={ES}>
      <mesh geometry={g.mark} material={e} raycast={() => null} /><Skurdur g={g.mark_flotur} litur="#e8bda4" />
    </group>)}
    {/* Adenósín: fer inn um ferjuna, eða safnast fyrir utan ef hún er stífluð */}
    <Agnir n={26} litur={ADENO} ljos={0.45} f={(i, t, o) => {
      const k = i % 2, p = gangur(k), u = (slembi(i, 2062) + t * 0.14) % 1, stiflad = L.current > 0.5
      const x0 = p[0] + (slembi(i, 2063) - 0.5) * 2.6, y0 = 1.9 + slembi(i, 2064) * 1.1, z0 = 0.7 + slembi(i, 2065) * 0.9
      if (stiflad) {
        // Þau komast ekki inn og reika um í blóðvökvanum
        const q = 0.42 * mjuk(0, 0.4, u) * (1 - mjuk(0.5, 0.95, u))
        o.position.set(lerp(x0, p[0], q) + 0.14 * Math.sin(t * 0.8 + i), lerp(y0, p[1] + 0.9, q) + 0.12 * Math.cos(t * 1.1 + i), lerp(z0, p[2] + 0.4, q))
        o.scale.setScalar(0.95)
      } else {
        const nidur = mjuk(0, 0.45, u), inni = mjuk(0.5, 1, u)
        if (u < 0.48) o.position.set(lerp(x0, p[0], nidur), lerp(y0, p[1], nidur), lerp(z0, p[2], nidur))
        else o.position.set(lerp(p[0], p[0] * 0.5 + (slembi(i, 2066) - 0.5) * 1.6, inni), lerp(p[1], -2.4 - slembi(i, 2067) * 0.8, inni), lerp(p[2], 0.2, inni))
        o.scale.setScalar(Math.min(1, u * 10, (1 - u) * 6))
      }
      o.rotation.set(t * 0.4 + i, i, 0)
    }}><icosahedronGeometry args={[0.1, 2]} /></Agnir>
    {/* Lyfið í gangveginum */}
    <Agnir n={2} litur={LYF} ljos={0.8} f={(i, t, o) => {
      if (L.current < 0.05) return false
      const p = gangur(i), u = mjuk(0.1 + i * 0.15, 0.6 + i * 0.15, L.current)
      o.position.set(lerp(p[0] - 0.4, p[0], u), lerp(2.2, p[1], u), lerp(1.2, p[2], u))
      o.rotation.set(0, 0, i + (1 - u) * 3 + t * 0.1); o.scale.setScalar(Math.min(1, u * 3))
    }}><capsuleGeometry args={[0.09, 0.21, 8, 14]} /></Agnir>
    <Agnir n={10} litur={LYF} ljos={0.45} f={(i, t, o) => {
      if (L.current < 0.1) return false
      o.position.set((slembi(i, 2068) - 0.5) * 7 + 0.2 * Math.sin(t * 0.7 + i), 1.9 + slembi(i, 2069) * 1 + 0.12 * Math.cos(t + i), 1 + slembi(i, 2070) * 0.9)
      o.rotation.set(0, 0, i + t * 0.4); o.scale.setScalar(0.8 * L.current)
    }}><capsuleGeometry args={[0.08, 0.18, 8, 14]} /></Agnir>
    <Merki position={sima ? [-0.4, 3.2, 1] : [-2.7, 2.6, 1]} hlid={sima ? 0 : -50} texti={lyf ? 'Adenósín safnast fyrir' : 'Adenósín í blóðvökvanum'} flokkur={lyf ? 'lina fremst' : 'lina'} ord="Adenósín" />
    <Merki position={sima ? [1.1, 1.5, 0.6] : [2.6, 1.1, 0.6]} hlid={sima ? 0 : 45} texti={lyf ? 'Ferjan er stífluð' : 'ENT1 dregur það inn'} flokkur="lina fremst" ord="ENT1" />
    <Merki position={sima ? [0.2, -2.9, 0.6] : [0.6, -2.4, 0.6]} hlid={sima ? 0 : 40} texti={lyf ? 'Lítið kemst inn' : 'Brotið niður inni í frumunni'} flokkur={lyf ? 'daufur' : 'lina daufur'} />
    <Merki position={sima ? [-1.2, -1.5, 0.6] : [-1.9, -2.6, 0.6]} hlid={sima ? 0 : -40} texti="Himna rauðs blóðkorns" flokkur={sima ? 'daufur' : 'lina daufur'} />
  </group>
}

/* ---------- Hve margir finna fyrir mæði ---------- */
export function Maedital() {
  const R: [string, number, string, string][] = [['Tíkagrelor', 13.8, '13,8 af 100', LYF], ['Klópídógrel', 7.8, '7,8 af 100', KLO]]
  return <svg viewBox="0 0 340 74" className="ferilgraf" role="img" aria-label="Mæði kom hjá 13,8 af hverjum 100 á tíkagrelori og 7,8 af hverjum 100 á klópídógreli í rannsókn á 18.624 manns.">
    <text x="104" y="14">Mæði á einu ári</text>
    {R.map(([m, v, t, c], i) => <g key={m}><text x="96" y={37 + i * 22} textAnchor="end">{m}</text><rect x="104" y={24 + i * 22} width={(v / 20) * 110} height="18" rx="5" style={{ fill: c }} /><text x={112 + (v / 20) * 110} y={37 + i * 22} style={{ fill: c }}>{t}</text></g>)}
  </svg>
}

/* ---------- Tvær töflur yfir daginn ---------- */
const KA = 2.2, KE = 0.099, TOPP = 1.139
const skammtur = (t: number) => (t <= 0 ? 0 : (KA / (KA - KE)) * (Math.exp(-KE * t) - Math.exp(-KA * t)))
const MAGN = (t: number) => Math.max(0, (skammtur(t) + skammtur(t - 12)) / TOPP)
export const Dagslina = ({ gildi: v }: Hlutaeigindi) => <Kurfa v={v} max={15.5} linur={[{ f: MAGN, litur: LYF, nafn: 'Tíkagrelor í blóði' }]} mork={[[12, 'Seinni taflan']]} lysing="Magn lyfsins rís á einum og hálfum tíma, fellur fram eftir degi og rís aftur þegar seinni taflan er tekin tólf tímum síðar" vinstri="8:00" haegri="23:30" />
