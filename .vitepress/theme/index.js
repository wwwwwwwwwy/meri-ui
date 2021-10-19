/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 15:43:51
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-19 15:56:12
 * @Description: 扩展配置
 */
import DefaultTheme from 'vitepress/theme'; //引入默认主题
import './custom.less'; //引入自定义主题
import demo from './demo';//代码块组件
import meri from '../../packages';// 组件库组件
// 添加主题切换按钮
import { toggleTheme } from '../utils/handelSelf.js'
toggleTheme();

// 导出vitepress配置
export default {
    ...DefaultTheme,
    enhanceApp({ app }) {
        app.component('demo', demo);
        app.use(meri);
    }
}