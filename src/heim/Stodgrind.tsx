import { useMemo, useRef, useState } from 'react'
import { useFrame, type ThreeEvent } from '@react-three/fiber'
import * as THREE from 'three'
import { useLikanskra } from '../svid/net'
import { Merki } from '../svid/Merki'
import { vefjaefni } from '../svid/vefur'

export type Lag = 'bein' | 'vodvar' | 'baedi'
export const SVAEDI: Record<string, string> = {
  hofudkupa: 'Höfuðkúpan', hryggur: 'Hryggsúlan', brjostkassi: 'Brjóstkassinn', mjadmagrind: 'Mjaðmagrindin', axlargrind: 'Axlargrindin', armleggir: 'Armleggir', hendur: 'Hendur', laerleggir: 'Lærleggir', fotleggir: 'Fótleggir', faetur: 'Fætur',
  v_hofud: 'Vöðvar höfuðs og háls', v_brjost: 'Brjóstvöðvar', v_kvidur: 'Kviðvöðvar', v_bak: 'Bakvöðvar', v_oxl: 'Axlarvöðvar', v_upphandleggur: 'Vöðvar upphandleggs', v_framhandleggur: 'Vöðvar framhandleggs og handar', v_rass: 'Rassvöðvar', v_laeri: 'Lærvöðvar', v_kalfi: 'Vöðvar fótleggs og fótar',
}
const NOFN = Object.keys(SVAEDI), vodvi = (n: string) => n.startsWith('v_')
/** Hvar skurðurinn liggur þvert yfir líkamann (x í líkaninu). Vöðvarnir sjást vinstra megin við hann, beinin eru alls staðar. */
const SKIL: Record<Lag, number> = { bein: 4.2, baedi: 0, vodvar: -4.2 }

type Skurdur = { skil: { value: number }; haed: { value: number } }
const NIDRI = -9.4, UPPI = 8.2
function efni(n: string, u: Skurdur) {
  const v = vodvi(n)
  const m = vefjaefni(v ? { a: '#a83c35', b: '#842a29', tid: 11, hryf: 0.01, gljai: 0.35, tvihlida: true } : { a: '#e3d3b2', b: '#b89a70', tid: 8, hryf: 0.009, gljai: 0.18 })
  const fyrri = m.onBeforeCompile
  m.customProgramCacheKey = () => `stod${v}`
  m.onBeforeCompile = (s, r) => {
    fyrri.call(m, s, r); s.uniforms.uSkil = u.skil; s.uniforms.uHaed = u.haed
    s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', 'varying vec3 vO;uniform float uSkil,uHaed;')
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>\nif(vO.y>uHaed${v ? '||vO.x<uSkil' : ''})discard;`)
      .replace('#include <opaque_fragment>', 'if(!gl_FrontFacing)outgoingLight=vec3(.17,.028,.03);\n#include <opaque_fragment>')
  }
  return m
}

function Hluti({ n, g, valid, daufur, u, virkt, onVelja, onYfir }: { onYfir?: (n: string | null) => void; n: string; g: THREE.BufferGeometry; valid: boolean; daufur: boolean; u: Skurdur; virkt: boolean; onVelja: (n: string, heiti: string) => void }) {
  const ref = useRef<THREE.Mesh>(null), [yfir, setYfir] = useState(false)
  const m = useMemo(() => efni(n, u), [n, u]), litur = useMemo(() => m.color.clone(), [m])
  const mid = useMemo(() => { g.computeBoundingBox(); const b = g.boundingBox!, c = b.getCenter(new THREE.Vector3()); return new THREE.Vector3(b.max.x * 0.62, c.y, b.max.z) }, [g])
  useFrame((_, dt) => {
    const k = 1 - Math.exp(-dt * 8)
    m.userData.ljos = THREE.MathUtils.lerp(m.userData.ljos ?? 1, daufur && !yfir ? 0.26 : 1, k)
    m.color.copy(litur).multiplyScalar(m.userData.ljos)
    m.emissiveIntensity += ((yfir ? 0.34 : valid ? 0.24 : 0.02) - m.emissiveIntensity) * k
    if (ref.current && vodvi(n)) ref.current.visible = u.skil.value < 4
  })
  // Það sem skurðurinn felur á ekki að grípa músina.
  const synilegt = (e: ThreeEvent<PointerEvent | MouseEvent>) => !vodvi(n) || ref.current!.worldToLocal(e.point.clone()).x > u.skil.value
  const af = () => { setYfir(false); onYfir?.(null); document.body.style.cursor = '' }
  return (
    <mesh ref={ref} geometry={g} material={m} key={virkt ? 's' : 'o'} {...(virkt ? {} : { raycast: () => null })}
      onClick={(e) => { if (e.delta < 6 && synilegt(e)) { e.stopPropagation(); onVelja(n, SVAEDI[n]) } }}
      onPointerMove={(e) => { if (synilegt(e)) { e.stopPropagation(); if (!yfir) { setYfir(true); onYfir?.(n); document.body.style.cursor = 'pointer' } } else if (yfir) af() }}
      onPointerOut={af}>
      {virkt && (yfir || valid) && <Merki position={mid} texti={SVAEDI[n]} />}
    </mesh>
  )
}

/** Beinagrind og vöðvar á forsíðunni. Skurður rennur þvert yfir líkamann þegar skipt er um lag. */
export default function Stodgrind({ synt, lag, valid, nofn = true, adeins, onVelja, onYfir }: { /** Sýnir aðeins þessa hluta. */ adeins?: string[]; onYfir?: (n: string | null) => void; nofn?: boolean; synt: boolean; lag: Lag; valid: string[]; onVelja: (n: string, heiti: string) => void }) {
  const { scene } = useLikanskra('./models/stod-heim.glb'), hopur = useRef<THREE.Group>(null)
  const g = useMemo(() => { const u: Record<string, THREE.BufferGeometry> = {}; scene.traverse((o) => { if ((o as THREE.Mesh).isMesh) u[o.name] = (o as THREE.Mesh).geometry }); return u }, [scene])
  const u = useMemo<Skurdur>(() => ({ skil: { value: 4.2 }, haed: { value: NIDRI } }), [])
  useFrame((_, dt) => {
    const rolegt = matchMedia('(prefers-reduced-motion: reduce)').matches
    const d = SKIL[lag] - u.skil.value, h = (synt ? UPPI : NIDRI) - u.haed.value, t = Math.min(dt, 0.05)
    // Fyrst rís beinagrindin frá fótum og upp, síðan rennur skurðurinn á sinn stað.
    u.haed.value += rolegt ? h : Math.sign(h) * Math.min(Math.abs(h), t * (synt ? 20 : 34))
    if (!synt || u.haed.value > 2 || rolegt) u.skil.value += rolegt ? d : Math.sign(d) * Math.min(Math.abs(d), t * (1.5 + Math.abs(d) * 2.2))
    if (hopur.current) hopur.current.visible = u.haed.value > NIDRI + 0.1
  })
  return <group ref={hopur}>{NOFN.filter((n) => g[n] && (!adeins || adeins.includes(n))).map((n) => <Hluti key={n} n={n} g={g[n]} valid={valid.includes(n)} daufur={valid.length > 0 && !valid.includes(n)} u={u} virkt={synt && nofn} onVelja={onVelja} onYfir={onYfir} />)}</group>
}
