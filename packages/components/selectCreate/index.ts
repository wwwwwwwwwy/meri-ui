import { withInstall, SFCWithInstall } from '../utils/with-intall'
import SelectCreate from './src/SelectCreate'
export const MSelect: SFCWithInstall<typeof SelectCreate> = withInstall(SelectCreate)

export default MSelect

export * from './src/SelectCreate'
