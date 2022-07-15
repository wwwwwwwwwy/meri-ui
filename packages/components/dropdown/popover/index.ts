/*
 * @Author: Devin
 * @Date: 2022-06-20 10:52:58
 * @LastEditors: Devin
 * @LastEditTime: 2022-07-14 21:08:08
 */
import { SFCWithInstall, withInstall } from "../../utils/with-intall";
import Popover from "./src/Popover";

export const MPopover: SFCWithInstall<typeof Popover> = withInstall(Popover);
export default MPopover;

export * from './src/Popover'