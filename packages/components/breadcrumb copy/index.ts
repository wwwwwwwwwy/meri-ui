import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Breadcrumb from './src/Breadcrumb'
import BreadcrumbItem from './src/BreadcrumbItem'
export const MBreadcrumb: SFCWithInstall<typeof Breadcrumb> = withInstall(Breadcrumb)
export const MBreadcrumbItem: SFCWithInstall<typeof BreadcrumbItem> = withInstall(BreadcrumbItem)
export default MBreadcrumb;
export * from './src/Breadcrumb'
export * from './src/BreadcrumbItem'
