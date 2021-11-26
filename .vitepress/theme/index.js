/*
 * @Author: wangyongcun
 * @Date: 2021-08-15 15:43:51
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-10-29 16:29:55
 * @Description: 扩展配置
 */
import DefaultTheme from 'vitepress/theme'; //引入默认主题
import './theme.less'; //引入自定义主题
import demo from './demo';//代码块组件
import meri from '../../packages/components';// 组件库组件
import '../../packages/theme/index.less';// 组件库组件
// 主题切换
import('./themeToggle').then(res => {
    res.default();
});

// 导出vitepress配置
export default {
    ...DefaultTheme,
    enhanceApp({ app }) {
        app.component('demo', demo);
        app.use(meri);
    }
}