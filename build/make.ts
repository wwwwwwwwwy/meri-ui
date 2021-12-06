import { series } from "gulp"
import { withTaskName } from "./utils"

const componentName = "selctOption";
const prefix = 'm'

export default series(
    withTaskName("创建一个新的组件", async (...argu) => {
        console.log(argu)
    })
)