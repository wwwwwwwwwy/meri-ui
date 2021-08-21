/*
 * @Author: wangyongcun
 * @Date: 2021-08-20 02:19:49
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-21 11:19:52
 * @Description: vite 增量配置信息
 */
import { defineConfig } from 'vite'
export default defineConfig({
  esbuild: {
    jsxFactory: 'h',
    jsxFragment: 'Fragment'
  }
})