import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { grein, lerp, type P3 } from '../../lyfin/vefir/sameiginlegt/grunnur'
import { Agnir } from '../../svid/Agnir'
import { slembi } from '../../svid/Leiksvid'
import { Merki } from '../../svid/Merki'
import { useMjukt, useNet, useTimi, useVef } from '../Senur'
import type { Senueigindi } from '../sena'
import { useBodefni } from './sameiginlegt/bodefni'
import { Jardlag } from './sameiginlegt/jardlag'
import { Lag } from './sameiginlegt/pipa'

/** by: bylgjan um börkinn. cg: CGRP úr taugaendum. v: víkkun æðar. bod: verkjaboð. */
const STIG = [
  { by: 0, cg: 0.03, v: 0, bod: 0, merki: 'Skyntaugin er róleg' },
  { by: 0, cg: 0.12, v: 0.1, bod: 0.1, merki: 'Skynjunin verður næmari' },
  { by: 1, cg: 0.2, v: 0.15, bod: 0.12, merki: 'Bylgja fer um börkinn' },
  { by: 0, cg: 1, v: 1, bod: 1, merki: 'Taugaendar losa CGRP' },
  { by: 0, cg: 0.25, v: 0.35, bod: 0.2, merki: 'Verkurinn fjarar út' },
]
/** Framhlið bylgjunnar er björt og svæðið á eftir henni þagnar. */
const GLSL = `float d=vO.x-fX,b=exp(-d*d*2.2)*fK,eft=smoothstep(0.,.9,d)*(1.-smoothstep(4.5,7.5,d))*fK,q=smoothstep(.58,.78,vs(vO*2.4+vec3(fT*.3,fT*.5,0.)));
diffuseColor.rgb*=(1.-.62*eft)*(1.-.5*q*(1.-eft));totalEmissiveRadiance+=vec3(.05,.22,.75)*q*.3*(1.-eft)*(1.-b)+vec3(1.,.36,.05)*b*(.35+.5*vs(vO*5.));`
const TAUG: P3[] = [[-7, 3.35, 0.35], [-4.5, 2.75, 0.6], [-2, 2.45, 0.8], [0.6, 2.4, 0.85], [3, 2.5, 0.8], [5.4, 2.3, 0.7]], HNUTAR = [0.36, 0.48, 0.6, 0.72, 0.84, 0.97]
export function Heilahimnan({ s, stig }: Senueigindi) {
  const a = STIG[s === 1 && stig === 1 ? 3 : stig], sima = useThree((q) => q.size.width < q.size.height), g = useNet('blodfrumur'), BY = useMjukt(a.by, 1.2), CG = useMjukt(a.cg, 0.9), V = useMjukt(a.v, 0.7), BO = useMjukt(a.bod, 0.9), T = useRef(0), BT = useTimi(a.by)
  const { e, u } = useBodefni({ a: '#b87a90', b: '#7a4058', tid: 1.8, hryf: 0.03, gljai: 0.4 }, 'mig', GLSL, { fX: 20, fK: 0, fT: 0 })
  const hvit = useVef({ a: '#cdb8b0', b: '#94787c', tid: 2.4, hryf: 0.02, gljai: 0.2 }), himna = useVef({ a: '#8f7488', b: '#54405a', tid: 1.4, hryf: 0.04, gljai: 0.25 }), aed = useVef({ a: '#d86a62', b: '#8a2c34', tid: 2.4, hryf: 0.02, gljai: 0.5, tvihlida: true }), taug = useVef({ a: '#e0b85a', b: '#94702a', tid: 3, hryf: 0.015, gljai: 0.5 }), hn = useMemo(() => new THREE.MeshPhysicalMaterial({ color: '#e0b85a', transparent: true, opacity: 0.5, roughness: 0.35, clearcoat: 0.7, depthWrite: false }), [])
  const t = useMemo(() => { const c = new THREE.CatmullRomCurve3(TAUG.map((p) => new THREE.Vector3(...p))); return { c, g: grein(TAUG, 0.15, 0.09), p: HNUTAR.map((q) => c.getPointAt(q)) } }, []), v = useMemo(() => new THREE.Vector3(), [])
  useFrame((_, dt) => { T.current += Math.min(dt, 0.05); u.fT.value = T.current; u.fK.value = BY.current; u.fX.value = lerp(5.6, -10, (BT.current / 15) % 1) })
  const fell = (x: number, z: number) => -1.75 + 0.85 * Math.pow(Math.abs(Math.sin(x * 0.95 + z * 0.35)), 0.6) - 0.08 * z * z, rad = () => lerp(0.62, 0.86, V.current)
  return <group position={sima ? [0.1, 0.85, 0] : [0.75, 0.35, 0]} rotation={[0.14, 0, 0]} scale={sima ? 0.5 : 0.88}>
    <Jardlag dypt={3} n={150} topp={fell} botn={() => -3.6} efni={e} lykill={() => 0} /><group position={[0, 0, 0.03]}><Jardlag dypt={0.02} m={1} n={150} topp={(x) => fell(x, 0) * 0.8 - 1.25} botn={() => -3.6} efni={hvit} lykill={() => 0} /></group>
    <group position={[0, 0, -1.15]}><Jardlag dypt={0.7} n={90} topp={(x) => 3 + 0.05 * Math.sin(x * 1.3)} botn={() => 0.05} efni={himna} lykill={() => 0} /></group>
    <group position={[0, 1.3, 0]}><Lag x0={-7} x1={7} n={60} m={30} inn={(q) => rad() + 0.02 * Math.sin(q * 60)} ut={() => rad() + 0.17} efni={aed} lykill={() => V.current} />
      <Agnir n={70} litur="#c01e2a" ljos={0.2} f={(i, t2, o) => { const q = (slembi(i, 1) + t2 * 0.07 * (0.8 + 0.4 * slembi(i, 2))) % 1, w = slembi(i, 3) * 6.283, r = Math.sqrt(slembi(i, 4)) * (rad() - 0.22); o.position.set(lerp(-6.9, 6.9, q), Math.sin(w) * r, Math.cos(w) * r * 0.8); o.rotation.set(t2 * 0.5 + i, i, i * 2); o.scale.setScalar(0.2 * Math.min(1, q * 14, (1 - q) * 14)) }}><primitive object={g.raudkorn_ein} attach="geometry" /></Agnir></group>
    <mesh geometry={t.g} material={taug} raycast={() => null} />{t.p.map((p, i) => <mesh key={i} position={p} material={hn} raycast={() => null} renderOrder={3}><sphereGeometry args={[0.27, 28, 20]} /></mesh>)}
    {/* CGRP bíður í taugahnútunum og losnar yfir æðina */}
    <Agnir n={48} litur="#ff5fae" ljos={0.4} r={0.05} f={(i, t2, o) => { const p = t.p[i % 6], w = slembi(i, 5) * 6.283 + t2 * 0.3, b = Math.acos(2 * slembi(i, 6) - 1), r = 0.17 * Math.cbrt(slembi(i, 7)); o.position.set(p.x + Math.cos(w) * Math.sin(b) * r, p.y + Math.cos(b) * r, p.z + Math.sin(w) * Math.sin(b) * r) }} />
    <Agnir n={150} litur="#ff5fae" ljos={0.75} r={0.06} f={(i, t2, o) => { if (slembi(i, 8) > CG.current) return false; const p = t.p[i % 6], q = (slembi(i, 9) + t2 * 0.13) % 1; o.position.set(p.x + (slembi(i, 10) - 0.5) * 2.2 * q, p.y - (0.3 + 1.1 * slembi(i, 11)) * q, p.z + (0.1 + 0.4 * slembi(i, 12)) * q); o.scale.setScalar(Math.min(1, q * 9, (1 - q) * 5)) }} />
    <Agnir n={45} litur="#ffe27a" ljos={1.3} r={0.09} f={(i, t2, o) => { const l = Math.floor(i / 9); if ((l + 0.5) / 5 > BO.current) return false; const q = (t2 * 0.34 + l * 0.2 + 1 - (i % 9) * 0.013) % 1; t.c.getPointAt(0.97 * (1 - q), v); o.position.set(v.x, v.y, v.z + 0.15); o.scale.setScalar((1 - (i % 9) * 0.09) * Math.min(1, q * 9, (1 - q) * 9)) }} />
    <Merki position={a.by ? [0.5, -0.9, 0.3] : [t.p[1].x, t.p[1].y + 0.2, t.p[1].z]} hlid={60} texti={a.merki} flokkur={stig || s ? 'lina fremst' : 'lina'} /><Merki position={[-4.4, 1.3, 0.6]} texti={a.v > 0.5 ? 'Æðin víkkar' : 'Æð í heilahimnu'} /><Merki position={[-3.6, -1.75, 0.2]} texti="Heilabörkur" flokkur="daufur" />
  </group>
}
