import { useMemo } from 'react'
import * as THREE from 'three'
import { vefjaefni, type Vefjagerd } from '../../../svid/vefur'

/** Lifandi vefur þar sem bútur af GLSL bætir ljósi eða myrkva á yfirborðið. vO er staðurinn, vs() er mjúkt suð. Gildin eru tölur eða staðir sem senan breytir. */
export function useBodefni<T extends Record<string, number | THREE.Vector3>>(v: Vefjagerd, nafn: string, glsl: string, upphaf: T) {
  return useMemo(() => {
    const e = vefjaefni(v), fyrra = e.onBeforeCompile, u = Object.fromEntries(Object.entries(upphaf).map(([k, x]) => [k, { value: x }])) as { [K in keyof T]: { value: T[K] } }
    const skil = Object.entries(upphaf).map(([k, x]) => `uniform ${typeof x === 'number' ? 'float' : 'vec3'} ${k};`).join('')
    e.customProgramCacheKey = () => `bod-${nafn}`
    e.onBeforeCompile = (s, r) => {
      fyrra.call(e, s, r); Object.assign(s.uniforms, u)
      s.fragmentShader = s.fragmentShader.replace('varying vec3 vO;', `varying vec3 vO;${skil}`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\n{${glsl}}`)
    }
    return { e, u }
  }, [])
}
