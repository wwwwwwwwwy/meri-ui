import { withInstall, SFCWithInstall } from '../utils/with-intall'
import listSkeleton from './src/listSkeleton'
export const MListSkeleton: SFCWithInstall<typeof listSkeleton> = withInstall(listSkeleton)
export default MListSkeleton;

export * from './src/listSkeleton'
