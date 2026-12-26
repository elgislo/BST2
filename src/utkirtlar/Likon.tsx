import { useMemo, useRef, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'
import { Augu, Hofud } from '../eyra/Hofud'
import { Aed, Hluti, ror } from '../lifur/efni'
import { useMjukt, useNet, type P3 } from '../sjukdomar/Senur'
import { ANDLIT, BEIN, HUD, KIRTILL, KJALKAGANGUR, LIT, TONN, TUNGA, VANGAGANGUR, VODVI } from './hlutar'

export { MJO } from '../lifur/efni'
type Val = { valid?: string; onVelja?: (id: string) => void }
export const GERDIR = { vanga: KIRTILL(LIT.vanga, '#a8643c'), kjalka: KIRTILL(LIT.kjalka, '#96483c'), tungu: KIRTILL(LIT.tungu, '#8a5070'), tar: KIRTILL(LIT.tar, '#4a7a9c') }
const KYRR = new THREE.Vector3()
/** Andlitstaugin sem ein teikning. */
export const andlitstaug = () => mergeGeometries(ANDLIT.map((p, i) => ror(p, i ? 0.05 : 0.09, 60, 10)))!
/** Vangakirtillinn stækkar út frá miðju sinni. */
function Thrutinn({ k, children }: { k: number; children: ReactNode }) { const s = useMjukt(k, 1.2), g = useRef<THREE.Group>(null); useFrame(() => { g.current?.scale.set(1 + (s.current - 1) * 1.5, s.current, s.current) }); return <group position={VM}><group ref={g}><group position={VM.map((x) => -x) as P3}>{children}</group></group></group> }
const VM: P3 = [-4.9, -3.2, 1.8]
/** Höfuðið með útkirtlunum. Beinin eru hálfgegnsæ svo það sem er innan við kjálkann sjáist. */
export function Hofudid({ valid, onVelja, hud = 0.42, kjalki = 0.3, kupa = 1, auga = true, vodvi = 1, taug = 1, gangar = 0.5, bolga = 1 }: Val & { /** stærð vangakirtilsins, 1 er venjuleg */ bolga?: number; hud?: number; kjalki?: number; kupa?: number; auga?: boolean; vodvi?: number; taug?: number; gangar?: number }) {
  const g = useNet('utkirtlar'), v = (id: string) => ({ valid: valid === id, onVelja: onVelja && (() => onVelja(id)) }), an = useMemo(andlitstaug, []), vg = useMemo(() => ror(VANGAGANGUR, 0.14, 70, 14), []), kg = useMemo(() => ror(KJALKAGANGUR, 0.11, 60, 12), [])
  return <group>
    {hud > 0 && <Hofud gler styrkur={hud} />}{auga && <Augu f={() => KYRR} />}
    <Hluti geo={g.kupa} gerd={BEIN} birta={kupa} /><Hluti geo={g.tennurefri} gerd={TONN} birta={kupa} />
    <Hluti geo={g.kjalki} gerd={BEIN} birta={kjalki} rod={4} /><Hluti geo={g.tennurnedri} gerd={TONN} birta={Math.min(1, kjalki * 2)} />
    <Hluti geo={g.tunga} gerd={TUNGA} birta={0.9} />
    <Hluti geo={g.tyggjavodvi} gerd={VODVI} birta={vodvi} {...v('tyggjavodvi')} />
    <Thrutinn k={bolga}><Hluti geo={g.vangakirtill} gerd={GERDIR.vanga} litur={bolga > 1.1 ? '#e8705a' : undefined} {...v('vangakirtill')} /></Thrutinn><Hluti geo={g.kjalkakirtill} gerd={GERDIR.kjalka} {...v('kjalkakirtill')} /><Hluti geo={g.tungudalskirtill} gerd={GERDIR.tungu} {...v('tungudalskirtill')} />
    <Hluti geo={g.tarakirtill} gerd={GERDIR.tar} {...v('tarakirtill')} />
    {(['tarapiplur', 'tarapoki', 'taragangur'] as const).map((n) => <Hluti key={n} geo={g[n]} gerd={{ a: '#66b8e8', b: '#3a78a8', tid: 3, hryf: 0.004, gljai: 0.7 }} {...v(n)} />)}
    <Aed geo={vg} litur={LIT.gangur} dokk="#c8964a" ljos="#fff0b0" puls={valid === 'vangagangur' ? 1 : gangar} hradi={0.6} onVelja={onVelja && (() => onVelja('vangagangur'))} />
    <Aed geo={kg} litur={LIT.gangur} dokk="#c8964a" ljos="#fff0b0" puls={valid === 'kjalkagangur' ? 1 : gangar} hradi={0.6} onVelja={onVelja && (() => onVelja('kjalkagangur'))} />
    {taug > 0 && <Aed geo={an} litur={LIT.taug} dokk="#c89a1a" puls={valid === 'andlitstaug' ? 1 : 0.2} hradi={0.8} birta={taug} onVelja={onVelja && (() => onVelja('andlitstaug'))} />}
  </group>
}
