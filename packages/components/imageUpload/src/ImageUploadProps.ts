import { PropType } from "vue";




const imageUploadProps = {
    
    // 上传数量限制
    limit: {
        type: Number as PropType<Number>,
        default: 1
    },
    // 是否支持多选
    multiple:{
        type: Boolean as PropType<Boolean>,
        default: false
    },
    host:{
        type: String as PropType<String>,
        default: false
    },
    accepts:{
        type: String as PropType<String>,
        default: false
    },
    action:{
        type: String as PropType<String>,
        default: false
    },
    disabled:{
        type: String as PropType<String>,
        default: false 
    }
    
} as const;

export default imageUploadProps;