import path from "path";
import { outThemeSrc, packagesSrc } from "./utils/paths";

import { src, dest } from "gulp";
// 对字体文件进行打包
function theme() {
    return src(path.resolve(packagesSrc, "./styles/**"))
        .pipe(dest(path.resolve(outThemeSrc, "styles")));
}

export default theme;