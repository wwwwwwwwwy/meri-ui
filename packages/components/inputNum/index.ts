import { withInstall, SFCWithInstall } from '../utils/with-intall'
import InputNum from './src/inputNum'
export const MNumber: SFCWithInstall<typeof InputNum> = withInstall(InputNum)
export default InputNum

export * from './src/inputNum'
