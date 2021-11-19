import path from 'path';

// 项目根目录 /
export const RootSrc = path.resolve(__dirname, '../../')
// 组件库入口
export const packagesSrc = path.resolve(RootSrc, 'packages')

// 项目中的dist文件夹
export const outDirSrc = path.resolve(RootSrc, './dist')
// 项目中样式的文件夹
export const outThemeSrc = path.resolve(outDirSrc, 'theme')