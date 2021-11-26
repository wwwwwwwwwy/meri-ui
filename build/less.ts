// 打包样式
import less from "gulp-less";
import autoprefixer from "gulp-autoprefixer";
import cleanCss from "gulp-clean-css";
import path from "path";
import { packagesSrc, outThemeSrc } from "./utils/paths";
import { src, dest } from "gulp";

// 构建整体的CSS文件
async function lessTask() {
    return src([path.resolve(packagesSrc, "**/*.{less,css}")])
        .pipe(less())
        .pipe(autoprefixer())
        .pipe(cleanCss())
        .pipe(dest(path.resolve(outThemeSrc)));
}

export default lessTask;