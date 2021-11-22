import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Btn from './src'
export const MBtn: SFCWithInstall<typeof Btn> = withInstall(Btn)
export default MBtn;

export * from './src'