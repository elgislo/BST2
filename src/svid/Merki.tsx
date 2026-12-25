import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { KASTLJOS, loka, lysaUpp, ordabok } from './kastljos'

/** Textamerki yfir þrívíddarstað. Kemur í stað Html úr drei, sem hrundi þegar skipt var um kafla. */
export function Merki({ position, texti, flokkur = '', hlid = 0, breyta, ord, onSmell }: { /** Uppflettiorðið ef merkið sjálft er of stutt til að rétt skýring finnist. */ ord?: string; position: THREE.Vector3 | [number, number, number]; texti: string; flokkur?: string; hlid?: number; breyta?: (e: HTMLElement) => void; onSmell?: () => void }) {
  const { gl, camera, size } = useThree()
  const g = useRef<THREE.Group>(null)
  const e = useMemo(() => document.createElement('span'), [])
  const v = useMemo(() => new THREE.Vector3(), []), br = useRef(0), lina = useRef(-1)
  useEffect(() => {
    gl.domElement.parentElement?.appendChild(e)
    return () => { if (KASTLJOS.e === e) loka(); e.remove() }
  }, [e, gl])
  useEffect(() => { e.textContent = texti; e.className = `merki fast ${flokkur}`; br.current = 0 }, [e, texti, flokkur])
  const mjo = size.width < 760, hl = mjo ? Math.sign(hlid) * Math.min(Math.abs(hlid), 26) : hlid
  useEffect(() => { e.style.setProperty('--l', `${Math.abs(hl)}px`); lina.current = -1 }, [e, hl])
  const smell = useRef(onSmell)
  smell.current = onSmell
  useEffect(() => { if (!onSmell) return; // Smellurinn stoppar hér. Annars lendir hann líka á því sem er á bak við nafnið.
    const f = (x: Event) => { x.stopPropagation(); loka(); smell.current?.() }; e.classList.add('smellur'); e.addEventListener('click', f); return () => e.removeEventListener('click', f) }, [e, !!onSmell, flokkur, texti])
  // Merki sem gera ekkert annað segja frá hlutnum ef orðasafnið á skýringu. Flokkurinn i-leik slekkur á því þar sem skýringin gæfi svarið.
  useEffect(() => {
    if (onSmell || flokkur.includes('i-leik')) return
    let hreinsa = () => {}, lifir = true
    void ordabok().then(({ skyra }) => {
      const s = skyra(ord ?? texti)
      if (!s || !lifir) return
      const f = (x: Event) => { x.stopPropagation(); lysaUpp(e, s) }, t = (k: KeyboardEvent) => { if (k.key === 'Enter' || k.key === ' ') { k.preventDefault(); f(k) } }
      e.classList.add('smellur', 'skyring'); e.tabIndex = 0; e.setAttribute('role', 'button')
      e.addEventListener('click', f); e.addEventListener('keydown', t)
      hreinsa = () => { if (KASTLJOS.e === e) loka(); e.classList.remove('smellur', 'skyring'); e.removeAttribute('tabindex'); e.removeAttribute('role'); e.removeEventListener('click', f); e.removeEventListener('keydown', t) }
    })
    return () => { lifir = false; hreinsa() }
  }, [e, !!onSmell, flokkur, texti, ord])
  useFrame(() => {
    if (!g.current) return
    g.current.getWorldPosition(v).project(camera)
    if (!br.current) br.current = e.offsetWidth
    // Merkið er dregið inn fyrir jaðar skjásins og línan styttist um leið. Á síma víkur það fyrir titlinum.
    const w = br.current, px = ((v.x + 1) / 2) * size.width, py = ((1 - v.y) / 2) * size.height, fra = hlid > 0 ? 0 : hlid < 0 ? w : w / 2, vill = px + hl - fra, x = Math.max(4, Math.min(size.width - w - 4, vill))
    if (hl) { const l = Math.max(0, hl > 0 ? x - px : px - x - w); if (Math.abs(l - lina.current) > 0.5) { lina.current = l; e.style.setProperty('--l', `${l}px`) } }
    e.style.transform = `translate(${x + fra}px,${mjo ? Math.max(py, 72) : py}px) translate(${hlid > 0 ? '0' : hlid < 0 ? '-100%' : '-50%'},-50%)`
    if (KASTLJOS.e === e) { KASTLJOS.x = px; KASTLJOS.y = py }
    let synt = v.z <= 1 && px > -12 && px < size.width + 12 && !(mjo && py < 40)
    for (let o: THREE.Object3D | null = g.current; o && synt; o = o.parent) synt = o.visible
    e.style.visibility = synt ? 'visible' : 'hidden'
    // Nýr texti er mældur aftur, annars rennur lengra merki út af skjánum.
    if (breyta) { const t = e.textContent; breyta(e); if (t !== e.textContent) br.current = 0 }
  })
  return <group ref={g} position={position} />
}

/** Fjarlægir lausan bút neðan við ymin úr æðalíkani. */
export function hreinsa(g: THREE.BufferGeometry, ymin: number) {
  const p = g.attributes.position, i = g.index!, u: number[] = []
  for (let a = 0; a < i.count; a += 3) if (p.getY(i.getX(a)) > ymin) u.push(i.getX(a), i.getX(a + 1), i.getX(a + 2))
  const n = g.clone()
  n.setIndex(u)
  return n
}
