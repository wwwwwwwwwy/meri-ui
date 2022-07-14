/*
 * @Author: Devin
 * @Date: 2022-06-28 17:37:54
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-29 16:08:20
 */
import { SFCWithInstall, withInstall } from "../utils/with-intall";
import Dropdown2 from "./src/Dropdown";

export const MDropdown2: SFCWithInstall<typeof Dropdown2> = withInstall(Dropdown2);
export default MDropdown2;

export * from './src/Dropdown'