import { PropType } from 'vue';
import { Disabled } from '../../utils/types';

type Item = {
    id: string | number;
    name: string;
    checked: boolean | string,
    disabled?: boolean;
}

export default {
    // tree数据
    data: {
        type: Array as PropType<Item[]>,
        default: () => []
    },
    // 当前选中数据，默认选中数据
    selectedIds: {
        type: Array as PropType<Item[]>,
        default: () => []
    },
    // 占位符
    placeholder: {
        type: String,
        default: '请选择'
    }
}