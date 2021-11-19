import path from 'path';

// 项目根目录 /
export const RootSrc = path.resolve(__dirname, '../../')
// 项目中的dist文件夹
export const outDirSrc = path.resolve(RootSrc, './dist')
// 项目中样式的文件夹
export const themeSrc = path.resolve(RootSrc, 'packages', 'theme')
// 项目中的单独打包的地址
export const componentsSrc = path.resolve(RootSrc, 'packages', 'components')
// 项目中插件的地址
export const utilsSrc = path.resolve(RootSrc, 'packages', 'utils')
// 项目中全局打包的地址
export const fullSrc = path.resolve(RootSrc, 'packages', 'meri-plus')

// 样式打包输出的文件夹
export const themeOutputSrc = path.resolve(outDirSrc, 'theme')
// 插件打包输出的文件夹
export const utilsOutputSrc = path.resolve(outDirSrc, 'utils')