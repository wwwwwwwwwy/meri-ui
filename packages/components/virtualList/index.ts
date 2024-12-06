import { withInstall, SFCWithInstall } from '../utils/with-intall'
import VirtualList from './src/VirtualList'
export const MVirtualList: SFCWithInstall<typeof VirtualList> = withInstall(VirtualList)
export default MVirtualList;

export * from './src/VirtualList'