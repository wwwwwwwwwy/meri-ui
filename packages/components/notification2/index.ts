import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Notification from './src/Notification'
export const MNotification: SFCWithInstall<typeof Notification> = withInstall(Notification)
export default MNotification;

export * from './src/Notification'