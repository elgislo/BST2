import { useMemo } from 'react'
import * as THREE from 'three'
import { Eintok } from './Eintok'

/** Perlur sem renna eftir braut og sýna hvert þungi eða kraftur fer. Brautin má breytast í hverjum ramma. */
export function Perlur({ leid, n = 22, litur = '#ffb14a', r = 0.04, hradi = 0.22, magn, ofan = true, fasi = 0 }: { leid: THREE.Vector3[]; n?: number; litur?: string; r?: number; hradi?: number; magn?: () => number; ofan?: boolean; fasi?: number }) {
  const c = useMemo(() => new THREE.CatmullRomCurve3(leid, false, 'centripetal'), [leid]), g = useMemo(() => new THREE.SphereGeometry(1, 12, 9), [])
  const m = useMemo(() => new THREE.MeshBasicMaterial({ color: new THREE.Color(litur).multiplyScalar(1.25), depthTest: !ofan, transparent: ofan, opacity: 0.92 }), [litur, ofan]), v = useMemo(() => new THREE.Vector3(), [])
  return <Eintok n={n} geo={g} efni={m} rod={ofan ? 8 : 0} f={(i, o, t) => { const s = magn ? magn() : 1; if (s < 0.02) return false; const u = (i / n + t * hradi + fasi) % 1; c.getPoint(u, v); o.position.copy(v); o.scale.setScalar(r * (0.45 + 0.75 * s) * Math.min(1, u * 9, (1 - u) * 9)) }} />
}
