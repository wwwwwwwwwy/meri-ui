import { PropType } from "vue";


// 类型
export enum ToolTipType {
    // 默认正常
    default = "info",
    // 正常
    info = "info",
    // 错误
    error = "error",
    // 警告
    warn = "warn",
  
}



const ToolTipProps = {
    
    // 类型
    type: {
        type: String as PropType<ToolTipType>,
        default: ToolTipType.default
    },
    message: {
        type: String as PropType<String>,
        default: null
    },
    closable:{
        type: Boolean as PropType<Boolean>,
        default: false
    },
    isShow: {
        type: Boolean as PropType<boolean>,
        default:true
    },
    
} as const;

export default ToolTipProps;