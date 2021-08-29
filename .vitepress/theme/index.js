/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 15:43:51
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-28 23:59:03
 * @Description: 扩展配置
 */
import DefaultTheme from 'vitepress/theme'; //引入默认主题
import './custom.css'; //引入自定义主题
import meri from '../../packages';// 动态引入组件
// 导出vitepress配置
export default {
    ...DefaultTheme,
    enhanceApp({ app }) {
        app.use(meri);
    }
}