import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mjuk, slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useLikanskra } from '../../svid/net'
import { Eintok, efni } from '../sameiginlegt/Eintok'
import { saman, sexnet, V, type P3 } from '../sameiginlegt/form'
import { grindefni, sameina } from '../sameiginlegt/grindefni'
import { Knippi } from '../sameiginlegt/Knippi'
import { rondefni } from '../sameiginlegt/rond'

export type Slengerd = 'heilt' | 'slen' | 'le'
/** Þreyta í taugavöðvamótum. upp: horft upp, S er endaplötuspennan deilt með þröskuldi og afl er hlutfall þráða sem svara. */
export const SL = { gerd: 'heilt' as Slengerd, lyf: false, upp: false, ta: 0, S: 3, afl: 1, saga: [] as number[] }
export const nyttSlen = () => Object.assign(SL, { upp: false, ta: 0, saga: [] })
const AUGA: P3 = [0.318, -0.215, 0.79], R = 0.133, simi = matchMedia('(max-width: 760px)').matches
const STADIR = sexnet(0.46, 2), THR = STADIR.map((_, i) => 0.74 + 0.5 * ((i * 7) % 19) / 18)
/** Boðefnið sem losnar við hvert boð. Forðinn minnkar við notkun en í Lambert-Eaton safnast kalsíum upp og losunin eykst. */
const losun = (t: number) => (SL.gerd === 'le' ? 0.3 + 0.62 * (1 - Math.exp(-t / 3.4)) : 1 - 0.36 * (1 - Math.exp(-t / 4.5)))
const naemi = () => (SL.gerd === 'slen' ? (SL.lyf ? 1.98 : 1.16) : 3)
export function Slen() {
  const { nodes: K } = useLikanskra('./models/stod-kupa.glb') as unknown as { nodes: Record<string, THREE.Mesh> }
  const G = useMemo(() => {
    const har: THREE.BufferGeometry[] = []; for (let i = 0; i < 26; i++) { const w = 0.28 + (i / 25) * (Math.PI - 0.56), c = new THREE.ConeGeometry(0.0026, 0.045, 5); c.translate(0, 0.0225, 0); c.rotateX(1.25); c.rotateY(Math.PI / 2 - w); c.translate(R * 1.05 * Math.cos(w), 0, R * 1.05 * Math.sin(w)); har.push(c) }
    const brun = new THREE.TorusGeometry(R * 1.045, 0.0075, 10, 50, Math.PI).rotateX(Math.PI / 2)
    return { kupa: sameina(['hvirfilV', 'hvirfilH', 'hnakki', 'gagnV', 'gagnH', 'fleyg', 'andlit', 'kjalki', 'tennurU', 'tennurN'].map((n) => K[n].geometry)), auga: new THREE.SphereGeometry(R, 64, 48).rotateX(Math.PI / 2), efra: new THREE.SphereGeometry(R * 1.045, 48, 24, 0, Math.PI, 0, Math.PI / 2), nedra: new THREE.SphereGeometry(R * 1.04, 48, 24, 0, Math.PI, Math.PI / 2, Math.PI / 2), brun, har: saman(har), glaera: new THREE.SphereGeometry(R * 0.62, 40, 24, 0, Math.PI * 2, 0, 0.95).rotateX(Math.PI / 2).translate(0, 0, R * 0.475), thr: new THREE.CylinderGeometry(0.205, 0.205, 3, 26, 40).rotateZ(Math.PI / 2), endi: new THREE.SphereGeometry(1, 20, 14) }
  }, [K])
  const E = useMemo(() => {
    const auga = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, envMapIntensity: 0.4 }); auga.customProgramCacheKey = () => 'auga'
    // Lithimna, sjáaldur og fínar æðar reiknaðar út frá stefnu á kúlunni.
    auga.onBeforeCompile = (s) => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 aO;').replace('#include <begin_vertex>', '#include <begin_vertex>\naO=normalize(position);'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 aO;').replace('#include <color_fragment>', `#include <color_fragment>
float ha=acos(clamp(aO.z,-1.,1.)),w=atan(aO.y,aO.x);float tr=.5+.5*sin(w*47.+3.*sin(w*9.))*sin(w*23.+ha*30.);vec3 li=mix(vec3(.10,.22,.26),vec3(.30,.46,.40),tr)*(1.1-.9*smoothstep(.36,.47,ha));li=mix(li,vec3(.42,.30,.12),smoothstep(.26,.19,ha)*.6);
float ae=smoothstep(.93,1.,sin(aO.x*38.+4.*sin(aO.y*17.))*.5+.5)*smoothstep(.6,1.3,ha);vec3 hv=mix(vec3(.74,.70,.65),vec3(.62,.18,.15),ae*.55);diffuseColor.rgb=mix(hv,li,smoothstep(.485,.46,ha));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.004),smoothstep(.185,.17,ha));`) }
    return { auga, kupa: grindefni({ litur: '#bda985' }), enni: grindefni({ litur: '#bda985', gegn: 0.32, lykill: 'g' }), hud: efni('#c98f76', { roughness: 0.62, clearcoat: 0.12, side: THREE.DoubleSide, emissiveIntensity: 0.05 }), har: efni('#1d1210', { roughness: 0.8 }), glaera: new THREE.MeshPhysicalMaterial({ color: '#fff', transparent: true, opacity: 0.12, roughness: 0.02, clearcoat: 1, depthWrite: false }), endi: efni('#a89bff', { emissiveIntensity: 0.25 }) }
  }, [])
  const thrM = useMemo(() => STADIR.map(() => rondefni(0.24, '#7a1a26', '#cf6f6a')), [])
  const s = useRef({ t: 0, sp: 0, alpha: [0.5, 0.5], up: 0, ts: 0, bl: new Float32Array(19) }), augu = useRef<(THREE.Group | null)[]>([]), lok = useRef<(THREE.Group | null)[]>([]), thr = useRef<(THREE.Mesh | null)[]>([])
  const lyftir = useMemo(() => [1, -1].map((x) => ({ fra: Array.from({ length: 5 }, (_, i) => [(0.2 + 0.012 * i) * x, -0.14 + 0.004 * (i % 2), 0.34] as P3), til: Array.from({ length: 5 }, (_, i) => [(AUGA[0] - 0.07 + 0.035 * i) * x, AUGA[1] + R * 1.0, AUGA[2] - 0.0] as P3) })), [])
  const BOD = 0.26
  useFrame((_, dt0) => {
    const dt = Math.min(dt0, 0.05), c = s.current; c.t += dt
    SL.ta = SL.upp ? Math.min(24, SL.ta + dt) : Math.max(0, SL.ta - dt * 2.6)
    SL.S = losun(SL.ta) * naemi(); const M = THR.filter((x) => SL.S > x).length / 19; SL.afl += (M - SL.afl) * (1 - Math.exp(-dt * 2.2))
    // Hvert boð: spennan rís og fellur. Þráður svarar aðeins ef hún nær hans þröskuldi.
    const f = c.t % BOD; if (f < dt) for (let i = 0; i < 19; i++) if (SL.upp && SL.S > THR[i]) c.bl[i] = 1
    c.sp = SL.upp || c.t % 1.04 < BOD ? SL.S * Math.exp(-f / 0.055) * mjuk(0, 0.02, f + 0.008) : 0
    c.ts += dt; if (c.ts > 0.02) { c.ts = 0; SL.saga.push(c.sp); if (SL.saga.length > 520) SL.saga.shift() }
    c.up += ((SL.upp ? 1 : 0) - c.up) * (1 - Math.exp(-dt * 5))
    augu.current.forEach((g) => { if (g) g.rotation.x = -0.34 * c.up })
    const blik = c.t % 6.2 < 0.16 && !SL.upp ? 1 : 0
    lok.current.forEach((g, i) => { if (!g) return; const a = i ? Math.max(0, SL.afl - 0.1 * (1 - SL.afl)) : SL.afl, m = blik ? -0.36 : -0.12 + (0.6 + 0.26 * c.up) * a; c.alpha[i] += (m - c.alpha[i]) * (1 - Math.exp(-dt * (blik ? 30 : 6))); g.rotation.x = -c.alpha[i] })
    thr.current.forEach((m, i) => { c.bl[i] *= Math.exp(-dt * 5); const b = c.bl[i]; thrM[i].userData.u.rV.value = b; thrM[i].emissive.set('#ff6a3a'); thrM[i].emissiveIntensity = 0.02 + 0.32 * b; if (m) m.scale.set(1 - 0.07 * b, 1 + 0.04 * b, 1 + 0.04 * b) })
  })
  const daufir = () => 1 - THR.filter((x) => SL.S > x).length / 19
  return <>
    <group position={simi ? [-0.85, 0.75, 0] : [-0.8, 0.42, 0]} scale={simi ? 1.9 : 2.35} rotation={[0.05, 0.2, 0]}><group position={[0, 0.12, -0.5]}>
      <mesh geometry={G.kupa} material={E.kupa} raycast={() => null} /><mesh geometry={K.enni.geometry} material={E.enni} raycast={() => null} renderOrder={4} />
      {[1, -1].map((x, i) => <group key={x}>
        <group position={[AUGA[0] * x, AUGA[1], AUGA[2]]}>
          <group ref={(e) => { augu.current[i] = e }}><mesh geometry={G.auga} material={E.auga} raycast={() => null} /><mesh geometry={G.glaera} material={E.glaera} raycast={() => null} renderOrder={3} /></group>
          <group ref={(e) => { lok.current[i] = e }}><mesh geometry={G.efra} material={E.hud} raycast={() => null} /><mesh geometry={G.brun} material={E.hud} raycast={() => null} /><mesh geometry={G.har} material={E.har} raycast={() => null} /></group>
          <group rotation={[0.42, 0, 0]}><mesh geometry={G.nedra} material={E.hud} raycast={() => null} /><mesh geometry={G.brun} material={E.hud} raycast={() => null} /></group>
        </group>
        <Knippi fra={lyftir[i].fra} til={lyftir[i].til} mid={[0, 0.09, 0.05]} r={0.016} virkni={() => SL.afl * (0.35 + 0.65 * s.current.up)} bunga={0.4} />
      </group>)}
      <Merki position={[-AUGA[0], AUGA[1] + 0.16, 0.8]} hlid={-50} flokkur="lina" texti="Lyftivöðvi augnloks" />
    </group></group>
    <group position={simi ? [1.55, 0.35, 0] : [2.35, 0.1, 0]} rotation={[0.22, -0.55, 0]} scale={simi ? 0.62 : 0.88}>
      {STADIR.map(([a, b], i) => <mesh key={i} ref={(e) => { thr.current[i] = e }} geometry={G.thr} material={thrM[i]} position={[0, b, a]} raycast={() => null} />)}
      <Eintok n={19} geo={G.endi} efni={E.endi} f={(i, o) => { const [a, b] = STADIR[i], l = 1 + 0.25 * s.current.bl[i]; o.position.set(-0.25 + 0.9 * (slembi(i) - 0.5), b + 0.17, a + 0.13); o.scale.set(0.16 * l, 0.075 * l, 0.12 * l) }} />
      <Merki position={[0, 1.45, 0]} texti={simi ? "Vöðvaþræðir" : "Vöðvaþræðir með taugaenda"} /><Merki position={V(0, -1.35, 0)} texti="Dökku þræðirnir svara ekki boðinu" breyta={(e) => { e.style.opacity = !simi && SL.upp && daufir() > 0.2 ? '1' : '0' }} />
    </group>
  </>
}
