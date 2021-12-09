import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Select from './src/Select'
export const MSelect: SFCWithInstall<typeof Select> = withInstall(Select)
export default MSelect;

export * from './src/Select'