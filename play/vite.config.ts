import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from '@vitejs/plugin-vue-jsx'

export default defineConfig({
  // resolve: {
  //   alias: {
  //     'vue': 'vue/dist/vue.esm-bundler.js'
  //   }
  // },
  plugins: [
    vue(),
    vueJsx()
  ],
  esbuild: {
    jsxFactory: 'h',
    jsxFragment: 'Fragment'
  }
});
