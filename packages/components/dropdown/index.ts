import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Dropdown from './src/Dropdown'
export const MDropdown: SFCWithInstall<typeof Dropdown> = withInstall(Dropdown)
export default MDropdown;

export * from './src/Dropdown'