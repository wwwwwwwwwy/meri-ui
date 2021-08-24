/*
 * @LastEditors: wangyongcun
 */
declare module '*.vue' {
  import { DefineComponent } from 'vue'
  // eslint-disable-next-line @typescript-eslint/no-explicit-any, @typescript-eslint/ban-types
  const component: DefineComponent<{}, {}, any>
  export default component
}

declare module '*.module.css' {
  const classes: { readonly [key: string]: string }
  export default classes;
}