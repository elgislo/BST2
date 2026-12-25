import * as THREE from 'three'
/** Þverrákótt efni eftir x-ás formsins. bil er lengd sarkómers og u.virkni lýsir þráðinn upp þegar hann togar. */
export function rondefni(bil: number, dokkt = '#7a1622', ljost = '#d79a94', x: THREE.MeshPhysicalMaterialParameters = {}) {
  const m = new THREE.MeshPhysicalMaterial({ color: '#fff', roughness: 0.52, clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.28, ...x })
  const u = { rB: { value: bil }, rD: { value: new THREE.Color(dokkt) }, rL: { value: new THREE.Color(ljost) }, rV: { value: 0 } }
  m.userData.u = u; m.customProgramCacheKey = () => 'rond'
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u)
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvR=position;')
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vR;uniform float rB,rV;uniform vec3 rD,rL;')
      .replace('#include <color_fragment>', '#include <color_fragment>\n{float w=.012*sin(vR.y*23.+vR.z*17.),q=abs(fract((vR.x+w)/rB)-.5),e=fwidth(vR.x/rB)*1.2+.02;float a=smoothstep(.27+e,.27-e,q),z=smoothstep(.47-e,.47,q);vec3 c=mix(rL,rD,a);c=mix(c,rD*.55,z*.7);diffuseColor.rgb=mix(c,mix(rL,rD,.55),smoothstep(.12,.45,e));diffuseColor.rgb*=1.+.35*rV;}')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vec3(.9,.22,.1)*rV*.22;')
  }
  return m
}
