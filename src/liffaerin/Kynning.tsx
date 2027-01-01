import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { H } from '../components/Smatt'
import { Mal } from '../components/Mal'
import { Takkar } from '../lifur/efni'
import { glerefni } from '../svid/Leiksvid'
import { Merki } from '../svid/Merki'
import { LIFFAERI } from './gogn'
import { Eitt, useLikan } from './Senur'

type P3 = [number, number, number]
export const MJO = innerWidth < 760 || (innerHeight <= 500 && matchMedia('(pointer: coarse)').matches)
/** Hluti sem hægt er að smella á í kynningu kafla. net eru líffæri úr gogn.ts, notuð í Bolur. */
export interface Hluti { id: string; n: string; /** Styttra heiti á takka í síma. */ s?: string; la?: string; x: string; b: string; r?: string[]; net?: string[]; p?: P3; hl?: number }

/** Spjaldið í kynningu kafla: heildin fremst, og smellur á hluta segir hvað hann gerir. Sama snið og í Brjóstinu. */
export function useKynning(hlutar: Hluti[], { n, texti, allt = 'Allt', smatt = 'Smelltu á hluta til að sjá hvað hann gerir.' }: { n: string; texti: ReactNode; allt?: string; smatt?: ReactNode }) {
  const [valid, setValid] = useState<string | null>(null), h = hlutar.find((x) => x.id === valid), smella = (id: string) => setValid((v) => (v === id ? null : id))
  const blad = <>
    {h ? <><h2>{h.n}</h2>{h.la && <p className="latina">{h.la}</p>}<Mal>{h.x} <H b={h.b} r={h.r} /></Mal></> : <><h2>{n}</h2>{texti}</>}
    {MJO ? <Takkar merki="Hlutar" kostir={[['allt', allt], ...hlutar.map((x): [string, string] => [x.id, x.s ?? x.n])]} gildi={valid ?? 'allt'} velja={(x) => setValid(x === 'allt' ? null : x)} />
      : h && <div className="takkar"><button type="button" onClick={() => setValid(null)}>{allt}</button></div>}
    {!h && <Mal className="smatt">{smatt}</Mal>}
  </>
  /** Nöfnin sem eiga að sjást: öll í tölvu, aðeins það valda í síma og þegar hluti er valinn. */
  return { valid, smella, nulla: () => setValid(null), blad, sest: (id: string) => (valid ? valid === id : !MJO), lykill: `kynning${valid ?? ''}` }
}

/** Gegnsær líkami með líffærum kaflans á sínum stað. */
export function Bolur({ hlutar, valid, onVelja, sest, hud: hudin = true }: { hlutar: Hluti[]; valid: string | null; onVelja: (id: string) => void; sest: (id: string) => boolean; hud?: boolean }) {
  const m = useLikan(), hud = useMemo(() => glerefni('#a98ac8', 0.5), []), bein = useMemo(() => glerefni('#d9c9b0', 0.16), []), l = (id: string) => LIFFAERI.find((x) => x.id === id)!
  useEffect(() => () => { document.body.style.cursor = '' }, [])
  useFrame((_, dt) => { hud.uniforms.s.value += ((valid ? 0.3 : 0.5) - hud.uniforms.s.value) * Math.min(1, dt * 5) })
  return <group>{hudin && <mesh geometry={m.g['likami/hud']} material={hud} renderOrder={6} raycast={() => null} />}<mesh geometry={m.g['vefir/bein']} material={bein} renderOrder={5} raycast={() => null} />
    {hlutar.map((h) => h.net?.map((k) => <Eitt key={k} l={l(k)} g={m.g} birta={valid === h.id ? 1 : valid ? 0.16 : k === 'lungu' ? 0.5 : 1} valid={valid === h.id} onVelja={() => onVelja(h.id)} />))}
    {hlutar.filter((h) => h.p && sest(h.id)).map((h) => <Merki key={h.id} position={h.p!} hlid={(h.hl ?? 120) * (MJO ? 0.5 : 1)} texti={h.n} flokkur={valid === h.id ? 'lina fremst' : 'lina'} onSmell={() => onVelja(h.id)} />)}</group>
}
