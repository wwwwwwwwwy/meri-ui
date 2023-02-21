import MessageBox from "./src/message";
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import type { App } from 'vue'
export const MMessageBox: SFCWithInstall<typeof MessageBox> = withInstall(MessageBox)
MMessageBox.install = (app: App) => {
  app.config.globalProperties.$msgbox = MMessageBox
  app.config.globalProperties.$messageBox = MMessageBox
  app.config.globalProperties.$alert = MMessageBox.alert
  app.config.globalProperties.$confirm = MMessageBox.confirm
}
export default MMessageBox;
export * from './src/message';