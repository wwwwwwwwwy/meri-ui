import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Collapse from './src/Collapse'
import CollapseItem from './src/CollapseItem'
export const MCollapse: SFCWithInstall<typeof Collapse> = withInstall(Collapse)
export const MCollapseItem: SFCWithInstall<typeof CollapseItem> = withInstall(CollapseItem)
export default MCollapse;

export * from './src/collapse-types'