import { SFCWithInstall, withInstall } from "../utils/with-intall";
import Scorllbar from "./src/scorllbar";

export const MScorllbar: SFCWithInstall<typeof Scorllbar> = withInstall(Scorllbar);
export default MScorllbar;

export * from './src/scorllbar-type';