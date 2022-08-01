import { SFCWithInstall, withInstall } from "../utils/with-intall";
import MessageBox from "./src/message-box";

export const MMessageBox: SFCWithInstall<typeof MessageBox> = withInstall(MessageBox);
export default MMessageBox;

export * from './src/message-box-type';