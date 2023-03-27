/*
 * @Author: guoxiaohuan
 * @Date: 2022-06-23 18:11:17
 * @LastEditors: chenpeng 1983029606@qq.com
 * @LastEditTime: 2023-03-16 15:49:10
 * @Description:
 */
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import Step from './src/Step'
export const MStep: SFCWithInstall<typeof Step> = withInstall(Step)
export default MStep

export * from './src/Step'
