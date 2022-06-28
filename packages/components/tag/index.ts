import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Tag from './src/Tag'
export const MTag: SFCWithInstall<typeof Tag> = withInstall(Tag)
export default MTag

export * from './src/Tag'
