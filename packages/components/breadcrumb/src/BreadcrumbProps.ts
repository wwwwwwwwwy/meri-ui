/**
 * @Description: BreadcrumbProps
 * @author: Xiao'Hong
 * @date: 2022/6/15
 * @fileName: BreadcrumbProps
 */
import {PropType} from 'vue';


export const BreadcrumbProps = {
    separator: {
        type: String,
        default: ''
    },
    separatorIcon: {
        type: String,
    }
}


export const BreadcrumbAttrs = {}

export const BreadcrumbItemProps = {
    to: {
        type: String as PropType<string> | Object as PropType<Object>,
        default: ''
    },
    replace: {
        type: Boolean,
        default: false
    }
}
