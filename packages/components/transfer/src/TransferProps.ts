import { PropType } from 'vue';
import { Disabled } from '../../utils/types';

type Item = {
    id: string | number;
    name: string;
    checked: boolean | string,
    disabled?: boolean;
}

export type TreeNode = {
    id?:string|number,
    name?:string|number,
    open?:boolean,
    disabled?:boolean,
    checked?:string,
    visible?:boolean,
    children?:Array<TreeNode>,
    [key:string]:any
}

export default {
    // tree数据
    data: {
        type: Array as PropType<Array<TreeNode>>,
        default: () => []
    },
    // 当前选中数据，默认选中数据
    selectedIds: {
        type: Array as PropType<Array<Item>>,
        default: () => []
    },
    // 占位符
    placeholder: {
        type: String,
        default: '请选择'
    }
}