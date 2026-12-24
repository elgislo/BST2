import { useMemo } from 'react'
import * as THREE from 'three'

/** Rautt blóðkorn og tímaás dagsins, sameiginlegt fyrir Concerta, Elvanse og samanburðinn. */
const kornsnid = () => new THREE.LatheGeometry([[0, 0.1], [0.3, 0.13], [0.6, 0.24], [0.85, 0.27], [0.98, 0.16], [1, 0], [0.98, -0.16], [0.85, -0.27], [0.6, -0.24], [0.3, -0.13], [0, -0.1]].map(([x, y]) => new THREE.Vector2(x, y)), 72)
export const Korn = ({ r, gegn }: { r: number; gegn: number }) => { const g = useMemo(kornsnid, []); return <mesh geometry={g} scale={r} rotation={[1.15, 0, 0.25]} renderOrder={2} raycast={() => null}><meshPhysicalMaterial color="#c01c26" roughness={0.4} clearcoat={0.5} envMapIntensity={0.35} transparent opacity={gegn} depthWrite={false} side={THREE.DoubleSide} /></mesh> }
export const X = (h: number) => 12 + h * 19.6, KL = (h: number) => (h + 8 > 23 ? '24' : h + 8)
export const Klukkuas = ({ y }: { y: number }) => <>{[0, 4, 8, 12, 16].map((h) => <text key={h} x={X(h)} y={y} textAnchor={h ? (h === 16 ? 'end' : 'middle') : 'start'}>{KL(h)}:00</text>)}</>
