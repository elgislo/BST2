import { SPURN as alag } from './alag'
import { SPURN as beinagrind } from './beinagrind'
import { SPURN as beinvefur } from './beinvefur'
import { SPURN as beinvoxtur } from './beinvoxtur'
import { SPURN as kraftur } from './kraftur'
import { SPURN as lidir } from './lidir'
import { SPURN as orka } from './orka'
import { SPURN as samdrattur } from './samdrattur'
import { SPURN as sinar } from './sinar'
import { SPURN as sjukdomar } from './sjukdomar'
import { SPURN as vodvar } from './vodvar'

/** Allar spurningar stoðkerfisins, í sömu röð og kaflarnir á forsíðunni. */
export const SPURN_STOD = {
  'stod-beinvefur': beinvefur, 'stod-beinvoxtur': beinvoxtur, 'stod-beinagrind': beinagrind, 'stod-lidir': lidir,
  'stod-alag': alag, 'stod-vodvar': vodvar, 'stod-sinar': sinar, 'stod-samdrattur': samdrattur,
  'stod-kraftur': kraftur, 'stod-orka': orka, 'stod-sjukdomar': sjukdomar,
}
