import { series, parallel, TaskFunction } from "gulp";

import clear from "./clean"
import es from "./es"
import cjs from "./cjs"
import less from "./less"
import doc from "./doc"
import { withTaskName, run } from "./utils";

const tasks: TaskFunction = series(
    //  删除lib es 文件夹
    withTaskName("clear", clear),
    parallel(
        // 构建ES
        withTaskName("es", es),
        // 构建commonjs
        withTaskName("cjs", cjs),
        // 构建Less
        withTaskName("less", less),
        // 构建文档
        withTaskName("doc", doc)
    )
)

//1.打包样式 2.打包工具方法 2.打包所有组件 3.打包每个组件 4.生成一个组件库 5.发布组件 
export default tasks;