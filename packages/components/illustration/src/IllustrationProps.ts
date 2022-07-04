import { PropType } from "vue";
const illustration = {
    size: {//大小norma'/small
        type: String as PropType<string>,
        default: 'normal',
    },
    type: {//类型
        type: String as PropType<string>,
        default: "no-content"
    },
    title: {//标题 必填项
        type: String as PropType<string>,
        default: ""
    },
    description: {//描述
        type: String as PropType<string>,
        default: ""
    },
} as const;


export default illustration;