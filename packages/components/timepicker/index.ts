/*
 * @FilePath: index.ts
 * @Author: zhangjiaqi
 * @Date: 2022-07-26 14:28:58
 * @LastEditors: 
 * @LastEditTime: 2022-07-26 20:27:15
 * Copyright: 2022 xxxTech CO.,LTD. All Rights Reserved.
 * @Descripttion: 
 */
import { withInstall, SFCWithInstall } from '../utils/with-intall'
import TimePicker from './src/TimePicker'
export const MTimePicker: SFCWithInstall<typeof TimePicker> = withInstall(TimePicker)
export default MTimePicker;

export * from './src/TimePicker'