import { withInstall, SFCWithInstall } from '../utils/with-intall'
import BreadcrumbItem from './src/BreadcrumbItem'
export const MBreadcrumbItem: SFCWithInstall<typeof BreadcrumbItem> = withInstall(BreadcrumbItem)
export default MBreadcrumbItem;

export * from './src/BreadcrumbItem'