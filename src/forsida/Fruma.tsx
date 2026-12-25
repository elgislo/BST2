import { useEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { Snid } from '../fruman/Snid'
import type { Hluti } from '../fruman/gogn'

/** Hvaða kafla hver hluti frumunnar opnar. Það sem er ekki nefnt opnar Frumuna sjálfa. */
const KAFLI: Partial<Record<Hluti, string>> = { himna: 'himna', litni: 'frumuskipting', geislaskaut: 'frumuskipting' }
/** Hlutinn sem lýsist upp þegar bent er á kaflann í listanum. */
const LYSIST: Record<string, Hluti> = { himna: 'himna', frumuskipting: 'litni' }

export default function Fruma({ bent, opna }: { bent?: string; opna: (slod: string) => void }) {
  const g = useRef<THREE.Group>(null)
  useFrame(({ clock }) => { if (g.current && !matchMedia('(prefers-reduced-motion: reduce)').matches) g.current.rotation.y = 0.16 * Math.sin(clock.elapsedTime * 0.35) })
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  return <group ref={g}><Snid sveima valid={(bent && LYSIST[bent]) || null} onVelja={(h) => opna(KAFLI[h] ?? 'fruman')} /></group>
}
