import { useMjukt } from '../../sjukdomar/Senur'
import { Agnir } from '../../svid/Agnir'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { Klasi } from '../../ondun/Senur'

/* ---------- Berklingur í astma ---------- */
export function Astmi({ lyf }: { lyf: boolean }) {
  const L = useMjukt(lyf ? 1 : 0, 1.6)
  return <group><Klasi a={lyf ? 'heil' : 'astmi'} />
    <Agnir n={60} litur="#5ff0e0" ljos={1} r={0.05} f={(i, t, o) => { if (L.current < 0.04) return false; const u = (slembi(i) + t * 0.14) % 1, a = slembi(i, 1) * 6.28, r = 0.15 + 0.5 * mjuk(0.3, 0.8, u); o.position.set(Math.cos(a) * r, 4.6 - u * 3.6, Math.sin(a) * r); o.scale.setScalar(Math.min(1, u * 8, (1 - u) * 6) * L.current) }} />
    {lyf && <Merki position={[0.3, 3.9, 0.4]} hlid={-70} texti="Salbútamól" flokkur="lina fremst" />}
  </group>
}
