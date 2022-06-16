/*
 * @Author: Devin
 * @Date: 2022-04-11 17:47:34
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-16 14:41:21
 */
import { SFCWithInstall, withInstall } from "../utils/with-intall";
import Tag from "./src/Anchor";
export const MTags: SFCWithInstall<typeof Tag> = withInstall(Tag);
export default MTags;

export * from './src/Anchor'