// 打包样式
import less from "gulp-less";
import autoprefixer from "gulp-autoprefixer";
import cleanCss from "gulp-clean-css";
import postcss from 'gulp-postcss';
import tailwindcss from 'tailwindcss';
import tailwindcssconfig from "../tailwind.config";
import path from "path";
import { packagesSrc, outThemeSrc } from "./utils/paths";
import { src, dest, parallel, series } from "gulp";
import { sync } from "fast-glob";

import { withTaskName } from "./utils/index";


// 清理合并的配置
const clean = {
    level: {
        2: {
            mergeAdjacentRules: true, // controls adjacent rules merging; defaults to true
            mergeIntoShorthands: true, // controls merging properties into shorthands; defaults to true
            mergeMedia: true, // controls `@media` merging; defaults to true
            mergeNonAdjacentRules: true, // controls non-adjacent rule merging; defaults to true
            mergeSemantically: false, // controls semantic merging; defaults to false
            overrideProperties: true, // controls property overriding based on understandability; defaults to true
            removeEmpty: true, // controls removing empty rules and nested blocks; defaults to `true`
            reduceNonAdjacentRules: true, // controls non-adjacent rule reducing; defaults to true
            removeDuplicateFontRules: true, // controls duplicate `@font-face` removing; defaults to true
            removeDuplicateMediaBlocks: true, // controls duplicate `@media` removing; defaults to true
            //   ** removeDuplicateRules: true,** // controls duplicate rules removing; defaults to true
            removeUnusedAtRules: false, // controls unused at rule removing; defaults to false (available since 4.1.0)
            restructureRules: false, // controls rule restructuring; defaults to false
            skipProperties: [] // controls which properties won't be optimized, defaults to `[]` which means all will be optimized (since 4.1.0)
        }
    }
}

// 构建整体的CSS文件
async function lessTask() {
    return src([path.resolve(packagesSrc, "*.{less,css}"), path.resolve(packagesSrc, "styles", "*.{less,css}")])
        .pipe(less())
        .pipe(postcss([
            tailwindcss(tailwindcssconfig as any)
        ]))
        .pipe(autoprefixer())
        .pipe(cleanCss(clean))
        .pipe(dest(path.resolve(outThemeSrc)));
}

// 构建单个的组件样式 （单独构建因为需要传入不容的 观察文件便于tailwindcss 优化）
function everys() {

    // 获取组件下的所有目录
    const dirs = sync("*", {
        cwd: packagesSrc,
        onlyDirectories: true,
    }).filter(dirName => !["styles", "utils"].includes(dirName));

    return dirs.map(dirName => {
        return withTaskName(`${dirName}/less`, () => {
            const tailwind: any = { ...tailwindcssconfig };
            // 将每个匹配的模板修改为组件内部
            tailwind.purge = {
                enabled: true,
                content: [
                    path.resolve(packagesSrc, dirName, "**/*.{tsx,ts}")
                ]
            }
            return src(path.resolve(packagesSrc, dirName, 'styles', "*.{less,css}"))
                .pipe(less())
                .pipe(postcss([
                    tailwindcss(tailwind)
                ]))
                .pipe(autoprefixer())
                .pipe(cleanCss(clean))
                .pipe(dest(path.resolve(outThemeSrc, dirName)));
        })
    })
}

export default parallel(lessTask, ...everys());