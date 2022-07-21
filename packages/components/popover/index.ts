/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-23 18:11:17
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-21 18:21:11
 * @Description:
 */
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Popover from './src/Popover'
export const MBPopover: SFCWithInstall<typeof Popover> = withInstall(Popover)
export default MBPopover

export * from './src/Popover'
