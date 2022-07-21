/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-23 18:11:17
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-07-21 18:21:55
 * @Description:
 */
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Tips from './src/Tips'
export const MBTips: SFCWithInstall<typeof Tips> = withInstall(Tips)
export default MBTips

export * from './src/Tips'
