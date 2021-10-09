/*
 * @Author: wangyongcun
 * @Date: 2021-08-20 02:19:49
 * @LastEditors: wangyongcun
 * @LastEditTime: 2021-08-29 22:50:26
 * @Description: vite 增量配置信息
 */
import { defineConfig } from 'vite'
const path = require('path');
export default defineConfig({
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'packages')
    }
  },
  esbuild: {
    jsxFactory: 'h',
    jsxFragment: 'Fragment'
  }
})