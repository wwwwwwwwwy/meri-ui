/*
 * @Author: Devin
 * @Date: 2022-06-15 11:17:07
 * @LastEditors: Devin
 * @LastEditTime: 2022-06-15 16:17:10
 */
import { App } from 'vue';
export * from './components'
import * as components from './components'
import '../theme/theme.css'

const install = (app: App, prefix: string = 'M') => {
    console.log(Object.values(components));
    
    Object.values(components).forEach(comp => app.use(comp as any, prefix))
};

export default install;