import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Banner from './src/Banner'
export const MButton: SFCWithInstall<typeof Banner> = withInstall(Banner)
export default MButton;

export * from './src/Banner'