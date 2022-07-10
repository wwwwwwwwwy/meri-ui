import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Banner from './src/Button'
export const MBanner: SFCWithInstall<typeof Banner> = withInstall(Banner)
export default MBanner;

export * from './src/Button'