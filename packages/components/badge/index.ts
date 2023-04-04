/*
 * @Author: guoxiaohuan
 * @Date: 2023-03-27 20:52:16
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2023-04-03 10:54:43
 * @Description: 
 */
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Badge from './src/Badge'
export const MBadge: SFCWithInstall<typeof Badge> = withInstall(Badge)
export default MBadge;

export * from './src/Badge'