import { lazy, type ComponentType } from 'react'

/** Kaflarnir í símaútgáfunni. Vanti kafla hér birtist tölvusíðan í símanum. */
export const SIMAR: Record<string, ComponentType<{ heim: () => void }>> = {
  auga: lazy(() => import('./AugadSimi')),
  varnir: lazy(() => import('./VarnirSimi')),
  hjarta: lazy(() => import('./HjartaSimi')),
  blodid: lazy(() => import('./BlodidSimi')),
  blodras: lazy(() => import('./BlodrasSimi')),
  sogaedar: lazy(() => import('./SogaedarSimi')),
}
