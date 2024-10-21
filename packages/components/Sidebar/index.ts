import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Sidebar from './src/Sidebar'
export const Msidebar: SFCWithInstall<typeof Sidebar> = withInstall(Sidebar)
export default Msidebar

export * from './src/Sidebar'
