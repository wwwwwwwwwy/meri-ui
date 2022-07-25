import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Empty from './src/Empty'
export const MEmpty: SFCWithInstall<typeof Empty> = withInstall(Empty)
export default MEmpty;

export * from './src/Empty'