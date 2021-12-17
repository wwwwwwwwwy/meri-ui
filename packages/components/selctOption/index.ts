
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import SelctOption from './src/SelctOption'
export const MSelctOption: SFCWithInstall<typeof SelctOption> = withInstall(SelctOption)
export default MSelctOption;

export * from './src/SelctOption'