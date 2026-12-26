import { useEffect, useMemo, type RefObject } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Likami, VO, hreinsaVirkni, virkja } from '../stodkerfi/vodvar/Likami'
import { HEITI, NR, stada, type Vodvi, type Drog } from '../stodkerfi/vodvar/likan'
import { VOD } from '../stodkerfi/vodvar/gogn'
import { GOLF, STRENGIR, skref, type Leikur, type Limir } from './ut-likan'
import { Strengir } from './Utstrengir'
import { Hlutir, sendaAtburd } from './Uthlutir'

/** Vöðvarnir sem hver taug stýrir, samkvæmt gogn.ts. */
const VODVAR = STRENGIR.map((s) => HEITI.filter((k) => s.tauga.includes(VOD[k].t as string)))
const sjaanleg = new Set<Vodvi>(VODVAR.flat())
const lim = (l: Limir): Drog['v'] => ({ ...l })

/** Sviðið er hringur á gólfinu sem fer af stað með líkamanum. */
function Golf() {
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: '#2b2036', transparent: true, opacity: 0.75, depthWrite: false }), [])
  return <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, GOLF - 0.03, 6]} material={m} raycast={() => null}><circleGeometry args={[30, 72]} /></mesh>
}

/** Rekur hermunina og færir líkamann í stöðuna sem strengirnir toga hann í. */
function Stjorn({ G }: { G: RefObject<Leikur> }) {
  useEffect(() => { VO.valinn = -1; VO.fest = null; VO.anda = 0; VO.smella = null; for (let i = 0; i < HEITI.length; i++) VO.syna[i] = sjaanleg.has(HEITI[i]) ? 1 : 0; VO.deyfa.fill(0); return () => { hreinsaVirkni() } }, [])
  useFrame((_, dt) => {
    const L = G.current; skref(L, dt); while (L.atb.length) sendaAtburd(L.atb.shift()!)
    VO.stada.set(stada({ laust: 2, bak: [L.bak, 0, 0], hofud: [L.hofud, 0, 0], upp: L.upp, v: lim(L.v), h: lim(L.h) })); VO.hradi = 34
    hreinsaVirkni()
    STRENGIR.forEach((s, i) => {
      const kl = L.klippt[i], a = Math.max(0, L.a[i])
      for (const k of VODVAR[i]) { VO.deyfa[NR[k]] = kl ? 0.75 : 0; if (!kl && a > 0.04) for (const hl of s.hlidar) virkja(k, hl, 's', Math.min(1, a)) }
    })
  })
  return null
}

export function Utsvid({ G }: { G: RefObject<Leikur> }) {
  return <><Stjorn G={G} /><Likami><Golf /><Strengir G={G} /><Hlutir G={G} /></Likami></>
}
