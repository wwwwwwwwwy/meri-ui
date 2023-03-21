/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-23 18:11:17
 * @LastEditors: chenpeng 1983029606@qq.com
 * @LastEditTime: 2023-03-16 15:49:10
 * @Description: 
 */
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Steps from './src/Steps'
export const MSteps: SFCWithInstall<typeof Steps> = withInstall(Steps)
export default MSteps;

export * from './src/Steps'
