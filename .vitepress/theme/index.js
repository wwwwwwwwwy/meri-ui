/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 15:43:51
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-21 10:02:08
 * @Description: 
 */
import DefaultTheme from 'vitepress/theme'; //引入默认主题
import './custom.css'; //引入自定义主题
// 动态引入组件
// import { NButton } from 'naive-ui';
// 导出vitepress配置
export default {
    ...DefaultTheme,
    enhanceApp({ app }) {
    //    app.component('NButton', NButton);
    }
}