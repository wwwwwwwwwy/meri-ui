/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-23 18:11:17
 * @LastEditors: guoxiaohuan
 * @LastEditTime: 2022-06-24 11:03:12
 * @Description: 
 */
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Timeline from './src/Timeline'
export const MBtimeline: SFCWithInstall<typeof Timeline> = withInstall(Timeline)
export default MBtimeline;

export * from './src/Timeline'
