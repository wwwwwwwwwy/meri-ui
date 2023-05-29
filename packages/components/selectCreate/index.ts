import { withInstall, SFCWithInstall } from '../utils/with-intall'
import SelectCreate from './src/SelectCreate'
export const MSelectCreate: SFCWithInstall<typeof SelectCreate> = withInstall(SelectCreate)

export default MSelectCreate

export * from './src/SelectCreate'
