import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { skref } from './malt-likan'
import { atburdir, innUr, svaedi, type Stada } from './malt-stada'
import { Likamar } from './MaltLiffaeri'
import { Agnir, Hormon } from './MaltAgnir'

/** Svæðið sem myndin á að fylla, í punktum. Á tölvu er spjaldið til vinstri, í síma er það neðst. */
export interface Rammi { x0: number; y0: number; x1: number; y1: number }
export const rammi = (w: number, h: number): Rammi => w < 761 ? { x0: 0, y0: 58, x1: w, y1: h - 150 } : { x0: Math.min(390, w * 0.31) + 6, y0: 60, x1: w - 8, y1: h - 78 }
const BREIDD = 7.2, HAED = 7.6, MX = -0.15, MY = -0.2, FOV = 28
const RM = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches

/** Rekur hermunina, hormónið og agnirnar og festir myndavélina við auða svæðið. Er á undan öllu öðru í hverjum ramma. */
export function Stjorn({ S, ganga, ra, onLok }: { S: Stada; ganga: React.RefObject<boolean>; ra: React.RefObject<Rammi>; onLok: () => void }) {
  const { camera, size } = useThree(), rc = useMemo(() => new THREE.Raycaster(), []), pl = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0), []), tmp = useMemo(() => new THREE.Vector3(), [])
  const acc = useRef(0), lok = useRef(false)
  useFrame((st, dt0) => {
    const dt = Math.min(dt0, 0.1), cam = camera as THREE.PerspectiveCamera, r = ra.current, W = size.width, H = size.height
    // myndavélin: passa á svæðið og færa miðjuna á það
    const fw = r.x1 - r.x0, fh = r.y1 - r.y0, ppu = Math.min(fw / BREIDD, fh / HAED), d = H / ppu / (2 * Math.tan((FOV * Math.PI) / 360))
    cam.fov = FOV; cam.aspect = W / H; S.ppu = ppu; S.simi = W < 761
    const px = RM ? 0 : (S.h.x - MX) * 0.025, py = RM ? 0 : (S.h.y - MY) * 0.02
    cam.position.set(MX + px, MY + py, d); cam.lookAt(MX, MY, 0)
    cam.setViewOffset(W, H, -((r.x0 + r.x1) / 2 - W / 2), -((r.y0 + r.y1) / 2 - H / 2), W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld()
    if (S.skjalfti > 0) { const k = RM ? 0 : S.skjalfti * 0.05; cam.position.x += (Math.random() - 0.5) * k; cam.position.y += (Math.random() - 0.5) * k; S.skjalfti = Math.max(0, S.skjalfti - dt * 2) }
    S.flass = Math.max(0, S.flass - dt * 2)
    S.unproj = (x, y) => { rc.setFromCamera(new THREE.Vector2((x / W) * 2 - 1, -(y / H) * 2 + 1), cam); const p = rc.ray.intersectPlane(pl, tmp); return p ? [p.x, p.y] : [0, 0] }
    S.proj = (x, y, z = 0) => { tmp.set(x, y, z).project(cam); return [((tmp.x + 1) / 2) * W, ((1 - tmp.y) / 2) * H] }
    // hermunin
    const M = S.M, h = S.h; S.t += dt
    const ik = S.lyklar, ax = (ik.has('ArrowRight') || ik.has('d') ? 1 : 0) - (ik.has('ArrowLeft') || ik.has('a') ? 1 : 0), ay = (ik.has('ArrowUp') || ik.has('w') ? 1 : 0) - (ik.has('ArrowDown') || ik.has('s') ? 1 : 0)
    if (ax || ay) { h.tx = Math.max(-3.6, Math.min(3.6, h.tx + ax * dt * 6.5)); h.ty = Math.max(-4, Math.min(3.4, h.ty + ay * dt * 6.5)) }
    if (ik.has(' ') || ik.has('Enter')) h.nidri = true
    h.sv = svaedi(h.x, h.y, S.ppu, S.simi)
    S.kv.reset()
    if (ganga.current && M.fasi === 'leikur') {
      acc.current += dt
      while (acc.current >= 1 / 60) { M.inn = innUr(S, true); skref(M, 1 / 60); acc.current -= 1 / 60 }
    } else { M.inn = innUr(S, false); acc.current = 0 }
    atburdir(S, dt)
    S.fx.step(dt)
    if (M.fasi === 'lok' && !lok.current) { lok.current = true; onLok() }
    if (M.fasi === 'lok') S.lokT += dt
    void st
  }, -2)
  return null
}

export function Svid({ S, ganga, ra, onLok }: { S: Stada; ganga: React.RefObject<boolean>; ra: React.RefObject<Rammi>; onLok: () => void }) {
  return (
    <>
      <Stjorn S={S} ganga={ganga} ra={ra} onLok={onLok} />
      <ambientLight intensity={0.22} color="#ffd9d0" />
      <directionalLight position={[-3, 5, 7]} intensity={1.1} color="#fff0e0" />
      <pointLight position={[3, -2, 3]} intensity={6} color="#ff8a70" distance={14} />
      <pointLight position={[-4, 2, -2]} intensity={3} color="#ff9a7a" distance={14} />
      <Likamar S={S} /><Agnir S={S} /><Hormon S={S} />
    </>
  )
}
