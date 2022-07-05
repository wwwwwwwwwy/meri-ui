import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Select from './src/Select'
import Option from './src/Option'
export const MSelect: SFCWithInstall<typeof Select> = withInstall(Select)
export const MOption: SFCWithInstall<typeof Option> = withInstall(Option)
export default MSelect

export * from './src/token'
