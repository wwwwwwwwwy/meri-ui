import { withInstall, SFCWithInstall } from '../utils/with-intall'
import ToolTip from './src/ToolTip'
export const MToolTip: SFCWithInstall<typeof ToolTip> = withInstall(ToolTip)
export default MToolTip;

export * from './src/ToolTip'